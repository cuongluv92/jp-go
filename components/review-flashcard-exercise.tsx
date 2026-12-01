"use client";

import { useState } from "react";

import { JapaneseSentence } from "@/components/japanese-sentence";
import { PronounceButton } from "@/components/pronounce-button";
import { VocabularyPitch } from "@/components/vocabulary-pitch";
import { getExamplesForWord } from "@/lib/data/selectors";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import type { FlashcardGrade, VocabWord } from "@/lib/types";

const TONE_STYLES = {
  rose: "border-rose-300 bg-rose-50 dark:bg-rose-500/10 text-rose-600",
  amber: "border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
  emerald: "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
};

function GradeButton({ label, tone, onClick }: { label: string; tone: keyof typeof TONE_STYLES; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`raised-action rounded-xl border px-2 py-3 text-sm font-semibold transition active:scale-[0.97] ${TONE_STYLES[tone]}`}
    >
      {label}
    </button>
  );
}

/** Kiểu bài ôn tập "Lật thẻ" — dùng lại flow chấm SM-2 sẵn có (`gradeFlashcard`). */
export function ReviewFlashcardExercise({ words, onComplete }: { words: VocabWord[]; onComplete: () => void }) {
  const { examples, gradeFlashcard } = useVocabulary();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = words[index];

  function next() {
    if (index + 1 >= words.length) {
      onComplete();
      return;
    }
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  function handleGrade(grade: FlashcardGrade) {
    gradeFlashcard(current.id, grade);
    next();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-muted">
        Thẻ {index + 1} / {words.length}
      </p>

      {!flipped ? (
        <button type="button" onClick={() => setFlipped(true)} className="flex min-h-[22rem] w-full flex-col items-center justify-center gap-6 rounded-3xl border border-border bg-surface p-6 text-center shadow-sm">
          <span lang="ja" className="max-w-full break-words font-jp text-[clamp(2rem,8vw,3rem)] font-bold leading-snug">{current.word}</span>
          <span className="text-sm text-muted">Chạm để lật thẻ</span>
        </button>
      ) : (
          <div className="flex min-h-[22rem] w-full flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-surface p-6 text-center shadow-sm">
            <p className="font-jp text-2xl font-semibold">{current.word}</p>
            <p className="text-base text-muted">{current.reading}</p>
            <p className="text-lg font-medium">{current.meaningVi}</p>
            <VocabularyPitch key={current.id} word={current} compact/>
            {getExamplesForWord(examples, current.id)
              .slice(0, 1)
              .map((example) => (
                <div key={example.exampleNo} className="mt-2 w-full rounded-xl bg-slate-50 dark:bg-surface-muted p-3 text-left text-sm">
                  <JapaneseSentence text={example.exampleJp} furiganaTokens={example.furiganaTokens} priorityWordId={current.id} className="font-jp" />
                  <p className="mt-0.5 text-xs text-muted">{example.exampleVi}</p>
                </div>
              ))}
            <PronounceButton text={current.word} />
            <button type="button" onClick={()=>setFlipped(false)} className="rounded-lg border border-border px-3 py-2 text-xs text-muted">Lật lại thẻ</button>
          </div>
      )}

      {flipped ? (
        <div className="grid grid-cols-3 gap-2">
          <GradeButton label="Chưa nhớ" tone="rose" onClick={() => handleGrade("chua_nho")} />
          <GradeButton label="Khó" tone="amber" onClick={() => handleGrade("kho")} />
          <GradeButton label="Đã nhớ" tone="emerald" onClick={() => handleGrade("da_nho")} />
        </div>
      ) : (
        <button type="button" onClick={next} className="rounded-xl border border-border py-2.5 text-sm text-muted">
          Bỏ qua từ này →
        </button>
      )}
    </div>
  );
}
