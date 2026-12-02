"use client";

import { useEffect, useRef, useState } from "react";
import { speakJapanese } from "@/lib/speech";

export function PronounceButton({ text, reading, className = "" }: { text: string; reading?: string; className?: string }) {
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => { stop.current?.(); }, [text, reading]);

  function toggle() {
    if (playing) {
      stop.current?.();
      return;
    }
    setPlaying(true);
    setFailed(false);
    stop.current = speakJapanese(reading?.trim() || text, {
      onError: () => setFailed(true),
      onEnd: () => setPlaying(false),
    });
  }

  const label = playing ? `Dừng phát âm ${text}` : `Phát âm ${text}`;
  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button type="button" onClick={toggle} aria-label={label} title={label}
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-border border-b-[3px] bg-surface text-accent transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-accent ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
          {playing ? <rect x="7" y="7" width="10" height="10" rx="1" /> :
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 9v6h4l5 4V5L8 9H4z M16.5 8.5a5 5 0 010 7 M18.8 6.2a8.5 8.5 0 010 11.6" />}
        </svg>
      </button>
      {failed && <span role="status" className="max-w-32 text-right text-xs text-muted">Không phát được. Thử lại.</span>}
    </div>
  );
}
