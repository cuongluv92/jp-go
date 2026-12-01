"use client";
import {useEffect,useRef,useState} from "react";
import {loadSheetStrokes,type SheetStrokeMap} from "@/lib/kanji-sheet-strokes";
import {matchLimit,normalizeInk,rankInk,sampleStrokeModel,type InkDrawing} from "@/lib/ink-match";
export function InkMatch({drawing,glyphs,strokes}:{drawing:InkDrawing;glyphs:readonly string[];strokes?:SheetStrokeMap}){
 const [status,setStatus]=useState(""),[rank,setRank]=useState<ReturnType<typeof rankInk>>([]),[busy,setBusy]=useState(false);
 const controller=useRef<AbortController|null>(null);
 useEffect(()=>()=>controller.current?.abort(),[]);
 const candidates=[...new Set(glyphs)];
 if(!drawing.length||!candidates.length)return null;
 async function match(){controller.current?.abort();const c=new AbortController();controller.current=c;setBusy(true);setRank([]);setStatus("Đang đối chiếu trên thiết bị…");
 try{
  const data:SheetStrokeMap={};for(const glyph of candidates)if(strokes?.[glyph])data[glyph]=strokes[glyph];
  await loadSheetStrokes(candidates.filter(g=>!data[g]),c.signal,batch=>Object.assign(data,batch));
  if(c.signal.aborted)return;
  const models=candidates.flatMap(g=>{const model=data[g];if(!model)return [];try{return [{glyph:g,drawing:sampleStrokeModel(model)}];}catch{return [];}});
  const result=rankInk(drawing,models);
  setRank(result.slice(0,3));setStatus(models.length===0?"Không có mẫu hình học để đối chiếu.":!result.length?"Nét viết quá ngắn hoặc không đủ dữ liệu.":"Đã so với "+models.length+"/"+candidates.length+" mẫu trong bài. Kết quả chỉ là thứ tự gần giống, không phải xác suất đúng.");
 }catch{if(!c.signal.aborted)setStatus("Thiết bị không đối chiếu được; hãy tự so với đáp án.");}
 finally{if(!c.signal.aborted)setBusy(false);}
 }
 return <div className="space-y-2 rounded-xl border border-border p-3"><strong>Gợi ý nhận dạng nét · thử nghiệm</strong><p className="text-xs text-muted">Chỉ so hình và số nét của một chữ với các mẫu KanjiVG trong bài; không nhận dạng cả từ/câu, không tự chấm điểm. Nét viết không gửi đi.</p>{candidates.length>matchLimit?<p className="text-sm">Bài có trên {matchLimit} mặt chữ. Hãy lọc nhóm nhỏ hơn để đối chiếu.</p>:<button type="button" className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" disabled={busy||!normalizeInk(drawing).length} onClick={()=>void match()}>{busy?"Đang đối chiếu…":"Tìm chữ gần giống"}</button>}{status&&<p role="status" className="text-xs">{status}</p>}{rank.length>0&&<div className="flex flex-wrap gap-2">{rank.map((r,i)=><div key={r.glyph} className="rounded-lg border border-border px-4 py-2"><span className="block text-xs text-muted">#{i+1}</span><strong lang="ja" className="font-jp text-3xl">{r.glyph}</strong></div>)}</div>}<p className="text-xs text-muted">Mẫu hình học KanjiVG © Ulrich Apel · CC BY-SA 3.0.</p></div>;
}
