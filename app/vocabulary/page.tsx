"use client";
import { StudyIconButton, StudyToolPanel } from "@/components/study-tool-panel";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

import { sortWordsForLessons } from "@/lib/data/vocabulary-lesson-order";
import { CatalogCard } from "@/components/catalog-card";
import { LessonNavigator } from "@/components/lesson-navigator";
import { StatusBadge } from "@/components/status-badge";
import dynamic from "next/dynamic";
import { ScopedAccentDisplay,useAccentBatch } from "@/components/vocabulary-pitch";
import { VocabularyMora } from "@/components/vocabulary-mora";
import { accentNotice } from "@/lib/vocabulary-accent";
import { vocabularyWritingOptions,defaultWritingGroup,isWritingLevel } from "@/lib/vocabulary-writing";
import { catalogLessonHref, clampLesson, readLessonNumber, LESSON_SIZES, getLessonCount, sliceLesson } from "@/lib/data/lesson-structure";
import { filterWords, type VocabularyFilter } from "@/lib/data/selectors";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { getVocabularyCollection, VOCABULARY_COLLECTIONS } from "@/lib/data/vocabulary-collections";
import {
  JLPT_LEVELS,
  LEARNING_STATUS_LABELS,
  PART_OF_SPEECH_LABELS,
  type JlptLevel,
  type LearningStatus,
  type PartOfSpeech,
  type VocabWord,
} from "@/lib/types";
import { JLPT_TONES } from "@/lib/ui/jlpt-styles";

const VocabularyWritingPractice = dynamic(() => import("@/components/vocabulary-writing-practice").then(module => module.VocabularyWritingPractice), {
  loading: () => <p role="status" className="text-sm text-muted">Đang mở…</p>,
});

type VocabularyViewMode = "lesson" | "partOfSpeech";
type PartOfSpeechSelection = PartOfSpeech | "all";

const LEARNER_PART_OF_SPEECH_LABELS: Record<PartOfSpeech, string> = {
  noun: "Danh từ（名詞）",
  verb: "Động từ（動詞）",
  i_adjective: "Tính từ い（い形容詞）",
  na_adjective: "Tính từ な（な形容詞）",
  adverb: "Trạng từ（副詞）",
  conjunction: "Liên từ（接続詞）",
  particle: "Trợ từ（助詞）",
  expression: "Biểu hiện / cụm từ（表現）",
  unclassified: "Chưa phân loại",
};

export default function VocabularyPage() {
  return (
    <Suspense fallback={<p role="status">Đang mở kho học…</p>}>
      <VocabularyPageRoute />
    </Suspense>
  );
}

function VocabularyPageRoute() {
  const searchParams = useSearchParams();
  return <VocabularyPageContent key={searchParams.toString()} />;
}

