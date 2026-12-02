"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { createClient } from "@/lib/supabase/client";

type CommandKind = "page" | "vocab" | "kanji" | "grammar";

interface CommandResult {
  id: string;
  kind: CommandKind;
  badge: string;
  primary: string;
  secondary: string;
  href: string;
}

interface GlobalCommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_LINKS: CommandResult[] = [
  { id: "page-vocabulary", kind: "page", badge: "語", primary: "Từ vựng", secondary: "Tra cứu từ, cách đọc và nghĩa", href: "/vocabulary" },
  { id: "page-kanji", kind: "page", badge: "漢", primary: "Kanji", secondary: "Âm đọc, từ ghép và luyện viết", href: "/kanji" },
  { id: "page-grammar", kind: "page", badge: "文", primary: "Ngữ pháp", secondary: "Mẫu câu, cách dùng và bài tập", href: "/grammar" },
  { id: "page-practice", kind: "page", badge: "練", primary: "Luyện tập", secondary: "Bài tập tổng hợp theo cấp độ", href: "/practice" },
  { id: "page-review", kind: "page", badge: "復", primary: "Ôn tập", secondary: "Nội dung đến hạn ôn", href: "/review" },
  { id: "page-foundations", kind: "page", badge: "基", primary: "Ôn nền tảng", secondary: "Phát âm, bộ thủ, Kanji và giao tiếp", href: "/foundations" },
  { id: "page-mistakes", kind: "page", badge: "復", primary: "Luyện lại lỗi sai", secondary: "Sổ từ và điểm yếu", href: "/study-tools?tab=weak" },
  {
    id: "page-exam",
    kind: "page",
    badge: "電",
    primary: "2級電気工事施工管理",
    secondary: "Sách + đề thi chứng chỉ",
    href: "/exam",
  },
];

function resultScore(result: CommandResult, query: string): number {
  const q = query.toLocaleLowerCase("vi");
  const primary = result.primary.toLocaleLowerCase("vi");
  const secondary = result.secondary.toLocaleLowerCase("vi");
  if (primary === q) return 0;
  if (primary.startsWith(q)) return 1;
  if (primary.includes(q)) return 2;
  if (secondary.startsWith(q)) return 3;
  if (secondary.includes(q)) return 4;
  return 5;
}

