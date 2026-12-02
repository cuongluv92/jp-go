"use client";

import { useId, useRef } from "react";
import { JapaneseSentence } from "@/components/japanese-sentence";
import type { N5FuriganaMap } from "@/lib/data/n5-reading-text";
import type { ChoiceQuestion } from "@/lib/data/reading-review-types";
import { findReadingEvidence } from "@/lib/data/reading-evidence";

const answerLabel = (index: number) => String.fromCharCode(65 + index);

export function ReadingEvidencePanel({ passage, tokens, question, number, chosen, onClose }: {
  passage: string;
  tokens: N5FuriganaMap;
  question: ChoiceQuestion;
  number: number;
  chosen?: number;
  onClose: () => void;
}) {
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const range = findReadingEvidence(passage, question.evidenceJp);
  const answer = question.choices[question.correctIndex];
  const wrongIndex = chosen !== question.correctIndex ? chosen : undefined;
  const wrong = wrongIndex === undefined ? undefined : question.choices[wrongIndex];

  function jump() {
    const target = section.current?.querySelector<HTMLElement>("mark[data-reading-evidence]");
    target?.scrollIntoView({ block: "center" });
    target?.focus({ preventScroll: true });
  }

  return (
    <section ref={section} aria-labelledby={id} className="mt-3 min-w-0 space-y-3 rounded-2xl border border-border bg-surface-muted p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 id={id} className="text-sm font-bold">Soi đáp án · Câu {number}</h4>
        <button type="button" className="min-h-11 rounded-lg border border-border bg-surface px-3 py-2 text-sm" onClick={onClose}>Đóng</button>
      </div>
      <div className="grid gap-2 lg:grid-cols-2">
        {wrong && wrongIndex !== undefined && <div className="rounded-xl border border-amber-500/40 bg-amber-50 p-3 text-sm text-amber-950 dark:bg-amber-950/50 dark:text-amber-100">
          <p className="font-semibold">Vì sao {answerLabel(wrongIndex)} sai?</p>
          <p className="mt-1">{wrong.explanationVi}</p>
        </div>}
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 p-3 text-sm text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100">
          <p className="font-semibold">Vì sao {answerLabel(question.correctIndex)} đúng?</p>
          <p className="mt-1">{answer.explanationVi}</p>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-surface p-3">
        {range ? <>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">Đối chiếu đoạn văn gốc</p>
            <button type="button" className="min-h-11 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent" onClick={jump}>Tới phần tô xanh ↓</button>
          </div>
          <JapaneseSentence text={passage} furiganaTokens={tokens[passage]} workbookLookup compact evidenceRange={range} className="whitespace-pre-line" />
        </> : <>
          <p className="mb-2 text-sm font-semibold">Dẫn chứng trong lời giải</p>
          <JapaneseSentence text={question.evidenceJp} furiganaTokens={tokens[question.evidenceJp]} workbookLookup compact />
        </>}
      </div>
    </section>
  );
}
