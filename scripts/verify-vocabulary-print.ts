import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {VocabularyWritingSheet,writingSheetCss} from "../components/vocabulary-writing-practice";
import type {WritingDensity} from "../lib/vocabulary-writing";
import {accentKey,accentShard,lookupAccent,parseAccentShard} from "../lib/vocabulary-accent";
import {readFileSync} from "node:fs";

const chrome=process.env.CHROME_BIN||["google-chrome","google-chrome-stable","chromium","chromium-browser"].find(cmd=>spawnSync(cmd,["--version"],{stdio:"ignore"}).status===0);
if(!chrome)throw new Error("No installed Chromium/Chrome; real print test cannot run.");
const dir=mkdtempSync(join(tmpdir(),"jp-vocab-print-"));
try{
 const cases:{rows:number;count:number;maxPages:number;minPages:number;density?:WritingDensity;accent?:boolean}[]=[{rows:21,count:3,maxPages:1,minPages:1},{rows:38,count:3,maxPages:1,minPages:1},{rows:21,count:5,maxPages:1,minPages:1},{rows:55,count:3,maxPages:3,minPages:2},{rows:20,count:3,maxPages:1,minPages:1,density:"auto"},{rows:20,count:5,maxPages:1,minPages:1,density:"auto"},{rows:12,count:3,maxPages:1,minPages:1,density:"auto"},{rows:20,count:3,maxPages:3,minPages:1,density:"auto",accent:true}];
 for(const {rows,count,maxPages,minPages,density="compact",accent=false} of cases){
  const words=Array.from({length:rows},(_,i)=>({id:String(i),word:"先生",reading:"せんせい",meaningVi:"MUC"+String(i+1).padStart(3,"0")+" giáo viên"}));
  const index=accent?parseAccentShard(readFileSync(join(process.cwd(),"public/pitch-accent/v1",String(accentShard("先生")).padStart(2,"0")+".tsv"),"utf8")):undefined;const match=index?lookupAccent(index,words[0]):null;if(accent&&!match)throw Error("Missing fixture accent");const sheet=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words,level:"N5",lesson:1,visible:{word:true,reading:true,meaningVi:true},count,accents:accent?{[accentKey(words[0])]:match}:undefined}));
  const html=join(dir,"sheet-"+rows+"-"+count+(accent?"-accent":"")+".html"),pdf=html.replace(/\.html$/,".pdf");
  writeFileSync(html,'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>'+writingSheetCss(count,rows,"auto",density)+'</style></head><body><div id="vocab-writing-print">'+sheet+'</div></body></html>');
  const run=spawnSync(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"profile-"+rows+"-"+count),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});
  if(run.status!==0)throw new Error("Chrome print failed: "+run.stderr);
  const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});
  if(info.status!==0)throw new Error("pdfinfo required: "+info.stderr);
  const pages=Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1]);
  console.log(info.stdout.split("\n").filter(line=>/^Pages:|^Page size:/.test(line)).join(" / "));
  if(!Number.isFinite(pages)||pages<minPages||pages>maxPages)throw new Error("Unexpected page count: "+rows+" rows / "+count+" columns = "+pages+" pages");
  const extracted=spawnSync("pdftotext",[pdf,"-"],{encoding:"utf8"});
  if(extracted.status!==0)throw new Error("pdftotext required: "+extracted.stderr);
  for(let i=1;i<=rows;i++){const marker="MUC"+String(i).padStart(3,"0");if(extracted.stdout.split(marker).length!==2)throw new Error("Missing or duplicate printed row "+i);}
  if(accent&&(!extracted.stdout.includes("Kanjium")||!extracted.stdout.includes("["+match!.patterns[0].drop+"]")))throw Error("Printed accent or attribution missing");console.log("All "+rows+" row markers present exactly once.");
  console.log("PRINT PASS: "+rows+" rows / "+count+" columns / "+density+(accent?" + accent":"")+" / "+pages+" page(s)");
 }
}finally{rmSync(dir,{recursive:true,force:true});}
