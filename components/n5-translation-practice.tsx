"use client";
import {reviewGroupOrder,type ReviewShuffleScope} from "@/lib/review-print";
import {ReviewPrintControls,ReviewPrintSheet,reviewPrintCss} from "@/components/review-print";
import { StudyToolPanel } from "@/components/study-tool-panel";
import {AnswerInk} from "./ink-pad";

import { ReadingResults } from "@/components/reading-results";
import { ReadingEvidencePanel } from "@/components/reading-evidence-panel";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { JapaneseSentence } from "@/components/japanese-sentence";
import { SpeakingWorkshop } from "@/components/speaking-workshop";
import { TimedReadingPractice } from "@/components/timed-reading-practice";
import { passageText, reviewText, rubyParts, readingReviewTexts, type N5FuriganaMap } from "@/lib/data/n5-reading-text";
import { createPortal } from "react-dom";
import { validateWorkbookFurigana } from "@/lib/data/workbook-furigana";
import { n5TranslationLessons, type N5TranslationLesson } from "@/lib/data/n5-translation-lessons";
import { n5ReadingReviews } from "@/lib/data/n5-reading-reviews";
import { n4TranslationLessons } from "@/lib/data/n4-translation-lessons";
import { n4ReadingReviews } from "@/lib/data/n4-reading-reviews";
import { n5Conversations } from "@/lib/data/n5-conversations";
import { n4Conversations } from "@/lib/data/n4-conversations";
import type { ConversationLesson } from "@/lib/data/grammar-conversation-types";
import { speakJapanese, type JapaneseSpeechRate } from "@/lib/speech";
import { n3TranslationLessons } from "@/lib/data/n3-translation-lessons";
import { n3ReadingReviews } from "@/lib/data/n3-reading-reviews";
import { n3Conversations } from "@/lib/data/n3-conversations";
import { n2TranslationLessons } from "@/lib/data/n2-translation-lessons";
import { n2ReadingReviews } from "@/lib/data/n2-reading-reviews";
import { n2Conversations } from "@/lib/data/n2-conversations";
import { n1Conversations, n1ReadingReviews, n1TranslationLessons } from "@/lib/data/n1-workbook";

type WorkbookLevel = "N5" | "N4" | "N3" | "N2" | "N1";
const curriculum = { N5: { lessons: n5TranslationLessons, reviews: n5ReadingReviews, conversations: n5Conversations }, N4: { lessons: n4TranslationLessons, reviews: n4ReadingReviews, conversations: n4Conversations }, N3: { lessons: n3TranslationLessons, reviews: n3ReadingReviews, conversations: n3Conversations }, N2: { lessons: n2TranslationLessons, reviews: n2ReadingReviews, conversations: n2Conversations }, N1: { lessons: n1TranslationLessons, reviews: n1ReadingReviews, conversations: n1Conversations } };

type Mode = "write" | "read" | "conversation";
type TranslationMode = Exclude<Mode, "conversation">;
type Scope = "one" | "group" | "all";
type PrintKind = "questions" | "answers" | "both";
type Review = ReadingReview;
import { hasReadingChoices, isChoiceQuestion, type ReadingReview, type ReadingFormat } from "@/lib/data/reading-review-types";
const emptyTokens: N5FuriganaMap = {};
const cachedTokens: Partial<Record<WorkbookLevel,N5FuriganaMap>> = {};
const pendingTokens: Partial<Record<WorkbookLevel,Promise<N5FuriganaMap>>> = {};
function loadFurigana(level:WorkbookLevel) {
  const { lessons, reviews, conversations } = curriculum[level];
  if (cachedTokens[level]) return Promise.resolve(cachedTokens[level]);
  if (!pendingTokens[level]) pendingTokens[level] = fetch(`/api/grammar/${level.toLowerCase()}-furigana`).then(async response => {
    if (!response.ok) throw new Error("Không tải được furigana.");
    const data = await response.json() as N5FuriganaMap;
    const texts = [
      ...lessons.flatMap(l=>[l.titleJp,passageText(l,true),...l.pairs.map(p=>p.jp)]),
      ...reviews.flatMap(readingReviewTexts),
      ...conversations.flatMap(c=>c.turns.map(t=>t.jp)),
    ];
    if (!validateWorkbookFurigana(data,texts)) throw new Error("Dữ liệu furigana chưa đầy đủ hoặc token không hợp lệ.");
    cachedTokens[level] = data;
    return data;
  }).finally(() => { delete pendingTokens[level]; });
  return pendingTokens[level]!;
}

function PrintJapanese({ text, tokens, furigana }: { text: string; tokens: N5FuriganaMap; furigana: boolean }) {
  return <span lang="ja">{furigana ? rubyParts(text,tokens[text]).map(p => p.reading
    ? <ruby key={p.start}>{p.text}<rt>{p.reading}</rt></ruby>
    : <span key={p.start}>{p.text}</span>) : text}</span>;
}

function ReadJapanese({ text, tokens, className = "", compact = false, lookupEnabled = true }: { text: string; tokens: N5FuriganaMap; className?: string; compact?: boolean; lookupEnabled?: boolean }) {
  return <JapaneseSentence text={text} furiganaTokens={tokens[text]} workbookLookup compact={compact} lookupEnabled={lookupEnabled} className={"whitespace-pre-line " + className} />;
}

