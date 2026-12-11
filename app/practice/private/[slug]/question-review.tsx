"use client";
import { useContext, useRef, useState, type ReactNode } from "react";
import { segmentJapaneseText } from "@/lib/japanese-text";
import { PaperFuriganaTokens, useFuriganaTokens } from "./paper-furigana";
import { n4SampleStudyNotes, type PaperStudyNote as StudyNote } from "./n4-sample-study-notes";
import { n4SampleExplanations } from "./n4-sample-explanations";
import { createClient } from "@/lib/supabase/client";

type Field = "explanation" | "script" | "translation" | "furigana" | "optionAnalysis" | "grammar" | "vocabulary";
export type ReviewAvailable = Partial<Record<Field | "studyV2", boolean>>;
type OptionNote = { index: number; japanese?: string; translation?: string; explanation?: string; label?: string };
type StructuredStudy = { evidence: { japanese: string; why: string }[]; reasoning: string; caution: string; optionAnalysis: OptionNote[]; grammar: StudyNote[]; vocabulary: StudyNote[]; transcript?: TranscriptLine[] };
type TranscriptLine = { japanese: string; translation?: string; furiganaText?: string; startMs?: number; endMs?: number };
export type ReviewDetail = Partial<Record<"explanation" | "script" | "translation" | "source", string>> & {
  optionAnalysis?: OptionNote[];
  grammar?: StudyNote[];
  vocabulary?: StudyNote[];
  transcript?: TranscriptLine[];
  studyV2?: StructuredStudy;
};
export type AudioSegmentPlayer = (startMs: number, endMs: number) => void;

const labels: Record<Exclude<Field, "furigana">, string> = {
  explanation: "Xem giải thích",
  script: "Xem lời thoại",
  translation: "Xem bản dịch",
  optionAnalysis: "Phân tích từng lựa chọn",
  grammar: "Ngữ pháp liên quan",
  vocabulary: "Từ vựng liên quan",
};

const n4PilotIndices = new Set([0,9,15,25,30,35,50,55,60,64,68,70,78,85,90]);
export function isN4StudyPilot(slug: string, index: number) {
  return slug === "n4-2013-07" && n4PilotIndices.has(index);
}

const n4SampleTypes: Readonly<Partial<Record<number, string>>> = {
  0: "Cách đọc",
  15: "Điền chỗ trống",
  25: "Nghĩa gần",
  30: "Cách dùng từ",
  50: "Câu ★",
  60: "Đọc hiểu",
  70: "Nghe hiểu",
};

export function n4ReviewSample(slug: string, index: number) {
  return slug === "n4-2013-07" ? n4SampleTypes[index] : undefined;
}

export function canRevealReview(part: string, submitted: boolean) {
  return !part.startsWith("mock_") || submitted;
}
export function availableReviewFields(available: ReviewAvailable | undefined, listening: boolean, enhanced = false): Exclude<Field, "furigana">[] {
  const base: Exclude<Field, "furigana">[] = listening ? ["explanation", "script", "translation"] : ["explanation", "translation"];
  const fields: Exclude<Field, "furigana">[] = enhanced ? [...base, "optionAnalysis", "grammar", "vocabulary"] : base;
  return fields.filter(field => available?.[field] === true);
}

type DialogueRow = { japanese: string; vietnamese?: string; translation?: string; furiganaText?: string; startMs?: number; endMs?: number };
function sourceLines(value: string | undefined): string[] {
  return (value ?? "").replace(/\\r\\n|\\n|\\r/g, "\n").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}
