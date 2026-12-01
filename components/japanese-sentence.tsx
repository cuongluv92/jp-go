"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getConjugation, normalizeDictionaryForm } from "@/lib/conjugation";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { segmentStudyJapaneseText, segmentWorkbookJapaneseText, type FuriganaToken } from "@/lib/japanese-text";
import { speakJapanese, type JapaneseSpeechRate } from "@/lib/speech";

const EMPTY_FURIGANA_TOKENS: FuriganaToken[] = [];

export function JapaneseSentence({
  text,
  className = "",
  priorityWordId,
  lookupEnabled = true,
  furiganaTokens = EMPTY_FURIGANA_TOKENS,
  compact = false,
  workbookLookup = false,
}: {
  text: string;
  className?: string;
  /** Display the linked entry first only, never use it to decide the meaning. */
  priorityWordId?: string;
  lookupEnabled?: boolean;
  furiganaTokens?: FuriganaToken[];
  compact?: boolean;
  workbookLookup?: boolean;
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
    : segmentStudyJapaneseText(text,words,furiganaTokens), [text,words,furiganaTokens,workbookLookup]);
  const canLookup=(segment: (typeof segments)[number])=>Boolean(segment.lookupReading||segment.lookupWords?.length);
  const selected = lookupEnabled&&selectedOccurrence?.text===text&&selectedOccurrence.workbook===workbookLookup
    ? segments.find(s=>s.start===selectedOccurrence.start&&s.text===selectedOccurrence.surface&&canLookup(s))
    : undefined;
  const dictionaryEntries=useMemo(()=>{
    const entries=selected?.lookupWords??[];
    return priorityWordId?[...entries].sort((a,b)=>Number(b.id===priorityWordId)-Number(a.id===priorityWordId)):entries;
  },[selected,priorityWordId]);
  // A hidden panel must not return after switching sentences or locking lookup.
  useEffect(()=>{setSelectedOccurrence(null);},[text,workbookLookup,lookupEnabled]);

  useEffect(() => () => stopRef.current?.(), [text]);

  function toggleSpeech() {
    if (speaking) {
      stopRef.current?.();
      setSpeaking(false);
      setActiveRange(null);
      return;
    }
    setSpeaking(true);
    setActiveRange([0, text.length]);
    stopRef.current = speakJapanese(text, {
      rate,
      onBoundary: (index, length) => setActiveRange([index, index + length]),
      onEnd: () => {
        setSpeaking(false);
        setActiveRange(null);
      },
    });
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
      <div className="flex flex-wrap items-start gap-2">
        <p lang="ja" className={`font-jp min-w-0 flex-1 leading-relaxed ${className}`}>
          {segments.map((segment, index) => {
            const active = activeRange && segment.start < activeRange[1] && segment.start + segment.text.length > activeRange[0];
            return lookupEnabled&&canLookup(segment) ? (
              <button
                data-inline-word
                key={`${segment.start}-${segment.text}`}
                type="button"
                onClick={() => setSelectedOccurrence({text,start:segment.start,surface:segment.text,workbook:workbookLookup})}
                className={`rounded px-0.5 underline decoration-dotted underline-offset-4 ${active ? "bg-amber-200 dark:bg-amber-500/20" : "hover:bg-accent-soft"}`}
                aria-expanded={selected?.start===segment.start}
              >
                {renderSegmentText(segment.text, segment.reading)}
              </button>
            ) : (
              <span key={`${segment.start}-${index}`} className={active ? "rounded bg-amber-200 dark:bg-amber-500/20" : ""}>
                {renderSegmentText(segment.text, segment.reading)}
              </span>
            );
          })}
        </p>
        {!compact&&<><button type="button" aria-label={speaking ? "Dừng phát âm" : "Nghe tiếng Nhật"} onClick={toggleSpeech} className="shrink-0 rounded-lg border border-border px-2 py-1 text-xs font-semibold text-accent">
          {speaking ? "■" : "🔊"}
        </button>
        <button
          type="button"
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
        </select></>}
      </div>


      {selected && (
        <div className="mt-2 rounded-xl border border-accent/30 bg-accent-soft p-3 text-sm" lang="vi" role="region" aria-label="Nghĩa từ">
          <div className="flex items-start justify-between gap-2">
            <p className="font-jp font-semibold" lang="ja">{selected.text} <span className="font-normal text-muted">{selected.lookupReading??selected.reading??""}</span></p>
            <button type="button" aria-label="Đóng nghĩa từ" onClick={()=>setSelectedOccurrence(null)} className="rounded px-2 py-1 text-xs text-muted">✕</button>
          </div>
          {workbookLookup&&selected.contextMeaning ? <><p className="mt-1 text-xs font-semibold">Nghĩa trong ngữ cảnh đã rà</p><p>{selected.contextMeaning}</p></> : workbookLookup&&selected.lessonMeaning ? <><p className="mt-1 text-xs font-semibold">{`Nghĩa từ vựng ${selected.lessonLevel??"N5"} đã đối chiếu`}</p><p>{selected.lessonMeaning}</p><p className="text-xs text-muted">Chưa xác minh riêng nghĩa của lần xuất hiện này.</p></> : <p className="mt-1 text-xs text-muted">Chưa xác minh nghĩa theo ngữ cảnh này.</p>}
          {dictionaryEntries.length>0 && <div className="mt-2 space-y-2">
            <p className="text-xs text-muted">Nghĩa từ điển tham khảo — có thể khác nghĩa trong câu{dictionaryEntries.length>1?" (nhiều mục từ cùng khớp)":""}.</p>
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
