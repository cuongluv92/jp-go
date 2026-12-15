"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { LevelChips } from "@/components/level-chips";
import { SectionTiles } from "@/components/section-tiles";
import { StatCard } from "@/components/stat-card";
import { getCached, getFreshCached, setCached } from "@/lib/data/client-cache";
import { getGrammarLevelCounts } from "@/lib/data/grammar-service";
import { getKanjiLevelCounts } from "@/lib/data/kanji-service";
import { getDueWords } from "@/lib/data/selectors";
import { getDueReviewCount } from "@/lib/data/review-service";
import { getStudyPlanDays, listActiveStudyPlans, type StudyDayRow, type StudyPlanRow } from "@/lib/data/study-plan-service";
import { getVocabularyCollection } from "@/lib/data/vocabulary-collections";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { createClient } from "@/lib/supabase/client";
import { computeStreak } from "@/lib/study-plan";
import type { JlptLevel } from "@/lib/types";

const HOME_CACHE_KEY = "home-page-data";
// Deployment marker: N2/N3 content separation is ready for production.

interface HomeCachedData {
  plan: StudyPlanRow | null;
  days: StudyDayRow[];
  kanjiCounts: Record<JlptLevel, number> | null;
  grammarCounts: Record<JlptLevel, number> | null;
  dueCount: number;
}

