"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { catalogLessonHref, LESSON_SIZES } from "@/lib/data/lesson-structure";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { getVocabularyCollection } from "@/lib/data/vocabulary-collections";
import { sortWordsForLessons } from "@/lib/data/vocabulary-lesson-order";
import { fetchAllRows } from "@/lib/data/supabase-pagination";
import { createClient } from "@/lib/supabase/client";

type DetailKind = "vocabulary" | "grammar" | "kanji";
type Variant = "top" | "bottom";
type DynamicRow = Record<string, string | null>;

interface SectionLink { id: string; label: string }
interface NeighborLink { href: string; label: string }
interface NeighborState { previous: NeighborLink | null; next: NeighborLink | null }

function parseDetailRoute(pathname: string): { kind: DetailKind; id: string } | null {
  const match = pathname.match(/^\/(vocabulary|grammar|kanji)\/([^/?#]+)$/);
  return match && !(match[1] === "grammar" && match[2] === "translation") ? { kind: match[1] as DetailKind, id: decodeURIComponent(match[2]) } : null;
}

function compactLabel(value: string): string {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized.length > 38 ? `${normalized.slice(0, 38)}…` : normalized;
}

function visibleHeading(element: Element): element is HTMLElement {
  return element instanceof HTMLElement && !element.closest("dialog") && element.offsetParent !== null && Boolean(element.textContent?.trim());
}

async function loadDbNeighbors(kind: "grammar" | "kanji", id: string): Promise<NeighborState> {
  const supabase = createClient();
  const db = supabase as unknown as {
    from: (table: string) => {
      select: (columns: string, options?: {count: "exact"}) => any;
    };
  };
  const config = kind === "grammar"
    ? { table: "jp_grammar", label: "grammar_pattern", href: "/grammar" }
    : { table: "jp_kanji", label: "kanji_character", href: "/kanji" };

  const { data: currentRaw, error: currentError } = await db.from(config.table).select(`id, level, ${config.label}`).eq("id", id).maybeSingle();
  const current = currentRaw as DynamicRow | null;
  if (currentError || !current?.level) return { previous: null, next: null };

  const rows = await fetchAllRows<DynamicRow>((from, to) =>
    db.from(config.table).select(`id, ${config.label}, created_at`, { count: "exact" })
      .eq("level", current.level).order("created_at").order("id").range(from, to)
  );

  const index = rows.findIndex((row) => row.id === id);
  if (index < 0) return { previous: null, next: null };
  function neighbor(position: number): NeighborLink | null {
    const row = rows[position];
    if (!row?.id) return null;
    const lesson = Math.floor(position / LESSON_SIZES[kind]) + 1;
    return { href: catalogLessonHref(`${config.href}/${encodeURIComponent(row.id)}`, lesson), label: row[config.label] ?? "Chuyển bài" };
  }
  return { previous: neighbor(index - 1), next: neighbor(index + 1) };
}

export function DetailQuickNavigator({ variant }: { variant: Variant }) {
  const pathname = usePathname();
  if (!parseDetailRoute(pathname)) return null;
  return <DetailNavigation key={pathname} variant={variant} />;
}

function DetailNavigation({ variant }: { variant: Variant }) {
  const pathname = usePathname();
  const route = useMemo(() => parseDetailRoute(pathname), [pathname]);
  const { words } = useVocabulary();
  const vocabularyNeighbors = useMemo(() => {
    if (variant !== "bottom" || route?.kind !== "vocabulary") return null;
    const word = words.find(item => item.id === route.id);
    if (!word) return null;
    const collection = getVocabularyCollection(word);
    const ordered = sortWordsForLessons(words.filter(item => !item.isHidden &&
      item.jlpt === word.jlpt && getVocabularyCollection(item) === collection));
    const index = ordered.findIndex(item => item.id === word.id);
    if (index < 0) return null;
    function neighbor(position: number): NeighborLink | null {
      const item = ordered[position];
      if (!item) return null;
      const lesson = Math.floor(position / LESSON_SIZES.vocabulary) + 1;
      return { href: catalogLessonHref(`/vocabulary/${encodeURIComponent(item.id)}`, lesson), label: item.word };
    }
    return { previous: neighbor(index - 1), next: neighbor(index + 1) };
  }, [route, variant, words]);
  const [sections, setSections] = useState<SectionLink[]>([]);
  const [dbNeighbors, setNeighbors] = useState<NeighborState>({ previous: null, next: null });

  useEffect(() => {
    if (variant !== "top" || !route) { setSections([]); return; }
    const activeRoute = route;
    const main = document.querySelector("main");
    if (!main) return;

    function collectSections() {
      const seen = new Set<string>();
      const nextSections: SectionLink[] = [];
      const headings = Array.from(main!.querySelectorAll("h2, h3")).filter(visibleHeading);
      headings.forEach((heading, index) => {
        const label = heading.textContent?.replace(/\s+/g, " ").trim();
        if (!label || seen.has(label)) return;
        seen.add(label);
        if (!heading.id) heading.id = `detail-section-${activeRoute.kind}-${index}`;
        nextSections.push({ id: heading.id, label: compactLabel(label) });
      });
      setSections(nextSections);
    }

    collectSections();
    const observer = new MutationObserver(collectSections);
    observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [route, variant]);

  useEffect(() => {
    if (variant !== "bottom" || !route || route.kind === "vocabulary") return;
    const { kind, id } = route;
    let cancelled = false;

    async function load() {
      try {
        const value = await loadDbNeighbors(kind, id);
        if (!cancelled) setNeighbors(value);
      } catch {
        if (!cancelled) setNeighbors({ previous: null, next: null });
      }
    }

    void load();
    return () => { cancelled = true; };
  }, [route, variant]);

  if (!route) return null;

  if (variant === "top") {
    if (sections.length < 2) return null;
    return (
      <nav aria-label="Mục lục bài học" className="mb-3">
        <label className="flex items-center gap-2 text-sm">
          Trong bài
          <select className="min-h-11 min-w-0 max-w-full rounded-xl border border-border bg-surface px-2"
            value="" onChange={event => {
              const heading = document.getElementById(event.target.value);
              if (!heading) return;
              heading.tabIndex = -1;
              heading.focus({preventScroll:true});
              heading.scrollIntoView({block:"center"});
            }}>
            <option value="" disabled>Đi tới mục…</option>
            {sections.map(section => <option key={section.id} value={section.id}>{section.label}</option>)}
          </select>
        </label>
      </nav>
    );
  }

  const neighbors = vocabularyNeighbors ?? dbNeighbors;
  if (!neighbors.previous && !neighbors.next) return null;
  return (
    <nav aria-label="Chuyển bài" className="mt-7 grid grid-cols-2 gap-3 border-t border-border/80 pt-5">
      {neighbors.previous ? (
        <Link href={neighbors.previous.href} className="group min-w-0 rounded-2xl border border-border bg-surface p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-white/15 hover:shadow-md">
          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">← Bài trước</span>
          <span className="mt-1 block truncate font-jp text-sm font-semibold group-hover:text-accent">{neighbors.previous.label}</span>
        </Link>
      ) : <div />}
      {neighbors.next ? (
        <Link href={neighbors.next.href} className="group min-w-0 rounded-2xl border border-border bg-surface p-3.5 text-right shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-white/15 hover:shadow-md">
          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Bài tiếp →</span>
          <span className="mt-1 block truncate font-jp text-sm font-semibold group-hover:text-accent">{neighbors.next.label}</span>
        </Link>
      ) : <div />}
    </nav>
  );
}