function normalizeSearchTerm(value: string): string {
  // PostgREST .or() dùng dấu phẩy/ngoặc làm cú pháp; bỏ chúng khỏi input để
  // tìm kiếm không thể làm hỏng biểu thức filter.
  return value.replace(/[,%()]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

function kindLabel(kind: CommandKind): string {
  if (kind === "vocab") return "Từ vựng";
  if (kind === "kanji") return "Kanji";
  if (kind === "grammar") return "Ngữ pháp";
  return "Đi nhanh";
}

export function GlobalCommandPalette({ open, onClose }: GlobalCommandPaletteProps) {
  const router = useRouter();
  const listId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeRow = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState<{ term: string; rows: CommandResult[]; failed: boolean }>();
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const term = normalizeSearchTerm(query);
  const visibleResults = term ? (search?.term === term ? search.rows : []) : QUICK_LINKS;
  const loading = Boolean(term && search?.term !== term);
  const failed = Boolean(term && search?.term === term && search.failed);
  const activeResult = visibleResults[selectedIndex];
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !term) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const supabase = createClient();
        const pattern = `%${term}%`;

        const [vocabResult, kanjiResult, grammarResult] = await Promise.all([
          supabase
            .from("jp_vocab")
            .select("id, level, word_jp, reading_furigana, meaning_vi")
            .or(`word_jp.ilike.${pattern},reading_furigana.ilike.${pattern},meaning_vi.ilike.${pattern},level.ilike.${pattern}`)
            .limit(7),
          supabase
            .from("jp_kanji")
            .select("id, level, kanji_character, han_viet, meaning_vi_summary")
            .or(`kanji_character.ilike.${pattern},han_viet.ilike.${pattern},meaning_vi_summary.ilike.${pattern},level.ilike.${pattern}`)
            .limit(6),
          supabase
            .from("jp_grammar")
            .select("id, level, grammar_pattern, meaning_vi")
            .or(`grammar_pattern.ilike.${pattern},meaning_vi.ilike.${pattern},level.ilike.${pattern}`)
            .limit(7),
        ]);

        if (cancelled) return;

        const nextResults: CommandResult[] = [];
        for (const row of vocabResult.data ?? []) {
          nextResults.push({
            id: `vocab-${row.id}`,
            kind: "vocab",
            badge: "語",
            primary: String(row.word_jp ?? ""),
            secondary: [row.reading_furigana, row.meaning_vi, row.level].filter(Boolean).join(" · "),
            href: `/vocabulary/${row.id}`,
          });
        }
        for (const row of kanjiResult.data ?? []) {
          nextResults.push({
            id: `kanji-${row.id}`,
            kind: "kanji",
            badge: String(row.kanji_character ?? "漢"),
            primary: String(row.kanji_character ?? ""),
            secondary: [row.han_viet, row.meaning_vi_summary, row.level].filter(Boolean).join(" · "),
            href: `/kanji/${row.id}`,
          });
        }
        for (const row of grammarResult.data ?? []) {
          nextResults.push({
            id: `grammar-${row.id}`,
            kind: "grammar",
            badge: "文",
            primary: String(row.grammar_pattern ?? ""),
            secondary: [row.meaning_vi, row.level].filter(Boolean).join(" · "),
            href: `/grammar/${row.id}`,
          });
        }

        nextResults.sort((a, b) => resultScore(a, term) - resultScore(b, term));
        setSearch({ term, rows: nextResults.slice(0, 14), failed: [vocabResult, kanjiResult, grammarResult].some((result) => Boolean(result.error)) });
      } catch {
        if (!cancelled) setSearch({ term, rows: [], failed: true });
      }
    }, 160);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, term, retry]);

  useEffect(() => {
    activeRow.current?.scrollIntoView({ block: "nearest" });
  }, [activeResult]);

  function close() {
    setQuery("");
    setSearch(undefined);
    setSelectedIndex(-1);
    dialogRef.current?.close();
    onClose();
  }

  function openResult(result: CommandResult) {
    close();
    router.push(result.href);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229 || !visibleResults.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((index) => (index + 1) % visibleResults.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((index) => index <= 0 ? visibleResults.length - 1 : index - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      openResult(activeResult ?? visibleResults[0]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      data-study-overlay
      aria-label="Tìm kiếm toàn app"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={(event) => event.stopPropagation()}
      className="fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none overflow-hidden rounded-t-3xl border border-border bg-surface p-0 text-foreground shadow-xl backdrop:bg-slate-950/50 sm:inset-x-4 sm:top-[8dvh] sm:bottom-auto sm:mx-auto sm:max-w-2xl sm:rounded-3xl"
    >
      <div>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0 text-muted">
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="M21 21l-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (normalizeSearchTerm(event.target.value) !== term) {
                setSearch(undefined);
                setSelectedIndex(-1);
              }
            }}
            role="combobox"
            aria-label="Từ khóa tìm kiếm"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={activeResult ? listId + "-" + activeResult.id : undefined}
            onKeyDown={handleKeyDown}
            placeholder="Tìm từ vựng, Kanji, ngữ pháp..."
            className="min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-muted/70"
          />
          <button type="button" aria-label="Đóng tìm kiếm" onClick={close}
            className="min-h-11 min-w-11 shrink-0 rounded-xl border border-border text-xl text-muted">×</button>
        </div>

        <div className="max-h-[min(58dvh,30rem)] overflow-y-auto overscroll-contain p-2.5">
          {loading && <p role="status" className="p-3 text-sm text-muted">Đang tìm…</p>}
          {failed && <div role="status" className="px-3 py-2 text-sm text-muted">
            Chưa tải được {visibleResults.length ? "một phần kết quả" : "kết quả"}.{" "}
            <button type="button" className="min-h-11 font-semibold text-accent underline"
              onClick={() => { setSearch(undefined); setSelectedIndex(-1); setRetry((n) => n + 1); inputRef.current?.focus(); }}>Thử lại</button>
          </div>}
          {!term && (
            <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Đi nhanh</p>
          )}
          {term && !loading && !failed && visibleResults.length === 0 && (
            <div className="px-5 py-10 text-center">
              <p className="text-sm font-semibold text-foreground">Không tìm thấy kết quả</p>
              <p className="mt-1 text-xs text-muted">Thử từ Nhật, cách đọc, nghĩa tiếng Việt hoặc cấp độ như N3.</p>
            </div>
          )}

          <ul id={listId} role="listbox" aria-label="Kết quả tìm kiếm" className="flex flex-col gap-1">
            {visibleResults.map((result, index) => {
              const active = index === selectedIndex;
              return (
                <li key={result.id} role="presentation">
                  <button
                    type="button"
                    ref={active ? activeRow : undefined}
                    id={listId + "-" + result.id}
                    role="option"
                    aria-selected={active}
                    tabIndex={-1}
                    onClick={() => openResult(result)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${active ? "bg-accent-soft" : "hover:bg-slate-50 dark:hover:bg-surface-muted"}`}
                  >
                    <span className={`font-jp flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${active ? "bg-accent text-accent-foreground" : "bg-slate-100 dark:bg-white/10 text-foreground"}`}>
                      {result.badge}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-jp block truncate text-sm font-semibold text-foreground">{result.primary}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">{result.secondary}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-border bg-white dark:bg-surface px-2 py-1 text-[10px] font-semibold text-muted">{kindLabel(result.kind)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-h-2 border-t border-border bg-slate-50/80 px-5 pb-[env(safe-area-inset-bottom)] text-[10px] font-medium text-muted sm:py-2.5 dark:bg-white/5">
          <span className="hidden sm:inline">↑↓ chọn · Enter mở · Esc đóng</span>
        </div>
      </div>
    </dialog>
  );
}