const groupSize = (level: WorkbookLevel) => level === "N1" ? 3 : 5;
const groupStart = (n: number, level: WorkbookLevel) => Math.floor((n - 1) / groupSize(level)) * groupSize(level) + 1;
const groupEnd = (n: number, level: WorkbookLevel) => Math.min(groupStart(n, level) + groupSize(level) - 1, curriculum[level].lessons.length);
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const control = "min-h-11 rounded-lg border border-border bg-surface px-3 py-2 text-sm";
const printCss = `
#n5-print-root { display: none; }
@media print {
  @page { size: A4 portrait; margin: 14mm; }
  html, body { display: block !important; position: static !important; width: auto !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; background: white !important; color: black !important; overflow: visible !important; }
  body > *:not(#n5-print-root) { display: none !important; }
  #n5-print-root { display: block !important; position: static !important; width: auto !important; color: black !important; background: white !important; font-family: Arial, "Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif; font-size: 11pt; line-height: 1.45; }
  #n5-print-root * { box-sizing: border-box; color: black !important; }
  #n5-print-root .n5-paper { display: block; width: 100%; break-after: page; page-break-after: always; }
  #n5-print-root .n5-paper:last-child { break-after: auto; page-break-after: auto; }
  #n5-print-root h1 { font-size: 16pt; text-align: center; margin: 0 0 2mm; line-height: 1.3; font-weight: 700; }
  #n5-print-root h2 { font-size: 12pt; font-weight: 700; margin: 4mm 0 1.5mm; }
  #n5-print-root .n5-center { text-align: center; }
  #n5-print-root .n5-meta { display: flex; justify-content: space-between; border-bottom: 1px solid #555; padding: 2mm 0; margin-bottom: 3mm; font-size: 9pt; flex-wrap: wrap; gap: 1mm 4mm; }
  #n5-print-root .n5-vocab { display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 5mm; }
  #n5-print-root .n5-passage { white-space: pre-wrap; overflow-wrap: anywhere; }
  #n5-print-root .n5-lines { margin: 1mm 0 2mm; break-inside: avoid; }
  #n5-print-root .n5-line { height: 9mm; border-bottom: 1px dotted #777; }
  #n5-print-root .n5-answer { margin: 2mm 0; break-inside: avoid; }
  #n5-print-root .n5-review-choice { margin: 1mm 0 1mm 4mm; break-inside: avoid; }
  #n5-print-root .n5-review-question { margin: 3mm 0; }
  #n5-print-root .n5-review-question > p:first-child { break-after: avoid; }
  #n5-print-root p { margin: 1.5mm 0; }
  #n5-print-root ruby { ruby-position: over; }
  #n5-print-root rt { font-size: 0.55em; line-height: 1; }
  #n5-print-root .n5-passage, #n5-print-root .n5-answer { overflow-wrap: anywhere; }
  #n5-print-root .n5-vocab span { min-width: 0; overflow-wrap: anywhere; }
  #n5-print-root .n5-paper { orphans: 2; widows: 2; }
  #n5-print-root .n2-writing .n5-line { height: 8mm; }
  #n5-print-root .n2-dialogue .n5-answer { margin: 1mm 0; }
  #n5-print-root .n2-dialogue p { margin: 1mm 0; }
  #n5-print-root .n4-paper .n5-line { height: 8mm; }
  #n5-print-root .n4-paper .n5-lines { margin: 0 0 1.5mm; }
  #n5-print-root .n4-paper.n4-long .n5-line { height: 7.5mm; }
  #n5-print-root .n4-paper.n4-long h2 { margin-top: 3mm; }
}
`;

function PrintLesson({ lesson, mode, answers, vocab, grammar, tokens, furigana, level }: {
  level: WorkbookLevel; lesson: N5TranslationLesson; mode: TranslationMode; answers: boolean; vocab: boolean; grammar: boolean; tokens: N5FuriganaMap; furigana: boolean;
}) {
  const read = mode === "read";
  if (level === "N3" || level === "N2") return <>
    <section className="n5-paper">
      <div className="n5-meta"><span>JP-GO · JLPT {level}</span><span>{answers ? "Đáp án tham khảo · Đề bài" : "Họ tên: __________________   Ngày: __________"}</span></div>
      <h1>Bài {lesson.number}: {lesson.title}</h1>
      <p className="n5-center"><PrintJapanese text={lesson.titleJp} tokens={tokens} furigana={furigana}/></p>
      <h2>{read?"Đoạn văn tiếng Nhật":"Đoạn văn tiếng Việt"}</h2>
      {lesson.pairs.map((p,i)=><div className="n5-answer" key={i}><strong>{i+1}.</strong> <span lang={read?"ja":"vi"}>{read?<PrintJapanese text={p.jp} tokens={tokens} furigana={furigana}/>:p.vi}</span></div>)}
      {vocab&&<><h2>Từ vựng gợi ý</h2><div className="n5-vocab">{lesson.vocab.map(v=><span key={v}>{v}</span>)}</div></>}
      {grammar&&<><h2>Ngữ pháp trọng tâm</h2><p>{lesson.pattern} · {lesson.meaning}</p></>}
    </section>
    <section className={`n5-paper ${level==="N2"?"n2-writing":""}`}>
      <div className="n5-meta"><span>JP-GO · JLPT {level}</span><span>Bài {lesson.number} · {answers?"Đáp án":"Bài làm"}</span></div>
      <h1>{answers?"Bản dịch tham khảo":"Bài dịch của bạn"}</h1>
      {lesson.pairs.map((p,i)=>answers?<div className="n5-answer" key={i}><strong>{i+1}.</strong> <span lang={read?"vi":"ja"}>{read?p.vi:<PrintJapanese text={p.jp} tokens={tokens} furigana={furigana}/>}</span></div>:<div className="n5-lines" key={i}><div className="n5-line">{i+1}.</div><div className="n5-line"/><div className="n5-line"/><div className="n5-line"/></div>)}
      {answers&&<p>Có thể có nhiều bản dịch đúng. Đối chiếu ý nghĩa, liên kết câu và mẫu ngữ pháp trọng tâm.</p>}
    </section>
  </>;
  return <section className={`n5-paper ${level === "N4" ? `n4-paper ${lesson.pairs.length >= 7 ? "n4-long" : ""}` : ""}`}>
    <div className="n5-meta"><span>JP-GO · JLPT {level}</span><span>{answers ? "Đáp án tham khảo" : "Họ tên: __________________   Ngày: __________"}</span></div>
    <h1>Bài {lesson.number}: {lesson.title}</h1>
    <p className="n5-center"><PrintJapanese text={lesson.titleJp} tokens={tokens} furigana={furigana} /></p>
    <h2>{read ? "Đoạn văn tiếng Nhật" : "Đoạn văn tiếng Việt"}</h2>
    <p className="n5-passage" lang={read ? "ja" : "vi"}>{read ? <PrintJapanese text={passageText(lesson,true)} tokens={tokens} furigana={furigana} /> : passageText(lesson,false)}</p>
    {vocab && <><h2>Từ vựng gợi ý</h2><div className="n5-vocab">{lesson.vocab.map(v => <span key={v}>{v}</span>)}</div></>}
    {grammar && <><h2>Ngữ pháp trọng tâm</h2><p>{lesson.pattern} · {lesson.meaning}</p></>}
    <h2>{answers ? "Bản dịch tham khảo" : "Bài dịch của bạn"}</h2>
    {lesson.pairs.map((p, i) => answers
      ? <div className="n5-answer" key={i}><strong>{i + 1}.</strong> <span lang={read ? "vi" : "ja"}>{read ? p.vi : <PrintJapanese text={p.jp} tokens={tokens} furigana={furigana} />}</span></div>
      : <div className="n5-lines" key={i}><div className="n5-line">{i + 1}.</div><div className="n5-line" /></div>)}
    {answers && <p>Có thể có nhiều bản dịch đúng. Hãy đối chiếu ý nghĩa, trợ từ, cách chia và mẫu ngữ pháp trọng tâm, không cần giống từng chữ.</p>}
  </section>;
}

