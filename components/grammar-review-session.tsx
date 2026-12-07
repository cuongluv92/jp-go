"use client";

import { CatalogReviewSession } from "@/components/catalog-review-session";
import { GrammarQuizRunner } from "@/components/grammar-quiz-runner";
import { gradeGrammarReview, getQuestionsForGrammarIds } from "@/lib/data/grammar-service";

export function GrammarReviewSession({
  userId, grammarIds, onComplete, n1Ids,
}: {
  userId: string;
  grammarIds: string[];
  n1Ids?: readonly string[];
  onComplete: () => void;
}) {
  return <CatalogReviewSession userId={userId} ids={grammarIds} n1Ids={n1Ids} label="ngữ pháp"
    loadQuestions={getQuestionsForGrammarIds} grade={gradeGrammarReview} onComplete={onComplete}
    renderQuiz={(questions, finish) => <GrammarQuizRunner questions={questions}
      onFinish={(correct, total, results) => finish(correct, total, results.map((answer) => ({ id: answer.grammarId, correct: answer.correct })))} />}
  />;
}
