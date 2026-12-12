"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { scopeRestoredListening } from "./restored-listening-order";
import { scopeRestoredTheory } from "./restored-theory-order";
import { createClient } from "@/lib/supabase/client";
import { PaperFuriganaTokens, setPaperFurigana, useFuriganaTokens, usePaperFurigana } from "./paper-furigana";
import { FuriganaText, QuestionReview, canRevealReview, isN4StudyPilot, n4ReviewSample, type ReviewAvailable, type AudioSegmentPlayer } from "./question-review";

type Question = { section: string; label: string; sourcePosition?: number; introducedAt?: string; passage?: string; prompt: string; underline?: string; options: string[]; answer: number; image?: string; audio?: string; reviewAvailable?: ReviewAvailable };
function promptParts({ prompt, underline }: Question) {
  const at = underline ? prompt.indexOf(underline) : -1;
  return underline && at >= 0
    ? [prompt.slice(0, at), underline, prompt.slice(at + underline.length)]
    : [prompt];
}

type Paper = { id: string; title: string; level: string; questions: Question[]; exam_period?: string | null; exam_minutes?: Record<string,number> | null };
type Run = { id: string; created_at: string; completed_at: string | null; deadline_at?: string | null; jp_private_paper_responses: {question_index:number; choice:number}[] };
function sectionLabel(q: Question) {
  if (q.section !== "文法・読解") return q.section;
  return /^問題[456] ·/.test(q.label) ? "読解" : "文法";
}
export type Part = "theory" | "listening" | "mock_vocab" | "mock_grammar_reading" | "mock_theory" | "mock_listening";
function belongsToPart(section:string,part:Part) {
  if(part==="mock_vocab") return section==="文字・語彙";
  if(part==="mock_grammar_reading") return section!=="文字・語彙" && section!=="聴解";
  return (section==="聴解")===(part==="listening" || part==="mock_listening");
}
const button = "min-h-10 rounded-xl border border-border bg-surface px-3 text-sm font-semibold disabled:opacity-40";
function audioClock(seconds: number) {
  const whole = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return String(Math.floor(whole / 60)).padStart(2, "0") + ":" + String(whole % 60).padStart(2, "0");
}

type AirPlayAudio = HTMLAudioElement & { webkitShowPlaybackTargetPicker?: () => void };

function PaperAudio({ audioId, stop = false, onRegister }: { audioId: string; stop?: boolean; onRegister?: (player: AudioSegmentPlayer | null) => void }) {
  const audio = useRef<AirPlayAudio>(null);
  const segmentEnd = useRef<number | null>(null);
  const [error, setError] = useState("");
  const playSegment = useCallback<AudioSegmentPlayer>((startMs, endMs) => {
    const a = audio.current;
    if (!a || !Number.isFinite(startMs) || !Number.isFinite(endMs) || startMs < 0 || endMs <= startMs) return;
    segmentEnd.current = endMs / 1000;
    a.currentTime = startMs / 1000;
    setError("");
    void a.play().catch(() => { segmentEnd.current = null; setError("Chưa phát được đoạn audio. Hãy thử lại."); });
  }, []);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [airPlay, setAirPlay] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    setPlaying(!element.paused);
    setTime(element.currentTime);
    setDuration(Number.isFinite(element.duration) ? element.duration : 0);
    setAirPlay(typeof element.webkitShowPlaybackTargetPicker === "function");
    setHydrated(true);
  }, []);
  useEffect(()=>{if(stop) audio.current?.pause();},[stop]);
  useEffect(() => {
    onRegister?.(playSegment);
    return () => onRegister?.(null);
  }, [onRegister, playSegment]);
  function sync(a: HTMLAudioElement) {
    setTime(a.currentTime);
    setDuration(Number.isFinite(a.duration) ? a.duration : 0);
    if (segmentEnd.current !== null && a.currentTime >= segmentEnd.current) {
      segmentEnd.current = null;
      a.pause();
    }
  }
  function seek(value: number) {
    const a = audio.current;
    if (!a || !Number.isFinite(a.duration)) return;
    segmentEnd.current = null;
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
    if (!a.paused) { segmentEnd.current = null; a.pause(); return; }
    segmentEnd.current = null;
    setError("");
    try { await a.play(); }
    catch { setError("Chưa phát được audio. Hãy thử lại."); }
  }
  const control = "flex min-h-9 min-w-9 shrink-0 items-center justify-center gap-0.5 rounded-lg px-1 text-xs font-semibold disabled:opacity-40";
  return <>
    <audio ref={audio} controls={!hydrated} hidden={hydrated} className="w-full" aria-label="Bản nghe gốc toàn đề" preload="metadata" src={`/api/private-paper-media/${audioId}`}
      onLoadedMetadata={e=>sync(e.currentTarget)} onDurationChange={e=>sync(e.currentTarget)}
      onTimeUpdate={e=>sync(e.currentTarget)} onSeeked={e=>sync(e.currentTarget)}
      onRateChange={e=>setRate(e.currentTarget.playbackRate)}
      onVolumeChange={e=>{setMuted(e.currentTarget.muted);setVolume(e.currentTarget.volume);}}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}
      onError={()=>{setPlaying(false);setError("Chưa tải được audio. Hãy thử lại.");}} />
    <div hidden={!hydrated}>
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
    </div>
  </>;
}

