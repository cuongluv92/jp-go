"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

import { StudyIconButton, StudyIconLink } from "@/components/study-tool-panel";
import { CatalogCard } from "@/components/catalog-card";
import { LessonNavigator } from "@/components/lesson-navigator";
import { SkeletonRows } from "@/components/skeleton";
import { getCached, setCached } from "@/lib/data/client-cache";
import { getGrammarLevelCounts, listGrammarByLevel, type GrammarRow } from "@/lib/data/grammar-service";
import { catalogLessonHref, clampLesson, readLessonNumber, getLessonCount, LESSON_SIZES, sliceLesson } from "@/lib/data/lesson-structure";
import { createClient } from "@/lib/supabase/client";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { JLPT_TONES } from "@/lib/ui/jlpt-styles";

interface GrammarListCachedData {
  grammarList: GrammarRow[];
  countsByLevel: Record<JlptLevel, number>;
}

function grammarListCacheKey(level: JlptLevel): string {
  return `grammar-list-${level}`;
}

export default function GrammarListPage() {
  return (
    <Suspense fallback={<p role="status">Đang mở kho học…</p>}>
      <GrammarListContent />
    </Suspense>
  );
}

function GrammarListContent() {
  const searchParams = useSearchParams();
  const initialLevel = searchParams.get("level");
  const isJlptLevel = (v: string | null): v is JlptLevel => !!v && (JLPT_LEVELS as readonly string[]).includes(v);

  const initialLevelValue: JlptLevel = isJlptLevel(initialLevel) ? initialLevel : "N5";
  const [level, setLevel] = useState<JlptLevel>(initialLevelValue);
  const initialCached = getCached<GrammarListCachedData>(grammarListCacheKey(initialLevelValue));
  const [grammarList, setGrammarList] = useState<GrammarRow[]>(initialCached?.grammarList ?? []);
  const [countsByLevel, setCountsByLevel] = useState<Record<JlptLevel, number> | null>(initialCached?.countsByLevel ?? null);
  const [loading, setLoading] = useState(!initialCached);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState("");
  const [exporting, setExporting] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(() => readLessonNumber(searchParams.get("lesson")));

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createClient();
      try {
        const [list, counts] = await Promise.all([listGrammarByLevel(supabase, level), getGrammarLevelCounts(supabase)]);
        if (cancelled) return;
        setGrammarList(list);
        setCountsByLevel(counts);
        setLoadError(null);
        setCached<GrammarListCachedData>(grammarListCacheKey(level), { grammarList: list, countsByLevel: counts });
      } catch {
        if (cancelled) return;
        setLoadError("Không tải được dữ liệu Ngữ pháp. Vui lòng thử lại.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [level, reloadKey]);

  function selectLevel(newLevel: JlptLevel) {
    const cached = getCached<GrammarListCachedData>(grammarListCacheKey(newLevel));
    setLoadError(null);
    setSelectedLesson(1);
    setQuery("");
    if (cached) {
      setGrammarList(cached.grammarList);
      setCountsByLevel(cached.countsByLevel);
      setLoading(false);
    } else {
      setGrammarList([]);
      setLoading(true);
    }
    setLevel(newLevel);
  }

  function retryLoad() {
    setLoadError(null);
    setLoading(grammarList.length === 0);
    setReloadKey((value) => value + 1);
  }

  async function handleExport() {
    setExporting(true);
    try {
      // exceljs (~900KB) chỉ cần khi thật sự bấm xuất — nạp động ở đây thay
      // vì import tĩnh ở đầu file để không bắt mọi lượt xem trang /grammar
      // phải tải kèm thư viện này.
      const [{ downloadBlob }, { buildGrammarWorkbook, fetchAllGrammarData }] = await Promise.all([
        import("@/lib/data/excel-export"),
        import("@/lib/data/grammar-excel-export"),
      ]);
      const supabase = createClient();
      const data = await fetchAllGrammarData(supabase);
      const blob = await buildGrammarWorkbook(data);
      downloadBlob(blob, `jp-go-grammar-${new Date().toISOString().slice(0, 10)}.xlsx`);
    } finally {
      setExporting(false);
    }
  }

  const tone = JLPT_TONES[level];
  const workbookHref = level === "N5" ? "/grammar/translation" : `/grammar/translation/${level.toLowerCase()}`;
  const lessonCount = getLessonCount(grammarList.length, LESSON_SIZES.grammar);
  const displayedGrammar = useMemo(
    () => sliceLesson(grammarList, selectedLesson, LESSON_SIZES.grammar),
    [grammarList, selectedLesson],
  );

  const search = query.trim().normalize("NFKC").toLocaleLowerCase("vi");
  const results = search ? grammarList.filter(row =>
    [row.grammar_pattern, row.meaning_vi].some(text => text.normalize("NFKC").toLocaleLowerCase("vi").includes(search))
  ) : displayedGrammar;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl font-bold">Ngữ pháp</h1>
            <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${tone.badge}`}>{level}</span>
          </div>
          <p className="mt-1 text-sm text-muted">
            {grammarList.length} mẫu · {lessonCount} bài · khoảng {LESSON_SIZES.grammar} mẫu/bài
          </p>
        </div>
        <div className="flex gap-1.5">
          <StudyIconButton title={exporting ? "Đang xuất Excel" : "Xuất Excel"} icon="download"
            onClick={handleExport} disabled={exporting} aria-busy={exporting} />
          <StudyIconLink title={`In sổ luyện dịch ${level}`} icon="print" href={workbookHref+"?mode=print"} />
        </div>
      </div>

      <Link href="/foundations?section=pair-workshop" className="rounded-xl border border-accent bg-accent-soft px-4 py-3 text-sm font-semibold text-accent">自動詞・他動詞 · Kho 100 cặp động từ →</Link>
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

      <Link href={workbookHref} className="rounded-xl border border-accent bg-accent-soft px-4 py-3 text-sm font-semibold text-accent">
        Sổ luyện dịch {level} · Luyện viết và đọc hiểu →
      </Link>

      {loadError && grammarList.length > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
          <span>{loadError} Đang hiển thị dữ liệu đã lưu tạm.</span>
          <button type="button" onClick={retryLoad} className="shrink-0 font-semibold text-accent">
            Thử lại
          </button>
        </div>
      )}

      <input type="search" aria-label="Tìm ngữ pháp" placeholder={`Tìm mẫu hoặc nghĩa trong ${level}`}
        className="min-h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm focus-visible:outline-2 focus-visible:outline-accent"
        value={query} onChange={event => setQuery(event.target.value)} />

      {!search && grammarList.length > 0 && !loading && (
        <LessonNavigator
          totalItems={grammarList.length}
          lessonSize={LESSON_SIZES.grammar}
          selectedLesson={selectedLesson}
          onChange={setSelectedLesson}
          unitLabel="mẫu"
          title="Bài ngữ pháp"
        />
      )}

      {loading ? (
        <SkeletonRows count={8} />
      ) : loadError && grammarList.length === 0 ? (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
          <p>{loadError}</p>
          <button type="button" onClick={retryLoad} className="mt-2 font-semibold text-accent">
            Thử lại
          </button>
        </div>
      ) : grammarList.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">
          Chưa có nội dung Ngữ pháp cho cấp {level}.
        </p>
      ) : results.length === 0 ? (
        <p role="status" className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">Không tìm thấy mẫu phù hợp trong {level}.</p>
      ) : (
        <ul className="grid gap-2 @min-[25rem]:grid-cols-2 @min-[50rem]:grid-cols-3 @min-[70rem]:grid-cols-4">
          {results.map((g, index) => {
            const activeLesson = clampLesson(selectedLesson, grammarList.length, LESSON_SIZES.grammar);
            const absoluteIndex = (activeLesson - 1) * LESSON_SIZES.grammar + index + 1;
            return (
              <li key={g.id}>
                <CatalogCard href={catalogLessonHref(`/grammar/${encodeURIComponent(g.id)}`, query.trim() ? 1 : activeLesson)}
                  title={g.grammar_pattern} meaning={g.meaning_vi} accent={tone.dot}
                  badge={!query.trim() && <span className="text-xs text-muted">#{absoluteIndex}</span>} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
