"use client";
import {formGuide} from "@/lib/foundation-form-guide";
import {formKeys,formLabels} from "@/lib/foundation-verbs";
import {pairContrast} from "@/lib/foundation-pair-contrast";
import {useState} from "react";
import {createPortal} from "react-dom";
import {foundationGroups,foundationLessons,type FoundationGroup} from "@/lib/foundations";
import {sentenceExercises,sentenceText} from "@/lib/foundation-sentences";
import {pitchWords,pitchKind,pitchVietnamese,pitchSource} from "@/lib/foundation-pitch";
import {PitchDiagram} from "./foundation-pitch";
import {KanaMouthPrint} from "./kana-mouth";
import {RealLessonPrint,realVisualPrintCss} from "./foundation-real-visual";
import {hasRealVisual} from "@/lib/foundation-real-visual";
import {GrammarLessonPrint,grammarVisualPrintCss} from "./foundation-grammar-visual";
import {hasGrammarVisual} from "@/lib/foundation-grammar-visual";
import {KanjiLessonPrint,kanjiVisualPrintCss} from "./foundation-kanji-visual";
import {SoundLessonPrint,soundVisualPrintCss} from "./foundation-sound-visual";
import {verbPairs,pairExample} from "@/lib/foundation-pairs";
import {verbs,conjugate,verbGroupLabels} from "@/lib/foundation-verbs";
import {foundationScenes} from "@/lib/foundation-scenes";
export type BookSection=FoundationGroup|"sentences"|"pitch"|"verbs"|"pairs"|"scenes";
export const bookSections:{id:BookSection;label:string}[]=[...foundationGroups.map(g=>({id:g.id,label:g.title})),{id:"sentences",label:"Luyện tạo câu"},{id:"pitch",label:"Biểu đồ trọng âm"},{id:"verbs",label:"Bảng chia động từ"},{id:"pairs",label:"100 cặp tự/tha"},{id:"scenes",label:"Hội thoại thực tế"}];
export const foundationBookCss=`
#foundation-book-print{display:none}
${soundVisualPrintCss}
${kanjiVisualPrintCss}
${grammarVisualPrintCss}
${realVisualPrintCss}
.fb-item{break-inside:avoid;page-break-inside:avoid;border-bottom:1px solid #bbb;padding:1.5mm 0}
@media print{
@page{size:A4 portrait;margin:12mm}
html,body{display:block!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;background:white!important}
body>*:not(#foundation-book-print){display:none!important}
#foundation-book-print{display:block!important;background:#fff!important;color:#111!important;font:10pt/1.4 Arial,"Noto Sans JP",sans-serif}
#foundation-book-print h1{font-size:18pt;margin:0 0 3mm}
#foundation-book-print h2{font-size:14pt;margin:3mm 0 2mm;break-after:avoid}
#foundation-book-print h3{font-size:12pt;margin:3mm 0 1mm;break-after:avoid}
#foundation-book-print p{margin:1mm 0;overflow-wrap:anywhere}
#foundation-book-print .fb-section{break-before:page}
#foundation-book-print .fb-section:first-of-type{break-before:auto}
#foundation-book-print .fb-item{break-inside:avoid}
#foundation-book-print .fb-item h3{break-after:avoid}
#foundation-book-print a{color:inherit;text-decoration:none}
#foundation-book-print svg{max-width:78mm;height:auto;print-color-adjust:exact}
#foundation-book-print table{width:100%;border-collapse:collapse}
#foundation-book-print td{border-bottom:1px solid #ddd;padding:1mm;vertical-align:top}
#foundation-book-print tr{break-inside:avoid}
#foundation-book-print thead{display:table-header-group}
}
`;
export function FoundationBookPrint({selected,answers=false}:{selected:BookSection[];answers?:boolean}){
 const sections=bookSections.filter(s=>selected.includes(s.id));
 return <article><h1>JP-GO · Giáo trình ôn tập tổng hợp</h1><p>Họ tên: ..................................　Ngày: ....................</p><p>{sections.length} chuyên đề · {answers?"Kèm đáp án":"Không kèm đáp án bài tập"}</p><p>Mục lục: {sections.map(s=>s.label).join(" · ")}</p>{sections.map(s=><section className="fb-section" key={s.id}><h2>{s.label}</h2>{foundationGroups.some(g=>g.id===s.id)?foundationLessons.filter(l=>l.group===s.id).map(l=><div key={l.id}><h3>{l.title} · {l.term}</h3><p>{l.goal}</p>{l.id==="consonants"&&<KanaMouthPrint/>}{l.group==="sound"?<SoundLessonPrint lesson={l}/>:l.group==="kanji"?<KanjiLessonPrint lesson={l}/>:hasGrammarVisual(l)?<GrammarLessonPrint lesson={l}/>:hasRealVisual(l)?<RealLessonPrint lesson={l}/>:<>{l.rules.map((r,i)=><p key={i}>{i+1}. {r}</p>)}{l.examples.map((x,i)=><div className="fb-item" key={i}><p lang="ja"><strong>{x.jp}</strong>（{x.kana}）</p><p>{x.vi} · {x.note}</p></div>)}</>}{l.practiceSteps&&<><p><strong>Tự luyện</strong></p>{l.practiceSteps.map((s,i)=><p key={i}>{i+1}. {s}</p>)}</>}<p><strong>Lưu ý:</strong> {l.caution}</p>{l.questions.map((q,i)=><div className="fb-item" key={i}><p>{i+1}. {q.prompt}</p>{q.choices.map((c,j)=><p key={j}>{String.fromCharCode(65+j)}. {c}</p>)}{answers?<p><strong>Đáp án: {q.choices[q.answer]}</strong> · {q.why}</p>:<p>Đáp án: ............</p>}</div>)}{l.source&&<p>Nguồn tham khảo: {l.source}</p>}{l.references?.map(r=><p key={r.url}>{r.label}: {r.url}</p>)}</div>):s.id==="sentences"?sentenceExercises.map((e,i)=><div className="fb-item" key={e.id}><p>{i+1}. [{e.level}] {e.vi}</p><p>{[...e.chunks].reverse().join(" ／ ")}</p><p>................................................................................................</p>{answers&&<p><strong>Đáp án mẫu: {sentenceText(e)}</strong>（{e.kana}） · {e.why}</p>}</div>):s.id==="pitch"?<><p>Kiểu chuẩn Tokyo; sơ đồ cao độ tương đối. Mẫu TUFS: {pitchSource}. Mẫu bổ sung: Kanjium (CC BY-SA 4.0), xem /pitch-accent/v1/NOTICE.txt.</p>{pitchWords.map(w=><div className="fb-item" key={w.id}><p>{w.jp} · {w.vi} · {w.source==="kanjium"?"Kanjium":"TUFS"}</p><PitchDiagram word={w}/><p>{pitchKind(w)} · {pitchVietnamese[pitchKind(w)]}</p></div>)}</>:s.id==="verbs"?<><h3>Hiểu và sử dụng 18 thể</h3>{formKeys.map(id=><div className="fb-item" key={id}><strong>{formLabels[id]}</strong><p>{formGuide[id].usage} · {formGuide[id].rule}</p><p lang="ja">{formGuide[id].jp}（{formGuide[id].kana}）</p><p>{formGuide[id].vi}</p><p>{formGuide[id].contrast}</p></div>)}{verbs.map(v=><div className="fb-item" key={v.jp}><h3>{v.jp}（{v.kana}） · {v.vi} · {verbGroupLabels[v.group]}</h3><table><tbody>{conjugate(v).map(c=><tr key={c.id}><td>{c.label}</td><td>{c.jp}（{c.kana}）</td></tr>)}</tbody></table></div>)}</>:s.id==="pairs"?verbPairs.map((p,i)=><div className="fb-item" key={p.id}><h3>{i+1}. {p.auto.jp} ↔ {p.trans.jp}</h3>{(["auto","trans"] as const).map(side=>{const v=p[side],e=pairExample(p,side),c=pairContrast(p)[side];return <div key={side}><p>{side==="auto"?"自動詞":"他動詞"} · {v.jp}（{v.kana}） · {v.vi}</p><p><strong>{c.jp}</strong>（{c.kana}） · {c.vi}</p><p>{e.jp}（{e.kana}）</p><p>{e.vi}</p></div>;})}</div>):foundationScenes.map(scene=><div key={scene.id}><h3>{scene.title}</h3><p>{scene.context}</p>{scene.turns.map((t,i)=><div className="fb-item" key={i}><p>{t.role==="A"?scene.roleA:scene.roleB}: {t.jp}（{t.kana}）</p><p>{t.vi} · {t.tip}</p></div>)}</div>)}</section>)}</article>;
}
const btn="rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold disabled:opacity-40";
export function FoundationBook({onBack}:{onBack:()=>void}){
 const [selected,setSelected]=useState<BookSection[]>(["grammar"]);const [answers,setAnswers]=useState(false);const [showPreview,setShowPreview]=useState(false);
 const count=foundationLessons.filter(l=>selected.includes(l.group)).length;
 return <section className="space-y-3"><button className={btn} onClick={onBack}>← Mục lục</button><h1 className="text-xl font-bold">In giáo trình tổng hợp A4</h1><p className="text-sm">Chọn chuyên đề muốn in, không cần in từng bài. Chỉ tạo nội dung trên thiết bị, không tải PDF lên server. Tài liệu dài có thể nhiều trang.</p><div className="flex gap-2"><button className={btn} onClick={()=>{setSelected(bookSections.map(s=>s.id));setShowPreview(false);}}>Chọn tất cả</button><button className={btn} onClick={()=>{setSelected([]);setShowPreview(false);}}>Bỏ chọn</button></div>{bookSections.map(s=><label key={s.id} className="block rounded-lg border border-border p-2"><input type="checkbox" checked={selected.includes(s.id)} onChange={e=>{setSelected(a=>e.target.checked?[...a,s.id]:a.filter(x=>x!==s.id));setShowPreview(false);}}/> {s.label}</label>)}<label className="block text-sm"><input type="checkbox" checked={answers} onChange={e=>setAnswers(e.target.checked)}/> Kèm đáp án bài tập</label><p className="text-sm">{selected.length} chuyên đề · {count} bài lý thuyết được chọn.</p><button className={btn} disabled={!selected.length} onClick={()=>setShowPreview(true)}>Tạo bản in</button>{showPreview&&selected.length>0&&<><button className={btn} onClick={()=>window.print()}>In A4 / Lưu PDF</button><p className="text-xs text-muted">Bản in có mục lục và ngắt trang theo chuyên đề; dùng hộp thoại in để xem trước.</p><style>{foundationBookCss}</style>{typeof document!=="undefined"&&createPortal(<div id="foundation-book-print"><FoundationBookPrint selected={selected} answers={answers}/></div>,document.body)}</>}</section>;
}
