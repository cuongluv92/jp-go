"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { getVocabularyCollection } from "@/lib/data/vocabulary-collections";
import { fetchAllRows } from "@/lib/data/supabase-pagination";
import { listAllDbVocab } from "@/lib/data/vocab-content-service";
import { applyFlashcardGrade } from "@/lib/srs";
import { createClient } from "@/lib/supabase/client";
import type { FlashcardGrade, LearningProgress, LearningStatus, VocabExample, VocabWord } from "@/lib/types";

/**
 * Nguồn dữ liệu từ vựng cho toàn bộ UI — GỘP 2 nguồn:
 *   1. N3 (1798 từ, biên soạn đợt đầu) vẫn đóng gói dạng JSON tĩnh trong app
 *      (`sample-words.json`/`sample-examples.json`, ~3MB gộp lại) như trước,
 *      KHÔNG đổi nội dung — chỉ đổi CÁCH nạp: `import()` động bên trong
 *      effect thay vì `import` tĩnh ở đầu file, để 2 file JSON này tách
 *      thành chunk riêng, không còn bị mọi route (kể cả /exam, /admin...
 *      vốn không liên quan) buộc phải tải qua `VocabularyProvider` ở layout
 *      gốc. Xem effect `loadStaticN3` bên dưới.
 *   2. N5 trở đi (từ PDF nguồn, xem `vocab-content-service.ts`) nạp trực
 *      tiếp từ Supabase (`jp_vocab`/`jp_vocab_examples`), gộp thêm vào cùng
 *      danh sách `words`/`examples` ngay sau khi tải xong.
 * `progress` (đã học, yêu thích, lịch SRS...) của MỌI từ (bất kể nguồn 1
 * hay 2) đều đồng bộ qua chung 1 bảng `jp_word_progress`, khớp `auth.uid()`
 * hiện tại — đổi thiết bị vẫn thấy cùng tiến độ.
 *
 * `addWord`/`updateWord` (dùng khi nhập Excel ở trang Admin) hiện vẫn chỉ
 * sửa nội dung N3 trong state React (mất khi tải lại trang) — riêng cho N3,
 * chưa áp dụng cho từ nạp từ DB, đây là giới hạn đã biết, không phải lỗi.
 */
type LoadState = "loading" | "ready" | "error";

interface VocabularyContextValue {
  catalogState: LoadState;
  retryCatalog: () => void;
  words: VocabWord[];
  archivedWords: VocabWord[];
  examples: VocabExample[];
  getWordById: (id: string) => VocabWord | undefined;
  toggleFavorite: (id: string) => void;
  setStatus: (id: string, status: LearningStatus) => void;
  saveReviewGrade: (id: string, grade: FlashcardGrade) => Promise<void>;
  gradeFlashcard: (id: string, grade: FlashcardGrade) => void;
  addWord: (word: VocabWord) => void;
  updateWord: (id: string, patch: Partial<VocabWord>) => void;
  setHidden: (id: string, hidden: boolean) => void;
  /** Thay toàn bộ 3 ví dụ của các từ có mặt trong `newExamples` (dùng khi thêm/nhập lại 1 từ). */
  upsertExamples: (newExamples: VocabExample[]) => void;
}

const VocabularyContext = createContext<VocabularyContextValue | null>(null);

interface WordProgressRow {
  word_id: string;
  status: LearningStatus;
  is_favorite: boolean;
  is_hidden: boolean;
  times_correct: number;
  times_wrong: number;
  last_reviewed_at: string | null;
  next_review_at: string | null;
  interval_days: number;
  ease_factor: number;
  repetitions: number;
}

function rowToProgress(row: WordProgressRow): LearningProgress {
  return {
    status: row.status,
    isFavorite: row.is_favorite,
    timesCorrect: row.times_correct,
    timesWrong: row.times_wrong,
    lastReviewedAt: row.last_reviewed_at,
    nextReviewAt: row.next_review_at,
    intervalDays: row.interval_days,
    easeFactor: row.ease_factor,
    repetitions: row.repetitions,
  };
}

