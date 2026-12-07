"use client";

import { useEffect, useMemo, useState } from "react";

import { Skeleton } from "@/components/skeleton";
import { getGrammarLevelCounts, listGrammarByLevel, listWrongGrammarForUser } from "@/lib/data/grammar-service";
import { getKanjiLevelCounts, listKanjiByLevel, listWrongKanjiForUser } from "@/lib/data/kanji-service";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { createClient } from "@/lib/supabase/client";
import { JLPT_LEVELS, type JlptLevel, type VocabWord } from "@/lib/types";

type ContentType = "vocab" | "kanji" | "grammar";
type ExerciseMode = "flashcard" | "typing" | "matching";
type Filter = "all" | "favorite" | "wrong";

const FILTER_LABELS: Record<Filter, string> = {
  all: "Tất cả",
  favorite: "Yêu thích",
  wrong: "Hay sai",
};

/**
 * Mục "Tự chọn ôn tập" — ôn bất cứ nội dung nào, bất cứ lúc nào, không phụ
 * thuộc lịch SRS đến hạn. Chọn Loại nội dung → Cấp độ → Phạm vi lọc, rồi
 * bắt đầu ngay (từ vựng: chọn thêm kiểu bài; kanji: vào thẳng bài trắc
 * nghiệm gộp).
 */
