"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getConjugation, normalizeDictionaryForm } from "@/lib/conjugation";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { segmentStudyJapaneseText, segmentWorkbookJapaneseText, type FuriganaToken } from "@/lib/japanese-text";
import { speakJapanese, type JapaneseSpeechRate } from "@/lib/speech";

import { sentenceRanges, snapshotSentence } from "@/lib/sentence-notebook";
import { saveSentence } from "@/lib/data/sentence-notebook";

const EMPTY_FURIGANA_TOKENS: FuriganaToken[] = [];

export function JapaneseSentence({
  text,
  className = "",
  priorityWordId,
  lookupEnabled = true,
  furiganaTokens = EMPTY_FURIGANA_TOKENS,
  compact = false,
  evidenceRange,
  workbookLookup = false,
  includeN1 = false,
}: {
  text: string;
  className?: string;
  /** Display the linked entry first only, never use it to decide the meaning. */
  priorityWordId?: string;
  lookupEnabled?: boolean;
  furiganaTokens?: FuriganaToken[];
  compact?: boolean;
  evidenceRange?: readonly [number, number];
  workbookLookup?: boolean;
  includeN1?: boolean;
}) {
  const { words, toggleFavorite } = useVocabulary();
  const [selectedOccurrence,setSelectedOccurrence]=useState<{text:string;start:number;surface:string;workbook:boolean}|null>(null);
  const [rate, setRate] = useState<JapaneseSpeechRate>(1);
  const [showFurigana, setShowFurigana] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [activeRange, setActiveRange] = useState<[number, number] | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const segments = useMemo(() => workbookLookup
    ? segmentWorkbookJapaneseText(text,words,furiganaTokens)
    : segmentStudyJapaneseText(text,words,furiganaTokens,includeN1), [text,words,furiganaTokens,workbookLookup,includeN1]);
  const canLookup=(segment: (typeof segments)[number])=>Boolean(segment.lookupReading||segment.lookupWords?.length);
  const selected = lookupEnabled&&selectedOccurrence?.text===text&&selectedOccurrence.workbook===workbookLookup
    ? segments.find(s=>s.start===selectedOccurrence.start&&s.text===selectedOccurrence.surface&&canLookup(s))
    : undefined;
  const dictionaryEntries=useMemo(()=>{
    const exact=selected?.lookupWords??[];
    const entries=exact.length?exact:selected?.relatedLookupWords??[];
    return priorityWordId?[...entries].sort((a,b)=>Number(b.id===priorityWordId)-Number(a.id===priorityWordId)):entries;
  },[selected,priorityWordId]);
  // A hidden panel must not return after switching sentences or locking lookup.
  useEffect(()=>{setSelectedOccurrence(null);},[text,workbookLookup,lookupEnabled,includeN1]);

  useEffect(() => () => stopRef.current?.(), [text]);

  function toggleSpeech() {
    if (speaking) {
      stopRef.current?.();
      setSpeaking(false);
      setActiveRange(null);
      return;
    }
    setAudioError(false);
    setSpeaking(true);
    setActiveRange([0, text.length]);
    stopRef.current = speakJapanese(text, {
      rate,
      onError: () => setAudioError(true),
      onBoundary: (index, length) => setActiveRange([index, index + length]),
      onEnd: () => {
        setSpeaking(false);
        setActiveRange(null);
      },
    });
  }

  const ranges = useMemo(() => sentenceRanges(text), [text]);
  const [practice, setPractice] = useState(false);
  const [position, setPosition] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [audioError, setAudioError] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const index = Math.min(position, ranges.length - 1);
  const current = ranges[index];

  useEffect(() => {
    setPosition(0); setPractice(false); setAudioError(false);
  }, [text]);
  useEffect(() => { setSaveStatus(""); }, [selected]);

  function playSentence(next: number) {
    const sentence = ranges[next];
    if (!sentence) return;
    stopRef.current?.();
    setPosition(next);
    setAudioError(false);
    setSpeaking(true);
    setActiveRange([sentence.start, sentence.end]);
    stopRef.current = speakJapanese(sentence.text, {
      rate, repeat: repeat ? 3 : 1,
      onError: () => setAudioError(true),
      onEnd: () => { setSpeaking(false); setActiveRange(null); },
    });
  }

  async function saveSelected() {
    if (!selected) return;
    const range = ranges.find(item => item.start <= selected.start && selected.start < item.end);
    if (!range) return;
    try {
      await saveSentence(snapshotSentence(range, segments, selected.text));
      setSaveStatus("Đã lưu vào sổ câu");
    } catch { setSaveStatus("Chưa lưu được. Hãy thử lại."); }
  }

  function renderSegmentText(segmentText: string, verifiedReading?: string) {
    if (showFurigana && verifiedReading) {
      return (
        <ruby>
          {segmentText}
          <rt className="text-[0.65em] font-medium text-muted">{verifiedReading}</rt>
        </ruby>
      );
    }
    // Do not reintroduce an ambiguous reading rejected by segmentation.
    return segmentText;
  }

  return (
    <div>
      <div className="space-y-2">
        <p lang="ja" className={`font-jp min-w-0 flex-1 leading-relaxed ${className}`}>
          {segments.map((segment, index) => {
            const active = activeRange && segment.start < activeRange[1] && segment.start + segment.text.length > activeRange[0];
            const from = evidenceRange ? Math.max(0, evidenceRange[0] - segment.start) : 0;
            const to = evidenceRange ? Math.min(segment.text.length, evidenceRange[1] - segment.start) : 0;
            const containsStart = evidenceRange && evidenceRange[0] >= segment.start && evidenceRange[0] < segment.start + segment.text.length;
            const renderedText = renderSegmentText(segment.text, segment.reading);
            const content = to > from ? <>
              {!segment.reading && segment.text.slice(0, from)}
              <mark data-reading-evidence={containsStart || undefined} tabIndex={containsStart ? -1 : undefined} className="rounded bg-emerald-200 text-emerald-950 dark:bg-emerald-900 dark:text-emerald-100">
                {segment.reading ? renderedText : segment.text.slice(from, to)}
              </mark>
              {!segment.reading && segment.text.slice(to)}
            </> : renderedText;
            return lookupEnabled&&canLookup(segment) ? (
              <button
                data-inline-word
                key={`${segment.start}-${segment.text}`}
                type="button"
                onClick={() => setSelectedOccurrence({text,start:segment.start,surface:segment.text,workbook:workbookLookup})}
                className={`rounded px-0.5 underline decoration-dotted underline-offset-4 ${active ? "bg-amber-200 dark:bg-amber-500/20" : "hover:bg-accent-soft"}`}
                aria-expanded={selected?.start===segment.start}
              >
                {content}
              </button>
            ) : (
              <span key={`${segment.start}-${index}`} className={active ? "rounded bg-amber-200 dark:bg-amber-500/20" : ""}>
                {content}
              </span>
            );
          })}
        </p>
        {!compact&&<div className="flex flex-wrap items-center gap-2">{!practice && <button type="button" aria-label={speaking ? "Dừng phát âm" : "Nghe tiếng Nhật"} onClick={toggleSpeech} className="min-h-11 min-w-11 shrink-0 rounded-lg border border-border px-2 py-1 text-xs font-semibold text-accent focus-visible:outline-2 focus-visible:outline-accent">
          {speaking ? "■" : "🔊"}
        </button>}
        <button
          type="button"
          aria-label="Hiện cách đọc Furigana"
          aria-pressed={showFurigana}
          onClick={() => setShowFurigana((value) => !value)}
          className={`shrink-0 rounded-lg border px-2 py-1 text-xs font-semibold ${showFurigana ? "border-accent bg-accent-soft text-accent" : "border-border text-muted"}`}
        >
          ふりがな
        </button>
        <select
          aria-label="Tốc độ phát âm"
          value={rate}
          onChange={(event) => setRate(Number(event.target.value) as JapaneseSpeechRate)}
          className="shrink-0 rounded-lg border border-border bg-surface px-1 py-1 text-xs"
        >
          <option value={0.7}>0.7×</option>
          <option value={1}>1×</option>
          <option value={1.2}>1.2×</option>
        </select>
        {!practice && audioError && <span role="status" className="text-xs text-muted">Không phát được âm thanh. Thử lại.</span>}
        {lookupEnabled && ranges.length > 0 && <button className="rounded-lg border border-border px-2 py-1 text-xs" aria-pressed={practice} onClick={() => {
          stopRef.current?.(); setPractice(!practice);
        }}>Nghe từng câu</button>}</div>}
      </div>


      {practice && !compact && lookupEnabled && current && <section className="my-2 rounded-xl border border-accent/30 bg-accent-soft p-3 print:hidden">
        <p className="text-xs font-semibold text-accent">Shadowing · Câu {index + 1}/{ranges.length}</p>
        <p lang="ja" className="font-jp py-3 text-lg leading-relaxed" style={{ touchAction: "pan-y" }}
          onTouchStart={event => { const touch = event.touches[0]; swipe.current = { x: touch.clientX, y: touch.clientY }; }}
          onTouchCancel={() => { swipe.current = null; }}
          onTouchEnd={event => {
            const start = swipe.current; swipe.current = null;
            if (!start) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > 2 * Math.abs(dy))
              playSentence(Math.min(ranges.length - 1, Math.max(0, index + (dx < 0 ? 1 : -1))));
          }}>{current.text}</p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button className="rounded-lg bg-surface px-3" disabled={index === 0} onClick={() => playSentence(index - 1)}>← Trước</button>
          <button className="rounded-lg bg-accent px-3 py-2 text-accent-foreground" onClick={() => speaking ? stopRef.current?.() : playSentence(index)}>{speaking ? "Dừng câu" : "▶ Nghe câu"}</button>
          <button className="rounded-lg bg-surface px-3" disabled={index === ranges.length - 1} onClick={() => playSentence(index + 1)}>Sau →</button>
          <label><input type="checkbox" checked={repeat} onChange={e => { stopRef.current?.(); setRepeat(e.target.checked); }} /> Lặp 3 lần</label>
        </div>
        {audioError && <p role="status" className="mt-2 text-sm">Trình duyệt chưa phát được giọng tiếng Nhật.</p>}
      </section>}
      {selected && (
        <div className="mt-2 rounded-xl border border-accent/30 bg-accent-soft p-3 text-sm" lang="vi" role="region" aria-label="Nghĩa từ">
          <div className="flex items-start justify-between gap-2">
            <p className="font-jp font-semibold" lang="ja">{selected.text} <span className="font-normal text-muted">{selected.lookupReading??selected.reading??""}</span></p>
            <button type="button" aria-label="Đóng nghĩa từ" onClick={()=>setSelectedOccurrence(null)} className="rounded px-2 py-1 text-xs text-muted">✕</button>
          </div>
          {workbookLookup&&selected.contextMeaning ? <><p className="mt-1 text-xs font-semibold">Nghĩa trong ngữ cảnh đã rà</p><p>{selected.contextMeaning}</p></> : workbookLookup&&selected.lessonMeaning ? <><p className="mt-1 text-xs font-semibold">{`Nghĩa từ vựng ${selected.lessonLevel??"N5"} đã đối chiếu`}</p><p>{selected.lessonMeaning}</p><p className="text-xs text-muted">Chưa xác minh riêng nghĩa của lần xuất hiện này.</p></> : <p className="mt-1 text-xs text-muted">Chưa xác minh nghĩa theo ngữ cảnh này.</p>}
          <button type="button" className="mt-2 rounded-lg bg-surface px-3 py-1 text-sm font-semibold text-accent" onClick={() => void saveSelected()}>Lưu cả câu</button>
          <span role="status" className="ml-2 text-xs">{saveStatus}</span>
          {dictionaryEntries.length>0 && <div className="mt-2 space-y-2">
            <p className="text-xs text-muted">{selected.relatedLookupWords?.length?"Mục từ thành phần / từ gốc liên quan — không phải nghĩa của toàn bộ cụm.":`Nghĩa từ điển tham khảo — có thể khác nghĩa trong câu${dictionaryEntries.length>1?" (nhiều mục từ cùng khớp)":""}.`}</p>
            {dictionaryEntries.map(w=>{
              const conjugation=workbookLookup?null:getConjugation(w);
              const base=normalizeDictionaryForm(w.dictionaryForm||w.word);
              return <div key={w.id} className="border-t border-border pt-2">
                <p><span lang="ja" className="font-jp font-semibold">{w.word} · {w.reading}</span> {w.jlpt&&<span className="text-xs text-muted">({w.jlpt})</span>}</p>
                {!workbookLookup&&base!==w.word&&<p className="mt-0.5 text-xs text-muted">Dạng từ điển: <span className="font-jp" lang="ja">{base}</span></p>}
                <p>{w.meaningVi}</p>
                {conjugation&&<p className="font-jp mt-2 text-xs text-muted" lang="ja">{conjugation.kind==="verb"
                  ? `ます: ${conjugation.masuForm} · て: ${conjugation.teForm} · ない: ${conjugation.naiForm}`
                  : `否定: ${conjugation.negativeForm} · 過去: ${conjugation.pastForm}`}</p>}
                <div className="mt-1 flex flex-wrap gap-3 text-xs font-semibold text-accent">
                  <Link href={`/vocabulary/${w.id}`}>Mở chi tiết →</Link>
                  <button type="button" onClick={()=>toggleFavorite(w.id)}>{w.progress.isFavorite?"★ Đã lưu":"☆ Lưu từ"}</button>
                </div>
              </div>;
            })}
          </div>}
          {!dictionaryEntries.length&&!(workbookLookup&&(selected.contextMeaning||selected.lessonMeaning))&&<p className="mt-2 text-xs text-muted">Chưa có mục từ phù hợp trong kho. Không tự gán nghĩa.</p>}
        </div>
      )}

    </div>
  );
}
