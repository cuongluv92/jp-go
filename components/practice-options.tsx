"use client";
import {practiceCount, practiceSizes, type PracticeSize, type PracticeOrder} from "@/lib/practice-selection";
const field = "block min-h-11 w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm";
export function PracticeSizePicker({value,onChange,available,unit="câu",label="Số mục mỗi lượt"}:{value:PracticeSize;onChange:(v:PracticeSize)=>void;available:number;unit?:string;label?:string}){
  return <label className="block min-w-0 text-sm">{label}<select className={field} value={value} onChange={e=>onChange(e.target.value==="all"?"all":Number(e.target.value) as PracticeSize)}>
    {practiceSizes.map(n=><option key={n} value={n}>{n==="all"?"Tất cả ("+available+" "+unit+")":n+" "+unit+(n>available?" (có "+available+")":"")}</option>)}
  </select><span className="block text-xs text-muted">Thực tế: {practiceCount(value,available)}/{available} {unit}</span></label>;
}
export function PracticeOrderPicker({value,onChange,label="Thứ tự luyện"}:{value:PracticeOrder;onChange:(v:PracticeOrder)=>void;label?:string}){
  return <label className="block min-w-0 text-sm">{label}<select className={field} value={value} onChange={e=>onChange(e.target.value as PracticeOrder)}><option value="ordered">Theo thứ tự</option><option value="random">Đảo ngẫu nhiên</option></select></label>;
}
export function PracticeOptions({size,setSize,order,setOrder,available,unit="câu"}:{size:PracticeSize;setSize:(v:PracticeSize)=>void;order:PracticeOrder;setOrder:(v:PracticeOrder)=>void;available:number;unit?:string}){
  return <div className="grid grid-cols-2 gap-2"><PracticeSizePicker value={size} onChange={setSize} available={available} unit={unit}/><PracticeOrderPicker value={order} onChange={setOrder}/></div>;
}
