// Only sanitized status codes and aggregate counts may reach public Actions logs.
import { execFileSync } from "node:child_process";
import { createHash, createCipheriv, createDecipheriv, randomBytes, hkdfSync } from "node:crypto";
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync, appendFileSync } from "node:fs";
import { resolve, dirname, relative, isAbsolute } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { prepare } from "./jlpt-private-import-preflight.mjs";

export function validateRequest(r) {
  if(!r || !["disabled","probe","import","diagnose","bootstrap","extract","review_media","resume_media","batch_images"].includes(r.mode)) throw Error("INVALID_MODE");
  if(r.referenceAuditSha!==undefined&&(r.mode!=="review_media"||!["n4-2018","n5-2018"].includes(r.slug)||typeof r.referenceAuditSha!=="string"||!/^[0-9a-f]{64}$/.test(r.referenceAuditSha))) throw Error("REFERENCE_SCOPE");
  if(r.localQaSha!==undefined&&(r.mode!=="review_media"||!["n4-2021-07","n4-2021-12","n5-2021-12"].includes(r.slug)||r.referenceAuditSha!==undefined||typeof r.localQaSha!=="string"||!/^[0-9a-f]{64}$/.test(r.localQaSha))) throw Error("LOCAL_QA_SCOPE");
  if(r.mode==="resume_media"){if(typeof r.resumeAuditSha!=="string"||!/^[a-f0-9]{64}$/.test(r.resumeAuditSha)||!/^n[1-5]-20\d{2}-(07|12)$/.test(r.slug))throw Error("RESUME_REQUEST_INVALID");}
  else if(r.resumeAuditSha!==undefined)throw Error("RESUME_SCOPE");
  if(r.mode==="batch_images"){assert(["v07-batch-images-20261212","v09-n3-batch-images-20261212","r20-n3-2023-12-media","r25-n5-n4-combined-media","r29-n54-n3-combined-media"].includes(r.requestId)&&Object.keys(r).length===2,"BATCH_REQUEST_INVALID");return r;}
  if(r.mode==="disabled"||r.mode==="diagnose"||r.mode==="bootstrap") return r;
  if(typeof r.slug!=="string"||r.slug.trim()!==r.slug||!/^n[1-5]-20\d{2}(?:-(?:07|12|20\d{2}))?$/.test(r.slug)) throw Error("INVALID_SLUG");
  if(typeof r.requestId!=="string"||r.requestId.trim()!==r.requestId||!/^[-A-Za-z0-9_]{1,60}$/.test(r.requestId)) throw Error("INVALID_REQUEST_ID");
  if(r.mode==="probe" && r.slug!=="n5-2012-12") throw Error("PROBE_NOT_CONFIGURED");
  if(r.mode==="extract" && !/^n[1-5]-20\d{2}(?:-(?:07|12))?$/.test(r.slug)) throw Error("EXTRACT_PERIOD_INVALID");
  if(r.mode==="review_media" && !/^n[1-5]-20\d{2}(?:-(?:07|12))?$/.test(r.slug)) throw Error("REVIEW_PERIOD_INVALID");
  return r;
}
const MAX_BYTES=150*1024*1024, MAX_OBJECTS=100, MAX_QUESTIONS=200;
const sha=b=>createHash("sha256").update(b).digest("hex");
export function dropboxHash(b) {
  const h=createHash("sha256");
  for(let i=0;i<b.length;i+=4*1024*1024) h.update(createHash("sha256").update(b.subarray(i,i+4*1024*1024)).digest());
  return h.digest("hex");
}
export function safeRelative(name) {
  if(typeof name!=="string"||!name||name.length>400||name.includes("\\")||name.includes("\0")||isAbsolute(name)||name.split("/").some(x=>!x||x==="."||x==="..")) throw Error("UNSAFE_PATH");
  return name;
}
// One account connection for every level; constrain reads to explicit JLPT locations.
export function sourcePaths(raw) {
  if(typeof raw!=="string"||!raw.startsWith("/")||raw.includes("..")||raw.includes("//")||raw.includes("\\")) throw Error("INVALID_ROOT");
  const root=raw.replace(/\/$/,"");
  const base=root||"/JLPT";
  return {pilot:base==="/n5-n4"?base:base+"/n5-n4",reviewed:base+"/reviewed"};
}
// Only enumerated, existing Dropbox period folders; never accept caller-provided paths.
const N3_PERIOD_FOLDERS=Object.freeze({
  "n3-2018-07": "N3 7-2018",
  "n3-2018-12": "N3_12-2018",
  "n3-2019-07": "N3 7-2019",
  "n3-2019-12": "N3 12-2019",
  "n3-2020-12": "N3_12-2020",
  "n3-2021-07": "N3 7-2021",
  "n3-2021-12": "N3_12-2021",
  "n3-2022-07": "N3 7-2022",
  "n3-2022-12": "N3_12-2022",
  "n3-2023-07": "N3 7-2023",
  "n3-2023-12": "N3_12-2023",
  "n3-2024-07": "N3 T7-2024"
});
export function periodFolder(base,slug){
  if(!/^n[1-5]-20\d{2}(?:-(?:07|12))?$/.test(slug))throw Error("INVALID_PERIOD_FOLDER");
  const [,year,month]=slug.split("-");
  const name=Object.hasOwn(N3_PERIOD_FOLDERS,slug)?N3_PERIOD_FOLDERS[slug]:year+"年"+(month?Number(month)+"月":"");
  return base+"/"+safeRelative(name);
}
// Resolve exactly one source PDF in the requested period; reject ambiguous or answer-only files.
export function selectExtractPdf(entries,level){
  const candidates=entries.filter(e=>e[".tag"]==="file" && typeof e.name==="string" && new RegExp("(?:^|[^A-Za-z0-9])"+level+"(?![0-9])","i").test(e.name) && /\.pdf$/i.test(e.name) && !/đáp án|dap an|script|answer|解答|答案|听力原文|聴解原文/i.test(e.name));
  if(candidates.length!==1) throw Error("SOURCE_PDF_AMBIGUOUS_OR_MISSING");
  return safeRelative(candidates[0].name);
}
export function selectSourceAudio(entries,level){
  const candidates=entries.filter(e=>e[".tag"]==="file" && typeof e.name==="string" && new RegExp("(?:^|[^A-Za-z0-9])"+level+"(?![0-9])","i").test(e.name) && /\.(mp3|m4a|ogg)$/i.test(e.name));
  if(candidates.length!==1) throw Error("SOURCE_AUDIO_AMBIGUOUS_OR_MISSING");
  return safeRelative(candidates[0].name);
}
const requireEnv=k=>{if(!process.env[k]) throw Error("MISSING_"+k);return process.env[k];};
const assert=(v,code)=>{if(!v) throw Error(code);};
let stage="REQUEST";
// Offline OAuth credential is stored only as authenticated ciphertext in the private bucket.
// Both independent environment secrets are needed to decrypt it. No token is printed.
const TOKEN_KEY="internal/jlpt-import/dropbox-refresh-v1.enc";
function tokenKey(){
  return Buffer.from(hkdfSync("sha256",Buffer.from(requireEnv("DROPBOX_APP_SECRET")+"\0"+requireEnv("R2_SECRET_ACCESS_KEY")),Buffer.from("jp-go-jlpt-oauth-v1"),Buffer.from(requireEnv("DROPBOX_APP_KEY")),32));
}
export function encryptRefresh(token,key){
  assert(typeof token==="string"&&token.length>0&&token.length<8192,"INVALID_REFRESH");
  const iv=randomBytes(12),cipher=createCipheriv("aes-256-gcm",key,iv);
  cipher.setAAD(Buffer.from(TOKEN_KEY));
  return Buffer.concat([iv,cipher.update(token,"utf8"),cipher.final(),cipher.getAuthTag()]);
}
export function decryptRefresh(data,key){
  assert(data.length>28&&data.length<8220,"INVALID_CIPHERTEXT");
  const dec=createDecipheriv("aes-256-gcm",key,data.subarray(0,12));
  dec.setAAD(Buffer.from(TOKEN_KEY));dec.setAuthTag(data.subarray(-16));
  return Buffer.concat([dec.update(data.subarray(12,-16)),dec.final()]).toString("utf8");
}
async function oauthStorage(){
  const {S3Client,GetObjectCommand,PutObjectCommand}=await import("@aws-sdk/client-s3");
  const url=new URL(requireEnv("R2_ENDPOINT"));
  assert(url.protocol==="https:"&&/^[a-f0-9]{32}\.r2\.cloudflarestorage\.com$/.test(url.hostname)&&url.pathname==="/"&&!url.username&&!url.password&&!url.search&&!url.hash,"INVALID_R2_ENDPOINT");
  const Bucket=requireEnv("R2_BUCKET");
  const client=new S3Client({endpoint:url.origin,region:"auto",forcePathStyle:true,requestChecksumCalculation:"WHEN_REQUIRED",responseChecksumValidation:"WHEN_REQUIRED",credentials:{accessKeyId:requireEnv("R2_ACCESS_KEY_ID"),secretAccessKey:requireEnv("R2_SECRET_ACCESS_KEY")}});
  return {client,async read(){
    let g;try{g=await client.send(new GetObjectCommand({Bucket,Key:TOKEN_KEY}),{abortSignal:AbortSignal.timeout(20000)});}catch(e){if(e?.$metadata?.httpStatusCode===404)return null;throw e;}
    assert(g.ContentLength>28&&g.ContentLength<8220,"INVALID_CIPHERTEXT");
    return decryptRefresh(Buffer.from(await g.Body.transformToByteArray()),tokenKey());
  },async save(token){
    const Body=encryptRefresh(token,tokenKey());
    await client.send(new PutObjectCommand({Bucket,Key:TOKEN_KEY,Body,ContentType:"application/octet-stream",IfNoneMatch:"*"}),{abortSignal:AbortSignal.timeout(20000)});
  }};
}
async function getRefresh(){
  if(process.env.DROPBOX_REFRESH_TOKEN)return process.env.DROPBOX_REFRESH_TOKEN;
  const store=await oauthStorage();
  try{const token=await store.read();assert(token,"OFFLINE_TOKEN_MISSING");return token;}finally{store.client.destroy();}
}
async function exchange(grant){
  const res=await fetch("https://api.dropboxapi.com/oauth2/token",{method:"POST",body:new URLSearchParams({...grant,client_id:requireEnv("DROPBOX_APP_KEY"),client_secret:requireEnv("DROPBOX_APP_SECRET")}),signal:AbortSignal.timeout(20000),redirect:"error"});
  assert(res.ok,"DROPBOX_OAUTH_REJECTED");return await res.json();
}
async function bootstrap(){
  stage="OAUTH_STORAGE";
  const store=await oauthStorage();
  try{
    const existing=await store.read();
    if(existing){stage="OAUTH_VERIFY";const out=await exchange({grant_type:"refresh_token",refresh_token:existing});assert(out.access_token,"NO_ACCESS_TOKEN");console.log("DROPBOX_OFFLINE_TOKEN_ALREADY_VERIFIED");return;}
    stage="OAUTH_EXCHANGE";
    const out=await exchange({grant_type:"authorization_code",code:requireEnv("DROPBOX_AUTH_CODE")});
    assert(out.refresh_token,"NO_REFRESH_TOKEN");
    stage="OAUTH_SAVE";await store.save(out.refresh_token);
    const saved=await store.read();assert(saved===out.refresh_token,"TOKEN_READBACK_FAILED");
    stage="OAUTH_VERIFY";const test=await exchange({grant_type:"refresh_token",refresh_token:saved});assert(test.access_token,"NO_ACCESS_TOKEN");
    console.log("DROPBOX_OFFLINE_TOKEN_SAVED_AND_VERIFIED");
  }finally{store.client.destroy();}
}

