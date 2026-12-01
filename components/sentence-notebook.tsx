"use client";

import { useEffect, useRef, useState } from "react";
import { notebookChanged, readNotebook } from "@/lib/data/sentence-notebook";
import type { SavedSentence } from "@/lib/sentence-notebook";
import { speakJapanese } from "@/lib/speech";

export function SentenceNotebook() {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<SavedSentence[]>([]);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reading, setReading] = useState(true);
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState("");
  useEffect(() => {
    if (!open) return;
    let revision = 0;
    async function refresh() {
      const pending = ++revision;
      try {
        const rows = await readNotebook();
        if (revision === pending) { setEntries(rows); setError(false); setLoaded(true); }
      } catch { if (revision === pending) setError(true); }
    }
    void refresh();
    window.addEventListener(notebookChanged, refresh);
    return () => { revision++; stop.current?.(); window.removeEventListener(notebookChanged, refresh); };
  }, [open]);

  return <aside className="notebook-panel rounded-2xl border border-border bg-surface p-3 print:hidden">
    <button className="flex w-full items-center justify-between gap-3 rounded-xl bg-accent-soft px-4 py-3 text-accent" aria-expanded={open} onClick={() => setOpen(!open)}>
      <strong>Sổ câu của tôi</strong><span aria-hidden>{open ? "−" : "+"}</span>
    </button>
    {open && <div className="mt-3 space-y-3">
      <p className="text-xs text-muted">Câu đã lưu trên trình duyệt này.</p>
      {error ? <p role="alert">Chưa đọc được sổ. Hãy đóng rồi mở lại.</p> : !loaded ? <p>Đang mở…</p> : !entries.length ? <p className="text-sm">Chạm một từ trong bài đọc rồi chọn “Lưu cả câu”.</p> : <>
        <label className="text-sm"><input type="checkbox" checked={reading} onChange={e => setReading(e.target.checked)} /> Furigana</label>
        <ul className="space-y-3">{entries.map(entry => <li key={entry.text} className="rounded-xl border border-border p-3">
          <p lang="ja" className="font-jp leading-loose">{entry.parts.map((part, i) => <span key={i} className={part.text === entry.focus ? "text-accent font-semibold" : ""}>{reading && part.reading ? <ruby>{part.text}<rt>{part.reading}</rt></ruby> : part.text}</span>)}</p>
          <button className="mt-2 rounded-lg bg-accent-soft px-3 py-1 text-sm text-accent" onClick={() => {
            if (playing === entry.text) { stop.current?.(); return; }
            stop.current?.(); setPlaying(entry.text);
            stop.current = speakJapanese(entry.text, { onEnd: () => setPlaying("") });
          }}>{playing === entry.text ? "Dừng" : "Nghe câu"}</button>
        </li>)}</ul>
      </>}
    </div>}
  </aside>;
}
