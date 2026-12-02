"use client";

import { useRef, useState } from "react";
import { QuizReviewText } from "@/components/quiz-review-text";
import { VocabularyPitch } from "@/components/vocabulary-pitch";

import { getExamplesForWord } from "@/lib/data/selectors";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { normalizeJapaneseAnswer } from "@/lib/japanese-text";
import { useReviewSave } from "@/lib/hooks/use-review-save";
import type { VocabWord } from "@/lib/types";

/**
 * Kiểu bài ôn tập "Nghĩ trước rồi viết tiếng Nhật" — hiện nghĩa/câu ví dụ có
 * chỗ trống (`VocabExample.clozeJp`/`answer` đã có sẵn), người dùng gõ đáp
 * án tiếng Nhật.
 */
export function ReviewTypingExercise({ words, onComplete }: { words: VocabWord[]; onComplete: () => void }) {
  const { examples } = useVocabulary();
  const { save, saving, saveError } = useReviewSave();
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const composing = useRef(false);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);

  const current = words[index];
  const example = getExamplesForWord(examples, current.id)
    .find((entry) => entry.answer.trim() && entry.clozeJp.trim());
  const cloze = example?.clozeJp ?? `（${current.meaningVi}）`;
  const answer = example?.answer ?? current.word;
  const hintVi = example?.exampleVi ?? current.meaningVi;

  async function checkAnswer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (saving || composing.current) return;
    if (result) {
      next();
      return;
    }
    const isCorrect = normalizeJapaneseAnswer(input) === normalizeJapaneseAnswer(answer);
    if (await save(current.id, isCorrect ? "da_nho" : "chua_nho")) setResult(isCorrect ? "correct" : "incorrect");
  }

  function next() {
    setInput("");
    setResult(null);
    if (index + 1 >= words.length) {
      onComplete();
      return;
    }
    setIndex((i) => i + 1);
  }

  return (
    <form onSubmit={checkAnswer} className="flex flex-col gap-4">
      {saving && <p role="status" className="text-sm text-muted">Đang lưu kết quả…</p>}
      {saveError && <p role="alert" className="text-sm text-rose-600">Chưa lưu được kết quả. Hãy thử lại thao tác vừa rồi.</p>}
      <p className="text-xs text-muted">
        Câu {index + 1} / {words.length}
      </p>

      <div className="rounded-2xl border border-border bg-surface p-5 text-center shadow-sm">
        <QuizReviewText text={result&&example?example.exampleJp:cloze} revealed={result!==null} className="font-jp text-xl font-semibold"/>
        <p className="mt-2 text-sm text-muted">{hintVi}</p>
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onCompositionStart={() => { composing.current = true; }}
        onCompositionEnd={() => { composing.current = false; }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault();
        }}
        disabled={result !== null || saving}
        autoFocus
        placeholder="Gõ đáp án tiếng Nhật..."
        className="rounded-xl border border-border bg-surface px-3 py-2.5 text-center font-jp text-lg outline-none focus:border-accent disabled:opacity-70"
      />

      {result === "correct" && <p className="text-center text-sm font-medium text-emerald-700 dark:text-emerald-400">Chính xác! 🎉</p>}
      {result === "incorrect" && <p className="text-center text-sm font-medium text-rose-600">Chưa đúng — đáp án: {answer}</p>}

      {result&&<><QuizReviewText text={answer} revealed className="font-jp text-center text-sm"/><VocabularyPitch key={current.id} word={current} compact defaultVisible={false}/></>}
      <button type="submit" disabled={saving || (!result && !input.trim())} className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition active:scale-[0.98]">
        {result ? "Câu tiếp theo →" : "Kiểm tra"}
      </button>
    </form>
  );
}
