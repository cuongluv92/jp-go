"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase/client";
import type { JlptLevel } from "@/lib/types";

interface GrammarLink {
  id: string;
  grammar_pattern: string;
  level: JlptLevel;
}

export function VocabularyGrammarLinks({ wordId, example }: { wordId: string; example: string }) {
  const [result, setResult] = useState<{ wordId: string; example: string; links: GrammarLink[] }>();

  useEffect(() => {
    let active = true;
    async function load() {
      const supabase = createClient();
      const { data: annotations, error } = await supabase
        .from("jp_grammar_examples")
        .select("grammar_id")
        .eq("linked_vocab_id", wordId)
        .eq("example_jp", example)
        .eq("review_status", "ok");
      if (!active || error || !annotations?.length) return;

      const ids = [...new Set(annotations.map(({ grammar_id }) => grammar_id))];
      const { data, error: grammarError } = await supabase
        .from("jp_grammar")
        .select("id,grammar_pattern,level")
        .in("id", ids)
        .eq("review_status", "ok")
        .order("level")
        .order("id");
      if (active && !grammarError && data) setResult({ wordId, example, links: data as GrammarLink[] });
    }
    void load();
    return () => { active = false; };
  }, [wordId, example]);

  if (result?.wordId !== wordId || result.example !== example || !result.links.length) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 pl-7 text-xs">
      <span className="text-muted">Ngữ pháp trong câu</span>
      {result.links.map((link) => (
        <Link key={link.id} href={`/grammar/${link.id}`} className="rounded-lg border border-b-2 border-border px-2 py-1 font-semibold text-accent">
          <span lang="ja">{link.grammar_pattern}</span> · {link.level}
        </Link>
      ))}
    </div>
  );
}
