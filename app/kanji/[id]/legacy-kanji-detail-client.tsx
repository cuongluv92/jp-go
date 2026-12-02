"use client";

import Link from "next/link";
import { PronounceButton } from "@/components/pronounce-button";
import { CatalogBackLink } from "@/components/catalog-back-link";
import { useEffect, useState } from "react";

import { KanjiVocabularyLinks } from "@/components/kanji-character-links";

import { KanjiQuizRunner } from "@/components/kanji-quiz-runner";
import { KanjiStrokePractice } from "@/components/kanji-stroke-practice";
import { KanjiCompoundPitch } from "@/components/kanji-compound-pitch";
import { MaziiLink } from "@/components/mazii-link";
import { SkeletonDetailCard } from "@/components/skeleton";
import { getCached, setCached } from "@/lib/data/client-cache";
import {
  gradeKanjiReview,
  getKanjiDetail,
  type KanjiDetail,
  type KanjiReadingRow,
  type KanjiWordRow,
} from "@/lib/data/kanji-service";
import { createClient } from "@/lib/supabase/client";

interface KanjiDetailCachedData {
  detail: KanjiDetail | null;
  userId: string | null;
}

function legacyKanjiDetailCacheKey(id: string): string {
  return `legacy-kanji-detail-${id}`;
}

function wordsForReading(words: KanjiWordRow[], readingId: string): KanjiWordRow[] {
  return words.filter((w) => w.reading_id === readingId);
}

