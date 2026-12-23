import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {ReviewPrintSheet,reviewPrintCss} from "../components/review-print";
import {writingColumnWidths,writingPrintLayout} from "../lib/vocabulary-writing";
import {createRequire} from "node:module";
// The SSR sheet imports UI components with CSS modules; the actual print
// styles are supplied explicitly below. Node does not process CSS modules.
const nodeRequire=createRequire(import.meta.url);
nodeRequire.extensions[".css"]=(module)=>{module.exports={};};
const {VocabularyWritingSheet,writingSheetCss}=nodeRequire("../components/vocabulary-writing-practice") as typeof import("../components/vocabulary-writing-practice");
const chrome=process.env.CHROME_BIN||["google-chrome","google-chrome-stable","chromium"].find(c=>spawnSync(c,["--version"],{stdio:"ignore"}).status===0);
if(!chrome)throw Error("Chrome unavailable");
const dir=mkdtempSync(join(tmpdir(),"jp-review-print-"));
try{
 const items=Array.from({length:25},(_,i)=>({id:String(i),jp:"先生 "+(i+1),vi:"MUC"+String(i+1).padStart(3,"0")}));
 const markup=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"N3 · Bài 1",items,seed:5}));
 if((markup.match(/class="review-blank"/g)||[]).length!==50)throw Error("Wrong blank cell count");
 const flexible=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"Tuỳ chọn",items,seed:5,pageSize:10,columns:[{key:"vi",label:"Nghĩa",lang:"vi"}],showNumber:false,writeColumns:3,showHeader:true,fontPt:12,rowMm:16}));
 if((flexible.match(/review-blank/g)||[]).length!==150||flexible.includes(">STT<")||flexible.includes(">Tiếng Nhật<")||!flexible.includes("Họ tên:")||!flexible.includes("--review-font:12pt")||!flexible.includes("--review-row:16mm"))throw Error("Flexible options not respected");
 const empty=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"Phiếu trắng",items,seed:5,columns:[],showNumber:false,writeColumns:2}));
 if((empty.match(/review-blank/g)||[]).length!==100||empty.includes("MUC001"))throw Error("Hidden prompts were printed");
 const one=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"Một cột",items,seed:5,pageSize:10,writeColumns:1,scope:"all",columns:[{key:"vi",label:"Nghĩa"}],showNumber:false}));
 if((one.match(/review-blank/g)||[]).length!==50)throw Error("One writing column per side failed");
 const order=items.slice().reverse();
 const global=renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"Toàn bộ",items,seed:5,pageSize:10,rightItems:order}));
 if(!global.includes("MUC025")||global.indexOf("MUC025")>global.indexOf("MUC011"))throw Error("Global cross-page order not preserved");
 const html=join(dir,"review.html"),pdf=join(dir,"review.pdf");
 writeFileSync(html,'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>'+reviewPrintCss("review-root")+'</style></head><body><div id="review-root">'+markup+'</div></body></html>');
 const run=spawnSync(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"profile"),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});
 if(run.status!==0)throw Error("Chrome print failed: "+run.stderr);
 const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});
 if(info.status!==0)throw Error("pdfinfo unavailable: "+(info.error?.message??info.stderr));
 const dims=info.stdout.match(/^Page size:\s+([0-9.]+) x ([0-9.]+) pts/m);
 if(!/^Pages:\s+3\s*$/m.test(info.stdout)||!dims||Math.abs(Number(dims[1])-595.28)>2||Math.abs(Number(dims[2])-841.89)>2)throw Error("Expected exactly three A4 portrait sheets: "+info.stdout);
 const extracted=spawnSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"});
 if(extracted.status!==0)throw Error("pdftotext failed");
 for(const item of items)if((extracted.stdout.match(new RegExp(item.vi,"g"))||[]).length!==2)throw Error("Missing or duplicated pair: "+item.vi);
 console.log("PASS: 25 items, three A4 portrait pages, every meaning exactly twice");
 for(const size of [30,35,40]){
  const words=Array.from({length:size},(_,i)=>({id:String(i),word:"ROW"+String(i+1).padStart(3,"0"),reading:"",meaningVi:""}));
  const visible={word:true,reading:false,meaningVi:false};
  const layout=writingPrintLayout(1,size,"portrait","compact");
  const w=writingColumnWidths(words,visible,1,97,layout.fontPt,layout.japanesePt,true,size);
  for(const review of [false,true]){
   const output=review?renderToStaticMarkup(createElement(ReviewPrintSheet,{title:"N4",items:words.map(w=>({id:w.id,jp:w.word,vi:""})),seed:5,pageSize:size,showHeader:true,columns:[{key:"jp",label:"Từ tiếng Nhật",lang:"ja",weight:w.fields.word}],numberWeight:w.number,writeWeight:w.write,writeColumns:1,fontPt:layout.fontPt,japanesePt:layout.japanesePt,rowMm:layout.rowMm,paddingMm:layout.paddingMm})):renderToStaticMarkup(createElement(VocabularyWritingSheet,{words,level:"N4",lesson:1,visible,count:1,layout,showMora:false}));
   const root=review?"review-root":"vocab-writing-print";
   writeFileSync(html,'<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>'+(review?writingSheetCss(1,size,"portrait","compact").replaceAll("vocab-writing-print",root)+reviewPrintCss(root):writingSheetCss(1,size,"portrait","compact"))+'</style></head><body><div id="'+root+'">'+output+'</div></body></html>');
   const r=spawnSync(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"profile"),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});
   if(r.status!==0)throw Error("Compact print failed: "+r.stderr);
   const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});
   if(!/^Pages:\s+1\s*$/m.test(info.stdout))throw Error("Expected one compact A4 for "+size+" review="+review+": "+info.stdout+"\n"+spawnSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"}).stdout);
   const extracted=spawnSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"});
   for(const word of words)if((extracted.stdout.match(new RegExp(word.word,"g"))||[]).length!==(review?2:1))throw Error("Missing compact item: "+word.word);
   console.log("PASS: "+size+" compact items on one A4, review="+review);
  }
 }
}finally{rmSync(dir,{recursive:true,force:true});}


