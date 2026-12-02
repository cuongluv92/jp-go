"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { JapaneseSentence } from "@/components/japanese-sentence";
import { PronounceButton } from "@/components/pronounce-button";
import { VocabularyPitch } from "@/components/vocabulary-pitch";
import { getExamplesForWord } from "@/lib/data/selectors";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { JLPT_LEVELS, type JlptLevel, type FlashcardGrade } from "@/lib/types";

export default function FlashcardsPage() {
  const { words, examples, gradeFlashcard, catalogState, retryCatalog } = useVocabulary();

  const [level, setLevel] = useState<JlptLevel | "all">("all");
  const deck = useMemo(() => words.filter(w => !w.isHidden && w.progress.status !== "da_nho" &&
    (level === "all" || w.jlpt === level)), [level, words]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [revealedId, setRevealedId] = useState<string | null>(null);
  const [sessionCount, setSessionCount] = useState(0);
  const flip = useRef<HTMLButtonElement>(null);
  const answerHeading = useRef<HTMLHeadingElement>(null);
  const focusAfterAdvance = useRef(false);
  const index = Math.max(0, deck.findIndex(w => w.id === cursor));
  const current = deck[index];
  const flipped = !!current && revealedId === current.id;

  useEffect(() => {
    if (focusAfterAdvance.current && !flipped) {
      focusAfterAdvance.current = false;
      flip.current?.focus();
    }
    if (flipped) answerHeading.current?.focus();
  }, [current?.id, flipped]);

  const levelPicker = <label className="flex items-center gap-2 text-sm font-semibold">
    Cấp độ
    <select className="min-h-11 rounded-lg border border-border bg-surface px-3" value={level}
      onChange={event => { setLevel(event.target.value as JlptLevel | "all"); setCursor(null); setRevealedId(null); setSessionCount(0); }}>
      <option value="all">Tất cả</option>
      {JLPT_LEVELS.map(item => <option key={item}>{item}</option>)}
    </select>
  </label>;
  if (!current) {
    if (catalogState === "loading") return <p role="status">Đang tải thẻ học…</p>;
    if (catalogState === "error") return <p role="status">Chưa tải đủ kho thẻ. <button className="underline" onClick={retryCatalog}>Thử lại</button></p>;
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <p className="text-4xl">🎉</p>
        <h1 className="text-xl font-bold">Flashcard</h1>
        {levelPicker}
        <p className="text-sm text-muted">Hiện không còn thẻ cần học{level === "all" ? "" : ` ở cấp ${level}`}.</p>
        <Link href="/vocabulary" className="text-sm font-medium text-accent">
          Xem kho từ vựng
        </Link>
      </div>
    );
  }

  function goNext() {
    focusAfterAdvance.current = flipped;
    setRevealedId(null);
    setCursor(deck[(index + 1) % deck.length]?.id ?? null);
  }

  function handleGrade(grade: FlashcardGrade) {
    goNext();
    gradeFlashcard(current.id, grade);
    setSessionCount(count => count + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-bold">Flashcard</h1>
        {levelPicker}
      </header>
      <div className="flex items-center justify-between text-sm text-muted">
        <span>
          Thẻ {index + 1} / {deck.length}
        </span>
        <span>Đã học trong phiên: {sessionCount}</span>
      </div>

      {!flipped ? (
        <button ref={flip} type="button" onClick={() => setRevealedId(current.id)}
          className="flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-3xl border border-border border-b-[4px] bg-surface p-5 text-center focus-visible:outline-2 focus-visible:outline-accent active:translate-y-px">
          <span lang="ja" className="max-w-full break-words font-jp text-4xl font-bold">{current.word}</span>
          <span className="text-sm font-semibold text-accent">Lật xem nghĩa</span>
        </button>
      ) : (
        <article className="rounded-3xl border border-border bg-surface p-4 text-center sm:p-6">
          <div className="flex w-full flex-col items-center gap-3">
            <div className="flex w-full items-start justify-between gap-2">
              <h2 ref={answerHeading} tabIndex={-1} className="min-w-0 break-words text-left font-jp text-2xl font-semibold text-accent">
                <Link lang="ja" href={`/vocabulary/${encodeURIComponent(current.id)}`}>{current.word}</Link>
              </h2>
              <PronounceButton text={current.word} reading={current.reading} />
            </div>
            <p className="text-base text-muted">{current.reading}</p>
            <p className="text-lg font-medium">{current.meaningVi}</p>
            <div className="w-full"><VocabularyPitch key={current.id} word={current} compact/></div>
            {getExamplesForWord(examples, current.id)
              .slice(0, 1)
              .map((example) => (
                <div key={example.exampleNo} className="mt-2 w-full rounded-xl bg-slate-50 dark:bg-surface-muted p-3 text-left text-sm">
                  <JapaneseSentence
                    text={example.exampleJp}
                    furiganaTokens={example.furiganaTokens}
                    priorityWordId={current.id}
                    className="font-jp"
                  />
                  <p className="mt-0.5 text-xs text-muted">{example.exampleVi}</p>
                </div>
              ))}
            <button type="button" className="min-h-11 rounded-lg px-3 text-sm text-accent" onClick={() => { focusAfterAdvance.current = true; setRevealedId(null); }}>Về mặt trước</button>
          </div>
        </article>
      )}

      {flipped ? (
        <div className="grid grid-cols-3 gap-2">
          <GradeButton label="Chưa nhớ" tone="rose" onClick={() => handleGrade("chua_nho")} />
          <GradeButton label="Khó" tone="amber" onClick={() => handleGrade("kho")} />
          <GradeButton label="Đã nhớ" tone="emerald" onClick={() => handleGrade("da_nho")} />
        </div>
      ) : (
        <button type="button" onClick={goNext} className="rounded-xl border border-border py-2.5 text-sm text-muted">
          Bỏ qua từ này →
        </button>
      )}
    </div>
  );
}

const TONE_STYLES = {
  rose: "border-rose-300 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300",
  amber: "border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
  emerald: "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
};

function GradeButton({
  label,
  tone,
  onClick,
}: {
  label: string;
  tone: keyof typeof TONE_STYLES;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-xl border border-b-[3px] px-2 py-3 text-sm font-semibold transition active:scale-[0.97] ${TONE_STYLES[tone]}`}
    >
      {label}
    </button>
  );
}
