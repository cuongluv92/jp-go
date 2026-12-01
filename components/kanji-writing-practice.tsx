"use client";
import {useEffect,useState} from "react";
import {createPortal} from "react-dom";
import {createClient} from "@/lib/supabase/client";
import type {KanjiRow,KanjiReadingRow,KanjiWordRow} from "@/lib/data/kanji-service";
import {kanjiSheetDefaults,kanjiSheetRows,kanjiSheetPages,type KanjiSheetSettings,type KanjiSheetRow} from "@/lib/kanji-sheet";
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
.ks-model{flex:0 0 15mm;height:15mm;font-size:29pt;display:flex;align-items:center;justify-content:center;border:1px solid #777}
.ks-writing{display:grid;grid-template-columns:repeat(var(--ks-copies),minmax(0,1fr));gap:1mm}
.ks-cell{position:relative;width:min(100%,var(--ks-cell));aspect-ratio:1;justify-self:center;border:1px solid #888;display:flex;align-items:center;justify-content:center;font-size:var(--ks-glyph);overflow:visible}
.ks-cell svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ks-cell span{position:relative;line-height:1}
.ks-trace{color:#bbb!important}
.ks-index{font-size:9pt}
.ks-page[data-per-page="4"]{--ks-cell:24mm;--ks-glyph:48pt}
.ks-page[data-per-page="5"]{--ks-cell:20mm;--ks-glyph:40pt}
.ks-page[data-per-page="6"]{--ks-cell:17mm;--ks-glyph:34pt}
.ks-page[data-per-page="10"]{--ks-cell:18mm;--ks-glyph:28pt}
.ks-page[data-per-page="10"] .ks-row{display:grid;grid-template-columns:54mm minmax(0,1fr);align-items:center;gap:2mm;padding:1mm 0}
.ks-page[data-per-page="10"] .ks-info{font-size:8pt;line-height:1.2}
.ks-page[data-per-page="10"] .ks-model{flex-basis:11mm;height:11mm;font-size:22pt}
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
}
`;
export function KanjiWritingSheet({rows,level,lesson,settings}:{rows:KanjiSheetRow[];level:string;lesson:number;settings:KanjiSheetSettings}){
 const pages=kanjiSheetPages(rows,settings.perPage);
 return <>{pages.map((page,p)=><section key={p} className="ks-page" data-per-page={settings.perPage} lang="vi" style={{"--ks-copies":settings.copies} as React.CSSProperties}>
  <h1 className="ks-heading">漢字練習 · {level} · Bài {lesson}</h1><p className="ks-subtitle">Họ tên: ..................................　Ngày: ....................　Nhóm {p+1}/{pages.length} · {rows.length} chữ</p>
  {page.map((k,i)=><article className="ks-row" key={k.id}><div className="ks-meta">{settings.showModel&&<div className="ks-model" lang="ja">{k.kanji_character}</div>}<div className="ks-info"><p><span className="ks-index">{p*settings.perPage+i+1}. </span>{settings.showMeaning&&<><strong>{k.han_viet}</strong>{k.meaning_vi_summary?" · "+k.meaning_vi_summary:""}</>}{k.stroke_count!==null&&<> · {k.stroke_count} nét</>}{k.radical&&<> · Bộ {k.radical}</>}</p>{settings.showReading&&<p>On: {k.on.join("・")||"—"}　Kun: {k.kun.join("・")||"—"}</p>}{settings.showExamples&&k.examples.map((x,j)=><p key={j}><span lang="ja">{x.jp}（{x.kana}）</span> · {x.vi}</p>)}</div></div><div className="ks-writing">{Array.from({length:settings.copies},(_,j)=><div className="ks-cell" key={j}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M0 100L100 0" fill="none" stroke="#c9c9c9" strokeWidth=".5" strokeDasharray="2 3"/></svg>{settings.showModel&&j<settings.trace&&<span className="ks-trace" lang="ja">{k.kanji_character}</span>}</div>)}</div></article>)}
 </section>)}</>;
}
export function KanjiWritingPractice({rows,level,lesson,onExit}:{rows:KanjiRow[];level:string;lesson:number;onExit:()=>void}){
 const [settings,setSettings]=useState(kanjiSheetDefaults);const [details,setDetails]=useState<{readings:KanjiReadingRow[];words:KanjiWordRow[]}|null>(null);const [error,setError]=useState("");const [retry,setRetry]=useState(0);
 useEffect(()=>{let canceled=false;async function load(){setError("");setDetails(null);try{const supabase=createClient();const ids=rows.map(k=>k.id);const [r,w]=await Promise.all([supabase.from("jp_kanji_readings").select("*").in("kanji_id",ids).order("is_main",{ascending:false}),supabase.from("jp_kanji_words").select("*").in("kanji_id",ids).order("created_at",{ascending:true})]);if(r.error||w.error)throw r.error??w.error;if(!canceled)setDetails({readings:(r.data??[]) as KanjiReadingRow[],words:(w.data??[]) as KanjiWordRow[]});}catch{if(!canceled)setError("Không tải được âm đọc và từ ghép. Có thể thử lại hoặc in phiếu mặt chữ.");}}void load();return()=>{canceled=true};},[rows,retry]);
 const sheet=kanjiSheetRows(rows,details?.readings??[],details?.words??[]);
 const effective={...settings,showReading:settings.showReading&&!!details,showExamples:settings.showExamples&&!!details};
 const props={rows:sheet,level,lesson,settings:effective};
 const flags=[["showModel","Chữ mẫu & chữ tô mờ"],["showMeaning","Hán Việt & nghĩa"],["showReading","Âm On/Kun"],["showExamples","Từ ghép ví dụ"]] as const;
 return <div className="space-y-3"><button className={control} onClick={onExit}>← Kho Kanji</button><header><h1 className="text-xl font-bold">Phiếu luyện viết Kanji {level}</h1><p className="text-sm text-muted">Bài {lesson} · {rows.length} chữ · không bỏ chữ cuối bài.</p></header><section className="space-y-3 rounded-xl border border-border p-3"><div className="grid gap-2 sm:grid-cols-3"><label className="text-sm">Chữ mỗi trang<select className={control+" block w-full"} value={settings.perPage} onChange={e=>setSettings(s=>({...s,perPage:Number(e.target.value) as 4|5|6|10}))}>{[4,5,6,10].map(n=><option key={n} value={n}>{n===10?"10 · ưu tiên 1 trang":n}</option>)}</select></label><label className="text-sm">Ô viết mỗi chữ<select className={control+" block w-full"} value={settings.copies} onChange={e=>setSettings(s=>({...s,copies:Number(e.target.value) as 6|8}))}>{[6,8].map(n=><option key={n} value={n}>{n}</option>)}</select></label><label className="text-sm">Ô tô mờ<select className={control+" block w-full"} value={settings.trace} onChange={e=>setSettings(s=>({...s,trace:Number(e.target.value) as 0|1|2|3}))}>{[0,1,2,3].map(n=><option key={n} value={n}>{n}</option>)}</select></label></div><div className="grid gap-2 sm:grid-cols-2">{flags.map(([key,label])=><label key={key} className="text-sm"><input type="checkbox" checked={settings[key]} onChange={e=>setSettings(s=>({...s,[key]:e.target.checked}))}/> {label}</label>)}</div>{!details&&!error&&<p role="status" className="text-sm text-muted">Đang tải âm đọc và từ ghép…</p>}{error&&<p role="alert" className="text-sm">{error} <button className={control} onClick={()=>setRetry(i=>i+1)}>Thử lại</button></p>}<p className="text-xs text-muted">Chỉ hiện âm và từ ghép có dữ liệu đã được đánh dấu ok trong kho; “—” là không có mục phù hợp, không khẳng định chữ không có âm đó. Mẫu tô là chữ font, không phải sơ đồ thứ tự nét. Xem thứ tự nét ở trang chi tiết từng chữ. Nếu nghĩa dài, trình duyệt có thể cần thêm trang.</p><button className={control+" w-full text-accent"} onClick={()=>window.print()} disabled={!rows.length||(!details&&!error)}>In A4 / Lưu PDF</button></section><style>{kanjiSheetCss}</style><div className="ks-preview"><KanjiWritingSheet {...props}/></div>{typeof document!=="undefined"&&createPortal(<div id="kanji-sheet-print"><KanjiWritingSheet {...props}/></div>,document.body)}</div>;
}
