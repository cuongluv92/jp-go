"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getConjugation, normalizeDictionaryForm } from "@/lib/conjugation";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { segmentJapaneseText, segmentWorkbookJapaneseText, type FuriganaToken } from "@/lib/japanese-text";
import { speakJapanese, type JapaneseSpeechRate } from "@/lib/speech";

const EMPTY_FURIGANA_TOKENS: FuriganaToken[] = [];

export function JapaneseSentence({
  text,
  className = "",
  priorityWordId,
  furiganaTokens = EMPTY_FURIGANA_TOKENS,
  compact = false,
  workbookLookup = false,
}: {
  text: string;
  className?: string;
  priorityWordId?: string;
  furiganaTokens?: FuriganaToken[];
  compact?: boolean;
  workbookLookup?: boolean;
}) {
  const { words, toggleFavorite } = useVocabulary();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedOccurrence,setSelectedOccurrence]=useState<{text:string;start:number}|null>(null);
  const [rate, setRate] = useState<JapaneseSpeechRate>(1);
  const [showFurigana, setShowFurigana] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [activeRange, setActiveRange] = useState<[number, number] | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const segmentWords = useMemo(
    () => (priorityWordId ? [...words].sort((a, b) => Number(b.id === priorityWordId) - Number(a.id === priorityWordId)) : words),
    [priorityWordId, words],
  );
  const segments = useMemo(() => workbookLookup ? segmentWorkbookJapaneseText(text,segmentWords,furiganaTokens) : segmentJapaneseText(text, segmentWords, furiganaTokens), [text, segmentWords, furiganaTokens,workbookLookup]);
  const workbookSelected=workbookLookup&&selectedOccurrence?.text===text?segments.find(s=>s.start===selectedOccurrence.start&&s.lookupReading):undefined;
  const selected = !workbookLookup && selectedId ? (words.find((word) => word.id === selectedId) ?? null) : null;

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

  const conjugation = selected ? getConjugation(selected) : null;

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
            return (workbookLookup ? !!segment.lookupReading : !!segment.word) ? (
              <button
                key={`${segment.start}-${segment.text}`}
                type="button"
                onClick={() => workbookLookup ? setSelectedOccurrence({text,start:segment.start}) : setSelectedId(segment.word!.id)}
                className={`rounded px-0.5 underline decoration-dotted underline-offset-4 ${active ? "bg-amber-200 dark:bg-amber-500/20" : "hover:bg-accent-soft"}`}
                aria-expanded={workbookLookup?workbookSelected?.start===segment.start:undefined}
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


      {workbookSelected && (
        <div className="mt-2 rounded-xl border border-accent/30 bg-accent-soft p-3 text-sm" lang="vi">
          <div className="flex items-start justify-between gap-2">
            <p className="font-jp font-semibold" lang="ja">{workbookSelected.text} <span className="font-normal text-muted">{workbookSelected.lookupReading}</span></p>
            <button type="button" aria-label="Đóng nghĩa từ" onClick={()=>setSelectedOccurrence(null)} className="text-xs text-muted">✕</button>
          </div>
          {workbookSelected.contextMeaning ? <><p className="mt-1 text-xs font-semibold">Nghĩa trong ngữ cảnh đã rà</p><p>{workbookSelected.contextMeaning}</p></> : workbookSelected.lessonMeaning ? <><p className="mt-1 text-xs font-semibold">{`Nghĩa từ vựng ${workbookSelected.lessonLevel??"N5"} đã đối chiếu`}</p><p>{workbookSelected.lessonMeaning}</p><p className="text-xs text-muted">Chưa xác minh riêng nghĩa của lần xuất hiện này.</p></> : <p className="mt-1 text-xs text-muted">Chưa xác minh nghĩa theo ngữ cảnh này.</p>}
          {!!workbookSelected.lookupWords?.length && <div className="mt-2 space-y-2">
            <p className="text-xs text-muted">Nghĩa từ điển tham khảo — có thể khác nghĩa trong câu{workbookSelected.lookupWords.length>1?" (nhiều mục từ cùng khớp)":""}.</p>
            {workbookSelected.lookupWords.map(w=><div key={w.id} className="border-t border-border pt-2">
              <p><span lang="ja" className="font-jp font-semibold">{w.word} · {w.reading}</span> {w.jlpt&&<span className="text-xs text-muted">({w.jlpt})</span>}</p>
              <p>{w.meaningVi}</p>
              <div className="mt-1 flex flex-wrap gap-3 text-xs font-semibold text-accent">
                <Link href={`/vocabulary/${w.id}`}>Mở chi tiết →</Link>
                <button type="button" onClick={()=>toggleFavorite(w.id)}>{w.progress.isFavorite?"★ Đã lưu":"☆ Lưu từ"}</button>
              </div>
            </div>)}
          </div>}
          {!workbookSelected.lookupWords?.length&&!workbookSelected.contextMeaning&&!workbookSelected.lessonMeaning&&<p className="mt-2 text-xs text-muted">Chưa có mục từ phù hợp trong kho. Không tự gán nghĩa.</p>}
        </div>
      )}

      {selected && (
        <div className="mt-2 rounded-xl border border-accent/30 bg-accent-soft p-3 text-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-jp font-semibold">
                {selected.word} <span className="font-normal text-muted">{selected.reading}</span>
              </p>
              {normalizeDictionaryForm(selected.dictionaryForm || selected.word) !== selected.word && (
                <p className="mt-0.5 text-xs text-muted">
                  Dạng từ điển: <span className="font-jp">{normalizeDictionaryForm(selected.dictionaryForm || selected.word)}</span>
                </p>
              )}
              <p className="mt-0.5">{selected.meaningVi}</p>
            </div>
            <button type="button" aria-label="Đóng nghĩa từ" onClick={() => setSelectedId(null)} className="text-xs text-muted">
              ✕
            </button>
          </div>
          {conjugation && (
            <p className="font-jp mt-2 text-xs text-muted">
              {conjugation.kind === "verb"
                ? `ます: ${conjugation.masuForm} · て: ${conjugation.teForm} · ない: ${conjugation.naiForm}`
                : `否定: ${conjugation.negativeForm} · 過去: ${conjugation.pastForm}`}
            </p>
          )}
          <div className="mt-2 flex gap-3 text-xs font-semibold text-accent">
            <Link href={`/vocabulary/${selected.id}`}>Mở chi tiết →</Link>
            <button type="button" onClick={() => toggleFavorite(selected.id)}>
              {selected.progress.isFavorite ? "★ Đã lưu" : "☆ Lưu từ"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
