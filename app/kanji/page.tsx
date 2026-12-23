"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

import { StudyIconButton } from "@/components/study-tool-panel";
import { CatalogCard } from "@/components/catalog-card";
import { LessonNavigator } from "@/components/lesson-navigator";
import dynamic from "next/dynamic";
import { SkeletonGrid } from "@/components/skeleton";
import { getCached, setCached } from "@/lib/data/client-cache";
import { getKanjiLevelCounts, listKanjiByLevel, type KanjiRow } from "@/lib/data/kanji-service";
import { catalogLessonHref, clampLesson, readLessonNumber, getLessonCount, LESSON_SIZES, sliceLesson } from "@/lib/data/lesson-structure";
import { createClient } from "@/lib/supabase/client";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { JLPT_TONES } from "@/lib/ui/jlpt-styles";

const KanjiWritingPractice = dynamic(() => import("@/components/kanji-writing-practice").then(module => module.KanjiWritingPractice), {
  loading: () => <p role="status" className="text-sm text-muted">Đang mở…</p>,
});

interface KanjiListCachedData {
  kanjiList: KanjiRow[];
  countsByLevel: Record<JlptLevel, number>;
}

function kanjiListCacheKey(level: JlptLevel): string {
  return `kanji-list-${level}`;
}

export default function KanjiListPage() {
  return (
    <Suspense fallback={<p role="status">Đang mở kho học…</p>}>
      <KanjiListContent />
    </Suspense>
  );
}