function ReadingBlock({ label, readings, words, linkVocabulary }: { label: string; readings: KanjiReadingRow[]; words: KanjiWordRow[]; linkVocabulary: boolean }) {
  if (readings.length === 0) return null;
  return (
    <div>
      <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{label}</h3>
      <div className="flex flex-col gap-2">
        {readings.map((r) => {
          const relatedWords = wordsForReading(words, r.id).slice(0, 2);
          return (
            <div key={r.id} className="rounded-xl border border-border bg-surface px-3 py-2">
              <div className="flex items-center justify-between gap-2">
              <p lang="ja" className="min-w-0 break-words font-jp text-lg font-semibold">
                {r.reading_kana}
                {r.review_status === "needs_review" && (
                  <span className="ml-2 align-middle text-[10px] font-normal text-amber-600 dark:text-amber-400">cần kiểm tra lại</span>
                )}
              </p>
              <PronounceButton text={r.reading_kana} reading={r.reading_kana.replace(/[.・－-]/g, "")} />
              </div>
              {relatedWords.map((w) => (
                <p key={w.id} className="mt-0.5 text-xs text-muted">
                  <Link href={linkVocabulary && w.linked_vocab_id ? `/vocabulary/${encodeURIComponent(w.linked_vocab_id)}` : `/vocabulary?query=${encodeURIComponent(w.word_jp)}`} className="font-jp font-medium text-accent underline decoration-dotted">
                    {w.word_jp}
                  </Link>
                  {w.word_furigana && ` (${w.word_furigana})`} — {w.meaning_vi}
                  {w.is_irregular && <span className="ml-1 text-amber-600 dark:text-amber-400">※bất quy tắc</span>}
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LegacyKanjiDetailClient({ id }: { id: string }) {
  const cached = getCached<KanjiDetailCachedData>(legacyKanjiDetailCacheKey(id));
  const [detail, setDetail] = useState<KanjiDetail | null>(cached?.detail ?? null);
  const [userId, setUserId] = useState<string | null>(cached?.userId ?? null);
  const [loading, setLoading] = useState(!cached);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [showAllWords, setShowAllWords] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizResult, setQuizResult] = useState<{ correct: number; total: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const data = await getKanjiDetail(supabase, id);
      if (cancelled) return;
      setUserId(user?.id ?? null);
      setDetail(data);
      setLoading(false);
      setCached<KanjiDetailCachedData>(legacyKanjiDetailCacheKey(id), { detail: data, userId: user?.id ?? null });
    }
    void load().catch(() => {
      if (!cancelled) { setLoadError(true); setLoading(false); }
    });
    return () => {
      cancelled = true;
    };
  }, [id, attempt]);

  async function handleQuizFinish(correct: number, total: number) {
    setQuizResult({ correct, total });
    if (userId) {
      const supabase = createClient();
      await gradeKanjiReview(supabase, userId, id, correct > total / 2);
    }
  }

  if (loading) return <SkeletonDetailCard />;
  if (loadError && !detail) return (
    <div role="status" className="rounded-xl border border-border bg-surface p-4 text-sm">
      Không tải được chi tiết Kanji.{" "}
      <button type="button" className="min-h-11 font-semibold text-accent" onClick={() => {
        setLoadError(false);
        setLoading(true);
        setAttempt(value => value + 1);
      }}>Thử lại</button>
    </div>
  );
  if (!detail) return <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">Không tìm thấy kanji.</p>;

  const kunReadings = detail.readings.filter((r) => r.reading_type === "kun");
  const onReadings = detail.readings.filter((r) => r.reading_type === "on");
  const shownWordIds = new Set(
    [...kunReadings, ...onReadings].flatMap((r) => wordsForReading(detail.words, r.id).slice(0, 2).map((w) => w.id)),
  );
  const remainingWords = detail.words.filter((w) => !shownWordIds.has(w.id));

  return (
    <div className="flex flex-col gap-5">
      <CatalogBackLink href={`/kanji?level=${detail.level}`} label={`Danh sách Kanji ${detail.level}`} />

      <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
        <h1 lang="ja" className="font-jp text-6xl font-bold">{detail.kanji_character}</h1>
        <span className="text-sm font-semibold text-accent">{detail.han_viet}</span>
        {detail.meaning_vi_summary && <span className="text-sm text-muted">{detail.meaning_vi_summary}</span>}
        {(detail.stroke_count || detail.radical) && (
          <div className="mt-1 flex flex-wrap justify-center gap-2 text-xs text-muted">
            {detail.stroke_count && <span className="rounded-full bg-slate-100 dark:bg-white/10 px-2.5 py-1">{detail.stroke_count} nét</span>}
            {detail.radical && <span className="rounded-full bg-slate-100 dark:bg-white/10 px-2.5 py-1">Bộ {detail.radical}</span>}
          </div>
        )}
        <MaziiLink kind="kanji" query={detail.kanji_character} className="mt-2 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-accent" />
      </div>

      <KanjiStrokePractice character={detail.kanji_character} userId={userId} />
      <KanjiCompoundPitch key={id} words={detail.words}/>

      <ReadingBlock label="Âm Kun" readings={kunReadings} words={detail.words} linkVocabulary={detail.level === "N1"} />
      <ReadingBlock label="Âm On" readings={onReadings} words={detail.words} linkVocabulary={detail.level === "N1"} />

      {remainingWords.length > 0 && (
        <div>
          <button type="button" onClick={() => setShowAllWords((v) => !v)} className="text-xs font-semibold text-accent">
            {showAllWords ? "Thu gọn ▲" : `Xem thêm ${remainingWords.length} từ ghép ▼`}
          </button>
          {showAllWords && (
            <ul className="mt-2 flex flex-col gap-1.5">
              {remainingWords.map((w) => (
                <li key={w.id} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs">
                  <Link href={detail.level === "N1" && w.linked_vocab_id ? `/vocabulary/${encodeURIComponent(w.linked_vocab_id)}` : `/vocabulary?query=${encodeURIComponent(w.word_jp)}`} className="font-jp text-sm font-medium text-accent underline decoration-dotted">
                    {w.word_jp}
                  </Link>
                  {w.word_furigana && ` (${w.word_furigana})`} — <span className="text-muted">{w.meaning_vi}</span>
                  {w.is_irregular && <span className="ml-1 text-amber-600 dark:text-amber-400">※bất quy tắc</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {(detail.similar_kanji.length > 0 || detail.common_mistake) && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
          {detail.similar_kanji.length > 0 && (
            <p>
              <span className="font-semibold">Kanji dễ nhầm:</span>{" "}
              <span className="font-jp">{detail.similar_kanji.join(" ⇄ ")}</span>
            </p>
          )}
          {detail.common_mistake && <p className="mt-1">{detail.common_mistake}</p>}
        </div>
      )}

      {detail.mnemonic_hint_vi && (
        <p className="rounded-xl border border-dashed border-border p-3 text-xs italic text-muted">💡 {detail.mnemonic_hint_vi}</p>
      )}

      <KanjiVocabularyLinks character={detail.kanji_character} level={detail.level} />

      <div>
        <h2 className="mb-2 text-sm font-semibold text-foreground">Bài tập</h2>
        {detail.questions.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-3 text-xs text-muted">Chưa có bài tập.</p>
        ) : !quizStarted ? (
          <button
            type="button"
            onClick={() => {
              setQuizStarted(true);
              setQuizResult(null);
            }}
            className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
          >
            Bắt đầu {detail.questions.length} câu hỏi
          </button>
        ) : quizResult ? (
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 text-center">
            <p className="text-sm font-semibold">Đúng {quizResult.correct}/{quizResult.total}</p>
            <button
              type="button"
              onClick={() => {
                setQuizStarted(false);
                setQuizResult(null);
              }}
              className="rounded-xl border border-accent px-4 py-2 text-sm font-semibold text-accent"
            >
              Làm lại
            </button>
          </div>
        ) : (
          <KanjiQuizRunner questions={detail.questions} onFinish={handleQuizFinish} />
        )}
      </div>
    </div>
  );
}
