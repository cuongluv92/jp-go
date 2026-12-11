"use client";

import { createContext, useEffect, useState, useSyncExternalStore } from "react";
import type { FuriganaToken } from "@/lib/japanese-text";

const preferenceKey = "jp-go-paper-furigana";
const changeEvent = "jp-go-paper-furigana-change";
const emptyTokens: Record<string, FuriganaToken[]> = {};
let fallback = false;

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

function getPreference() {
  try {
    return localStorage.getItem(preferenceKey) === "on";
  } catch {
    return fallback;
  }
}

export function setPaperFurigana(show: boolean) {
  fallback = show;
  try {
    localStorage.setItem(preferenceKey, show ? "on" : "off");
  } catch {
    // Keep the preference for the current browser session if storage is blocked.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function usePaperFurigana() {
  return useSyncExternalStore(subscribe, getPreference, () => false);
}

export const PaperFuriganaTokens = createContext(emptyTokens);

export function useFuriganaTokens(paperId: string, show: boolean, source: (string | undefined)[]) {
  const request = show ? JSON.stringify([...new Set(source.filter((text): text is string =>
    !!text && !text.includes("⟦") && /[一-鿿々]/u.test(text)
  ))]) : "";
  const [result, setResult] = useState<{ paperId: string; request: string; tokens: Record<string, FuriganaToken[]> }>();

  useEffect(() => {
    if (!request || request === "[]") return;
    const controller = new AbortController();
    const texts: string[] = JSON.parse(request);
    async function load() {
      const entries: [string, FuriganaToken[]][] = [];
      for (let start = 0; start < texts.length; start += 40) {
        const batch = texts.slice(start, start + 40);
        const response = await fetch("/api/private-paper-furigana", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paperId, texts: batch }),
          signal: controller.signal,
        });
        if (!response.ok) return;
        const groups: FuriganaToken[][] = await response.json();
        entries.push(...batch.map((text, i): [string, FuriganaToken[]] => [text, groups[i] ?? []]));
      }
      if (!controller.signal.aborted) setResult({ paperId, request, tokens: Object.fromEntries(entries) });
    }
    void load().catch(() => { /* Keep the original Japanese when readings are unavailable. */ });
    return () => controller.abort();
  }, [paperId, request]);

  return result?.paperId === paperId && result.request === request ? result.tokens : emptyTokens;
}
