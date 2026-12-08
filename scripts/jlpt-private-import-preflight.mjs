// Run locally on a private, reviewed source bundle. Never commit raw exam data or credentials.
import { createHash, randomUUID } from "node:crypto";
import { readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

export const TIMING_SOURCE = "https://www.jlpt.jp/guideline/testsections.html";
export function examMinutes(level, year, month, endYear=year) {
  if (!["N1","N2","N3","N4","N5"].includes(level) || !Number.isInteger(year) || year<2010 ||
      !Number.isInteger(endYear) || endYear<year || (month!=null && ![7,12].includes(month)) ||
      (month!=null && endYear!==year)) throw Error("Invalid exam period");
  if (level==="N2") return {mock_theory:105,mock_listening:50};
  if (level==="N3") return {mock_vocab:30,mock_grammar_reading:70,mock_listening:40};
  const threshold=level==="N1"?2022:2020;
  const before=endYear<threshold || (endYear===threshold && year===endYear && month===7);
  const after=year>threshold || (year===threshold && year===endYear && month===12);
  // Ambiguous cutoff year or a range crossing a change: retain practice only.
  if (!before&&!after) return null;
  if (level==="N1") return {mock_theory:110,mock_listening:before?60:55};
  if (level==="N4") return {mock_vocab:before?30:25,mock_grammar_reading:before?60:55,mock_listening:35};
  return {mock_vocab:before?25:20,mock_grammar_reading:before?50:40,mock_listening:30};
}
const nonempty=x=>typeof x==="string"&&x.trim().length>0;
const sha=x=>createHash("sha256").update(x).digest("hex");
function fail(message){throw Error(message);}
function checkedFile(root,file,hash){
  if(!nonempty(file)||!/^([0-9a-f]{64})$/.test(hash)) fail("Missing source path or SHA256");
  const full=realpathSync(resolve(root,file)); const rel=relative(root,full);
  if(rel.startsWith("..")||isAbsolute(rel)||!statSync(full).isFile()) fail("File outside private bundle");
  const bytes=readFileSync(full);
  if(sha(bytes)!==hash) fail("SHA256 mismatch: "+file);
  return {full,bytes:bytes.length};
}
export function prepare(manifestPath){
  const root=realpathSync(dirname(resolve(manifestPath)));
  const m=JSON.parse(readFileSync(manifestPath,"utf8"));
  if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(m.slug)||!nonempty(m.title)||!nonempty(m.periodLabel)) fail("Missing original paper identity");
  const minutes=examMinutes(m.level,m.year,m.month,m.endYear??m.year);
  if(!m.review?.content||!m.review?.answers||!m.review?.images||!m.review?.audio||!m.review?.usageRights||!nonempty(m.review?.reviewer)||!nonempty(m.review?.rightsBasis)) fail("Source and rights review required before staging");
  if(!Array.isArray(m.sources)||!m.sources.some(s=>s.role==="questions")||!m.sources.some(s=>s.role==="answers")) fail("Question and answer sources required");
  for(const src of m.sources) checkedFile(root,src.file,src.sha256);
  if(!Array.isArray(m.questions)||!m.questions.length||!Array.isArray(m.assets)) fail("Missing questions or media");
  const allowed=new Set(["文字・語彙","文法・読解","文法","読解","聴解","文字・語彙・文法・読解"]);
  const assets=new Map();const seenKeys=new Set();
  for(const a of m.assets){
    if(!nonempty(a.localId)||assets.has(a.localId)||!nonempty(a.file)||!nonempty(a.objectKey)||
      !a.objectKey.startsWith("private-jlpt/"+m.slug+"/")||
      !/^private-jlpt\/[a-z0-9-]+\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\.(m4a|mp3|ogg|png|webp|jpg|pdf)$/.test(a.objectKey)||seenKeys.has(a.objectKey)) fail("Invalid or duplicate private asset");
    if(!["audio","image","document"].includes(a.type)|| (a.type==="audio")!==/\.(m4a|mp3|ogg)$/.test(a.objectKey)) fail("Invalid media type");
    const info=checkedFile(root,a.file,a.sha256);seenKeys.add(a.objectKey);
    assets.set(a.localId,{id:randomUUID(),object_key:a.objectKey,sha256:a.sha256,type:a.type,bytes:info.bytes,file:a.file});
  }
  if([...assets.values()].filter(a=>a.type==="audio").length!==1) fail("Exactly one full-paper audio required");
  const refs=new Set();const counts={};const questions=m.questions.map((q,i)=>{
    if(!allowed.has(q.section)||!nonempty(q.label)||typeof q.prompt!=="string"||!Array.isArray(q.options)||q.options.length<2||q.options.length>4||
      q.options.some(x=>!nonempty(x))||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length||
      !nonempty(q.sourceRef)||!nonempty(q.answerRef)||refs.has(q.sourceRef)) fail("Invalid, unreferenced or duplicate question "+(i+1));
    refs.add(q.sourceRef);counts[q.section]=(counts[q.section]??0)+1;
    let image;
    if(q.image){const asset=assets.get(q.image);if(!asset||asset.type!=="image") fail("Missing question image "+(i+1));image=asset.id;}
    return {section:q.section,label:q.label,prompt:q.prompt,options:q.options,answer:q.answer,...(q.passage?{passage:q.passage}:{}),...(q.underline?{underline:q.underline}:{}),...(image?{image}:{})};
  });
  if(!counts["聴解"]||questions.length===counts["聴解"]) fail("Both theory and listening sections required");
  if(["N3","N4","N5"].includes(m.level)&&(!counts["文字・語彙"]||!(counts["文法・読解"]||counts["文法"]||counts["読解"]))) fail("Separate vocabulary and grammar/reading required");
  if(m.expectedCount!==questions.length) fail("Question count must match reviewed source");
  return {paper:{slug:m.slug,title:m.title,level:m.level,exam_period:m.periodLabel,exam_minutes:minutes,questions,ready:false},
    assets:[...assets.values()],audit:{counts,questionCount:questions.length,mediaBytes:[...assets.values()].reduce((sum,a)=>sum+a.bytes,0),timingSource:TIMING_SOURCE,rightsBasis:m.review.rightsBasis,reviewer:m.review.reviewer,sourceSha256:m.sources.map(s=>({role:s.role,sha256:s.sha256}))}};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [manifest,output]=process.argv.slice(2);
  if(!manifest||!output) fail("Usage: node scripts/jlpt-private-import-preflight.mjs /private/manifest.json /private/staged.json");
  const result=prepare(manifest);
  // Never overwrite a previously prepared bundle. Staging is NOT publication.
  writeFileSync(output,JSON.stringify(result,null,2),{flag:"wx",mode:0o600});
  console.log(JSON.stringify({slug:result.paper.slug,questions:result.audit.questionCount,counts:result.audit.counts,mediaBytes:result.audit.mediaBytes,timing:result.paper.exam_minutes,ready:false}));
}
