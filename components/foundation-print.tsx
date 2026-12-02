import type {FoundationLesson} from "@/lib/foundations";
import {KanaMouthPrint} from "@/components/kana-mouth";
import {RealLessonPrint,realVisualPrintCss} from "@/components/foundation-real-visual";
import {hasRealVisual} from "@/lib/foundation-real-visual";
import {GrammarLessonPrint,grammarVisualPrintCss} from "@/components/foundation-grammar-visual";
import {hasGrammarVisual} from "@/lib/foundation-grammar-visual";
import {KanjiLessonPrint,kanjiVisualPrintCss} from "@/components/foundation-kanji-visual";
import {SoundLessonPrint,soundVisualPrintCss} from "@/components/foundation-sound-visual";
export const foundationPrintCss=`
#foundation-print{display:none}
${soundVisualPrintCss}
${kanjiVisualPrintCss}
${grammarVisualPrintCss}
${realVisualPrintCss}
@media print{
 @page{size:A4 portrait;margin:12mm}
 html,body{display:block!important;height:auto!important;min-height:0!important;overflow:visible!important;margin:0!important;padding:0!important;background:white!important}
 body>*:not(#foundation-print){display:none!important}
 #foundation-print{display:block!important;color:#111!important;background:white!important;font:11pt/1.45 Arial,"Noto Sans JP",sans-serif}
 #foundation-print *{color:#111!important;box-sizing:border-box}
 #foundation-print h1{font-size:19pt;margin:0 0 3mm}
 #foundation-print h2{font-size:13pt;margin:4mm 0 2mm}
 #foundation-print p{margin:1.5mm 0}
 #foundation-print svg{max-width:78mm;height:auto;print-color-adjust:exact}
 #foundation-print .fp-example,#foundation-print .fp-question{break-inside:avoid;border-bottom:1px solid #bbb;padding:2mm 0}
}
`;
export function FoundationPrint({lesson,answers=false}:{lesson:FoundationLesson;answers?:boolean}){
 return <article><h1>{lesson.title} · <span lang="ja">{lesson.term}</span></h1><p>{lesson.goal}</p><p>Họ tên: .................................. Ngày: ....................</p>{lesson.group==="sound"?<SoundLessonPrint lesson={lesson}/>:lesson.group==="kanji"?<KanjiLessonPrint lesson={lesson}/>:hasGrammarVisual(lesson)?<GrammarLessonPrint lesson={lesson}/>:hasRealVisual(lesson)?<RealLessonPrint lesson={lesson}/>:<><h2>Quy tắc cần nhớ</h2>{lesson.rules.map((r,i)=><p key={i}>{i+1}. {r}</p>)}<h2>Ví dụ</h2>{lesson.examples.map((x,i)=><div className="fp-example" key={i}><p lang="ja"><strong>{x.jp}</strong> （{x.kana}）</p><p>{x.vi} · {x.note}</p></div>)}</>}{(lesson.id==="mora"||lesson.id==="consonants")&&<KanaMouthPrint/>}{lesson.practiceSteps&&<><h2>Tự luyện</h2>{lesson.practiceSteps.map((s,i)=><p key={i}>{i+1}. {s}</p>)}</>}<h2>Lưu ý</h2><p>{lesson.caution}</p><h2>Bài tập</h2>{lesson.questions.map((q,i)=><div className="fp-question" key={i}><p>{i+1}. {q.prompt}</p>{q.choices.map((v,j)=><p key={j}>{String.fromCharCode(65+j)}. {v}</p>)}{answers?<p><strong>Đáp án: {q.choices[q.answer]}</strong> · {q.why}</p>:<p>Đáp án: ..........</p>}</div>)}<p>JP-GO · Ôn lại nền tảng</p></article>;
}