function listAllWordProgress(supabase: ReturnType<typeof createClient>, userId: string): Promise<WordProgressRow[]> {
  return fetchAllRows<WordProgressRow>((from, to) =>
    supabase
      .from("jp_word_progress")
      .select("*", { count: "exact" })
      .eq("user_id", userId)
      .range(from, to),
  );
}

function progressToRow(userId: string, wordId: string, progress: LearningProgress, isHidden: boolean) {
  return {
    user_id: userId,
    word_id: wordId,
    status: progress.status,
    is_favorite: progress.isFavorite,
    is_hidden: isHidden,
    times_correct: progress.timesCorrect,
    times_wrong: progress.timesWrong,
    last_reviewed_at: progress.lastReviewedAt,
    next_review_at: progress.nextReviewAt,
    interval_days: progress.intervalDays,
    ease_factor: progress.easeFactor,
    repetitions: progress.repetitions,
  };
}

const RequestVocabularyContext = createContext<() => void>(() => {});

export function VocabularyProvider({ children }: { children: ReactNode }) {
  const [hasRequestedVocabulary, setHasRequestedVocabulary] = useState(false);
  const requestVocabulary = useCallback(() => setHasRequestedVocabulary(true), []);


  const [staticState, setStaticState] = useState<LoadState>("loading");
  const [dbState, setDbState] = useState<LoadState>("loading");
  const [staticAttempt, retryStatic] = useState(0);
  const [dbAttempt, retryDb] = useState(0);
  const catalogState = staticState === "loading" || dbState === "loading" ? "loading"
    : staticState === "error" || dbState === "error" ? "error" : "ready";
  const progressRequest = useRef<Promise<{userId: string | null; rows: WordProgressRow[]}> | null>(null);
  const retryCatalog = useCallback(() => {
    progressRequest.current = null;
    if (staticState === "error") { setStaticState("loading"); retryStatic(n => n + 1); }
    if (dbState === "error") { setDbState("loading"); retryDb(n => n + 1); }
  }, [staticState, dbState]);

  const [words, setWords] = useState<VocabWord[]>([]);
  const [examples, setExamples] = useState<VocabExample[]>([]);
  const userIdRef = useRef<string | null>(null);
  const loadProgress = useCallback((supabase: ReturnType<typeof createClient>) => {
    if (!progressRequest.current) {
      progressRequest.current = (async () => {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error && error.name !== "AuthSessionMissingError") throw error;
        return { userId: user?.id ?? null, rows: user ? await listAllWordProgress(supabase, user.id) : [] };
      })();
    }
    return progressRequest.current;
  }, []);

  // Nạp N3 tĩnh (JSON ~3MB) bằng import() động, tách khỏi bundle chính —
  // gộp tiến độ dùng chung cho các từ N3 vừa nạp (giống loadDbVocab bên
  // dưới) vì 2 effect chạy song song, không đảm bảo thứ tự.
  useEffect(() => {
    if (!hasRequestedVocabulary) return;
    let cancelled = false;
    const supabase = createClient();

    async function loadStaticN3() {
      const [{ sampleWords }, { sampleExamples }] = await Promise.all([
        import("@/lib/data/sample-words"),
        import("@/lib/data/sample-examples"),
      ]);
      if (cancelled) return;

      let mergedWords = sampleWords;
      const { userId, rows } = await loadProgress(supabase);
      if (userId && !cancelled) {
        userIdRef.current = userId;
        if (rows.length > 0) {
          const byWordId = new Map<string, WordProgressRow>(rows.map((r: WordProgressRow) => [r.word_id, r]));
          mergedWords = sampleWords.map((w) => {
            const row = byWordId.get(w.id);
            if (!row) return w;
            return { ...w, progress: rowToProgress(row), isHidden: row.is_hidden };
          });
        }
      }
      if (cancelled) return;
      setWords((prev) => [...new Map([...prev, ...mergedWords].map((word) => [word.id, word])).values()]);
      setExamples((prev) => [
        ...new Map([...prev, ...sampleExamples].map((example) => [`${example.vocabId}:${example.exampleNo}`, example])).values(),
      ]);
    }

    void loadStaticN3().then(() => { if (!cancelled) setStaticState("ready"); }, () => { if (!cancelled) setStaticState("error"); });
    return () => {
      cancelled = true;
    };
  }, [hasRequestedVocabulary, staticAttempt, loadProgress]);

  // Nạp từ vựng nội dung DB (N5 trở đi, xem vocab-content-service.ts) và gộp
  // vào cùng danh sách với N3 JSON tĩnh, để mọi UI/luyện tập/ôn tập hiện có
  // hoạt động chung trên 1 danh sách duy nhất. Dùng chung lần tải tiến độ cho
  // đúng các từ vừa nạp (thay vì dựa vào effect loadStaticN3 phía trên) vì
  // 2 effect chạy song song, không đảm bảo thứ tự — nếu chỉ dựa effect kia,
  // tiến độ của từ N5 có thể bị bỏ sót khi effect kia chạy xong trước lúc
  // các từ N5 được thêm vào state. Dùng chung pattern merge-bằng-Map nên
  // dù effect nào chạy xong trước, kết quả gộp cuối cùng vẫn giống nhau.
  useEffect(() => {
    if (!hasRequestedVocabulary) return;
    let cancelled = false;
    const supabase = createClient();

    async function loadDbVocab() {
      try {
        const { words: dbWords, examples: dbExamples } = await listAllDbVocab(supabase);
        if (cancelled) return;
        if (!dbWords.length) { setDbState("ready"); return; }

        const { userId, rows } = await loadProgress(supabase);
        let mergedWords = dbWords;
        if (userId && !cancelled) {
          userIdRef.current = userId;
          if (rows.length > 0) {
            const byWordId = new Map<string, WordProgressRow>(rows.map((r: WordProgressRow) => [r.word_id, r]));
            mergedWords = dbWords.map((w) => {
              const row = byWordId.get(w.id);
              if (!row) return w;
              return { ...w, progress: rowToProgress(row), isHidden: row.is_hidden };
            });
          }
        }
        if (cancelled) return;
        setWords((prev) => [...new Map([...prev, ...mergedWords].map((word) => [word.id, word])).values()]);
        setExamples((prev) => [
          ...new Map([...prev, ...dbExamples].map((example) => [`${example.vocabId}:${example.exampleNo}`, example])).values(),
        ]);
        setDbState("ready");
      } catch (error) {
        if (!cancelled) setDbState("error");
        // Không để 1 lần fetch lỗi (mạng chập chờn, Supabase tạm gián đoạn...)
        // âm thầm khiến từ vựng N5+ biến mất khỏi app cả phiên — log ra để
        // còn thấy trong console khi debug, N3 tĩnh vẫn hoạt động bình thường.
        console.error("Không tải được từ vựng DB (N5 trở đi):", error);
      }
    }

    void loadDbVocab();
    return () => {
      cancelled = true;
    };
  }, [hasRequestedVocabulary, dbAttempt, loadProgress]);

  const syncProgress = useCallback((wordId: string, progress: LearningProgress, isHidden: boolean) => {
    const userId = userIdRef.current;
    if (!userId) return;
    const supabase = createClient();
    void supabase.from("jp_word_progress").upsert(progressToRow(userId, wordId, progress, isHidden), {
      onConflict: "user_id,word_id",
    });
  }, []);

  const updateWord = useCallback((id: string, patch: Partial<VocabWord>) => {
    setWords((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const toggleFavorite = useCallback(
    (id: string) => {
      setWords((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          const progress = { ...w.progress, isFavorite: !w.progress.isFavorite };
          syncProgress(id, progress, w.isHidden ?? false);
          return { ...w, progress };
        }),
      );
    },
    [syncProgress],
  );

  const setStatus = useCallback(
    (id: string, status: LearningStatus) => {
      setWords((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          const progress = { ...w.progress, status };
          syncProgress(id, progress, w.isHidden ?? false);
          return { ...w, progress };
        }),
      );
    },
    [syncProgress],
  );

  const gradeFlashcard = useCallback(
    (id: string, grade: FlashcardGrade) => {
      setWords((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          const progress = applyFlashcardGrade(w.progress, grade);
          syncProgress(id, progress, w.isHidden ?? false);
          return { ...w, progress };
        }),
      );
    },
    [syncProgress],
  );

  const saveReviewGrade = useCallback(async (id: string, grade: FlashcardGrade) => {
    const word = words.find((entry) => entry.id === id);
    if (!word) throw new Error("Không tìm thấy từ đang ôn.");
    const progress = applyFlashcardGrade(word.progress, grade);
    const userId = userIdRef.current;
    if (userId) {
      const { error } = await createClient().from("jp_word_progress")
        .upsert(progressToRow(userId, id, progress, word.isHidden ?? false), { onConflict: "user_id,word_id" });
      if (error) throw error;
    }
    setWords((current) => current.map((entry) => entry.id === id
      ? { ...entry, progress: { ...progress, isFavorite: entry.progress.isFavorite } }
      : entry));
  }, [words]);

  const addWord = useCallback((word: VocabWord) => {
    setWords((prev) => [word, ...prev]);
  }, []);

  const setHidden = useCallback(
    (id: string, hidden: boolean) => {
      setWords((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          syncProgress(id, w.progress, hidden);
          return { ...w, isHidden: hidden };
        }),
      );
    },
    [syncProgress],
  );

  const upsertExamples = useCallback((newExamples: VocabExample[]) => {
    // Ví dụ cũng là nội dung tĩnh (chưa có bảng Supabase riêng) — giữ hành vi
    // cũ: chỉ áp dụng trong state React của phiên hiện tại, không đồng bộ.
    setExamples((prev) => {
      const affectedIds = new Set(newExamples.map((e) => e.vocabId));
      return [...prev.filter((e) => !affectedIds.has(e.vocabId)), ...newExamples];
    });
  }, []);

  const getWordById = useCallback((id: string) => words.find((w) => w.id === id), [words]);
  const activeWords = useMemo(() => words.filter((word) => getVocabularyCollection(word) !== "n2-chua-dat"), [words]);
  const archivedWords = useMemo(() => words.filter((word) => getVocabularyCollection(word) === "n2-chua-dat"), [words]);

  const value = useMemo<VocabularyContextValue>(
    () => ({
      catalogState, retryCatalog,
      words: activeWords,
      archivedWords,
      examples,
      getWordById,
      toggleFavorite,
      setStatus,
      gradeFlashcard,
      saveReviewGrade,
      addWord,
      updateWord,
      setHidden,
      upsertExamples,
    }),
    [catalogState, retryCatalog, activeWords, archivedWords, examples, getWordById, toggleFavorite, setStatus, gradeFlashcard, saveReviewGrade, addWord, updateWord, setHidden, upsertExamples],
  );

  return <RequestVocabularyContext.Provider value={requestVocabulary}>
    <VocabularyContext.Provider value={value}>{children}</VocabularyContext.Provider>
  </RequestVocabularyContext.Provider>;
}

export function useVocabulary(): VocabularyContextValue {
  const requestVocabulary = useContext(RequestVocabularyContext);
  useEffect(() => { requestVocabulary(); }, [requestVocabulary]);
  const ctx = useContext(VocabularyContext);
  if (!ctx) throw new Error("useVocabulary phải được dùng bên trong <VocabularyProvider>");
  return ctx;
}
