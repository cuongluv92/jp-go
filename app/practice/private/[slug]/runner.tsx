"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Question = { section: string; label: string; passage?: string; prompt: string; underline?: string; options: string[]; answer: number; image?: string; audio?: string };
function Prompt({ question }: { question: Question }) {
  const { prompt, underline } = question;
  const at = underline ? prompt.indexOf(underline) : -1;
  if (!underline || at < 0) return <>{prompt}</>;
  return <>{prompt.slice(0, at)}<u>{underline}</u>{prompt.slice(at + underline.length)}</>;
}

type Paper = { id: string; title: string; questions: Question[] };
type Run = { id: string; created_at: string; completed_at: string | null; jp_private_paper_responses: {question_index:number; choice:number}[] };
function sectionLabel(q: Question) {
  if (q.section !== "文法・読解") return q.section;
  return /^問題[456] ·/.test(q.label) ? "読解" : "文法";
}
type Part = "theory" | "listening";
const button = "min-h-10 rounded-xl border border-border bg-surface px-3 text-sm font-semibold disabled:opacity-40";
function audioClock(seconds: number) {
  const whole = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return String(Math.floor(whole / 60)).padStart(2, "0") + ":" + String(whole % 60).padStart(2, "0");
}

function PaperAudio({ audioId }: { audioId: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  function sync(a: HTMLAudioElement) {
    setTime(a.currentTime);
    setDuration(Number.isFinite(a.duration) ? a.duration : 0);
  }
  function seek(value: number) {
    const a = audio.current;
    if (!a || !Number.isFinite(a.duration)) return;
    a.currentTime = Math.max(0, Math.min(a.duration, value));
    setTime(a.currentTime);
  }
  async function toggle() {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) { a.pause(); return; }
    setError("");
    try { await a.play(); }
    catch { setError("Chưa phát được audio. Hãy thử lại."); }
  }
  return <>
    <audio ref={audio} preload="metadata" src={`/api/private-paper-media/${audioId}`}
      onLoadedMetadata={e=>sync(e.currentTarget)} onDurationChange={e=>sync(e.currentTarget)}
      onTimeUpdate={e=>sync(e.currentTarget)} onSeeked={e=>sync(e.currentTarget)}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}
      onError={()=>{setPlaying(false);setError("Chưa tải được audio. Hãy thử lại.");}} />
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Tua lùi 5 giây" title="Tua lùi 5 giây" disabled={duration<=0 || time<=0}
        onClick={()=>{if(audio.current) seek(audio.current.currentTime-5);}}
        className="flex min-h-11 shrink-0 items-center gap-1 rounded-xl border border-border bg-surface px-2 text-xs font-semibold disabled:opacity-40">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>5s
      </button>
      <button type="button" aria-label={playing?"Tạm dừng":"Phát"} onClick={()=>void toggle()}
        className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
        {playing?<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>:<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 4l13 8-13 8z"/></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <input type="range" aria-label="Vị trí audio" aria-valuetext={audioClock(time)} min={0} max={duration||1} step={0.1}
          value={Math.min(time,duration)} disabled={duration<=0} onChange={e=>seek(Number(e.target.value))}
          className="block h-6 w-full accent-[var(--accent)]" />
        <div className="flex justify-between text-[11px] tabular-nums text-muted"><span>{audioClock(time)}</span><span>{audioClock(duration)}</span></div>
      </div>
    </div>
    {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
  </>;
}

export function PrivateRunner({paper,runs,slug,part,audioId}:{
  paper:Paper; runs:Run[]; slug:string; part:Part; audioId?:string;
}) {
  const router=useRouter();
  const [history,setHistory]=useState(runs);
  useEffect(()=>setHistory(runs),[runs]);
  useEffect(()=>{
    const refresh=()=>router.refresh();
    window.addEventListener("focus",refresh);
    return ()=>window.removeEventListener("focus",refresh);
  },[router]);
  const [selected,setSelected]=useState("");
  const run=history.find(r=>r.id===selected) ?? history[0];
  const entries=paper.questions.map((question,index)=>({question,index})).filter(({question})=>(question.section==="聴解")===(part==="listening"));
  const responses=new Map(run?.jp_private_paper_responses.map(r=>[r.question_index,r.choice]));
  const [position,setPosition]=useState(0);
  const [wrongOnly,setWrongOnly]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const score=entries.filter(e=>responses.get(e.index)===e.question.answer).length;
  const answered=entries.filter(e=>responses.has(e.index)).length;
  const visible=entries.map((_,i)=>i).filter(i=>!run?.completed_at || !wrongOnly || responses.get(entries[i].index)!==entries[i].question.answer);
  const current=visible.includes(position)?position:visible[0];
  const entry=entries[current];
  const q=entry?.question;
  async function start() {
    const db=createClient();
    const {data,error}=await db.from("jp_private_paper_runs").insert({paper_id:paper.id,part}).select("id,created_at,completed_at").single();
    if(error?.code==="23505"){
      const existing=await db.from("jp_private_paper_runs").select("id,created_at,completed_at,jp_private_paper_responses(question_index,choice)").eq("paper_id",paper.id).eq("part",part).is("completed_at",null).single();
      if(existing.error) throw existing.error;
      return existing.data as Run;
    }
    if(error) throw error;
    return {...data,jp_private_paper_responses:[]} as Run;
  }
  async function save(action:"answer"|"finish"|"restart",choice=0) {
    if(busy) return;
    setBusy(true);setError("");
    try {
      const db=createClient();
      let next=action==="restart" || !run ? await start() : run;
      if(action==="answer"){
        const result=await db.from("jp_private_paper_responses").upsert({run_id:next.id,question_index:entry.index,choice});
        if(result.error) throw result.error;
        next={...next,jp_private_paper_responses:[...next.jp_private_paper_responses.filter(r=>r.question_index!==entry.index),{question_index:entry.index,choice}]};
      } else if(action==="finish"){
        const result=await db.from("jp_private_paper_runs").update({completed_at:new Date().toISOString()}).eq("id",next.id).select("completed_at").single();
        if(result.error) throw result.error;
        next={...next,completed_at:result.data.completed_at};
      } else {setWrongOnly(false);setPosition(0);}
      setHistory(old=>[next,...old.filter(r=>r.id!==next.id)].sort((a,b)=>b.created_at.localeCompare(a.created_at)));
      setSelected(next.id);
    } catch {setError("Chưa lưu được thay đổi. Hãy thử lại.");router.refresh();}
    finally {setBusy(false);}
  }
  return <main className="mx-auto w-full max-w-3xl space-y-3 pb-6">
    <Link href="/practice" className="text-sm font-semibold text-accent">← Đề JLPT</Link>
    <h1 className="text-lg font-bold">{paper.title}</h1>
    <nav aria-label="Phần thi" className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-surface p-1">{(["theory","listening"] as const).map(p=>
      <Link key={p} aria-current={p===part?"page":undefined} href={`/practice/private/${slug}?part=${p}`} className={`rounded-xl py-2 text-center text-sm font-semibold ${p===part?"bg-accent text-accent-foreground":"text-muted"}`}>{p==="theory"?"Lý thuyết":"Nghe hiểu"}</Link>)}</nav>
    {part==="listening" && audioId && <section className="sticky top-[calc(var(--app-header-h)+env(safe-area-inset-top))] z-10 rounded-xl border border-border bg-surface px-3 py-2 shadow-sm">
      <h2 className="mb-1 text-xs font-semibold text-muted">Bản nghe gốc toàn đề</h2><PaperAudio key={audioId} audioId={audioId}/>
    </section>}
    {history.length>1 && <select aria-label="Lịch sử phần thi" className="max-w-full rounded-lg border border-border bg-surface p-2 text-sm" value={run.id} onChange={e=>{setSelected(e.target.value);setWrongOnly(false);setPosition(0);}}>{history.map(r=><option key={r.id} value={r.id}>{r.completed_at?"Đã nộp":"Đang làm"} · {new Date(r.created_at).toLocaleString("vi-VN")}</option>)}</select>}
    {run?.completed_at && <div className="flex flex-wrap items-center gap-3 text-sm"><b>Điểm luyện tập {score}/{entries.length}</b><label><input type="checkbox" checked={wrongOnly} onChange={e=>setWrongOnly(e.target.checked)}/> Chỉ xem câu sai hoặc bỏ trống</label>{!history.some(r=>!r.completed_at) && <button className={button} disabled={busy} onClick={()=>void save("restart")}>Làm lại phần này</button>}</div>}
    <details className="rounded-xl border border-border bg-surface p-3" open>
      <summary className="cursor-pointer text-sm font-semibold">Chọn câu <span className="ml-2 text-xs text-muted">Đã trả lời {answered}/{entries.length}</span></summary>
      {Array.from(new Set(visible.map(i=>sectionLabel(entries[i].question)))).map(group=><div key={group}>
      <p lang="ja" className="mt-2 text-xs font-semibold text-muted">{group}</p><div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] gap-1">{visible.filter(i=>sectionLabel(entries[i].question)===group).map(i=>{
        const done=responses.has(entries[i].index);
        return <button key={i} aria-current={i===current?"step":undefined} aria-label={`Câu ${i+1}, ${done?"đã trả lời":"chưa trả lời"}`} onClick={()=>setPosition(i)} className={`min-h-9 rounded-lg border text-xs font-semibold ${i===current?"border-accent bg-accent text-accent-foreground":done?"border-accent bg-accent-soft text-accent":"border-border text-muted"}`}>{i+1}{done?" ✓":""}</button>;
      })}</div></div>)}
    </details>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    {q && <section className="space-y-2 rounded-2xl border border-border bg-surface p-3 sm:p-4">
      <p className="text-xs font-semibold text-muted">{sectionLabel(q)} · {q.label} · {current+1}/{entries.length}</p>
      {q.passage && <p lang="ja" className="whitespace-pre-line text-sm leading-relaxed">{q.passage}</p>}
      <h2 lang="ja" className="whitespace-pre-line font-semibold"><Prompt question={q}/></h2>
      {q.image && <img src={`/api/private-paper-media/${q.image}`} alt="Hình trong đề" className="max-w-full rounded-lg"/>}
      <fieldset disabled={busy || !!run?.completed_at} className="grid gap-1.5">{q.options.map((option,i)=><label key={i} className={`flex min-h-10 items-center gap-2 rounded-xl border px-3 py-1.5 text-sm ${responses.get(entry.index)===i?"border-accent bg-accent-soft":"border-border"}`}>
        <input type="radio" name="answer" checked={responses.get(entry.index)===i} onChange={()=>void save("answer",i)}/><span lang="ja">{i+1}{option===String(i+1)?"":". "+option}</span></label>)}</fieldset>
      {run?.completed_at && <p className="text-sm font-semibold text-accent">Đáp án đúng · {q.answer+1}. {q.options[q.answer]}</p>}
    </section>}
    {!q && wrongOnly && <p>Bạn đã trả lời đúng tất cả các câu.</p>}
    <div className="flex items-center gap-2">{[-1,1].map(step=>{
      const target=visible[visible.indexOf(current)+step];
      return <button key={step} className={button} disabled={target===undefined || busy} onClick={()=>setPosition(target)}>{step<0?"← Câu trước":"Câu tiếp →"}</button>;
    })}{!run?.completed_at && <button disabled={busy || !q} className="ml-auto min-h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground" onClick={()=>{if(window.confirm("Nộp phần này để xem kết quả?")) void save("finish");}}>Nộp bài</button>}</div>
  </main>;
}
