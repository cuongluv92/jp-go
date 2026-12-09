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
type Props = {paperId:string; index:number; part:string; runId?:string; submitted:boolean; listening:boolean; answer:number; options:string[]; available?:ReviewAvailable};
export function QuestionReview({paperId,index,part,runId,submitted,listening,answer,options,available}:Props) {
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
      {loading?<p role="status" className="text-muted">Đang tải…</p>:failed?<button type="button" className="text-accent" onClick={()=>void load()}>Chưa tải được. Thử lại</button>:<><p lang={field==="script"?"ja":undefined} className="whitespace-pre-wrap break-words">{detail?.[field]||"Chưa có nội dung."}</p>{detail?.source&&<p className="text-xs text-muted">{detail.source}</p>}</>}
    </div>}</div>)}
  </div>;
}