export default function HomePage() {
  const { words } = useVocabulary();
  const cached = getCached<HomeCachedData>(HOME_CACHE_KEY);
  const [plan, setPlan] = useState<StudyPlanRow | null>(cached?.plan ?? null);
  const [days, setDays] = useState<StudyDayRow[]>(cached?.days ?? []);
  const [kanjiCounts, setKanjiCounts] = useState<Record<JlptLevel, number> | null>(cached?.kanjiCounts ?? null);
  const [grammarCounts, setGrammarCounts] = useState<Record<JlptLevel, number> | null>(cached?.grammarCounts ?? null);
  const [dueCount, setDueCount] = useState(cached?.dueCount ?? 0);
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel>("N5");

  useEffect(() => {
    if (getFreshCached<HomeCachedData>(HOME_CACHE_KEY, 15_000)) return;
    let cancelled = false;

    async function load() {
      const supabase = createClient();
      const [[counts, grammarLevelCounts], { data: { user } }] = await Promise.all([
        Promise.all([getKanjiLevelCounts(supabase), getGrammarLevelCounts(supabase)]),
        supabase.auth.getUser(),
      ]);
      if (!cancelled) {
        setKanjiCounts(counts);
        setGrammarCounts(grammarLevelCounts);
      }

      if (!user || cancelled) {
        if (!cancelled) {
          setCached<HomeCachedData>(HOME_CACHE_KEY, { plan: null, days: [], kanjiCounts: counts, grammarCounts: grammarLevelCounts, dueCount: 0 });
        }
        return;
      }
      const [plans, nextDueCount] = await Promise.all([
        listActiveStudyPlans(supabase, user.id),
        getDueReviewCount(supabase, user.id).catch(() => 0),
      ]);
      if (cancelled) return;
      const allDays = (await Promise.all(plans.map((p) => getStudyPlanDays(supabase, p.id)))).flat();
      if (cancelled) return;
      const nextPlan = plans.find((entry) => allDays.some((day) => day.plan_id === entry.id && !day.completed_at)) ?? plans[0] ?? null;
      setPlan(nextPlan);
      setDays(allDays);
      setDueCount(nextDueCount);
      setCached<HomeCachedData>(HOME_CACHE_KEY, {
        plan: nextPlan,
        days: allDays,
        kanjiCounts: counts,
        grammarCounts: grammarLevelCounts,
        dueCount: nextDueCount,
      });
    }

    void load().catch((error) => console.error("Không tải được thống kê trang chủ:", error));
    return () => {
      cancelled = true;
    };
  }, []);

  const nextDay = plan ? days.find((day) => day.plan_id === plan.id && !day.completed_at) : null;
  const hasDue = dueCount > 0 || getDueWords(words).some((word) => !word.isHidden);
  const completedDays = days.filter((d) => d.completed_at !== null);
  const planProgressPercent = days.length > 0 ? Math.round((completedDays.length / days.length) * 100) : 0;
  const streak = computeStreak(completedDays.map((d) => d.completed_at as string));

  const { levelCounts, tangoN3Count } = useMemo(() => {
    const levelCounts: Record<JlptLevel, number> = { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 };
    let tangoN3Count = 0;
    for (const word of words) {
      if (word.isHidden) continue;
      const collection = getVocabularyCollection(word);
      if (collection === "current") levelCounts[word.jlpt]++;
      if (collection === "tango-n3") tangoN3Count++;
    }
    return { levelCounts, tangoN3Count };
  }, [words]);
  const kanjiCountForLevel = kanjiCounts?.[selectedLevel] ?? 0;
  const grammarCountForLevel = grammarCounts?.[selectedLevel] ?? 0;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 @min-[42rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className="rounded-2xl border border-border bg-gradient-to-br from-accent-soft to-surface p-4 @min-[42rem]:p-5">
        <h1 className="text-xl font-bold tracking-tight text-foreground">Buổi học hôm nay</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link prefetch={false} href={plan ? `/plan?plan=${encodeURIComponent(plan.id)}` : "/plan"} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-b-[3px] border-black/20 bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm active:translate-y-px">
            {nextDay ? `Học tiếp ${plan?.jlpt_level} · Ngày ${nextDay.day_number}` : "Mở lộ trình học"} <span aria-hidden>→</span>
          </Link>
          {hasDue && (
            <Link prefetch={false} href="/review" className="inline-flex min-h-11 items-center rounded-xl border border-accent/30 bg-surface px-3 text-sm font-semibold text-accent">
              Ôn đến hạn →
            </Link>
          )}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-foreground">Luyện nhanh</h2>
        <div className="grid grid-cols-2 gap-2">
          <HomeTile href="/practice" title="Luyện tập" />
          <HomeTile href="/flashcards" title="Flashcard" />
          <HomeTile href="/review" title="Ôn tập" detail={hasDue ? "Có mục đến hạn" : undefined} />
          <HomeTile href="/study-tools" title="Học nâng cao" />
          <HomeTile href="/tieng-viet.html" title="Tiếng Việt Nam" detail="Bé tập tô · In A4" />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-foreground">Kho học JLPT</h2>
        <LevelChips level={selectedLevel} onChange={setSelectedLevel} />
        <SectionTiles
          level={selectedLevel}
          vocabCount={levelCounts[selectedLevel]}
          kanjiCount={kanjiCountForLevel}
          grammarCount={grammarCountForLevel}
        />
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-foreground">Bộ từ vựng</h2>
        <div className="grid grid-cols-3 gap-2">
          <HomeTile href="/vocabulary?collection=tango-n3" title="Tango N3" detail={`${tangoN3Count} từ`} />
          <HomeTile href="/vocabulary?level=N2" title="Từ vựng N2" detail={`${levelCounts.N2} từ`} />
          <div className="flex min-h-12 min-w-0 flex-col justify-center gap-0.5 rounded-xl border border-dashed border-border bg-surface-muted px-3 py-2">
            <span className="break-words text-sm font-semibold">Tango N1</span>
            <span className="text-xs text-muted">Chưa có nội dung</span>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-foreground">Ôn nền tảng</h2>
        <div className="grid grid-cols-2 gap-2">
          <HomeTile href="/foundations" title="Ôn nền tảng" detail="Phát âm, ngữ pháp, giao tiếp" />
          <HomeTile href="/foundations?section=radicals" title="214 bộ thủ" detail="Luyện viết · in A4" />
          <HomeTile href="/foundations?section=pair-workshop" title="100 cặp động từ" detail="Tự động từ · tha động từ" />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-2 self-end" aria-label="Tiến độ học tập">
        <StatCard label="Tiến độ lộ trình" value={`${planProgressPercent}%`} hint={plan ? `${completedDays.length}/${days.length} ngày` : undefined} />
        <StatCard label="Chuỗi ngày học" value={`🔥 ${streak}`} hint="ngày liên tục" />
      </section>

      <section className="flex flex-col gap-3 @min-[42rem]:col-span-2">
        <h2 className="text-sm font-semibold text-foreground">Ôn thi chứng chỉ</h2>
        <div className="grid gap-2 @min-[34rem]:grid-cols-2">
          <HomeTile href="/exam" title="2級電気工事施工管理" detail="Sách và đề thi quản lý thi công điện" japanese />
          <HomeTile href="/denken" title="電験三種" detail="Mục lục học và công thức" japanese />
        </div>
      </section>
    </div>
  );
}

function HomeTile({ href, title, detail, japanese }: {
  href: string;
  title: string;
  detail?: string;
  japanese?: boolean;
}) {
  return (
    <Link prefetch={false} href={href} className="flex min-h-12 min-w-0 flex-col justify-center gap-0.5 rounded-xl border border-b-[3px] border-border bg-surface px-3 py-2 shadow-sm hover:border-accent/50 hover:bg-accent-soft active:translate-y-px">
      <span lang={japanese ? "ja" : undefined} className={`break-words text-sm font-semibold ${japanese ? "font-jp" : ""}`}>{title}</span>
      {detail && <span className="text-xs text-muted">{detail}</span>}
    </Link>
  );
}
