"use client";
import { useRef, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";

type Field = "explanation" | "script" | "translation" | "furigana" | "optionAnalysis" | "grammar" | "vocabulary";
export type ReviewAvailable = Partial<Record<Field, boolean>>;
type StudyNote = { term: string; reading?: string; meaning?: string; note?: string; example?: string };
type OptionNote = { index: number; translation?: string; explanation?: string };
type TranscriptLine = { japanese: string; translation?: string; furiganaText?: string; startMs?: number; endMs?: number };
type FuriganaDetail = { prompt?: string; passage?: string; options?: string[] };
export type ReviewDetail = Partial<Record<"explanation" | "script" | "translation" | "source", string>> & {
  furigana?: FuriganaDetail;
  optionAnalysis?: OptionNote[];
  grammar?: StudyNote[];
  vocabulary?: StudyNote[];
  transcript?: TranscriptLine[];
};
export type AudioSegmentPlayer = (startMs: number, endMs: number) => void;

const labels: Record<Field, string> = {
  explanation: "Xem giải thích",
  script: "Xem lời thoại",
  translation: "Xem bản dịch",
  furigana: "Hiện furigana",
  optionAnalysis: "Phân tích từng lựa chọn",
  grammar: "Ngữ pháp trọng điểm",
  vocabulary: "Từ vựng trọng điểm",
};

export function canRevealReview(part: string, submitted: boolean) {
  return !part.startsWith("mock_") || submitted;
}
export function availableReviewFields(available: ReviewAvailable | undefined, listening: boolean, enhanced = false): Field[] {
  const base: Field[] = listening ? ["explanation", "script", "translation"] : ["explanation", "translation"];
  const fields: Field[] = enhanced ? [...base, "furigana", "optionAnalysis", "grammar", "vocabulary"] : base;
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
export function N5Dialogue({ script, translation, transcript, playSegment }: {
  script: string;
  translation?: string;
  transcript?: TranscriptLine[];
  playSegment?: AudioSegmentPlayer;
}) {
  const rows: DialogueRow[] = transcript?.length
    ? transcript
    : dialogueRows(script, translation);
  const paired = rows.length > 0 && rows.some(row => !!row.vietnamese || !!row.translation);
  const hasKana = rows.some(row => !!row.furiganaText?.includes("⟦") || row.japanese.includes("⟦"));
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [showTranslation, setShowTranslation] = useState(false);
  const [showKana, setShowKana] = useState(false);
  const all = rows.length > 0 && rows.every((_, i) => revealed[i]);
  return <div className="space-y-2">
    <div className="flex flex-wrap gap-1.5">
      <button type="button" onClick={() => setRevealed(all ? {} : Object.fromEntries(rows.map((_, i) => [i, true])))} aria-pressed={all} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{all ? "Ẩn tất cả" : "Hiện tất cả"}</button>
      {paired && <button type="button" aria-pressed={showTranslation} onClick={() => setShowTranslation(old => !old)} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{showTranslation ? "Ẩn dịch" : "Hiện dịch"}</button>}
      {hasKana && <button type="button" aria-pressed={showKana} onClick={() => setShowKana(old => !old)} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{showKana ? "Ẩn furigana" : "Hiện furigana"}</button>}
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
function StudyNotes({ items }: { items: StudyNote[] }) {
  if (!items.length) return null;
  return <div className="space-y-2">
    {items.map((item, i) => <div key={i} className="rounded-lg border border-border px-3 py-2">
      <p lang="ja" className="font-semibold">{item.term}{item.reading ? <span className="ml-2 text-xs font-normal text-muted">{item.reading}</span> : null}</p>
      {item.meaning && <p className="text-sm">{item.meaning}</p>}
      {item.note && <p className="text-xs text-muted">{item.note}</p>}
      {item.example && <p className="whitespace-pre-wrap text-sm">{item.example}</p>}
    </div>)}
  </div>;
}
function OptionAnalysis({ items, options }: { items: OptionNote[]; options: string[] }) {
  if (!items.length) return null;
  return <div className="space-y-2">
    {items.filter(item => Number.isInteger(item.index) && item.index >= 0 && item.index < options.length).map(item => <div key={item.index} className="rounded-lg border border-border px-3 py-2">
      <p lang="ja" className="font-semibold">{item.index + 1}. {options[item.index]}</p>
      {item.translation && <p className="text-sm text-muted">{item.translation}</p>}
      {item.explanation && <p className="mt-1 text-sm">{item.explanation}</p>}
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
      translation: typeof row.translation === "string" ? row.translation : undefined,
      explanation: typeof row.explanation === "string" ? row.explanation : undefined,
    }];
  });
}
function validFurigana(value: unknown): FuriganaDetail | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const row = value as Record<string, unknown>;
  const options = Array.isArray(row.options) ? row.options.filter((item): item is string => typeof item === "string") : undefined;
  const result = {
    prompt: typeof row.prompt === "string" ? row.prompt : undefined,
    passage: typeof row.passage === "string" ? row.passage : undefined,
    options,
  };
  return result.prompt || result.passage || result.options?.length ? result : undefined;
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
  playSegment?: AudioSegmentPlayer;
};
export function QuestionReview({ paperId, index, part, runId, submitted, listening, answer, options, available, enhanced = false, playSegment }: Props) {
  const [open, setOpen] = useState<Partial<Record<Field | "answer", boolean>>>({});
  const [detail, setDetail] = useState<ReviewDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const cached = useRef<ReviewDetail | null>(null);
  const inFlight = useRef(false);
  const allowed = canRevealReview(part, submitted);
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
        next.furigana = validFurigana(data.furigana);
      }
      cached.current = next; setDetail(next);
    } catch { setFailed(true); }
    finally { inFlight.current = false; setLoading(false); }
  }
  if (!allowed) return null;
  const fields = availableReviewFields(available, listening, enhanced);
  function toggle(field: Field | "answer") {
    const opening = !open[field];
    setOpen(old => ({ ...old, [field]: !old[field] }));
    if (opening && field !== "answer") void load();
  }
  function heading(field: Field | "answer", label: string) {
    return <button type="button" aria-expanded={!!open[field]} onClick={() => toggle(field)} className="flex min-h-10 w-full items-center justify-between gap-2 py-1 text-left text-sm font-semibold">
      <span>{label}</span><span aria-hidden="true" className="text-muted">{open[field] ? "⌃" : "⌄"}</span>
    </button>;
  }
  const furiganaPrompt = detail?.furigana?.prompt;
  const furiganaPassage = detail?.furigana?.passage;
  const furiganaOptions = detail?.furigana?.options;
  return <div className="mt-2 divide-y divide-border border-t border-border">
    <div>{heading("answer", "Xem đáp án")}{open.answer && <p className="pb-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">Đáp án {answer + 1}{options[answer] === String(answer + 1) ? "" : " — " + options[answer]}</p>}</div>
    {fields.map(field => <div key={field}>
      {heading(field, labels[field])}
      {open[field] && <div className="space-y-2 pb-3 text-sm leading-relaxed">
        {loading ? <p role="status" className="text-muted">Đang tải…</p> : failed ? <button type="button" className="text-accent" onClick={() => void load()}>Chưa tải được. Thử lại</button> : <>
          {field === "explanation" && <p className="whitespace-pre-wrap break-words">{detail?.explanation || "Chưa có nội dung."}</p>}
          {field === "script" && enhanced && listening && (detail?.script || detail?.transcript?.length)
            ? <N5Dialogue script={detail.script || ""} translation={detail.translation} transcript={detail.transcript} playSegment={playSegment} />
            : field === "script" && <p lang="ja" className="whitespace-pre-wrap break-words">{detail?.script || "Chưa có nội dung."}</p>}
          {field === "translation" && <p lang="vi" className="whitespace-pre-wrap break-words">{detail?.translation || detail?.transcript?.map(line => line.translation).filter(Boolean).join("\n") || "Chưa có nội dung."}</p>}
          {field === "furigana" && <div className="space-y-2">
            {furiganaPrompt && <p lang="ja" className="whitespace-pre-wrap"><FuriganaText value={furiganaPrompt} show /></p>}
            {furiganaPassage && <p lang="ja" className="whitespace-pre-wrap"><FuriganaText value={furiganaPassage} show /></p>}
            {furiganaOptions?.map((option, i) => <p key={i} lang="ja"><FuriganaText value={option} show /></p>)}
          </div>}
          {field === "optionAnalysis" && <OptionAnalysis items={detail?.optionAnalysis || []} options={options} />}
          {field === "grammar" && <StudyNotes items={detail?.grammar || []} />}
          {field === "vocabulary" && <StudyNotes items={detail?.vocabulary || []} />}
          {detail?.source && <p className="text-xs text-muted">Nguồn: {detail.source}</p>}
        </>}
      </div>}
    </div>)}
  </div>;
}