function PrintConversation({ lesson, conversation, level, bilingual, tokens, furigana }: { lesson: N5TranslationLesson; conversation: ConversationLesson; level: WorkbookLevel; bilingual: boolean; tokens: N5FuriganaMap; furigana: boolean }) {
  return <section className={`n5-paper ${level==="N2"?"n2-dialogue":""}`}>
    <div className="n5-meta"><span>JP-GO · Giao tiếp {level}</span><span>{bilingual ? "Song ngữ" : "Tiếng Nhật"}</span></div>
    <h1>Bài {lesson.number}: {lesson.title}</h1>
    <p className="n5-center"><PrintJapanese text={lesson.titleJp} tokens={tokens} furigana={furigana}/></p>
    <h2>Ngữ pháp trọng tâm</h2><p>{lesson.pattern} · {lesson.meaning}</p>
    <h2>会話 · Hội thoại</h2>
    {conversation.turns.map((turn,i) => <div className="n5-answer" key={i}>
      <p><strong>{i%2===0?"A":"B"}.</strong> <PrintJapanese text={turn.jp} tokens={tokens} furigana={furigana}/></p>
      {bilingual && <p lang="vi">{turn.vi}</p>}
    </div>)}
    <h2>Ghi chú / luyện nói</h2><div className="n5-line"/><div className="n5-line"/>
  </section>;
}

function ConversationPractice({ conversation, tokens, lesson, openWorkshop = false }: { conversation: ConversationLesson; tokens: N5FuriganaMap; lesson: N5TranslationLesson; openWorkshop?: boolean }) {
  const [showTranslation,setShowTranslation] = useState(false);
  const [rate,setRate] = useState<JapaneseSpeechRate>(1);
  const [playing,setPlaying] = useState(false);
  const [audioError,setAudioError] = useState(false);
  const [workshop,setWorkshop] = useState(openWorkshop);
  const stop = useRef<(() => void) | null>(null);
  useEffect(()=>()=>{stop.current?.();},[]);
  function playAll() {
    if (playing) { stop.current?.(); setPlaying(false); return; }
    setAudioError(false);
    setPlaying(true);
    stop.current = speakJapanese(conversation.turns.map(t=>t.jp).join("\n"),{rate,onError:()=>setAudioError(true),onEnd:()=>setPlaying(false)});
  }
  return <div className="space-y-3">
    <h4 className="font-semibold text-sm">会話 · Hội thoại thực tế</h4>
    <div className="flex gap-2 flex-wrap"><button type="button" className={control} aria-pressed={!workshop} onClick={()=>setWorkshop(false)}>Học hội thoại</button><button type="button" className={control} aria-pressed={workshop} onClick={()=>{stop.current?.();setWorkshop(true);}}>Shadowing & đóng vai</button></div>
    {workshop?<SpeakingWorkshop conversation={conversation} tokens={tokens}/>:<>
    <p className="text-xs text-muted">Cùng chủ đề và mẫu ngữ pháp của bài, nhưng là tình huống nói chuyện riêng. Nghe từng lượt, đọc theo và thử đóng vai A hoặc B.</p>
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={control+" font-semibold text-accent"} onClick={playAll}>{playing?"■ Dừng":"🔊 Nghe toàn bộ"}</button>
      <select className={control} aria-label="Tốc độ nghe hội thoại" value={rate} onChange={e=>{stop.current?.();setRate(Number(e.target.value) as JapaneseSpeechRate);}}><option value={0.7}>0.7×</option><option value={1}>1×</option><option value={1.2}>1.2×</option></select>
      <button type="button" aria-pressed={showTranslation} className={control} onClick={()=>setShowTranslation(v=>!v)}>{showTranslation?"Ẩn bản dịch":"Hiện bản dịch"}</button>
    </div>
    {audioError && <p role="status" className="text-sm text-muted">Không phát được hội thoại. Kiểm tra giọng Nhật trên thiết bị rồi thử lại.</p>}
    {conversation.turns.map((turn,i)=><div key={i} className={"flex items-start gap-2 "+(i%2?"flex-row-reverse":"")}>
      <span className="shrink-0 rounded-full border border-border px-2 py-1 text-xs font-semibold">{i%2?"B":"A"}</span>
      <div className={"min-w-0 flex-1 rounded-xl border border-border p-3 "+(i%2?"bg-surface":"bg-accent-soft")}>
        <ReadJapanese text={turn.jp} tokens={tokens} className="text-base break-words"/>
        {showTranslation && <p lang="vi" className="mt-2 text-sm text-muted">{turn.vi}</p>}
      </div>
    </div>)}
    <p className="text-sm"><span className="font-semibold">Ngữ pháp trọng tâm: </span><span className="font-jp">{lesson.pattern}</span> · {lesson.meaning}</p>
    </>}
  </div>;
}