// Derive the sole existing private-paper owner only when both original papers agree.
async function resolveOwner(db){
  const {data,error}=await db.from("jp_private_papers").select("owner_id,slug").in("slug",["n5-2010-2011","n4-2010-2011"]).eq("ready",true).limit(3);
  assert(!error&&data?.length===2&&new Set(data.map(x=>x.slug)).size===2&&new Set(data.map(x=>x.owner_id)).size===1,"OWNER_NOT_UNIQUE");
  const owner=data[0].owner_id;
  assert(/^[0-9a-f-]{36}$/i.test(owner),"INVALID_OWNER");
  if(process.env.JLPT_IMPORT_OWNER)assert(process.env.JLPT_IMPORT_OWNER===owner,"OWNER_MISMATCH");
  return owner;
}

// Read-only independent checks: never print credentials, object names, document contents or API errors.
async function diagnose(){
  const result={mode:"diagnose",importEnabled:process.env.JLPT_IMPORT_ENABLED==="yes"};
  const has=k=>Boolean(process.env[k]);
  async function check(name,keys,fn){
    const missing=keys.filter(k=>!has(k));
    if(missing.length){result[name]={status:"missing",missing};return;}
    try{result[name]=await fn();}catch{result[name]={status:"failed"};}
  }
  await check("r2",["R2_ENDPOINT","R2_BUCKET","R2_ACCESS_KEY_ID","R2_SECRET_ACCESS_KEY"],async()=>{
    const {S3Client,ListObjectsV2Command}=await import("@aws-sdk/client-s3");
    const url=new URL(requireEnv("R2_ENDPOINT"));
  assert(url.protocol==="https:"&&/^[a-f0-9]{32}\.r2\.cloudflarestorage\.com$/.test(url.hostname)&&url.pathname==="/"&&!url.username&&!url.password&&!url.search&&!url.hash,"INVALID_ENDPOINT");
    const client=new S3Client({endpoint:url.origin,region:"auto",forcePathStyle:true,requestChecksumCalculation:"WHEN_REQUIRED",responseChecksumValidation:"WHEN_REQUIRED",credentials:{accessKeyId:requireEnv("R2_ACCESS_KEY_ID"),secretAccessKey:requireEnv("R2_SECRET_ACCESS_KEY")}});
    try{await client.send(new ListObjectsV2Command({Bucket:requireEnv("R2_BUCKET"),MaxKeys:1,Prefix:"private-jlpt/"}),{abortSignal:AbortSignal.timeout(20000)});return {status:"read_ok",writeTested:false};}finally{client.destroy();}
  });
  await check("dropbox",["DROPBOX_APP_KEY","DROPBOX_APP_SECRET","DROPBOX_SOURCE_ROOT"],async()=>{
  const paths=sourcePaths(requireEnv("DROPBOX_SOURCE_ROOT"));
    
    const resp=await fetch("https://api.dropboxapi.com/oauth2/token",{method:"POST",body:new URLSearchParams({grant_type:"refresh_token",refresh_token:await getRefresh(),client_id:requireEnv("DROPBOX_APP_KEY"),client_secret:requireEnv("DROPBOX_APP_SECRET")}),signal:AbortSignal.timeout(20000),redirect:"error"});
    assert(resp.ok,"AUTH_FAILED");
    const {access_token:token}=await resp.json();assert(token,"NO_TOKEN");
    const meta=await fetch("https://api.dropboxapi.com/2/files/get_metadata",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({path:paths.pilot+"/2012年12月/N5-2012年12月.pdf"}),signal:AbortSignal.timeout(20000),redirect:"error"});
    assert(meta.ok,"METADATA_FAILED");
    const m=await meta.json();assert(m.size>0,"EMPTY_SOURCE");return {status:"metadata_ok",bytes:m.size,downloadTested:false};
  });
  await check("supabase",["SUPABASE_URL","SUPABASE_IMPORT_KEY"],async()=>{
    const url=new URL(requireEnv("SUPABASE_URL"));
    assert(url.protocol==="https:"&&url.hostname==="frqujwlswqmtsxnqnwwc.supabase.co"&&url.pathname==="/"&&!url.username&&!url.password&&!url.search&&!url.hash,"INVALID_TARGET");
    const {createClient}=await import("@supabase/supabase-js");
    const db=createClient(url.origin,requireEnv("SUPABASE_IMPORT_KEY"),{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await db.from("jp_private_papers").select("id").eq("owner_id",await resolveOwner(db)).eq("slug","n5-2010-2011").eq("ready",true).maybeSingle();
    assert(!error&&data,"PAPER_NOT_FOUND");return {status:"read_ok",writeTested:false};
  });
  console.log("JLPT_DIAGNOSTICS "+JSON.stringify(result));
  if(!result.importEnabled||result.r2.status!=="read_ok"||result.dropbox.status!=="metadata_ok"||result.supabase.status!=="read_ok")process.exitCode=1;
}
async function main(){
  const r=validateRequest(JSON.parse(readFileSync("ops/jlpt-import-request.json","utf8")));
  if(process.argv.includes("--request")){
    appendFileSync(requireEnv("GITHUB_OUTPUT"),"active="+(r.mode!=="disabled")+"\n");
    return;
  }
  if(r.mode==="disabled") return;
  assert(process.env.GITHUB_REF==="refs/heads/main","WRONG_BRANCH");
  if(r.mode==="diagnose"){await diagnose();return;}
  if(r.mode==="bootstrap"){await bootstrap();return;}
  const batchUpload=r.mode==="batch_images"&&process.env.GITHUB_EVENT_NAME==="workflow_dispatch"&&process.env.JLPT_BATCH_UPLOAD==="true";
  if(r.mode==="import"||r.mode==="resume_media"||batchUpload)assert(process.env.JLPT_IMPORT_ENABLED==="yes","IMPORT_NOT_ENABLED");
  stage="CONFIG";
  const paths=sourcePaths(requireEnv("DROPBOX_SOURCE_ROOT"));
  
  const endpoint=new URL(requireEnv("R2_ENDPOINT"));
  assert(endpoint.protocol==="https:"&&/^[a-f0-9]{32}\.r2\.cloudflarestorage\.com$/.test(endpoint.hostname)&&endpoint.pathname==="/"&&!endpoint.username&&!endpoint.password&&!endpoint.search&&!endpoint.hash,"INVALID_R2_ENDPOINT");
  const bucket=requireEnv("R2_BUCKET");
  assert(/^[a-z0-9-]{3,63}$/.test(bucket),"INVALID_BUCKET");
  const supabaseUrl=new URL(requireEnv("SUPABASE_URL"));
  assert(supabaseUrl.protocol==="https:"&&supabaseUrl.hostname==="frqujwlswqmtsxnqnwwc.supabase.co"&&supabaseUrl.pathname==="/"&&!supabaseUrl.username&&!supabaseUrl.password&&!supabaseUrl.search&&!supabaseUrl.hash,"INVALID_SUPABASE_TARGET");

  const {createClient}=await import("@supabase/supabase-js");
  const {S3Client,GetObjectCommand,HeadObjectCommand,PutObjectCommand}=await import("@aws-sdk/client-s3");
  const db=createClient(supabaseUrl.origin,requireEnv("SUPABASE_IMPORT_KEY"),{auth:{persistSession:false,autoRefreshToken:false}});
  stage="DB_OWNER_CHECK";
  const owner=await resolveOwner(db);
  const s3=new S3Client({endpoint:endpoint.origin,region:"auto",forcePathStyle:true,requestChecksumCalculation:"WHEN_REQUIRED",responseChecksumValidation:"WHEN_REQUIRED",credentials:{accessKeyId:requireEnv("R2_ACCESS_KEY_ID"),secretAccessKey:requireEnv("R2_SECRET_ACCESS_KEY")}});
  stage="DROPBOX_AUTH";
  const tokenResponse=await fetch("https://api.dropboxapi.com/oauth2/token",{method:"POST",body:new URLSearchParams({grant_type:"refresh_token",refresh_token:await getRefresh(),client_id:requireEnv("DROPBOX_APP_KEY"),client_secret:requireEnv("DROPBOX_APP_SECRET")}),signal:AbortSignal.timeout(20000),redirect:"error"});
  assert(tokenResponse.ok,"DROPBOX_AUTH_FAILED");
  const {access_token:token}=await tokenResponse.json();assert(token,"DROPBOX_NO_TOKEN");
  const r29Media=r.mode==="batch_images"&&r.requestId==="r29-n54-n3-combined-media";
  const sourceBudget=r29Media?300*1024*1024:MAX_BYTES;
  let total=0,files=0;
  async function download(path){
    assert(++files<=MAX_OBJECTS,"TOO_MANY_FILES");
    const p=await fetch("https://content.dropboxapi.com/2/files/download",{method:"POST",headers:{Authorization:"Bearer "+token,"Dropbox-API-Arg":JSON.stringify({path}).replace(/[\u007f-\uffff]/g,x=>"\\u"+x.charCodeAt(0).toString(16).padStart(4,"0"))},signal:AbortSignal.timeout(r29Media?180000:90000),redirect:"error"});
    assert(p.ok,"DROPBOX_DOWNLOAD_FAILED");
    const meta=JSON.parse(p.headers.get("dropbox-api-result")??"{}");
    assert(Number.isSafeInteger(meta.size)&&meta.size>0&&total+meta.size<=sourceBudget,"SOURCE_SIZE_LIMIT");
    const reader=p.body.getReader();const chunks=[];let n=0;
    try{for(;;){const {done,value}=await reader.read();if(done)break;n+=value.length;assert(n<=meta.size&&total+n<=sourceBudget,"SOURCE_SIZE_LIMIT");chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
    const b=Buffer.concat(chunks);assert(b.length===meta.size&&dropboxHash(b)===meta.content_hash,"DROPBOX_HASH_MISMATCH");total+=b.length;return b;
  }
  if(r29Media){
    const {runR29MediaBatch}=await import("./jlpt-private-r29-media.mjs");
    await runR29MediaBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,dryRun:!batchUpload,gate:process.env.JLPT_IMPORT_ENABLED,eventName:process.env.GITHUB_EVENT_NAME,setStage:value=>{stage=value;}});return;
  }
  if(r.mode==="batch_images"&&r.requestId==="r25-n5-n4-combined-media"){
    const {runR25MediaBatch}=await import("./jlpt-private-r25-media.mjs");
    await runR25MediaBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,dryRun:!batchUpload,gate:process.env.JLPT_IMPORT_ENABLED,eventName:process.env.GITHUB_EVENT_NAME,setStage:value=>{stage=value;}});return;
  }
  if(r.mode==="batch_images"&&r.requestId==="r20-n3-2023-12-media"){
    const {runR20MediaBatch}=await import("./jlpt-private-r20-media.mjs");
    await runR20MediaBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,dryRun:!batchUpload,gate:process.env.JLPT_IMPORT_ENABLED,eventName:process.env.GITHUB_EVENT_NAME,setStage:value=>{stage=value;}});return;
  }
  if(r.mode==="batch_images"){
    const {runImageBatch}=await import("./jlpt-private-batch-image.mjs");
    await runImageBatch({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,scope:r.requestId==="v09-n3-batch-images-20261212"?"n3":"n45",dryRun:!batchUpload,gate:process.env.JLPT_IMPORT_ENABLED,setStage:value=>{stage=value;}});return;
  }
  async function periodSources(){
    const [levelCode,year,month]=r.slug.split("-");
    const level=levelCode.toUpperCase();
    const base=Number(levelCode[1])>=4?paths.pilot:paths.reviewed.replace(/\/reviewed$/,"")+"/"+level;
    const folder=periodFolder(base,r.slug);
    let res=await fetch("https://api.dropboxapi.com/2/files/list_folder",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({path:folder,recursive:true,limit:100}),signal:AbortSignal.timeout(20000),redirect:"error"});
    assert(res.ok,"SOURCE_LIST_FAILED");
    let listing=await res.json(), entries=listing.entries;
    assert(Array.isArray(entries),"SOURCE_LIST_INVALID");
    for(let page=0;listing.has_more;page++){
      assert(page<5 && typeof listing.cursor==="string","SOURCE_LIST_LIMIT");
      res=await fetch("https://api.dropboxapi.com/2/files/list_folder/continue",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({cursor:listing.cursor}),signal:AbortSignal.timeout(20000),redirect:"error"});
      assert(res.ok,"SOURCE_LIST_FAILED");listing=await res.json();assert(Array.isArray(listing.entries),"SOURCE_LIST_INVALID");entries.push(...listing.entries);
    }
    function checkedPath(name){
      const matched=entries.filter(e=>e[".tag"]==="file"&&e.name===name);
      assert(matched.length===1,"SOURCE_FILE_AMBIGUOUS");
      const p=matched[0].path_display??(folder+"/"+name);
      assert(typeof p==="string"&&p.toLowerCase().startsWith(folder.toLowerCase()+"/"),"SOURCE_PATH_OUTSIDE_PERIOD");
      safeRelative(p.slice(folder.length+1));return p;
    }
    return {level,year:Number(year),month:month?Number(month):null,pdf:checkedPath(selectExtractPdf(entries,level)),audio:()=>checkedPath(selectSourceAudio(entries,level)),answerFile:name=>checkedPath(safeRelative(name))};
  }
  stage="DB_CHECK";
  const existing=await db.from("jp_private_papers").select("id,ready,level,questions").eq("owner_id",owner).eq("slug",r.slug).maybeSingle();
  assert(!existing.error,"DB_READ_FAILED");
  if(r.mode==="resume_media"){
    assert(existing.data&&!existing.data.ready,"RESUME_STAGE_REQUIRED");
    const {resumeMedia}=await import("./jlpt-private-resume-media.mjs");
    await resumeMedia({db,download,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,owner,slug:r.slug,manifestHash:r.resumeAuditSha,existing:existing.data,setStage:value=>{stage=value;}});
    return;
  }
  if(existing.data?.ready){console.log("ALREADY_READY");return;}
  if(r.mode==="review_media"){
    if(r.localQaSha){await localPeriodMediaQa({db,download,sourceSet:await periodSources(),slug:r.slug,sourceHash:r.localQaSha});return;}
    if(r.referenceAuditSha){
      const {verifyOfficialAudio}=await import("./jlpt-audio-reference.mjs");
      await verifyOfficialAudio({db,s3,bucket,GetObjectCommand,slug:r.slug,reviewHash:r.referenceAuditSha,setStage:value=>{stage=value;}});return;
    }
    if(["n4-2012","n5-2012-12"].includes(r.slug)){
      const {reviewMedia}=await import("./jlpt-review-media.mjs");
      await reviewMedia({db,download,paths,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,setStage:value=>{stage=value;},owner,requestedSlug:r.slug});return;
    }
    // Private media review does not stage or publish a paper; retain the import gate for mode=import.
    stage="REVIEW_SOURCE_LIST";
    await reviewPrivatePeriod({db,download,sourceSet:await periodSources(),s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,slug:r.slug});return;
  }
  if(r.mode==="extract"){
    stage="EXTRACT_SOURCE";
    const sourceSet=await periodSources();
    const pdf=await download(sourceSet.pdf);
    assert(pdf.subarray(0,5).toString()==="%PDF-","SOURCE_FORMAT");
    const hash=sha(pdf);
    const work=mkdtempSync(resolve(tmpdir(),"jp-jlpt-review-"));
    try{
      const source=resolve(work,"source.pdf");writeFileSync(source,pdf,{mode:0o600});
      const info=execFileSync("pdfinfo",[source],{encoding:"utf8",timeout:20000,stdio:["ignore","pipe","pipe"]});
      const count=Number(info.match(/^Pages:\s+(\d+)\s*$/m)?.[1]);
      assert(Number.isInteger(count)&&count>=1&&count<=120,"PAGE_LIMIT");
      const old=await db.from("jp_jlpt_import_review_pages").select("page_no,page_count").eq("slug",r.slug).eq("source_sha256",hash);
      assert(!old.error,"REVIEW_DB_READ_FAILED");
      const seen=new Set(old.data.map(x=>x.page_no));
      let textPages=0, previewBytes=0, added=0;
      for(let page=1;page<=count;page++){
        if(seen.has(page))continue;
        stage="EXTRACT_PAGE";
        const args=["-f",String(page),"-l",String(page)];
        const txt=execFileSync("pdftotext",[...args,"-layout",source,"-"],{encoding:"utf8",timeout:20000,maxBuffer:100000,stdio:["ignore","pipe","pipe"]});
        const dest=resolve(work,"preview");
        execFileSync("pdftoppm",[...args,"-singlefile","-scale-to","1600","-jpeg","-jpegopt","quality=75",source,dest],{stdio:"ignore",timeout:20000});
        const img=readFileSync(dest+".jpg");
        assert(img.length>0&&img.length<=600000,"PREVIEW_SIZE_LIMIT");
        previewBytes+=img.length;assert(previewBytes<=24*1024*1024,"REVIEW_TOTAL_SIZE_LIMIT");
        if(txt.trim().length>0)textPages++;
        stage="REVIEW_DB_INSERT";
        const row=await db.from("jp_jlpt_import_review_pages").insert({slug:r.slug,source_sha256:hash,page_no:page,page_count:count,extracted_text:txt,preview_base64:img.toString("base64")});
        assert(!row.error,"REVIEW_DB_INSERT_FAILED");added++;
        rmSync(dest+".jpg");
      }
      const verified=await db.from("jp_jlpt_import_review_pages").select("page_no",{count:"exact",head:true}).eq("slug",r.slug).eq("source_sha256",hash);
      assert(!verified.error&&verified.count===count,"REVIEW_COUNT_MISMATCH");
      console.log(JSON.stringify({status:"PRIVATE_REVIEW_READY",pages:count,added,textPages,previewBytes,sourceBytes:pdf.length}));
    }finally{rmSync(work,{recursive:true,force:true});}
    return;
  }
  if(r.mode==="probe"){
    stage="SOURCE_PROBE";
    const pdf=await download(paths.pilot+"/2012年12月/N5-2012年12月.pdf");
    const audio=await download(paths.pilot+"/2012年12月/Nghe N5-2012年12月.m4a");
    assert(pdf.subarray(0,5).toString()==="%PDF-"&&audio.subarray(4,8).toString()==="ftyp","SOURCE_FORMAT");
    stage="R2_READ_PROBE";
    const old=await db.from("jp_private_papers").select("id").eq("owner_id",owner).eq("slug","n5-2010-2011").eq("ready",true).single();assert(!old.error,"EXISTING_PAPER_NOT_FOUND");
    const assets=await db.from("jp_private_paper_assets").select("object_key").eq("paper_id",old.data.id);assert(!assets.error&&assets.data.length>0,"ASSET_LIST_FAILED");
    let bytes=0;for(const a of assets.data){const h=await s3.send(new HeadObjectCommand({Bucket:bucket,Key:a.object_key}));assert(h.ContentLength>0,"R2_ASSET_EMPTY");bytes+=h.ContentLength;}
    // No new objects or DB rows in probe mode; this is not exam publication.
    console.log(JSON.stringify({status:"SOURCE_AND_READ_PROBE_OK",files,sourceBytes:total,existingObjects:assets.data.length,existingBytes:bytes}));return;
  }
  assert(!existing.data,"UNREADY_PAPER_REQUIRES_REVIEW");
  const work=mkdtempSync(resolve(tmpdir(),"jp-jlpt-"));
  try{
    stage="REVIEWED_MANIFEST";
    const base=paths.reviewed+"/"+r.slug;
    const raw=await download(base+"/manifest.json");
    assert(raw.length<=2*1024*1024,"MANIFEST_TOO_LARGE");
    const m=JSON.parse(raw.toString("utf8"));
    assert(m.slug===r.slug&&Array.isArray(m.questions)&&m.questions.length<=MAX_QUESTIONS&&Array.isArray(m.assets)&&Array.isArray(m.sources),"MANIFEST_INVALID");
    const manifest=resolve(work,"manifest.json");writeFileSync(manifest,raw,{mode:0o600});
    const fetched=new Set(["manifest.json"]);
    for(const item of [...m.sources,...m.assets]){
      const name=safeRelative(item.file);
      if(fetched.has(name))continue;
      const dest=resolve(work,name), rel=relative(work,dest);assert(!rel.startsWith("..")&&!isAbsolute(rel),"UNSAFE_PATH");
      mkdirSync(dirname(dest),{recursive:true,mode:0o700});writeFileSync(dest,await download(base+"/"+name),{mode:0o600});fetched.add(name);
    }
    const staged=prepare(manifest);
    assert(staged.paper.questions.length<=MAX_QUESTIONS&&staged.assets.length<=MAX_OBJECTS,"IMPORT_LIMIT");
    stage="R2_UPLOAD";
    // Content-addressed keys only. Existing objects must hash-match; no overwrite of a different asset.
    for(const a of staged.assets){
      assert(a.object_key.includes(a.sha256.slice(0,16)),"OBJECT_KEY_NOT_CONTENT_ADDRESSED");
      const body=readFileSync(resolve(work,safeRelative(a.file)));
      let h;try{h=await s3.send(new HeadObjectCommand({Bucket:bucket,Key:a.object_key}));}catch(e){if(e?.$metadata?.httpStatusCode!==404)throw e;}
      if(!h){await s3.send(new PutObjectCommand({Bucket:bucket,Key:a.object_key,Body:body,ContentLength:body.length,Metadata:{sha256:a.sha256},IfNoneMatch:"*"}));}
      const g=await s3.send(new GetObjectCommand({Bucket:bucket,Key:a.object_key}));const back=Buffer.from(await g.Body.transformToByteArray());
      assert(back.length===body.length&&sha(back)===a.sha256,"R2_VERIFY_FAILED");
    }
    stage="DB_STAGE";
    // No overwrite of an existing paper, even if an interrupted import left it unready.
    const insert=await db.from("jp_private_papers").insert({...staged.paper,owner_id:owner}).select("id").single();
    assert(!insert.error,"DB_INSERT_FAILED");
    const id=insert.data.id;
    const a=await db.from("jp_private_paper_assets").insert(staged.assets.map(x=>({id:x.id,paper_id:id,object_key:x.object_key})));assert(!a.error,"DB_ASSET_INSERT_FAILED");
    const v=await db.from("jp_private_papers").select("id,ready,questions,level").eq("id",id).single();
    const va=await db.from("jp_private_paper_assets").select("id,object_key").eq("paper_id",id);
    assert(!v.error&&!va.error&&v.data.ready===false&&v.data.questions.length===staged.paper.questions.length&&va.data.length===staged.assets.length,"DB_VERIFY_FAILED");
    const ids=new Set(va.data.map(x=>x.id));assert(v.data.questions.every(q=>!q.image||ids.has(q.image)),"DB_IMAGE_LINK_FAILED");
    // Keep staged until an authorized in-app media/answer QA pass. Never publish from an unreviewed automated extraction.
    console.log(JSON.stringify({status:"STAGED_NOT_PUBLISHED",questions:staged.audit.questionCount,mediaObjects:staged.assets.length,mediaBytes:staged.audit.mediaBytes,sourceBytes:total}));
  }finally{rmSync(work,{recursive:true,force:true});}
}