function speaker(line: string): string | undefined {
  const raw = line.match(/^([^:：]{1,16})[:：]/)?.[1].trim();
  if (!raw) return undefined;
  const prefix = raw.normalize("NFKC").toLowerCase();
  if (["男", "男性", "男の人", "nam", "người nam", "m", "male"].includes(prefix)) return "male";
  if (["女", "女性", "女の人", "nữ", "người nữ", "f", "female"].includes(prefix)) return "female";
  if (["問", "質問", "問題", "câu hỏi", "hỏi"].includes(prefix)) return "question";
  if (["先生", "giáo viên", "thầy", "cô"].includes(prefix)) return "teacher";
  if (["a", "b", "c", "d", "1", "2", "3", "4"].includes(prefix)) return prefix;
  return undefined;
}
function optionNumber(line: string): string | undefined {
  const withoutSpeaker = line.replace(/^[^:：]{1,16}[:：]\s*/, "");
  return withoutSpeaker.normalize("NFKC").match(/^\s*(\d+)\s*[.、)]/)?.[1];
}
export function dialogueRows(script: string | undefined, translation: string | undefined): DialogueRow[] {
  const jp = sourceLines(script), vi = sourceLines(translation);
  const sameSpeaker = jp.length > 0 && jp.length === vi.length && jp.every((line, i) => {
    const role = speaker(line);
    return role !== undefined && role === speaker(vi[i]);
  });
  const firstLineCompatible = jp.length > 1 && jp.length === vi.length && (
    (!speaker(jp[0]) && !speaker(vi[0]) && !optionNumber(jp[0]) && !optionNumber(vi[0]))
    || (!!speaker(jp[0]) && speaker(jp[0]) === speaker(vi[0]))
  );
  const numberedOptions = firstLineCompatible && jp.slice(1).every((line, i) => {
    const sourceNumber = optionNumber(line);
    const sourceRole = speaker(line), translationRole = speaker(vi[i + 1]);
    const rolesCompatible = (!sourceRole && !translationRole) || (!!sourceRole && sourceRole === translationRole);
    return !!sourceNumber && sourceNumber === optionNumber(vi[i + 1]) && rolesCompatible;
  });
  const paired = sameSpeaker || numberedOptions;
  return jp.map((japanese, i) => paired ? { japanese, vietnamese: vi[i] } : { japanese });
}
function validTranscript(value: unknown): TranscriptLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): TranscriptLine[] => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    const japanese = row.japanese;
    if (typeof japanese !== "string") return [];
    const startMs = typeof row.startMs === "number" && Number.isFinite(row.startMs) && row.startMs >= 0 ? row.startMs : undefined;
    const endMs = typeof row.endMs === "number" && Number.isFinite(row.endMs) && startMs !== undefined && row.endMs > startMs ? row.endMs : undefined;
    return [{
      japanese,
      translation: typeof row.translation === "string" ? row.translation : undefined,
      furiganaText: typeof row.furiganaText === "string" ? row.furiganaText : undefined,
      startMs,
      endMs,
    }];
  });
}
export function FuriganaText({ value, show }: { value: string; show: boolean }) {
  const tokens = useContext(PaperFuriganaTokens)[value];
  if (show && tokens?.length && !value.includes("⟦")) {
    return <>{segmentJapaneseText(value, [], tokens).map(({ text, start, reading }) => reading
      ? <ruby key={start}>{text}<rt className="text-[0.65em] font-normal">{reading}</rt></ruby>
      : <span key={start}>{text}</span>)}</>;
  }
  const parts = value.split(/⟦([^|⟧]+)\|([^⟧]+)⟧/g);
  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (i % 3 === 1) {
      nodes.push(show
        ? <ruby key={i}>{parts[i]}<rt className="text-[0.65em] font-normal">{parts[i + 1]}</rt></ruby>
        : parts[i]);
      i++;
    } else nodes.push(parts[i]);
  }
  return <>{nodes}</>;
}
export function N5Dialogue({ script, translation, transcript, playSegment, showKana = false }: {
  script: string;
  translation?: string;
  transcript?: TranscriptLine[];
  playSegment?: AudioSegmentPlayer;
  showKana?: boolean;
}) {
  const rows: DialogueRow[] = transcript?.length
    ? transcript
    : dialogueRows(script, translation);
  const paired = rows.length > 0 && rows.some(row => !!row.vietnamese || !!row.translation);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [showTranslation, setShowTranslation] = useState(false);
  const all = rows.length > 0 && rows.every((_, i) => revealed[i]);
  return <div className="space-y-2">
    <div className="flex flex-wrap gap-1.5">
      <button type="button" onClick={() => setRevealed(all ? {} : Object.fromEntries(rows.map((_, i) => [i, true])))} aria-pressed={all} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{all ? "Ẩn tất cả" : "Hiện tất cả"}</button>
      {paired && <button type="button" aria-pressed={showTranslation} onClick={() => setShowTranslation(old => !old)} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{showTranslation ? "Ẩn dịch" : "Hiện dịch"}</button>}
    </div>
    <p className="text-xs text-muted">Chạm từng dòng để hiện lời thoại. Nút nghe từng dòng chỉ xuất hiện khi có mốc audio đã kiểm chứng.</p>
    {rows.map((row, i) => <div key={i} className="rounded-lg border border-border px-2 py-1">
      <div className="flex items-center gap-2">
        <button type="button" aria-expanded={!!revealed[i]} onClick={() => setRevealed(old => ({ ...old, [i]: !old[i] }))} className="min-h-9 min-w-0 flex-1 text-left text-xs font-semibold text-muted">Dòng {i + 1} · {revealed[i] ? "Ẩn" : "Hiện"}</button>
        {typeof row.startMs === "number" && typeof row.endMs === "number" && playSegment && <button type="button" onClick={() => playSegment(row.startMs!, row.endMs!)} className="min-h-8 shrink-0 rounded-lg border border-border px-2 text-xs font-semibold" aria-label={"Nghe dòng " + (i + 1)}>▶ Nghe dòng</button>}
      </div>
      {revealed[i] && <div className="space-y-1 pb-2">
        <p lang="ja" className="whitespace-pre-wrap break-words text-base leading-relaxed"><FuriganaText value={row.furiganaText || row.japanese} show={showKana} /></p>
        {showTranslation && (row.vietnamese || row.translation) && <p lang="vi" className="whitespace-pre-wrap break-words text-sm text-muted">{row.vietnamese || row.translation}</p>}
      </div>}
    </div>)}
    {!paired && translation && <p className="text-xs text-muted">Bản dịch chưa ghép chắc chắn theo từng dòng; mở mục Xem bản dịch để đọc riêng.</p>}
  </div>;
}
const emphasisPattern = /\*\*([^*]+)\*\*/g;