const choiceLetter = (i:number) => "ABCD"[i];

type PrintReadingItem={id:string;title:string;q:Review["questions"][number]};
export function PrintReview({ review, answers, tokens, furigana, level, format = "choice", reviewSeed, large=false, shuffleScope="page", rightQuestions }: { level: WorkbookLevel; review: Review; answers: boolean; tokens: N5FuriganaMap; furigana: boolean; format?: ReadingFormat; reviewSeed?:number; large?:boolean; shuffleScope?:ReviewShuffleScope; rightQuestions?:readonly PrintReadingItem[] }) {
  const multipleChoice = format === "choice" && hasReadingChoices(review);
  const showChoices=reviewSeed!==undefined&&shuffleScope==="all"?format==="choice":multipleChoice;
  const renderQuestion=(q:Review["questions"][number],i:number,showNumber=false)=><div key={i} className="n5-review-question">
      <p lang="ja">{showNumber&&<strong>{i+1}. </strong>}<PrintJapanese text={q.q} tokens={tokens} furigana={furigana}/></p>
      {showChoices&&isChoiceQuestion(q)?q.choices.map((c,k)=><div className="n5-review-choice" key={k}>
        <p lang="ja">{choiceLetter(k)}. <PrintJapanese text={c.jp} tokens={tokens} furigana={furigana}/>{answers&&k===q.correctIndex?" ✓":""}</p>
        {answers&&<p lang="vi">{c.vi} — {k===q.correctIndex?"Đúng":"Sai"}: {c.explanationVi}</p>}
      </div>):answers?<p lang="ja"><PrintJapanese text={q.a} tokens={tokens} furigana={furigana}/></p>:<div className="n5-lines"><div className="n5-line"/><div className="n5-line"/></div>}
      {answers&&q.questionVi&&<p lang="vi">Câu hỏi: {q.questionVi}</p>}
      {answers&&!showChoices&&isChoiceQuestion(q)&&<p lang="vi">{q.choices[q.correctIndex].vi} — {q.choices[q.correctIndex].explanationVi}</p>}
      {answers&&q.evidenceJp&&<p lang="ja">根拠: <PrintJapanese text={q.evidenceJp} tokens={tokens} furigana={furigana}/></p>}
    </div>;
  const reviewItem=(item:PrintReadingItem,i:number)=>({id:item.id,jp:<>{shuffleScope==="all"&&<p><strong>Bài đọc: {item.title}</strong></p>}{renderQuestion(item.q,i)}</>,vi:null});
  return <><section className="n5-paper">
    <div className="n5-meta"><span>JP-GO · Đọc hiểu {level} · {multipleChoice?"Trắc nghiệm":"Tự luận"}</span><span>{answers ? "Đáp án tham khảo" : "Ngày: __________"}</span></div>
    <h1>Ôn tập bài {review.start}–{groupEnd(review.start,level)}: {review.title}</h1>
    <p className="n5-center"><PrintJapanese text={review.titleJp} tokens={tokens} furigana={furigana}/></p>
    <h2>Đọc đoạn văn</h2><p lang="ja" className="n5-passage"><PrintJapanese text={reviewText(review.passage)} tokens={tokens} furigana={furigana}/></p>
    {answers && review.translationVi && <><h2>Bản dịch tiếng Việt</h2><p lang="vi" className="n5-passage">{review.translationVi}</p></>}
    {reviewSeed===undefined&&<h2>Câu hỏi</h2>}
    {reviewSeed===undefined&&review.questions.map((q,i)=>renderQuestion(q,i,true))}
  </section>{reviewSeed!==undefined&&<ReviewPrintSheet title={level+" · Đọc hiểu · "+review.title+(answers?" · Đáp án":" · Đề")} seed={reviewSeed} pageSize={4} fontPt={large?12:9.5} japanesePt={large?13:10.5} columns={[{key:"jp",label:"Câu hỏi",lang:"ja",weight:45}]} writeColumns={0} scope={shuffleScope} rightItems={rightQuestions?.map(reviewItem)} items={review.questions.map((q,i)=>reviewItem({id:String(review.start)+":"+i,title:review.title,q},i))}/>} </>;
}

