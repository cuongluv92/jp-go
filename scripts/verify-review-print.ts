import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {ReviewPrintSheet,reviewPrintCss} from "../components/review-print";
const chrome=process.env.CHROME_BIN||["google-chrome","google-chrome-stable","chromium"].find(c=>spawnSync(c,["--version"],{stdio:"ignore"}).status===0);
if(!chrome)throw Error("Chrome unavailable");
const dir=mkdtempSync(join(tmpdir(),"jp-review-print-"));
try{
 const items=Array.from({length:25},(_,i)=>({id:String(i),jp:"先生 "+(i+1),vi:"MUC"+String(i+1).padStart(3,"0")}));
 const markup=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"N3 · Bài 1",items,seed:5}));
 if((markup.match(/class="review-blank"/g)||[]).length!==50)throw Error("Wrong blank cell count");
 const html=join(dir,"review.html"),pdf=join(dir,"review.pdf");
 writeFileSync(html,'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>'+reviewPrintCss("review-root")+'</style></head><body><div id="review-root">'+markup+'</div></body></html>');
 const run=spawnSync(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"profile"),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});
 if(run.status!==0)throw Error("Chrome print failed: "+run.stderr);
 const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});
 if(info.status!==0)throw Error("pdfinfo unavailable: "+(info.error?.message??info.stderr));
 const dims=info.stdout.match(/^Page size:\s+([0-9.]+) x ([0-9.]+) pts/m);
 if(!/^Pages:\s+3\s*$/m.test(info.stdout)||!dims||Math.abs(Number(dims[1])-841.89)>2||Math.abs(Number(dims[2])-595.28)>2)throw Error("Expected exactly three A4 landscape sheets: "+info.stdout);
 const extracted=spawnSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"});
 if(extracted.status!==0)throw Error("pdftotext failed");
 for(const item of items)if((extracted.stdout.match(new RegExp(item.vi,"g"))||[]).length!==2)throw Error("Missing or duplicated pair: "+item.vi);
 console.log("PASS: 25 items, three A4 landscape pages, every meaning exactly twice");
}finally{rmSync(dir,{recursive:true,force:true});}
