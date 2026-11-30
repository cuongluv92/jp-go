import { describe,it,expect } from "vitest";
import { n5ReadingReviews } from "./n5-reading-reviews";
import { n4ReadingReviews } from "./n4-reading-reviews";
import { n3ReadingReviews } from "./n3-reading-reviews";
import { n2ReadingReviews } from "./n2-reading-reviews";
import { readingReviewTexts } from "./n5-reading-text";
import { hasReadingChoices, isChoiceQuestion, readingScore } from "./reading-review-types";
describe("enriched N5 reading reviews",()=>{
  it("has all 20 groups, 40 questions, 160 distinct explained options and passage evidence",()=>{
    expect(n5ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:20},(_,i)=>i*5+1));
    expect(n5ReadingReviews.every(hasReadingChoices)).toBe(true);
    const questions=n5ReadingReviews.flatMap(r=>r.questions);
    expect(questions).toHaveLength(40);
    expect(questions.flatMap(q=>q.choices)).toHaveLength(160);
    for(const r of n5ReadingReviews){
      expect(r.translationVi.trim()).not.toBe("");
      for(const q of r.questions){
        expect(r.passage).toContain(q.evidenceJp);
        expect(new Set(q.choices.map(c=>c.jp)).size).toBe(4);
        expect(new Set(q.choices.map(c=>c.explanationVi)).size).toBe(4);
        expect(q.a).toBe(q.choices[q.correctIndex].jp);
      }
    }
    for(let i=0;i<4;i++) expect(questions.filter(q=>q.correctIndex===i).length).toBeGreaterThanOrEqual(8);
  });
  it("includes all choices and evidence in the shared API/client text set",()=>{
    for(const r of n5ReadingReviews){
      const texts=readingReviewTexts(r);
      for(const q of r.questions){
        expect(texts).toContain(q.evidenceJp);
        for(const c of q.choices) expect(texts).toContain(c.jp);
      }
    }
  });
  it("scores correct, incorrect and unanswered selections independently",()=>{
    const r=n5ReadingReviews[0];
    expect(readingScore(r,{})).toBe(0);
    expect(readingScore(r,{0:r.questions[0].correctIndex})).toBe(1);
    expect(readingScore(r,{0:r.questions[0].correctIndex,1:r.questions[1].correctIndex})).toBe(2);
    expect(readingScore(r,{0:(r.questions[0].correctIndex+1)%4,1:r.questions[1].correctIndex})).toBe(1);
  });
  it("preserves legacy reading mode for the other 68 reviews",()=>{
    const older=[...n4ReadingReviews,...n3ReadingReviews,...n2ReadingReviews];
    expect(older).toHaveLength(68);
    expect(older.some(hasReadingChoices)).toBe(false);
    for(const r of older) expect(readingReviewTexts(r)).toHaveLength(2+r.questions.length*2);
    expect(isChoiceQuestion({q:"質問",a:"答え"})).toBe(false);
  });
});
