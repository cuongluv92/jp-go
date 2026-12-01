// KanjiVG © Ulrich Apel, CC BY-SA 3.0 — https://kanjivg.tagaini.net/
// Stroke geometry and label positions remain under CC BY-SA 3.0.
// Reads the pinned KanjiVG SVG format, not arbitrary SVG markup.
// Source markup is never inserted into the document.
export const KANJI_SHEET_VG_RELEASE="r20260714";
export const KANJI_SHEET_VG_COMMIT="d95a97627fd9fe5b2c8d06ca81e38149609c0c1e";
export const KANJI_SHEET_LOCAL="/kanji-strokes/v1/";
export const KANJI_SHEET_RAW="https://raw.githubusercontent.com/KanjiVG/kanjivg/"+KANJI_SHEET_VG_COMMIT+"/kanji/";
export const KANJI_SHEET_VG_URL="https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@"+KANJI_SHEET_VG_RELEASE+"/kanji/";
export const KANJI_VG_CREDIT="KanjiVG © Ulrich Apel · CC BY-SA 3.0 · kanjivg.tagaini.net · đổi màu";
export type SheetStrokeData={paths:string[];numbers:{value:number;transform:string}[]};
export type SheetStrokeMap=Record<string,SheetStrokeData|null>;
export const STROKE_COLORS=["#1d4ed8","#b91c1c","#047857","#7e22ce","#a16207","#0e7490","#be185d","#334155"] as const;
export function kanjiSheetCode(character:string):string|null{
 const chars=Array.from(character.trim());return chars.length===1?chars[0].codePointAt(0)!.toString(16).padStart(5,"0"):null;
}
export function parseSheetStrokeSvg(svg:string,character:string):SheetStrokeData{
 const code=kanjiSheetCode(character);
 if(!code||!svg.includes('id="kvg:StrokePaths_'+code+'"')||!svg.includes('id="kvg:StrokeNumbers_'+code+'"')||!svg.includes('viewBox="0 0 109 109"'))throw Error("Unexpected KanjiVG character or format");
 const pathGroup=svg.split('id="kvg:StrokeNumbers_'+code+'"')[0];
 const paths=Array.from(pathGroup.matchAll(/<path\b[^>]*>/g)).map(match=>{
  const tag=match[0],id=tag.match(/\bid="kvg:([0-9a-f]+)-s(\d+)"/),d=tag.match(/\bd="([^"]+)"/)?.[1];
  if(!id||id[1]!==code||!d||!/^[Mm][\d\s.,+\-eEACHLMQSTVZachlmqstvz]+$/.test(d))throw Error("Invalid stroke path");
  return {index:Number(id[2]),d};
 }).sort((a,b)=>a.index-b.index);
 if(!paths.length||paths.length>64||paths.some((p,i)=>p.index!==i+1))throw Error("Incomplete stroke paths");
 const numberGroup=svg.split('id="kvg:StrokeNumbers_'+code+'"')[1];
 const numbers=Array.from(numberGroup.matchAll(/<text\b([^>]*)>\s*(\d+)\s*<\/text>/g)).map(m=>{
  const transform=m[1].match(/\btransform="([^"]+)"/)?.[1];
  if(!transform||!/^matrix\(1 0 0 1 -?\d+(?:\.\d+)? -?\d+(?:\.\d+)?\)$/.test(transform))throw Error("Invalid stroke number location");
  return {value:Number(m[2]),transform};
 }).sort((a,b)=>a.value-b.value);
 if(numbers.length!==paths.length||numbers.some((n,i)=>n.value!==i+1))throw Error("Incomplete stroke numbers");
 return {paths:paths.map(p=>p.d),numbers};
}
const cache=new Map<string,SheetStrokeData>();
// Exact character only: never substitute a visually similar glyph.
export async function fetchSheetStrokeFromSources(character:string,signal:AbortSignal,fetcher:typeof fetch=fetch):Promise<SheetStrokeData>{
 const code=kanjiSheetCode(character);if(!code)throw Error("Invalid character");
 const failures:string[]=[];
 for(const base of [KANJI_SHEET_LOCAL,KANJI_SHEET_VG_URL,KANJI_SHEET_RAW]){
  if(signal.aborted)throw Error("Canceled");
  const controller=new AbortController(),abort=()=>controller.abort();
  signal.addEventListener("abort",abort,{once:true});if(signal.aborted)abort();
  const timer=setTimeout(abort,base===KANJI_SHEET_LOCAL?5000:10000);
  try{
   const response=await fetcher(base+code+".svg",{signal:controller.signal,cache:"force-cache"});
   if(!response.ok)throw Error("HTTP "+response.status);
   const svg=await response.text();if(svg.length>250000)throw Error("Oversize SVG");
   const data=parseSheetStrokeSvg(svg,character);if(signal.aborted)throw Error("Canceled");return data;
  }catch(e){failures.push(String(e));}
  finally{clearTimeout(timer);signal.removeEventListener("abort",abort);}
 }
 throw Error("No verified stroke diagram for "+character+": "+failures.join("; "));
}
export async function loadSheetStroke(character:string,signal:AbortSignal):Promise<SheetStrokeData>{
 if(signal.aborted)throw Error("Canceled");
 const cached=cache.get(character);if(cached)return cached;
 const data=await fetchSheetStrokeFromSources(character,signal);
 if(cache.size>=180){const oldest=cache.keys().next().value;if(oldest!==undefined)cache.delete(oldest);}
 cache.set(character,data);return data;
}
export function sheetStrokeAvailability(characters:readonly string[],strokes:SheetStrokeMap){
 const unique=[...new Set(characters)];
 return {pending:unique.filter(c=>!(c in strokes)),missing:unique.filter(c=>strokes[c]===null),ready:unique.filter(c=>!!strokes[c])};
}
export async function loadSheetStrokes(characters:readonly string[],signal:AbortSignal,onBatch:(data:SheetStrokeMap)=>void){
 const unique=[...new Set(characters)];
 for(let start=0;start<unique.length;start+=5){
  if(signal.aborted)return;
  const entries=await Promise.all(unique.slice(start,start+5).map(async c=>{try{return [c,await loadSheetStroke(c,signal)] as const;}catch{return [c,null] as const;}}));
  if(signal.aborted)return;onBatch(Object.fromEntries(entries));
 }
}
