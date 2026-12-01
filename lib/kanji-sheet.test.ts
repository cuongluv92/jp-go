import {describe,it,expect} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {kanjiSheetDefaults,kanjiSheetPages,kanjiSheetRows,type KanjiSheetRow} from "@/lib/kanji-sheet";
import {KanjiWritingSheet,kanjiSheetCss} from "@/components/kanji-writing-practice";
import type {KanjiRow,KanjiReadingRow,KanjiWordRow} from "@/lib/data/kanji-service";
const rows:KanjiSheetRow[]=Array.from({length:10},(_,i)=>({id:String(i),kanji_character:"日",han_viet:"NHẬT"+i,meaning_vi_summary:"ngày",stroke_count:4,radical:"日",on:["ニチ"],kun:["ひ"],examples:[{jp:"日本",kana:"にほん",vi:"Nhật Bản"}]}));
describe("Kanji printable worksheets",()=>{
 it("keeps every character and partitions every final page",()=>{for(const size of [4,5,6,10] as const){const pages=kanjiSheetPages(rows,size);expect(pages.flat().map(r=>r.id)).toEqual(rows.map(r=>r.id));expect(pages.every(p=>p.length<=size)).toBe(true);}});
 it("prints trace and blank cells, retains row numbering, hides requested hints",()=>{
  const html=renderToStaticMarkup(createElement(KanjiWritingSheet,{rows,level:"N5",lesson:1,settings:kanjiSheetDefaults}));expect(html.match(/class="ks-cell"/g)).toHaveLength(80);expect(html.match(/class="ks-trace"/g)).toHaveLength(20);expect(kanjiSheetDefaults.perPage).toBe(10);expect(html).toContain("Nhóm 1/1");expect(html.match(/class="ks-page"/g)).toHaveLength(1);expect(html).toContain("NHẬT9");expect(html).toContain("日本");const hidden=renderToStaticMarkup(createElement(KanjiWritingSheet,{rows,level:"N5",lesson:1,settings:{...kanjiSheetDefaults,showMeaning:false,showReading:false,showExamples:false,showModel:false}}));expect(hidden).not.toContain("NHẬT");expect(hidden).not.toContain("ニチ");expect(hidden).not.toContain("日本");expect(hidden).not.toContain("ks-trace");expect(kanjiSheetCss).toContain("break-inside:avoid");
 });
 it("does not invent readings and excludes rows marked needs_review",()=>{const input=[{id:"a",kanji_character:"日",han_viet:"NHẬT",meaning_vi_summary:"ngày"} as KanjiRow];const readings=[{kanji_id:"a",reading_type:"on",reading_kana:"ニチ",is_main:true,review_status:"ok"},{kanji_id:"a",reading_type:"kun",reading_kana:"xxx",is_main:true,review_status:"needs_review"}] as KanjiReadingRow[];const words=[{kanji_id:"a",word_jp:"日本",word_furigana:"にほん",meaning_vi:"Nhật Bản",review_status:"ok"},{kanji_id:"a",word_jp:"欠",word_furigana:null,meaning_vi:"",review_status:"ok"}] as KanjiWordRow[];const result=kanjiSheetRows(input,readings,words);expect(result[0].on).toEqual(["ニチ"]);expect(result[0].kun).toEqual([]);expect(result[0].examples).toEqual([{jp:"日本",kana:"にほん",vi:"Nhật Bản"}]);});
});