function KanjiListContent() {
  const searchParams = useSearchParams();
  const initialLevel = searchParams.get("level");
  const isJlptLevel = (v: string | null): v is JlptLevel => !!v && (JLPT_LEVELS as readonly string[]).includes(v);

  const initialLevelValue: JlptLevel = isJlptLevel(initialLevel) ? initialLevel : "N5";
  const [level, setLevel] = useState<JlptLevel>(initialLevelValue);
  const initialCached = getCached<KanjiListCachedData>(kanjiListCacheKey(initialLevelValue));
  const [kanjiList, setKanjiList] = useState<KanjiRow[]>(initialCached?.kanjiList ?? []);
  const [countsByLevel, setCountsByLevel] = useState<Record<JlptLevel, number> | null>(initialCached?.countsByLevel ?? null);
  const [loading, setLoading] = useState(!initialCached);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(() => readLessonNumber(searchParams.get("lesson")));
  const [writing, setWriting] = useState<"print" | "write" | null>(null);

  const filteredKanji = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("vi");
    if (!normalized) return kanjiList;
    return kanjiList.filter((kanji) =>
      [kanji.kanji_character, kanji.han_viet, kanji.meaning_vi_summary ?? ""].some((value) =>
        value.toLocaleLowerCase("vi").includes(normalized),
      ),
    );
  }, [kanjiList, query]);

  const lessonKanji = useMemo(
    () => sliceLesson(kanjiList, selectedLesson, LESSON_SIZES.kanji),
    [kanjiList, selectedLesson],
  );
  const displayedKanji = query.trim() ? filteredKanji : lessonKanji;
  const lessonCount = getLessonCount(kanjiList.length, LESSON_SIZES.kanji);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createClient();
      const [list, counts] = await Promise.all([listKanjiByLevel(supabase, level), getKanjiLevelCounts(supabase)]);
      if (cancelled) return;
      setKanjiList(list);
      setCountsByLevel(counts);
      setLoading(false);
      setCached<KanjiListCachedData>(kanjiListCacheKey(level), { kanjiList: list, countsByLevel: counts });
    }
    void load().catch(() => {
      if (!cancelled) { setLoadError(true); setLoading(false); }
    });
    return () => {
      cancelled = true;
    };
  }, [level, loadAttempt]);

  function selectLevel(newLevel: JlptLevel) {
    if (level === newLevel) return;
    setLoadError(false);
    const cached = getCached<KanjiListCachedData>(kanjiListCacheKey(newLevel));
    setSelectedLesson(1);
    setQuery("");
    if (cached) {
      setKanjiList(cached.kanjiList);
      setCountsByLevel(cached.countsByLevel);
      setLoading(false);
    } else {
      setKanjiList([]);
      setLoading(true);
    }
    setLevel(newLevel);
  }

  async function handleExport() {
    setExporting(true);
    try {
      // exceljs (~900KB) chỉ cần khi thật sự bấm xuất — nạp động ở đây thay
      // vì import tĩnh ở đầu file để không bắt mọi lượt xem trang /kanji
      // phải tải kèm thư viện này.
      const [{ downloadBlob }, { buildKanjiWorkbook, fetchAllKanjiData }] = await Promise.all([
        import("@/lib/data/excel-export"),
        import("@/lib/data/kanji-excel-export"),
      ]);
      const supabase = createClient();
      const data = await fetchAllKanjiData(supabase);
      const blob = await buildKanjiWorkbook(data);
      downloadBlob(blob, `jp-go-kanji-${new Date().toISOString().slice(0, 10)}.xlsx`);
    } finally {
      setExporting(false);
    }
  }

  const tone = JLPT_TONES[level];
  if(writing&&lessonKanji.length)return <KanjiWritingPractice key={level+":"+selectedLesson} rows={lessonKanji} allLessons={Array.from({length:lessonCount},(_,i)=>sliceLesson(kanjiList,i+1,LESSON_SIZES.kanji))} level={level} lesson={clampLesson(selectedLesson, kanjiList.length, LESSON_SIZES.kanji)} entry={writing} onExit={()=>setWriting(null)}/>;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-bold">Kanji</h1>
            <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${tone.badge}`}>{level}</span>
          </div>
          <p className="mt-1 text-sm text-muted">
            {kanjiList.length} kanji · {lessonCount} bài · khoảng {LESSON_SIZES.kanji} chữ/bài
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
          {!query.trim() && !loading && lessonKanji.length > 0 && <>
            <StudyIconButton title="Luyện viết Kanji" icon="write" onClick={() => setWriting("write")} />
          </>}
          <StudyIconButton title={exporting ? "Đang xuất Excel" : "Xuất Excel"} icon="download"
            onClick={handleExport} disabled={exporting} aria-busy={exporting} />
          {!query.trim() && !loading && lessonKanji.length > 0 && (
            <StudyIconButton title="In Kanji A4" icon="print" onClick={() => setWriting("print")} />
          )}
        </div>
      </div>

      <Link href="/foundations?section=radicals" className="rounded-xl border border-accent bg-accent-soft px-4 py-3 text-sm font-semibold text-accent">部首 · 214 bộ thủ — học, viết tay và in A4 →</Link>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {JLPT_LEVELS.map((lv) => {
          const count = countsByLevel?.[lv] ?? 0;
          const levelTone = JLPT_TONES[lv];
          return (
            <button
              key={lv}
              type="button"
              disabled={count === 0}
              onClick={() => selectLevel(lv)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                level === lv
                  ? levelTone.active
                  : count > 0
                    ? levelTone.idle
                    : "border-border bg-slate-50 dark:bg-surface-muted text-muted opacity-60"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${level === lv ? "bg-white dark:bg-surface" : levelTone.dot}`} aria-hidden />
                {lv} {count > 0 ? `(${count})` : "· sắp có"}
              </span>
            </button>
          );
        })}
      </div>

      <label className="relative block">
        <span className="sr-only">Tìm Kanji</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted">
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M21 21l-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tìm theo Kanji, Hán Việt hoặc nghĩa..."
          className="w-full rounded-xl border border-border bg-surface py-3 pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-accent"
        />
      </label>

      {!query.trim() && kanjiList.length > 0 && !loading && (
        <LessonNavigator
          totalItems={kanjiList.length}
          lessonSize={LESSON_SIZES.kanji}
          selectedLesson={selectedLesson}
          onChange={setSelectedLesson}
          unitLabel="kanji"
          title="Bài Kanji"
        />
      )}



      {query.trim() && (
        <p className="rounded-xl border border-border bg-slate-50 dark:bg-surface-muted px-3 py-2 text-xs text-muted">
          Đang tìm trong toàn bộ {level}; xoá từ khoá để quay lại Bài {selectedLesson}.
        </p>
      )}

      {loadError && <div role="status" className="rounded-xl border border-border bg-surface p-3 text-sm">
        Không tải được kho Kanji.{" "}
        <button className="min-h-11 font-semibold text-accent" type="button" onClick={() => {
          setLoadError(false);
          setLoading(kanjiList.length === 0);
          setLoadAttempt(value => value + 1);
        }}>Thử lại</button>
      </div>}
      {loading ? (
        <SkeletonGrid count={20} />
      ) : loadError && kanjiList.length === 0 ? null : kanjiList.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">
          Chưa có nội dung Kanji cho cấp {level}.
        </p>
      ) : query.trim() && filteredKanji.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">
          Không tìm thấy Kanji phù hợp.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-2 @min-[21rem]:grid-cols-3 @min-[34rem]:grid-cols-4 @min-[52rem]:grid-cols-5 @min-[67rem]:grid-cols-6">
          {displayedKanji.map((k) => (
            <li key={k.id}>
              <CatalogCard href={catalogLessonHref(`/kanji/${encodeURIComponent(k.id)}`, query.trim() ? 1 : clampLesson(selectedLesson, kanjiList.length, LESSON_SIZES.kanji))}
                title={k.kanji_character} subtitle={k.han_viet} meaning={k.meaning_vi_summary} accent={tone.dot} centered />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