/** Generic owner-only media preparation. No publication or public source output. */
async function reviewPrivatePeriod({db,download,sourceSet,s3,bucket,GetObjectCommand,HeadObjectCommand,PutObjectCommand,slug}){
  // Derived media-review bundle has its own content identity, under the same valid exam slug.
  const mediaSlug=slug;
  stage="REVIEW_DRAFT";
  const a=await db.from("jp_jlpt_import_review_audits").select("source_sha256,audit").eq("slug",slug).eq("audit->>status","reviewed_content_pending_audio_media_qa").single();
  const draft=a.data?.audit,rv=draft?.review;
  assert(!a.error&&draft?.status==="reviewed_content_pending_audio_media_qa"&&rv?.content===true&&rv?.answers===true&&rv?.usageRights===true&&typeof draft.rightsBasis==="string"&&draft.rightsBasis.length>0,"REVIEW_REQUIRED");
  assert(Array.isArray(draft.questions)&&draft.questions.length>0&&draft.questions.length<=MAX_QUESTIONS&&Array.isArray(draft.crops)&&draft.crops.length<MAX_OBJECTS&&typeof draft.answerSource==="string"&&draft.answerSource.length>0,"REVIEW_INVALID");
  assert(Number.isInteger(draft.sourcePageCount)&&draft.sourcePageCount>=1&&draft.sourcePageCount<=120,"PAGE_LIMIT");
  const work=mkdtempSync(resolve(tmpdir(),"jlpt-review-period-"));
  try{
    stage="REVIEW_DOWNLOAD";
    const pdf=await download(sourceSet.pdf),hash=sha(pdf);
    assert(pdf.subarray(0,5).toString()==="%PDF-"&&hash===a.data.source_sha256,"SOURCE_CHANGED");
    writeFileSync(resolve(work,"source.pdf"),pdf,{mode:0o600});
    const sources=[{role:"questions",file:"source.pdf",sha256:hash}];
    if(draft.answerFile){
      assert(typeof draft.answerFile.name==="string"&&/^[a-f0-9]{64}$/.test(draft.answerFile.sha256),"ANSWER_SOURCE_INVALID");
      const ab=await download(sourceSet.answerFile(draft.answerFile.name));assert(ab.subarray(0,5).toString()==="%PDF-"&&sha(ab)===draft.answerFile.sha256,"ANSWER_SOURCE_CHANGED");
      writeFileSync(resolve(work,"answers.pdf"),ab,{mode:0o600});sources.push({role:"answers",file:"answers.pdf",sha256:sha(ab)});
    }else sources.push({role:"answers",file:"source.pdf",sha256:hash});
    stage="REVIEW_AUDIO_DOWNLOAD";
    const audioPath=sourceSet.audio(),ext=audioPath.split(".").at(-1).toLowerCase(),audioFile="audio."+ext,ab=await download(audioPath);
    assert(["mp3","m4a","ogg"].includes(ext),"AUDIO_EXTENSION");writeFileSync(resolve(work,audioFile),ab,{mode:0o600});
    // Hash the inputs defining the derived review bundle, not the original PDF alone.
    const mediaHash=sha(Buffer.from(JSON.stringify({kind:"private-media-review-v1",sourceSha256:hash,audioSha256:sha(ab),draftSha256:sha(Buffer.from(JSON.stringify(draft)))})));
    assert(mediaHash!==hash,"MEDIA_ID_COLLISION");
    const prior=await db.from("jp_jlpt_import_review_audits").select("audit").eq("slug",mediaSlug).eq("source_sha256",mediaHash).maybeSingle();
    assert(!prior.error,"MEDIA_AUDIT_READ");
    if(prior.data){assert(prior.data.audit?.status==="media_review_ready"&&prior.data.audit?.sourceSha256===hash,"MEDIA_AUDIT_COLLISION");console.log("PRIVATE_MEDIA_REVIEW_ALREADY_READY");return;}
    stage="AUDIO_DECODE";
    const duration=Number(execFileSync("ffprobe",["-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",resolve(work,audioFile)],{encoding:"utf8",timeout:30000,stdio:["ignore","pipe","pipe"]}));
    assert(Number.isFinite(duration)&&duration>=600&&duration<=5400,"AUDIO_DURATION");
    execFileSync("ffmpeg",["-v","error","-xerror","-i",resolve(work,audioFile),"-map","0:a:0","-f","null","-"],{timeout:120000,stdio:"pipe"});
    const assets=[],ids=new Set();
    function asset(id,file,type,extension){
      assert(/^[a-z][a-z0-9]{1,30}$/.test(id)&&!ids.has(id),"MEDIA_ID");ids.add(id);
      const body=readFileSync(resolve(work,file)),h=sha(body);assert(body.length>0,"MEDIA_EMPTY");
      assets.push({localId:id,file,sha256:h,type,objectKey:"private-jlpt/"+slug+"/"+id+"-"+h.slice(0,16)+"."+extension});
    }
    asset("audio",audioFile,"audio",ext);
    stage="RENDER_CROPS";
    const previews=[];
    for(const c of draft.crops){
      assert(/^[a-z][a-z0-9]{1,30}$/.test(c.id)&&c.source==="scan"&&Number.isInteger(c.page)&&c.page>=1&&c.page<=draft.sourcePageCount,"CROP_ID");
      assert([c.x,c.y,c.w,c.h,c.baseW,c.baseH].every(Number.isInteger)&&c.baseW>=300&&c.baseH>=300&&c.baseW<=3000&&c.baseH<=3000&&c.x>=0&&c.y>=0&&c.w>60&&c.h>30&&c.x+c.w<=c.baseW&&c.y+c.h<=c.baseH,"CROP_BOUNDS");
      const render=(factor,out,quality)=>execFileSync("pdftoppm",["-f",String(c.page),"-l",String(c.page),"-singlefile","-scale-to-x",String(c.baseW*factor),"-scale-to-y",String(c.baseH*factor),"-x",String(c.x*factor),"-y",String(c.y*factor),"-W",String(c.w*factor),"-H",String(c.h*factor),"-jpeg","-jpegopt","quality="+quality,resolve(work,"source.pdf"),resolve(work,out)],{timeout:30000,stdio:"pipe"});
      render(2,c.id,94);let img=readFileSync(resolve(work,c.id+".jpg"));assert(img.length>1000&&img.length<2*1024*1024,"CROP_SIZE");asset(c.id,c.id+".jpg","image","jpg");
      if(img.length>600000){render(1,c.id+"-preview",83);img=readFileSync(resolve(work,c.id+"-preview.jpg"));}
      assert(img.length>1000&&img.length<=600000,"PREVIEW_SIZE");previews.push({id:c.id,base64:img.toString("base64")});
    }
    stage="PREFLIGHT";
    const level=sourceSet.level,year=sourceSet.year,month=sourceSet.month,period=String(year)+(month?"-"+String(month).padStart(2,"0"):"");
    const manifest={slug,title:level+" "+(month?String(month).padStart(2,"0")+"/":"")+year+" · Bản kiểm tra · "+draft.questions.length+" câu",periodLabel:period+" (Bản kiểm tra; audio chưa đối chiếu)",year,...(month?{month}:{}),level,expectedCount:draft.questions.length,review:{...rv,images:true,audio:true,rightsBasis:draft.rightsBasis},sources,questions:draft.questions,assets};
    const manifestPath=resolve(work,"manifest.json");writeFileSync(manifestPath,JSON.stringify(manifest),{mode:0o600});
    const prepared=prepare(manifestPath);
    stage="R2_MEDIA_VERIFY";
    for(const item of assets){
      const Body=readFileSync(resolve(work,item.file)),Key=item.objectKey;let h;
      try{h=await s3.send(new HeadObjectCommand({Bucket:bucket,Key}));}catch(e){if(e?.$metadata?.httpStatusCode!==404)throw e;}
      const ContentType=item.type==="image"?"image/jpeg":ext==="mp3"?"audio/mpeg":ext==="ogg"?"audio/ogg":"audio/mp4";
      if(!h)await s3.send(new PutObjectCommand({Bucket:bucket,Key,Body,ContentLength:Body.length,ContentType,Metadata:{sha256:item.sha256},IfNoneMatch:"*"}));
      const g=await s3.send(new GetObjectCommand({Bucket:bucket,Key}));const back=Buffer.from(await g.Body.transformToByteArray());assert(back.length===Body.length&&sha(back)===item.sha256,"R2_HASH_MISMATCH");
    }
    // Preview rows are keyed by the derived bundle identity, leaving the original PDF rows untouched.
    stage="PRIVATE_MEDIA_PREVIEWS";
    for(let i=0;i<previews.length;i++){
      const p=previews[i],old=await db.from("jp_jlpt_import_review_pages").select("page_no").eq("slug",mediaSlug).eq("source_sha256",mediaHash).eq("page_no",i+1).maybeSingle();
      assert(!old.error,"PREVIEW_READ");
      if(!old.data){const w=await db.from("jp_jlpt_import_review_pages").insert({slug:mediaSlug,source_sha256:mediaHash,page_no:i+1,page_count:previews.length,extracted_text:p.id,preview_base64:p.base64});assert(!w.error,"PREVIEW_WRITE");}
    }
    const verified=await db.from("jp_jlpt_import_review_pages").select("page_no",{count:"exact",head:true}).eq("slug",mediaSlug).eq("source_sha256",mediaHash);assert(!verified.error&&verified.count===previews.length,"PREVIEW_COUNT");
    stage="MEDIA_AUDIT";
    const audit={status:"media_review_ready",paper:prepared.paper,assets:prepared.assets.map(({file,...rest})=>rest),audit:prepared.audit,sourceSha256:hash,reviewArtifactSha256:mediaHash,audioSha256:sha(ab),durationSeconds:duration,audioComparison:{decodeVerified:true,verified:false,reason:"NO_AUTHENTICATED_REFERENCE"},imagesReviewed:false,rightsBasis:draft.rightsBasis,publish:false};
    const save=await db.from("jp_jlpt_import_review_audits").insert({slug:mediaSlug,source_sha256:mediaHash,audit});assert(!save.error,"MEDIA_AUDIT_WRITE");
    console.log(JSON.stringify({status:"PRIVATE_MEDIA_REVIEW_READY",questions:prepared.paper.questions.length,mediaObjects:assets.length,mediaBytes:prepared.audit.mediaBytes,durationSeconds:Math.round(duration),audioMatched:false}));
  }finally{rmSync(work,{recursive:true,force:true});}
}


