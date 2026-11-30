/** Optional enrichment keeps the older N4–N2 reviews readable during staged rollout. */
export type ReadingChoice = { jp: string; vi: string; explanationVi: string };
export type ReadingQuestion = {
  q: string; a: string;
  questionVi?: string;
  evidenceJp?: string;
  correctIndex?: number;
  choices?: ReadingChoice[];
};
export type ReadingReview = {
  start: number; title: string; titleJp: string; passage: string;
  translationVi?: string;
  questions: ReadingQuestion[];
};
export type ReadingFormat = "choice" | "written";
export type ChoiceQuestion = ReadingQuestion & {
  questionVi: string; evidenceJp: string; correctIndex: number; choices: ReadingChoice[];
};
export function isChoiceQuestion(q: ReadingQuestion): q is ChoiceQuestion {
  return typeof q.questionVi === "string" && !!q.questionVi.trim() &&
    typeof q.evidenceJp === "string" && !!q.evidenceJp.trim() &&
    Array.isArray(q.choices) && q.choices.length === 4 &&
    q.choices.every(c=>!!c.jp.trim()&&!!c.vi.trim()&&!!c.explanationVi.trim()) &&
    typeof q.correctIndex === "number" && Number.isInteger(q.correctIndex) &&
    q.correctIndex >= 0 && q.correctIndex < q.choices.length &&
    q.a === q.choices[q.correctIndex].jp;
}
export function hasReadingChoices(review: ReadingReview): boolean {
  return !!review.translationVi?.trim() && review.questions.length > 0 && review.questions.every(isChoiceQuestion);
}
export function readingScore(review: ReadingReview, selected: Record<number,number>) {
  return review.questions.reduce((score,q,i)=>score+(isChoiceQuestion(q)&&selected[i]===q.correctIndex?1:0),0);
}
