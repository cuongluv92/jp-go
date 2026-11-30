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

describe("N2 workbook", () => {
  it("covers all 112 lessons, 592 translation units, 960 dialogue turns and 23 reviews", () => {
    expect(n2TranslationLessons.map(l => l.number)).toEqual(Array.from({length:112}, (_,i)=>i+1));
    expect(new Set(n2TranslationLessons.map(l=>l.id)).size).toBe(112);
    expect(n2TranslationLessons.reduce((n,l)=>n+l.pairs.length,0)).toBe(592);
    expect(n2Conversations.reduce((n,c)=>n+c.turns.length,0)).toBe(960);
    expect(n2ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:23},(_,i)=>i*5+1));
    expect(n2ReadingReviews.reduce((n,r)=>n+r.questions.length,0)).toBe(115);
    expect(n2TranslationLessons.every(l=>l.pairs.length===(l.number>80?6:5)&&l.pairs.every(p=>p.jp.trim()&&p.vi.trim()))).toBe(true);
    expect(n2ReadingReviews.every(r=>r.passage.trim()&&r.questions.length===5&&r.questions.every(q=>q.q.trim()&&q.a.trim()))).toBe(true);
  });
  it("increases average Japanese passage length by stage", () => {
    const avg=(ls:typeof n2TranslationLessons)=>ls.reduce((n,l)=>n+l.pairs.reduce((s,p)=>s+p.jp.length,0),0)/ls.length;
    const stages=[n2TranslationLessons.slice(0,40),n2TranslationLessons.slice(40,80),n2TranslationLessons.slice(80,100),n2TranslationLessons.slice(100)];
    for(let i=1;i<stages.length;i++) expect(avg(stages[i])).toBeGreaterThan(avg(stages[i-1]));
  });
});

describe("workbook content integrity", () => {
  for (const [level, lessons, conversations] of [
    ["N5", n5TranslationLessons, n5Conversations],
    ["N4", n4TranslationLessons, n4Conversations],
    ["N3", n3TranslationLessons, n3Conversations],
    ["N2", n2TranslationLessons, n2Conversations],
  ] as const) {
    it(level + " has complete bilingual units and distinct passages", () => {
      expect(lessons.every(l => l.title.trim() && l.titleJp.trim() && l.pattern.trim() && l.pairs.every(p => p.jp.trim() && p.vi.trim()))).toBe(true);
      expect(lessons.map(l => l.number)).toEqual(Array.from({length:lessons.length},(_,i)=>i+1));
      expect(new Set(lessons.map(l => l.id)).size).toBe(lessons.length);
      expect(new Set(lessons.map(l => l.pairs.map(p => p.jp).join(""))).size).toBe(lessons.length);
      expect(new Set(conversations.map(c => c.turns.map(t => t.jp).join(""))).size).toBe(conversations.length);
    });
  }
  it("N3 repaired quoted speech has Vietnamese translations", () => {
    for(const n of [93,95,97,98,99,100,101,103,118]) {
      expect(n3TranslationLessons[n-1].pairs.every(p => !/「[^」]+」/.test(p.vi))).toBe(true);
    }
  });
  it("N2 lesson 85 distinguishes noun + 次第 from other constructions", () => {
    const lesson=n2TranslationLessons[84];
    expect(lesson.pairs.map(p=>p.jp).join("")).toContain("使い方次第で");
    expect(lesson.pairs.map(p=>p.jp).join("")).toContain("確認の仕方次第では");
    const dialogue=n2Conversations[84].turns.map(p=>p.jp).join("");
    // N + 次第です is the polite form of N + 次第だ, not the
    // separate explanatory V + 次第です construction.
    expect(dialogue).toContain("効果は使い方次第です。");
    expect(dialogue).toContain("確認の仕方次第では");
    expect(dialogue.replace("使い方次第です","").replace("確認の仕方次第では","")).not.toContain("次第");
  });
});
