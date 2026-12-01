"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { LevelChips } from "@/components/level-chips";
import { SectionTiles } from "@/components/section-tiles";
import { StatCard } from "@/components/stat-card";
import { getCached, setCached } from "@/lib/data/client-cache";
import { getGrammarLevelCounts } from "@/lib/data/grammar-service";
import { getKanjiLevelCounts } from "@/lib/data/kanji-service";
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
    let cancelled = false;

    async function load() {
      const supabase = createClient();
      const [counts, grammarLevelCounts] = await Promise.all([getKanjiLevelCounts(supabase), getGrammarLevelCounts(supabase)]);
      if (!cancelled) {
        setKanjiCounts(counts);
        setGrammarCounts(grammarLevelCounts);
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user || cancelled) {
        if (!cancelled) {
          setCached<HomeCachedData>(HOME_CACHE_KEY, { plan: null, days: [], kanjiCounts: counts, grammarCounts: grammarLevelCounts, dueCount: 0 });
        }
        return;
      }
      const [plans, nextDueCount] = await Promise.all([
        listActiveStudyPlans(supabase, user.id),
        getDueReviewCount(supabase, user.id),
      ]);
      if (cancelled) return;
      const nextPlan = plans[0] ?? null;
      const allDays = (await Promise.all(plans.map((p) => getStudyPlanDays(supabase, p.id)))).flat();
      if (cancelled) return;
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
    <div className="flex flex-col gap-6">
      <section className="rounded-3xl border border-border bg-gradient-to-br from-accent-soft to-surface p-5 sm:p-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Buổi học hôm nay</h1>
        <Link href="/plan" className="mt-4 inline-flex min-h-12 items-center gap-3 rounded-xl border-b-[3px] border-black/20 bg-accent px-5 font-semibold text-accent-foreground shadow-sm active:translate-y-px">
          <span>{plan ? "Tiếp tục lộ trình" : "Mở lộ trình học"}</span><span aria-hidden>→</span>
        </Link>
        {dueCount > 0 && (
          <Link href="/review" className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-accent-soft px-3.5 py-2.5 text-sm font-semibold text-accent transition active:scale-[0.98]">
            <span>🔔 {dueCount} mục đang đến hạn ôn tập</span>
            <span className="text-xs">Ôn ngay →</span>
          </Link>
        )}
      </section>

      <section className="grid grid-cols-3 gap-2">
        <Link href="/vocabulary?collection=tango-n3" className="rounded-xl border border-border bg-surface px-2 py-2 text-center">
          <span className="font-jp block text-xs font-bold">単語 N3</span>
          <span className="mt-0.5 block text-[10px] text-muted">{tangoN3Count}</span>
        </Link>
        <Link href="/vocabulary?level=N2" className="rounded-xl border border-border bg-surface px-2 py-2 text-center">
          <span className="font-jp block text-xs font-bold">単語 N2</span>
          <span className="mt-0.5 block text-[10px] text-muted">{levelCounts.N2}</span>
        </Link>
        <Link href="/grammar/translation/n1" className="rounded-xl border border-border bg-surface px-2 py-2 text-center">
          <span className="font-jp block text-xs font-bold">JLPT N1</span>
          <span className="mt-0.5 block text-[10px] text-muted">Sổ luyện dịch</span>
        </Link>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">Khám phá nội dung</h2>
          <span className="text-xs text-muted">Chọn cấp độ</span>
        </div>
        <LevelChips level={selectedLevel} onChange={setSelectedLevel} />
        <SectionTiles
          level={selectedLevel}
          vocabCount={levelCounts[selectedLevel]}
          kanjiCount={kanjiCountForLevel}
          grammarCount={grammarCountForLevel}
        />
      </section>

      <div className="grid grid-cols-2 gap-2"><Link href="/foundations?section=radicals" className="rounded-2xl border border-accent bg-accent-soft p-3"><span className="block font-jp text-lg">部首</span><strong>214 bộ thủ</strong><span className="block text-xs">Luyện viết · A4 →</span></Link><Link href="/foundations?section=pair-workshop" className="rounded-2xl border border-accent bg-accent-soft p-3"><span className="block font-jp text-lg">自動詞・他動詞</span><strong>100 cặp động từ</strong><span className="block text-xs">Đối chiếu · luyện tập →</span></Link></div>
      <Link href="/foundations" className="rounded-2xl border border-accent bg-accent-soft p-4">
        <p className="font-jp text-xs text-accent">日本語の基礎</p><p className="font-bold">Ôn lại nền tảng tiếng Nhật →</p><p className="mt-1 text-xs">Phát âm, biến âm, Kanji, ngữ pháp và giao tiếp · chọn chủ đề cần củng cố.</p>
      </Link>
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-foreground">Ôn thi chứng chỉ</h2>
        <Link
          href="/exam"
          className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-4 shadow-sm transition active:scale-[0.98]"
        >
          <div className="min-w-0">
            <p className="font-jp truncate text-base font-bold">2級電気工事施工管理</p>
            <p className="mt-0.5 text-xs text-muted">Sách + đề thi ôn chứng chỉ quản lý thi công điện</p>
          </div>
          <span className="shrink-0 text-accent">→</span>
        </Link>
        <Link href="/denken" className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-4 shadow-sm">
          <div>
            <p className="font-jp text-base font-bold">電験三種</p>
            <p className="mt-0.5 text-xs text-muted">Mục lục học và công thức</p>
          </div>
          <span className="text-accent">→</span>
        </Link>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <StatCard label="Tiến độ lộ trình" value={`${planProgressPercent}%`} hint={plan ? `${completedDays.length}/${days.length} ngày` : undefined} />
        <StatCard label="Chuỗi ngày học" value={`🔥 ${streak}`} hint="ngày liên tục" />
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link href="/practice" className="flex items-center justify-center rounded-2xl border border-accent px-4 py-3 text-center text-sm font-semibold text-accent transition active:scale-[0.98]">Luyện tập</Link>
        <Link href="/flashcards" className="flex items-center justify-center rounded-2xl border border-accent px-4 py-3 text-center text-sm font-semibold text-accent transition active:scale-[0.98]">Học bằng Flashcard</Link>
        <Link href="/review" className="relative flex items-center justify-center rounded-2xl border border-accent px-4 py-3 text-center text-sm font-semibold text-accent transition active:scale-[0.98]">
          Ôn tập
          {dueCount > 0 && <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">{dueCount}</span>}
        </Link>
      </section>
    </div>
  );
}
