// Review private source media; never print source content, credentials or raw API errors.
import { execFileSync } from "node:child_process";
import { createHash,randomUUID } from "node:crypto";
import { mkdtempSync,writeFileSync,readFileSync,rmSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { prepare } from "./jlpt-private-import-preflight.mjs";
const sha=b=>createHash("sha256").update(b).digest("hex");
const assert=(x,c)=>{if(!x)throw Error(c);};
async function official(path,limit){
  assert(/^samples\/sample(?:2012|2017)\/(?:pdf\/N4V\.pdf|mp3\/N4Q[1-4]\.mp3)$/.test(path),"OFFICIAL_PATH");
  let r;
  for(const host of ["www.jlpt.jp","ns2.jlpt.jp"]){
    try{const candidate=await fetch("https://"+host+"/"+path,{redirect:"error",signal:AbortSignal.timeout(12000)});if(candidate.ok){r=candidate;break;}await candidate.body?.cancel();}catch{}
  }
  assert(r?.ok,"OFFICIAL_SOURCE");
  const reader=r.body.getReader(),parts=[];let n=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;n+=value.length;assert(n<=limit,"OFFICIAL_LIMIT");parts.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
  return Buffer.concat(parts);
}
function fingerprint(path){
  const b=execFileSync("ffmpeg",["-v","error","-i",path,"-map","0:a:0","-f","chromaprint","-fp_format","raw","pipe:1"],{maxBuffer:1024*1024,timeout:90000});
  assert(b.length>1000&&b.length%4===0,"FINGERPRINT_FORMAT");
  return Array.from({length:b.length/4},(_,i)=>b.readUInt32LE(i*4));
}
function pop(x){x=x>>>0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function locate(full,ref,offset){
  const len=120;assert(ref.length>len*3,"REFERENCE_TOO_SHORT");
  let best={error:1,at:-1};
  for(let i=0;i<=full.length-len;i++){
    let diff=0,n=0;
    for(let j=0;j<len;j+=4){diff+=pop(full[i+j]^ref[offset+j]);n++;}
    const error=diff/(32*n);
    if(error<best.error)best={error,at:i};
  }
  return best;
}
async function compareAudio(path,work){
  try{
    const full=fingerprint(path);let last=-1;const results=[];
    for(let i=1;i<=4;i++){
      const file=resolve(work,"ref-"+i+".mp3");
      const p="samples/sample"+(i===2?"2017":"2012")+"/mp3/N4Q"+i+".mp3";
      writeFileSync(file,await official(p,10*1024*1024),{mode:0o600});
      const ref=fingerprint(file);const scores=[];
      for(const frac of [.18,.48,.75]){
        const offset=Math.floor((ref.length-120)*frac);
        const match=locate(full,ref,offset);
        const ordered=match.at>last;
        if(ordered)last=match.at;
        scores.push({error:Math.round(match.error*1000)/1000,ordered});
      }
      results.push({group:i,scores,match:scores.every(x=>x.ordered&&x.error<=.18)});
    }
    return {verified:results.every(x=>x.match),groups:results};
  }catch{return {verified:false,reason:"REFERENCE_COMPARISON_UNAVAILABLE"};}
}
export async function reviewMedia({db,download,paths,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,setStage,owner,requestedSlug="n4-2012"}){
  const isN5=requestedSlug==="n5-2012-12";
  assert(isN5||requestedSlug==="n4-2012","REVIEW_SLUG");
  const slug=requestedSlug,sourceSlug=isN5?slug:"n4-2012-12",reviewSlug=isN5?"n5-2012":slug;
  const level=isN5?"N5":"N4",questionCount=isN5?91:97,cropCount=isN5?14:15;
  setStage("REVIEW_AUDIT");
  const a=await db.from("jp_jlpt_import_review_audits").select("source_sha256,audit").eq("slug",sourceSlug).single();
  const review=isN5?a.data?.audit?.reviewedDraft:a.data?.audit;
  assert(!a.error&&review?.status==="reviewed_content_pending_audio_media_qa","REVIEW_MISSING");
  assert(review.questions.length===questionCount&&review.crops.length===cropCount&&review.review?.content&&review.review?.answers&&review.review?.usageRights,"REVIEW_INVALID");
  const work=mkdtempSync(resolve(tmpdir(),"jlpt-review-media-"));
  try{
    setStage("REVIEW_DOWNLOAD");
    const source=await download(paths.pilot+"/2012年12月/"+level+"-2012年12月.pdf");
    assert(sha(source)===a.data.source_sha256&&source.subarray(0,5).toString()==="%PDF-","SOURCE_CHANGED");
    setStage("REVIEW_AUDIO_DOWNLOAD");
    const originalAudio=await download(paths.pilot+"/2012年12月/Nghe "+level+"-2012年12月.m4a");
    assert(originalAudio.subarray(4,8).toString()==="ftyp","AUDIO_FORMAT");
    const original=resolve(work,"source.pdf"),audio=resolve(work,"audio.m4a");
    writeFileSync(original,source,{mode:0o600});writeFileSync(audio,originalAudio,{mode:0o600});
    setStage("OFFICIAL_REFERENCE");
    let officialPdf=null;
    const officialFile=resolve(work,"official.pdf");
    if(!isN5)try{const b=await official("samples/sample2012/pdf/N4V.pdf",8*1024*1024);if(b.subarray(0,5).toString()==="%PDF-"){officialPdf=b;writeFileSync(officialFile,b,{mode:0o600});}}catch{}
    const usedOfficial=Boolean(officialPdf);
    if(!isN5&&!usedOfficial){
      const bounds=[[75,1090,860,65],[75,1160,860,66],[75,1227,860,70],[75,1297,860,80]];
      review.crops=review.crops.map(c=>{
        const i=["v11","v12","v13","v14"].indexOf(c.id);
        if(i<0)return c;
        const [x,y,w,h]=bounds[i];
        return {...c,source:"scan",page:3,x,y,w,h,baseW:1023,baseH:1447};
      });
      // Supplied scan changes the printed options for vocabulary #12. Grade the displayed scan.
      review.questions=review.questions.map(q=>q.image==="v12"?{...q,answer:3,answerRef:"PDF p3 printed option 4 (歩いて); differs from supplied answer table"}:q);
    }
    setStage("AUDIO_DECODE");
    const duration=Number(execFileSync("ffprobe",["-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",audio],{encoding:"utf8",timeout:30000}));
    assert(Number.isFinite(duration)&&duration>=900&&duration<=3600,"AUDIO_DURATION");
    execFileSync("ffmpeg",["-v","error","-xerror","-i",audio,"-map","0:a:0","-f","null","-"],{timeout:90000,stdio:"pipe"});
    const audioComparison=isN5?{verified:false,reason:"NO_AUTHENTICATED_REFERENCE",decodeVerified:true}:await compareAudio(audio,work);
    setStage("RENDER_REVIEW_CROPS");
    const assets=[];
    function asset(id,file,type,ext){
      const body=readFileSync(resolve(work,file)),hash=sha(body);
      assert(body.length>0,"EMPTY_ASSET");
      assets.push({localId:id,file,sha256:hash,type,objectKey:"private-jlpt/"+slug+"/"+id+"-"+hash.slice(0,16)+"."+ext});
    }
    asset("audio","audio.m4a","audio","m4a");
    for(const c of review.crops){
      assert(/^[a-z][a-z0-9]{1,15}$/.test(c.id)&&["official","scan"].includes(c.source)&&Number.isInteger(c.page)&&c.page>=1&&c.page<=24,"CROP_ID");
      assert([c.x,c.y,c.w,c.h,c.baseW,c.baseH].every(Number.isInteger)&&c.x>=0&&c.y>=0&&c.w>100&&c.h>50&&c.x+c.w<=c.baseW&&c.y+c.h<=c.baseH,"CROP_BOUNDS");
      const src=c.source==="official"?officialFile:original,dest=resolve(work,c.id);
      const args=["-f",String(c.page),"-l",String(c.page),"-singlefile","-scale-to-x",String(c.baseW*2),"-scale-to-y",String(c.baseH*2),"-x",String(c.x*2),"-y",String(c.y*2),"-W",String(c.w*2),"-H",String(c.h*2),"-jpeg","-jpegopt","quality=94",src,dest];
      execFileSync("pdftoppm",args,{timeout:30000,stdio:"pipe"});
      const body=readFileSync(dest+".jpg");assert(body.length>1000&&body.length<2*1024*1024,"CROP_SIZE");
      asset(c.id,c.id+".jpg","image","jpg");
      // Separate service-only previews; not visible in the app.
      const preview=resolve(work,c.id+"-preview");
      execFileSync("pdftoppm",["-f",String(c.page),"-l",String(c.page),"-singlefile","-scale-to-x",String(c.baseW),"-scale-to-y",String(c.baseH),"-x",String(c.x),"-y",String(c.y),"-W",String(c.w),"-H",String(c.h),"-jpeg","-jpegopt","quality=83",src,preview],{timeout:30000,stdio:"pipe"});
      const pb=readFileSync(preview+".jpg");assert(pb.length<600000,"PREVIEW_LIMIT");
      const index=review.crops.indexOf(c)+1;
      const old=await db.from("jp_jlpt_import_review_pages").select("page_no").eq("slug",reviewSlug).eq("source_sha256",sha(source)).eq("page_no",index).maybeSingle();
      assert(!old.error,"PREVIEW_READ");
      if(!old.data){const r=await db.from("jp_jlpt_import_review_pages").insert({slug:reviewSlug,source_sha256:sha(source),page_no:index,page_count:review.crops.length,extracted_text:c.id,preview_base64:pb.toString("base64")});assert(!r.error,"PREVIEW_INSERT");}
    }
    setStage("R2_PRIVATE_MEDIA");
    let mediaBytes=0;
    for(const item of assets){
      const Body=readFileSync(resolve(work,item.file)),Key=item.objectKey;
      let h;try{h=await s3.send(new HeadObjectCommand({Bucket:bucket,Key}));}catch(e){if(e?.$metadata?.httpStatusCode!==404)throw e;}
      if(!h)await s3.send(new PutObjectCommand({Bucket:bucket,Key,Body,ContentLength:Body.length,ContentType:item.type==="audio"?"audio/mp4":"image/jpeg",Metadata:{sha256:item.sha256},IfNoneMatch:"*"}));
      const g=await s3.send(new GetObjectCommand({Bucket:bucket,Key}));
      const b=Buffer.from(await g.Body.transformToByteArray());assert(sha(b)===item.sha256&&b.length===Body.length,"R2_HASH");mediaBytes+=b.length;
    }
    const manifest={slug,title:isN5?"N5 12/2012 · 91 câu · 6 câu bổ sung":"N4 · Bộ đề chính thức 2012 · 97 câu",periodLabel:isN5?"2012-12 (6 câu bổ sung)":"2012 (bộ đề chính thức)",year:2012,...(isN5?{month:12}:{}),level,expectedCount:questionCount,review:{...review.review,reviewer:"ChatGPT review; crop QA and audio alignment separate",rightsBasis:review.rightsBasis,images:true,audio:true},sources:[{role:"questions",file:"source.pdf",sha256:sha(source)},{role:"answers",file:"source.pdf",sha256:sha(source)},...(officialPdf?[{role:"supplement",file:"official.pdf",sha256:sha(officialPdf)}]:[])],questions:review.questions,assets};
    // A structural preflight is not visual/audio approval: don't stage into app tables here.
    const m=resolve(work,"manifest.json");writeFileSync(m,JSON.stringify(manifest),{mode:0o600});
    const prepared=prepare(m);
    assert(prepared.paper.questions.length===questionCount&&prepared.assets.length===cropCount+1,"PREFLIGHT_COUNT");
    const status={status:"media_review_ready",paper:prepared.paper,assets:prepared.assets.map(({file,...rest})=>rest),audit:prepared.audit,sourceSha256:sha(source),officialPdfSha256:officialPdf?sha(officialPdf):null,usedOfficial,audioSha256:sha(originalAudio),durationSeconds:duration,audioComparison,imagesReviewed:false,rightsBasis:review.rightsBasis,publish:false};
    const old=await db.from("jp_jlpt_import_review_audits").select("slug").eq("slug",reviewSlug).eq("source_sha256",sha(source)).maybeSingle();assert(!old.error,"AUDIT_CHECK");
    if(!old.data){const save=await db.from("jp_jlpt_import_review_audits").insert({slug:reviewSlug,source_sha256:sha(source),audit:status});assert(!save.error,"AUDIT_WRITE");}
    console.log(JSON.stringify({status:"PRIVATE_MEDIA_REVIEW_READY",questions:prepared.paper.questions.length,mediaObjects:assets.length,mediaBytes,durationSeconds:Math.round(duration),audioMatched:audioComparison.verified}));
  }finally{rmSync(work,{recursive:true,force:true});}
}
