import {mkdtempSync,writeFileSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {VocabularyWritingSheet,writingSheetCss} from "../components/vocabulary-writing-practice";

const chrome=process.env.CHROME_BIN||["google-chrome","google-chrome-stable","chromium","chromium-browser"].find(cmd=>spawnSync(cmd,["--version"],{stdio:"ignore"}).status===0);
if(!chrome)throw new Error("No installed Chromium/Chrome; real print test cannot run.");
const dir=mkdtempSync(join(tmpdir(),"jp-vocab-print-"));
try{
 for(const {rows,count,maxPages,minPages} of [{rows:21,count:3,maxPages:1,minPages:1},{rows:38,count:3,maxPages:1,minPages:1},{rows:21,count:5,maxPages:1,minPages:1},{rows:55,count:3,maxPages:3,minPages:2}]){
  const words=Array.from({length:rows},(_,i)=>({id:String(i),word:"先生",reading:"せんせい",meaningVi:"MUC"+String(i+1).padStart(3,"0")+" giáo viên"}));
  const sheet=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words,level:"N5",lesson:1,visible:{word:true,reading:true,meaningVi:true},count}));
  const html=join(dir,"sheet-"+rows+"-"+count+".html"),pdf=html.replace(/\.html$/,".pdf");
  writeFileSync(html,'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>'+writingSheetCss(count,rows)+'</style></head><body><div id="vocab-writing-print">'+sheet+'</div></body></html>');
  const run=spawnSync(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"profile-"+rows+"-"+count),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});
  if(run.status!==0)throw new Error("Chrome print failed: "+run.stderr);
  const bytes=readFileSync(pdf);
  const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});
  const pages=info.status===0?Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1]):(bytes.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length;
  if(!Number.isFinite(pages)||pages<minPages||pages>maxPages)throw new Error("Unexpected page count: "+rows+" rows / "+count+" columns = "+pages+" pages");
  const extracted=spawnSync("pdftotext",[pdf,"-"],{encoding:"utf8"});
  if(extracted.status===0){for(let i=1;i<=rows;i++)if(!extracted.stdout.includes("MUC"+String(i).padStart(3,"0")))throw new Error("Missing printed row "+i);}
  else console.warn("pdftotext unavailable: page count checked, per-row PDF text not checked");
  console.log("PRINT PASS: "+rows+" rows / "+count+" columns / "+pages+" page(s)");
 }
}finally{rmSync(dir,{recursive:true,force:true});}
