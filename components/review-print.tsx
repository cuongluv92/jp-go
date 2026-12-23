import type {ReactNode,CSSProperties} from "react";
import {reviewPages,shuffledReview,type ReviewShuffleScope} from "@/lib/review-print";

export type ReviewPrintItem = {id: string; jp: ReactNode; vi: ReactNode; fields?: Record<string,ReactNode>; practice?: (pageLength:number)=>ReactNode};
export type ReviewPrintColumn = {key:string;label:string;weight?:number;lang?:"ja"|"vi";blank?:boolean};
const defaultColumns:ReviewPrintColumn[]=[{key:"jp",label:"Tiếng Nhật",lang:"ja",weight:17},{key:"vi",label:"Nghĩa",lang:"vi",weight:16}];
export function ReviewPrintControls({enabled,onChange,onReshuffle,scope="page",onScopeChange}:{enabled:boolean;onChange:(value:boolean)=>void;onReshuffle:()=>void;scope?:ReviewShuffleScope;onScopeChange?:(scope:ReviewShuffleScope)=>void}){
 return <div className="space-y-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={enabled} onChange={e=>{onChange(e.target.checked);if(e.target.checked)onReshuffle();}}/> Đảo lộn ôn tập</label>{enabled&&<><p className="text-xs text-muted">A4 dọc · trái giữ thứ tự, phải đảo ngẫu nhiên. Các tùy chọn in áp dụng cho cả hai bên.</p>{onScopeChange&&<label className="block text-sm">Phạm vi đảo thứ tự<select className="mt-1 block w-full rounded-lg border border-border bg-surface px-3 py-2" value={scope} onChange={e=>onScopeChange(e.target.value as ReviewShuffleScope)}><option value="page">Đảo riêng từng trang / nhóm in</option><option value="all">Đảo toàn bộ phạm vi in đã chọn</option></select></label>}<button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={onReshuffle}>Đảo thứ tự lại</button></>}</div>;
}
export function ReviewPrintSheet({title,items,seed,pageSize=12,startNumber=1,columns=defaultColumns,showNumber=true,writeColumns=1,showHeader=false,fontPt=9.5,japanesePt=10.5,rowMm=13,paddingMm=.8,footer,previewOnly=false,scope="page",rightItems,numberWeight=4,writeWeight=13}:{title:string;items:readonly ReviewPrintItem[];seed:number;pageSize?:number;startNumber?:number;columns?:readonly ReviewPrintColumn[];showNumber?:boolean;writeColumns?:number;showHeader?:boolean;fontPt?:number;japanesePt?:number;rowMm?:number;paddingMm?:number;footer?:ReactNode;previewOnly?:boolean;scope?:ReviewShuffleScope;rightItems?:readonly ReviewPrintItem[];numberWeight?:number;writeWeight?:number}){
 const pages=reviewPages(items,pageSize);
 const globalRight=rightItems??(scope==="all"?shuffledReview(items,seed):undefined);
 const cols:ReviewPrintColumn[]=[...(showNumber?[{key:"number",label:"STT",weight:numberWeight}]:[]),...columns,...Array.from({length:writeColumns},(_,i)=>({key:"blank"+i,label:writeColumns===1?"Luyện viết":"Lần "+(i+1),weight:writeWeight,blank:true}))];
 if(!cols.length)return null;
 const total=cols.reduce((s,c)=>s+(c.weight??16),0);
 const both=[...cols,...cols];
 return <>{(previewOnly?pages.slice(0,1):pages).map((page,p)=>{
  const other=globalRight?globalRight.slice(p*pageSize,p*pageSize+page.length):shuffledReview(page,seed+p);
  const style={"--review-font":fontPt+"pt","--review-jp":japanesePt+"pt","--review-row":rowMm+"mm","--review-padding":paddingMm+"mm"} as CSSProperties;
  return <section className="review-print-page" key={p} style={style}><h1>{title} · Ôn tập{pages.length>1?" · Phần "+(p+1)+"/"+pages.length:""}</h1>
   {showHeader&&<p className="review-header">Họ tên: ....................................　Ngày: ....................　{items.length} mục</p>}
   <table><colgroup>{both.map((c,i)=><col key={i} style={{width:(50*(c.weight??16)/total)+"%"}}/>)}</colgroup>
    <thead><tr><th colSpan={cols.length}>Thứ tự gốc</th><th className="review-split" colSpan={cols.length}>Đảo thứ tự</th></tr><tr>{both.map((c,i)=><th className={i===cols.length?"review-split":undefined} key={i}>{c.label}</th>)}</tr></thead>
    <tbody>{page.map((item,i)=><tr key={item.id}>{both.map((c,j)=>{
      const value=j<cols.length?item:other[i];
      const cls=[c.blank?"review-blank":c.key==="number"?"review-num":"",j===cols.length?"review-split":""].filter(Boolean).join(" ");
      return <td key={j} className={cls||undefined} lang={c.lang}>{c.blank?null:c.key==="number"?startNumber+p*pageSize+i:c.key==="jp"?value.jp:c.key==="vi"?value.vi:c.key==="practice"?value.practice?.(page.length):value.fields?.[c.key]}</td>;
    })}</tr>)}</tbody>
   </table>{footer&&<div className="review-footer">{footer}</div>}</section>
 })}</>;
}
export function reviewPrintCss(id:string){
 return `
 .review-print-page{font:var(--review-font,9.5pt)/1.35 Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;background:#fff;color:#111;width:194mm;max-width:none;margin:0 auto 6mm}
 .review-print-page h1{font-size:13pt;text-align:center;margin:0 0 2mm}
 .review-print-page table{border-collapse:collapse;table-layout:fixed;width:100%}
 .review-print-page th,.review-print-page td{box-sizing:border-box;border:1px solid #777;padding:var(--review-padding,.8mm);vertical-align:middle;white-space:pre-wrap;overflow-wrap:anywhere}
 .review-print-page th{font-weight:700;text-align:center;background:#eee;line-height:1.1;padding:.4mm}
 .review-print-page td{height:var(--review-row,13mm)}
 .review-print-page .review-split{border-left:2px solid #333}
 .review-print-page td[lang=ja]{font-size:var(--review-jp,10.5pt)}
 .review-print-page .review-num{text-align:center;font-size:.85em}
 .review-print-page td p{margin:0 0 .5mm}
 .review-print-page .n5-review-question{margin:0!important}
 .review-print-page .review-header,.review-print-page .review-footer{font-size:8pt;margin:1mm 0}
 .review-print-page ruby{ruby-position:over}
 .review-print-page rt{font-size:.55em}
 .review-print-page .review-stroke{width:min(100%,18mm);aspect-ratio:1;margin:auto;display:flex;align-items:center;justify-content:center;font-size:22pt}
 .review-print-page .review-stroke svg{width:100%;height:100%}
 .review-print-page .review-writing{display:grid;gap:.6mm;grid-template-columns:repeat(var(--review-copies),minmax(0,1fr))}
 .review-print-page .review-write-cell{position:relative;aspect-ratio:1;max-width:18mm;width:100%;justify-self:center;border:1px solid #888;display:flex;align-items:center;justify-content:center;font-size:12pt}
 .review-print-page .review-write-cell svg{position:absolute;inset:0;width:100%;height:100%}
 .review-print-page .review-write-cell span{color:#bbb!important;line-height:1}
 @media print{
 @page{size:A4 portrait;margin:8mm}
 #${id} .review-print-page{width:auto;max-width:none;margin:0;break-after:page;page-break-after:always}
 #${id} .review-print-page:last-child{break-after:auto;page-break-after:auto}
 #${id} .review-print-page thead{display:table-header-group}
 #${id} .review-print-page tr{break-inside:avoid;page-break-inside:avoid}
 #${id} .review-print-page .ks-diagram,#${id} .review-print-page .review-write-cell{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 }`;
}