type ReadingReviewProps = {level:WorkbookLevel;review:Review;tokens:N5FuriganaMap;format:ReadingFormat;onFormatChange:(format:ReadingFormat)=>void;timed?:boolean;onTimedChange?:(timed:boolean)=>void};
export function ReadingReview(props:ReadingReviewProps){
  const [localTimed,setLocalTimed]=useState(false);
  const timed=props.timed??localTimed;
  const setTimed=props.onTimedChange??setLocalTimed;
  return <div className="mt-4"><div className="flex flex-wrap gap-2"><button type="button" className={control} aria-pressed={!timed} onClick={()=>setTimed(false)}>Đọc hiểu luyện tập</button>{hasReadingChoices(props.review)&&<button type="button" className={control} aria-pressed={timed} onClick={()=>setTimed(true)}>Thi thử tính giờ</button>}</div>
    {timed?<TimedReadingPractice key={props.level+":"+props.review.start} review={props.review} tokens={props.tokens} level={props.level}/>:<ReadingReviewStudy {...props}/>}
  </div>;
}
function ReadingReviewStudy({review,tokens,level,format,onFormatChange}:ReadingReviewProps){
  const [show, setShow] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [selected,setSelected] = useState<Record<number,number>>({});
  const [submitted,setSubmitted] = useState(false);
  const [explaining, setExplaining] = useState<number | null>(null);
  const [studyMode,setStudyMode] = useState(true);
  const questionPrefix = useId()+"-reading-";
  const enriched=hasReadingChoices(review);
  const multipleChoice=enriched&&format==="choice";
  const revealed=multipleChoice?submitted:show;
  const lookupEnabled=studyMode||revealed;
  const allSelected=review.questions.every((_,i)=>selected[i]!==undefined);
  return <section className="mt-4 rounded-xl border border-border bg-surface p-4">
    <h3 className="font-semibold">Đọc hiểu tổng hợp · Bài {review.start}–{groupEnd(review.start,level)}</h3>
    <p className="mt-1 text-sm text-muted">{review.title}</p>
    <div className="mt-3 flex flex-wrap gap-2" aria-label="Chế độ đọc hiểu">
      {([["Học có hỗ trợ",true],["Tự kiểm tra",false]] as const).map(([label,value])=><button type="button" key={label} aria-pressed={studyMode===value} onClick={()=>{if(studyMode===value)return;setStudyMode(value);setSelected({});setSubmitted(false);setExplaining(null);setShow(false);setShowTranslation(false);}} className={control+(studyMode===value?" border-accent text-accent font-semibold":"")}>{label}</button>)}
    </div>
    {!studyMode&&!revealed&&<p className="mt-2 text-xs text-muted">Tra nghĩa và bản dịch được mở sau khi xem kết quả. Furigana và âm thanh vẫn có thể sử dụng.</p>}
    <ReadJapanese text={review.titleJp} tokens={tokens} lookupEnabled={lookupEnabled} compact className="text-sm"/>
    {enriched&&<div className="mt-3 flex flex-wrap gap-2" aria-label="Dạng câu hỏi đọc hiểu">
      {([["choice","Trắc nghiệm"],["written","Tự luận"]] as const).map(([value,label])=><button type="button" key={value} aria-pressed={format===value} onClick={()=>{if(format===value)return;onFormatChange(value);setShow(false);setSelected({});setSubmitted(false);setExplaining(null);setShowTranslation(false);}} className={control+(format===value?" border-accent text-accent font-semibold":"")}>{label}</button>)}
    </div>}
    <div className="mt-3"><ReadJapanese text={reviewText(review.passage)} tokens={tokens} lookupEnabled={lookupEnabled} className="text-base"/></div>
    {review.translationVi&&lookupEnabled&&<div className="mt-3">
      <button type="button" className={control} aria-expanded={showTranslation} onClick={()=>setShowTranslation(v=>!v)}>{showTranslation?"Ẩn bản dịch đoạn văn":"Hiện bản dịch đoạn văn"}</button>
      {showTranslation&&<p lang="vi" className="mt-2 whitespace-pre-line rounded-lg bg-accent-soft p-3 text-sm leading-relaxed">{review.translationVi}</p>}
    </div>}
    {multipleChoice && submitted && <div className="mt-4"><ReadingResults review={review} selected={selected} questionPrefix={questionPrefix} /></div>}
    {review.questions.map((q,i)=><div key={i} id={questionPrefix+i} tabIndex={-1} className="mt-4 scroll-mt-24 border-t border-border pt-3">
      <div className="text-xs font-semibold text-muted">Câu {i+1}</div>
      <ReadJapanese text={q.q} tokens={tokens} lookupEnabled={lookupEnabled} className="text-sm"/>
      {multipleChoice&&isChoiceQuestion(q)?<div role="group" aria-label={"Phương án câu "+(i+1)} className="mt-2 space-y-2">
        {q.choices.map((c,k)=>{
          const chosen=selected[i]===k, correct=k===q.correctIndex;
          return <div key={k} className={"rounded-lg border p-2 "+(submitted&&correct?"border-green-600":submitted&&chosen?"border-red-600":chosen?"border-accent bg-accent-soft":"border-border")}>
            <div className="flex items-start gap-2">
              <label className="flex shrink-0 min-h-11 min-w-11 items-center gap-1 font-semibold text-sm"><input type="radio" name={"reading-"+level+"-"+review.start+"-"+i} checked={chosen} disabled={submitted} onChange={()=>setSelected(prev=>({...prev,[i]:k}))} aria-label={choiceLetter(k)+". "+c.jp}/>{choiceLetter(k)}.</label>
              <div className="min-w-0 flex-1"><ReadJapanese text={c.jp} tokens={tokens} lookupEnabled={lookupEnabled} compact className="text-sm"/></div>
            </div>
            {submitted&&<div lang="vi" className="mt-2 text-sm"><p>{c.vi}</p><p className={correct?"font-medium text-green-700 dark:text-green-400":"text-muted"}>{correct?"Đúng":"Sai"}: {c.explanationVi}</p></div>}
          </div>;
        })}
        {submitted&&<div className="mt-2 rounded-lg bg-accent-soft p-2 text-sm"><p lang="vi">{q.questionVi}</p><p className="mt-1 font-semibold">Dẫn chứng trong bài</p><ReadJapanese text={q.evidenceJp} tokens={tokens} compact/></div>}
        {submitted && <>
          <button type="button" className={control + " mt-2 text-accent"} aria-expanded={explaining === i} onClick={() => setExplaining(explaining === i ? null : i)}>Soi đáp án</button>
          {explaining === i && <ReadingEvidencePanel passage={reviewText(review.passage)} tokens={tokens} question={q} number={i + 1} chosen={selected[i]} onClose={() => setExplaining(null)} />}
        </>}
      </div>:<>
        <textarea key={`${studyMode}:${format}:${i}`} className="mt-1 block w-full rounded-lg border border-border bg-surface p-2" rows={2} lang="ja" aria-label={q.q}/><AnswerInk key={`${level}:${review.start}:${studyMode}:${format}:${i}`}/>
        {show&&<div className="mt-1 rounded-lg bg-accent-soft p-2 text-sm"><ReadJapanese text={q.a} tokens={tokens} className="text-sm"/>{isChoiceQuestion(q)&&<><p lang="vi">{q.questionVi}</p><p lang="vi">{q.choices[q.correctIndex].vi} — {q.choices[q.correctIndex].explanationVi}</p><p className="mt-1 font-semibold">Dẫn chứng</p><ReadJapanese text={q.evidenceJp} tokens={tokens} compact/></>}</div>}
      </>}
    </div>)}
    {multipleChoice?(submitted?<div className="mt-3 flex flex-wrap items-center gap-3"><button type="button" className={control} onClick={()=>{setSelected({});setSubmitted(false);setExplaining(null);setShowTranslation(false);}}>Làm lại</button></div>:<button type="button" disabled={!allSelected} className={control+" mt-3 font-semibold disabled:opacity-50"} onClick={()=>{if(allSelected)setSubmitted(true);}}>Kiểm tra đáp án</button>):<button type="button" className={control+" mt-3"} onClick={()=>setShow(v=>!v)}>{show?"Ẩn đáp án":"Hiện đáp án đọc hiểu"}</button>}
  </section>;
}