const reviewEmphasisPattern = /(\*\*[^*]+\*\*|「[^」]+」|『[^』]+』|“[^”]+”)/g;
function HighlightedExplanation({ text, showKana }: { text: string; showKana: boolean }) {
  return <p className="whitespace-pre-wrap break-words">{text.split(reviewEmphasisPattern).map((part, i) =>
    i % 2 ? <strong key={i} className="rounded bg-amber-100 px-0.5 text-amber-950 dark:bg-amber-950 dark:text-amber-100"><FuriganaText value={part.replace(/^\*\*|\*\*$/g, "")} show={showKana} /></strong> : <FuriganaText key={i} value={part} show={showKana} />
  )}</p>;
}

export function FullDialogue({ script, translation, transcript, showKana = false }: Pick<ReviewDetail, "script" | "translation" | "transcript"> & { showKana?: boolean }) {
  const japanese = transcript?.map(line => line.furiganaText || line.japanese).join("\n") || sourceLines(script).join("\n");
  const translatedLines = transcript?.every(line => line.translation?.trim())
    ? transcript.map(line => line.translation).join("\n")
    : undefined;
  const vietnamese = sourceLines(translation).join("\n") || translatedLines;
  if (!japanese && !vietnamese) return null;
  return <details className="rounded-xl border border-border px-3 py-2">
    <summary className="cursor-pointer py-1 font-semibold">Xem toàn bộ đoạn thoại</summary>
    {japanese && <div className="mt-2 space-y-1">
      <h4 className="text-xs font-semibold text-muted">原文 · Tiếng Nhật</h4>
      <p lang="ja" className="whitespace-pre-wrap break-words"><FuriganaText value={japanese} show={showKana} /></p>
    </div>}
    {vietnamese && <div className="mt-3 space-y-1">
      <h4 className="text-xs font-semibold text-muted">Bản dịch tiếng Việt</h4>
      <p lang="vi" className="whitespace-pre-wrap break-words">{vietnamese}</p>
    </div>}
  </details>;
}

function NoteTerm({ item, showKana }: { item: StudyNote; showKana: boolean }) {
  const term = showKana && item.reading ? `⟦${item.term}|${item.reading}⟧` : item.term;
  const text = <FuriganaText value={term} show={showKana} />;
  return item.important ? <strong lang="ja" className="text-accent">{text}</strong> : <span lang="ja">{text}</span>;
}

