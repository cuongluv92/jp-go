"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { n5TranslationLessons, type N5TranslationLesson } from "@/lib/data/n5-translation-lessons";
import { n5ReadingReviews } from "@/lib/data/n5-reading-reviews";

type Mode = "write" | "read" | "test";
type Scope = "one" | "group" | "all";
type PrintKind = "questions" | "answers" | "both";
type Review = (typeof n5ReadingReviews)[number];
function passageText(lesson: N5TranslationLesson, read: boolean) {
  const lines = lesson.pairs.map(p => read ? p.jp : p.vi);
  return lines.join(lines.some(line => /^[AB][：:]/.test(line)) ? "\n" : read ? "" : " ");
}
function reviewText(text: string) {
  return text.replace(/([^\n])([AB]：)/g, "$1\n$2");
}
const groupStart = (n: number) => Math.floor((n - 1) / 5) * 5 + 1;
const groupEnd = (n: number) => Math.min(groupStart(n) + 4, n5TranslationLessons.length);
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const control = "rounded-lg border border-border bg-surface px-3 py-2 text-sm";
const printCss = `
#n5-print-root { display: none; }
@media print {
  @page { size: A4 portrait; margin: 14mm; }
  html, body { width: auto !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; background: white !important; color: black !important; overflow: visible !important; }
  body > *:not(#n5-print-root) { display: none !important; }
  #n5-print-root { display: block !important; position: static !important; width: auto !important; color: black !important; background: white !important; font-family: Arial, "Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif; font-size: 11.5pt; line-height: 1.55; }
  #n5-print-root * { box-sizing: border-box; color: black !important; }
  #n5-print-root .n5-paper { break-after: page; page-break-after: always; }
  #n5-print-root .n5-paper:last-child { break-after: auto; page-break-after: auto; }
  #n5-print-root h1 { font-size: 18pt; text-align: center; margin: 0 0 2mm; line-height: 1.3; font-weight: 700; }
  #n5-print-root h2 { font-size: 12pt; font-weight: 700; margin: 6mm 0 2mm; }
  #n5-print-root .n5-center { text-align: center; }
  #n5-print-root .n5-meta { display: flex; justify-content: space-between; border-bottom: 1px solid #555; padding: 2mm 0; margin-bottom: 5mm; font-size: 10pt; }
  #n5-print-root .n5-vocab { display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 5mm; }
  #n5-print-root .n5-passage { white-space: pre-wrap; overflow-wrap: anywhere; }
  #n5-print-root .n5-lines { margin: 3mm 0 5mm; break-inside: avoid; }
  #n5-print-root .n5-line { height: 11mm; border-bottom: 1px dotted #777; }
  #n5-print-root .n5-answer { margin: 4mm 0; break-inside: avoid; }
  #n5-print-root p { margin: 2mm 0; }
}
`;

function PrintLesson({ lesson, mode, answers, vocab, grammar }: {
  lesson: N5TranslationLesson; mode: Mode; answers: boolean; vocab: boolean; grammar: boolean;
}) {
  const read = mode === "read";
  return <section className="n5-paper">
    <div className="n5-meta"><span>JP-GO · JLPT N5</span><span>{answers ? "Đáp án tham khảo" : "Họ tên: __________________   Ngày: __________"}</span></div>
    <h1>Bài {lesson.number}: {lesson.title}</h1>
    <p className="n5-center" lang="ja">{lesson.titleJp}</p>
    <h2>{read ? "Đoạn văn tiếng Nhật" : "Đoạn văn tiếng Việt"}</h2>
    <p className="n5-passage" lang={read ? "ja" : "vi"}>{passageText(lesson, read)}</p>
    {vocab && mode !== "test" && <><h2>Từ vựng gợi ý</h2><div className="n5-vocab">{lesson.vocab.map(v => <span key={v}>{v}</span>)}</div></>}
    {grammar && mode !== "test" && <><h2>Ngữ pháp trọng tâm</h2><p>{lesson.pattern} · {lesson.meaning}</p></>}
    <h2>{answers ? "Bản dịch tham khảo" : "Bài dịch của bạn"}</h2>
    {lesson.pairs.map((p, i) => answers
      ? <div className="n5-answer" key={i}><strong>{i + 1}.</strong> <span lang={read ? "vi" : "ja"}>{read ? p.vi : p.jp}</span></div>
      : <div className="n5-lines" key={i}><div className="n5-line">{i + 1}.</div><div className="n5-line" /></div>)}
    {answers && <p>Có thể có nhiều bản dịch đúng. Hãy đối chiếu ý nghĩa, trợ từ, cách chia và mẫu ngữ pháp trọng tâm, không cần giống từng chữ.</p>}
  </section>;
}

