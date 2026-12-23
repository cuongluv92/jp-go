import type { VocabWord } from "@/lib/types";
import { LESSON_SIZES } from "@/lib/data/lesson-structure";

export const writingLevels=["N5","N4","N3","N2","N1"] as const;
export type WritingLevel=typeof writingLevels[number];
export function isWritingLevel(level:unknown):level is WritingLevel{return writingLevels.some(l=>l===level);}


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
export type WritingDensity="auto"|"fill"|"compact"|"comfortable";
export function resolveWritingDensity(rows:number,density:WritingDensity){return density==="auto"?(rows<=20?"fill":"compact"):density;}
/** Subsets partition the entire selected lesson, never silently drop its tail. */
export const writingBatchSizes=[5,10,15,20,25,30,35,40] as const;
export type WritingBatchSize=typeof writingBatchSizes[number];
export function writingPrintBatch<T>(words:readonly T[],batch:number|null,size:WritingBatchSize=LESSON_SIZES.vocabulary){
  const total=Math.max(1,Math.ceil(words.length/size));
  const part=batch===null?null:Math.max(0,Math.min(total-1,Math.trunc(batch)||0));
  const start=part===null?0:part*size;
  return {words:part===null?words.slice():words.slice(start,start+size),start,part,total};
}
export function writingPageOrientation(count:number,rows=0,choice:WritingOrientation="auto"){
  if(choice!=="auto")return choice;
  return count>=4&&rows<=26?"landscape":"portrait";
}
export function writingPrintLayout(count:number,rows:number,choice:WritingOrientation="auto",density:WritingDensity="compact"){
  const orientation=writingPageOrientation(count,rows,choice);
  // Use the full printable A4 height but keep a minimum writable row height.
  // Wrapped content may grow naturally; the browser must paginate, never clip.
  const available=orientation==="portrait"?281:194;
  const reserved=34; // Heading, table header, border and browser pagination tolerance.
  const resolved=resolveWritingDensity(rows,density);
  // Fill mode grows rows only within the printable height budget; long text
  // can wrap and paginate naturally. Do not scale down or clip any word.
  const fill=resolved==="fill";
  const rowMm=resolved==="comfortable"?9:Math.max(6.2,Math.min(fill?18:9,(available-reserved)/Math.max(1,rows)));
  const fontPt=fill?(rows<=20?(orientation==="portrait"?11.5:11):9.5):resolved==="comfortable"?10:9.5;
  return {orientation,rowMm:Math.floor(rowMm*10)/10,fontPt,japanesePt:fill&&rows<=20?fontPt+1:fontPt,paddingMm:resolved==="comfortable"?1:fill?0.7:0.55,density:resolved};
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

/** All app lessons remain available even when a level has no original lesson metadata.
 * Unassigned words are still reachable through these app lessons; avoid offering an
 * entire unassigned corpus as a single worksheet. */
export function vocabularyWritingOptions<T extends {id:string;lessonNo?:number|null}>(words:readonly T[]){
  const original=sourceWritingGroups(words).filter(g=>g.id!=="unassigned");
  const app=Array.from({length:Math.ceil(words.length/LESSON_SIZES.vocabulary)},(_,i)=>({
    id:"app-"+(i+1),label:"Bài trong app "+(i+1),words:words.slice(i*LESSON_SIZES.vocabulary,(i+1)*LESSON_SIZES.vocabulary)
  }));
  return [...original,...app];
}
export function defaultWritingGroup<T extends {id:string;lessonNo?:number|null}>(options:ReturnType<typeof vocabularyWritingOptions<T>>,appLesson:number){
  const app=options.find(g=>g.id==="app-"+appLesson);
  const first=app?.words[0];
  return options.find(g=>g.id.startsWith("source-")&&g.words.some(w=>w.id===first?.id))?.id??app?.id??options[0]?.id??null;
}


/** Partition in source order. The optional continuous mode can use spare
 * capacity across lesson boundaries without changing the study lessons. */
export function writingPrintGroups<T>(lessons:readonly {id:string;label:string;words:readonly T[]}[],size:WritingBatchSize,merge=false){
  const sources=merge?[{id:"all",label:"Toàn bộ",words:lessons.flatMap(g=>g.words)}]:lessons;
  let startNumber=1;
  return sources.flatMap(g=>{
    const total=Math.ceil(g.words.length/size);
    return Array.from({length:total},(_,i)=>{
      const words=g.words.slice(i*size,(i+1)*size);
      const result={id:g.id+"-"+i,label:g.label+(total>1?" · Phần "+(i+1)+"/"+total:""),words,startNumber};
      startNumber+=words.length;
      return result;
    });
  });
}

/** Intrinsic text-size estimate in mm, capped so long prompts wrap instead
 * of consuming the space reserved for handwriting. Both sides of a review
 * share one width calculation; blank columns receive all remaining space. */
export function writingColumnWidths(words:readonly WritingWord[],visible:Record<WritingColumn,boolean>,count:number,widthMm:number,fontPt:number,japanesePt:number,showNumber:boolean,lastNumber:number,paddingMm=.55){
  const number=showNumber?Math.max(9,Math.min(13,String(lastNumber).length*fontPt*.56*25.4/72+2*paddingMm+1)):0;
  const keys=writingColumns.filter(c=>visible[c.key]).map(c=>c.key);
  const minimumWriting=Math.min(12,(widthMm-number)*.45/Math.max(1,count));
  const promptBudget=widthMm-number-minimumWriting*count;
  const desired=keys.map(key=>{
    const pt=key==="meaningVi"?fontPt:japanesePt;
    let longest=0;
    for(const w of words)for(const line of w[key].split(/\r?\n/)){
      const em=Array.from(line.normalize("NFC")).reduce((sum,ch)=>sum+(/[\u3000-\u9fff\uff00-\uffef]/u.test(ch)?1:/[MW]/u.test(ch)?.95:/[A-Z]/u.test(ch)?.75:.56),0);
      longest=Math.max(longest,em*pt*25.4/72);
    }
    return Math.max(11,Math.min(widthMm*.42,longest+2*paddingMm+3.5));
  });
  const total=desired.reduce((a,b)=>a+b,0);
  const scale=total>promptBudget?promptBudget/total:1;
  const fields=Object.fromEntries(keys.map((key,i)=>[key,desired[i]*scale])) as Partial<Record<WritingColumn,number>>;
  return {number,fields,write:(widthMm-number-Math.min(total,promptBudget))/Math.max(1,count)};
}