function VocabularyPageContent() {
  const { words, catalogState, retryCatalog } = useVocabulary();
  const searchParams = useSearchParams();
  const initialLevel = searchParams.get("level");
  const requestedCollection = searchParams.get("collection");
  const collection = requestedCollection === "tango-n3" ? "tango-n3" : "current";
  const currentCollection = VOCABULARY_COLLECTIONS.find((item) => item.id === collection)!;
  const visibleWords = useMemo(
    () => words.filter((word) => !word.isHidden && getVocabularyCollection(word) === collection),
    [words, collection],
  );
  const initialQuery = searchParams.get("query")?.trim() || undefined;
  const isJlptLevel = (v: string | null): v is JlptLevel => !!v && (JLPT_LEVELS as readonly string[]).includes(v);
  const defaultLevel = isJlptLevel(initialLevel) ? initialLevel : collection === "current" && !initialQuery ? "N5" : undefined;

  const [filter, setFilter] = useState<VocabularyFilter>({
    ...(defaultLevel ? { level: defaultLevel } : {}),
    ...(initialQuery ? { query: initialQuery } : {}),
  });
  const [viewMode, setViewMode] = useState<VocabularyViewMode>("lesson");
  const [selectedLesson, setSelectedLesson] = useState(() => readLessonNumber(searchParams.get("lesson")));
  const [writingLesson,setWritingLesson]=useState<string|null>(null);
  const [writingEntry,setWritingEntry]=useState<"print"|"write">("print");
  const [selectedPartOfSpeech, setSelectedPartOfSpeech] = useState<PartOfSpeechSelection>("all");

  const collectionFixedLevel = useMemo(() => {
    const levels = Array.from(new Set(visibleWords.map((word) => word.jlpt)));
    return levels.length === 1 ? levels[0] : undefined;
  }, [visibleWords]);
  const effectiveLevel = filter.level ?? collectionFixedLevel;

  const levelWords = useMemo(() => {
    if (!effectiveLevel) return visibleWords;
    return visibleWords.filter((word) => word.jlpt === effectiveLevel);
  }, [visibleWords, effectiveLevel]);
  const lessonOrderedWords = useMemo(() => sortWordsForLessons(levelWords), [levelWords]);
  const lessonWords = useMemo(
    () => sliceLesson(lessonOrderedWords, selectedLesson, LESSON_SIZES.vocabulary),
    [lessonOrderedWords, selectedLesson],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<PartOfSpeech, number>();
    for (const word of levelWords) counts.set(word.partOfSpeech, (counts.get(word.partOfSpeech) ?? 0) + 1);
    return counts;
  }, [levelWords]);
  const availableCategories = (Object.keys(PART_OF_SPEECH_LABELS) as PartOfSpeech[]).filter(
    (partOfSpeech) => (categoryCounts.get(partOfSpeech) ?? 0) > 0,
  );

  const queryActive = Boolean(filter.query?.trim());
  const viewScopedWords = useMemo(() => {
    if (viewMode === "lesson") {
      if (queryActive) return lessonOrderedWords;
      if (!effectiveLevel) return [];
      return lessonWords;
    }
    if (selectedPartOfSpeech === "all") return levelWords;
    return levelWords.filter((word) => word.partOfSpeech === selectedPartOfSpeech);
  }, [viewMode, queryActive, lessonOrderedWords, effectiveLevel, lessonWords, selectedPartOfSpeech, levelWords]);

  const filtered = useMemo(
    () => filterWords(viewScopedWords, { query: filter.query, status: filter.status }),
    [viewScopedWords, filter.query, filter.status],
  );
  const lessonCount = getLessonCount(lessonOrderedWords.length, LESSON_SIZES.vocabulary);

  function changeLevel(value: string) {
    setFilter((current) => ({ ...current, level: (value as JlptLevel) || undefined }));
    setSelectedLesson(1);
    setSelectedPartOfSpeech("all");
  }

  function changeViewMode(mode: VocabularyViewMode) {
    setViewMode(mode);
    setSelectedLesson(1);
    setSelectedPartOfSpeech("all");
  }

  const headerScope = effectiveLevel ? `${effectiveLevel} · ${levelWords.length} từ` : `${visibleWords.length} từ`;

  const [showAccent,setShowAccent]=useState(false);
  const [accentPage,setAccentPage]=useState(0);
  const accentPageCount=Math.max(1,Math.ceil(filtered.length/40));
  const safeAccentPage=Math.min(accentPage,accentPageCount-1);
  const visibleAccentWords=showAccent?filtered.slice(safeAccentPage*40,safeAccentPage*40+40):filtered;
  const accents=useAccentBatch(showAccent&&!writingLesson?visibleAccentWords:[],showAccent&&!writingLesson);
  const writingOptions=useMemo(()=>isWritingLevel(effectiveLevel)?vocabularyWritingOptions(lessonOrderedWords):[],[effectiveLevel,lessonOrderedWords]);
  const writingGroup=writingOptions.find(group=>group.id===writingLesson);
  if (writingLesson && writingGroup && isWritingLevel(effectiveLevel)) {
    return <VocabularyWritingPractice key={effectiveLevel+":"+writingGroup.id}
      level={effectiveLevel} lesson={selectedLesson} lessonLabel={collection==="tango-n3"?currentCollection.label+" · "+writingGroup.label:writingGroup.label}
      words={writingGroup.words} printLessons={writingOptions.filter(g=>g.id.startsWith("app-")).map(g=>collection==="tango-n3"?{...g,label:currentCollection.label+" · "+g.label}:g)} entry={writingEntry} onExit={()=>setWritingLesson(null)}
      lessonPicker={<label className="block text-sm font-semibold">Bài cần luyện hoặc in
        <select className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-surface p-2"
          value={writingLesson} onChange={event=>setWritingLesson(event.target.value)}>
          {writingOptions.map(group=><option key={group.id} value={group.id}>{group.label} · {group.words.length} từ</option>)}
        </select>
      </label>} />;
  }

  const canWrite = isWritingLevel(effectiveLevel) &&
    viewMode === "lesson" && !queryActive && lessonWords.length > 0;
  const currentLesson = clampLesson(selectedLesson, lessonOrderedWords.length, LESSON_SIZES.vocabulary);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold">{collection === "current" ? "Kho từ vựng" : currentCollection.label}</h1>
              {effectiveLevel && (
                <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-bold ${JLPT_TONES[effectiveLevel].badge}`}>{effectiveLevel}</span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">
              {headerScope}
              {viewMode === "lesson" && effectiveLevel ? ` · ${lessonCount} bài · ${LESSON_SIZES.vocabulary} từ/bài` : ""}
            </p>
          </div>
          <div className="flex shrink-0 items-start gap-1.5">
            <StudyToolPanel title="Bộ lọc và hiển thị từ vựng" icon="settings">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  {collection === "current" && (
                    <SelectChip
                      label="Cấp độ"
                      value={filter.level}
                      options={JLPT_LEVELS.map((level) => ({ value: level, label: level }))}
                      onChange={changeLevel}
                    />
                  )}
                  <SelectChip
                    label="Trạng thái"
                    value={filter.status}
                    options={Object.entries(LEARNING_STATUS_LABELS).map(([value, label]) => ({ value, label }))}
                    onChange={(value) => setFilter((current) => ({ ...current, status: (value as LearningStatus) || undefined }))}
                  />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={showAccent} onChange={e => { setShowAccent(e.target.checked); setAccentPage(0); }} />
                  Hiện biểu đồ trọng âm Tokyo (tối đa 40 từ/trang)
                </label>
              </div>
            </StudyToolPanel>
            {canWrite && <>
              <StudyIconButton title="Luyện viết từ vựng" icon="write" onClick={() => {setWritingEntry("write");setWritingLesson(defaultWritingGroup(writingOptions,currentLesson));}} />
              <StudyIconButton title="In từ vựng A4" icon="print" onClick={() => {setWritingEntry("print");setWritingLesson("app-"+currentLesson);}} />
            </>}
          </div>
        </div>
      </div>

      <nav aria-label="Bộ từ vựng" className="flex gap-2 overflow-x-auto pb-1">
        {VOCABULARY_COLLECTIONS.filter((item) => item.id !== "n2-chua-dat").map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={collection === item.id ? "page" : undefined}
            className={`shrink-0 rounded-xl border px-3 py-2 text-sm font-semibold transition ${collection === item.id ? "border-accent bg-accent text-accent-foreground shadow-sm shadow-accent/20" : "border-border bg-surface text-muted hover:border-slate-300 dark:hover:border-white/15 hover:bg-slate-50 dark:hover:bg-surface-muted hover:text-foreground"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {collection === "tango-n3" && (
        <p className="rounded-xl border border-border bg-surface p-3 text-sm text-muted">
          Bộ 単語 N3 hiện tại được giữ riêng, không tính vào kho N3 mới.
        </p>
      )}

      <div className="relative">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted">
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M21 21l-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={filter.query ?? ""}
          onChange={(event) => setFilter((current) => ({ ...current, query: event.target.value }))}
          aria-label="Tìm từ vựng" placeholder="Tìm theo từ, cách đọc hoặc nghĩa..."
          className="w-full rounded-xl border border-border bg-surface py-2.5 pl-9 pr-3 text-sm shadow-sm outline-none transition focus:border-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 dark:bg-white/10 p-1">
        <button
          type="button"
          onClick={() => changeViewMode("lesson")}
          className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${viewMode === "lesson" ? "bg-white dark:bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"}`}
        >
          Theo bài
        </button>
        <button
          type="button"
          onClick={() => changeViewMode("partOfSpeech")}
          className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${viewMode === "partOfSpeech" ? "bg-white dark:bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"}`}
        >
          Theo từ loại
        </button>
      </div>



      {viewMode === "lesson" && !queryActive && effectiveLevel && (
        <LessonNavigator
          totalItems={lessonOrderedWords.length}
          lessonSize={LESSON_SIZES.vocabulary}
          selectedLesson={selectedLesson}
          onChange={setSelectedLesson}
          unitLabel="từ"
          title="Bài từ vựng"
        />
      )}



      {viewMode === "lesson" && !queryActive && !effectiveLevel && (
        <p className="rounded-xl border border-dashed border-border bg-slate-50 dark:bg-surface-muted p-4 text-sm text-muted">
          Chọn một cấp độ N5–N1 để học theo bài. Mỗi bài có khoảng {LESSON_SIZES.vocabulary} từ.
        </p>
      )}

      {viewMode === "lesson" && queryActive && (
        <p className="rounded-xl border border-border bg-slate-50 dark:bg-surface-muted px-3 py-2 text-xs text-muted">
          Đang tìm trong toàn bộ {effectiveLevel ?? "kho từ"}; xoá từ khoá để quay lại Bài {selectedLesson}.
        </p>
      )}

      {viewMode === "partOfSpeech" && (
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <button
            type="button"
            onClick={() => setSelectedPartOfSpeech("all")}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${selectedPartOfSpeech === "all" ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-muted hover:border-slate-300 dark:hover:border-white/15 hover:text-foreground"}`}
          >
            Tất cả ({levelWords.length})
          </button>
          {availableCategories.map((partOfSpeech) => (
            <button
              key={partOfSpeech}
              type="button"
              onClick={() => setSelectedPartOfSpeech(partOfSpeech)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${selectedPartOfSpeech === partOfSpeech ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-muted hover:border-slate-300 dark:hover:border-white/15 hover:text-foreground"}`}
            >
              {LEARNER_PART_OF_SPEECH_LABELS[partOfSpeech]} ({categoryCounts.get(partOfSpeech) ?? 0})
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 text-xs text-muted">
        <span>
          {viewMode === "lesson" && !queryActive && effectiveLevel
            ? `Bài ${selectedLesson}/${lessonCount}`
            : viewMode === "partOfSpeech" && selectedPartOfSpeech !== "all"
              ? LEARNER_PART_OF_SPEECH_LABELS[selectedPartOfSpeech]
              : "Danh sách"}
        </span>
        <span>{filtered.length} từ đang hiển thị</span>
      </div>


      <p className="text-xs text-muted">Mora: <span className="text-amber-700 dark:text-amber-300">っ âm ngắt</span> · <span className="text-emerald-700 dark:text-emerald-300">ん âm mũi</span> · <span className="text-violet-700 dark:text-violet-300">âm ghép</span> · <span className="text-sky-700 dark:text-sky-300">ー kéo dài / gạch chấm: có thể kéo dài</span>.</p>{showAccent&&<div className="space-y-1 text-xs text-muted"><p>{accentNotice} · {accents.loading?"Đang tải…":accents.errors.length?"Có phần tải thất bại.":"Chỉ hiển thị từ khớp chữ và cách đọc."} {accents.errors.length>0&&<button className="underline" onClick={accents.retry}>Thử lại</button>}</p><div className="flex items-center gap-3"><button disabled={safeAccentPage===0} onClick={()=>setAccentPage(safeAccentPage-1)}>← Trước</button><span>{safeAccentPage+1}/{accentPageCount}</span><button disabled={safeAccentPage>=accentPageCount-1} onClick={()=>setAccentPage(safeAccentPage+1)}>Sau →</button></div></div>}
      <ul className="grid gap-2 @min-[25rem]:grid-cols-2 @min-[50rem]:grid-cols-3 @min-[70rem]:grid-cols-4">
        {visibleAccentWords.map((word) => {
          const tone = JLPT_TONES[word.jlpt];
          return (
            <li key={word.id}>
              <CatalogCard href={catalogLessonHref(`/vocabulary/${encodeURIComponent(word.id)}`, viewMode === "lesson" && !queryActive ? clampLesson(selectedLesson, lessonOrderedWords.length, LESSON_SIZES.vocabulary) : 1)}
                title={word.word} subtitle={word.reading} meaning={word.meaningVi} accent={tone.dot}
                badge={<div className="flex flex-wrap items-center gap-1.5">
                  {word.progress.isFavorite && <span aria-label="Yêu thích">★</span>}
                  {!effectiveLevel && <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${tone.badge}`}>{word.jlpt}</span>}
                  <StatusBadge status={word.progress.status} />
                </div>}>
                <VocabularyMora reading={word.reading} compact/>
                {showAccent && !accents.loading && <ScopedAccentDisplay compact word={word} map={accents.map} errors={accents.errors}/>}
              </CatalogCard>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="col-span-full rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted" role="status">{catalogState === "loading" ? "Đang tải từ vựng…" : catalogState === "error" ? <>Chưa tải đủ kho từ. <button className="underline" onClick={retryCatalog}>Thử lại</button></> : queryActive ? "Không tìm thấy từ phù hợp. Hãy thử cách đọc hoặc nghĩa khác." : "Chưa có từ phù hợp với lựa chọn này."}</li>
        )}
      </ul>
    </div>
  );
}

function SelectChip({ label, value, options, onChange }: { label: string; value?: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  const levelTone = value && (JLPT_LEVELS as readonly string[]).includes(value) ? JLPT_TONES[value as JlptLevel] : null;
  return (
    <label className="relative shrink-0">
      <select
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className={`appearance-none rounded-full border px-3 py-1.5 pr-7 text-xs font-semibold shadow-sm outline-none transition ${levelTone ? levelTone.idle : value ? "border-accent bg-accent/10 text-accent" : "border-border bg-surface text-muted hover:border-slate-300 dark:hover:border-white/15"}`}
      >
        <option value="">{label}</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
      </svg>
    </label>
  );
}