function PrintReview({ review, answers }: { review: Review; answers: boolean }) {
  return <section className="n5-paper">
    <div className="n5-meta"><span>JP-GO · Đọc hiểu N5</span><span>{answers ? "Đáp án tham khảo" : "Ngày: __________"}</span></div>
    <h1>Ôn tập bài {review.start}–{groupEnd(review.start)}: {review.title}</h1>
    <p className="n5-center" lang="ja">{review.titleJp}</p>
    <h2>Đọc đoạn văn</h2><p lang="ja" className="n5-passage">{reviewText(review.passage)}</p>
    <h2>Câu hỏi</h2>
    {review.questions.map((q, i) => <div key={q.q} className="n5-answer"><p lang="ja">{i + 1}. {q.q}</p>{answers ? <p lang="ja">{q.a}</p> : <div className="n5-line" />}</div>)}
  </section>;
}

function ReadingReview({ review }: { review: Review }) {
  const [show, setShow] = useState(false);
  return <section className="mt-4 rounded-xl border border-border bg-surface p-4">
    <h3 className="font-semibold">Đọc hiểu tổng hợp · Bài {review.start}–{groupEnd(review.start)}</h3>
    <p className="mt-1 text-sm text-muted">{review.title} · {review.titleJp}</p>
    <p lang="ja" className="mt-3 whitespace-pre-line font-jp text-base leading-relaxed">{reviewText(review.passage)}</p>
    {review.questions.map((q, i) => <div key={q.q} className="mt-3"><label className="block text-sm font-jp" lang="ja">{i + 1}. {q.q}<textarea className="mt-1 block w-full rounded-lg border border-border bg-surface p-2" rows={2} aria-label={q.q} /></label>{show && <p className="mt-1 font-jp text-sm text-accent" lang="ja">{q.a}</p>}</div>)}
    <button type="button" className={control + " mt-3"} onClick={() => setShow(v => !v)}>{show ? "Ẩn đáp án" : "Hiện đáp án đọc hiểu"}</button>
  </section>;
}

