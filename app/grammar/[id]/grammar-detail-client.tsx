"use client";

import Link from "next/link";
import { CatalogBackLink } from "@/components/catalog-back-link";
import { useEffect, useState } from "react";

import { GrammarQuizRunner } from "@/components/grammar-quiz-runner";
import { N5TranslationPractice } from "@/components/n5-translation-practice";
import { findN1TranslationLesson } from "@/lib/data/n1-workbook";
import { findN2TranslationLesson } from "@/lib/data/n2-translation-lessons";
import { findN3TranslationLesson } from "@/lib/data/n3-translation-lessons";
import { findN4TranslationLesson } from "@/lib/data/n4-translation-lessons";
import { findN5TranslationLesson } from "@/lib/data/n5-translation-lessons";
import { JapaneseSentence } from "@/components/japanese-sentence";
import { MaziiLink } from "@/components/mazii-link";
import { PersonalExamples } from "@/components/personal-examples";
import { SkeletonDetailCard } from "@/components/skeleton";
import { getCached, setCached } from "@/lib/data/client-cache";
import {
  gradeGrammarReview,
  getGrammarDetail,
  type GrammarDetail,
  type GrammarExampleRow,
  type GrammarUsageRow,
} from "@/lib/data/grammar-service";
import { createClient } from "@/lib/supabase/client";

interface GrammarDetailCachedData {
  detail: GrammarDetail | null;
  userId: string | null;
}

function grammarDetailCacheKey(id: string): string {
  return `grammar-detail-${id}`;
}

function examplesForUsage(examples: GrammarExampleRow[], usageId: string | null): GrammarExampleRow[] {
  return examples.filter((e) => e.usage_id === usageId).sort((a, b) => a.example_no - b.example_no);
}

