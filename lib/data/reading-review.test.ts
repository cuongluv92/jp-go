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
  it("preserves legacy reading mode for the remaining 18 N2 reviews",()=>{
    const older=n2ReadingReviews.slice(5);
    expect(older).toHaveLength(18);
    expect(older.some(hasReadingChoices)).toBe(false);
    for(const r of older) expect(readingReviewTexts(r)).toHaveLength(2+r.questions.length*2);
    expect(isChoiceQuestion({q:"質問",a:"答え"})).toBe(false);
  });
});

describe("enriched N4 reading reviews",()=>{
  it("preserves all groups and 67 questions with 268 explained options",()=>{
    expect(n4ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:19},(_,i)=>i*5+1));
    expect(n4ReadingReviews.every(hasReadingChoices)).toBe(true);
    expect(n4ReadingReviews.map(r=>r.questions.length)).toEqual([...Array(9).fill(3),...Array(10).fill(4)]);
    const questions=n4ReadingReviews.flatMap(r=>r.questions);
    expect(questions).toHaveLength(67);
    expect(questions.flatMap(q=>q.choices)).toHaveLength(268);
    for(const r of n4ReadingReviews){
      expect(r.translationVi.trim()).not.toBe("");
      const texts=readingReviewTexts(r);
      for(const q of r.questions){
        expect(r.passage).toContain(q.evidenceJp);
        expect(q.a).toBe(q.choices[q.correctIndex].jp);
        expect(new Set(q.choices.map(c=>c.jp)).size).toBe(4);
        expect(new Set(q.choices.map(c=>c.explanationVi)).size).toBe(4);
        expect(texts).toContain(q.evidenceJp);
        for(const c of q.choices) expect(texts).toContain(c.jp);
      }
      const selections=Object.fromEntries(r.questions.map((q,i)=>[i,q.correctIndex]));
      expect(readingScore(r,selections)).toBe(r.questions.length);
    }
    for(let i=0;i<4;i++)expect(questions.filter(q=>q.correctIndex===i).length).toBeGreaterThanOrEqual(15);
  });
});

describe("enriched N3 reading reviews",()=>{
  it("preserves 26 groups with 118 questions and 472 distinct explained options",()=>{
    expect(n3ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:26},(_,i)=>i*5+1));
    expect(n3ReadingReviews.map(r=>r.questions.length)).toEqual([...Array(12).fill(4),...Array(14).fill(5)]);
    expect(n3ReadingReviews.every(hasReadingChoices)).toBe(true);
    const questions=n3ReadingReviews.flatMap(r=>r.questions);
    expect(questions).toHaveLength(118);
    expect(questions.flatMap(q=>q.choices)).toHaveLength(472);
    for(const r of n3ReadingReviews){
      expect(r.translationVi.trim()).not.toBe("");
      const texts=readingReviewTexts(r);
      for(const q of r.questions){
        expect(r.passage).toContain(q.evidenceJp);
        expect(q.a).toBe(q.choices[q.correctIndex].jp);
        expect(new Set(q.choices.map(c=>c.jp)).size).toBe(4);
        expect(new Set(q.choices.map(c=>c.explanationVi)).size).toBe(4);
        expect(texts).toContain(q.evidenceJp);
        for(const c of q.choices)expect(texts).toContain(c.jp);
      }
      expect(readingScore(r,Object.fromEntries(r.questions.map((q,i)=>[i,q.correctIndex])))).toBe(r.questions.length);
    }
    expect([0,1,2,3].map(i=>questions.filter(q=>q.correctIndex===i).length)).toEqual([29,29,30,30]);
  });
});

describe("enriched N2 reading reviews, first five groups",()=>{
  it("preserves all IDs, questions, evidence, and 100 distinct explained options",()=>{
    expect(n2ReadingReviews.map(r=>r.start)).toEqual(Array.from({length:23},(_,i)=>i*5+1));
    expect(n2ReadingReviews.every(r=>r.questions.length===5)).toBe(true);
    const enriched=n2ReadingReviews.slice(0,5);
    expect(enriched.every(hasReadingChoices)).toBe(true);
    const questions=enriched.flatMap(r=>r.questions).filter(isChoiceQuestion);
    expect(questions).toHaveLength(25);
    expect(questions.flatMap(q=>q.choices)).toHaveLength(100);
    expect([0,1,2,3].map(i=>questions.filter(q=>q.correctIndex===i).length)).toEqual([6,7,6,6]);
    for(const r of enriched){
      const texts=readingReviewTexts(r);
      const selected:Record<number,number>={};
      expect(r.translationVi?.trim()).toBeTruthy();
      for(const [i,q] of r.questions.entries()){
        if(!isChoiceQuestion(q))throw new Error("Missing choices: "+r.start);
        expect(r.passage).toContain(q.evidenceJp);
        expect(q.a).toBe(q.choices[q.correctIndex].jp);
        expect(new Set(q.choices.map(c=>c.jp)).size).toBe(4);
        expect(new Set(q.choices.map(c=>c.explanationVi)).size).toBe(4);
        expect(texts).toContain(q.evidenceJp);
        for(const c of q.choices)expect(texts).toContain(c.jp);
        selected[i]=q.correctIndex;
      }
      expect(readingScore(r,selected)).toBe(5);
    }
  });
});
