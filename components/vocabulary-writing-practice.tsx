"use client";
import {useRef,useState} from "react";
import {createPortal} from "react-dom";
import {checkWritingAnswer,writingColumns,writingExpected,writingPageOrientation,writingPrompts,type WritingColumn,type WritingMode,type WritingWord} from "@/lib/vocabulary-writing";
const control="rounded-lg border border-border bg-surface px-3 py-2 text-sm disabled:opacity-40";
const defaultVisible:Record<WritingColumn,boolean>={word:true,reading:true,meaningVi:true};
const modes:{key:WritingMode;label:string}[]=[{key:"word",label:"Viết tiếng Nhật"},{key:"reading",label:"Viết cách đọc"},{key:"meaningVi",label:"Nhập nghĩa Việt"}];
const printId="vocab-writing-print";
export function VocabularyWritingSheet({words,lesson,lessonLabel,visible,count}:{words:WritingWord[];lesson:number;lessonLabel?:string;visible:Record<WritingColumn,boolean>;count:number}){
  const columns=writingColumns.filter(c=>visible[c.key]);
  return <div className="vw-sheet" lang="vi">
    <h1>N5 · {lessonLabel??"Bài "+lesson} — 語彙練習</h1><p>Họ tên: ....................................　Ngày: ....................　{words.length} từ</p>
    <table><colgroup><col style={{width:"7mm"}}/>{columns.map(c=><col key={c.key} style={{width:c.key==="meaningVi"?"24%":"17%"}}/>)}{Array.from({length:count},(_,i)=><col key={"write"+i}/>)}</colgroup>
      <thead><tr><th>STT</th>{columns.map(c=><th key={c.key}>{c.label}</th>)}{Array.from({length:count},(_,i)=><th key={i}>Lần {i+1}</th>)}</tr></thead>
      <tbody>{words.map((w,i)=><tr key={w.id}><td>{i+1}</td>{columns.map(c=><td key={c.key} lang={c.key==="meaningVi"?"vi":"ja"}>{w[c.key]}</td>)}{Array.from({length:count},(_,j)=><td key={j} className="vw-blank"/>)}</tr>)}</tbody>
    </table>
  </div>;
}
function sheetCss(count:number){return `
#${printId} {display:none}
.vw-preview {overflow:auto;background:white;color:black;padding:12px;border:1px solid #bbb;border-radius:8px;}
.vw-sheet {color:black;background:white;font-family:Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;font-size:10pt;}
.vw-sheet h1 {font-size:15pt;text-align:center;margin:0 0 2mm;font-weight:bold;}
.vw-sheet p {font-size:9pt;margin:0 0 3mm;}
.vw-sheet table {width:100%;table-layout:fixed;border-collapse:collapse;}
.vw-preview .vw-sheet {min-width:${count>=4?820:650}px}
.vw-sheet th,.vw-sheet td {border:1px solid #777;padding:1mm;vertical-align:middle;overflow-wrap:anywhere;white-space:normal;line-height:1.2;}
.vw-sheet th {font-weight:bold;text-align:center;background:#eee;}
.vw-sheet td {height:${count>=4?6.5:9}mm;}
.vw-sheet td:first-child {text-align:center;}
@media print {
 @page {size:A4 ${writingPageOrientation(count)};margin:10mm;}
 html,body {display:block!important;position:static!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;background:white!important;}
 body > *:not(#${printId}) {display:none!important;}
 #${printId} {display:block!important;position:static!important;width:auto!important;background:white!important;color:black!important;}
 #${printId} * {box-sizing:border-box;color:black!important;}
 #${printId} thead {display:table-header-group;}
 #${printId} tr {break-inside:avoid;page-break-inside:avoid;}
}
`;}
export function VocabularyWritingPractice({words,lesson,lessonLabel,onExit}:{words:WritingWord[];lesson:number;lessonLabel?:string;onExit:()=>void}){
 const [tab,setTab]=useState<"print"|"quiz">("print");
 const [visible,setVisible]=useState(defaultVisible);
 const [count,setCount]=useState(3);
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
 const sheetProps={words,lesson,lessonLabel,visible,count};
 return <section className="space-y-3">
  <button type="button" className={control} onClick={onExit}>← Kho từ vựng</button>
  <h1 className="text-xl font-bold">Luyện viết từ vựng N5 · {lessonLabel??"Bài "+lesson}</h1><p className="text-sm text-muted">{words.length} từ · học và in toàn bộ từ trong bài đã chọn.</p>
  <div className="flex gap-2"><button type="button" className={control} aria-pressed={tab==="print"} onClick={()=>setTab("print")}>Phiếu in A4</button><button type="button" className={control} aria-pressed={tab==="quiz"} onClick={()=>setTab("quiz")}>Luyện nhập</button></div>
  {tab==="print"?<section className="space-y-3 rounded-xl border border-border p-3">
    <h2 className="font-semibold">Tùy chỉnh cột trước khi in</h2>
    {writingColumns.map(c=><label key={c.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={visible[c.key]} onChange={e=>setVisible(v=>({...v,[c.key]:e.target.checked}))}/>Hiện {c.label}</label>)}
    <label className="block text-sm">Số cột luyện viết <select className={control} value={count} onChange={e=>setCount(Number(e.target.value))}>{[2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    {!Object.values(visible).some(Boolean)&&<p className="text-xs text-muted">Đã ẩn hết gợi ý: phiếu trắng chỉ còn số thứ tự và ô viết.</p>}
    <p className="text-xs text-muted">A4 {count>=4?"ngang":"dọc"} · chọn lưu PDF hoặc máy in. In toàn bộ {words.length} từ. Khi không đủ chỗ, tự sang trang tiếp theo, lặp lại tiêu đề cột; không cắt hoặc bỏ từ.</p>
    <style>{sheetCss(count)}</style><div className="vw-preview"><VocabularyWritingSheet {...sheetProps}/></div>
    <button type="button" className={control+" w-full font-semibold text-accent"} disabled={!words.length} onClick={()=>window.print()}>In A4 / Lưu PDF</button>
    {typeof document!=="undefined"&&createPortal(<div id={printId}><VocabularyWritingSheet {...sheetProps}/></div>,document.body)}
  </section>:<section className="space-y-3 rounded-xl border border-border p-3">
    <div className="flex flex-wrap gap-2">{modes.map(m=><button key={m.key} type="button" className={control} aria-pressed={mode===m.key} onClick={()=>{if(mode!==m.key){setMode(m.key);reset();}}}>{m.label}</button>)}</div>
    <p className="text-xs text-muted">{mode==="word"?"Nhìn nghĩa, nhập đúng dạng chữ trong kho; có thể bật gợi ý kana.":mode==="reading"?"Nhập kana; chấp nhận Hiragana/Katakana tương đương.":"Nhập nghĩa rồi tự đối chiếu; không tự chấm sai từ đồng nghĩa."} Kết quả chỉ lưu trong phiên này, không đồng bộ máy chủ.</p>
    {mode==="word"&&!finished&&<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showReading} onChange={e=>setShowReading(e.target.checked)}/>Gợi ý cách đọc (nếu khác đáp án)</label>}
    {finished?<div className="space-y-2"><p role="status">Kết quả: {session.length-wrong.length}/{session.length} đúng · {wrong.length} cần ôn</p><button type="button" className={control} disabled={!wrong.length} onClick={()=>reset(wrong)}>Ôn lại từ sai</button><button type="button" className={control} onClick={()=>reset()}>Làm lại cả bài</button></div>:<>
      <p className="text-sm text-muted">Câu {index+1}/{session.length}</p>
      {writingPrompts(word,mode,showReading).map(p=><div key={p.label}><p className="text-xs text-muted">{p.label}</p><p className="text-lg font-semibold whitespace-pre-line">{p.value}</p></div>)}
      <form onSubmit={e=>{e.preventDefault();if(!composing.current)check();}} className="space-y-2">
       <input aria-label="Nhập đáp án" lang={mode==="meaningVi"?"vi":"ja"} autoComplete="off" spellCheck={false} autoCapitalize="off" className="w-full rounded-lg border border-border bg-surface p-3 text-lg" value={answer} disabled={!!result} onCompositionStart={()=>{composing.current=true;}} onCompositionEnd={()=>{composing.current=false;}} onChange={e=>setAnswer(e.target.value)} placeholder="Nhập đáp án…"/>
       <button type="submit" disabled={!answer.trim()||!!result} className={control}>Kiểm tra</button>
       <button type="button" disabled={!!result} className={control} onClick={()=>grade(false)}>Không nhớ / Xem đáp án</button>
      </form>
      {result&&<div className="space-y-2 rounded-lg border border-border p-3"><p role="status" className="font-semibold">{result==="correct"?"Chính xác":result==="wrong"?"Cần ôn lại":"Tự đối chiếu nghĩa"}</p><p>Đáp án: <strong>{writingExpected(word,mode)}</strong></p><p>{word.word} · {word.reading} · {word.meaningVi}</p>{result==="manual"?<div className="flex gap-2"><button type="button" className={control} onClick={()=>grade(true)}>Tôi đúng</button><button type="button" className={control} onClick={()=>grade(false)}>Tôi chưa đúng</button></div>:<button type="button" className={control} onClick={next}>{index+1===session.length?"Xem kết quả":"Từ tiếp theo →"}</button>}</div>}
    </>}
  </section>}
 </section>;
}
