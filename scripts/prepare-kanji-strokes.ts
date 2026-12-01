// Build-time static snapshot, exact upstream commit, no DB, no API key.
// KanjiVG (c) Ulrich Apel, CC BY-SA 3.0. Source data is not modified.
import {mkdtempSync,writeFileSync,readFileSync,mkdirSync,rmSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";
import {KANJI_SHEET_VG_COMMIT,kanjiSheetCode,parseSheetStrokeSvg} from "../lib/kanji-sheet-strokes";
import {sheetStrokeInventory} from "../lib/kanji-stroke-inventory";
const out=join(process.cwd(),"public","kanji-strokes","v1");
const tmp=mkdtempSync(join(tmpdir(),"jp-kanjivg-"));
async function main(){
 const chars=[...new Set(Array.from(sheetStrokeInventory))];
 const codes=chars.map(c=>kanjiSheetCode(c)!);
 const dir=join(tmp,"extract");mkdirSync(dir);
 const archive=join(tmp,"source.tar.gz");
 const response=await fetch("https://codeload.github.com/KanjiVG/kanjivg/tar.gz/"+KANJI_SHEET_VG_COMMIT,{signal:AbortSignal.timeout(90000)});
 if(!response.ok)throw Error("KanjiVG archive HTTP "+response.status);
 const bytes=Buffer.from(await response.arrayBuffer());if(bytes.length>80000000)throw Error("Archive too large");writeFileSync(archive,bytes);
 const listed=spawnSync("tar",["-tzf",archive],{encoding:"utf8",maxBuffer:8*1024*1024,timeout:60000});
 if(listed.status!==0)throw Error("Unable to list pinned KanjiVG archive");
 const byCode=new Map<string,string>();for(const path of listed.stdout.split("\n")){const m=path.match(/^kanjivg-[0-9a-f]+\/kanji\/([0-9a-f]{5,6})\.svg$/);if(m)byCode.set(m[1],path);}
 const present=codes.filter(c=>byCode.has(c));const names=present.map(c=>byCode.get(c)!);const list=join(tmp,"files.txt");writeFileSync(list,names.join("\n")+"\n");
 const extracted=spawnSync("tar",["-xzf",archive,"-C",dir,"-T",list],{encoding:"utf8",timeout:90000});if(extracted.status!==0)throw Error("Unable to extract source SVGs");
 mkdirSync(out,{recursive:true});let ok=0;const missing:string[]=[];let size=0;
 for(let i=0;i<chars.length;i++){const code=codes[i],path=byCode.get(code);try{if(!path||!existsSync(join(dir,path)))throw Error("Missing upstream file");const svg=readFileSync(join(dir,path),"utf8");parseSheetStrokeSvg(svg,chars[i]);writeFileSync(join(out,code+".svg"),svg);size+=Buffer.byteLength(svg);ok++;}catch(e){missing.push(chars[i]+":"+String(e));}}
 writeFileSync(join(out,"NOTICE.txt"),"KanjiVG © Ulrich Apel, CC BY-SA 3.0\nhttps://kanjivg.tagaini.net/\nhttps://creativecommons.org/licenses/by-sa/3.0/\nSource commit: "+KANJI_SHEET_VG_COMMIT+"\nOriginal unmodified SVGs.\n");
 console.log("KANJI_STROKES_SNAPSHOT "+JSON.stringify({expected:chars.length,ok,missing,size,source:KANJI_SHEET_VG_COMMIT}));
 if(missing.length)console.warn("Some stroke files require runtime fallback; print still checks completeness.");
}
main().catch(e=>console.warn("KANJI_STROKES_SNAPSHOT unavailable; exact upstream fallback remains enabled: "+String(e))).finally(()=>rmSync(tmp,{recursive:true,force:true}));
