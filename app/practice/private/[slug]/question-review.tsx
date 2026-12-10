"use client";
import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Field = "explanation" | "script" | "translation";
export type ReviewAvailable = Partial<Record<Field, boolean>>;
export type ReviewDetail = Partial<Record<Field | "source", string>>;
const labels: Record<Field,string> = {
  explanation: "Xem giải thích", script: "Xem lời thoại", translation: "Xem bản dịch",
};
export function canRevealReview(part:string, submitted:boolean) {
  return !part.startsWith("mock_") || submitted;
}
export function availableReviewFields(available:ReviewAvailable|undefined, listening:boolean):Field[] {
  const fields:Field[] = listening?["explanation","script","translation"]:["explanation","translation"];
  return fields.filter(field=>available?.[field]===true);
}

type DialogueRow = { japanese:string; vietnamese?:string };
function sourceLines(value:string|undefined):string[] {
  return (value??"").replace(/\\r\\n|\\n|\\r/g,"\n").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
}
function speaker(line:string):string|undefined {
  const prefix=line.match(/^([^:：]{1,16})[:：]/)?.[1].trim().toLowerCase();
  if(!prefix) return undefined;
  if(["男","男性","男の人","nam","người nam"].includes(prefix)) return "male";
  if(["女","女性","女の人","nữ","người nữ"].includes(prefix)) return "female";
  if(["問","質問","問題","câu hỏi","hỏi"].includes(prefix)) return "question";
  if(["先生","giáo viên","thầy","cô"].includes(prefix)) return "teacher";
  if(["a","b","c","d","1","2","3","4"].includes(prefix)) return prefix;
  return undefined;
}
export function dialogueRows(script:string|undefined,translation:string|undefined):DialogueRow[] {
  const jp=sourceLines(script), vi=sourceLines(translation);
  const paired=jp.length>0&&jp.length===vi.length&&jp.every((line,i)=>{
    const role=speaker(line);
    return role!==undefined&&role===speaker(vi[i]);
  });
  return jp.map((japanese,i)=>paired?{japanese,vietnamese:vi[i]}:{japanese});
}
function N5Dialogue({script,translation}:{script:string;translation?:string}) {
  const rows=dialogueRows(script,translation);
  const paired=rows.length>0&&rows.every(row=>row.vietnamese!==undefined);
  const [revealed,setRevealed]=useState<Record<number,boolean>>({});
  const [showTranslation,setShowTranslation]=useState(false);
  const all=rows.length>0&&rows.every((_,i)=>revealed[i]);
  return <div className="space-y-2">
    <div className="flex flex-wrap gap-1.5">
      <button type="button" onClick={()=>setRevealed(all?{}:Object.fromEntries(rows.map((_,i)=>[i,true])))} aria-pressed={all} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{all?"Ẩn tất cả":"Hiện tất cả"}</button>
      {paired&&<button type="button" aria-pressed={showTranslation} onClick={()=>setShowTranslation(old=>!old)} className="min-h-9 rounded-lg border border-border px-2 text-xs font-semibold">{showTranslation?"Ẩn dịch":"Hiện dịch"}</button>}
    </div>
    <p className="text-xs text-muted">Chạm từng dòng để hiện lời thoại. Dùng trình phát chung phía trên; chưa có mốc nghe riêng từng dòng.</p>
    {rows.map((row,i)=><div key={i} className="rounded-lg border border-border px-2 py-1">
      <button type="button" aria-expanded={!!revealed[i]} onClick={()=>setRevealed(old=>({...old,[i]:!old[i]}))} className="min-h-9 w-full text-left text-xs font-semibold text-muted">Dòng {i+1} · {revealed[i]?"Ẩn":"Hiện"}</button>
      {revealed[i]&&<div className="space-y-1 pb-2"><p lang="ja" className="whitespace-pre-wrap break-words text-base leading-relaxed">{row.japanese}</p>{showTranslation&&row.vietnamese&&<p lang="vi" className="whitespace-pre-wrap break-words text-sm text-muted">{row.vietnamese}</p>}</div>}
    </div>)}
    {!paired&&translation&&<p className="text-xs text-muted">Bản dịch chưa có đối chiếu từng dòng; mở mục Xem bản dịch để đọc riêng.</p>}
  </div>;
}

type Props = {paperId:string; index:number; part:string; runId?:string; submitted:boolean; listening:boolean; answer:number; options:string[]; available?:ReviewAvailable;enhanced?:boolean};
export function QuestionReview({paperId,index,part,runId,submitted,listening,answer,options,available,enhanced=false}:Props) {
  const [open,setOpen]=useState<Partial<Record<Field|"answer",boolean>>>({});
  const [detail,setDetail]=useState<ReviewDetail|null>(null);
  const [loading,setLoading]=useState(false);
  const [failed,setFailed]=useState(false);
  const cached=useRef<ReviewDetail|null>(null);
  const inFlight=useRef(false);
  const allowed=canRevealReview(part,submitted);
  async function load() {
    if(!allowed || cached.current || inFlight.current) return;
    inFlight.current=true;setLoading(true);setFailed(false);
    try {
      const {data,error}=await createClient().rpc("jp_private_paper_question_review",{p_paper:paperId,p_index:index,p_part:part,p_run:runId??null});
      if(error || !data || typeof data!=="object" || Array.isArray(data)) throw new Error("Review unavailable");
      const next:ReviewDetail={};
      for(const field of ["explanation","script","translation","source"] as const) {
        if(typeof data[field]==="string") next[field]=data[field];
      }
      cached.current=next;setDetail(next);
    } catch {setFailed(true);}
    finally {inFlight.current=false;setLoading(false);}
  }
  if(!allowed) return null;
  const fields=availableReviewFields(available,listening);
  function toggle(field:Field|"answer") {
    const opening=!open[field];
    setOpen(old=>({...old,[field]:!old[field]}));
    if(opening&&field!=="answer") void load();
  }
  function heading(field:Field|"answer",label:string) {
    return <button type="button" aria-expanded={!!open[field]} onClick={()=>toggle(field)} className="flex min-h-10 w-full items-center justify-between gap-2 py-1 text-left text-sm font-semibold">
      <span>{label}</span><span aria-hidden="true" className="text-muted">{open[field]?"⌃":"⌄"}</span>
    </button>;
  }
  return <div className="mt-2 divide-y divide-border border-t border-border">
    <div>{heading("answer","Xem đáp án")}{open.answer&&<p className="pb-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">Đáp án {answer+1}{options[answer]===String(answer+1)?"":" — "+options[answer]}</p>}</div>
    {fields.map(field=><div key={field}>{heading(field,labels[field])}{open[field]&&<div className="space-y-1 pb-3 text-sm leading-relaxed">
      {loading?<p role="status" className="text-muted">Đang tải…</p>:failed?<button type="button" className="text-accent" onClick={()=>void load()}>Chưa tải được. Thử lại</button>:<>{enhanced&&listening&&field==="script"&&detail?.script?<N5Dialogue script={detail.script} translation={detail.translation}/>:<p lang={field==="script"?"ja":undefined} className="whitespace-pre-wrap break-words">{detail?.[field]||"Chưa có nội dung."}</p>}{detail?.source&&<p className="text-xs text-muted">{detail.source}</p>}</>}
    </div>}</div>)}
  </div>;
}
