import type {KanjiRow,KanjiReadingRow,KanjiWordRow} from "@/lib/data/kanji-service";
export type KanjiSheetRow=Pick<KanjiRow,"id"|"kanji_character"|"han_viet"|"meaning_vi_summary"|"stroke_count"|"radical"> & {on:string[];kun:string[];examples:{jp:string;kana:string;vi:string}[]};
export type KanjiSheetSettings={perPage:4|5|6|10;copies:1|6|8;trace:0|1|2|3;showMeaning:boolean;showReading:boolean;showExamples:boolean;showModel:boolean;strokeNumbers:boolean;traceNumbers:boolean;strokeColors:boolean};
export const kanjiSheetDefaults:KanjiSheetSettings={perPage:10,copies:8,trace:2,showMeaning:true,showReading:true,showExamples:true,showModel:true,strokeNumbers:true,traceNumbers:true,strokeColors:true};
export function kanjiSheetRows(rows:KanjiRow[],readings:KanjiReadingRow[],words:KanjiWordRow[]):KanjiSheetRow[]{
 return rows.map(r=>{
  const rs=readings.filter(x=>x.kanji_id===r.id&&x.review_status==="ok"&&x.reading_kana.trim()).sort((a,b)=>Number(b.is_main)-Number(a.is_main));
  const examples=words.filter(x=>x.kanji_id===r.id&&x.review_status==="ok"&&x.word_jp?.trim()&&x.word_furigana?.trim()&&x.meaning_vi?.trim());
  const seen=new Set<string>();return {...r,on:[...new Set(rs.filter(x=>x.reading_type==="on").map(x=>x.reading_kana))],kun:[...new Set(rs.filter(x=>x.reading_type==="kun").map(x=>x.reading_kana))],examples:examples.filter(x=>{const key=x.word_jp+"|"+x.word_furigana;if(seen.has(key))return false;seen.add(key);return true;}).slice(0,2).map(x=>({jp:x.word_jp,kana:x.word_furigana!,vi:x.meaning_vi!}))};
 });
}
export function kanjiSheetPages<T>(rows:readonly T[],perPage:4|5|6|10){return Array.from({length:Math.ceil(rows.length/perPage)},(_,i)=>rows.slice(i*perPage,(i+1)*perPage));}

