"use client";
import type {CSSProperties} from "react";
import type {ReviewShuffleScope} from "@/lib/review-print";
import {ReviewPrintSheet} from "./review-print";
import {ReviewStrokeModel,ReviewStrokeWriting,SheetStrokeDiagram} from "./kanji-writing-practice";
import type {KanjiSheetRow} from "@/lib/kanji-sheet";
import {radicalPrintPages,radicalPrintDensity,radicalPrintCellCount,type RadicalPrintSettings} from "@/lib/radical-print";
import {KANJI_VG_CREDIT,type SheetStrokeMap} from "@/lib/kanji-sheet-strokes";
export const radicalPrintCss=`
.rs-page{box-sizing:border-box;width:186mm;height:270mm;margin:0 auto 4mm;color:#111;background:#fff;font:9pt/1.22 Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;display:grid;grid-template-rows:17mm minmax(0,1fr) 5mm;overflow-wrap:anywhere}
.rs-page *{box-sizing:border-box}
.rs-head h1{font-size:15pt;text-align:center;margin:0 0 2mm}
.rs-head p{font-size:9pt;margin:0}
.rs-body{display:grid;grid-template-rows:repeat(var(--rs-slots),minmax(0,1fr));min-height:0}
.rs-row{display:grid;grid-template-columns:54mm minmax(0,1fr);align-items:center;gap:2mm;border-top:1px solid #aaa;padding:.6mm 0;min-height:0;break-inside:avoid}
.rs-meta{display:flex;align-items:center;gap:1.6mm;min-width:0}
.rs-model{width:var(--rs-model);height:var(--rs-model);flex:none;position:relative;border:1px solid #777;display:flex;align-items:center;justify-content:center;font-size:var(--rs-glyph)}
.rs-info{min-width:0;flex:1;font-size:var(--rs-font);line-height:1.15}
.rs-info p{margin:0 0 .5mm}
.rs-info .rs-missing{color:#555;font-size:6.5pt}
.rs-writing{display:grid;grid-template-columns:repeat(var(--rs-copies),minmax(0,1fr));gap:.8mm;align-items:center;justify-items:center;min-width:0}
.rs-cell{width:min(100%,var(--rs-cell));aspect-ratio:1;border:1px solid #888;position:relative;display:flex;align-items:center;justify-content:center;font-size:var(--rs-glyph)}
.rs-cell svg,.rs-model svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.rs-cell .ks-trace{color:#bbb;line-height:1}
.rs-footer{font-size:6.5pt;color:#555;text-align:right;align-self:end;margin:0}
.rs-page[data-density="5"]{--rs-cell:22mm;--rs-model:24mm;--rs-font:9pt;--rs-glyph:31pt}
.rs-page[data-density="10"]{--rs-cell:22mm;--rs-model:20mm;--rs-font:8.5pt;--rs-glyph:27pt}
.rs-page[data-density="15"]{--rs-cell:15mm;--rs-model:14mm;--rs-font:8pt;--rs-glyph:21pt}
.rs-page[data-density="20"]{--rs-cell:11.4mm;--rs-model:11mm;--rs-font:7pt;--rs-glyph:17pt}
.rs-page[data-density="20"] .rs-row{padding:.25mm 0}
.rs-page[data-density="20"] .rs-meta{gap:1mm}
.rs-page[data-density="20"] .rs-info p{margin:0}
.rs-page[data-density="20"] .rs-info .rs-missing{font-size:6pt}
.rs-preview{overflow:auto;background:white;border:1px solid #bbb;border-radius:8px;padding:8px}
@media print{
 #kanji-sheet-print .rs-page{width:186mm;height:270mm;margin:0;break-after:page;page-break-after:always}
 #kanji-sheet-print .rs-page:last-child{break-after:auto;page-break-after:auto}
 #kanji-sheet-print .rs-page .ks-diagram,#kanji-sheet-print .rs-page .ks-trace{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
`;
export function RadicalPrintSheet({rows,settings,strokes={},previewOnly=false}:{rows:readonly KanjiSheetRow[];settings:RadicalPrintSettings;strokes?:SheetStrokeMap;previewOnly?:boolean}){
 const pages=radicalPrintPages(rows,settings.perPage);
 return <>{(previewOnly?pages.slice(0,1):pages).map((page,p)=>{const density=radicalPrintDensity(page.length);return <section key={p} className="rs-page" data-density={density} style={{"--rs-slots":Math.max(5,page.length),"--rs-copies":settings.copies} as CSSProperties}><header className="rs-head"><h1>部首練習 · Luyện viết bộ thủ</h1><p>Họ tên: ................................　Ngày: ....................　Trang {p+1}/{pages.length} · {rows.length} bộ</p></header><div className="rs-body">{page.map(k=>{const stroke=strokes[k.kanji_character];return <article className="rs-row" data-radical-id={k.id} key={k.id}><div className="rs-meta"><div className="rs-model" lang="ja">{stroke?<SheetStrokeDiagram data={stroke} colors={settings.colors} numbers={settings.numbers}/>:k.kanji_character}</div><div className="rs-info"><p><strong>{k.han_viet}</strong> · {stroke?.paths.length??k.stroke_count} nét</p><p>{k.meaning_vi_summary}</p>{stroke===null&&settings.numbers&&<p className="rs-missing">Chưa có sơ đồ nét</p>}</div></div><div className="rs-writing">{Array.from({length:radicalPrintCellCount(page.length,settings.copies)},(_,i)=><div className="rs-cell" key={i}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M0 100L100 0" fill="none" stroke="#c9c9c9" strokeWidth=".5" strokeDasharray="2 3"/></svg>{i<settings.trace&&(stroke?<SheetStrokeDiagram data={stroke} trace colors={false} numbers={settings.numbers}/>:<span className="ks-trace" lang="ja">{k.kanji_character}</span>)}</div>)}</div></article>})}</div><p className="rs-footer">{page.some(k=>strokes[k.kanji_character])?KANJI_VG_CREDIT:"JP-GO · 部首練習"}</p></section>})}</>;
}


export function RadicalReviewSheet({rows,settings,strokes={},seed,previewOnly=false,scope="page"}:{rows:readonly KanjiSheetRow[];settings:RadicalPrintSettings;strokes?:SheetStrokeMap;seed:number;previewOnly?:boolean;scope?:ReviewShuffleScope}){
 return <ReviewPrintSheet title="214 bộ thủ · 部首" seed={seed} scope={scope} pageSize={settings.perPage} previewOnly={previewOnly} showHeader writeColumns={0} columns={[{key:"jp",label:"Chữ mẫu",lang:"ja",weight:16},{key:"vi",label:"Nghĩa",weight:20},{key:"practice",label:"Ô luyện viết",weight:40}]} fontPt={settings.perPage>=15?8:9} rowMm={settings.perPage>=15?10:16} footer={rows.some(k=>strokes[k.kanji_character])?KANJI_VG_CREDIT:undefined} items={rows.map(k=>{const glyph=k.kanji_character,stroke=strokes[glyph];return {id:k.id,jp:<ReviewStrokeModel glyph={glyph} stroke={stroke} colors={settings.colors} numbers={settings.numbers}/>,vi:<><strong>{k.han_viet}</strong> · {stroke?.paths.length??k.stroke_count} nét<br/>{k.meaning_vi_summary}{stroke===null&&settings.numbers&&<p>Chưa có sơ đồ nét</p>}</>,practice:pageLength=><ReviewStrokeWriting glyph={glyph} stroke={stroke} copies={radicalPrintCellCount(pageLength,settings.copies)} trace={settings.trace} numbers={settings.numbers}/>};})}/>;
}