export function CustomReviewPicker({
  onStartVocab,
  onStartKanji,
  onStartGrammar,
}: {
  onStartVocab: (words: VocabWord[], mode: ExerciseMode) => void;
  onStartKanji: (kanjiIds: string[], level: JlptLevel) => void;
  onStartGrammar: (grammarIds: string[], level: JlptLevel) => void;
}) {
  const { words } = useVocabulary();
  const [contentType, setContentType] = useState<ContentType>("vocab");
  const [level, setLevel] = useState<JlptLevel>("N3");
  const [filter, setFilter] = useState<Filter>("all");
  const [kanjiCountsByLevel, setKanjiCountsByLevel] = useState<Record<JlptLevel, number> | null>(null);
  const [kanjiIds, setKanjiIds] = useState<string[]>([]);
  const [kanjiLoaded, setKanjiLoaded] = useState<{level: JlptLevel; filter: Filter} | null>(null);
  const [kanjiLoading, setKanjiLoading] = useState(false);
  const [grammarCountsByLevel, setGrammarCountsByLevel] = useState<Record<JlptLevel, number> | null>(null);
  const [grammarIds, setGrammarIds] = useState<string[]>([]);
  const [grammarLoaded, setGrammarLoaded] = useState<{level: JlptLevel; filter: Filter} | null>(null);
  const [grammarLoading, setGrammarLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const supabase = createClient();
      const [counts, grammarCounts] = await Promise.all([getKanjiLevelCounts(supabase), getGrammarLevelCounts(supabase)]);
      if (!cancelled) {
        setKanjiCountsByLevel(counts);
        setGrammarCountsByLevel(grammarCounts);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const vocabCountByLevel = useMemo(() => {
    const map = {} as Record<JlptLevel, number>;
    for (const lv of JLPT_LEVELS) map[lv] = words.filter((w) => w.jlpt === lv && !w.isHidden).length;
    return map;
  }, [words]);

  function levelsForType(type: ContentType): JlptLevel[] {
    if (type === "vocab") return JLPT_LEVELS.filter((lv) => vocabCountByLevel[lv] > 0);
    if (type === "kanji") return JLPT_LEVELS.filter((lv) => (kanjiCountsByLevel?.[lv] ?? 0) > 0);
    return JLPT_LEVELS.filter((lv) => (grammarCountsByLevel?.[lv] ?? 0) > 0);
  }

  const availableLevels = levelsForType(contentType);

  function selectContentType(type: ContentType) {
    setContentType(type);
    setFilter("all");
    const levels = levelsForType(type);
    if (levels.length > 0 && !levels.includes(level)) setLevel(levels[0]);
  }

  const filteredVocabWords = useMemo(() => {
    const base = words.filter((w) => w.jlpt === level && !w.isHidden);
    if (filter === "favorite") return base.filter((w) => w.progress.isFavorite);
    if (filter === "wrong") return base.filter((w) => w.progress.timesWrong > 0);
    return base;
  }, [words, level, filter]);

  // Kanji cần fetch async theo level + filter đang chọn.
  useEffect(() => {
    if (contentType !== "kanji") return;
    let cancelled = false;
    async function load() {
      setKanjiLoading(true);
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user || cancelled) {
        if (!cancelled) {
          setKanjiIds([]);
          setKanjiLoaded(null);
          setKanjiLoading(false);
        }
        return;
      }
      const rows = filter === "wrong" ? await listWrongKanjiForUser(supabase, user.id, level) : await listKanjiByLevel(supabase, level);
      if (cancelled) return;
      setKanjiIds(rows.map((r) => r.id));
      setKanjiLoaded({level, filter});
      setKanjiLoading(false);
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [contentType, level, filter]);

  // Ngữ pháp cần fetch async theo level + filter đang chọn — cùng cơ chế Kanji.
  useEffect(() => {
    if (contentType !== "grammar") return;
    let cancelled = false;
    async function load() {
      setGrammarLoading(true);
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user || cancelled) {
        if (!cancelled) {
          setGrammarIds([]);
          setGrammarLoaded(null);
          setGrammarLoading(false);
        }
        return;
      }
      const rows = filter === "wrong" ? await listWrongGrammarForUser(supabase, user.id, level) : await listGrammarByLevel(supabase, level);
      if (cancelled) return;
      setGrammarIds(rows.map((r) => r.id));
      setGrammarLoaded({level, filter});
      setGrammarLoading(false);
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [contentType, level, filter]);

  const itemCount = contentType === "vocab" ? filteredVocabWords.length : contentType === "kanji" ? kanjiIds.length : grammarIds.length;
  const filterChoices: Filter[] = contentType === "vocab" ? ["all", "favorite", "wrong"] : ["all", "wrong"];

  return (
    <div className="flex flex-col gap-4">
      <section>
        <h2 className="mb-2 text-sm font-semibold text-foreground">1. Loại nội dung</h2>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => selectContentType("vocab")}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              contentType === "vocab" ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-foreground"
            }`}
          >
            Từ vựng
          </button>
          <button
            type="button"
            onClick={() => selectContentType("kanji")}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              contentType === "kanji" ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-foreground"
            }`}
          >
            Kanji
          </button>
          <button
            type="button"
            onClick={() => selectContentType("grammar")}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              contentType === "grammar" ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-foreground"
            }`}
          >
            Ngữ pháp
          </button>
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-foreground">2. Cấp độ</h2>
        <div className="grid grid-cols-5 gap-2">
          {JLPT_LEVELS.map((lv) => {
            const available = availableLevels.includes(lv);
            return (
              <button
                key={lv}
                type="button"
                disabled={!available}
                onClick={() => setLevel(lv)}
                className={`flex flex-col items-center gap-0.5 rounded-xl border px-2 py-2 text-sm font-semibold transition ${
                  level === lv
                    ? "border-accent bg-accent text-accent-foreground"
                    : available
                      ? "border-border bg-surface text-foreground"
                      : "border-border bg-slate-50 dark:bg-surface-muted text-muted opacity-60"
                }`}
              >
                {lv}
                {!available && <span className="text-[10px] font-normal">sắp có</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-foreground">3. Phạm vi</h2>
        <div className="flex gap-2">
          {filterChoices.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                filter === f ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-foreground"
              }`}
            >
              {FILTER_LABELS[f]}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-dashed border-border p-3 text-xs text-muted">
        {(contentType === "kanji" && kanjiLoading) || (contentType === "grammar" && grammarLoading) ? (
          <Skeleton className="h-4 w-32" />
        ) : itemCount === 0 ? (
          <p>Không có mục nào phù hợp lựa chọn hiện tại.</p>
        ) : (
          <p>
            {itemCount} {contentType === "vocab" ? "từ" : contentType === "kanji" ? "kanji" : "mẫu ngữ pháp"} phù hợp — sẵn sàng ôn tập.
          </p>
        )}
      </section>

      {contentType === "vocab" ? (
        <section>
          <h2 className="mb-2 text-sm font-semibold text-foreground">4. Chọn kiểu bài & bắt đầu</h2>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              disabled={itemCount === 0}
              onClick={() => onStartVocab(filteredVocabWords, "flashcard")}
              className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-50"
            >
              Lật thẻ
            </button>
            <button
              type="button"
              disabled={itemCount === 0}
              onClick={() => onStartVocab(filteredVocabWords, "typing")}
              className="rounded-xl border border-accent px-4 py-3 text-sm font-semibold text-accent disabled:opacity-50"
            >
              Nghĩ trước rồi viết tiếng Nhật
            </button>
            <button
              type="button"
              disabled={itemCount === 0}
              onClick={() => onStartVocab(filteredVocabWords, "matching")}
              className="rounded-xl border border-accent px-4 py-3 text-sm font-semibold text-accent disabled:opacity-50"
            >
              Nối từ – nghĩa
            </button>
          </div>
        </section>
      ) : contentType === "kanji" ? (
        <button
          type="button"
          disabled={itemCount === 0 || kanjiLoading || (level === "N1" && (kanjiLoaded?.level !== level || kanjiLoaded?.filter !== filter))}
          onClick={() => onStartKanji(kanjiIds, kanjiLoaded?.level ?? level)}
          className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-50"
        >
          Bắt đầu ôn {itemCount} kanji
        </button>
      ) : (
        <button
          type="button"
          disabled={itemCount === 0 || grammarLoading || (level === "N1" && (grammarLoaded?.level !== level || grammarLoaded?.filter !== filter))}
          onClick={() => onStartGrammar(grammarIds, grammarLoaded?.level ?? level)}
          className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-50"
        >
          Bắt đầu ôn {itemCount} mẫu ngữ pháp
        </button>
      )}
    </div>
  );
}
