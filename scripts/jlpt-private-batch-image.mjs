import { createHash } from 'node:crypto';
import { batchImageOnly, batchScope } from './jlpt-private-batch-image-candidate.mjs';
const CONFIG='c3ca063c4398228051156a62fe355e78570a5c68df90c6ec61afa5906f826ede';
const N3_CONFIG='355505142341c88e09f8413e38b27abd8fee77058ac792a52f1167203c9eec63';
const need=(v,c)=>{if(!v)throw Error(c)};
const hash=(algorithm,body)=>createHash(algorithm).update(body).digest('hex');
// Reproduce PostgreSQL JSONB text for this pinned batch; reject any mismatch.
export function pgText(x){if(Array.isArray(x))return '['+x.map(pgText).join(', ')+']';if(x!==null&&typeof x==='object')return '{'+Object.keys(x).sort((a,b)=>Buffer.byteLength(a)-Buffer.byteLength(b)||Buffer.compare(Buffer.from(a),Buffer.from(b))).map(k=>JSON.stringify(k)+': '+pgText(x[k])).join(', ')+'}';return JSON.stringify(x)}
// The 2024-07 source stored its leading crop coordinates as JSONB numeric 0.0.
// Preserve that scale for this exact pinned audit (JS JSON parsing drops it).
export function auditPgText(a){const s=pgText(a);return a.slug==='n4-2024-07'?s.replace('"clip": [0, 0, ', '"clip": [0.0, 0.0, '):s}
export function checkConfig(c,key=CONFIG,scope='n45'){const cfg=batchScope(scope);need(hash('sha256',pgText(c))===key&&c.version===1&&c.status===(scope==='n3'?'v08_n3_image_batch_config':'v07_image_batch_config')&&c.publish===false&&Array.isArray(c.pins)&&c.pins.length===cfg.papers,'BATCH_CONFIG');for(const p of c.pins)need(/^id:[A-Za-z0-9_-]{1,150}$/.test(p.sourceId)&&Number.isSafeInteger(p.sourceBytes)&&p.sourceBytes>0,'BATCH_SOURCE_PIN');return c.pins}
export async function runImageBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,dryRun=true,gate,scope='n45',setStage=()=>{}}){
  need(dryRun===true||(dryRun===false&&gate==='yes'),'IMPORT_NOT_ENABLED');
  const readAudit=async(slug,key)=>{const r=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',slug).eq('source_sha256',key).single();need(!r.error&&r.data?.audit,'BATCH_AUDIT_READ');return r.data.audit};
  batchScope(scope);
  const configKey=scope==='n3'?N3_CONFIG:CONFIG;
  setStage('BATCH_CONFIG');const config=await readAudit(scope==='n3'?'n3-2010-07':'n5-2021-12',configKey),raw=checkConfig(config,configKey,scope),pins=[];
  for(const p of raw){const a=await readAudit(p.slug,p.manifestHash);need(hash('sha256',auditPgText(a))===p.auditPgSha,'BATCH_AUDIT_PIN');pins.push({...p,assets:a.assets})}
  const pin=slug=>{const p=pins.find(p=>p.slug===slug);need(p,'BATCH_SCOPE');return p};
  const readPaper=async(slug,who)=>{need(who===owner,'BATCH_OWNER');const r=await db.from('jp_private_papers').select('id,owner_id,slug,level,ready,questions').eq('slug',slug).eq('owner_id',owner).single();need(!r.error&&r.data,'BATCH_PAPER_READ');const runs=await db.from('jp_private_paper_runs').select('id',{count:'exact',head:true}).eq('paper_id',r.data.id);need(!runs.error&&runs.count===0,'BATCH_HAS_RUNS');return r.data};
  const readStagePgMd5=async(slug,who)=>hash('md5',pgText((await readPaper(slug,who)).questions));
  const checkedAudit=async(slug,key)=>{const a=await readAudit(slug,key);need(key===pin(slug).manifestHash&&hash('sha256',auditPgText(a))===pin(slug).auditPgSha,'BATCH_AUDIT_PIN');return a};
  const readReviewRows=async(slug,key)=>{need(key===pin(slug).manifestHash,'BATCH_CROP_SCOPE');const r=await db.from('jp_jlpt_import_review_pages').select('page_no,page_count,extracted_text,preview_base64').eq('slug',slug).eq('source_sha256',key);need(!r.error,'BATCH_CROP_READ');return r.data};
  const readSourceHash=async(slug)=>{setStage('BATCH_SOURCE_HASH');const p=pin(slug),body=await download(p.sourceId);need(Buffer.isBuffer(body)&&body.length===p.sourceBytes&&body.subarray(0,5).toString()==='%PDF-','BATCH_SOURCE_BYTES');return hash('sha256',body)};
  const head=async Key=>{try{await s3.send(new HeadObjectCommand({Bucket:bucket,Key}));return true}catch(e){if(e?.$metadata?.httpStatusCode===404)return false;throw e}};
  const get=async Key=>{const r=await s3.send(new GetObjectCommand({Bucket:bucket,Key}));return Buffer.from(await r.Body.transformToByteArray())};
  const putIfAbsent=async(Key,Body,m)=>{need(!dryRun&&gate==='yes','IMPORT_NOT_ENABLED');setStage('BATCH_R2_WRITE');try{await s3.send(new PutObjectCommand({Bucket:bucket,Key,Body,ContentLength:Body.length,ContentType:m.contentType,Metadata:{sha256:m.sha256},IfNoneMatch:'*'}))}catch(e){if(e?.$metadata?.httpStatusCode!==412)throw e}};
  const writeAudit=async(slug,key,audit)=>{need(!dryRun&&gate==='yes','IMPORT_NOT_ENABLED');setStage('BATCH_AUDIT_WRITE');const q=await db.from('jp_jlpt_import_review_audits').select('audit').eq('slug',slug).eq('source_sha256',key).maybeSingle();need(!q.error,'BATCH_AUDIT_READ');if(!q.data){const r=await db.from('jp_jlpt_import_review_audits').insert({slug,source_sha256:key,audit});need(!r.error||r.error.code==='23505','BATCH_AUDIT_WRITE')}return readAudit(slug,key)};
  const result=await batchImageOnly({pins,owner,readPaper,readAudit:checkedAudit,readReviewRows,readSourceHash,readStagePgMd5,head,get,putIfAbsent,writeAudit,dryRun,gate,scope});console.log(JSON.stringify(result));return result;
}
