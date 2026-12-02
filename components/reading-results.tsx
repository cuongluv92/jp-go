"use client";

import { useEffect, useRef } from "react";
import { isChoiceQuestion, readingScore, type ReadingReview } from "@/lib/data/reading-review-types";

export function ReadingResults({ review, selected, questionPrefix, timed = false }: {
  review: ReadingReview;
  selected: Readonly<Record<number, number>>;
  questionPrefix: string;
  timed?: boolean;
}) {
  const summary = useRef<HTMLParagraphElement>(null);
  useEffect(() => { summary.current?.focus(); }, []);

  const total = review.questions.length;
  const score = readingScore(review, selected);
  const answered = Object.keys(selected).length;
  return (
    <div className="space-y-2 rounded-2xl border border-border bg-accent-soft p-3 sm:p-4">
      <p ref={summary} tabIndex={-1} role="status" className="scroll-mt-24 font-bold text-foreground">
        {timed ? `Kết quả: ${score}/${total} đúng · ${answered}/${total} đã trả lời` : `Kết quả: ${score}/${total} câu đúng`}
      </p>
      <nav className="flex flex-wrap gap-2" aria-label="Tới giải thích từng câu">
        {review.questions.map((question, index) => {
          if (!isChoiceQuestion(question)) return null;
          const answer = selected[index];
          const state = answer === undefined ? "Bỏ trống" : answer === question.correctIndex ? "Đúng" : "Sai";
          const target = questionPrefix + index;
          return (
            <a key={index} href={"#"+target} aria-label={`Câu ${index+1}: ${state}, xem giải thích`}
              className="inline-flex min-h-11 items-center rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-accent"
              onClick={event=>{
                const section = document.getElementById(target);
                if (!section) return;
                event.preventDefault();
                section.focus({ preventScroll: true });
                section.scrollIntoView({ block: "start" });
              }}>
              Câu {index+1} · {state}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
