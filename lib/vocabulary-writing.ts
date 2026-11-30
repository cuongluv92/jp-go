import type { VocabWord } from "@/lib/types";

export type WritingWord=Pick<VocabWord,"id"|"word"|"dictionaryForm"|"reading"|"meaningVi">;
export type WritingColumn="word"|"reading"|"meaningVi";
export type WritingMode="word"|"reading"|"meaningVi";
export const writingColumns: {key:WritingColumn;label:string}[]=[
  {key:"word",label:"Từ tiếng Nhật"},
  {key:"reading",label:"Cách đọc (kana)"},
  {key:"meaningVi",label:"Nghĩa tiếng Việt"},
];
export function normalizedJapanese(value:string){
  return value.normalize("NFKC").replace(/\s+/gu,"").trim();
}
export function spellingAnswer(word:WritingWord){
  // Ignore source sense labels, not particles, okurigana or other text.
  return (word.dictionaryForm||word.word).replace(/[①-⑳]+$/u,"").trim();
}
export function kanaAnswer(value:string){
  return normalizedJapanese(value).replace(/[ァ-ヶ]/gu,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60));
}
export function checkWritingAnswer(word:WritingWord,mode:WritingMode,input:string):boolean|null{
  if(!input.trim())return false;
  if(mode==="meaningVi")return null; // No unreliable exact-text grading of Vietnamese synonyms.
  if(mode==="reading")return kanaAnswer(input)===kanaAnswer(word.reading);
  const canonical=spellingAnswer(word);
  // Accept only explicit source variants: e.g. あの人（あの方）. Do not infer other spellings.
  const variant=canonical.match(/^([^()（）]+)[（(]([^()（）]+)[）)]$/u);
  const allowed=variant?[canonical,variant[1],variant[2]]:[canonical];
  return allowed.some(v=>normalizedJapanese(v)===normalizedJapanese(input));
}
export function writingPrompts(word:WritingWord,mode:WritingMode,showReading=false):{label:string;value:string}[]{
  if(mode==="word")return [{label:"Nghĩa",value:word.meaningVi},...(showReading&&kanaAnswer(spellingAnswer(word))!==kanaAnswer(word.reading)?[{label:"Cách đọc",value:word.reading}]:[])];
  if(mode==="reading")return [...(kanaAnswer(spellingAnswer(word))!==kanaAnswer(word.reading)?[{label:"Từ tiếng Nhật",value:word.word}]:[]),{label:"Nghĩa",value:word.meaningVi}];
  return [{label:"Từ tiếng Nhật",value:word.word},{label:"Cách đọc",value:word.reading}];
}
export function writingExpected(word:WritingWord,mode:WritingMode){
  return mode==="word"?spellingAnswer(word):word[mode];
}
export type WritingOrientation="auto"|"portrait"|"landscape";
export type WritingDensity="compact"|"comfortable";
export function writingPageOrientation(count:number,rows=0,choice:WritingOrientation="auto"){
  if(choice!=="auto")return choice;
  return count>=4&&rows<=26?"landscape":"portrait";
}
export function writingPrintLayout(count:number,rows:number,choice:WritingOrientation="auto",density:WritingDensity="compact"){
  const orientation=writingPageOrientation(count,rows,choice);
  // Use the full printable A4 height but keep a minimum writable row height.
  // Wrapped content may grow naturally; the browser must paginate, never clip.
  const available=orientation==="portrait"?281:194;
  const rowMm=density==="comfortable"?9:Math.max(6.2,Math.min(9,(available-19)/Math.max(1,rows)));
  return {orientation,rowMm:Math.floor(rowMm*10)/10,fontPt:density==="comfortable"?10:9.5,paddingMm:density==="comfortable"?1:0.55};
}

/** Keep each original textbook lesson complete; preserve the existing ordered vocabulary list. */
export function sourceWritingGroups<T extends {id:string;lessonNo?:number|null}>(words:readonly T[]){
  const groups=new Map<number|null,T[]>();
  for(const word of words){
    const n=word.lessonNo;
    const key=typeof n==="number"&&Number.isInteger(n)&&n>0?n:null;
    const group=groups.get(key);
    if(group)group.push(word);else groups.set(key,[word]);
  }
  return [...groups.entries()].sort(([a],[b])=>(a??Infinity)-(b??Infinity)).map(([number,words])=>({
    id:number===null?"unassigned":"source-"+number,
    label:number===null?"Từ chưa phân bài gốc":"Bài gốc "+number,
    words,
  }));
}
