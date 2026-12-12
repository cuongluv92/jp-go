// Admin-only private media resume. Never publishes, modifies questions, or prints source data.
import { createHash } from 'node:crypto';
const hex=/^[0-9a-f]{64}$/;
const idPattern=/^[a-z][a-z0-9-]{0,60}$/;
const need=(v,code)=>{if(!v)throw Error(code);};
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
export const sha256=b=>createHash('sha256').update(b).digest('hex');
export const jsonSha=x=>sha256(Buffer.from(JSON.stringify(canonical(x))));
export function validateResumeManifest(m, hash, paper, slug) {
  need(m?.version===1&&m.status==='resume_media_pending'&&m.slug===slug&&/^n[1-5]-20\d{2}-(07|12)$/.test(slug)&&hex.test(hash)&&jsonSha(m)===hash&&m.publish===false,'RESUME_MANIFEST');
  need(paper?.ready===false&&paper.level===slug.slice(0,2).toUpperCase()&&Array.isArray(paper.questions)&&m.expectedQuestions===paper.questions.length&&m.expectedQuestions>0&&m.expectedQuestions<=200&&jsonSha(paper.questions)===m.stageQuestionSha256,'RESUME_STAGE_CHANGED');
  need(m.imagesVisuallyReviewed===true&&m.audioContentVerified===false,'RESUME_REVIEW_SCOPE');
  need(Array.isArray(m.sourceFiles)&&m.sourceFiles.length===3&&new Set(m.sourceFiles.map(x=>x.role)).size===3&&['questions','answers_script','audio'].every(r=>m.sourceFiles.some(x=>x.role===r)),'RESUME_SOURCES');
  need(m.sourceFiles.every(x=>/^id:[A-Za-z0-9_-]{1,150}$/.test(x.id)&&hex.test(x.sha256)&&Number.isSafeInteger(x.bytes)&&x.bytes>0&&x.bytes<=150*1024*1024)&&m.sourceFiles.reduce((s,x)=>s+x.bytes,0)<=150*1024*1024,'RESUME_SOURCE_BOUNDS');
  need(Array.isArray(m.assets)&&m.assets.length>=1&&m.assets.length<=100&&new Set(m.assets.map(x=>x.localId)).size===m.assets.length,'RESUME_ASSETS');
  const images=m.assets.filter(x=>x.type==='image'),audio=m.assets.filter(x=>x.type==='audio');
  need(audio.length===1&&images.length+1===m.assets.length&&audio[0].sha256===m.sourceFiles.find(x=>x.role==='audio').sha256&&audio[0].bytes===m.sourceFiles.find(x=>x.role==='audio').bytes,'RESUME_AUDIO');
  need(new Set(images.map(x=>x.pageNo)).size===images.length&&images.every(x=>Number.isInteger(x.pageNo)&&x.pageNo>=1&&x.pageNo<=images.length&&x.bytes<=600000),'RESUME_IMAGE_PAGES');
  for(const a of m.assets) need(idPattern.test(a.localId)&&hex.test(a.sha256)&&Number.isSafeInteger(a.bytes)&&a.bytes>0&&a.objectKey===`private-jlpt/${slug}/${a.localId}-${a.sha256.slice(0,16)}.${a.type==='image'?'png':'mp3'}`,'RESUME_OBJECT_KEY');
  need(new Set(paper.questions.map(q=>q.stableId)).size===paper.questions.length&&paper.questions.every(q=>typeof q.stableId==='string'&&q.stableId.startsWith(slug+'-')&&!q.image&&!q.audio),'RESUME_IDS');
  const actual=Object.fromEntries(paper.questions.filter(q=>q.pendingImageLocalId).map(q=>[q.stableId,q.pendingImageLocalId]));
  need(m.bindings&&jsonSha(actual)===jsonSha(m.bindings)&&Object.values(actual).every(id=>images.some(a=>a.localId===id))&&images.every(a=>Object.values(actual).includes(a.localId)),'RESUME_BINDINGS');
  return {images,audio:audio[0]};
}
export function verifyBody(body,a){need(Buffer.isBuffer(body)&&body.length===a.bytes&&sha256(body)===a.sha256,'RESUME_BODY_HASH');return body;}
export async function resumeMedia({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,slug,manifestHash,existing,setStage}) {
  setStage('RESUME_MANIFEST');
  const ar=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',slug).eq('source_sha256',manifestHash).single();need(!ar.error,'RESUME_MANIFEST_READ');
  const m=ar.data?.audit,{images,audio}=validateResumeManifest(m,manifestHash,existing,slug);
  const noRuns=await db.from('jp_private_paper_runs').select('id',{count:'exact',head:true}).eq('paper_id',existing.id);need(!noRuns.error&&noRuns.count===0,'RESUME_HAS_RUNS');
  const noAssets=await db.from('jp_private_paper_assets').select('id',{count:'exact',head:true}).eq('paper_id',existing.id);need(!noAssets.error&&noAssets.count===0,'RESUME_HAS_ASSETS');
  setStage('RESUME_SOURCE_HASH');
  let audioBody;
  for(const source of m.sourceFiles){const body=verifyBody(await download(source.id),source);if(source.role==='audio')audioBody=body;else need(body.subarray(0,5).toString()==='%PDF-','RESUME_PDF_FORMAT');}
  const bodyById=new Map([[audio.localId,audioBody]]);
  setStage('RESUME_PRIVATE_CROPS');
  for(const a of images){const r=await db.from('jp_jlpt_import_review_pages').select('page_count,extracted_text,preview_base64').eq('slug',slug).eq('source_sha256',manifestHash).eq('page_no',a.pageNo).single();need(!r.error&&r.data?.page_count===images.length&&r.data.extracted_text===a.localId,'RESUME_CROP_ROW');const body=verifyBody(Buffer.from(r.data.preview_base64,'base64'),a);need(body.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'RESUME_PNG_FORMAT');bodyById.set(a.localId,body);}
  setStage('RESUME_R2_VERIFY');
  for(const a of m.assets){const Body=verifyBody(bodyById.get(a.localId),a),Key=a.objectKey;let head;try{head=await s3.send(new HeadObjectCommand({Bucket:bucket,Key}));}catch(e){if(e?.$metadata?.httpStatusCode!==404)throw e;}
    if(!head)await s3.send(new PutObjectCommand({Bucket:bucket,Key,Body,ContentLength:Body.length,ContentType:a.type==='image'?'image/png':'audio/mpeg',Metadata:{sha256:a.sha256},IfNoneMatch:'*'}));
    const g=await s3.send(new GetObjectCommand({Bucket:bucket,Key}));verifyBody(Buffer.from(await g.Body.transformToByteArray()),a);
  }
  setStage('RESUME_FINAL_STAGE_CHECK');
  const after=await db.from('jp_private_papers').select('id,ready,level,questions').eq('id',existing.id).eq('owner_id',owner).eq('slug',slug).single();need(!after.error,'RESUME_STAGE_READ');validateResumeManifest(m,manifestHash,after.data,slug);
  const verified={version:1,status:'resume_media_verified',slug,manifestHash,stageQuestionSha256:m.stageQuestionSha256,assets:m.assets,bindings:m.bindings,sourceFiles:m.sourceFiles,imagesVisuallyReviewed:true,r2ReadbackVerified:true,audioContentVerified:false,publish:false};
  const key=jsonSha(verified);setStage('RESUME_AUDIT');const old=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',slug).eq('source_sha256',key).maybeSingle();need(!old.error,'RESUME_AUDIT_READ');
  if(old.data)need(jsonSha(old.data.audit)===key,'RESUME_AUDIT_CONFLICT');else {const put=await db.from('jp_jlpt_import_review_audits').insert({slug,source_sha256:key,audit:verified});need(!put.error,'RESUME_AUDIT_WRITE');}
  const back=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',slug).eq('source_sha256',key).single();need(!back.error&&jsonSha(back.data.audit)===key,'RESUME_AUDIT_VERIFY');
  console.log(JSON.stringify({status:'PRIVATE_RESUME_MEDIA_VERIFIED',images:images.length,audio:1,bytes:m.assets.reduce((s,x)=>s+x.bytes,0),audioContentVerified:false,publish:false}));
}
