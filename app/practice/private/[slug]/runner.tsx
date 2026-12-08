"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

type AirPlayAudio = HTMLAudioElement & { webkitShowPlaybackTargetPicker?: () => void };

function PaperAudio({ audioId }: { audioId: string }) {
  const audio = useRef<AirPlayAudio>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [airPlay, setAirPlay] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setAirPlay(typeof audio.current?.webkitShowPlaybackTargetPicker === "function");
  }, []);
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
  function skip(delta: number) {
    if (audio.current) seek(audio.current.currentTime + delta);
  }
  function changeRate(value: number) {
    const a = audio.current;
    if (!a) return;
    a.playbackRate = value;
    setRate(a.playbackRate);
  }
  function toggleMute() {
    const a = audio.current;
    if (!a) return;
    a.muted = !a.muted;
    setMuted(a.muted);
  }
  function changeVolume(value: number) {
    const a = audio.current;
    if (!a) return;
    a.volume = value;
    if (value > 0) a.muted = false;
    setVolume(a.volume);
    setMuted(a.muted);
  }
  async function toggle() {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) { a.pause(); return; }
    setError("");
    try { await a.play(); }
    catch { setError("Chưa phát được audio. Hãy thử lại."); }
  }
  const control = "flex min-h-9 min-w-9 shrink-0 items-center justify-center gap-0.5 rounded-lg px-1 text-xs font-semibold disabled:opacity-40";
  return <>
    <audio ref={audio} preload="metadata" src={`/api/private-paper-media/${audioId}`}
      onLoadedMetadata={e=>sync(e.currentTarget)} onDurationChange={e=>sync(e.currentTarget)}
      onTimeUpdate={e=>sync(e.currentTarget)} onSeeked={e=>sync(e.currentTarget)}
      onRateChange={e=>setRate(e.currentTarget.playbackRate)}
      onVolumeChange={e=>{setMuted(e.currentTarget.muted);setVolume(e.currentTarget.volume);}}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}
      onError={()=>{setPlaying(false);setError("Chưa tải được audio. Hãy thử lại.");}} />
    <div className="flex items-center gap-2 text-[10px] tabular-nums text-muted">
      <span>{audioClock(time)}</span>
      <div className="min-w-0 flex-1">
        <input type="range" aria-label="Vị trí audio" aria-valuetext={audioClock(time)} min={0} max={duration||1} step={0.1}
          value={Math.min(time,duration)} disabled={duration<=0} onChange={e=>seek(Number(e.target.value))}
          className="block h-4 w-full accent-[var(--accent)]" />
      </div>
      <span>{audioClock(duration)}</span>
    </div>
    <div className="flex items-center justify-between gap-0.5">
      <button type="button" aria-label="Tua lùi 5 giây" title="Tua lùi 5 giây" disabled={duration<=0 || time<=0} onClick={()=>skip(-5)} className={control}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>5s
      </button>
      <button type="button" aria-label={playing?"Tạm dừng":"Phát"} onClick={()=>void toggle()}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
        {playing?<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>:<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 4l13 8-13 8z"/></svg>}
      </button>
      <button type="button" aria-label="Tua tiến 5 giây" title="Tua tiến 5 giây" disabled={duration<=0 || time>=duration} onClick={()=>skip(5)} className={control}>
        5s<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
      </button>
      <select aria-label="Tốc độ phát" title="Tốc độ phát" value={rate} onChange={e=>changeRate(Number(e.target.value))} className="min-h-9 min-w-0 rounded-lg bg-surface px-0.5 text-xs font-semibold">
        {[0.5,0.75,1,1.25,1.5,1.75,2].map(value=><option key={value} value={value}>{value}×</option>)}
      </select>
      <button type="button" aria-label={muted?"Bật âm thanh":"Tắt âm thanh"} aria-pressed={muted} title={muted?"Bật âm thanh":"Tắt âm thanh"} onClick={toggleMute} className={control}>
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>{muted?<><path d="m16 9 5 6m0-6-5 6"/></>:<><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></>}</svg>
      </button>
      {airPlay && <button type="button" aria-label="AirPlay" title="AirPlay" onClick={()=>audio.current?.webkitShowPlaybackTargetPicker?.()} className={control}>
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17H3V4h18v13h-2"/><path d="m12 15 6 7H6z"/></svg>
      </button>}
      <details className="relative">
        <summary aria-label="Âm lượng" title="Âm lượng" className={control+" cursor-pointer list-none"}>···</summary>
        <div className="absolute right-0 top-full z-20 mt-1 w-48 rounded-xl border border-border bg-surface p-3 shadow-lg">
          <label className="block text-xs font-semibold">Âm lượng {Math.round(volume*100)}%<input type="range" aria-label="Âm lượng" min={0} max={1} step={0.05} value={volume} onChange={e=>changeVolume(Number(e.target.value))} className="mt-2 block w-full accent-[var(--accent)]"/></label>
          <p className="mt-1 text-[11px] text-muted">Trên iPhone, dùng nút âm lượng thiết bị nếu thanh này không điều chỉnh được.</p>
        </div>
      </details>
    </div>
    {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
  </>;
}

export function PrivateRunner({paper,runs,slug,part,audioId}:{
  paper:Paper; runs:Run[]; slug:string; part:Part; audioId?:string;
}) {
  const [history,setHistory]=useState(runs);
  const [selected,setSelected]=useState("");
  const openRun=history.find(r=>!r.completed_at);
  const run=history.find(r=>r.id===selected) ?? openRun ?? history[0];
  const entries=paper.questions.map((question,index)=>({question,index})).filter(({question})=>(question.section==="聴解")===(part==="listening"));
  const responses=new Map(run?.jp_private_paper_responses.map(r=>[r.question_index,r.choice]));
  const [position,setPosition]=useState(0);
  const [wrongOnly,setWrongOnly]=useState(false);
  const [busy,setBusy]=useState(false);
  const saving=useRef(false);
  const [pending,setPending]=useState<{index:number;choice:number}|null>(null);
  const [error,setError]=useState("");
  const submitted=!!run?.completed_at;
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
  function keepRun(next: Run) {
    setHistory(old=>[next,...old.filter(r=>r.id!==next.id)].sort((a,b)=>b.created_at.localeCompare(a.created_at)));
    setSelected(next.id);
  }
  async function save(action:"answer"|"finish"|"restart",choice=0) {
    if(saving.current || (action!=="restart" && submitted) || (action==="answer" && !entry)) return;
    saving.current=true;
    setBusy(true);setError("");
    if(action==="answer") setPending({index:entry.index,choice});
    try {
      const db=createClient();
      let next=action==="restart" ? (openRun ?? await start()) : (run ?? await start());
      if(next.completed_at) throw new Error("Bài đã nộp");
      if(!history.some(r=>r.id===next.id)) keepRun(next);
      if(action==="answer"){
        const result=await db.from("jp_private_paper_responses")
          .upsert({run_id:next.id,question_index:entry.index,choice},{onConflict:"run_id,question_index"})
          .select("question_index,choice").single();
        if(result.error) throw result.error;
        next={...next,jp_private_paper_responses:[...next.jp_private_paper_responses.filter(r=>r.question_index!==entry.index),result.data]};
      } else if(action==="finish"){
        const result=await db.from("jp_private_paper_runs").update({completed_at:new Date().toISOString()}).eq("id",next.id).select("completed_at").single();
        if(result.error) throw result.error;
        next={...next,completed_at:result.data.completed_at};
      } else {setWrongOnly(false);setPosition(0);}
      keepRun(next);
    } catch {
      setError(action==="answer"?"Chưa lưu được đáp án. Hãy chọn lại.":action==="finish"?"Chưa nộp được bài. Hãy thử lại.":"Chưa mở được lượt làm bài. Hãy thử lại.");
    } finally {setPending(null);saving.current=false;setBusy(false);}
  }
  const green="border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300";
  const red="border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300";
  const amber="border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
  return <main className="mx-auto w-full max-w-3xl space-y-3 pb-6">
    <Link href="/practice" className="text-sm font-semibold text-accent">← Đề JLPT</Link>
    <h1 className="text-lg font-bold">{paper.title}</h1>
    <nav aria-label="Phần thi" className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-surface p-1">{(["theory","listening"] as const).map(p=>
      <Link key={p} aria-current={p===part?"page":undefined} href={`/practice/private/${slug}?part=${p}`} className={`rounded-xl py-2 text-center text-sm font-semibold ${p===part?"bg-accent text-accent-foreground":"text-muted"}`}>{p==="theory"?"Lý thuyết":"Nghe hiểu"}</Link>)}</nav>
    {part==="listening" && audioId && <section className="sticky top-[calc(var(--app-header-h)+env(safe-area-inset-top))] z-10 rounded-xl border border-border bg-surface px-2 py-1 shadow-sm">
      <h2 className="text-[11px] font-semibold text-muted">Bản nghe gốc toàn đề</h2><PaperAudio key={audioId} audioId={audioId}/>
    </section>}
    {history.length>1 && <select aria-label="Lịch sử phần thi" className="max-w-full rounded-lg border border-border bg-surface p-2 text-sm" value={run.id} disabled={busy} onChange={e=>{setSelected(e.target.value);setWrongOnly(false);setPosition(0);setError("");}}>{history.map(r=><option key={r.id} value={r.id}>{r.completed_at?"Đã nộp":"Đang làm"} · {new Date(r.created_at).toLocaleString("vi-VN")}</option>)}</select>}
    {submitted && <div className="space-y-1 rounded-xl border border-border bg-surface px-3 py-2 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-1"><b>Đã nộp · {score}/{entries.length} đúng</b><button type="button" className="min-h-9 rounded-lg bg-accent px-2 text-xs font-semibold text-accent-foreground disabled:opacity-50" disabled={busy} onClick={()=>void save("restart")}>{openRun?"Tiếp tục bài đang làm":"Làm lại"}</button></div>
      <p className="text-xs text-muted">Đang xem kết quả. Chọn Làm lại để trả lời mới.</p>
      <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={wrongOnly} onChange={e=>setWrongOnly(e.target.checked)}/> Chỉ xem câu sai hoặc bỏ trống</label>
      <div className="flex flex-wrap gap-2 text-[11px] font-medium"><span className="text-emerald-700 dark:text-emerald-300">✓ Đúng {score}</span><span className="text-rose-700 dark:text-rose-300">✕ Sai {answered-score}</span><span className="text-amber-700 dark:text-amber-300">– Bỏ trống {entries.length-answered}</span></div>
    </div>}
    <details className="rounded-xl border border-border bg-surface p-3" open>
      <summary className="cursor-pointer text-sm font-semibold">Chọn câu <span className="ml-2 text-xs text-muted">Đã trả lời {answered}/{entries.length}</span></summary>
      {Array.from(new Set(visible.map(i=>sectionLabel(entries[i].question)))).map(group=><div key={group}>
      <p lang="ja" className="mt-2 text-xs font-semibold text-muted">{group}</p><div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] gap-1">{visible.filter(i=>sectionLabel(entries[i].question)===group).map(i=>{
        const item=entries[i];
        const done=responses.has(item.index);
        const correct=done && responses.get(item.index)===item.question.answer;
        const tone=submitted?(correct?green:done?red:amber):i===current?"border-accent bg-accent text-accent-foreground":done?"border-accent bg-accent-soft text-accent":"border-border text-muted";
        const status=submitted?(correct?"đúng":done?"sai":"bỏ trống"):done?"đã trả lời":"chưa trả lời";
        return <button type="button" key={i} aria-current={i===current?"step":undefined} aria-label={`Câu ${i+1}, ${status}`} onClick={()=>setPosition(i)} disabled={busy} className={`min-h-9 rounded-lg border text-xs font-semibold ${tone} ${submitted&&i===current?"ring-2 ring-accent ring-offset-1":""}`}>{i+1}{submitted?(correct?" ✓":done?" ✕":" –"):done?" ✓":""}</button>;
      })}</div></div>)}
    </details>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    {q && <section className="space-y-2 rounded-2xl border border-border bg-surface p-3 sm:p-4">
      <p className="text-xs font-semibold text-muted">{sectionLabel(q)} · {q.label} · {current+1}/{entries.length}</p>
      {q.passage && <p lang="ja" className="whitespace-pre-line text-sm leading-relaxed">{q.passage}</p>}
      <h2 lang="ja" className="whitespace-pre-line font-semibold"><Prompt question={q}/></h2>
      {q.image && <img src={`/api/private-paper-media/${q.image}`} alt="Hình trong đề" className="max-w-full rounded-lg"/>}
      <fieldset disabled={busy || submitted} className="grid gap-1.5" aria-label="Chọn đáp án">{q.options.map((option,i)=>{
        const chosen=(pending?.index===entry.index?pending.choice:responses.get(entry.index))===i;
        const correct=submitted && i===q.answer;
        const wrong=submitted && chosen && !correct;
        const tone=correct?green:wrong?red:chosen?"border-accent bg-accent-soft text-accent":"border-border";
        return <label key={i} className={`flex min-h-10 items-center gap-2 rounded-xl border px-3 py-1.5 text-sm ${tone} ${!submitted&&!busy?"cursor-pointer":""}`}>
          <input type="radio" name="answer" checked={chosen} onChange={()=>void save("answer",i)} className="shrink-0 accent-[var(--accent)]"/>
          <span lang="ja" className="min-w-0 flex-1">{i+1}{option===String(i+1)?"":". "+option}</span>
          {correct?<span className="shrink-0 text-[11px] font-semibold">{chosen?"✓ Bạn chọn · Đúng":"✓ Đáp án đúng"}</span>:wrong?<span className="shrink-0 text-[11px] font-semibold">✕ Bạn chọn · Sai</span>:chosen?<span className="shrink-0 text-[11px] font-semibold">✓</span>:null}
        </label>;
      })}</fieldset>
      {pending?.index===entry.index && <p role="status" className="text-xs text-muted">Đang lưu đáp án…</p>}
      {submitted && !responses.has(entry.index) && <p className="text-xs font-medium text-amber-700 dark:text-amber-300">– Bạn chưa trả lời câu này.</p>}
    </section>}
    {!q && wrongOnly && <p>Bạn đã trả lời đúng tất cả các câu.</p>}
    <div className="flex items-center gap-2">{[-1,1].map(step=>{
      const target=visible[visible.indexOf(current)+step];
      return <button key={step} className={button} disabled={target===undefined || busy} onClick={()=>setPosition(target)}>{step<0?"← Câu trước":"Câu tiếp →"}</button>;
    })}{submitted?<button type="button" disabled={busy} className="ml-auto min-h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground disabled:opacity-50" onClick={()=>void save("restart")}>{openRun?"Tiếp tục":"Làm lại"}</button>:<button type="button" disabled={busy || !q} className="ml-auto min-h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground disabled:opacity-50" onClick={()=>{if(window.confirm( answered<entries.length?`Còn ${entries.length-answered} câu chưa trả lời. Bạn muốn nộp bài?`:"Nộp phần này để xem kết quả?")) void save("finish");}}>Nộp bài</button>}</div>
  </main>;
}