export function N5TranslationPractice({ lesson, workbook = false, level = "N5", initialMode = "write", startTimed = false, openPrint = false }: {
  lesson: N5TranslationLesson; meaning?: string; workbook?: boolean; level?: WorkbookLevel; initialMode?: Mode; startTimed?: boolean; openPrint?: boolean;
}) {
  const { lessons, reviews, conversations } = curriculum[level];
  const conversation = conversations.find(c=>c.id===lesson.id);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [vocab, setVocab] = useState(true);
  const [grammar, setGrammar] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  const [scope, setScope] = useState<Scope>("one");
  const [reviewPrint,setReviewPrint]=useState(false);
  const [reviewSeed,setReviewSeed]=useState(1),[reviewScope,setReviewScope]=useState<ReviewShuffleScope>("page");
  const [printKind, setPrintKind] = useState<PrintKind>("questions");
  const [printFurigana, setPrintFurigana] = useState(true);
  const [printReading, setPrintReading] = useState(true);
  const [printLarge, setPrintLarge] = useState(false);
  const [readingFormat,setReadingFormat] = useState<ReadingFormat>("choice");
  const [timedReading,setTimedReading]=useState(startTimed);
  const [tokens, setTokens] = useState<N5FuriganaMap>(cachedTokens[level] ?? emptyTokens);
  const [tokenError, setTokenError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    loadFurigana(level).then(data => { if(active) { setTokens(data); setTokenError(false); } }, () => { if(active) setTokenError(true); });
    return () => { active = false; };
  }, [retry,level]);
  const tokensReady = Object.keys(tokens).length > 0;
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [drafts, setDrafts] = useState<Record<TranslationMode, string[]>>(() => ({ write: lesson.pairs.map(()=>""), read: lesson.pairs.map(()=>"") }));
  const read = mode === "read";
  const printable = scope === "all" ? lessons : scope === "group" ? lessons.slice(groupStart(lesson.number,level) - 1, groupEnd(lesson.number,level)) : [lesson];
  const review = reviews.find(r => groupEnd(r.start,level) === lesson.number);
  const answerModes = printKind === "both" ? [false, true] : [printKind === "answers"];
  const reviewPairs=printable.map(l=>(mode==="conversation"?(conversations.find(c=>c.id===l.id)?.turns??[]):l.pairs).map((p,j)=>({id:l.id+":"+j,jp:p.jp,vi:p.vi,role:j%2?"B":"A"})));
  const reviewPairRights=reviewGroupOrder(reviewPairs,reviewSeed,reviewScope);
  const readGroups:PrintReadingItem[][]=printable.map(l=>{const r=mode!=="conversation"&&printReading?reviews.find(v=>groupEnd(v.start,level)===l.number):undefined;return r?r.questions.map((q,j)=>({id:String(r.start)+":"+j,title:r.title,q})):[];});
  const readRights=reviewGroupOrder(readGroups,reviewSeed,reviewScope);
  const reviewPairItem=(p:(typeof reviewPairs)[number][number])=>({id:p.id,jp:<>{mode==="conversation"&&p.role+". "}<PrintJapanese text={p.jp} tokens={tokens} furigana={printFurigana}/></>,vi:p.vi});
  // Isolate the timed exercise from the workbook hints and the A4 answer portal.
  if(timedReading&&review)return <section data-timed-reading className="rounded-2xl border border-border bg-surface p-4">
    <ReadingReview key={review.start} review={review} tokens={tokens} level={level} format={readingFormat} onFormatChange={setReadingFormat} timed={true} onTimedChange={setTimedReading}/>
  </section>;
  return <section className="rounded-2xl border border-border bg-surface p-4">
    <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="font-semibold">Bài {lesson.number}: {lesson.title}</h3>{!workbook && <Link href={level==="N5"?"/grammar/translation":`/grammar/translation/${level.toLowerCase()}`} className="text-xs font-semibold text-accent">Sổ luyện dịch {level} →</Link>}</div><StudyToolPanel title="In A4 / Lưu PDF" icon="print" initiallyOpen={openPrint}>
      <p className="mt-1 text-xs text-muted">{mode === "conversation" ? "In hội thoại tiếng Nhật hoặc song ngữ, có chỗ ghi chú luyện nói." : (level==="N3" || level==="N2") ? `Mỗi bài ${level} có trang đề và trang viết riêng, có thể in riêng đáp án.` : "Bản đề có dòng kẻ viết tay, mỗi bài một trang; có thể in riêng đáp án."}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="text-xs">Phạm vi<select className={control + " mt-1 block w-full"} value={scope} onChange={e => setScope(e.target.value as Scope)}><option value="one">Bài hiện tại</option><option value="group">Nhóm {groupStart(lesson.number,level)}–{groupEnd(lesson.number,level)}</option><option value="all">Toàn bộ {lessons.length} bài {level}</option></select></label>
        <label className="text-xs">Nội dung<select aria-label="Nội dung" className={control + " mt-1 block w-full"} value={printKind} onChange={e => setPrintKind(e.target.value as PrintKind)}><option value="questions">{mode==="conversation"?"Chỉ tiếng Nhật":"Chỉ in đề"}</option><option value="answers">{mode==="conversation"?"Song ngữ Nhật – Việt":"Chỉ in đáp án"}</option><option value="both">{mode==="conversation"?"Tiếng Nhật trước, song ngữ sau":"Đề trước, đáp án sau"}</option></select></label>
      </div>
      <ReviewPrintControls enabled={reviewPrint} onChange={setReviewPrint} scope={reviewScope} onScopeChange={setReviewScope} onReshuffle={()=>setReviewSeed(()=>Math.floor(Math.random()*4294967296))}/>
      {mode!=="conversation"&&reviews.some(hasReadingChoices)&&<label className="mt-3 block text-xs">Dạng đọc hiểu khi in<select className={control+" mt-1 block w-full"} value={readingFormat} onChange={e=>setReadingFormat(e.target.value as ReadingFormat)}><option value="choice">Trắc nghiệm</option><option value="written">Tự luận</option></select></label>}
      <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={printFurigana} onChange={e=>setPrintFurigana(e.target.checked)} /> In kèm furigana tiếng Nhật</label>
      {mode!=="conversation" && <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={printReading} onChange={event=>setPrintReading(event.target.checked)} /> Kèm phần Đọc hiểu tổng hợp</label>}
      <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={printLarge} onChange={event=>setPrintLarge(event.target.checked)} /> Chữ lớn</label>
      {printFurigana && !tokensReady && <p className="mt-1 text-xs text-muted">Để in ngay khi chưa tải xong, bỏ chọn furigana.</p>}
      <button type="button" disabled={!mounted || (printFurigana && !tokensReady)} onClick={() => window.print()} className="mt-3 w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground disabled:opacity-50">In A4 / Lưu PDF</button>
    </StudyToolPanel></div>
    <ReadJapanese text={lesson.titleJp} tokens={tokens} compact className="text-sm text-muted"/>
    {level === "N4" && <p className="mt-1 text-xs text-muted">Giai đoạn {Math.ceil(lesson.number / 23)}/4 · {lesson.pairs.length} mục dịch</p>}
    {level === "N3" && <p className="mt-1 text-xs text-muted">Giai đoạn {lesson.number<=40?1:lesson.number<=90?2:3}/3 · {lesson.pairs.length} mục dịch (mỗi mục gồm nhiều câu)</p>}
    {level === "N2" && <p className="mt-1 text-xs text-muted">Giai đoạn {lesson.number<=40?1:lesson.number<=80?2:lesson.number<=100?3:4}/4 · {lesson.pairs.length} mục dịch · {lesson.number>80?10:8} lượt hội thoại</p>}
    <div className="my-4 flex flex-wrap gap-2" aria-label="Chế độ luyện tập">
      {([["write","Luyện viết"],["read","Luyện đọc"],["conversation","Giao tiếp"]] as const).map(([value,label]) => <button type="button" key={value} aria-pressed={mode === value} onClick={() => {setMode(value);setShowAnswers(false);}} className={control + (mode === value ? " border-accent text-accent font-semibold" : "")}>{label}</button>)}
    </div>
    {mode === "conversation" ? (conversation ? <ConversationPractice key={conversation.id} conversation={conversation} tokens={tokens} lesson={lesson} openWorkshop={initialMode === "conversation"}/> : <p className="text-sm text-muted">Bài này chưa có hội thoại.</p>) : <>
    <h4 className="font-semibold text-sm">{read ? "Đoạn văn tiếng Nhật" : "Đoạn văn tiếng Việt"}</h4>
    {read ? <div className="mt-2"><ReadJapanese text={passageText(lesson,true)} tokens={tokens} className="text-base"/></div> : <p lang="vi" className="mt-2 whitespace-pre-line leading-relaxed text-sm">{passageText(lesson,false)}</p>}
    {(read || showAnswers || review || printFurigana) && !tokensReady && <p className="mt-2 text-xs text-muted">{tokenError ? <>Không tải được furigana. <button type="button" className="text-accent underline" onClick={() => {setTokenError(false);setRetry(v=>v+1);}}>Thử lại</button></> : "Đang tải furigana..."}</p>}
    <div className="mt-4 space-y-3">
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={vocab} onChange={e => setVocab(e.target.checked)} /> Từ vựng gợi ý</label>
      {vocab && <ul className="grid gap-1 sm:grid-cols-2 text-sm">{lesson.vocab.map(v => <li key={v}>{v}</li>)}</ul>}
      <label className="flex gap-2 items-center text-sm"><input type="checkbox" checked={grammar} onChange={e => setGrammar(e.target.checked)} /> Ngữ pháp trọng tâm</label>
      {grammar && <p className="text-sm"><span className="font-jp font-semibold">{lesson.pattern}</span><span> · {lesson.meaning}</span></p>}
    </div>
    <h4 className="mt-5 text-sm font-semibold">Bài dịch của bạn</h4>
    {lesson.pairs.map((p,i) => <div key={i} className="mt-2">
      <label className="block text-xs text-muted">{(level==="N3"||level==="N2")?"Mục dịch":"Câu"} {i+1}<textarea rows={(level==="N3"||level==="N2")?4:2} value={drafts[mode][i]} onChange={e => {const v=e.target.value;setDrafts(prev => ({...prev,[mode]:prev[mode].map((s,j)=>i===j?v:s)}));}} className="mt-1 block w-full rounded-lg border border-border bg-surface p-2 text-sm text-foreground" lang={read ? "vi" : "ja"} /></label><AnswerInk key={`${level}:${mode}:${i}`}/>
      {showAnswers && (read ? <p className="mt-1 text-sm text-accent" lang="vi">{p.vi}</p> : <div className="mt-1 text-accent"><ReadJapanese text={p.jp} tokens={tokens} className="text-sm"/></div>)}
    </div>)}
    <button type="button" className={control + " mt-3 font-semibold text-accent"} onClick={() => setShowAnswers(v => !v)}>{showAnswers ? "Ẩn đáp án" : "Hiện đáp án tham khảo"}</button>
    {showAnswers && <p className="mt-2 text-xs text-muted">Tự đối chiếu ý nghĩa, trợ từ, cách chia và mẫu trọng tâm. Không chấm sai chỉ vì khác câu mẫu; chưa có chấm tự động.</p>}
    {review && <ReadingReview key={review.start} review={review} tokens={tokens} level={level} format={readingFormat} onFormatChange={setReadingFormat} timed={timedReading} onTimedChange={setTimedReading}/>}
    </>}
    {mode === "conversation" && !tokensReady && <p className="mt-2 text-xs text-muted">{tokenError ? <>Không tải được furigana. <button type="button" className="text-accent underline" onClick={() => {setTokenError(false);setRetry(v=>v+1);}}>Thử lại</button></> : "Đang tải furigana..."}</p>}
    {mounted && createPortal(<div id="n5-print-root"><style>{printCss+(printLarge?"@media print{#n5-print-root{font-size:13pt}}":"")+(reviewPrint?reviewPrintCss("n5-print-root"):"")}</style>{answerModes.flatMap(answers => printable.flatMap((l,i) => {
      const key=String(answers)+l.id;
      const dialogue=conversations.find(c=>c.id===l.id);
      if(mode==="conversation"){
        if(!dialogue)return [];
        return [<PrintConversation key={key} lesson={l} conversation={dialogue} level={level} bilingual={answers} tokens={tokens} furigana={printFurigana}/>,...(reviewPrint?[<ReviewPrintSheet key={key+"shuffle"} title={level+" · Bài "+l.number+" · Hội thoại"+(answers?" · Song ngữ":" · Tiếng Nhật")} seed={reviewSeed+i} pageSize={4} fontPt={printLarge?12:9.5} japanesePt={printLarge?13:10.5} columns={[{key:"jp",label:"Tiếng Nhật",lang:"ja",weight:25},...(answers?[{key:"vi",label:"Nghĩa",lang:"vi" as const,weight:22}]:[])]} scope={reviewScope} rightItems={reviewPairRights[i]?.map(reviewPairItem)} items={reviewPairs[i].map(reviewPairItem)}/>]:[])];
      }
      const r=reviews.find(v=>groupEnd(v.start,level)===l.number);
      return [<PrintLesson key={key} lesson={l} level={level} mode={mode} answers={answers} vocab={vocab} grammar={grammar} tokens={tokens} furigana={printFurigana}/>,
        ...(reviewPrint?[<ReviewPrintSheet key={key+"shuffle"} title={level+" · Bài "+l.number+" · "+l.title+(answers?" · Đáp án":" · Đề")} seed={reviewSeed+i} pageSize={4} fontPt={printLarge?12:9.5} japanesePt={printLarge?13:10.5} columns={[...(mode==="read"||answers?[{key:"jp",label:"Tiếng Nhật",lang:"ja" as const,weight:25}]:[]),...(mode==="write"||answers?[{key:"vi",label:"Tiếng Việt",lang:"vi" as const,weight:25}]:[])]} scope={reviewScope} rightItems={reviewPairRights[i]?.map(reviewPairItem)} items={reviewPairs[i].map(reviewPairItem)}/>]:[]),
        ...(printReading&&r?[<PrintReview key={key+"reading"} review={r} level={level} answers={answers} tokens={tokens} furigana={printFurigana} format={readingFormat} reviewSeed={reviewPrint?reviewSeed+i:undefined} large={printLarge} shuffleScope={reviewScope} rightQuestions={readRights[i]}/>]:[])];
    }))}</div>, document.body)}
  </section>;
}

