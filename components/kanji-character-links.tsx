"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { kanjiCharacters, vocabularyContainingKanji } from "@/lib/data/kanji-character-links";
import type { KanjiRow } from "@/lib/data/kanji-service";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { createClient } from "@/lib/supabase/client";
import type { JlptLevel } from "@/lib/types";

type KanjiLink = Pick<KanjiRow, "id" | "kanji_character" | "level" | "han_viet" | "meaning_vi_summary">;

export function VocabularyKanjiLinks({ surface, level }: { surface: string; level: JlptLevel }) {
  const characters = useMemo(() => kanjiCharacters(surface), [surface]);
  const [result, setResult] = useState<{ surface: string; level: JlptLevel; rows: KanjiLink[] }>();

  useEffect(() => {
    if (!characters.length) return;
    let active = true;
    const query = createClient().from("jp_kanji")
      .select("id,kanji_character,level,han_viet,meaning_vi_summary")
      .in("kanji_character", characters)
      .eq("review_status", "ok")
      .order("level")
      .order("id");
    async function load() {
      const { data, error } = await (level === "N1" ? query : query.eq("level", "N1"));
      if (!active || error || !data) return;
      const rows = [...data].sort((a, b) =>
        characters.indexOf(a.kanji_character) - characters.indexOf(b.kanji_character)
      );
      setResult({ surface, level, rows });
    }

    void load();
    return () => { active = false; };
  }, [characters, level, surface]);

  if (result?.surface !== surface || result.level !== level || !result.rows.length) return null;
  return (
    <section className="rounded-2xl border border-border bg-surface p-4">
      <h2 className="mb-2 text-sm font-semibold">Kanji trong từ</h2>
      <ul className="flex flex-wrap gap-2">
        {result.rows.map((entry) => (
          <li key={entry.id}>
            <Link href={`/kanji/${entry.id}`} className="inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-xl border border-b-[3px] border-border px-3 py-2 text-sm active:translate-y-px">
              <span className="font-jp font-semibold text-accent">{entry.kanji_character}</span>
              <span className="font-medium">{entry.han_viet}</span>
              <span className="text-xs text-muted">{entry.level} · {entry.meaning_vi_summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function KanjiVocabularyLinks({ character, level }: { character: string; level: JlptLevel }) {
  const { words } = useVocabulary();
  const links = useMemo(() => vocabularyContainingKanji(words, character, level), [character, level, words]);
  if (!links.length) return null;
  return (
    <details className="rounded-2xl border border-border bg-surface p-4">
      <summary className="cursor-pointer text-sm font-semibold">Từ vựng chứa chữ này ({links.length})</summary>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {links.map((word) => (
          <li key={word.id}>
            <Link href={`/vocabulary/${encodeURIComponent(word.id)}`} className="block rounded-xl border border-b-[3px] border-border px-3 py-2 text-sm active:translate-y-px">
              <span className="font-jp font-semibold text-accent">{word.word}</span>
              <span className="ml-2 text-xs text-muted">{word.reading} · {word.jlpt}</span>
              <span className="block">{word.meaningVi}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