export function N5TranslationPractice({ lesson, meaning, workbook = false }: { lesson: N5TranslationLesson; meaning?: string; workbook?: boolean }) {
  const [mode, setMode] = useState<Mode>("write");
  const [vocab, setVocab] = useState(true);
  const [grammar, setGrammar] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  const [scope, setScope] = useState<Scope>("one");
  const [printKind, setPrintKind] = useState<PrintKind>("questions");
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [drafts, setDrafts] = useState<Record<Mode, string[]>>({ write: ["","","",""], read: ["","","",""], test: ["","","",""] });
  const read = mode === "read";
  const printable = scope === "all" ? n5TranslationLessons : scope === "group" ? n5TranslationLessons.slice(groupStart(lesson.number) - 1, groupEnd(lesson.number)) : [lesson];
  const review = n5ReadingReviews.find(r => groupEnd(r.start) === lesson.number);
  const answerModes = printKind === "both" ? [false, true] : [printKind === "answers"];
  return <section className="rounded-2xl border border-border bg-surface p-4">
    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">Bài {lesson.number}: {lesson.title}</h3>{!workbook && <Link href="/grammar/translation" className="text-xs font-semibold text-accent">Sổ luyện dịch N5 →</Link>}</div>
    <p className="font-jp text-sm text-muted" lang="ja">{lesson.titleJp}</p>
    <div className="my-4 flex flex-wrap gap-2" aria-label="Chế độ luyện tập">
      {([["write","Luyện viết"],["read","Luyện đọc"],["test","Kiểm tra"]] as const).map(([value,label]) => <button type="button" key={value} aria-pressed={mode === value} onClick={() => {setMode(value);setShowAnswers(false);}} className={control + (mode === value ? " border-accent text-accent font-semibold" : "")}>{label}</button>)}
    </div>
    <h4 className="font-semibold text-sm">{read ? "Đoạn văn tiếng Nhật" : "Đoạn văn tiếng Việt"}</h4>
    <p lang={read ? "ja" : "vi"} className={"mt-2 whitespace-pre-line leading-relaxed " + (read ? "font-jp text-base" : "text-sm")}>{passageText(lesson, read)}</p>
    {mode !== "test" && <div className="mt-4 space-y-3">
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Từ vựng gợi ý</label>
      {vocab && <ul className="grid gap-1 sm:grid-cols-2 text-sm">{lesson.vocab.map(v => <li key={v}>{v}</li>)}</ul>}
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={grammar} onChange={e => setGrammar(e.target.checked)} /> Ngữ pháp trọng tâm</label>
      {grammar && <p className="text-sm"><span className="font-jp font-semibold">{lesson.pattern}</span><span> · {meaning ?? lesson.meaning}</span></p>}
    </div>}
    <h4 className="mt-5 text-sm font-semibold">Bài dịch của bạn</h4>
    {lesson.pairs.map((p,i) => <div key={i} className="mt-2">
      <label className="block text-xs text-muted">Câu {i+1}<textarea rows={2} value={drafts[mode][i]} onChange={e => {const v=e.target.value;setDrafts(prev => ({...prev,[mode]:prev[mode].map((s,j)=>i===j?v:s)}));}} className="mt-1 block w-full rounded-lg border border-border bg-surface p-2 text-sm text-foreground" lang={read ? "vi" : "ja"} /></label>
      {showAnswers && <p className="mt-1 text-sm text-accent" lang={read ? "vi" : "ja"}>{read ? p.vi : p.jp}</p>}
    </div>)}
    <button type="button" className={control + " mt-3 font-semibold text-accent"} onClick={() => setShowAnswers(v => !v)}>{showAnswers ? "Ẩn đáp án" : "Hiện đáp án tham khảo"}</button>
    {showAnswers && <p className="mt-2 text-xs text-muted">Tự đối chiếu ý nghĩa, trợ từ, cách chia và mẫu trọng tâm. Không chấm sai chỉ vì khác câu mẫu; chưa có chấm tự động.</p>}
    {review && <ReadingReview key={review.start} review={review}/>}
    <div className="mt-5 border-t border-border pt-4">
      <h4 className="text-sm font-semibold">In A4 / Lưu PDF</h4>
      <p className="mt-1 text-xs text-muted">Bản đề có dòng kẻ viết tay, mỗi bài một trang; có thể in riêng đáp án. Chế độ Kiểm tra tự ẩn gợi ý.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="text-xs">Phạm vi<select className={control + " mt-1 block w-full"} value={scope} onChange={e => setScope(e.target.value as Scope)}><option value="one">Bài hiện tại</option><option value="group">Nhóm {groupStart(lesson.number)}–{groupEnd(lesson.number)}</option><option value="all">Toàn bộ {n5TranslationLessons.length} bài N5</option></select></label>
        <label className="text-xs">Nội dung<select className={control + " mt-1 block w-full"} value={printKind} onChange={e => setPrintKind(e.target.value as PrintKind)}><option value="questions">Chỉ in đề</option><option value="answers">Chỉ in đáp án</option><option value="both">Đề trước, đáp án sau</option></select></label>
      </div>
      <button type="button" disabled={!mounted} onClick={() => window.print()} className="mt-3 w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-50">In A4 / Lưu PDF</button>
    </div>
    {mounted && createPortal(<div id="n5-print-root"><style>{printCss}</style>{answerModes.flatMap(answers => printable.flatMap(l => {
      const r = n5ReadingReviews.find(v => groupEnd(v.start) === l.number);
      return [<PrintLesson key={String(answers)+l.id} lesson={l} mode={mode} answers={answers} vocab={vocab} grammar={grammar} />, ...(r ? [<PrintReview key={String(answers)+"review"+r.start} review={r} answers={answers}/>] : [])];
    }))}</div>, document.body)}
  </section>;
}

export function N5TranslationWorkbook() {
  const [number, setNumber] = useState(1);
  const lesson = n5TranslationLessons[number - 1];
  return <div className="flex flex-col gap-4">
    <Link href="/grammar?level=N5" className="text-xs font-semibold text-accent">← Ngữ pháp N5</Link>
    <h1 className="text-xl font-bold">Sổ luyện dịch N5</h1>
    <p className="text-sm text-muted">{n5TranslationLessons.length} bài · {n5TranslationLessons.length * 4} câu · {n5ReadingReviews.length} bài đọc hiểu tổng hợp</p>
    <label className="text-sm font-semibold">Chọn bài<select value={number} onChange={e => setNumber(Number(e.target.value))} className={control + " mt-1 block w-full"}>{n5TranslationLessons.map(l => <option key={l.id} value={l.number}>{l.number}. {l.title} · {l.pattern}</option>)}</select></label>
    <div className="flex justify-between gap-2">
      <button type="button" className={control} disabled={number===1} onClick={()=>setNumber(n=>n-1)}>← Bài trước</button>
      <Link href={"/grammar/"+lesson.id} className={control + " text-accent"}>Lý thuyết</Link>
      <button type="button" className={control} disabled={number===n5TranslationLessons.length} onClick={()=>setNumber(n=>n+1)}>Bài sau →</button>
    </div>
    <N5TranslationPractice key={lesson.id} lesson={lesson} workbook />
  </div>;
}
