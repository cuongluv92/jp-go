import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {KanjiWritingSheet,kanjiSheetCss} from "../components/kanji-writing-practice";
import {kanjiSheetDefaults,type KanjiSheetRow} from "../lib/kanji-sheet";
import {parseSheetStrokeSvg} from "../lib/kanji-sheet-strokes";
import {kanjiVgSheetFixtures} from "../lib/test-fixtures/kanjivg-sheet";
import {FoundationPrint,foundationPrintCss} from "../components/foundation-print";
import {foundationLessons} from "../lib/foundations";
import {comparisonLessons} from "../lib/foundation-comparison-lessons";
import {verbPairs} from "../lib/foundation-pairs";
import {foundationScenes} from "../lib/foundation-scenes";
import {pitchWords} from "../lib/foundation-pitch";
import {FoundationBookPrint,foundationBookCss,bookSections} from "../components/foundation-book";
const chrome=["google-chrome","google-chrome-stable","chromium","chromium-browser"].find(c=>spawnSync(c,["--version"],{stdio:"ignore"}).status===0);
if(!chrome)throw Error("Chrome unavailable");
const dir=mkdtempSync(join(tmpdir(),"jp-foundations-print-"));
function print(name:string,id:string,markup:string,css:string,expected:number|null,markers:string[]){
 const html=join(dir,name+".html"),pdf=join(dir,name+".pdf");writeFileSync(html,'<!doctype html><html><meta charset="utf-8"><style>'+css+'</style><body><div id="'+id+'">'+markup+'</div></body></html>');const run=spawnSync(chrome!,["--headless","--no-sandbox","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,name),"--print-to-pdf="+pdf,pathToFileURL(html).href],{encoding:"utf8",timeout:60000});if(run.status!==0)throw Error(run.stderr);
 const info=spawnSync("pdfinfo",[pdf],{encoding:"utf8"});if(info.status!==0)throw Error(info.stderr);const pages=Number(info.stdout.match(/^Pages:\s+(\d+)/m)?.[1]);if(!Number.isFinite(pages)||pages<1||(expected!==null&&pages!==expected))throw Error(name+" unexpected pages "+pages);
 const out=spawnSync("pdftotext",[pdf,"-"],{encoding:"utf8"});if(out.status!==0)throw Error(out.stderr);const layout=spawnSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"});if(layout.status!==0)throw Error(layout.stderr);const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu,"");const texts=[norm(out.stdout),norm(layout.stdout)];for(const m of markers){const key=norm(m);if(m.startsWith("MUC")?out.stdout.split(m).length!==2:!texts.some(t=>t.includes(key))){const term=m.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/u)?.[0]??m;const at=texts[0].indexOf(term);console.error("PDF marker diagnostic:",JSON.stringify({pages,term,near:at>=0?texts[0].slice(Math.max(0,at-50),at+100):"not found",tail:texts[0].slice(-350)}));throw Error(name+" missing or duplicate row marker "+m);}}
 console.log("PRINT PASS: "+name+" / "+pages+" A4 pages / "+markers.length+" markers");
}
try{
 const rows:KanjiSheetRow[]=Array.from({length:10},(_,i)=>({id:String(i),kanji_character:["日","月","漢","語","鬱"][i%5],han_viet:"MUC"+String(i+1).padStart(3,"0"),meaning_vi_summary:"Nghĩa ví dụ",stroke_count:4,radical:"日",on:["ニチ"],kun:["ひ"],examples:[{jp:"日本",kana:"にほん",vi:"Nhật Bản"},{jp:"日記",kana:"にっき",vi:"Nhật ký"}]}));
 const strokes=Object.fromEntries(Object.entries(kanjiVgSheetFixtures).map(([c,svg])=>[c,parseSheetStrokeSvg(svg,c)]));
 for(const size of [4,5,6,10] as const)print("kanji-"+size,"kanji-sheet-print",renderToStaticMarkup(createElement(KanjiWritingSheet,{rows,level:"N5",lesson:1,settings:{...kanjiSheetDefaults,perPage:size},strokes})),kanjiSheetCss,Math.ceil(rows.length/size),rows.map(r=>r.han_viet));
 const dense=rows.slice(0,3).map((r,i)=>({...r,kanji_character:["漢","語","鬱"][i]}));print("kanji-dense-mono","kanji-sheet-print",renderToStaticMarkup(createElement(KanjiWritingSheet,{rows:dense,level:"N2",lesson:1,settings:{...kanjiSheetDefaults,perPage:4,strokeColors:false},strokes})),kanjiSheetCss,1,dense.map(r=>r.han_viet));
 const lesson=foundationLessons.find(l=>l.id==="nasal")!;print("foundation-nasal","foundation-print",renderToStaticMarkup(createElement(FoundationPrint,{lesson,answers:false})),foundationPrintCss,null,["shimbun","sampo","sempai","sammai"]);
 const phone=foundationLessons.find(l=>l.id==="phone-work")!;print("foundation-phone","foundation-print",renderToStaticMarkup(createElement(FoundationPrint,{lesson:phone,answers:true})),foundationPrintCss,null,["佐藤様","折り返し","かけ直します"]);
 print("foundation-book-selected","foundation-book-print",renderToStaticMarkup(createElement(FoundationBookPrint,{selected:["sentences","pitch","scenes"],answers:true})),foundationBookCss,null,["毎朝","結果が分かり次第","尾高型","住民票","問診票",...foundationScenes.map(s=>s.title),...pitchWords.map(w=>w.jp+" · "+w.vi)]);
 print("foundation-book-full","foundation-book-print",renderToStaticMarkup(createElement(FoundationBookPrint,{selected:bookSections.map(s=>s.id),answers:false})),foundationBookCss,null,["JP-GO","勉強できる","結果が分かり次第","尾高型","住民票","問診票",...verbPairs.map((p,i)=>(i+1)+". "+p.auto.jp+" ↔ "+p.trans.jp),...comparisonLessons.map(l=>l.title+" · "+l.term)]);
}finally{rmSync(dir,{recursive:true,force:true});}
