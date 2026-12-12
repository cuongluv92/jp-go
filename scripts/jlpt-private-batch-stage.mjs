// Private staging only. No network, R2 writes, publication or repo data in output.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const hash = b => createHash('sha256').update(b).digest('hex');
const canonical = x => Array.isArray(x) ? x.map(canonical) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, canonical(x[k])])) : x;
const eq = (a,b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
const validSection = new Set(['文字・語彙','文法','読解','文法・読解','文字・語彙・文法・読解','聴解']);
function need(v, code) { if(!v) throw Error(code); }
export function validateStage(p) {
  need(p && /^n[1-5]-20\d{2}(?:-(?:07|12|20\d{2}))?$/.test(p.slug) && p.level === p.slug.slice(0,2).toUpperCase(), 'INVALID_PERIOD');
  need(p.ready===false && p.exam_minutes===null && typeof p.title==='string' && p.title.trim() && typeof p.exam_period==='string' && p.exam_period.trim(), 'STAGING_ONLY');
  need(Array.isArray(p.questions) && p.questions.length>0 && p.questions.length<=200, 'INVALID_QUESTION_COUNT');
  const ids=new Set();
  for(const q of p.questions) {
    need(q && typeof q.stableId==='string' && q.stableId.startsWith(p.slug+'-') && !ids.has(q.stableId),'DUPLICATE_OR_INVALID_ID');ids.add(q.stableId);
    need(validSection.has(q.section)&&typeof q.label==='string'&&q.label.trim()&&typeof q.prompt==='string'&&q.prompt.trim()&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=4&&q.options.every(x=>typeof x==='string'&&x.trim()),'INVALID_QUESTION');
    const held=typeof q.contentStatus==='string'&&q.contentStatus.includes('HOLD');
    need((Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length)||(held&&q.answer===null),'INVALID_ANSWER');
    need(q.sourceRef&&typeof q.sourceRef==='object'&&!Array.isArray(q.sourceRef),'MISSING_SOURCE');
    need(!q.image&&!q.audio,'UNBOUND_MEDIA_ID');
    const v=q.reviewDetail?.studyV2;
    need(!v||(v.version===2&&v.status==='draft'),'REVIEW_NOT_DRAFT');
    need(q.section!=='聴解'||q.audioContentStatus==='NOT_DONE'||typeof q.audioContentStatus==='string','MISSING_AUDIO_STATUS');
  }
  return p;
}
export function planBatch(papers, existing=[]) {
  need(Array.isArray(papers)&&papers.length>0&&Array.isArray(existing),'INVALID_BATCH');
  const seen=new Set();return papers.map(p=>{validateStage(p);need(!seen.has(p.slug),'DUPLICATE_PERIOD');seen.add(p.slug);const old=existing.filter(x=>x.slug===p.slug);need(old.length<=1,'AMBIGUOUS_EXISTING');if(!old.length)return {slug:p.slug,action:'INSERT_STAGING',count:p.questions.length};const x=old[0];if(x.ready)return {slug:p.slug,action:'KEEP_PUBLISHED',count:x.questions?.length??null};return {slug:p.slug,action:eq(x.questions,p.questions)&&x.level===p.level?'RESUME_IDENTICAL_STAGE':'HOLD_STAGE_CONFLICT',count:p.questions.length};});
}
export function makeStageSql(papers, ownerEmail) {
  planBatch(papers);need(typeof ownerEmail==='string'&&/^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(ownerEmail),'INVALID_OWNER_EMAIL');
  const payload=Buffer.from(JSON.stringify(papers));need(payload.length<=1_200_000,'BATCH_TOO_LARGE');
  const b64=payload.toString('base64');const digest=hash(payload);
  // SQL is private and must be executed by authorized admin; conflicts roll back all inserts.
  return `begin;\ndo $batch$\ndeclare raw bytea := decode('${b64}','base64'); a jsonb; p jsonb; old record; owner uuid; n integer;\nbegin\n if encode(sha256(raw),'hex') <> '${digest}' then raise exception 'STAGE_HASH_MISMATCH'; end if;\n a := convert_from(raw,'UTF8')::jsonb;\n select count(*),min(u.id::text)::uuid into n,owner from auth.users u where lower(u.email)=lower('${ownerEmail}') and exists(select 1 from public.jp_private_papers a5 where a5.owner_id=u.id and a5.slug='n5-2010-2011' and a5.ready) and exists(select 1 from public.jp_private_papers a4 where a4.owner_id=u.id and a4.slug='n4-2010-2011' and a4.ready);\n if n<>1 then raise exception 'OWNER_MISMATCH'; end if;\n perform pg_advisory_xact_lock(hashtext('jp-go-private-stage'),hashtext(owner::text));\n for p in select value from jsonb_array_elements(a) loop\n   if p->'ready' <> 'false'::jsonb or p->'exam_minutes' <> 'null'::jsonb then raise exception 'STAGING_ONLY'; end if;\n   select x.ready,x.level,x.questions into old from public.jp_private_papers x where x.owner_id=owner and x.slug=p->>'slug' for update;\n   if found then\n     if old.ready or old.level<>p->>'level' or old.questions is distinct from p->'questions' then raise exception 'EXISTING_PAPER_CONFLICT'; end if;\n   else\n     insert into public.jp_private_papers(owner_id,slug,title,level,exam_period,exam_minutes,ready,questions) values(owner,p->>'slug',p->>'title',p->>'level',p->>'exam_period',null,false,p->'questions');\n   end if;\n end loop;\nend $batch$;\ncommit;\n`;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2); const mode=args[0];need(['--dry-run','--stage-sql'].includes(mode),'EXPLICIT_MODE_REQUIRED');need(args[1],'MANIFEST_REQUIRED');const p=JSON.parse(readFileSync(args[1],'utf8'));const papers=Array.isArray(p)?p:[p];
 if(mode==='--dry-run'){const existing=args[2]?JSON.parse(readFileSync(args[2],'utf8')):[];console.log(JSON.stringify(planBatch(papers,existing),null,2));}
 else {need(args[2]&&process.env.JLPT_STAGE_OWNER_EMAIL,'OUTPUT_AND_OWNER_REQUIRED');writeFileSync(args[2],makeStageSql(papers,process.env.JLPT_STAGE_OWNER_EMAIL),{flag:'wx',mode:0o600});console.log(JSON.stringify({stageSqlCreated:true,papers:papers.length}));}
}