function GrammarNotes({ items, showKana }: { items: StudyNote[]; showKana: boolean }) {
  if (!items.length) return null;
  return <ul className="space-y-1.5 text-sm leading-relaxed">
    {items.map((item, i) => <li key={i} className="border-b border-border pb-1 last:border-b-0">
      <NoteTerm item={item} showKana={showKana} />
      {item.meaning && <> — <FuriganaText value={item.meaning} show={showKana} /></>}
      {item.note && <p className="text-muted"><FuriganaText value={item.note} show={showKana} /></p>}
      {item.example && <p className="whitespace-pre-wrap text-muted"><FuriganaText value={item.example} show={showKana} /></p>}
    </li>)}
  </ul>;
}

export function VocabularyNotes({ items, showKana }: { items: StudyNote[]; showKana: boolean }) {
  if (!items.length) return null;
  const extras = items.filter(item => item.note || item.example);
  return <>
    <p className="break-words text-sm leading-relaxed">
      {items.map((item, i) => <span key={i}>
        {i > 0 && ", "}<NoteTerm item={item} showKana={showKana} />
        {item.meaning && <> (<FuriganaText value={item.meaning} show={showKana} />)</>}
      </span>)}
    </p>
    {!!extras.length && <details className="mt-1 text-sm text-muted">
      <summary className="cursor-pointer">Ví dụ và ghi chú từ vựng</summary>
      <ul className="mt-1 space-y-1">{extras.map((item, i) => <li key={i}>
        <NoteTerm item={item} showKana={showKana} />
        {item.note && <> — <FuriganaText value={item.note} show={showKana} /></>}
        {item.example && <p className="whitespace-pre-wrap"><FuriganaText value={item.example} show={showKana} /></p>}
      </li>)}</ul>
    </details>}
  </>;
}

function mergeStudyNotes(existing: StudyNote[] = [], additions: StudyNote[] = []) {
  const key = (item: StudyNote) => item.term.replace(/\s+/g, "").replace(/〜/g, "～");
  const merged = new Map(existing.map(item => [key(item), item]));
  for (const item of additions) {
    merged.set(key(item), { ...merged.get(key(item)), ...item });
  }
  return [...merged.values()];
}

export function reviewOptionText(options: string[], index: number, notes?: OptionNote[]): string {
  const original = options[index] ?? "";
  if (original && original !== String(index + 1)) return original;
  return notes?.find(item => item.index === index)?.japanese?.trim() || original;
}

