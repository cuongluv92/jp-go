"use client";

import { CatalogReviewSession } from "@/components/catalog-review-session";
import { KanjiQuizRunner } from "@/components/kanji-quiz-runner";
import { gradeKanjiReview, getQuestionsForKanjiIds } from "@/lib/data/kanji-service";

export function KanjiReviewSession({
  userId, kanjiIds, onComplete,
}: {
  userId: string;
  kanjiIds: string[];
  onComplete: () => void;
}) {
  return <CatalogReviewSession userId={userId} ids={kanjiIds} label="Kanji"
    loadQuestions={getQuestionsForKanjiIds} grade={gradeKanjiReview} onComplete={onComplete}
    renderQuiz={(questions, finish) => <KanjiQuizRunner questions={questions}
      onFinish={(correct, total, results) => finish(correct, total, results.map((answer) => ({ id: answer.kanjiId, correct: answer.correct })))} />}
  />;
}
