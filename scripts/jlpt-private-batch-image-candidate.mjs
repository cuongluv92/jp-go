// Private image-only batch. Never edits papers or publishes.
import {createHash} from 'node:crypto';
const need=(v,code)=>{if(!v)throw Error(code)};
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const hash=b=>createHash('sha256').update(b).digest('hex');
const digest=x=>hash(Buffer.from(JSON.stringify(canonical(x))));
const hex=/^[a-f0-9]{64}$/;
export function validateImage(a,body){
  need(Buffer.isBuffer(body)&&body.length===a.bytes&&hash(body)===a.sha256,'IMAGE_HASH');
  need(body.length>=4&&body[0]===255&&body[1]===216&&body[2]===255&&body[body.length-2]===255&&body[body.length-1]===217,'IMAGE_JPEG');
  return body;
}
const N3_SLUGS=['n3-2010-07','n3-2010-12','n3-2011-12','n3-2012-07','n3-2012-12'];
export function batchScope(scope='n45'){
  need(scope==='n45'||scope==='n3','BATCH_SCOPE');
  return scope==='n3'?{papers:5,images:6,sourceStatus:'v08_n3_theory_media_pending_r2',verifiedStatus:'v09_n3_image_only_r2_verified'}:{papers:6,images:7,sourceStatus:'v06_theory_media_pending_r2',verifiedStatus:'v07_image_only_r2_verified'};
}
export function validateBatch(pins,scope='n45'){
  const cfg=batchScope(scope);
  need(Array.isArray(pins)&&pins.length===cfg.papers&&new Set(pins.map(p=>p.slug)).size===cfg.papers,'BATCH_SCOPE');
  if(scope==='n3')need(same(pins.map(p=>p.slug).sort(),[...N3_SLUGS].sort()),'BATCH_N3_SCOPE');
  need(pins.reduce((n,p)=>n+p.assets.length,0)===cfg.images,'BATCH_IMAGE_COUNT');
  for(const p of pins){
    need((scope==='n3'?N3_SLUGS.includes(p.slug)&&p.ready===false:/^n[45]-20\d{2}-(07|12)$/.test(p.slug))&&hex.test(p.manifestHash)&&hex.test(p.sourceSha256)&&/^[a-f0-9]{32}$/.test(p.stagePgMd5),'BATCH_PIN');
    need(typeof p.ready==='boolean'&&Number.isSafeInteger(p.count)&&p.count>0&&p.count<=200,'BATCH_STAGE_PIN');
    need(p.assets.length>0&&new Set(p.assets.map(a=>a.localId)).size===p.assets.length,'BATCH_ASSET_IDS');
    for(const a of p.assets)need(a.slug===p.slug&&a.sourceSha256===p.sourceSha256&&hex.test(a.sha256)&&Number.isSafeInteger(a.bytes)&&a.bytes>0&&a.bytes<=600000&&/^[a-z0-9-]{1,61}$/.test(a.localId)&&a.objectKeyCandidate===`private-jlpt/${p.slug}/${a.localId}-${a.sha256.slice(0,16)}.jpg`&&Array.isArray(a.bindings)&&a.bindings.length>0&&new Set(a.bindings).size===a.bindings.length,'BATCH_ASSET_PIN');
  }
  need(pins.reduce((n,p)=>n+p.assets.reduce((s,a)=>s+a.bytes,0),0)<=5*1024*1024,'BATCH_BYTES');
}
export function validatePaper(pin,paper,owner){
  need(typeof owner==='string'&&owner.length>0&&paper?.owner_id===owner&&paper.slug===pin.slug&&paper.level===pin.slug.slice(0,2).toUpperCase()&&paper.ready===pin.ready&&Array.isArray(paper.questions)&&paper.questions.length===pin.count,'PAPER_CHANGED');
  for(const a of pin.assets)for(const id of a.bindings){
    if(id==='sourceIndex43'){
      need(pin.slug==='n5-2021-12'&&pin.ready&&pin.count===42&&!paper.questions.some(q=>Number(q.sourceIndex)===43),'N5_APPEND_SCOPE');
    }else need(id.startsWith(pin.slug+'-')&&paper.questions.filter(q=>q.stableId===id).length===1,'IMAGE_BINDING');
  }
}
export function validateAudit(pin,audit,scope='n45'){
  need(audit?.version===1&&audit.status===batchScope(scope).sourceStatus&&audit.slug===pin.slug&&audit.publish===false&&audit.sourceSha256===pin.sourceSha256&&same(audit.assets,pin.assets),'AUDIT_CHANGED');
}
// Adapter contract: DB reads constrained to exact owner and slug, readReviewRows restricted
// to the pinned audit. The caller must independently verify PostgreSQL stagePgMd5 pins
// in a read-only preflight; this candidate compares before/after canonical JSON instead.
// `readSourceHash` must return a freshly verified PDF SHA-256 (not merely copy the pin).
// `writeAudit` must insert-or-verify identical immutable private audit and read it back.
// No write is possible on dryRun. Production integration must supply vetted adapters.
export async function batchImageOnly({pins,owner,readPaper,readAudit,readReviewRows,readSourceHash,readStagePgMd5,head,get,putIfAbsent,writeAudit,dryRun=true,gate,scope='n45'}){
  const cfg=batchScope(scope);
  validateBatch(pins,scope);
  need(dryRun===true||(dryRun===false&&gate==='yes'),'IMPORT_NOT_ENABLED');
  const prepared=[];
  for(const p of pins){
    need(await readStagePgMd5(p.slug,owner)===p.stagePgMd5,'STAGE_PIN_CHANGED');
    const paper=await readPaper(p.slug,owner);validatePaper(p,paper,owner);
    const a=await readAudit(p.slug,p.manifestHash);validateAudit(p,a,scope);
    need(await readSourceHash(p.slug,p.assets[0].sourceName)===p.sourceSha256,'SOURCE_HASH');
    const rows=await readReviewRows(p.slug,p.manifestHash);
    need(Array.isArray(rows)&&rows.length===p.assets.length&&new Set(rows.map(x=>x.page_no)).size===rows.length,'CROP_ROWS');
    const items=p.assets.map(a=>{
      const match=rows.filter(r=>r.extracted_text===a.localId&&r.page_count===p.assets.length&&Number.isInteger(r.page_no)&&r.page_no>=1&&r.page_no<=p.assets.length);
      need(match.length===1&&typeof match[0].preview_base64==='string'&&match[0].preview_base64.length<=800004,'CROP_ROW');
      const body=validateImage(a,Buffer.from(match[0].preview_base64,'base64'));
      return {a,body};
    });
    prepared.push({p,items,paperDigest:digest(paper)});
  }
  const check=async ({p,paperDigest})=>{need(await readStagePgMd5(p.slug,owner)===p.stagePgMd5,'STAGE_PIN_CHANGED');need(digest(await readPaper(p.slug,owner))===paperDigest,'PAPER_CHANGED_DURING_BATCH');};
  for(const b of prepared)await check(b);
  if(dryRun)return {status:'DRY_RUN_OK',papers:prepared.length,images:cfg.images,publish:false,r2ReadbackVerified:false};
  // putIfAbsent must use IfNoneMatch:'*'; head must return false only on HTTP 404.
  // If any object exists, read back and verify it without overwriting.
  for(const {items} of prepared)for(const {a,body} of items){
    if(!await head(a.objectKeyCandidate))await putIfAbsent(a.objectKeyCandidate,body,{contentType:'image/jpeg',sha256:a.sha256});
    validateImage(a,await get(a.objectKeyCandidate));
  }
  for(const b of prepared)await check(b);
  for(const {p,paperDigest} of prepared){
    const audit={version:1,status:cfg.verifiedStatus,slug:p.slug,manifestHash:p.manifestHash,stagePgMd5:p.stagePgMd5,paperDigest,sourceSha256:p.sourceSha256,assets:p.assets.map(a=>({localId:a.localId,sha256:a.sha256,bytes:a.bytes,objectKey:a.objectKeyCandidate,bindings:a.bindings})),r2ReadbackVerified:true,publish:false,audioContentVerified:false};
    const key=digest(audit);need(same(await writeAudit(p.slug,key,audit),audit),'AUDIT_READBACK');
  }
  return {status:'R2_IMAGE_BATCH_VERIFIED',papers:prepared.length,images:cfg.images,publish:false,r2ReadbackVerified:true};
}
