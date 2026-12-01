"use client";
import {useEffect,useRef,useState,type PointerEvent,type ReactNode} from "react";
import type {InkDrawing} from "@/lib/ink-match";
type Point={x:number;y:number};
type Stroke=Point[];
export const inkLimit=12000;
export function inkPoint(x:number,y:number,rect:{left:number;top:number;width:number;height:number},width:number,height:number):Point{
 return {x:Math.max(0,Math.min(width,(x-rect.left)/Math.max(1,rect.width)*width)),y:Math.max(0,Math.min(height,(y-rect.top)/Math.max(1,rect.height)*height))};
}
const btn="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium disabled:opacity-40";
export function InkPad({square=false,guide,label="Bảng viết tay",disabled=false,expectedStrokes,onStrokeCountChange,onInkChange}:{square?:boolean;guide?:ReactNode;label?:string;disabled?:boolean;expectedStrokes?:number;onStrokeCountChange?:(count:number)=>void;onInkChange?:(drawing:InkDrawing)=>void}){
 const width=square?300:600,height=square?300:200;
 const [strokes,setStrokes]=useState<Stroke[]>([]),[penOnly,setPenOnly]=useState(false),[redo,setRedo]=useState<Stroke[]>([]),[large,setLarge]=useState(false),[grid,setGrid]=useState(true),[weight,setWeight]=useState(3.5);
 const active=useRef<{id:number;points:Stroke}|null>(null);
 const total=useRef(0);
 useEffect(()=>{onStrokeCountChange?.(strokes.length);},[onStrokeCountChange,strokes.length]);
 useEffect(()=>{onInkChange?.(strokes);},[onInkChange,strokes]);
 function point(e:PointerEvent<SVGSVGElement>){return inkPoint(e.clientX,e.clientY,e.currentTarget.getBoundingClientRect(),width,height);}
 function start(e:PointerEvent<SVGSVGElement>){if(disabled||active.current||total.current>=inkLimit||(penOnly&&e.pointerType!=="pen")||(e.pointerType==="mouse"&&e.button!==0))return;e.preventDefault();setRedo([]);const points=[point(e)];try{e.currentTarget.setPointerCapture(e.pointerId);}catch{}active.current={id:e.pointerId,points};total.current++;setStrokes(s=>[...s,points]);}
 function move(e:PointerEvent<SVGSVGElement>){const a=active.current;if(!a||a.id!==e.pointerId||disabled||total.current>=inkLimit)return;e.preventDefault();const rect=e.currentTarget.getBoundingClientRect();const samples=e.nativeEvent.getCoalescedEvents?.()??[];const incoming=samples.length?samples:[e.nativeEvent];const points=[...a.points];for(const sample of incoming){if(total.current>=inkLimit)break;const p=inkPoint(sample.clientX,sample.clientY,rect,width,height),last=points.at(-1)!;if(Math.hypot(p.x-last.x,p.y-last.y)<1)continue;points.push(p);total.current++;}if(points.length===a.points.length)return;a.points=points;setStrokes(s=>[...s.slice(0,-1),points]);}
 function end(e:PointerEvent<SVGSVGElement>){if(active.current?.id!==e.pointerId)return;active.current=null;try{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}catch{}}
 function undo(){if(active.current||!strokes.length)return;const last=strokes.at(-1)!;total.current=Math.max(0,total.current-last.length);setRedo(r=>[...r,last]);setStrokes(strokes.slice(0,-1));}
 function restore(){if(active.current||!redo.length)return;const last=redo.at(-1)!;if(total.current+last.length>inkLimit)return;total.current+=last.length;setStrokes(s=>[...s,last]);setRedo(r=>r.slice(0,-1));}
 function clear(){active.current=null;total.current=0;setRedo([]);setStrokes([]);}
 return <div className="space-y-2"><div className={"relative w-full overflow-hidden rounded-xl border border-border bg-surface "+(square&&!large?"mx-auto max-w-[420px]":square?"mx-auto max-w-[720px]":"")} style={{aspectRatio:width+"/"+height}}>
 {guide&&<div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">{guide}</div>}
 <svg role="img" aria-label={label} viewBox={"0 0 "+width+" "+height} className="absolute inset-0 h-full w-full select-none" style={{touchAction:"none",WebkitUserSelect:"none"}} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
 {grid&&<g stroke="currentColor" strokeOpacity=".18" fill="none" strokeDasharray="5 6">{square?<path d="M150 0V300M0 150H300M0 0L300 300M0 300L300 0"/>:<path d="M0 50H600M0 100H600M0 150H600"/>}</g>}
 {strokes.map((s,i)=>s.length===1?<circle key={i} cx={s[0].x} cy={s[0].y} r={weight/2} fill="currentColor"/>:<polyline key={i} points={s.map(p=>p.x+","+p.y).join(" ")} stroke="currentColor" fill="none" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round"/>)}
 </svg></div><div className="flex flex-wrap items-center gap-2"><button type="button" className={btn} disabled={!strokes.length||disabled} onClick={undo}>Hoàn tác</button><button type="button" className={btn} disabled={!redo.length||disabled} onClick={restore}>Làm lại nét</button><button type="button" className={btn} disabled={!strokes.length||disabled} onClick={clear}>Xóa nét</button><label className="text-xs"><input type="checkbox" checked={penOnly} disabled={disabled} onChange={e=>setPenOnly(e.target.checked)}/> Chỉ nhận bút</label>{square&&<button type="button" className={btn} aria-pressed={large} onClick={()=>setLarge(x=>!x)}>{large?"Khung thường":"Khung lớn"}</button>}<label className="text-xs"><input type="checkbox" checked={grid} onChange={e=>setGrid(e.target.checked)}/> Đường kẻ</label><label className="text-xs">Độ đậm <select className={btn} value={weight} onChange={e=>setWeight(Number(e.target.value))}><option value={2}>Mảnh</option><option value={3.5}>Vừa</option><option value={5}>Đậm</option></select></label><span className="text-xs text-muted">{strokes.length} nét{expectedStrokes!==undefined?" / "+expectedStrokes+" nét mẫu":""}</span></div>{expectedStrokes!==undefined&&strokes.length>0&&<p className="text-xs" role="status">{strokes.length===expectedStrokes?"Số nét khớp mẫu; hãy đối chiếu hình dạng và thứ tự.":strokes.length<expectedStrokes?"Còn thiếu "+(expectedStrokes-strokes.length)+" nét so với mẫu.":"Nhiều hơn mẫu "+(strokes.length-expectedStrokes)+" nét."}</p>}<p className="text-xs text-muted">Viết bằng ngón tay, bút cảm ứng hoặc chuột. Nét chỉ giữ trong phiên của bảng, không gửi lên máy chủ. Không tự nhận dạng hoặc chấm nét. Đổi cỡ khung và độ đậm không xóa nét đã viết.</p></div>;
}
export function AnswerInk({disabled=false}:{disabled?:boolean}){
 const [open,setOpen]=useState(false),[opened,setOpened]=useState(false);
 return <div className="space-y-1"><button type="button" className={btn} aria-expanded={open} onClick={()=>{setOpened(true);setOpen(v=>!v);}}>{open?"Ẩn bảng viết tay":"✎ Bảng viết tay"}</button>{opened&&<div hidden={!open}><InkPad disabled={disabled}/><p className="text-xs text-muted">Để chấm tự động, nhập chữ vào ô đáp án. iPad hỗ trợ Apple Pencil/Scribble có thể viết thẳng vào ô nhập chữ nếu đã bật ngôn ngữ tương ứng. Bảng nét này dùng để làm nháp và tự đối chiếu. Ẩn bảng không xóa nét đã viết trong câu hiện tại.</p></div>}</div>;
}
