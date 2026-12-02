"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getCached, setCached } from "@/lib/data/client-cache";
import { getGrammarByIds, type GrammarRow } from "@/lib/data/grammar-service";
import { getKanjiByIds, type KanjiRow } from "@/lib/data/kanji-service";
import {
  archiveStudyPlan,
  completeStudyDay,
  countCompletedStudyDays,
  getStudyPlanDays,
  listActiveStudyPlans,
  renameStudyPlan,
  type StudyDayRow,
  type StudyPlanRow,
} from "@/lib/data/study-plan-service";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { createClient } from "@/lib/supabase/client";
import { computePlanPace } from "@/lib/study-plan";

const CACHE_KEY = "study-plan-panel-data";

interface CachedData {
  userId: string | null;
  plans: StudyPlanRow[];
  selectedPlanId: string | null;
  days: StudyDayRow[];
  todayKanji: KanjiRow[];
  todayGrammar: GrammarRow[];
  completedCounts: Record<string, number>;
}

type SubTab = "overview" | "vocab" | "kanji" | "grammar";

function planDisplayName(plan: StudyPlanRow): string {
  return plan.name && plan.name.trim().length > 0 ? plan.name : `Lộ trình ${plan.jlpt_level}`;
}

const SCOPE_LABELS: Record<string, string> = { vocab: "Từ vựng", kanji: "Kanji", grammar: "Ngữ pháp" };

async function loadTodayKanji(supabase: ReturnType<typeof createClient>, kanjiIds: string[]): Promise<KanjiRow[]> {
  if (kanjiIds.length === 0) return [];
  return getKanjiByIds(supabase, kanjiIds);
}

async function loadTodayGrammar(supabase: ReturnType<typeof createClient>, grammarIds: string[]): Promise<GrammarRow[]> {
  if (grammarIds.length === 0) return [];
  return getGrammarByIds(supabase, grammarIds);
}

function SubTabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-w-0 rounded-xl border px-1 py-2 text-xs font-semibold transition ${
        active ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-muted"
      }`}
    >
      {children}
    </button>
  );
}

function ContentProgressCard({ label, learned, total }: { label: string; learned: number; total: number }) {
  const percent = total > 0 ? Math.round((learned / total) * 100) : 0;
  return (
    <div className="rounded-2xl border border-border bg-surface px-4 py-3.5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-foreground">{label}</p>
        <p className="text-xs font-medium text-muted">
          {learned}/{total} · {percent}%
        </p>
      </div>
      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
        <div className="h-full rounded-full bg-gradient-accent transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

/** Chip chọn lộ trình khi có nhiều lộ trình đang chạy song song (VD Kanji N5 + Từ vựng N3). */
function PlanSwitcherChip({
  plan,
  active,
  progressPercent,
  onClick,
}: {
  plan: StudyPlanRow;
  active: boolean;
  progressPercent: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex shrink-0 flex-col gap-1 rounded-2xl border px-3.5 py-2.5 text-left transition ${
        active ? "border-accent bg-accent-soft shadow-sm" : "border-border bg-surface"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${active ? "bg-accent text-accent-foreground" : "bg-slate-100 dark:bg-white/10 text-muted"}`}>
          {plan.jlpt_level}
        </span>
        <span className={`min-w-0 truncate text-xs font-semibold ${active ? "text-accent" : "text-foreground"}`}>
          {planDisplayName(plan)}
        </span>
      </div>
      <span className="text-[10px] text-muted">{progressPercent}% hoàn thành</span>
    </button>
  );
}

/**
 * Nội dung tab "Học tiếp" ở trang /plan. Người dùng có thể chạy NHIỀU lộ
 * trình song song (VD Kanji N5 + Từ vựng N3 cùng lúc, hoặc 2 lộ trình
 * giống hệt nhau) — chip chuyển đổi lộ trình chỉ hiện khi có từ 2 lộ trình
 * trở lên. Mỗi lộ trình có 2-3 tab con (Tổng quan/Từ vựng/Kanji, chỉ hiện
 * tab nào lộ trình thực sự có) để tách riêng từng loại nội dung. Tổng quan
 * có cảnh báo tiến độ: so ngày thực tế đã trôi qua kể từ lúc bắt đầu với
 * số ngày đã hoàn thành để biết đang chậm/đúng/vượt tiến độ, và cho phép
 * đổi tên hoặc dừng lộ trình ngay tại chỗ.
 */
