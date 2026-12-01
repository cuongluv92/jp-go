import {describe,it,expect} from "vitest";
import {radicals} from "./radicals";
import {verbPairs} from "./foundation-pairs";
import {contrastPairIds,pairContrast} from "./foundation-pair-contrast";
import {inkPoint} from "@/components/ink-pad";
import {radicalPrintRows} from "@/components/radical-workshop";
import {kanjiSheetPages} from "./kanji-sheet";
describe("expanded foundation study",()=>{
 it("covers the 100 existing pair IDs, same noun and contrasting case particles",()=>{expect(contrastPairIds).toEqual(verbPairs.map(p=>p.id));for(const p of verbPairs){const c=pairContrast(p);expect(c.auto.noun).toBe(c.trans.noun);expect(c.auto.jp).toContain(c.auto.noun+"が");expect(c.trans.jp).toContain(c.trans.noun+"を");expect(c.auto.verb).not.toBe(c.trans.verb);expect(c.auto.vi).not.toBe(c.trans.vi);}});
 it("has exactly 214 ordered traditional radical glyphs and preserves last print page",()=>{expect(radicals).toHaveLength(214);expect(new Set(radicals.map(r=>r.glyph)).size).toBe(214);radicals.forEach((r,i)=>{expect(r.id).toBe(i+1);expect(r.glyph).toBe(String.fromCodePoint(0x2f00+i).normalize("NFKC"));expect(r.meaning).toBeTruthy();});expect(Array.from({length:17},(_,i)=>radicals.filter(r=>r.strokes===i+1).length)).toEqual([6,23,31,34,23,29,20,9,11,8,6,4,4,2,1,2,1]);const pages=kanjiSheetPages(radicalPrintRows(radicals),10);expect(pages).toHaveLength(22);expect(pages.at(-1)?.map(r=>r.id)).toEqual(["211","212","213","214"]);});
 it("scales and clamps ink points independently of device screen size",()=>{const r={left:10,top:20,width:200,height:100};expect(inkPoint(110,70,r,600,200)).toEqual({x:300,y:100});expect(inkPoint(-1,999,r,600,200)).toEqual({x:0,y:200});});
});

it("uses explicitly selected Japanese radical variants without replacing original IDs",()=>{const source=radicals.filter(r=>[63,162,174].includes(r.id));expect(radicalPrintRows(source).map(r=>r.kanji_character)).toEqual(["戶","辵","靑"]);expect(radicalPrintRows(source,true).map(r=>[r.kanji_character,r.stroke_count,r.radical])).toEqual([["戸",4,"戶"],["辶",4,"辵"],["青",8,"靑"]]);});

import {makeRadicalRound,radicalLessons} from "./radical-practice";
it("offers every radical as a valid quiz target with distinct choices and includes original practical examples",()=>{const round=makeRadicalRound(radicals,()=>0.37,214);expect(round).toHaveLength(214);expect(new Set(round.map(q=>q.radical.id)).size).toBe(214);for(const q of round){expect(q.choices).toHaveLength(4);expect(q.choices.filter(r=>r.id===q.radical.id)).toHaveLength(1);expect(new Set(q.choices.map(r=>r.name+" · "+r.meaning)).size).toBe(4);}expect(Object.keys(radicalLessons)).toHaveLength(34);for(const [id,lesson] of Object.entries(radicalLessons)){expect(radicals.some(r=>r.id===Number(id))).toBe(true);expect(lesson.examples).toHaveLength(2);}});

import {radicalInventoryExamples} from "./radical-inventory-examples";
it("retains sourced radical labels in the expanded inventory examples",()=>{expect(Object.keys(radicalInventoryExamples)).toHaveLength(171);for(const [id,examples] of Object.entries(radicalInventoryExamples)){expect(radicals.some(r=>r.id===Number(id))).toBe(true);expect(examples!.length).toBeGreaterThan(0);expect(examples!.length).toBeLessThanOrEqual(3);for(const e of examples!){expect(e[1]).not.toBe("阝");expect(e.every(Boolean)).toBe(true);}}});

import {radicalNames,rareRadicalExamples} from "./radical-reference";
it("has exact Japanese names and a sourced reference for each radical",()=>{expect(Object.keys(radicalNames)).toHaveLength(214);expect(Object.keys(rareRadicalExamples)).toHaveLength(43);for(const r of radicals){expect(radicalNames[r.id][0]).toBeTruthy();expect(radicalInventoryExamples[r.id]||rareRadicalExamples[r.id]).toBeTruthy();for(const [glyph,rs,,isBase] of rareRadicalExamples[r.id]??[]){expect(rs.split(".")[0].replace(/'/g,"")).toBe(String(r.id));if(isBase)expect(glyph).toBe(r.glyph);}}});
