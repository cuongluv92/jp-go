"use client";

import { CatalogReviewSession } from "@/components/catalog-review-session";
import { GrammarQuizRunner } from "@/components/grammar-quiz-runner";
import { gradeGrammarReview, getQuestionsForGrammarIds } from "@/lib/data/grammar-service";

export function GrammarReviewSession({
  userId, grammarIds, onComplete,
}: {
  userId: string;
  grammarIds: string[];
  onComplete: () => void;
}) {
  return <CatalogReviewSession userId={userId} ids={grammarIds} label="ngữ pháp"
    loadQuestions={getQuestionsForGrammarIds} grade={gradeGrammarReview} onComplete={onComplete}
    renderQuiz={(questions, finish) => <GrammarQuizRunner questions={questions}
      onFinish={(correct, total, results) => finish(correct, total, results.map((answer) => ({ id: answer.grammarId, correct: answer.correct })))} />}
  />;
}