export function StudyPlanPanel({ initialPlanId, onCreate }: { initialPlanId: string | null; onCreate: () => void }) {
  const { words } = useVocabulary();
  const [now] = useState(() => Date.now());
  const cached = getCached<CachedData>(CACHE_KEY);
  const [userId, setUserId] = useState<string | null>(cached?.userId ?? null);
  const [plans, setPlans] = useState<StudyPlanRow[]>(cached?.plans ?? []);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(cached?.selectedPlanId ?? null);
  const [days, setDays] = useState<StudyDayRow[]>(cached?.days ?? []);
  const [todayKanji, setTodayKanji] = useState<KanjiRow[]>(cached?.todayKanji ?? []);
  const [todayGrammar, setTodayGrammar] = useState<GrammarRow[]>(cached?.todayGrammar ?? []);
  const [completedCounts, setCompletedCounts] = useState<Record<string, number>>(cached?.completedCounts ?? {});
  const [loading, setLoading] = useState(!cached || Boolean(initialPlanId && cached.selectedPlanId !== initialPlanId));
  const [switching, setSwitching] = useState(false);
  const [completingDayId, setCompletingDayId] = useState<string | null>(null);
  const [subTab, setSubTab] = useState<SubTab>("overview");
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [archiving, setArchiving] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [loadFailed, setLoadFailed] = useState(false);
  const [showAllDays, setShowAllDays] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const supabase = createClient();
      const {
        data: { user }, error: authError,
      } = await supabase.auth.getUser();
      if (authError && authError.name !== "AuthSessionMissingError") throw authError;
      if (!user || cancelled) {
        if (!cancelled) {
          setPlans([]);
          setSelectedPlanId(null);
          setUserId(null);
          setLoading(false);
          setCached<CachedData>(CACHE_KEY, {
            userId: null,
            plans: [],
            selectedPlanId: null,
            days: [],
            todayKanji: [],
            todayGrammar: [],
            completedCounts: {},
          });
        }
        return;
      }
      setUserId(user.id);
      const nextPlans = await listActiveStudyPlans(supabase, user.id, true);
      if (cancelled) return;
      const stillValid = nextPlans.find((p) => p.id === (initialPlanId ?? selectedPlanId));
      const targetPlan = stillValid ?? nextPlans[0] ?? null;
      const otherPlans = nextPlans.filter((p) => p.id !== targetPlan?.id);
      const [nextDays, otherCounts] = await Promise.all([
        targetPlan ? getStudyPlanDays(supabase, targetPlan.id, true) : Promise.resolve([] as StudyDayRow[]),
        Promise.all(otherPlans.map((p) => countCompletedStudyDays(supabase, p.id))),
      ]);
      if (cancelled) return;
      const todayDay = nextDays.find((d) => d.completed_at === null) ?? null;
      const [nextTodayKanji, nextTodayGrammar] = await Promise.all([
        loadTodayKanji(supabase, todayDay?.kanji_ids ?? []),
        loadTodayGrammar(supabase, todayDay?.grammar_ids ?? []),
      ]);
      if (cancelled) return;
      const nextCounts: Record<string, number> = {};
      otherPlans.forEach((p, i) => {
        nextCounts[p.id] = otherCounts[i];
      });
      if (targetPlan) nextCounts[targetPlan.id] = nextDays.filter((d) => d.completed_at !== null).length;
      setPlans(nextPlans);
      setSelectedPlanId(targetPlan?.id ?? null);
      setDays(nextDays);
      setTodayKanji(nextTodayKanji);
      setTodayGrammar(nextTodayGrammar);
      setCompletedCounts(nextCounts);
      setLoading(false);
      setCached<CachedData>(CACHE_KEY, {
        userId: user.id,
        plans: nextPlans,
        selectedPlanId: targetPlan?.id ?? null,
        days: nextDays,
        todayKanji: nextTodayKanji,
        todayGrammar: nextTodayGrammar,
        completedCounts: nextCounts,
      });
    }

    void load().catch(() => {
      if (!cancelled) { setLoadFailed(true); setLoading(false); }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, initialPlanId]);

  const plan = plans.find((p) => p.id === selectedPlanId) ?? null;

  async function switchPlan(planId: string) {
    if (planId === selectedPlanId || !userId || switching || completingDayId) return;
    setError("");
    setShowAllDays(false);
    setSwitching(true);
    setSubTab("overview");
    try {
      const supabase = createClient();
      const nextDays = await getStudyPlanDays(supabase, planId, true);
      const todayDay = nextDays.find((d) => d.completed_at === null) ?? null;
      const [nextTodayKanji, nextTodayGrammar] = await Promise.all([
        loadTodayKanji(supabase, todayDay?.kanji_ids ?? []),
        loadTodayGrammar(supabase, todayDay?.grammar_ids ?? []),
      ]);
      const nextCounts = { ...completedCounts, [planId]: nextDays.filter((d) => d.completed_at !== null).length };
      setSelectedPlanId(planId);
      setDays(nextDays);
      setTodayKanji(nextTodayKanji);
      setTodayGrammar(nextTodayGrammar);
      setCompletedCounts(nextCounts);
      setCached<CachedData>(CACHE_KEY, {
        userId,
        plans,
        selectedPlanId: planId,
        days: nextDays,
        todayKanji: nextTodayKanji,
        todayGrammar: nextTodayGrammar,
        completedCounts: nextCounts,
      });
    } catch {
      setError("Chưa tải được lộ trình đã chọn. Hãy chọn lại để thử.");
    } finally {
      setSwitching(false);
    }
  }

  const todayDay = days.find((d) => d.completed_at === null) ?? null;
  const completedDays = days.filter((d) => d.completed_at !== null);
  const todayWords = todayDay ? todayDay.word_ids.map((id) => words.find((w) => w.id === id)).filter(Boolean) : [];

  const totalWordsInPlan = days.reduce((sum, d) => sum + d.word_ids.length, 0);
  const learnedWordsInPlan = completedDays.reduce((sum, d) => sum + d.word_ids.length, 0);
  const totalKanjiInPlan = days.reduce((sum, d) => sum + d.kanji_ids.length, 0);
  const learnedKanjiInPlan = completedDays.reduce((sum, d) => sum + d.kanji_ids.length, 0);
  const totalGrammarInPlan = days.reduce((sum, d) => sum + d.grammar_ids.length, 0);
  const learnedGrammarInPlan = completedDays.reduce((sum, d) => sum + d.grammar_ids.length, 0);

  const hasVocabTab = !!plan?.scope.includes("vocab") && totalWordsInPlan > 0;
  const hasKanjiTab = !!plan?.scope.includes("kanji") && totalKanjiInPlan > 0;
  const hasGrammarTab = !!plan?.scope.includes("grammar") && totalGrammarInPlan > 0;

  const planProgressPercent = plan && plan.total_days > 0 ? Math.round((completedDays.length / plan.total_days) * 100) : 0;

  const paceDiff = plan ? computePlanPace(plan.started_at, plan.total_days, completedDays.length, now).paceDiff : 0;

  function progressPercentFor(p: StudyPlanRow): number {
    if (p.total_days <= 0) return 0;
    const completed = p.id === plan?.id ? completedDays.length : (completedCounts[p.id] ?? 0);
    return Math.round((completed / p.total_days) * 100);
  }

  /**
   * Đánh dấu hoàn thành 1 ngày BẤT KỲ (không bắt buộc phải là ngày sớm nhất
   * chưa xong) — cho phép người học nhanh bấm xong nhiều ngày liên tiếp
   * trong 1 lần ngồi học, thay vì bị khoá cứng chỉ 1 ngày mỗi lần.
   */
  async function handleCompleteDay(day: StudyDayRow) {
    if (!userId || !plan || completingDayId || switching) return;
    setCompletingDayId(day.id);
    setError("");
    try {
      const supabase = createClient();
      await completeStudyDay(supabase, userId, day);
      const nextDays = await getStudyPlanDays(supabase, plan.id, true);
      const nextTodayDay = nextDays.find((d) => d.completed_at === null) ?? null;
      const [nextTodayKanji, nextTodayGrammar] = await Promise.all([
        loadTodayKanji(supabase, nextTodayDay?.kanji_ids ?? []),
        loadTodayGrammar(supabase, nextTodayDay?.grammar_ids ?? []),
      ]);
      const nextCounts = { ...completedCounts, [plan.id]: nextDays.filter((d) => d.completed_at !== null).length };
      setDays(nextDays);
      setTodayKanji(nextTodayKanji);
      setTodayGrammar(nextTodayGrammar);
      setCompletedCounts(nextCounts);
      setCached<CachedData>(CACHE_KEY, {
        userId,
        plans,
        selectedPlanId: plan.id,
        days: nextDays,
        todayKanji: nextTodayKanji,
        todayGrammar: nextTodayGrammar,
        completedCounts: nextCounts,
      });
    } catch {
      setError("Chưa xác nhận được tiến độ. Bấm Đã học xong để thử lại.");
    } finally {
      setCompletingDayId(null);
    }
  }

  function startRename() {
    if (!plan) return;
    setRenameValue(plan.name ?? "");
    setRenaming(true);
  }

  async function handleSaveRename() {
    if (!plan) return;
    setError("");
    try {
      const supabase = createClient();
      await renameStudyPlan(supabase, plan.id, renameValue);
      const nextName = renameValue.trim().length > 0 ? renameValue.trim() : null;
      const nextPlans = plans.map((p) => (p.id === plan.id ? { ...p, name: nextName } : p));
      setPlans(nextPlans);
      setRenaming(false);
      setCached<CachedData>(CACHE_KEY, { userId, plans: nextPlans, selectedPlanId, days, todayKanji, todayGrammar, completedCounts });
    } catch {
      setError("Chưa đổi được tên lộ trình. Hãy thử lại.");
    }
  }

  async function handleArchive() {
    if (!plan || !userId) return;
    const ok = window.confirm(`Dừng lộ trình "${planDisplayName(plan)}"? Bạn có thể tạo lộ trình mới bất cứ lúc nào.`);
    if (!ok) return;
    setArchiving(true);
    setError("");
    try {
      const supabase = createClient();
      await archiveStudyPlan(supabase, plan.id);
      const remainingPlans = plans.filter((p) => p.id !== plan.id);
      const nextPlan = remainingPlans[0] ?? null;
      const nextDays = nextPlan ? await getStudyPlanDays(supabase, nextPlan.id, true) : [];
      const nextTodayDay = nextDays.find((d) => d.completed_at === null) ?? null;
      const [nextTodayKanji, nextTodayGrammar] = await Promise.all([
        loadTodayKanji(supabase, nextTodayDay?.kanji_ids ?? []),
        loadTodayGrammar(supabase, nextTodayDay?.grammar_ids ?? []),
      ]);
      const nextCounts = { ...completedCounts };
      delete nextCounts[plan.id];
      if (nextPlan) nextCounts[nextPlan.id] = nextDays.filter((d) => d.completed_at !== null).length;
      setPlans(remainingPlans);
      setSelectedPlanId(nextPlan?.id ?? null);
      setDays(nextDays);
      setTodayKanji(nextTodayKanji);
      setTodayGrammar(nextTodayGrammar);
      setCompletedCounts(nextCounts);
      setCached<CachedData>(CACHE_KEY, {
        userId,
        plans: remainingPlans,
        selectedPlanId: nextPlan?.id ?? null,
        days: nextDays,
        todayKanji: nextTodayKanji,
        todayGrammar: nextTodayGrammar,
        completedCounts: nextCounts,
      });
    } catch {
      setError("Chưa cập nhật được lộ trình. Hãy tải lại trang để kiểm tra.");
    } finally {
      setArchiving(false);
    }
  }

  if (loading) return <p role="status" className="text-sm text-muted">Đang tải lộ trình…</p>;

  if (loadFailed) return (
    <p role="alert" className="rounded-xl border border-border bg-surface p-4 text-sm">
      Chưa tải được lộ trình. <button type="button" className="min-h-11 font-semibold text-accent underline"
        onClick={() => { setLoadFailed(false); setLoading(true); setAttempt((n) => n + 1); }}>Thử lại</button>
    </p>
  );

  if (!plan) return (
    <section className="rounded-xl border border-dashed border-border p-4 text-sm">
      <p className="text-muted">{userId ? "Bạn chưa có lộ trình học." : "Đăng nhập để lưu lộ trình và học tiếp trên các thiết bị."}</p>
      {userId
        ? <button type="button" className="mt-2 min-h-11 font-semibold text-accent" onClick={onCreate}>Tạo lộ trình →</button>
        : <Link href="/login" className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent">Đăng nhập →</Link>}
    </section>
  );

  return (
    <div className="flex flex-col gap-3">
      {error && <p role="alert" className="rounded-xl border border-border p-3 text-sm text-rose-600">{error}</p>}
      {plans.length > 1 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {plans.map((p) => (
            <PlanSwitcherChip
              key={p.id}
              plan={p}
              active={p.id === selectedPlanId}
              progressPercent={progressPercentFor(p)}
              onClick={() => void switchPlan(p.id)}
            />
          ))}
        </div>
      )}

      <div className="rounded-2xl bg-linear-to-br from-indigo-700 to-indigo-900 p-4 text-white">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            {renaming ? (
              <div className="flex items-center gap-1.5">
                <input
                  autoFocus
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  placeholder={`Lộ trình ${plan.jlpt_level}`}
                  maxLength={80}
                  className="min-w-0 flex-1 rounded-lg border border-white/30 bg-white/10 px-2 py-1 text-sm font-bold text-white placeholder:text-white/50 outline-none focus:border-white/60"
                />
                <button
                  type="button"
                  onClick={() => void handleSaveRename()}
                  className="shrink-0 rounded-lg bg-white/20 px-2 py-1 text-xs font-semibold"
                >
                  Lưu
                </button>
                <button type="button" onClick={() => setRenaming(false)} className="shrink-0 text-xs text-white/70">
                  Huỷ
                </button>
              </div>
            ) : (
              <h2 className="min-w-0"><button type="button" onClick={startRename} className="group flex max-w-full items-center gap-2 text-left text-white">
                <span className="break-words font-bold">{planDisplayName(plan)}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </button></h2>
            )}
            <p className="mt-1 text-xs text-white/80">
              {plan.jlpt_level} · {plan.scope.map((s) => SCOPE_LABELS[s] ?? s).join(", ")} · {plan.duration_months} tháng
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleArchive()}
            disabled={archiving}
            className="shrink-0 rounded-lg bg-white/10 px-2 py-1 text-[11px] font-medium text-white/80 transition hover:bg-white/20 disabled:opacity-50"
          >
            Dừng
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>
              {completedDays.length}/{plan.total_days} ngày đã xong
            </span>
            <span>{planProgressPercent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${planProgressPercent}%` }} />
          </div>
        </div>

        <p
          className={`mt-2.5 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${
            paceDiff < 0 ? "bg-amber-400/20 text-amber-100" : paceDiff > 0 ? "bg-emerald-400/20 text-emerald-100" : "bg-white/10 text-white/90"
          }`}
        >
          {paceDiff < 0
            ? `⚠️ Đang chậm tiến độ ${-paceDiff} ngày so với kế hoạch.`
            : paceDiff > 0
              ? `🚀 Đang vượt tiến độ ${paceDiff} ngày, tuyệt vời!`
              : "✅ Đúng tiến độ."}
        </p>
      </div>

      {switching ? (
        <p className="text-sm text-muted">Đang tải lộ trình...</p>
      ) : (
        <>
          <div className="grid auto-cols-fr grid-flow-col gap-1.5">
            <SubTabButton active={subTab === "overview"} onClick={() => setSubTab("overview")}>
              Tổng quan
            </SubTabButton>
            {hasVocabTab && (
              <SubTabButton active={subTab === "vocab"} onClick={() => setSubTab("vocab")}>
                Từ vựng
              </SubTabButton>
            )}
            {hasKanjiTab && (
              <SubTabButton active={subTab === "kanji"} onClick={() => setSubTab("kanji")}>
                Kanji
              </SubTabButton>
            )}
            {hasGrammarTab && (
              <SubTabButton active={subTab === "grammar"} onClick={() => setSubTab("grammar")}>
                Ngữ pháp
              </SubTabButton>
            )}
          </div>

          {subTab === "overview" && (
            <div className="flex flex-col gap-3">
              {!days.length ? (
                <p role="status" className="rounded-xl border border-border p-4 text-sm text-muted">Lộ trình này chưa có ngày học.</p>
              ) : !todayDay ? (
                <p className="rounded-2xl border border-dashed border-border bg-surface px-4 py-6 text-center text-sm text-muted">
                  🎉 Bạn đã hoàn thành toàn bộ lộ trình {plan.jlpt_level}! Sang tab &quot;Chọn lộ trình mới&quot; để tiếp tục
                  với lộ trình khác.
                </p>
              ) : (
                <div className="rounded-2xl border border-border bg-surface px-4 py-3.5 shadow-sm">
                  <p className="text-xs font-semibold text-foreground">
                    Hôm nay (ngày {todayDay.day_number}): {todayDay.word_ids.length} từ vựng · {todayDay.kanji_ids.length}{" "}
                    kanji · {todayDay.grammar_ids.length} điểm ngữ pháp
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {([
                      ["vocab", "Từ vựng", todayDay.word_ids.length],
                      ["kanji", "Kanji", todayDay.kanji_ids.length],
                      ["grammar", "Ngữ pháp", todayDay.grammar_ids.length],
                    ] as const).filter(([, , count]) => count > 0).map(([section, label]) => (
                      <button type="button" key={section} onClick={() => setSubTab(section)}
                        className="min-h-11 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground">
                        Học {label} →
                      </button>
                    ))}
                  <button
                    type="button"
                    onClick={() => void handleCompleteDay(todayDay)}
                    disabled={completingDayId !== null}
                    className="min-h-11 rounded-xl border border-border px-3 text-sm font-semibold text-muted disabled:opacity-60"
                  >
                    {completingDayId === todayDay.id ? "Đang lưu..." : "Đã học xong"}
                  </button>
                  </div>
                </div>
              )}

              <button
                type="button"
                aria-expanded={showAllDays}
                onClick={() => setShowAllDays((v) => !v)}
                className="flex w-full items-center justify-between gap-3 text-left rounded-xl border border-dashed border-border bg-surface px-4 py-2.5 text-xs font-semibold text-muted transition active:scale-[0.99]"
              >
                <span>{showAllDays ? "Thu gọn" : "Xem tất cả"} {days.length} ngày</span>
                <span aria-hidden className="shrink-0">{showAllDays ? "▲" : "▼"}</span>
              </button>

              {showAllDays && (
                <ul className="flex flex-col gap-2">
                  {days.map((d) => {
                    const isDone = d.completed_at !== null;
                    return (
                      <li
                        key={d.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">Ngày {d.day_number}</p>
                          <p className="truncate text-xs text-muted">
                            {d.word_ids.length} từ vựng · {d.kanji_ids.length} kanji · {d.grammar_ids.length} điểm ngữ pháp
                          </p>
                        </div>
                        {isDone ? (
                          <span className="shrink-0 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            ✓ Đã xong
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleCompleteDay(d)}
                            disabled={completingDayId !== null}
                            className="shrink-0 rounded-lg bg-accent px-2.5 py-1.5 text-xs font-semibold text-accent-foreground transition disabled:opacity-60"
                          >
                            {completingDayId === d.id ? "Đang lưu..." : "Đã học xong"}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {subTab === "vocab" && (
            <div className="flex flex-col gap-3">
              <ContentProgressCard label="Từ vựng trong lộ trình" learned={learnedWordsInPlan} total={totalWordsInPlan} />
              {todayWords.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-foreground">Từ vựng hôm nay ({todayWords.length})</p>
                  <ul className="flex flex-col gap-2">
                    {todayWords.map((word) => (
                      <li key={word!.id}>
                        <Link
                          href={`/vocabulary/${word!.id}`}
                          className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 shadow-sm transition active:scale-[0.99]"
                        >
                          <div>
                            <p className="font-jp text-base font-semibold">{word!.word}</p>
                            <p className="text-xs text-muted">
                              {word!.reading} · {word!.meaningVi}
                            </p>
                          </div>
                          <span className="text-xs text-muted">{word!.jlpt}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {subTab === "kanji" && (
            <div className="flex flex-col gap-3">
              <ContentProgressCard label="Kanji trong lộ trình" learned={learnedKanjiInPlan} total={totalKanjiInPlan} />
              {todayKanji.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-foreground">Kanji hôm nay ({todayKanji.length})</p>
                  <ul className="flex flex-col gap-2">
                    {todayKanji.map((k) => (
                      <li key={k.id}>
                        <Link
                          href={`/kanji/${k.id}`}
                          className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 shadow-sm transition active:scale-[0.99]"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-jp text-xl font-semibold">{k.kanji_character}</span>
                            <div>
                              <p className="text-sm font-semibold">{k.han_viet}</p>
                              <p className="text-xs text-muted">{k.meaning_vi_summary}</p>
                            </div>
                          </div>
                          <span className="text-xs text-muted">{k.level}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {subTab === "grammar" && (
            <div className="flex flex-col gap-3">
              <ContentProgressCard label="Ngữ pháp trong lộ trình" learned={learnedGrammarInPlan} total={totalGrammarInPlan} />
              {todayGrammar.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-foreground">Ngữ pháp hôm nay ({todayGrammar.length})</p>
                  <ul className="flex flex-col gap-2">
                    {todayGrammar.map((g) => (
                      <li key={g.id}>
                        <Link
                          href={`/grammar/${g.id}`}
                          className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 shadow-sm transition active:scale-[0.99]"
                        >
                          <div className="min-w-0">
                            <p className="font-jp truncate text-sm font-semibold">{g.grammar_pattern}</p>
                            <p className="truncate text-xs text-muted">{g.meaning_vi}</p>
                          </div>
                          <span className="shrink-0 text-xs text-muted">{g.level}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