/** Technical local QA only. No staging, R2 writes, preview persistence or release flags. */
async function localPeriodMediaQa({db,download,sourceSet,slug,sourceHash}){
  stage="LOCAL_QA_DRAFT";
  const a=await db.from("jp_jlpt_import_review_audits").select("audit").eq("slug",slug).eq("source_sha256",sourceHash).single();
  const draft=a.data?.audit;
  assert(!a.error&&draft?.status==="source_answer_key_partial_review"&&draft.publish===false,"LOCAL_QA_DRAFT");
  const crops=draft.cropsPartial,qs=draft.questionsPartial;
  assert(Array.isArray(crops)&&crops.length>0&&crops.length<MAX_OBJECTS&&Array.isArray(qs)&&qs.length===draft.expectedCount&&qs.length<=MAX_QUESTIONS,"LOCAL_QA_INPUT");
  const draftHash=sha(Buffer.from(JSON.stringify({crops,questions:qs})));
  const work=mkdtempSync(resolve(tmpdir(),"jlpt-local-qa-"));
  try{
    stage="LOCAL_QA_PDF";
    const pdf=await download(sourceSet.pdf);
    assert(pdf.subarray(0,5).toString()==="%PDF-"&&sha(pdf)===sourceHash,"LOCAL_QA_SOURCE_CHANGED");
    const source=resolve(work,"source.pdf");writeFileSync(source,pdf,{mode:0o600});
    const info=execFileSync("pdfinfo",[source],{encoding:"utf8",timeout:20000,stdio:["ignore","pipe","pipe"]});
    const pages=Number(info.match(/^Pages:\s+(\d+)\s*$/m)?.[1]);
    assert(pages===draft.sourcePageCount&&pages>=1&&pages<=120,"LOCAL_QA_PAGE_COUNT");
    stage="LOCAL_QA_AUDIO";
    const ap=sourceSet.audio(),ext=ap.split(".").at(-1).toLowerCase();
    assert(["mp3","m4a","ogg"].includes(ext),"LOCAL_QA_AUDIO_EXTENSION");
    const audio=await download(ap),audioPath=resolve(work,"audio."+ext);
    writeFileSync(audioPath,audio,{mode:0o600});
    const duration=Number(execFileSync("ffprobe",["-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",audioPath],{encoding:"utf8",timeout:30000,stdio:["ignore","pipe","pipe"]}));
    assert(Number.isFinite(duration)&&duration>=600&&duration<=5400,"LOCAL_QA_AUDIO_DURATION");
    execFileSync("ffmpeg",["-nostdin","-v","error","-xerror","-i",audioPath,"-map","0:a:0","-f","null","-"],{timeout:120000,stdio:"pipe"});
    stage="LOCAL_QA_CROPS";
    const seen=new Set(),rendered=[];
    for(const c of crops){
      assert(/^[a-z][a-z0-9]{1,30}$/.test(c.id)&&!seen.has(c.id)&&c.source==="scan"&&Number.isInteger(c.page)&&c.page>=1&&c.page<=pages,"LOCAL_QA_CROP_ID");
      seen.add(c.id);
      assert([c.x,c.y,c.w,c.h,c.baseW,c.baseH].every(Number.isInteger)&&c.baseW>=300&&c.baseH>=300&&c.baseW<=3000&&c.baseH<=3000&&c.x>=0&&c.y>=0&&c.w>60&&c.h>30&&c.x+c.w<=c.baseW&&c.y+c.h<=c.baseH,"LOCAL_QA_CROP_BOUNDS");
      const out=resolve(work,c.id);
      execFileSync("pdftoppm",["-f",String(c.page),"-l",String(c.page),"-singlefile","-scale-to-x",String(c.baseW*2),"-scale-to-y",String(c.baseH*2),"-x",String(c.x*2),"-y",String(c.y*2),"-W",String(c.w*2),"-H",String(c.h*2),"-jpeg","-jpegopt","quality=94",source,out],{timeout:30000,stdio:"pipe"});
      const file=out+".jpg",b=readFileSync(file);
      assert(b.length>1000&&b.length<2*1024*1024,"LOCAL_QA_CROP_SIZE");
      const dimensions=JSON.parse(execFileSync("ffprobe",["-v","error","-select_streams","v:0","-show_entries","stream=width,height","-of","json",file],{encoding:"utf8",timeout:10000,stdio:["ignore","pipe","pipe"]})).streams?.[0];
      assert(dimensions?.width===c.w*2&&dimensions?.height===c.h*2,"LOCAL_QA_CROP_DIMENSIONS");
      rendered.push({id:c.id,width:dimensions.width,height:dimensions.height,bytes:b.length,sha256:sha(b)});
      rmSync(file);
    }
    assert(qs.every(q=>!q.image||seen.has(q.image)),"LOCAL_QA_LINK");
    const evidence={status:"local_media_technical_qa",publish:false,sourceSha256:sourceHash,draftHash,audioSha256:sha(audio),audioBytes:audio.length,durationSeconds:Math.round(duration),decodeVerified:true,audioContentVerified:false,imagesVisuallyVerified:false,usageRightsVerified:false,questions:qs.length,cropsRendered:rendered.length,crops:rendered};
    const key=sha(Buffer.from(JSON.stringify(evidence)));
    stage="LOCAL_QA_SAVE_METADATA";
    const old=await db.from("jp_jlpt_import_review_audits").select("source_sha256").eq("slug",slug).eq("source_sha256",key).maybeSingle();
    assert(!old.error,"LOCAL_QA_METADATA_READ");
    if(!old.data){const w=await db.from("jp_jlpt_import_review_audits").insert({slug,source_sha256:key,audit:evidence});assert(!w.error,"LOCAL_QA_METADATA_WRITE");}
    console.log(JSON.stringify({status:"LOCAL_MEDIA_TECHNICAL_QA_OK",questions:qs.length,cropsRendered:rendered.length,durationSeconds:evidence.durationSeconds,decodeVerified:true,audioContentVerified:false,imagesVisuallyVerified:false,publish:false}));
  }finally{rmSync(work,{recursive:true,force:true});}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  main().catch(()=>{console.error("JLPT_IMPORT_FAILED stage="+stage);process.exitCode=1;});
}
