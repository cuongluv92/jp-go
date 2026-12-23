"use client";
import {reviewGroupOrder,shuffledReview,type ReviewShuffleScope} from "@/lib/review-print";
import {ReviewPrintControls,ReviewPrintSheet,reviewPrintCss} from "@/components/review-print";
import { StudyIconButton, StudyToolPanel } from "@/components/study-tool-panel";
import {AnswerInk} from "./ink-pad";
import {MemoryWriting} from "./memory-writing";
import {vocabularyMemoryItems} from "@/lib/memory-writing";
import {useRef,useState,type ReactNode,type CSSProperties} from "react";
import {createPortal} from "react-dom";
import {AccentDisplay,VocabularyPitch,useAccentBatch} from "@/components/vocabulary-pitch";
import {VocabularyMora} from "@/components/vocabulary-mora";
import {accentKey,accentNotice,type AccentMap} from "@/lib/vocabulary-accent";
import {checkWritingAnswer,writingColumns,writingExpected,writingPrintLayout,writingPrintGroups,writingColumnWidths,writingBatchSizes,type WritingBatchSize,writingPrompts,type WritingColumn,type WritingMode,type WritingWord,type WritingOrientation,type WritingDensity,type WritingLevel} from "@/lib/vocabulary-writing";
const control="rounded-lg border border-border bg-surface px-3 py-2 text-sm disabled:opacity-40";
const defaultVisible:Record<WritingColumn,boolean>={word:true,reading:true,meaningVi:true};
const modes:{key:WritingMode;label:string}[]=[{key:"word",label:"Viết tiếng Nhật"},{key:"reading",label:"Viết cách đọc"},{key:"meaningVi",label:"Nhập nghĩa Việt"}];
const printId="vocab-writing-print";
export function VocabularyWritingSheet({words,level="N5",lesson,lessonLabel,visible,count,startNumber=1,accents,showMora=true,showHeader=true,showNumber=true,layout=writingPrintLayout(count,words.length,"portrait","compact")}:{words:WritingWord[];level?:WritingLevel;lesson:number;lessonLabel?:string;visible:Record<WritingColumn,boolean>;count:number;startNumber?:number;accents?:AccentMap;showMora?:boolean;showHeader?:boolean;showNumber?:boolean;layout?:ReturnType<typeof writingPrintLayout>}){
  const columns=writingColumns.filter(c=>visible[c.key]);
  const width=layout.orientation==="landscape"?281:194;
  const sizes=writingColumnWidths(words,visible,count,width,layout.fontPt,layout.japanesePt,showNumber,startNumber+words.length-1,layout.paddingMm);
  const pct=(mm:number)=>100*mm/width+"%";
  const style={"--vw-font":layout.fontPt+"pt","--vw-jp":layout.japanesePt+"pt","--vw-row":layout.rowMm+"mm","--vw-padding":layout.paddingMm+"mm"} as CSSProperties;
  return <div className="vw-sheet" lang="vi" style={style}>
    <h1>{level} · {lessonLabel??"Bài "+lesson} — 語彙練習</h1>{showHeader && <p>Họ tên: ....................................　Ngày: ....................　{words.length} từ</p>}
    <table><colgroup>{showNumber && <col style={{width:pct(sizes.number)}}/>}{columns.map(c=><col key={c.key} style={{width:pct(sizes.fields[c.key]??0)}}/>)}{Array.from({length:count},(_,i)=><col key={"write"+i} style={{width:pct(sizes.write)}}/>)}</colgroup>
      <thead><tr>{showNumber && <th>STT</th>}{columns.map(c=><th key={c.key}>{c.label}</th>)}{Array.from({length:count},(_,i)=><th key={i}>Lần {i+1}</th>)}</tr></thead>
      <tbody>{words.map((w,i)=><tr key={w.id}>{showNumber && <td>{startNumber+i}</td>}{columns.map(c=><td key={c.key} lang={c.key==="meaningVi"?"vi":"ja"}>{w[c.key]}{c.key==="reading"&&showMora&&<VocabularyMora reading={w.reading} compact/>}{c.key==="reading"&&accents&&<AccentDisplay compact match={accents[accentKey(w)]} reading={w.reading}/>}</td>)}{Array.from({length:count},(_,j)=><td key={j} className="vw-blank"/>)}</tr>)}</tbody>
    </table>{accents&&visible.reading&&<p>{accentNotice} · /pitch-accent/v1/NOTICE.txt</p>}
  </div>;
}
export function writingSheetCss(count:number,rows:number,orientation:WritingOrientation="auto",density:WritingDensity="compact"){const layout=writingPrintLayout(count,rows,orientation,density);return `
#${printId} {display:none}
.vw-preview {overflow:auto;background:white;color:black;padding:12px;border:1px solid #bbb;border-radius:8px;}
.vw-sheet {color:black;background:white;font-family:Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;font-size:var(--vw-font,${layout.fontPt}pt);line-height:1.2;}
.vw-sheet h1 {font-size:13pt;line-height:1.15;text-align:center;margin:0 0 1mm;font-weight:bold;}
.vw-sheet p {font-size:9pt;line-height:1.2;margin:0 0 2mm;}
.vw-sheet table {width:100%;table-layout:fixed;border-collapse:collapse;}
.vw-preview .vw-sheet {width:${layout.orientation==="landscape"?281:194}mm;max-width:none}
.vw-sheet th,.vw-sheet td {border:1px solid #777;box-sizing:border-box;padding:var(--vw-padding,${layout.paddingMm}mm);vertical-align:middle;overflow-wrap:anywhere;white-space:normal;line-height:1.2;}
.vw-sheet th {font-weight:bold;text-align:center;background:#eee;line-height:1.05;padding:.4mm;}
.vw-sheet td {height:var(--vw-row,${layout.rowMm}mm);}
.vw-sheet td[lang="ja"] {font-size:var(--vw-jp,${layout.japanesePt}pt);}
.vw-sheet td:first-child:not([lang]):not(.vw-blank) {text-align:center;}
@media print {
 @page {size:A4 ${layout.orientation};margin:8mm;}
 html,body {display:block!important;position:static!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;background:white!important;}
 body > *:not(#${printId}) {display:none!important;}
 #${printId} {display:block!important;position:static!important;width:auto!important;background:white!important;color:black!important;}
 #${printId} * {box-sizing:border-box;color:black!important;}
 #${printId} thead {display:table-header-group;}
 #${printId} tr {break-inside:avoid;page-break-inside:avoid;}
}
`;}
export function VocabularyWritingPractice({words,level="N5",lesson,lessonLabel,onExit,entry="preview",lessonPicker,printLessons=[]}:{printLessons?:{id:string;label:string;words:WritingWord[]}[];words:WritingWord[];level?:WritingLevel;lesson:number;lessonLabel?:string;onExit:()=>void;entry?:"preview"|"print"|"write";lessonPicker?:ReactNode}){
 const [tab,setTab]=useState<"print"|"quiz"|"memory">(entry==="write"?"quiz":"print");
 const [visible,setVisible]=useState(defaultVisible);
 const [count,setCount]=useState(3);
 const orientation:WritingOrientation="portrait";
 const [density,setDensity]=useState<WritingDensity>("auto");
 const [printPart,setPrintPart]=useState<number|null>(null);
 const [batchSize,setBatchSize]=useState<WritingBatchSize>(20);
 const [showHeader,setShowHeader]=useState(true);
 const [showNumber,setShowNumber]=useState(true);
 const [printAll,setPrintAll]=useState(false);
 const [mergeLessons,setMergeLessons]=useState(true);
 const [review,setReview]=useState(false);
 const [reviewSeed,setReviewSeed]=useState(1);
 const [reviewScope,setReviewScope]=useState<ReviewShuffleScope>("page");
 const firstPrint=useRef(entry==="print");
 const [showAccent,setShowAccent]=useState(false);const [showMora,setShowMora]=useState(true);
 const allGroups=writingPrintGroups(printAll?printLessons:[{id:"current",label:lessonLabel??"Bài "+lesson,words}],batchSize,printAll&&mergeLessons).map(g=>printAll&&mergeLessons&&lessonLabel?.includes(" · ")?{...g,label:lessonLabel.split(" · ")[0]+" · "+g.label}:g);
 const selectedPart=printPart===null?null:Math.min(printPart,Math.max(0,allGroups.length-1));
 const printGroups=selectedPart===null?allGroups:allGroups.slice(selectedPart,selectedPart+1);
 const printWords=printGroups.flatMap(g=>g.words);
 const accentBatch=useAccentBatch(printWords,tab==="print"&&showAccent&&visible.reading);
 const layout=writingPrintLayout(count,printGroups[0]?.words.length??0,orientation,density);
 const [mode,setMode]=useState<WritingMode>("word");
 const [showReading,setShowReading]=useState(false);
 const [session,setSession]=useState<WritingWord[]>(()=>words.slice());
 const [index,setIndex]=useState(0);
 const [answer,setAnswer]=useState("");
 const [result,setResult]=useState<"correct"|"wrong"|"manual"|null>(null);
 const [results,setResults]=useState<Record<string,boolean>>({});
 const composing=useRef(false);
 const word=session[index];
 const finished=index>=session.length;
 const wrong=session.filter(w=>results[w.id]===false);
 function reset(nextWords=words){setSession(nextWords.slice());setIndex(0);setAnswer("");setResult(null);setResults({});composing.current=false;}
 function grade(correct:boolean){if(!word)return;setResults(prev=>({...prev,[word.id]:correct}));setResult(correct?"correct":"wrong");}
 function check(){if(!word||result||!answer.trim()||composing.current)return;const valid=checkWritingAnswer(word,mode,answer);if(valid===null)setResult("manual");else grade(valid);}
 function next(){if(result!=="correct"&&result!=="wrong")return;setIndex(i=>i+1);setAnswer("");setResult(null);composing.current=false;}
 const sheetProps={level,lesson,visible,count,showMora,showHeader,showNumber,accents:showAccent&&visible.reading&&!accentBatch.loading&&!accentBatch.errors.length?accentBatch.map:undefined};
 const reviewItem=(w:WritingWord)=>({id:w.id,jp:w.word,vi:w.meaningVi,fields:{word:w.word,meaningVi:w.meaningVi,reading:<>{w.reading}{showMora&&<VocabularyMora reading={w.reading} compact/>}{sheetProps.accents&&<AccentDisplay compact match={sheetProps.accents[accentKey(w)]} reading={w.reading}/>}</>}});
 const rightGroups=reviewGroupOrder(printGroups.map(g=>g.words),reviewSeed,reviewScope);
 const printSheets=printGroups.map((g,i)=>{
  const pageLayout=writingPrintLayout(count,g.words.length,orientation,density);
  const right=rightGroups[i]??shuffledReview(g.words,reviewSeed+i);
  const widths=writingColumnWidths([...g.words,...right],visible,count,97,pageLayout.fontPt,pageLayout.japanesePt,showNumber,g.startNumber+g.words.length-1,pageLayout.paddingMm);
  return review?<ReviewPrintSheet key={g.id} title={level+" · "+g.label} seed={reviewSeed+i} startNumber={g.startNumber} pageSize={batchSize} showHeader={showHeader} showNumber={showNumber} writeColumns={count} numberWeight={widths.number} writeWeight={widths.write} fontPt={pageLayout.fontPt} japanesePt={pageLayout.japanesePt} rowMm={pageLayout.rowMm} paddingMm={pageLayout.paddingMm} columns={writingColumns.filter(c=>visible[c.key]).map(c=>({key:c.key,label:c.label,lang:c.key==="meaningVi"?"vi":"ja",weight:widths.fields[c.key]}))} footer={sheetProps.accents?accentNotice+" · /pitch-accent/v1/NOTICE.txt":undefined} scope={reviewScope} rightItems={right.map(reviewItem)} items={g.words.map(reviewItem)}/>:<div className="vw-print-lesson" key={g.id}><VocabularyWritingSheet {...sheetProps} words={g.words} lessonLabel={g.label} startNumber={g.startNumber} layout={pageLayout}/></div>;
 });
 if(tab==="memory")return <MemoryWriting title={"Tự viết từ vựng "+level} square={false} items={vocabularyMemoryItems(words)} onBack={()=>setTab("quiz")}/>;
 return <section className="space-y-3">
  <button type="button" className={control} onClick={onExit}>← Kho từ vựng</button>
  <div className="flex items-start justify-between gap-2">  <h1 className="text-xl font-bold">Luyện viết từ vựng {level} · {lessonLabel??"Bài "+lesson}</h1>{tab==="print" ? <StudyToolPanel title="In phiếu từ vựng A4" icon="print" initiallyOpen={firstPrint.current}><div className="space-y-3">
    {lessonPicker}
    {printLessons.length>1&&<label className="block text-sm">Phạm vi in<select className={control+" block w-full"} value={printAll?"all":"one"} onChange={e=>{setPrintAll(e.target.value==="all");setPrintPart(null);}}><option value="one">Bài đang chọn</option><option value="all">In tất cả {printLessons.length} bài {level}</option></select></label>}
    <ReviewPrintControls enabled={review} onChange={setReview} scope={reviewScope} onScopeChange={setReviewScope} onReshuffle={()=>setReviewSeed(()=>Math.floor(Math.random()*4294967296))}/>
    {printAll&&<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={mergeLessons} onChange={e=>{setMergeLessons(e.target.checked);setPrintPart(null);}}/> Gộp các bài liên tiếp để đủ số từ mỗi phần</label>}
    <label className="block text-sm">Số từ mỗi phần
      <select className={control+" mt-1 block w-full"} value={batchSize} onChange={event=>{
        setBatchSize(Number(event.target.value) as WritingBatchSize);
        setPrintPart(null);
      }}>{writingBatchSizes.map(size=><option key={size} value={size}>{size} từ</option>)}</select>
    </label>
    {!printAll&&words.length<batchSize&&printLessons.length>1&&<p className="text-xs text-muted">Bài này chỉ có {words.length} từ. Chọn In tất cả và gộp các bài để dùng đủ {batchSize} từ mỗi phần.</p>}
    {allGroups.length>1&&<label className="block text-sm">Phần cần in
      <select className={control+" mt-1 block w-full"} value={selectedPart===null?"all":String(selectedPart)} onChange={e=>setPrintPart(e.target.value==="all"?null:Number(e.target.value))}>
        <option value="all">Tất cả các phần ({allGroups.reduce((n,g)=>n+g.words.length,0)} từ)</option>
        {allGroups.map((g,i)=><option key={g.id} value={i}>{g.label} · Từ {g.startNumber}–{g.startNumber+g.words.length-1}</option>)}
      </select>
    </label>}
    <div className="flex flex-wrap gap-3 text-sm">
      <label><input type="checkbox" checked={showHeader} onChange={e=>setShowHeader(e.target.checked)}/> Họ tên và ngày</label>
      <label><input type="checkbox" checked={showNumber} onChange={e=>setShowNumber(e.target.checked)}/> Số thứ tự</label>
    </div>
    {writingColumns.map(c=><label key={c.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={visible[c.key]} onChange={e=>setVisible(v=>({...v,[c.key]:e.target.checked}))}/>Hiện {c.label}</label>)}
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showMora} disabled={!visible.reading} onChange={e=>setShowMora(e.target.checked)}/>In nhịp mora trong cột kana</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showAccent} disabled={!visible.reading} onChange={e=>setShowAccent(e.target.checked)}/>In biểu đồ trọng âm trong cột kana</label>
    {showAccent&&visible.reading&&<p className="text-xs text-muted">{accentBatch.loading?"Đang tải dữ liệu trọng âm…":accentBatch.errors.length?"Một số phần không tải được. Thử lại hoặc tắt biểu đồ để in.":"Biểu đồ có thể làm tăng số trang A4. Từ chưa khớp không tự đoán."} {accentBatch.errors.length>0&&<button className="underline" onClick={accentBatch.retry}>Thử lại</button>}</p>}
    <label className="block text-sm">Số cột luyện viết <select className={control} value={count} onChange={e=>setCount(Number(e.target.value))}>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    <div className="grid gap-2 sm:grid-cols-2"><p className="text-sm">Hướng giấy: A4 dọc</p><label className="text-sm">Bố cục<select className={control+" mt-1 block w-full"} value={density} onChange={e=>setDensity(e.target.value as WritingDensity)}><option value="auto">Tự động · chữ lớn khi tối đa 20 từ</option><option value="fill">Giãn đầy A4 · chữ và ô viết lớn</option><option value="compact">Gọn · ưu tiên 1 trang</option><option value="comfortable">Thoáng · ô viết rộng</option></select></label></div>
    {!Object.values(visible).some(Boolean)&&<p className="text-xs text-muted">Đã ẩn hết gợi ý: phiếu trắng chỉ còn số thứ tự và ô viết.</p>}
    <p className="text-xs text-muted">A4 dọc · {layout.density==="fill"?"giãn chữ và ô viết":layout.density==="compact"?"ưu tiên vừa một trang":"ưu tiên ô viết rộng"} · In đủ {printWords.length} từ của lượt đã chọn. Nếu chữ dài hoặc bài quá nhiều từ, tự sang trang và lặp tiêu đề cột, không cắt chữ.</p>

    <p className="text-xs text-muted">{printWords.length} từ · {printGroups.length} bài/phần</p>
    <button type="button" className={control+" w-full font-semibold text-accent"} disabled={!printWords.length||(accentBatch.loading||(showAccent&&visible.reading&&accentBatch.errors.length>0))} onClick={()=>window.print()}>In A4 / Lưu PDF</button>
</div></StudyToolPanel> : <StudyIconButton title="Mở phiếu in A4" icon="print" onClick={()=>{firstPrint.current=true;setTab("print");}}/>}</div><p className="text-sm text-muted">{words.length} từ · học và in toàn bộ từ trong bài đã chọn.</p>
  {tab!=="print" && lessonPicker}
  <div className="flex flex-wrap gap-2"><button type="button" className={control} aria-pressed={tab==="quiz"} onClick={()=>setTab("quiz")}>Luyện nhập</button><button type="button" className={control} onClick={()=>setTab("memory")} disabled={!words.length}>Tự viết bằng bút</button></div>
  {tab==="print"?<section className="space-y-3 rounded-xl border border-border p-3">
    <style>{writingSheetCss(count,printGroups[0]?.words.length??0,orientation,density)+"@media print{.vw-print-lesson{break-after:page}.vw-print-lesson:last-child{break-after:auto}}"+(review?reviewPrintCss(printId):"")}</style><div className="vw-preview">{printGroups.length>1&&<p>Xem trước phần đầu tiên · in đủ {printGroups.length} phần</p>}{printSheets[0]}</div>
    {typeof document!=="undefined"&&createPortal(<div id={printId}>{printSheets}</div>,document.body)}
  </section>:<section className="space-y-3 rounded-xl border border-border p-3">
    <div className="flex flex-wrap gap-2">{modes.map(m=><button key={m.key} type="button" className={control} aria-pressed={mode===m.key} onClick={()=>{if(mode!==m.key){setMode(m.key);reset();}}}>{m.label}</button>)}</div>
    <p className="text-xs text-muted">{mode==="word"?"Nhìn nghĩa, nhập đúng dạng chữ trong kho; có thể bật gợi ý kana.":mode==="reading"?"Nhập kana; chấp nhận Hiragana/Katakana tương đương.":"Nhập nghĩa rồi tự đối chiếu; không tự chấm sai từ đồng nghĩa."} Kết quả chỉ lưu trong phiên này, không đồng bộ máy chủ.</p>
    {mode==="word"&&!finished&&<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showReading} onChange={e=>setShowReading(e.target.checked)}/>Gợi ý cách đọc (nếu khác đáp án)</label>}
    {finished?<div className="space-y-2"><p role="status">Kết quả: {session.length-wrong.length}/{session.length} đúng · {wrong.length} cần ôn</p><button type="button" className={control} disabled={!wrong.length} onClick={()=>reset(wrong)}>Ôn lại từ sai</button><button type="button" className={control} onClick={()=>reset()}>Làm lại cả bài</button></div>:<>
      <p className="text-sm text-muted">Câu {index+1}/{session.length}</p>
      {writingPrompts(word,mode,showReading).map(p=><div key={p.label}><p className="text-xs text-muted">{p.label}</p><p className="text-lg font-semibold whitespace-pre-line">{p.value}</p>{p.label==="Cách đọc"&&<VocabularyMora reading={p.value} compact/>}</div>)}
      <form onSubmit={e=>{e.preventDefault();if(!composing.current)check();}} className="space-y-2">
       <input aria-label="Nhập đáp án" lang={mode==="meaningVi"?"vi":"ja"} autoComplete="off" spellCheck={false} autoCapitalize="off" className="w-full rounded-lg border border-border bg-surface p-3 text-lg" value={answer} disabled={!!result} onCompositionStart={()=>{composing.current=true;}} onCompositionEnd={()=>{composing.current=false;}} onChange={e=>setAnswer(e.target.value)} placeholder="Nhập đáp án…"/><AnswerInk key={word?.id+":"+index+":"+mode} disabled={!!result}/>
       <button type="submit" disabled={!answer.trim()||!!result} className={control}>Kiểm tra</button>
       <button type="button" disabled={!!result} className={control} onClick={()=>grade(false)}>Không nhớ / Xem đáp án</button>
      </form>
      {result&&<div className="space-y-2 rounded-lg border border-border p-3"><p role="status" className="font-semibold">{result==="correct"?"Chính xác":result==="wrong"?"Cần ôn lại":"Tự đối chiếu nghĩa"}</p><p>Đáp án: <strong>{writingExpected(word,mode)}</strong></p><p>{word.word} · {word.reading} · {word.meaningVi}</p><VocabularyPitch key={word.id} word={word} compact/>{result==="manual"?<div className="flex gap-2"><button type="button" className={control} onClick={()=>grade(true)}>Tôi đúng</button><button type="button" className={control} onClick={()=>grade(false)}>Tôi chưa đúng</button></div>:<button type="button" className={control} onClick={next}>{index+1===session.length?"Xem kết quả":"Từ tiếp theo →"}</button>}</div>}
    </>}
  </section>}
 </section>;
}