function OptionAnalysis({ items, options, correct, showVerdict = false, showKana }: { items: OptionNote[]; options: string[]; correct?: number; showVerdict?: boolean; showKana: boolean }) {
  if (!items.length) return null;
  return <div className="space-y-2">
    {items.filter(item => Number.isInteger(item.index) && item.index >= 0 && item.index < options.length).map(item => <div key={item.index} className={`rounded-lg border px-3 py-2 ${correct === item.index ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20" : "border-border"}`}>
      <p lang="ja" className={`font-semibold ${correct === item.index ? "text-emerald-700 dark:text-emerald-300" : ""}`}>{item.index + 1}. <FuriganaText value={reviewOptionText(options, item.index, items)} show={showKana} /></p>
      {item.translation && <p className="text-sm text-muted">{item.translation}</p>}
      {item.explanation && <p className="mt-1 text-sm">
        {showVerdict && <strong className={correct === item.index
          ? "mr-2 text-emerald-700 dark:text-emerald-300"
          : "mr-2 text-rose-700 dark:text-rose-300"}>{correct === item.index ? "Đúng" : "Sai"}{item.label ? " · " + item.label : ""}</strong>}
        {showVerdict && " "}
        {showVerdict
          ? item.explanation.replace(/^(?:Đúng|Sai)\.\s*/, "").split(emphasisPattern).map((part, i) => i % 2 ? <strong key={i}><FuriganaText value={part} show={showKana} /></strong> : <FuriganaText key={i} value={part} show={showKana} />)
          : <FuriganaText value={item.explanation} show={showKana} />}
      </p>}
    </div>)}
  </div>;
}
function validNotes(value: unknown): StudyNote[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): StudyNote[] => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    const term = row.term;
    if (typeof term !== "string") return [];
    return [{
      term,
      important: row.important === true,
      reading: typeof row.reading === "string" ? row.reading : undefined,
      meaning: typeof row.meaning === "string" ? row.meaning : undefined,
      note: typeof row.note === "string" ? row.note : undefined,
      example: typeof row.example === "string" ? row.example : undefined,
    }];
  });
}
function validOptionNotes(value: unknown): OptionNote[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): OptionNote[] => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (!Number.isInteger(row.index) || typeof row.index !== "number" || row.index < 0) return [];
    return [{
      index: row.index,
      japanese: typeof row.japanese === "string" ? row.japanese : undefined,
      translation: typeof row.translation === "string" ? row.translation : undefined,
      explanation: typeof row.explanation === "string" ? row.explanation : undefined,
      label: typeof row.label === "string" ? row.label : undefined,
    }];
  });
}
function validStructuredStudy(value: unknown): StructuredStudy | undefined {
  if (!value || typeof value !== "object") return undefined;
  const row = value as Record<string, unknown>;
  if (row.version !== 2 || typeof row.reasoning !== "string" || !row.reasoning.trim() || typeof row.caution !== "string" || !row.caution.trim() || !Array.isArray(row.evidence)) return undefined;
  const evidence = row.evidence.flatMap(item => item && typeof item.japanese === "string" && typeof item.why === "string" ? [{ japanese: item.japanese, why: item.why }] : []);
  if (!evidence.length) return undefined;
  return { evidence, reasoning: row.reasoning, caution: row.caution, optionAnalysis: validOptionNotes(row.optionAnalysis), grammar: validNotes(row.grammar), vocabulary: validNotes(row.vocabulary), transcript: validTranscript(row.transcript) };
}
type Props = {
  paperId: string;
  index: number;
  part: string;
  runId?: string;
  submitted: boolean;
  listening: boolean;
  answer: number;
  options: string[];
  available?: ReviewAvailable;
  enhanced?: boolean;
  pilot?: boolean;
  sample?: boolean;
  showKana?: boolean;
  playSegment?: AudioSegmentPlayer;
};
export function QuestionReview({ paperId, index, part, runId, submitted, listening, answer, options, available, enhanced = false, pilot = false, sample = false, showKana = false, playSegment }: Props) {
  const [open, setOpen] = useState<Partial<Record<Field | "answer", boolean>>>({});
  const [detail, setDetail] = useState<ReviewDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const cached = useRef<ReviewDetail | null>(null);
  const inFlight = useRef(false);
  const allowed = canRevealReview(part, submitted);
  const unified = sample || available?.studyV2 === true;
  async function load() {
    if (!allowed || cached.current || inFlight.current) return;
    inFlight.current = true; setLoading(true); setFailed(false);
    try {
      const { data, error } = await createClient().rpc("jp_private_paper_question_review", { p_paper: paperId, p_index: index, p_part: part, p_run: runId ?? null });
      if (error || !data || typeof data !== "object" || Array.isArray(data)) throw new Error("Review unavailable");
      const next: ReviewDetail = {};
      for (const field of ["explanation", "script", "translation", "source"] as const) {
        if (typeof data[field] === "string") next[field] = data[field];
      }
      if (enhanced) {
        next.optionAnalysis = validOptionNotes(data.optionAnalysis);
        next.grammar = validNotes(data.grammar);
        next.vocabulary = validNotes(data.vocabulary);
        next.transcript = validTranscript(data.transcript);
      }
      if (available?.studyV2) next.studyV2 = validStructuredStudy(data.studyV2);
      cached.current = next; setDetail(next);
    } catch { setFailed(true); }
    finally { inFlight.current = false; setLoading(false); }
  }
  const fields = availableReviewFields(available, listening, enhanced);
  function toggle(field: Field | "answer") {
    const opening = !open[field];
    setOpen(old => ({ ...old, [field]: !old[field] }));
    if (opening && (field !== "answer" || unified)) void load();
  }
  function heading(field: Field | "answer", label: string) {
    return <button type="button" aria-expanded={!!open[field]} onClick={() => toggle(field)} className="flex min-h-10 w-full items-center justify-between gap-2 py-1 text-left text-sm font-semibold">
      <span>{label}</span><span aria-hidden="true" className="text-muted">{open[field] ? "⌃" : "⌄"}</span>
    </button>;
  }
  const sampleExplanation = sample ? n4SampleExplanations[index] : undefined;
  const sampleOptions = sampleExplanation?.options.map((explanation, index) => ({ ...detail?.optionAnalysis?.find(item => item.index === index), index, explanation, label: sampleExplanation.labels[index] }));
  const structured = sampleExplanation ?? detail?.studyV2;
  const structuredOptions: OptionNote[] | undefined = sampleOptions ?? detail?.studyV2?.optionAnalysis ?? detail?.optionAnalysis;
  const resolvedAnswer = reviewOptionText(options, answer, structuredOptions);
  const structuredTranscript = detail?.studyV2?.transcript?.length ? detail.studyV2.transcript : detail?.transcript;
  const sampleStudy = sample ? n4SampleStudyNotes[index] : undefined;
  const grammar = mergeStudyNotes(detail?.grammar, sampleStudy?.grammar ?? detail?.studyV2?.grammar);
  const vocabulary = mergeStudyNotes(detail?.vocabulary, sampleStudy?.vocabulary ?? detail?.studyV2?.vocabulary);
  const parentTokens = useContext(PaperFuriganaTokens);
  const reviewTokens = useFuriganaTokens(paperId, showKana && allowed && (open.answer || Object.values(open).some(Boolean)), [
    ...(structured?.evidence.flatMap(item => [item.japanese, ...item.why.split(reviewEmphasisPattern).map(part => part.replace(/^\*\*|\*\*$/g, ""))]) ?? []),
    ...(structured?.reasoning || detail?.explanation || "").split(reviewEmphasisPattern).map(part => part.replace(/^\*\*|\*\*$/g, "")),
    ...(structured?.caution || "").split(reviewEmphasisPattern).map(part => part.replace(/^\*\*|\*\*$/g, "")),
    detail?.explanation, detail?.script, sourceLines(detail?.script).join("\n"), ...sourceLines(detail?.script),
    structuredTranscript?.map(line => line.furiganaText || line.japanese).join("\n"),
    ...(structuredTranscript?.map(line => line.furiganaText || line.japanese) ?? []),
    resolvedAnswer, ...(structuredOptions || []).map(item => item.japanese),
    ...(structuredOptions || []).flatMap(item =>
      (item.explanation || "").replace(/^(?:Đúng|Sai)\.\s*/, "").split(emphasisPattern)),
    ...[...grammar, ...vocabulary].flatMap(item => [item.term, item.meaning, item.note, item.example]),
  ]);
  const tokens = { ...parentTokens, ...reviewTokens };
  if (!allowed) return null;
  if (unified) return <PaperFuriganaTokens.Provider value={tokens}><div className="mt-2 border-t border-border">
    {heading("answer", "Đáp án và giải thích")}
    {open.answer && <div className="space-y-3 pb-3 text-sm leading-relaxed">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 dark:border-emerald-800 dark:bg-emerald-950/40">
      <p className="min-w-0 break-words font-semibold text-emerald-800 dark:text-emerald-200">
        Đáp án {answer + 1}{resolvedAnswer && resolvedAnswer !== String(answer + 1) && <> — <FuriganaText value={resolvedAnswer} show={showKana} /></>}
      </p>
      </div>
      {loading ? <p role="status" className="text-muted">Đang tải…</p> : failed
        ? <button type="button" className="text-accent" onClick={() => void load()}>Chưa tải được. Thử lại</button>
        : <>
          {structured && <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-900 dark:bg-amber-950/25">
            <h3 className="font-semibold">Căn cứ chọn đáp án</h3>
            <ul className="mt-2 space-y-2">
              {structured.evidence.map(({ japanese, why }) => <li key={japanese}>
                <strong lang="ja" className="rounded bg-amber-100 px-1 text-amber-950 dark:bg-amber-900 dark:text-amber-100"><FuriganaText value={japanese} show={showKana} /></strong>
                <div className="mt-0.5"><HighlightedExplanation text={why} showKana={showKana} /></div>
              </li>)}
            </ul>
          </div>}
          {(structured?.reasoning || detail?.explanation) && <div className="space-y-1">
            <h3 className="font-semibold">Cách suy luận</h3>
            <HighlightedExplanation showKana={showKana} text={structured?.reasoning || detail?.explanation || ""} />
            {structured?.caution && <aside className="mt-2 rounded-lg border-l-2 border-amber-400 bg-amber-50 px-3 py-2 dark:bg-amber-950/25">
              <h4 className="mb-0.5 text-xs font-semibold text-amber-900 dark:text-amber-200">Chú ý</h4>
              <HighlightedExplanation showKana={showKana} text={structured.caution} />
            </aside>}
          </div>}
          {!!structuredOptions?.length && <div className="space-y-1">
            <h3 className="font-semibold">Phân tích từng lựa chọn</h3>
            <OptionAnalysis items={structuredOptions || []} options={options} correct={answer} showKana={showKana} showVerdict />
          </div>}
          {listening ? detail && <FullDialogue {...detail} transcript={structuredTranscript} showKana={showKana} /> : detail?.translation && <details className="rounded-xl border border-border px-3 py-2">
            <summary className="cursor-pointer font-semibold">Xem bản dịch</summary>
            <p lang="vi" className="mt-2 whitespace-pre-wrap break-words">{detail.translation}</p>
          </details>}
          {!!grammar.length && <details className="rounded-xl border border-border px-3 py-2">
            <summary className="mb-2 cursor-pointer font-semibold">Ngữ pháp liên quan</summary>
            <GrammarNotes showKana={showKana} items={grammar} />
          </details>}
          {!!vocabulary.length && <details className="rounded-xl border border-border px-3 py-2">
            <summary className="mb-2 cursor-pointer font-semibold">Từ vựng liên quan</summary>
            <VocabularyNotes showKana={showKana} items={vocabulary} />
          </details>}
        </>}
    </div>}
  </div></PaperFuriganaTokens.Provider>;
  return <PaperFuriganaTokens.Provider value={tokens}><div className="mt-2 divide-y divide-border border-t border-border">
    {pilot && <p className="py-2 text-xs font-semibold text-accent">Bản mẫu học sâu · N4 7/2013</p>}
    <div>{heading("answer", "Xem đáp án")}{open.answer && <p className="pb-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">Đáp án {answer + 1}{options[answer] && options[answer] !== String(answer + 1) && <> — <FuriganaText value={options[answer]} show={showKana} /></>}</p>}</div>
    {fields.map(field => <div key={field}>
      {heading(field, labels[field])}
      {open[field] && <div className="space-y-2 pb-3 text-sm leading-relaxed">
        {loading ? <p role="status" className="text-muted">Đang tải…</p> : failed ? <button type="button" className="text-accent" onClick={() => void load()}>Chưa tải được. Thử lại</button> : <>
          {field === "explanation" && <p className="whitespace-pre-wrap break-words"><FuriganaText value={detail?.explanation || "Chưa có nội dung."} show={showKana} /></p>}
          {field === "script" && enhanced && listening && (detail?.script || detail?.transcript?.length)
            ? <N5Dialogue script={detail.script || ""} translation={detail.translation} transcript={detail.transcript} playSegment={playSegment} showKana={showKana} />
            : field === "script" && <p lang="ja" className="whitespace-pre-wrap break-words"><FuriganaText value={detail?.script || "Chưa có nội dung."} show={showKana} /></p>}
          {field === "translation" && <p lang="vi" className="whitespace-pre-wrap break-words">{detail?.translation || detail?.transcript?.map(line => line.translation).filter(Boolean).join("\n") || "Chưa có nội dung."}</p>}
          {field === "optionAnalysis" && <OptionAnalysis items={detail?.optionAnalysis || []} options={options} correct={pilot ? answer : undefined} showKana={showKana} />}
          {field === "grammar" && <GrammarNotes showKana={showKana} items={grammar} />}
          {field === "vocabulary" && <VocabularyNotes showKana={showKana} items={vocabulary} />}
          {detail?.source && <p className="text-xs text-muted">Nguồn: {detail.source}</p>}
        </>}
      </div>}
    </div>)}
  </div></PaperFuriganaTokens.Provider>;
}
