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
}finally{rmSync(dir,{recursive:true,force:true});}

