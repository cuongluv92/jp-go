"use client";
import {reviewGroupOrder,type ReviewShuffleScope} from "@/lib/review-print";
import {ReviewPrintControls,ReviewPrintSheet,reviewPrintCss,type ReviewPrintColumn} from "@/components/review-print";
import { StudyIconButton, StudyToolPanel } from "@/components/study-tool-panel";
import {InkPad} from "./ink-pad";
import {MemoryWriting} from "./memory-writing";
import {kanjiMemoryItems} from "@/lib/memory-writing";
import {StrokeTutor} from "./stroke-tutor";
import {useEffect,useMemo,useState} from "react";
import {createPortal} from "react-dom";
import {createClient} from "@/lib/supabase/client";
import type {KanjiRow,KanjiReadingRow,KanjiWordRow} from "@/lib/data/kanji-service";
import {kanjiSheetDefaults,kanjiSheetRows,kanjiSheetPages,type KanjiSheetSettings,type KanjiSheetRow} from "@/lib/kanji-sheet";
import {sheetStrokeAvailability,loadSheetStrokes,KANJI_VG_CREDIT,STROKE_COLORS,type SheetStrokeData,type SheetStrokeMap} from "@/lib/kanji-sheet-strokes";
const noLessons:KanjiRow[][]=[];
const control="rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold disabled:opacity-40";
export const kanjiSheetCss=`
#kanji-sheet-print{display:none}
.ks-preview{overflow:auto;border:1px solid #bbb;border-radius:8px;background:#fff;padding:8px}
.ks-page{box-sizing:border-box;width:186mm;color:#111;background:#fff;font-family:Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;font-size:10pt;line-height:1.25;margin:0 auto 5mm}
.ks-heading{font-size:17pt;text-align:center;margin:0 0 2mm;font-weight:bold}
.ks-subtitle{font-size:9pt;margin:0 0 3mm}
.ks-row{break-inside:avoid;page-break-inside:avoid;border-top:1px solid #aaa;padding:2mm 0;display:flex;flex-direction:column;gap:1.3mm}
.ks-meta{display:flex;align-items:center;gap:2mm;min-height:12mm}
.ks-info{min-width:0;flex:1;overflow-wrap:anywhere}
.ks-info p{margin:0 0 .5mm}
.ks-model{flex:0 0 23mm;height:23mm;position:relative;font-size:29pt;display:flex;align-items:center;justify-content:center;border:1px solid #777}
.ks-writing{display:grid;grid-template-columns:repeat(var(--ks-copies),minmax(0,1fr));gap:1mm}
.ks-cell{position:relative;width:min(100%,var(--ks-cell));aspect-ratio:1;justify-self:center;border:1px solid #888;display:flex;align-items:center;justify-content:center;font-size:var(--ks-glyph);overflow:visible}
.ks-cell svg,.ks-model svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ks-diagram{overflow:visible}
.ks-diagram text{font-family:Arial,sans-serif;font-weight:600;paint-order:stroke;stroke:#fff;stroke-width:1.6;stroke-linejoin:round}
.ks-credit{font-size:6.5pt;margin:1mm 0 0;text-align:right;color:#555}
.ks-missing{font-size:7pt;color:#555}
.ks-cell span{position:relative;line-height:1}
.ks-trace{color:#bbb!important}
.ks-index{font-size:9pt}
.ks-page[data-per-page="4"]{--ks-cell:24mm;--ks-glyph:48pt}
.ks-page[data-per-page="5"]{--ks-cell:20mm;--ks-glyph:40pt}
.ks-page[data-per-page="6"]{--ks-cell:17mm;--ks-glyph:34pt}
.ks-page[data-per-page="6"] .ks-model{flex-basis:18mm;height:18mm;font-size:29pt}
.ks-page[data-per-page="6"] .ks-row{padding:1mm 0;gap:.8mm}
.ks-page[data-per-page="6"] .ks-cell{width:min(100%,16mm)}
.ks-page[data-per-page="6"] .ks-info{font-size:9pt;line-height:1.2}
.ks-page[data-per-page="6"] .ks-info p{margin-bottom:.3mm}
.ks-page[data-per-page="10"]{--ks-cell:18mm;--ks-glyph:28pt}
.ks-page[data-per-page="10"] .ks-row{display:grid;grid-template-columns:54mm minmax(0,1fr);align-items:center;gap:2mm;padding:1mm 0}
.ks-page[data-per-page="10"] .ks-info{font-size:8pt;line-height:1.2}
.ks-page[data-per-page="10"] .ks-model{flex-basis:16mm;height:16mm;font-size:27pt}
.ks-page[data-per-page="10"] .ks-meta{gap:1mm}
.ks-page[data-per-page="10"] .ks-writing{gap:.6mm}
@media print{
 @page{size:A4 portrait;margin:12mm}
 html,body{display:block!important;width:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;margin:0!important;padding:0!important;background:#fff!important}
 body>*:not(#kanji-sheet-print){display:none!important}
 #kanji-sheet-print{display:block!important;background:#fff!important;color:#111!important}
 #kanji-sheet-print .ks-page{width:auto;margin:0;break-after:page}
 #kanji-sheet-print .ks-page:last-child{break-after:auto}
 #kanji-sheet-print .ks-trace{color:#bbb!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
 #kanji-sheet-print .ks-diagram{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
`;
export function SheetStrokeDiagram({data,trace=false,colors,numbers}:{data:SheetStrokeData;trace?:boolean;colors:boolean;numbers:boolean}){
 const strokeColor=(i:number)=>trace?"#b8b8b8":colors?STROKE_COLORS[i%STROKE_COLORS.length]:"#222";
 return <svg className="ks-diagram" viewBox="-3 -3 115 115" aria-hidden="true"><g fill="none" strokeWidth={trace?3.2:3.4} strokeLinecap="round" strokeLinejoin="round">{data.paths.map((d,i)=><path key={i} d={d} stroke={strokeColor(i)}/>)}</g>{numbers&&<g className="ks-stroke-numbers" fontSize={data.paths.length>18?9:11}>{data.numbers.map(n=><text key={n.value} transform={n.transform} fill={trace?"#858585":strokeColor(n.value-1)}>{n.value}</text>)}</g>}</svg>;
}
export function KanjiWritingSheet({rows,level,lesson,settings,strokes={}}:{rows:KanjiSheetRow[];level:string;lesson:number;settings:KanjiSheetSettings;strokes?:SheetStrokeMap}){
 const pages=kanjiSheetPages(rows,settings.perPage);
 return <>{pages.map((page,p)=><section key={p} className="ks-page" data-per-page={settings.perPage} lang="vi" style={{"--ks-copies":settings.copies} as React.CSSProperties}>
  <h1 className="ks-heading">漢字練習 · {level} · Bài {lesson}</h1><p className="ks-subtitle">Họ tên: ..................................　Ngày: ....................　Nhóm {p+1}/{pages.length} · {rows.length} chữ</p>
  {page.map((k,i)=><article className="ks-row" key={k.id}><div className="ks-meta">{settings.showModel&&<div className="ks-model" lang="ja">{strokes[k.kanji_character]?<SheetStrokeDiagram data={strokes[k.kanji_character]!} colors={settings.strokeColors} numbers={settings.strokeNumbers}/>:k.kanji_character}</div>}<div className="ks-info"><p><span className="ks-index">{p*settings.perPage+i+1}. </span>{settings.showMeaning&&<><strong>{k.han_viet}</strong>{k.meaning_vi_summary?" · "+k.meaning_vi_summary:""}</>}{(strokes[k.kanji_character]?.paths.length??k.stroke_count)!=null&&<> · {strokes[k.kanji_character]?.paths.length??k.stroke_count} nét</>}{k.radical&&<> · Bộ {k.radical}</>}</p>{settings.showReading&&<p>On: {k.on.join("・")||"—"}　Kun: {k.kun.join("・")||"—"}</p>}{settings.showModel&&(settings.strokeNumbers||settings.traceNumbers)&&strokes[k.kanji_character]===null&&<p className="ks-missing">Chưa có sơ đồ nét</p>}{settings.showExamples&&k.examples.map((x,j)=><p key={j}><span lang="ja">{x.jp}（{x.kana}）</span> · {x.vi}</p>)}</div></div><div className="ks-writing">{Array.from({length:settings.copies},(_,j)=><div className="ks-cell" key={j}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M0 100L100 0" fill="none" stroke="#c9c9c9" strokeWidth=".5" strokeDasharray="2 3"/></svg>{settings.showModel&&j<settings.trace&&(strokes[k.kanji_character]?<SheetStrokeDiagram data={strokes[k.kanji_character]!} trace colors={false} numbers={settings.traceNumbers}/>:<span className="ks-trace" lang="ja">{k.kanji_character}</span>)}</div>)}</div></article>)}
 {settings.showModel&&page.some(k=>strokes[k.kanji_character])&&<p className="ks-credit">{KANJI_VG_CREDIT}</p>}
 </section>)}</>;
}
export function ReviewStrokeModel({glyph,stroke,colors,numbers}:{glyph:string;stroke:SheetStrokeData|null|undefined;colors:boolean;numbers:boolean}){
 return <div className="review-stroke" lang="ja">{stroke?<SheetStrokeDiagram data={stroke} colors={colors} numbers={numbers}/>:glyph}</div>;
}
export function ReviewStrokeWriting({glyph,stroke,copies,trace,numbers}:{glyph:string;stroke:SheetStrokeData|null|undefined;copies:number;trace:number;numbers:boolean}){
 return <div className="review-writing" style={{"--review-copies":Math.min(copies,copies%5===0?5:copies%4===0?4:3)} as React.CSSProperties}>{Array.from({length:copies},(_,i)=><div className="review-write-cell" key={i}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M0 100L100 0" fill="none" stroke="#c9c9c9" strokeWidth=".5" strokeDasharray="2 3"/></svg>{i<trace&&(stroke?<SheetStrokeDiagram data={stroke} trace colors={false} numbers={numbers}/>:<span lang="ja">{glyph}</span>)}</div>)}</div>;
}
export function KanjiReviewSheet({rows,level,lesson,settings,strokes,seed,startNumber=1,scope="page",rightRows}:{rows:KanjiSheetRow[];level:string;lesson:number;settings:KanjiSheetSettings;strokes:SheetStrokeMap;seed:number;startNumber?:number;scope?:ReviewShuffleScope;rightRows?:KanjiSheetRow[]}){
 const columns:ReviewPrintColumn[]=[...(settings.showModel?[{key:"jp",label:"Chữ mẫu",weight:16,lang:"ja" as const}]:[]),{key:"vi",label:"Thông tin",weight:25},{key:"practice",label:"Ô luyện viết",weight:36}];
 const reviewItem=(k:KanjiSheetRow)=>{const glyph=k.kanji_character,stroke=strokes[glyph];return {id:k.id,jp:<ReviewStrokeModel glyph={glyph} stroke={stroke} colors={settings.strokeColors} numbers={settings.strokeNumbers}/>,vi:<>{settings.showMeaning&&<p><strong>{k.han_viet}</strong> · {k.meaning_vi_summary}</p>}{(stroke?.paths.length??k.stroke_count)!=null&&<p>{stroke?.paths.length??k.stroke_count} nét {k.radical&&"· Bộ "+k.radical}</p>}{settings.showReading&&<p>On: {k.on.join("・")||"—"}　Kun: {k.kun.join("・")||"—"}</p>}{settings.showExamples&&k.examples.map((x,j)=><p key={j}>{x.jp}（{x.kana}） · {x.vi}</p>)}{settings.showModel&&(settings.strokeNumbers||settings.traceNumbers)&&stroke===null&&<p>Chưa có sơ đồ nét</p>}</>,practice:()=> <ReviewStrokeWriting glyph={glyph} stroke={stroke} copies={settings.copies} trace={settings.showModel?settings.trace:0} numbers={settings.traceNumbers}/>};};
 return <ReviewPrintSheet title={"Kanji "+level+" · Bài "+lesson} seed={seed} startNumber={startNumber} pageSize={settings.perPage} columns={columns} writeColumns={0} showHeader rowMm={settings.perPage===10?15:20} fontPt={settings.perPage===10?8:9} footer={settings.showModel&&rows.some(k=>strokes[k.kanji_character])?KANJI_VG_CREDIT:undefined} scope={scope} rightItems={rightRows?.map(reviewItem)} items={rows.map(reviewItem)}/>;
}
export function KanjiWritingPractice({rows,level,lesson,onExit,entry="preview",allLessons=noLessons}:{allLessons?:KanjiRow[][];rows:KanjiRow[];level:string;lesson:number;onExit:()=>void;entry?:"preview"|"print"|"write"}){
 const [allowIncomplete,setAllowIncomplete]=useState(false);const [ink,setInk]=useState(entry==="write");const [memory,setMemory]=useState(false);const [inkIndex,setInkIndex]=useState(0);const [inkTrace,setInkTrace]=useState(true);const [settings,setSettings]=useState(kanjiSheetDefaults);const [details,setDetails]=useState<{readings:KanjiReadingRow[];words:KanjiWordRow[]}|null>(null);const [error,setError]=useState("");const [retry,setRetry]=useState(0);
 const [printAll,setPrintAll]=useState(false);const [review,setReview]=useState(false);const [reviewSeed,setReviewSeed]=useState(1);const [reviewScope,setReviewScope]=useState<ReviewShuffleScope>("page");const [printPage,setPrintPage]=useState<number|null>(null);
 const groups=useMemo(()=>printAll&&allLessons.length?allLessons:[rows],[printAll,allLessons,rows]);
 const printRows=useMemo(()=>!printAll&&printPage!==null?rows.slice(printPage*settings.perPage,(printPage+1)*settings.perPage):groups.flat(),[groups,printAll,printPage,rows,settings.perPage]);
 const loadRows=useMemo(()=>!ink?printRows:rows,[ink,printRows,rows]);
 const [strokes,setStrokes]=useState<SheetStrokeMap>({});const [strokeRetry,setStrokeRetry]=useState(0);
 useEffect(()=>{const controller=new AbortController();setStrokes({});setAllowIncomplete(false);void loadSheetStrokes(loadRows.map(k=>k.kanji_character),controller.signal,batch=>setStrokes(prev=>({...prev,...batch})));return()=>controller.abort();},[loadRows,strokeRetry]);
 useEffect(()=>{let canceled=false;async function load(){setError("");setDetails(null);try{const supabase=createClient();const readings:KanjiReadingRow[]=[],words:KanjiWordRow[]=[];for(let i=0;i<loadRows.length&&!canceled;i+=10){const ids=loadRows.slice(i,i+10).map(k=>k.id);const [r,w]=await Promise.all([supabase.from("jp_kanji_readings").select("*").in("kanji_id",ids).order("is_main",{ascending:false}),supabase.from("jp_kanji_words").select("*").in("kanji_id",ids).order("created_at",{ascending:true})]);if(r.error||w.error)throw r.error??w.error;if((r.data?.length??0)>=1000||(w.data?.length??0)>=1000)throw new Error("Truncated Kanji details");readings.push(...(r.data??[]) as KanjiReadingRow[]);words.push(...(w.data??[]) as KanjiWordRow[]);}if(!canceled)setDetails({readings,words});}catch{if(!canceled)setError("Không tải được âm đọc và từ ghép. Có thể thử lại hoặc in phiếu mặt chữ.");}}void load();return()=>{canceled=true};},[loadRows,retry]);
 const sheet=kanjiSheetRows(rows,details?.readings??[],details?.words??[]);
 const effective={...settings,showReading:settings.showReading&&!!details,showExamples:settings.showExamples&&!!details};
 const printGroups=printAll?groups:[printRows];
 const rightGroups=reviewGroupOrder(printGroups,reviewSeed,reviewScope);
 const printSheets=printGroups.map((g,i)=>review?<KanjiReviewSheet key={i} rows={kanjiSheetRows(g,details?.readings??[],details?.words??[])} level={level} lesson={printAll?i+1:lesson} settings={effective} strokes={strokes} seed={reviewSeed+i} scope={reviewScope} rightRows={rightGroups[i]?kanjiSheetRows(rightGroups[i]!,details?.readings??[],details?.words??[]):undefined} startNumber={!printAll&&printPage!==null?printPage*settings.perPage+1:1}/>:<KanjiWritingSheet key={i} rows={kanjiSheetRows(g,details?.readings??[],details?.words??[])} level={level} lesson={printAll?i+1:lesson} settings={effective} strokes={strokes}/>);
 const inkRow=rows[Math.min(inkIndex,Math.max(0,rows.length-1))];
 const availability=sheetStrokeAvailability(loadRows.map(k=>k.kanji_character),strokes);const pending=availability.pending.length,missing=availability.missing;const requireStrokes=settings.showModel&&(settings.strokeNumbers||settings.traceNumbers);
 const [openPrint, setOpenPrint] = useState(entry==="print");
 const flags=[["showModel","Chữ mẫu & chữ tô mờ"],["showMeaning","Hán Việt & nghĩa"],["showReading","Âm On/Kun"],["showExamples","Từ ghép ví dụ"],["strokeNumbers","Số thứ tự nét ở chữ mẫu"],["traceNumbers","Số nét mờ trong ô tô"],["strokeColors","Màu phân biệt nét (bỏ chọn để in đen trắng)"]] as const;
 if(memory)return <MemoryWriting key={level+":"+lesson} title={"Tự viết Kanji "+level+" · Bài "+lesson} items={kanjiMemoryItems(sheet)} strokes={strokes} onBack={()=>setMemory(false)}/>;
 return <div className="space-y-3"><button className={control} onClick={onExit}>← Kho Kanji</button><header><div className="flex items-start justify-between gap-2"><h1 className="text-xl font-bold">Phiếu luyện viết Kanji {level}</h1>{!ink ? <StudyToolPanel title="In phiếu Kanji A4" icon="print" initiallyOpen={openPrint}><div className="space-y-3">{allLessons.length>1&&<label className="block text-sm">Phạm vi in<select className={control+" block w-full"} value={printAll?"all":"one"} onChange={e=>{setPrintAll(e.target.value==="all");setPrintPage(null);}}><option value="one">Bài hiện tại</option><option value="all">In tất cả {allLessons.length} bài {level}</option></select></label>}{!printAll&&<label className="block text-sm">Trang cần in<select className={control+" block w-full"} value={printPage??"all"} onChange={e=>setPrintPage(e.target.value==="all"?null:Number(e.target.value))}><option value="all">Cả bài</option>{Array.from({length:Math.ceil(rows.length/settings.perPage)},(_,i)=><option key={i} value={i}>Trang {i+1}</option>)}</select></label>}<ReviewPrintControls enabled={review} onChange={setReview} scope={reviewScope} onScopeChange={setReviewScope} onReshuffle={()=>setReviewSeed(()=>Math.floor(Math.random()*4294967296))}/><div className="grid gap-2 sm:grid-cols-3"><div className="sm:col-span-3 flex flex-wrap gap-2" aria-label="Mẫu phiếu">
 <button type="button" className={control} onClick={()=>(setPrintPage(null),setSettings(kanjiSheetDefaults))}>Đầy đủ</button>
 <button type="button" className={control} onClick={()=>(setPrintPage(null),setSettings({...kanjiSheetDefaults,perPage:5,copies:6,showExamples:false}))}>Chữ lớn</button>
 <button type="button" className={control} onClick={()=>(setPrintPage(null),setSettings({...kanjiSheetDefaults,trace:0,strokeColors:false,showReading:false,showExamples:false}))}>Tự nhớ cách đọc</button>
 </div><label className="text-sm">Chữ mỗi trang<select className={control+" block w-full"} value={settings.perPage} onChange={e=>{setPrintPage(null);setSettings(s=>({...s,perPage:Number(e.target.value) as 4|5|6|10}));}}>{[4,5,6,10].map(n=><option key={n} value={n}>{n===10?"10 · ưu tiên 1 trang":n}</option>)}</select></label><label className="text-sm">Ô viết mỗi chữ<select className={control+" block w-full"} value={settings.copies} onChange={e=>setSettings(s=>({...s,copies:Number(e.target.value) as 1|6|8}))}>{[1,6,8].map(n=><option key={n} value={n}>{n}</option>)}</select></label><label className="text-sm">Ô tô mờ<select className={control+" block w-full"} value={settings.trace} onChange={e=>setSettings(s=>({...s,trace:Number(e.target.value) as 0|1|2|3}))}>{[0,1,2,3].map(n=><option key={n} value={n}>{n}</option>)}</select></label></div><div className="grid gap-2 sm:grid-cols-2">{flags.map(([key,label])=><label key={key} className="text-sm"><input type="checkbox" checked={settings[key]} onChange={e=>setSettings(s=>({...s,[key]:e.target.checked}))}/> {label}</label>)}</div>{!details&&!error&&<p role="status" className="text-sm text-muted">Đang tải âm đọc và từ ghép…</p>}{error&&<p role="alert" className="text-sm">{error} <button className={control} onClick={()=>setRetry(i=>i+1)}>Thử lại</button></p>}<p className="text-xs text-muted">Chỉ hiện âm và từ ghép có dữ liệu đã được đánh dấu ok trong kho; “—” là không có mục phù hợp, không khẳng định chữ không có âm đó. Nét màu và số lấy từ KanjiVG; ô tô dùng nét và số xám mờ, ô tự viết để trống. Với bố cục 10 chữ, số nhỏ hơn; chọn 4–6 chữ để xem nét rõ. Nếu nghĩa dài, trình duyệt có thể cần thêm trang.</p>{settings.showModel&&pending>0&&<p role="status" className="text-xs text-muted">Đang tải sơ đồ nét: {loadRows.length-pending}/{loadRows.length} chữ…</p>}{settings.showModel&&missing.length>0&&<p role="alert" className="text-sm">Không tải được đầy đủ nét: {missing.join("、")}. <button className={control} onClick={()=>{setAllowIncomplete(false);setStrokeRetry(i=>i+1);}}>Tải lại nét</button></p>}{requireStrokes&&missing.length>0&&<label className="block text-sm"><input type="checkbox" checked={allowIncomplete} onChange={e=>setAllowIncomplete(e.target.checked)}/> Tôi chấp nhận in các chữ còn thiếu sơ đồ bằng mẫu font không có số nét.</label>}<a href="https://kanjivg.tagaini.net/" target="_blank" rel="noreferrer" className="block text-xs text-accent underline">KanjiVG © Ulrich Apel</a><a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" className="block text-xs text-muted underline">CC BY-SA 3.0 · sơ đồ đã đổi màu</a><p className="text-xs text-muted">{printRows.length} chữ cần in</p><button className={control+" w-full text-accent"} onClick={()=>window.print()} disabled={!printRows.length||((!details&&!error)||(settings.showModel&&pending>0)||(requireStrokes&&missing.length>0&&!allowIncomplete))}>In A4 / Lưu PDF</button></div></StudyToolPanel> : <StudyIconButton title="Mở phiếu in Kanji A4" icon="print" onClick={()=>{setOpenPrint(true);setInk(false);}}/>}</div><p className="text-sm text-muted">Bài {lesson} · {rows.length} chữ · không bỏ chữ cuối bài.</p></header><div className="flex gap-2"><button type="button" className={control} aria-pressed={ink} onClick={()=>setInk(true)}>✎ Viết theo mẫu</button><button type="button" className={control} onClick={()=>setMemory(true)} disabled={!rows.length}>Tự viết từ trí nhớ</button></div>{ink&&inkRow?<section className="space-y-3 rounded-xl border border-border p-3"><h2 className="font-semibold">{inkIndex+1}/{rows.length} · {inkRow.kanji_character} · {inkRow.han_viet}</h2><p className="text-sm">{inkRow.meaning_vi_summary}</p>{strokes[inkRow.kanji_character]&&<StrokeTutor key={inkRow.id} data={strokes[inkRow.kanji_character]!}/>}<label className="text-sm"><input type="checkbox" checked={inkTrace} onChange={e=>setInkTrace(e.target.checked)}/> Hiện mẫu mờ</label><InkPad key={inkRow.id} square expectedStrokes={strokes[inkRow.kanji_character]?.paths.length} guide={inkTrace?(strokes[inkRow.kanji_character]?<div className="h-full w-full [&>svg]:h-full [&>svg]:w-full"><SheetStrokeDiagram data={strokes[inkRow.kanji_character]!} trace colors={false} numbers/></div>:<span className="font-jp text-[min(55vw,240px)]">{inkRow.kanji_character}</span>):undefined}/><div className="flex justify-between"><button type="button" className={control} disabled={!inkIndex} onClick={()=>setInkIndex(i=>i-1)}>← Chữ trước</button><button type="button" className={control} disabled={inkIndex>=rows.length-1} onClick={()=>setInkIndex(i=>i+1)}>Chữ sau →</button></div></section>:null}{!ink&&<><style>{kanjiSheetCss+(review?reviewPrintCss("kanji-sheet-print"):"")}</style><div className="ks-preview">{printAll&&<p>Xem trước bài đầu tiên · in đủ {groups.length} bài</p>}{printSheets[0]}</div>{typeof document!=="undefined"&&createPortal(<div id="kanji-sheet-print">{printSheets}</div>,document.body)}</>}</div>;
}


