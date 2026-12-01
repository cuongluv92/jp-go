import type {KanjiSheetRow} from "./kanji-sheet";
import {matchLimit} from "./ink-match";
import {spellingAnswer,type WritingWord} from "./vocabulary-writing";
export type MemoryItem={id:string;answer:string;prompt:string;hint?:string;detail?:string;strokeGlyph?:string;};
export function concealAnswer(text:string,answer:string){const a=answer.trim();return a?text.split(a).join("□"):text;}
export function kanjiMemoryItems(rows:readonly KanjiSheetRow[]):MemoryItem[]{return rows.filter(r=>r.kanji_character.trim()&&r.meaning_vi_summary?.trim()).map(r=>({id:r.id,answer:r.kanji_character,prompt:concealAnswer([r.han_viet,r.meaning_vi_summary].filter(Boolean).join(" · "),r.kanji_character),hint:concealAnswer([...r.on,...r.kun].join("・"),r.kanji_character),detail:r.examples.map(e=>e.jp+"（"+e.kana+"）: "+e.vi).join(" / "),strokeGlyph:r.kanji_character}));}
export function vocabularyMemoryItems(words:readonly WritingWord[]):MemoryItem[]{return words.filter(w=>spellingAnswer(w)&&w.meaningVi?.trim()).map(w=>{const answer=spellingAnswer(w);return {id:w.id,answer,prompt:concealAnswer(w.meaningVi,answer),hint:concealAnswer(w.reading,answer),detail:w.word+" · "+w.reading+" · "+w.meaningVi,strokeGlyph:/^\p{Script=Han}$/u.test(answer)?answer:undefined};});}
export function memoryRound(items:readonly MemoryItem[],random:()=>number=Math.random){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
export type MemoryResult="correct"|"wrong";
export function memorySummary(items:readonly MemoryItem[],results:Readonly<Record<string,MemoryResult>>){return {correct:items.filter(i=>results[i.id]==="correct").length,wrong:items.filter(i=>results[i.id]==="wrong"),unanswered:items.filter(i=>!results[i.id]).length};}

/** Limit only the recognition comparison, not the number of exercises in a round. */
export function memoryMatchGlyphs(items:readonly MemoryItem[],index:number){if(index<0||index>=items.length)return [];const start=Math.floor(index/matchLimit)*matchLimit;return [...new Set(items.slice(start,start+matchLimit).flatMap(i=>i.strokeGlyph?[i.strokeGlyph]:[]))];}
