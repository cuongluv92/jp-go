// Private read-only audio QA. Official source URL allowlist, no media or credentials in logs.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
const sha=b=>createHash("sha256").update(b).digest("hex");
const check=(ok,code)=>{if(!ok)throw Error(code)};
const MAX=24*1024*1024;
function bitCount(v) { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; }
function alignFingerprint(owner, ref, start=0) {
  if (ref.length < 500 || owner.length < ref.length || start < 0 || start > owner.length-ref.length) return null;
  const stride=Math.max(1,Math.floor(ref.length/128)),candidates=[];
  for(let offset=start;offset<=owner.length-ref.length;offset++){
    let sum=0,n=0;for(let i=0;i<ref.length;i+=stride){sum+=bitCount(owner[offset+i]^ref[i]);n++;}
    const score=sum/(32*n);
    if(candidates.length<12||score<candidates.at(-1).score){candidates.push({offset,score});candidates.sort((a,b)=>a.score-b.score);if(candidates.length>12)candidates.pop();}
  }
  let best=null;
  for(const {offset} of candidates){let total=0,worst=0;for(let i=0;i<ref.length;i+=240){let sum=0,end=Math.min(i+240,ref.length);for(let j=i;j<end;j++)sum+=bitCount(owner[offset+j]^ref[j]);total+=sum;worst=Math.max(worst,sum/(32*(end-i)));}const mean=total/(32*ref.length);if(!best||mean<best.mean)best={offset,end:offset+ref.length,mean,worst};}
  return best;
}
export function compareFour(owner,refs){
  if(refs.length!==4)return {verified:false,reason:"REFERENCE_COUNT"};
  let start=0;const groups=[];
  for(const ref of refs){const a=alignFingerprint(owner,ref,start);if(!a)return {verified:false,reason:"ALIGNMENT_INCOMPLETE",groups};groups.push({...a,frames:ref.length});start=Math.max(0,a.end-16);}
  const coverage=refs.reduce((n,a)=>n+a.length,0)/owner.length;
  const gap=Math.max(groups[0].offset,owner.length-groups.at(-1).end,...groups.slice(1).map((a,i)=>Math.abs(a.offset-groups[i].end)));
  const verified=coverage>=0.95&&coverage<=1.02&&gap<=120&&groups.every(g=>g.mean<=0.15&&g.worst<=0.25);
  return {verified,reason:verified?"FOUR_SECTIONS_ALIGNED":"MATCH_THRESHOLDS_NOT_MET",coverage,gap,groups};
}
function fingerprint(path){
 const b=execFileSync("ffmpeg",["-nostdin","-v","error","-xerror","-i",path,"-map","0:a:0","-ac","1","-ar","11025","-f","chromaprint","-fp_format","raw","pipe:1"],{timeout:120000,maxBuffer:1024*1024,stdio:["ignore","pipe","pipe"]});
 check(b.length%4===0&&b.length>=2000&&b.length<=200000,"REFERENCE_FINGERPRINT_SIZE");
 const a=new Uint32Array(b.length/4);for(let i=0;i<a.length;i++)a[i]=b.readUInt32LE(i*4);return a;
}
async function boundedDownload(url){
 const r=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(25000),headers:{Accept:"audio/mpeg,application/octet-stream"}});
 check(r.ok&&r.body,"REFERENCE_HTTP_FAILED");
 const len=Number(r.headers.get("content-length")??0);check(len<=MAX,"REFERENCE_SIZE");
 const chunks=[];let size=0;const reader=r.body.getReader();
 try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;check(size<=MAX,"REFERENCE_SIZE");chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
 check(size>=100000,"REFERENCE_EMPTY");return Buffer.concat(chunks);
}
// Retry only independently known official JLPT hosts. No arbitrary redirects or credentials.
async function downloadOfficialSection(level, part){
 const hosts=["www.jlpt.jp","ns2.jlpt.jp","ftp.jlpt.jp","pop.jlpt.jp"];
 check(["N4","N5"].includes(level)&&Number.isInteger(part)&&part>=1&&part<=4,"REFERENCE_SCOPE");
 for(const host of hosts){
  const url="https://"+host+"/samples/sample2018/mp3/"+level+"Q"+part+".mp3";
  try{return {url,data:await boundedDownload(url)};}
  catch(e){console.log(JSON.stringify({status:"REFERENCE_FETCH_UNAVAILABLE",host,level,part,reason:e?.name==="TimeoutError"?"TIMEOUT":e?.message==="REFERENCE_HTTP_FAILED"?"HTTP_ERROR":e?.message==="REFERENCE_EMPTY"?"EMPTY":e?.message==="REFERENCE_SIZE"?"SIZE_LIMIT":"NETWORK_OR_REDIRECT"}));}
 }
 throw Error("ALL_OFFICIAL_HOSTS_UNAVAILABLE");
}
export async function verifyOfficialAudio({db,s3,bucket,GetObjectCommand,slug,reviewHash,setStage}){
 check(["n4-2018","n5-2018"].includes(slug)&&/^[0-9a-f]{64}$/.test(reviewHash),"REFERENCE_SCOPE");
 setStage("REFERENCE_AUDIT_READ");
 const r=await db.from("jp_jlpt_import_review_audits").select("audit").eq("slug",slug).eq("source_sha256",reviewHash).single();
 const audit=r.data?.audit;check(!r.error&&audit?.status==="media_review_ready"&&audit.publish===false&&audit.reviewArtifactSha256===reviewHash,"REFERENCE_AUDIT_MISSING");
 const assets=audit.assets?.filter(a=>a.type==="audio");check(assets?.length===1,"REFERENCE_ASSET");
 const a=assets[0];check(/^[0-9a-f]{64}$/.test(a.sha256)&&a.sha256===audit.audioSha256&&Number.isInteger(a.bytes)&&a.bytes>0&&a.bytes<=MAX&&a.object_key==="private-jlpt/"+slug+"/audio-"+a.sha256.slice(0,16)+".m4a","REFERENCE_ASSET");
 const work=mkdtempSync(resolve(tmpdir(),"jlpt-audio-reference-"));
 try{
  setStage("REFERENCE_OWNER_AUDIO_READ");const g=await s3.send(new GetObjectCommand({Bucket:bucket,Key:a.object_key}));
  check(g.ContentLength===a.bytes,"REFERENCE_ASSET_SIZE");const body=Buffer.from(await g.Body.transformToByteArray());check(body.length===a.bytes&&sha(body)===a.sha256,"REFERENCE_ASSET_HASH");
  const local=resolve(work,"owner.m4a");writeFileSync(local,body,{mode:0o600});
  setStage("REFERENCE_OWNER_FINGERPRINT");const owner=fingerprint(local);
  const refs=[],sources=[];const level=slug.slice(0,2).toUpperCase();
  for(let i=1;i<=4;i++){
   setStage("REFERENCE_OFFICIAL_DOWNLOAD");const {url,data}=await downloadOfficialSection(level,i);const path=resolve(work,"ref"+i+".mp3");writeFileSync(path,data,{mode:0o600});
   setStage("REFERENCE_OFFICIAL_FINGERPRINT");refs.push(fingerprint(path));sources.push({url,sha256:sha(data),bytes:data.length});rmSync(path);
  }
  setStage("REFERENCE_ALIGNMENT");const comparison=compareFour(owner,refs);
  const evidence={status:"audio_reference_review",method:"chromaprint-four-section-alignment-v1",mediaReviewHash:reviewHash,ownerAudioSha256:a.sha256,ownerFrames:owner.length,reference:sources,comparison,verified:comparison.verified,publish:false};
  const evidenceHash=sha(Buffer.from(JSON.stringify(evidence)));
  setStage("REFERENCE_EVIDENCE_SAVE");
  const prior=await db.from("jp_jlpt_import_review_audits").select("source_sha256").eq("slug",slug).eq("source_sha256",evidenceHash).maybeSingle();check(!prior.error,"REFERENCE_EVIDENCE_READ");
  if(!prior.data){const w=await db.from("jp_jlpt_import_review_audits").insert({slug,source_sha256:evidenceHash,audit:evidence});check(!w.error,"REFERENCE_EVIDENCE_WRITE");}
  console.log(JSON.stringify({status:"OFFICIAL_AUDIO_COMPARISON",verified:comparison.verified,reason:comparison.reason,groups:comparison.groups?.length??0}));
  if(!comparison.verified)process.exitCode=1;
 }finally{rmSync(work,{recursive:true,force:true});}
}
