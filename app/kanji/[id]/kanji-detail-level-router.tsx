"use client";

import { useEffect, useState } from "react";

import { SkeletonDetailCard } from "@/components/skeleton";
import { createClient } from "@/lib/supabase/client";

import { KanjiDetailClient } from "./kanji-detail-client";
import { LegacyKanjiDetailClient } from "./legacy-kanji-detail-client";

type RouteMode = "n3" | "legacy" | "missing" | "error" | null;

export function KanjiDetailLevelRouter({ id }: { id: string }) {
  const [mode, setMode] = useState<RouteMode>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function resolveLevel() {
      const supabase = createClient();
      const { data, error } = await supabase.from("jp_kanji").select("level").eq("id", id).maybeSingle();
      if (cancelled) return;
      if (error || !data) {
        setMode(error ? "error" : "missing");
        return;
      }
      setMode(data.level === "N3" ? "n3" : "legacy");
    }
    void resolveLevel().catch(() => { if (!cancelled) setMode("error"); });
    return () => {
      cancelled = true;
    };
  }, [id, attempt]);

  if (mode === null) {
    return <SkeletonDetailCard />;
  }
  if (mode === "error") {
    return <div role="status" className="rounded-xl border border-border bg-surface p-4 text-sm">
      Không tải được Kanji.{" "}
      <button type="button" className="min-h-11 font-semibold text-accent" onClick={() => {
        setMode(null);
        setAttempt(value => value + 1);
      }}>Thử lại</button>
    </div>;
  }
  if (mode === "missing") {
    return <p className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted">Không tìm thấy kanji.</p>;
  }
  return mode === "n3" ? <KanjiDetailClient id={id} /> : <LegacyKanjiDetailClient id={id} />;
}
