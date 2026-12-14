// R20 private media transport. No question, asset binding, or history mutations.
import {createHash} from 'node:crypto';
const SLUG='n3-2023-12', REQUEST='r20-n3-2023-12-media';
export const CONFIG_SHA='b0b1ea35b3471fbf96f9530c9eae4be47ef0f856ad5f76564cb7dcdb674bec02';
const need=(v,c)=>{if(!v)throw Error(c)};
const sha=b=>createHash('sha256').update(b).digest('hex');
const md5=b=>createHash('md5').update(b).digest('hex');
const hex=/^[0-9a-f]{64}$/;
const uuid=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const sourceId=/^id:[A-Za-z0-9_-]{1,150}$/;
export function pgText(x){if(Array.isArray(x))return '['+x.map(pgText).join(', ')+']';if(x!==null&&typeof x==='object')return '{'+Object.keys(x).sort((a,b)=>Buffer.byteLength(a)-Buffer.byteLength(b)||Buffer.compare(Buffer.from(a),Buffer.from(b))).map(k=>JSON.stringify(k)+': '+pgText(x[k])).join(', ')+'}';return JSON.stringify(x)}
const digest=x=>sha(pgText(x));
const same=(a,b)=>pgText(a)===pgText(b);
const validSize=(n,max)=>Number.isSafeInteger(n)&&n>0&&n<=max;
const imageIds=['g1-q1','g1-q4','g4-q1','g4-q2','g4-q3','g4-q4','reading-table'].map(x=>SLUG+'-'+x);
const theoryStatus='r16_2023_12_full_theory_snapshot', listeningStatus='r18_2023_12_listening_candidate_snapshot';
export function validateConfig(c,key){
  need(c&&hex.test(key)&&digest(c)===key,'CONFIG_HASH');
  need(c.version===1&&c.status==='r20_private_media_batch_config'&&c.requestId===REQUEST&&c.slug===SLUG&&c.scope==='MEDIA_ONLY_NO_PUBLISH'&&c.publish===false&&c.rightsStatus==='UNVERIFIED','CONFIG_SCOPE');
  need(uuid.test(c.paper?.id)&&uuid.test(c.paper?.ownerId)&&c.paper.ready===true&&c.paper.count===71&&/^[0-9a-f]{32}$/.test(c.paper.pgMd5),'PAPER_PIN');
  need(sourceId.test(c.source?.id)&&hex.test(c.source?.sha256)&&validSize(c.source?.bytes,20*1024*1024),'PDF_PIN');
  need(sourceId.test(c.audio?.id)&&c.audio.id!==c.source.id&&hex.test(c.audio.sha256)&&validSize(c.audio.bytes,100*1024*1024)&&c.source.bytes+c.audio.bytes<=150*1024*1024&&c.audio.contentType==='audio/mp4'&&c.audio.objectKey===`private-jlpt/${SLUG}/audio-${c.audio.sha256.slice(0,16)}.m4a`&&c.audio.technicalDecodeVerified===true&&c.audio.contentIdentityVerified===false,'AUDIO_PIN');
  need(Array.isArray(c.assets)&&same(c.assets.map(a=>a.localId).sort(),[...imageIds].sort())&&new Set(c.assets.map(a=>a.sha256)).size===7,'IMAGE_SCOPE');
  for(const a of c.assets){
    need(hex.test(a.sha256)&&validSize(a.bytes,2*1024*1024)&&validSize(a.width,4000)&&validSize(a.height,4000)&&validSize(a.physicalPage,120)&&a.contentType==='image/png'&&a.objectKey===`private-jlpt/${SLUG}/${a.localId}-${a.sha256.slice(0,16)}.png`&&validSize(a.chunks,120),'IMAGE_PIN');
    const suffix=a.localId.slice(SLUG.length+1);const ids=suffix==='reading-table'?[SLUG+'-reading-37',SLUG+'-reading-38']:[SLUG+'-listening-'+suffix.replace(/q(\d)$/,'q0$1')];
    need(same(a.bindings,ids),'BINDING_SCOPE');
  }
  need(c.assets.reduce((s,a)=>s+a.bytes,0)<=5*1024*1024,'IMAGE_TOTAL');
  need(Array.isArray(c.snapshots)&&c.snapshots.length===2&&new Set(c.snapshots.map(s=>s.status)).size===2,'SNAPSHOT_SCOPE');
  for(const s of c.snapshots){const t=s.status===theoryStatus;need((t||s.status===listeningStatus)&&s.count===(t?73:28)&&Array.isArray(s.keys)&&s.keys.length===(t?15:4)&&new Set(s.keys).size===s.keys.length&&s.keys.every(k=>hex.test(k)),'SNAPSHOT_PIN');}
  return c;
}
function verifyBytes(a,b){need(Buffer.isBuffer(b)&&b.length===a.bytes&&sha(b)===a.sha256,'MEDIA_HASH');if(a.contentType==='image/png')need(b.length>=33&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.subarray(12,16).toString()==='IHDR'&&b.readUInt32BE(16)===a.width&&b.readUInt32BE(20)===a.height,'PNG_FORMAT');else need(b.length>=12&&b.subarray(4,8).toString()==='ftyp','AUDIO_FORMAT');return b;}
function joinRows(a,rows){need(Array.isArray(rows)&&rows.length===a.chunks,'CHUNK_COUNT');const sorted=[...rows].sort((x,y)=>x.page_no-y.page_no);for(let i=0;i<sorted.length;i++){const r=sorted[i];need(r.page_no===i+1&&r.page_count===a.chunks&&r.extracted_text==='r20:'+a.localId&&typeof r.preview_base64==='string'&&r.preview_base64.length>0&&r.preview_base64.length<=36000&&r.preview_base64.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(r.preview_base64)&&(i===sorted.length-1||!r.preview_base64.includes('=')),'CHUNK_FORMAT');}const encoded=sorted.map(r=>r.preview_base64).join('');need(encoded.length===4*Math.ceil(a.bytes/3),'CHUNK_BYTES');return verifyBytes(a,Buffer.from(encoded,'base64'));}
export async function executePinnedMedia({config,configSha,owner,readPaper,readAudit,readRows,download,head,get,putIfAbsent,writeReceipt,dryRun=true,gate,eventName,setStage=()=>{}}){
  need(dryRun===true||(dryRun===false&&eventName==='workflow_dispatch'&&gate==='yes'),'IMPORT_NOT_ENABLED');
  setStage('R20_CONFIG');const c=validateConfig(config,configSha);need(owner===c.paper.ownerId,'OWNER_MISMATCH');
  const checkPaper=async()=>{const p=await readPaper();need(p?.id===c.paper.id&&p.owner_id===owner&&p.slug===SLUG&&p.level==='N3'&&p.ready===true&&Array.isArray(p.questions)&&p.questions.length===c.paper.count&&md5(pgText(p.questions))===c.paper.pgMd5,'PAPER_CHANGED');return p;};
  setStage('R20_PAPER');const paper=await checkPaper();
  setStage('R20_SNAPSHOT');const candidates=[];
  for(const s of c.snapshots){const arr=[];for(let i=0;i<s.keys.length;i++){const a=await readAudit(s.keys[i]);need(a&&digest(a)===s.keys[i]&&a.status===s.status&&a.chunk===i&&Array.isArray(a.questions),'SNAPSHOT_CHANGED');arr.push(...a.questions.map(x=>x.question));}need(arr.length===s.count&&new Set(arr.map(q=>q.stableId)).size===s.count,'SNAPSHOT_COUNT');for(const q of arr){need(q.sourceRef?.questionFileId===c.source.id&&q.sourceRef?.questionSha256===c.source.sha256,'SNAPSHOT_SOURCE');if(s.status===listeningStatus)need(q.section==='聴解'&&q.sourceRef?.audioFileId===c.audio.id&&q.sourceRef?.audioSha256===c.audio.sha256,'SNAPSHOT_AUDIO');}candidates.push(...arr);}
  const live=new Set(paper.questions.map(q=>q.stableId));const pending=candidates.filter(q=>q.pendingImageLocalId);
  need(pending.length===8&&c.assets.flatMap(a=>a.bindings).length===8,'BINDING_COUNT');
  for(const a of c.assets)for(const id of a.bindings){const match=pending.filter(q=>q.stableId===id&&q.pendingImageLocalId===a.localId);need(match.length===1&&!live.has(id),'BINDING_CHANGED');}
  setStage('R20_PRIVATE_BYTES');const items=[];for(const a of c.assets)items.push({a,body:joinRows(a,await readRows(a))});
  setStage('R20_DROPBOX_PDF');const pdf=await download(c.source.id);need(Buffer.isBuffer(pdf)&&pdf.length===c.source.bytes&&sha(pdf)===c.source.sha256&&pdf.subarray(0,5).toString()==='%PDF-','PDF_HASH');
  setStage('R20_DROPBOX_AUDIO');items.push({a:c.audio,body:verifyBytes(c.audio,await download(c.audio.id))});
  setStage('R20_PREFLIGHT');await checkPaper();need(digest(await readAudit(configSha))===configSha,'CONFIG_CHANGED');
  // Even dry run checks access to each exact immutable object, not bucket-wide credentials.
  const verifyObject=async({a,body})=>{const b=await get(a.objectKey);verifyBytes(a,b.body);need(b.contentType===a.contentType,'R2_CONTENT_TYPE');if(a===c.audio){for(const [start,end] of [[0,Math.min(4095,a.bytes-1)],[Math.max(0,a.bytes-4096),a.bytes-1]]){const r=await get(a.objectKey,`bytes=${start}-${end}`);need(r.status===206&&r.contentRange===`bytes ${start}-${end}/${a.bytes}`&&r.body.equals(body.subarray(start,end+1)),'R2_RANGE');}}};
  setStage('R20_R2_PREFLIGHT');for(const item of items)if(await head(item.a.objectKey))await verifyObject(item);
  if(dryRun)return {status:'R20_DRY_RUN_OK',images:7,audio:1,bindings:8,publish:false,r2Write:false,audioContentVerified:false};
  setStage('R20_R2_WRITE');for(const item of items){if(!await head(item.a.objectKey))await putIfAbsent(item.a,item.body);await verifyObject(item);}
  setStage('R20_POSTFLIGHT');await checkPaper();need(digest(await readAudit(configSha))===configSha,'CONFIG_CHANGED');
  const receipt={version:1,status:'r20_private_media_r2_verified',configSha,slug:SLUG,paperId:c.paper.id,paperPgMd5:c.paper.pgMd5,assets:c.assets.map(a=>({localId:a.localId,objectKey:a.objectKey,sha256:a.sha256,bytes:a.bytes,bindings:a.bindings,contentType:a.contentType})),audio:{objectKey:c.audio.objectKey,sha256:c.audio.sha256,bytes:c.audio.bytes,contentType:c.audio.contentType,rangeVerified:true},r2ReadbackVerified:true,publish:false,audioContentVerified:false,rightsStatus:'UNVERIFIED'};
  const key=digest(receipt);need(same(await writeReceipt(key,receipt),receipt),'RECEIPT_READBACK');
  return {status:'R20_PRIVATE_MEDIA_R2_VERIFIED',images:7,audio:1,bindings:8,rangeVerified:true,publish:false,audioContentVerified:false};
}
export async function runR20MediaBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,dryRun=true,gate,eventName,setStage=()=>{}}){
  need(dryRun===true||(dryRun===false&&eventName==='workflow_dispatch'&&gate==='yes'),'IMPORT_NOT_ENABLED');need(bucket==='jp-go-media','R2_BUCKET_SCOPE');
  const readAudit=async key=>{need(hex.test(key),'AUDIT_KEY');const r=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',SLUG).eq('source_sha256',key).single();need(!r.error&&r.data?.audit,'AUDIT_READ');return r.data.audit;};
  setStage('R20_CONFIG_READ');const config=await readAudit(CONFIG_SHA);validateConfig(config,CONFIG_SHA);
  const readPaper=async()=>{const r=await db.from('jp_private_papers').select('id,owner_id,slug,level,ready,questions').eq('id',config.paper.id).eq('slug',SLUG).eq('owner_id',owner).single();need(!r.error&&r.data,'PAPER_READ');return r.data;};
  const readRows=async a=>{const r=await db.from('jp_jlpt_import_review_pages').select('page_no,page_count,extracted_text,preview_base64').eq('slug',SLUG).eq('source_sha256',a.sha256);need(!r.error,'CHUNK_READ');return r.data;};
  const head=async Key=>{try{await s3.send(new HeadObjectCommand({Bucket:bucket,Key}),{abortSignal:AbortSignal.timeout(30000)});return true;}catch(e){if(e?.$metadata?.httpStatusCode===404)return false;throw e;}};
  const get=async(Key,Range)=>{const r=await s3.send(new GetObjectCommand({Bucket:bucket,Key,...(Range?{Range}:{})}),{abortSignal:AbortSignal.timeout(120000)});return {body:Buffer.from(await r.Body.transformToByteArray()),status:r.$metadata.httpStatusCode,contentRange:r.ContentRange,contentType:r.ContentType};};
  const putIfAbsent=async(a,Body)=>{need(!dryRun&&eventName==='workflow_dispatch'&&gate==='yes','IMPORT_NOT_ENABLED');try{await s3.send(new PutObjectCommand({Bucket:bucket,Key:a.objectKey,Body,ContentLength:Body.length,ContentType:a.contentType,Metadata:{sha256:a.sha256},IfNoneMatch:'*'}),{abortSignal:AbortSignal.timeout(120000)});}catch(e){if(e?.$metadata?.httpStatusCode!==412)throw e;}};
  const writeReceipt=async(key,audit)=>{need(!dryRun&&eventName==='workflow_dispatch'&&gate==='yes','IMPORT_NOT_ENABLED');const old=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',SLUG).eq('source_sha256',key).maybeSingle();need(!old.error,'RECEIPT_READ');if(!old.data){const w=await db.from('jp_jlpt_import_review_audits').insert({slug:SLUG,source_sha256:key,audit});need(!w.error||w.error.code==='23505','RECEIPT_WRITE');}return readAudit(key);};
  const result=await executePinnedMedia({config,configSha:CONFIG_SHA,owner,readPaper,readAudit,readRows,download,head,get,putIfAbsent,writeReceipt,dryRun,gate,eventName,setStage});console.log(JSON.stringify(result));return result;
}
