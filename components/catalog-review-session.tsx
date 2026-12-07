"use client";

import { useEffect, useState, type ReactNode } from "react";

import { SkeletonDetailCard } from "@/components/skeleton";
import { createClient } from "@/lib/supabase/client";

type Client = ReturnType<typeof createClient>;
type Answer = { id: string; correct: boolean };
type Grade = { id: string; passed: boolean };

export function CatalogReviewSession<Question>({
  userId, ids, label, loadQuestions, grade, renderQuiz, onComplete, n1Ids = [],
}: {
  userId: string;
  ids: string[];
  n1Ids?: readonly string[];
  label: string;
  loadQuestions: (client: Client, ids: string[]) => Promise<Question[]>;
  grade: (client: Client, userId: string, id: string, correct: boolean) => Promise<void>;
  renderQuiz: (questions: Question[], finish: (correct: number, total: number, answers: Answer[]) => void) => ReactNode;
  onComplete: () => void;
}) {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [summary, setSummary] = useState<{ correct: number; total: number } | null>(null);
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<Grade[]>([]);
  const [n1Unconfirmed, setN1Unconfirmed] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    void loadQuestions(createClient(), ids).then(
      (rows) => { if (!cancelled) setQuestions(rows); },
      () => { if (!cancelled) setLoadError(true); },
    );
    return () => { cancelled = true; };
  }, [attempt, ids, loadQuestions]);

  async function save(grades: Grade[]) {
    setSaving(true);
    if (n1Ids.length > 0) {
      let failed: Grade[];
      try {
        const client = createClient();
        const results = await Promise.allSettled(grades.map(async ({ id, passed }) => grade(client, userId, id, passed)));
        failed = grades.filter((_, index) => results[index].status === "rejected");
      } catch {
        failed = grades;
      }
      const unconfirmed = failed.filter(({ id }) => n1Ids.includes(id));
      setN1Unconfirmed(prev => Array.from(new Set([...prev, ...unconfirmed.map(({ id }) => id)])));
      setPending(failed.filter(({ id }) => !n1Ids.includes(id)));
      setSaving(false);
      return;
    }
    const client = createClient();
    const results = await Promise.allSettled(grades.map(async ({ id, passed }) => grade(client, userId, id, passed)));
    setPending(grades.filter((_, index) => results[index].status === "rejected"));
    setSaving(false);
  }

  function finish(correct: number, total: number, answers: Answer[]) {
    setSummary({ correct, total });
    const scores = new Map<string, { correct: number; total: number }>();
    for (const answer of answers) {
      const score = scores.get(answer.id) ?? { correct: 0, total: 0 };
      score.correct += Number(answer.correct);
      score.total++;
      scores.set(answer.id, score);
    }
    void save(Array.from(scores, ([id, score]) => ({ id, passed: score.correct > score.total / 2 })));
  }

  const back = <button type="button" onClick={onComplete} className="min-h-11 px-3 text-sm font-semibold text-accent">← Quay lại</button>;

  if (summary) return (
    <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
      <h1 className="text-xl font-bold">Kết quả ôn {label}</h1>
      <p className="text-sm">Đúng {summary.correct}/{summary.total} câu.</p>
      {saving ? <p role="status" className="text-sm text-muted">Đang cập nhật lịch ôn…</p> : <>
        {pending.length > 0 && (
          <div className="space-y-2">
            <p role="alert" className="text-sm text-rose-600">Chưa cập nhật được lịch của {pending.length} mục.</p>
            <button type="button" onClick={() => void save(pending)} className="min-h-11 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground">Thử lưu lịch ôn lại</button>
          </div>
        )}
        {n1Unconfirmed.length > 0 && <p role="alert" className="text-sm text-rose-600">Chưa xác nhận cập nhật lịch ôn của {n1Unconfirmed.length} mục N1. Kiểm tra lịch ôn trước khi làm lại; không gửi lại để tránh ghi trùng.</p>}
        {pending.length === 0 && n1Unconfirmed.length === 0 && <p role="status" className="text-sm text-muted">Đã cập nhật lịch ôn.</p>}
        {back}
      </>}
    </div>
  );

  if (loadError) return (
    <div className="space-y-2 rounded-xl border border-border p-4">
      <p role="alert" className="text-sm text-rose-600">Chưa tải được câu hỏi {label}.</p>
      <button type="button" className="min-h-11 px-3 text-sm font-semibold text-accent"
        onClick={() => { setLoadError(false); setAttempt((n) => n + 1); }}>Thử lại</button>
      {back}
    </div>
  );

  if (!questions) return <SkeletonDetailCard />;
  if (!questions.length) return (
    <div className="space-y-2 rounded-xl border border-border p-4">
      <p className="text-sm text-muted">Các mục {label} đã chọn chưa có câu hỏi.</p>
      {back}
    </div>
  );

  return renderQuiz(questions, finish);
}
