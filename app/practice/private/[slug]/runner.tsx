"use client";
import { useEffect, useState } from "react";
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
const button = "min-h-11 rounded-lg border px-3 py-2 disabled:opacity-50";

export function PrivateRunner({ paper, runs }: { paper: Paper; runs: Run[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState("");
  const run = runs.find(r => r.id === selected) ?? runs[0];
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [wrongOnly, setWrongOnly] = useState(false);
  useEffect(() => {
    const refresh = () => router.refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [router]);
  const responses = new Map(run?.jp_private_paper_responses.map(r => [r.question_index, r.choice]));
  const indices = paper.questions.map((_, i) => i).filter(i => !run?.completed_at || !wrongOnly || responses.get(i) !== paper.questions[i].answer);
  const current = indices.includes(index) ? index : indices[0];
  const question = paper.questions[current];
  const score = paper.questions.filter((q, i) => responses.get(i) === q.answer).length;
  async function save(action: "start" | "answer" | "finish", choice?: number) {
    setError(""); setBusy(true);
    const db = createClient();
    try {
      if (action === "start") {
        const { data, error } = await db.from("jp_private_paper_runs").insert({ paper_id: paper.id }).select("id").single();
        if (error && error.code !== "23505") throw error;
        setSelected(data?.id ?? ""); setIndex(0); setWrongOnly(false);
      } else if (action === "finish") {
        const { error } = await db.from("jp_private_paper_runs").update({ completed_at:new Date().toISOString() }).eq("id",run.id).select("id").single();
        if (error) throw error;
      } else {
        const { error } = await db.from("jp_private_paper_responses").upsert({ run_id: run.id, question_index: current, choice });
        if (error) throw error;
      }
      router.refresh();
    } catch { setError("Chưa lưu được thay đổi. Hãy thử lại."); router.refresh(); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-3xl space-y-4"><h1 className="text-xl font-bold">{paper.title}</h1>
    {error && <p role="alert">{error}</p>}
    {runs.length > 0 && <select aria-label="Lịch sử làm đề" value={run.id} onChange={e=>{setSelected(e.target.value);setIndex(0);setWrongOnly(false);}}>
      {runs.map(r=><option key={r.id} value={r.id}>{r.completed_at ? "Đã nộp" : "Đang làm"} · {new Date(r.created_at).toLocaleString("vi-VN")}</option>)}</select>}
    {(!run || (run.completed_at && !runs.some(r=>!r.completed_at))) && <button className={button} disabled={busy} onClick={()=>save("start")}>{run ? "Làm lại đề" : "Bắt đầu làm đề"}</button>}
    {run && <>
      {run.completed_at ? <div><b>Điểm luyện tập {score}/{paper.questions.length}</b> <label><input type="checkbox" checked={wrongOnly} onChange={e=>setWrongOnly(e.target.checked)} /> Chỉ xem câu sai hoặc bỏ trống</label></div> : <p>Đã lưu {responses.size}/{paper.questions.length} câu</p>}
      {question && <section className="space-y-3"><select aria-label="Chọn câu" value={current} onChange={e=>setIndex(Number(e.target.value))}>{indices.map(i=><option key={i} value={i}>{paper.questions[i].section} · {paper.questions[i].label}</option>)}</select>
        {question.passage && <p lang="ja" className="whitespace-pre-line">{question.passage}</p>}
        <h2 lang="ja" className="whitespace-pre-line font-bold"><Prompt question={question} /></h2>
        {question.image && <img className="max-w-full" src={`/api/private-paper-media/${question.image}`} alt="Hình trong đề" />}
        {question.audio && <audio controls preload="none" src={`/api/private-paper-media/${question.audio}`} />}
        {question.options.map((option,i)=><label key={i} className="block rounded-lg border p-3"><input type="radio" name="answer" checked={responses.get(current)===i} disabled={busy || !!run.completed_at} onChange={()=>save("answer",i)} /> <span lang="ja">{i + 1}. {option}</span></label>)}
        {run.completed_at && <p>Đáp án đúng · {question.options[question.answer]}</p>}
        <div className="flex gap-2">{[-1,1].map(step=><button key={step} className={button} disabled={indices[indices.indexOf(current)+step]===undefined} onClick={()=>setIndex(indices[indices.indexOf(current)+step])}>{step<0?"Câu trước":"Câu tiếp"}</button>)}</div>
      </section>}
      {!question && wrongOnly && <p>Bạn đã trả lời đúng tất cả các câu.</p>}
      {!run.completed_at && <button className={button} disabled={busy} onClick={()=>{if (window.confirm("Nộp bài và xem kết quả?")) void save("finish");}}>Nộp bài</button>}
    </>}
  </main>;
}