export function N5TranslationWorkbook({ level = "N5" }: { level?: WorkbookLevel }) {
  return <Suspense fallback={<p role="status">Đang mở sổ luyện dịch…</p>}><WorkbookEntry level={level}/></Suspense>;
}

function WorkbookEntry({ level }: { level: WorkbookLevel }) {
  const entry = useSearchParams().get("mode");
  return <WorkbookLessons key={entry} level={level} entry={entry}/>;
}

function WorkbookLessons({ level, entry }: { level: WorkbookLevel; entry: string | null }) {
  const { lessons, reviews, conversations } = curriculum[level];
  const firstReview = entry === "timed" ? reviews.find(hasReadingChoices) : undefined;
  const firstDialogue = entry === "conversation" ? lessons.find(lesson => conversations.some(c => c.id === lesson.id)) : undefined;
  const [number, setNumber] = useState(firstReview ? groupEnd(firstReview.start, level) : firstDialogue?.number ?? 1);
  const [directEntry, setDirectEntry] = useState(true);
  function changeLesson(next: number) {
    if (next === number) return;
    setDirectEntry(false);
    setNumber(next);
  }
  const lesson = lessons[number - 1];
  return <div className="flex flex-col gap-4">
    <Link href={`/grammar?level=${level}`} className="text-xs font-semibold text-accent">← Ngữ pháp {level}</Link>
    <header className="workbook-heading"><span lang="ja" aria-hidden="true">読</span><div><h1 className="text-2xl font-bold">Sổ luyện dịch {level}</h1>
    <p className="text-sm text-muted">{lessons.length} bài · {lessons.reduce((n,l)=>n+l.pairs.length,0)} {(level==="N3"||level==="N2")?"mục dịch":"câu"} · {reviews.length} bài đọc hiểu tổng hợp</p></div></header>
    <label className="text-sm font-semibold">Chọn bài<select value={number} onChange={e => changeLesson(Number(e.target.value))} className={control + " mt-1 block w-full"}>{lessons.map(l => <option key={l.id} value={l.number}>{l.number}. {l.title} · {l.pattern}</option>)}</select></label>
    <div className="flex justify-between gap-2">
      <button type="button" className={control} disabled={number===1} onClick={()=>changeLesson(number-1)}>← Bài trước</button>
      <Link href={"/grammar/"+lesson.id} className={control + " text-accent"}>Lý thuyết</Link>
      <button type="button" className={control} disabled={number===lessons.length} onClick={()=>changeLesson(number+1)}>Bài sau →</button>
    </div>
    <N5TranslationPractice key={lesson.id} lesson={lesson} level={level} workbook initialMode={directEntry && firstDialogue ? "conversation" : "write"} startTimed={directEntry && !!firstReview} openPrint={directEntry && entry === "print"} />
  </div>;
}