function ExampleList({ examples, includeN1, showCoverageHint = true }: { examples: GrammarExampleRow[]; includeN1: boolean; showCoverageHint?: boolean }) {
  return (
    <div className="mt-2">
      {showCoverageHint && examples.length < 3 && (
        <p className="mb-2 rounded-lg border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-2 text-[11px] text-amber-900 dark:text-amber-200">
          Mới có {examples.length}/3 ngữ cảnh đã kiểm tra; chưa tự điền câu còn thiếu.
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {examples.map((ex, i) => {
          const furiganaTokens = ex.furigana_tokens ?? [];
          return (
            <li key={ex.id} className="rounded-lg border border-border bg-surface px-3 py-2">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                <span className="text-muted">Ví dụ {i + 1}</span>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">
                  {ex.example_type === "standard" ? "Chuẩn mẫu" : ex.example_type === "business" ? "Công việc" : "Đời thường"}
                </span>
                {ex.review_status === "needs_review" && <span className="rounded-full bg-amber-100 dark:bg-amber-500/15 px-2 py-0.5 text-amber-800 dark:text-amber-300">Cần kiểm tra</span>}
              </div>
              <JapaneseSentence
                text={ex.example_jp}
                furiganaTokens={furiganaTokens}
                includeN1={includeN1}
                priorityWordId={ex.linked_vocab_id ?? undefined}
                className="mt-0.5 text-sm text-foreground"
              />
              <p className="text-xs text-muted">{ex.example_vi}</p>
              {ex.linked_vocab_id && (
                <Link href={`/vocabulary/${ex.linked_vocab_id}`} className="text-xs font-semibold text-accent">
                  Xem từ vựng trong câu →
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function UsageBlock({ usage, examples, includeN1 }: { usage: GrammarUsageRow; examples: GrammarExampleRow[]; includeN1: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3">
      <h2 className="text-sm font-semibold text-foreground">{usage.meaning}</h2>
      {usage.connection && (
        <p className="mt-1 text-xs text-muted">
          <span className="font-medium text-foreground">Cách nối:</span> <span className="font-jp">{usage.connection}</span>
        </p>
      )}
      {usage.usage && (
        <p className="mt-0.5 text-xs text-muted">
          <span className="font-medium text-foreground">Cách dùng:</span> {usage.usage}
        </p>
      )}
      {usage.notes && <p className="mt-0.5 whitespace-pre-line text-xs text-muted">{usage.notes}</p>}
      <ExampleList examples={examplesForUsage(examples, usage.id)} includeN1={includeN1} />
    </div>
  );
}

export function GrammarDetailClient({ id }: { id: string }) {
  const cached = getCached<GrammarDetailCachedData>(grammarDetailCacheKey(id));
  const [detail, setDetail] = useState<GrammarDetail | null>(cached?.detail ?? null);
  const [userId, setUserId] = useState<string | null>(cached?.userId ?? null);
  const [loading, setLoading] = useState(!cached);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizSaveError, setQuizSaveError] = useState(false);
  const [n1ReviewSaveStatus, setN1ReviewSaveStatus] = useState<"idle" | "saving" | "saved" | "unconfirmed" | "signed_out">("idle");
  const [quizResult, setQuizResult] = useState<{ correct: number; total: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createClient();
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        const data = await getGrammarDetail(supabase, id);
        if (cancelled) return;
        setUserId(user?.id ?? null);
        setDetail(data);
        setLoadError(null);
        setCached<GrammarDetailCachedData>(grammarDetailCacheKey(id), { detail: data, userId: user?.id ?? null });
      } catch {
        if (cancelled) return;
        setLoadError("Không tải được chi tiết Ngữ pháp. Vui lòng thử lại.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [id, reloadKey]);

  function retryLoad() {
    setLoadError(null);
    setLoading(detail === null);
    setReloadKey((value) => value + 1);
  }

  async function handleQuizFinish(correct: number, total: number) {
    setQuizResult({ correct, total });
    setQuizSaveError(false);
    if (detail?.level === "N1") {
      if (!userId) { setN1ReviewSaveStatus("signed_out"); return; }
      setN1ReviewSaveStatus("saving");
      try {
        await gradeGrammarReview(createClient(), userId, id, correct > total / 2);
        setN1ReviewSaveStatus("saved");
      } catch {
        setN1ReviewSaveStatus("unconfirmed");
      }
      return;
    }
    if (userId) {
      const supabase = createClient();
      try {
        await gradeGrammarReview(supabase, userId, id, correct > total / 2);
      } catch {
        setQuizSaveError(true);
      }
    }
  }

  if (loading) return <SkeletonDetailCard />;
  if (loadError && !detail) {
    return (
      <div className="rounded-2xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
        <p>{loadError}</p>
        <button type="button" onClick={retryLoad} className="mt-2 font-semibold text-accent">
          Thử lại
        </button>
      </div>
    );
  }
  if (!detail) return <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">Không tìm thấy mẫu ngữ pháp.</p>;

  const translationLesson = detail.level === "N5" ? findN5TranslationLesson(detail.id, detail.grammar_pattern) : detail.level === "N4" ? findN4TranslationLesson(detail.id, detail.grammar_pattern) : detail.level === "N3" ? findN3TranslationLesson(detail.id, detail.grammar_pattern) : detail.level === "N2" ? findN2TranslationLesson(detail.id, detail.grammar_pattern) : detail.level === "N1" ? findN1TranslationLesson(detail.id) : undefined;
  const hasMultipleUsages = detail.usages.length > 0;
  const rootExamples = examplesForUsage(detail.examples, null);
  const hasNotesBlock = !!detail.common_mistake || !!detail.notes || !!detail.difference_note;

  return (
    <div className="flex flex-col gap-5">
      <CatalogBackLink href={`/grammar?level=${detail.level}`} label={`Danh sách Ngữ pháp ${detail.level}`} />

      {loadError && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
          <span>{loadError} Đang hiển thị dữ liệu đã lưu tạm.</span>
          <button type="button" onClick={retryLoad} className="shrink-0 font-semibold text-accent">
            Thử lại
          </button>
        </div>
      )}

      <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
        <h1 lang="ja" className="break-words font-jp text-2xl font-bold">{detail.grammar_pattern}</h1>
        <span className="text-sm text-muted">{detail.meaning_vi}</span>
        {detail.register && <span className="mt-1 text-xs text-accent">{detail.register}</span>}
        <MaziiLink kind="grammar" query={detail.grammar_pattern} className="mt-2 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-accent" />
      </div>

      {detail.memory_hint_vi && (
        <p className="rounded-xl border border-dashed border-border p-3 text-xs italic text-muted">
          💡 {detail.memory_hint_vi}
        </p>
      )}

      {!hasMultipleUsages && (detail.connection || detail.usage) && (
        <div className="rounded-xl border border-border bg-surface p-3">
          <h2 className="mb-2 text-sm font-semibold">Cách dùng và ví dụ</h2>
          {detail.connection && (
            <p className="text-xs text-muted">
              <span className="font-medium text-foreground">Cách nối:</span> <span className="font-jp">{detail.connection}</span>
            </p>
          )}
          {detail.usage && (
            <p className="mt-0.5 text-xs text-muted">
              <span className="font-medium text-foreground">Cách dùng:</span> {detail.usage}
            </p>
          )}
          <ExampleList examples={rootExamples} includeN1={detail.level === "N1"} />
        </div>
      )}

      {hasMultipleUsages && (
        <div className="flex flex-col gap-2">
          {detail.usages.map((u) => (
            <UsageBlock key={u.id} usage={u} examples={detail.examples} includeN1={detail.level === "N1"} />
          ))}
        </div>
      )}

      {hasMultipleUsages && rootExamples.some((ex) => ex.linked_vocab_id) && (
        <div className="rounded-xl border border-border bg-surface p-3">
          <h2 className="text-sm font-semibold text-foreground">Ví dụ liên kết từ vựng</h2>
          <ExampleList examples={rootExamples.filter((ex) => ex.linked_vocab_id)} includeN1={detail.level === "N1"} showCoverageHint={false} />
        </div>
      )}

      {hasNotesBlock && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
          {detail.notes && !hasMultipleUsages && <p className="whitespace-pre-line">{detail.notes}</p>}
          {detail.common_mistake && <p className={detail.notes && !hasMultipleUsages ? "mt-1" : ""}>⚠️ {detail.common_mistake}</p>}
          {detail.difference_note && (
            <p className="mt-1">
              🔎 <span className="font-semibold">Phân biệt:</span> {detail.difference_note}
            </p>
          )}
        </div>
      )}

      <PersonalExamples targetType="grammar" targetId={detail.id} focusText={detail.grammar_pattern} />

      <div>
        <h2 className="mb-2 text-sm font-semibold text-foreground">Bài tập</h2>
        {translationLesson ? (
          <N5TranslationPractice key={translationLesson.id} lesson={translationLesson} level={detail.level === "N1" ? "N1" : detail.level === "N2" ? "N2" : detail.level === "N3" ? "N3" : detail.level === "N4" ? "N4" : "N5"} meaning={detail.meaning_vi} />
        ) : null}
        {translationLesson && detail.level === "N1" && detail.questions.length > 0 && (
          <h3 className="mb-2 mt-4 text-xs font-semibold text-foreground">Trắc nghiệm củng cố</h3>
        )}
        {translationLesson && (detail.level !== "N1" || detail.questions.length === 0) ? null : detail.questions.length === 0 ? (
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
            <p className="text-sm font-semibold">
              Đúng {quizResult.correct}/{quizResult.total}
            </p>
            {detail.level === "N1" && n1ReviewSaveStatus !== "idle" && (
              <p role={n1ReviewSaveStatus === "unconfirmed" ? "alert" : "status"} className={n1ReviewSaveStatus === "unconfirmed" ? "text-sm text-rose-600" : "text-sm text-muted"}>
                {n1ReviewSaveStatus === "saving" ? "Đang cập nhật lịch ôn N1…" : n1ReviewSaveStatus === "saved" ? "Đã cập nhật lịch ôn N1." : n1ReviewSaveStatus === "signed_out" ? "Chưa đăng nhập; lịch ôn chưa được lưu." : "Chưa xác nhận cập nhật lịch ôn N1. Kiểm tra lịch ôn trước khi làm lại; không gửi lại để tránh ghi trùng."}
              </p>
            )}
            {detail.level !== "N1" && quizSaveError && <p role="alert" className="text-sm text-rose-600">
              Chưa lưu được lịch ôn. <button type="button" className="min-h-11 font-semibold text-accent underline"
                onClick={() => void handleQuizFinish(quizResult.correct, quizResult.total)}>Thử lại</button>
            </p>}
            <button
              type="button"
              disabled={detail.level === "N1" && n1ReviewSaveStatus === "saving"}
              onClick={() => {
                setQuizStarted(false);
                setQuizResult(null);
                setN1ReviewSaveStatus("idle");
              }}
              className="rounded-xl border border-accent px-4 py-2 text-sm font-semibold text-accent"
            >
              Làm lại
            </button>
          </div>
        ) : (
          <GrammarQuizRunner questions={detail.questions} onFinish={handleQuizFinish} />
        )}
      </div>
    </div>
  );
}