export function PrivateRunner({paper,runs,slug,part,audioId,serverNow}:{
  paper:Paper; runs:Run[]; slug:string; part:Part; audioId?:string; serverNow?:string;
}) {
  const showKana = usePaperFurigana();
  const mock=part.startsWith("mock_");
  const listening=part==="listening"||part==="mock_listening";
  const split=["N3","N4","N5"].includes(paper.level);
  const duration=paper.exam_minutes?.[part]??0;
  const timingAvailable=Number.isInteger(duration)&&duration>0;
  const [audioSegmentPlayer, setAudioSegmentPlayer] = useState<AudioSegmentPlayer | null>(null);
  const registerAudio = useCallback((player: AudioSegmentPlayer | null) => setAudioSegmentPlayer(() => player), []);
  const [history,setHistory]=useState(runs);
  const [now,setNow]=useState(serverNow?Date.parse(serverNow):0);
  const clock=useRef<{server:number;mono:number}|null>(null);
  const syncInFlight=useRef(false);
  const revision=useRef(0);
  function paperUrl(section:"theory"|"listening",timed=mock,stage?:"vocab"|"grammar_reading") {
    return `/practice/private/${slug}?part=${section}${timed?"&mode=mock":""}${stage?`&stage=${stage}`:""}`;
  }
  const [selected,setSelected]=useState("");
  const openRun=history.find(r=>!r.completed_at);
  const run=history.find(r=>r.id===selected) ?? openRun ?? history[0];
  const entries=useMemo(() => {
    const scoped=paper.questions.map((question,index)=>({question,index})).filter(({question})=>belongsToPart(question.section,part));
    if (slug==="n5-2015-12" && !listening) return scopeRestoredTheory(scoped,run?.created_at);
    return slug==="n5-2010-2011" && listening ? scopeRestoredListening(scoped,run?.created_at) : scoped;
  }, [paper.questions,part,slug,listening,run?.created_at]);
  const responses=new Map(run?.jp_private_paper_responses.map(r=>[r.question_index,r.choice]));
  const [position,setPosition]=useState(0);
  const [wrongOnly,setWrongOnly]=useState(false);
  const [busy,setBusy]=useState(false);
  const saving=useRef(false);
  const [pending,setPending]=useState<{index:number;choice:number}|null>(null);
  const [error,setError]=useState("");
  const deadline=run?.deadline_at?Date.parse(run.deadline_at):0;
  const remaining=deadline?Math.max(0,Math.ceil((deadline-now)/1000)):duration*60;
  const expired=mock&&!!deadline&&now>0&&remaining===0;
  const submitted=!!run?.completed_at;
  const startedAt=run?.created_at?Date.parse(run.created_at):NaN;
  const finishedAt=run?.completed_at?Date.parse(run.completed_at):NaN;
  const validTiming=mock&&submitted&&Number.isFinite(startedAt)&&Number.isFinite(finishedAt)&&Number.isFinite(deadline)&&deadline>startedAt&&finishedAt>=startedAt;
  const totalSeconds=validTiming?Math.round((deadline-startedAt)/1000):0;
  const usedSeconds=validTiming?Math.min(totalSeconds,Math.max(0,Math.ceil((Math.min(finishedAt,deadline)-startedAt)/1000))):0;
  const unusedSeconds=totalSeconds-usedSeconds;
  const notStarted=mock&&!run;
  const locked=busy||submitted||expired||notStarted;
  const canSync=mock&&timingAvailable;
  useEffect(()=>{
    if(!canSync||!serverNow) return;
    clock.current={server:Date.parse(serverNow),mono:performance.now()};
    const tick=()=>{const c=clock.current;if(c) setNow(c.server+performance.now()-c.mono);};
    tick();

  },[canSync,serverNow]);
  useEffect(()=>{
    if(!canSync || !deadline || submitted || expired) return;
    const tick=()=>{const c=clock.current;if(c) setNow(c.server+performance.now()-c.mono);};
    tick();
    const interval=window.setInterval(tick, 500);
    return ()=>window.clearInterval(interval);
  },[canSync,deadline,submitted,expired]);
  const refreshTimed=async()=>{
    if(!canSync||saving.current||syncInFlight.current) return;
    const rev=revision.current;
    syncInFlight.current=true;
    try {
      const db=createClient();
      const result=await db.rpc("jp_private_paper_sync",{p_paper:paper.id,p_part:part});
      if(result.error) throw result.error;
      if(rev!==revision.current||saving.current) return;
      const stamp=Date.parse(result.data.server_now);
      if(!Number.isFinite(stamp)||!Array.isArray(result.data.runs)) throw new Error("Invalid sync response");
      clock.current={server:stamp,mono:performance.now()};
      setNow(stamp);
      setHistory(result.data.runs as Run[]);
    } catch {
      // The stored deadline still locks the interface while disconnected; retry on the next sync.
    } finally {syncInFlight.current=false;}
  };
  const refreshRef=useRef(refreshTimed);
  useEffect(()=>{refreshRef.current=refreshTimed;});
  useEffect(()=>{
    if(!canSync) return;
    const refresh=()=>{void refreshRef.current();};
    const timer=window.setInterval(refresh,10000);
    window.addEventListener("focus",refresh);
    window.addEventListener("online",refresh);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{window.clearInterval(timer);window.removeEventListener("focus",refresh);window.removeEventListener("online",refresh);document.removeEventListener("visibilitychange",refresh);};
  },[canSync]);
  useEffect(()=>{
    if(!expired||submitted||busy) return;
    void refreshRef.current();
    const retry=window.setInterval(()=>void refreshRef.current(),2000);
    return ()=>window.clearInterval(retry);
  },[expired,submitted,busy]);
  const score=entries.filter(e=>responses.get(e.index)===e.question.answer).length;
  const answered=entries.filter(e=>responses.has(e.index)).length;
  const visible=entries.map((_,i)=>i).filter(i=>!run?.completed_at || !wrongOnly || responses.get(entries[i].index)!==entries[i].question.answer);
  const current=visible.includes(position)?position:visible[0];
  const entry=entries[current];
  const q=entry?.question;
  const prompt = q ? promptParts(q) : [];
  const readingQuestion = q ? /ひらがなで|読み方|ひらがなに/.test(q.prompt) : false;
  const showPromptKana = showKana && !(readingQuestion && prompt.length === 1);
  const kanaTokens = useFuriganaTokens(paper.id, showKana, [
    q?.passage, ...(q?.options ?? []),
    ...prompt.filter((_, i) => showPromptKana && (!readingQuestion || i !== 1)),
  ]);
  const pilot = !!entry && isN4StudyPilot(slug, entry.index);
  const sample = !mock && !!entry && !!n4ReviewSample(slug, entry.index);
  async function start() {
    const db=createClient();
    if(mock&&!timingAvailable) throw new Error("Chưa xác minh thời gian thi");
    if(mock){
      const reconciled=await db.rpc("jp_private_paper_sync",{p_paper:paper.id,p_part:part});
      if(reconciled.error) throw reconciled.error;
      setHistory(reconciled.data.runs as Run[]);
      const active=(reconciled.data.runs as Run[]).find(r=>!r.completed_at);
      if(active) return active;
    }
    const {data,error}=await db.from("jp_private_paper_runs").insert({paper_id:paper.id,part}).select("id,created_at,completed_at,deadline_at").single();
    if(error?.code==="23505"){
      const existing=await db.from("jp_private_paper_runs").select("id,created_at,completed_at,deadline_at,jp_private_paper_responses(question_index,choice)").eq("paper_id",paper.id).eq("part",part).is("completed_at",null).single();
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
    if(saving.current || (action!=="restart" && (submitted||expired)) || (action==="answer" && !entry) || (mock&&!timingAvailable) || (mock&&notStarted&&action!=="restart")) return;
    revision.current++;
    saving.current=true;
    setBusy(true);setError("");
    if(action==="answer") setPending({index:entry.index,choice});
    try {
      const db=createClient();
      let next=action==="restart" ? (mock?await start():(openRun ?? await start())) : (run ?? await start());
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
      if(mock&&next.deadline_at&&action==="restart") {const stamp=Date.parse(next.created_at);if(!clock.current||now<stamp){clock.current={server:stamp,mono:performance.now()};setNow(stamp);}}
    } catch {
      setError(action==="answer"?"Chưa lưu được đáp án. Hãy chọn lại.":action==="finish"?"Chưa nộp được bài. Hãy thử lại.":"Chưa mở được lượt làm bài. Hãy thử lại.");
    } finally {setPending(null);saving.current=false;setBusy(false);if(mock) void refreshRef.current();}
  }
  const green="border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300";
  const red="border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300";
  const unanswered="border-border bg-surface text-muted";
  return <PaperFuriganaTokens.Provider value={kanaTokens}><main className="mx-auto w-full max-w-3xl space-y-3 pb-6">
    <Link href="/practice" className="text-sm font-semibold text-accent">← Đề JLPT</Link>
    <h1 className="text-lg font-bold">{paper.title}</h1>
    <div className="flex justify-end">
      <button type="button" aria-label="Furigana" aria-pressed={showKana} onClick={() => setPaperFurigana(!showKana)}
        className={`${button} ${showKana ? "border-accent text-accent" : ""}`}>Furigana {showKana ? "· Bật" : "· Tắt"}</button>
    </div>
    <nav aria-label="Phần thi" className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-surface p-1">{(["theory","listening"] as const).map(p=>
      <Link key={p} aria-current={(p==="listening")===listening?"page":undefined} href={paperUrl(p)} className={`rounded-xl py-2 text-center text-sm font-semibold ${(p==="listening")===listening?"bg-accent text-accent-foreground":"text-muted"}`}>{p==="theory"?"Lý thuyết":"Nghe hiểu"}</Link>)}</nav>
    <nav aria-label="Chế độ làm bài" className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-surface p-1">{[false,true].map(timed=><Link key={String(timed)} aria-current={mock===timed?"page":undefined} href={paperUrl(listening?"listening":"theory",timed)} className={`rounded-lg py-1.5 text-center text-xs font-semibold ${mock===timed?"bg-accent-soft text-accent":"text-muted"}`}>{timed?"Thi thử":"Luyện tập"}</Link>)}</nav>
    {mock&&!listening&&split&&<nav aria-label="Môn thi lý thuyết" className="grid grid-cols-2 gap-1 text-center text-xs">{(["vocab","grammar_reading"] as const).map(stage=><Link key={stage} aria-current={part===`mock_${stage}`?"page":undefined} className={`rounded-lg border px-1 py-2 ${part===`mock_${stage}`?"border-accent bg-accent-soft text-accent":"border-border"}`} href={paperUrl("theory",true,stage)}>{stage==="vocab"?"Từ vựng":"Ngữ pháp + Đọc hiểu"} · {paper.exam_minutes?.[`mock_${stage}`]??"?"}p</Link>)}</nav>}
    {mock&&!timingAvailable?<p className="rounded-xl border border-border bg-surface p-3 text-sm">Chưa xác minh được thời lượng thi của bộ đề này. Bạn vẫn có thể chọn Luyện tập.</p>:mock&&notStarted?<section className="space-y-2 rounded-xl border border-border bg-surface p-3"><p className="text-sm">Thời gian: <b>{duration} phút</b>{paper.exam_period?` · ${paper.exam_period}`:""}</p><p className="text-xs text-muted">Đồng hồ bắt đầu khi bấm Làm bài và tiếp tục chạy khi rời trang.</p><button type="button" disabled={busy||!entries.length||(listening&&!audioId)} onClick={()=>void save("restart")} className="w-full rounded-xl bg-accent px-3 py-2 text-sm font-semibold text-accent-foreground disabled:opacity-50">Làm bài</button>{error&&<p role="alert" className="text-xs text-red-600">{error}</p>}</section>:<>
    {(mock||listening&&audioId) && <section className="sticky top-[calc(var(--app-header-h)+env(safe-area-inset-top))] z-10 rounded-xl border border-border bg-surface px-2 py-1 shadow-sm">
      {mock&&<div className={`flex items-center justify-between gap-2 px-1 py-1 text-xs font-semibold ${!submitted&&remaining<=60?"text-rose-700 dark:text-rose-300":!submitted&&remaining<=300?"text-amber-700 dark:text-amber-300":"text-foreground"}`}><span>{submitted?"Đã kết thúc":expired?"Hết giờ · Đang đồng bộ":remaining<=60?"Còn dưới 1 phút":remaining<=300?"Còn dưới 5 phút":"Thời gian còn lại"}</span><span role="timer" className="font-mono text-base tabular-nums">{submitted?"—":audioClock(remaining)}</span></div>}
      {listening&&audioId&&<><h2 className="text-[11px] font-semibold text-muted">Bản nghe gốc toàn đề</h2><PaperAudio key={audioId} audioId={audioId} stop={mock&&(expired||submitted)} onRegister={paper.level==="N5"?registerAudio:undefined}/></>}
    </section>}
    {history.length>1 && <select aria-label="Lịch sử phần thi" className="max-w-full rounded-lg border border-border bg-surface p-2 text-sm" value={run.id} disabled={busy} onChange={e=>{setSelected(e.target.value);setWrongOnly(false);setPosition(0);setError("");}}>{history.map(r=><option key={r.id} value={r.id}>{r.completed_at?"Đã nộp":"Đang làm"} · {new Date(r.created_at).toLocaleString("vi-VN")}</option>)}</select>}
    {submitted && <div className="space-y-1 rounded-xl border border-border bg-surface px-3 py-2 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-1"><b>Đã nộp · {score}/{entries.length} đúng</b><button type="button" className="min-h-9 rounded-lg bg-accent px-2 text-xs font-semibold text-accent-foreground disabled:opacity-50" disabled={busy} onClick={()=>void save("restart")}>{openRun?"Tiếp tục bài đang làm":"Làm lại"}</button></div>
      <p className="text-xs text-muted">Đang xem kết quả. Chọn Làm lại để trả lời mới.</p>
      <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={wrongOnly} onChange={e=>setWrongOnly(e.target.checked)}/> Chỉ xem câu sai hoặc bỏ trống</label>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] font-medium">
        <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap"><span className="text-emerald-700 dark:text-emerald-300">Đúng {score}</span><span className="text-rose-700 dark:text-rose-300">Sai {answered-score}</span><span className="text-muted">Trống {entries.length-answered}</span></div>
        {validTiming&&<div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap tabular-nums text-muted"><span title="Thời gian đã làm" aria-label={`Thời gian đã làm ${audioClock(usedSeconds)}`}>Làm <b className="text-foreground">{audioClock(usedSeconds)}</b></span><span title="Thời gian còn dư" aria-label={`Thời gian còn dư ${audioClock(unusedSeconds)}`}>Dư <b className="text-foreground">{audioClock(unusedSeconds)}</b></span></div>}
      </div>
    </div>}
    <details className="rounded-xl border border-border bg-surface p-3" open>
      <summary className="cursor-pointer text-sm font-semibold">Chọn câu <span className="ml-2 text-xs text-muted">Đã trả lời {answered}/{entries.length}</span></summary>
      {Array.from(new Set(visible.map(i=>sectionLabel(entries[i].question)))).map(group=><div key={group}>
      <p lang="ja" className="mt-2 text-xs font-semibold text-muted">{group}</p><div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(2rem,1fr))] gap-1.5">{visible.filter(i=>sectionLabel(entries[i].question)===group).map(i=>{
        const item=entries[i];
        const done=responses.has(item.index);
        const correct=done && responses.get(item.index)===item.question.answer;
        const tone=submitted?(correct?green:done?red:unanswered):i===current?"border-accent bg-accent text-accent-foreground":done?"border-accent bg-accent-soft text-accent":"border-border text-muted";
        const status=submitted?(correct?"đúng":done?"sai":"bỏ trống"):done?"đã trả lời":"chưa trả lời";
        return <button type="button" key={i} aria-current={i===current?"step":undefined} aria-label={`Câu ${i+1}, ${status}`} onClick={()=>setPosition(i)} style={{minWidth:0,minHeight:34,width:"100%",boxSizing:"border-box",padding:0}} className={`h-[34px] max-w-full rounded-md border text-xs tabular-nums font-semibold ${tone} ${submitted&&i===current?"ring-1 ring-inset ring-accent":""}`}>{i+1}</button>;
      })}</div></div>)}
    </details>
    {slug === "n4-2013-07" && !mock && <nav aria-label="Câu mẫu N4 tháng 7/2013" className="rounded-xl border border-border bg-surface p-3">
      <p className="text-xs font-semibold text-accent">Câu mẫu · {listening ? "Nghe hiểu" : "Ngôn ngữ và đọc hiểu"}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">{entries.map((item, i) => {
        const label = n4ReviewSample(slug, item.index);
        return label && <button key={item.index} type="button" onClick={() => { setWrongOnly(false); setPosition(i); }}
          aria-current={i === current ? "step" : undefined}
          className={`min-h-9 rounded-lg border px-2 text-xs ${i === current ? "border-accent bg-accent-soft text-accent" : "border-border text-muted"}`}>{label}</button>;
      })}</div>
    </nav>}
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    {q && <section className="space-y-2 rounded-2xl border border-border bg-surface p-3 sm:p-4">
      <p className="text-xs font-semibold text-muted">{sectionLabel(q)} · {q.label} · {current+1}/{entries.length}</p>
      {q.passage && <p lang="ja" className="whitespace-pre-line text-sm leading-relaxed"><FuriganaText value={q.passage} show={showKana} /></p>}
      <h2 lang="ja" className="whitespace-pre-line font-semibold">{prompt.map((text, i) => i === 1 ? <u key={i}><FuriganaText value={text} show={showPromptKana && !readingQuestion} /></u> : <FuriganaText key={i} value={text} show={showPromptKana} />)}</h2>
      {q.image && <img src={`/api/private-paper-media/${q.image}`} alt="Hình trong đề" className="max-w-full rounded-lg"/>}
      <fieldset disabled={locked} className="grid gap-1.5" aria-label="Chọn đáp án">{q.options.map((option,i)=>{
        const chosen=(pending?.index===entry.index?pending.choice:responses.get(entry.index))===i;
        const selectedTone = "border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200";
        const tone = submitted
          ? (i === q.answer ? green : chosen ? red : "border-border")
          : (chosen ? selectedTone : "border-border");
        return <label key={i} className={`flex min-h-10 items-center gap-2 rounded-xl border px-3 py-1.5 text-sm ${tone} ${!submitted&&!busy?"cursor-pointer":""} focus-within:ring-2 focus-within:ring-accent`}>
          <input type="radio" name="answer" checked={chosen} onChange={()=>void save("answer",i)} className={`shrink-0 ${submitted ? i === q.answer ? "accent-emerald-600" : "accent-rose-600" : "accent-blue-600"}`}/>
          <span lang="ja" className="min-w-0 flex-1">{i + 1}{option !== String(i + 1) && <>. <FuriganaText value={option} show={showKana} /></>}</span>
        </label>;
      })}</fieldset>
      {pending?.index===entry.index && <p role="status" className="text-xs text-muted">Đang lưu đáp án…</p>}
      {submitted && !responses.has(entry.index) && <p className="text-xs font-medium text-muted">– Bạn chưa trả lời câu này.</p>}
      {canRevealReview(part,submitted)&&<QuestionReview key={`${paper.id}:${part}:${sample ? "sample" : run?.id ?? "new"}:${submitted}:${entry.index}`} paperId={paper.id} index={entry.index} part={part} runId={run?.id} submitted={submitted} listening={listening} answer={q.answer} options={q.options} available={q.reviewAvailable} enhanced={paper.level==="N5"||pilot} pilot={pilot} sample={sample} showKana={showKana} playSegment={audioSegmentPlayer??undefined}/>}
    </section>}
    {!q && wrongOnly && <p>Bạn đã trả lời đúng tất cả các câu.</p>}
    <div className="flex items-center gap-2">{[-1,1].map(step=>{
      const target=visible[visible.indexOf(current)+step];
      return <button key={step} className={button} disabled={target===undefined} onClick={()=>setPosition(target)}>{step<0?"← Câu trước":"Câu tiếp →"}</button>;
    })}{submitted?<button type="button" disabled={busy} className="ml-auto min-h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground disabled:opacity-50" onClick={()=>void save("restart")}>{openRun?"Tiếp tục":"Làm lại"}</button>:<button type="button" disabled={locked || !q} className="ml-auto min-h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-foreground disabled:opacity-50" onClick={()=>{if(window.confirm( answered<entries.length?`Còn ${entries.length-answered} câu chưa trả lời. Bạn muốn nộp bài?`:"Nộp phần này để xem kết quả?")) void save("finish");}}>Nộp bài</button>}</div>
    </>}
  </main></PaperFuriganaTokens.Provider>;
}
