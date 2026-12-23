import type {ReactNode} from "react";
import {reviewPages,shuffledReview} from "@/lib/review-print";

export type ReviewPrintItem = {id: string; jp: ReactNode; vi: ReactNode};
export function ReviewPrintControls({enabled,onChange,onReshuffle}:{enabled:boolean;onChange:(value:boolean)=>void;onReshuffle:()=>void}){
 return <div className="space-y-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={enabled} onChange={e=>{onChange(e.target.checked);if(e.target.checked)onReshuffle();}}/> Đảo lộn ôn tập (8 cột)</label>{enabled&&<><p className="text-xs text-muted">A4 dọc · bên trái thứ tự gốc, bên phải đảo ngẫu nhiên; mỗi bên có STT, tiếng Nhật, nghĩa, ô luyện viết.</p><button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={onReshuffle}>Đảo thứ tự lại</button></>}</div>;
}
export function ReviewPrintSheet({title,items,seed,pageSize=12,startNumber=1}:{title:string;items:readonly ReviewPrintItem[];seed:number;pageSize?:number;startNumber?:number}){
 const pages=reviewPages(items,pageSize);
 return <>{pages.map((page,p)=>{
  const other=shuffledReview(page,seed+p);
  return <section className="review-print-page" key={p}><h1>{title} · Ôn tập{pages.length>1?" · Phần "+(p+1)+"/"+pages.length:""}</h1>
   <table><colgroup>{[4,17,16,13,4,17,16,13].map((w,i)=><col key={i} style={{width:w+"%"}}/>)}</colgroup>
    <thead><tr><th colSpan={4}>Thứ tự gốc</th><th colSpan={4}>Đảo thứ tự</th></tr><tr>{["STT","Tiếng Nhật","Nghĩa","Luyện viết","STT","Tiếng Nhật","Nghĩa","Luyện viết"].map((s,i)=><th key={i}>{s}</th>)}</tr></thead>
    <tbody>{page.map((item,i)=><tr key={item.id}><td className="review-num">{startNumber+p*pageSize+i}</td><td lang="ja">{item.jp}</td><td lang="vi">{item.vi}</td><td className="review-blank"/><td className="review-num">{startNumber+p*pageSize+i}</td><td lang="ja">{other[i].jp}</td><td lang="vi">{other[i].vi}</td><td className="review-blank"/></tr>)}</tbody>
   </table></section>
 })}</>;
}
export function reviewPrintCss(id:string){
 return `
 .review-print-page{font:9.5pt/1.35 Arial,"Noto Sans JP","Hiragino Kaku Gothic ProN",Meiryo,sans-serif;background:#fff;color:#111;width:194mm;max-width:none;margin:0 auto 6mm}
 .review-print-page h1{font-size:13pt;text-align:center;margin:0 0 3mm}
 .review-print-page table{border-collapse:collapse;table-layout:fixed;width:100%}
 .review-print-page th,.review-print-page td{border:1px solid #777;padding:.8mm;vertical-align:middle;white-space:pre-wrap;overflow-wrap:anywhere}
 .review-print-page th{font-weight:700;text-align:center;background:#eee}
 .review-print-page td{height:13mm}
 .review-print-page td:nth-child(5),.review-print-page th:nth-child(5){border-left:2px solid #333}
 .review-print-page td[lang=ja]{font-size:10.5pt}
 .review-print-page .review-num{text-align:center}
 .review-print-page ruby{ruby-position:over}
 .review-print-page rt{font-size:.55em}
 @media print{
 @page{size:A4 portrait;margin:8mm}
 #${id} .review-print-page{width:auto;max-width:none;margin:0;break-after:page;page-break-after:always}
 #${id} .review-print-page:last-child{break-after:auto;page-break-after:auto}
 #${id} .review-print-page thead{display:table-header-group}
 #${id} .review-print-page tr{break-inside:avoid;page-break-inside:avoid}
 }`;
}
