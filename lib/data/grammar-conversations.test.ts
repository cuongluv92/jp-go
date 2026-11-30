import { describe, expect, it } from "vitest";
import { n5TranslationLessons } from "./n5-translation-lessons";
import { n4TranslationLessons } from "./n4-translation-lessons";
import { n5Conversations } from "./n5-conversations";
import { n4Conversations } from "./n4-conversations";
import { n3TranslationLessons } from "./n3-translation-lessons";
import { n3Conversations } from "./n3-conversations";
import { n3ReadingReviews } from "./n3-reading-reviews";
import { n2TranslationLessons } from "./n2-translation-lessons";
import { n2Conversations } from "./n2-conversations";
import { n2ReadingReviews } from "./n2-reading-reviews";
describe("grammar conversation coverage", () => {
  for (const [level, lessons, conversations] of [
    ["N5", n5TranslationLessons, n5Conversations],
    ["N4", n4TranslationLessons, n4Conversations],
    ["N3", n3TranslationLessons, n3Conversations],
    ["N2", n2TranslationLessons, n2Conversations],
  ] as const) {
    it(level+" matches every grammar lesson by ID and number", () => {
      expect(conversations.map(c=>[c.id,c.number])).toEqual(lessons.map(l=>[l.id,l.number]));
      expect(new Set(conversations.map(c=>c.id)).size).toBe(lessons.length);
      for (const c of conversations) {
        expect(c.turns.length).toBe(level==="N2" ? (c.number>80?10:8) : level==="N3" ? (c.number>90?8:6) : level==="N4" && c.number>=70 ? 6 : 4);
        expect(c.turns.every(t=>t.jp.trim() && t.vi.trim())).toBe(true);
      }
    });
  }
});

describe("N3 progression",()=>{
 it("covers 128 lessons, 600 translation units, and 26 cumulative readings",()=>{
 expect(n3TranslationLessons.map(l=>l.number)).toEqual(Array.from({length:128},(_,i)=>i+1));
 expect(n3TranslationLessons.reduce((n,l)=>n+l.pairs.length,0)).toBe(600);
 expect(n3ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:26},(_,i)=>i*5+1));
 expect(n3ReadingReviews.reduce((n,r)=>n+r.questions.length,0)).toBe(118);
 });
 it("increases average passage length at each stage",()=>{
 const avg=(ls:typeof n3TranslationLessons)=>ls.reduce((n,l)=>n+l.pairs.reduce((s,p)=>s+p.jp.length,0),0)/ls.length;
 expect(avg(n3TranslationLessons.slice(0,40))).toBeGreaterThan(avg(n4TranslationLessons.slice(69)));
 expect(avg(n3TranslationLessons.slice(40,90))).toBeGreaterThan(avg(n3TranslationLessons.slice(0,40)));
 expect(avg(n3TranslationLessons.slice(90))).toBeGreaterThan(avg(n3TranslationLessons.slice(40,90)));
 });
});

describe("N2 workbook",()=>{ it("matches available lessons and review groups",()=>{ expect(n2TranslationLessons.map(l=>l.number)).toEqual(Array.from({length:n2TranslationLessons.length},(_,i)=>i+1)); expect(n2TranslationLessons.every(l=>l.pairs.length>=5 && l.pairs.every(p=>p.jp.trim()&&p.vi.trim()))).toBe(true); expect(n2ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:Math.ceil(n2TranslationLessons.length/5)},(_,i)=>i*5+1)); }); });
