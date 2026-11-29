import { describe, expect, it } from "vitest";
import { n4TranslationLessons, findN4TranslationLesson } from "./n4-translation-lessons";
import { n4ReadingReviews } from "./n4-reading-reviews";
import { passageText } from "./n5-reading-text";
describe("N4 translation workbook", () => {
  it("has 92 sequential, unique lessons and 598 complete pairs", () => {
    expect(n4TranslationLessons).toHaveLength(92);
    expect(new Set(n4TranslationLessons.map(l=>l.id)).size).toBe(92);
    expect(n4TranslationLessons.map(l=>l.number)).toEqual(Array.from({length:92},(_,i)=>i+1));
    for(const l of n4TranslationLessons) {
      expect(l.pairs).toHaveLength(5+Math.floor((l.number-1)/23));
      expect(l.pairs.every(p=>p.jp.trim() && p.vi.trim())).toBe(true);
      expect(l.vocab.length).toBeGreaterThanOrEqual(3);
      expect(findN4TranslationLesson(l.id,l.pattern)).toBe(l);
      expect(passageText(l,true)).toContain(l.pairs[l.pairs.length-1].jp);
    }
    expect(n4TranslationLessons.flatMap(l=>l.pairs)).toHaveLength(598);
    const averages = Array.from({length:4},(_,i)=>n4TranslationLessons.slice(i*23,(i+1)*23).reduce((n,l)=>n+passageText(l,true).length,0)/23);
    expect(averages.every((n,i)=>i===0 || n>averages[i-1])).toBe(true);
  });
  it("covers all 19 review groups and progressively increases questions", () => {
    expect(n4ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:19},(_,i)=>i*5+1));
    for(const r of n4ReadingReviews) {
      expect(r.questions).toHaveLength(r.start>=46?4:3);
      expect(r.questions.every(q=>q.q.trim() && q.a.trim())).toBe(true);
      expect(r.passage.trim()).not.toBe("");
    }
  });
});
