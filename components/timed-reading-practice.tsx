"use client";
import { useEffect,useId,useState } from "react";
import { ReadingResults } from "@/components/reading-results";
import { ReadingEvidencePanel } from "@/components/reading-evidence-panel";
import { JapaneseSentence } from "@/components/japanese-sentence";
import { isChoiceQuestion,hasReadingChoices,type ReadingReview } from "@/lib/data/reading-review-types";
import { reviewText,type N5FuriganaMap } from "@/lib/data/n5-reading-text";

const control="min-h-11 rounded-lg border border-border bg-surface px-3 py-2 text-sm disabled:opacity-40";
export function remainingSeconds(deadline:number,now:number){return Math.max(0,Math.ceil((deadline-now)/1000));}
export function TimedReadingPractice({review,tokens,level}:{review:ReadingReview;tokens:N5FuriganaMap;level:"N5"|"N4"|"N3"|"N2"|"N1"}){
  const questionPrefix = useId()+"-timed-";
  const [minutes,setMinutes]=useState({N5:5,N4:7,N3:10,N2:12,N1:12}[level]);
  const [deadline,setDeadline]=useState<number|null>(null);
  const [remaining,setRemaining]=useState(0);
  const [explaining, setExplaining] = useState<number | null>(null);
  const [submitted,setSubmitted]=useState(false);
  const [selected,setSelected]=useState<Record<number,number>>({});
  useEffect(()=>{
    if(deadline===null||submitted)return;
    const tick=()=>{const left=remainingSeconds(deadline,Date.now());setRemaining(left);if(left===0)setSubmitted(true);};
    tick();const id=setInterval(tick,250);document.addEventListener("visibilitychange",tick);
    return()=>{clearInterval(id);document.removeEventListener("visibilitychange",tick);};
  },[deadline,submitted]);
  if(!hasReadingChoices(review))return <p className="text-sm text-muted">Bài này chưa có đủ đáp án trắc nghiệm.</p>;
  function start(){setExplaining(null);setSelected({});setSubmitted(false);setRemaining(minutes*60);setDeadline(Date.now()+minutes*60000);}
  function choose(i:number,k:number){if(submitted||deadline===null)return;if(Date.now()>=deadline){setRemaining(0);setSubmitted(true);return;}setSelected(prev=>({...prev,[i]:k}));}
  const count=Object.keys(selected).length;
  return <section className="space-y-3 rounded-xl border border-border p-3">
    <h4 className="font-semibold">Đọc hiểu tính giờ · {level}</h4>
    {deadline===null?<><p className="text-xs text-muted">Luyện theo từng bài, không phải thời lượng đề JLPT chính thức. Trong lúc thi không hiện nghĩa, dịch, furigana, âm thanh hay đáp án.</p><label className="block text-sm">Thời gian (phút) <select className={control} value={minutes} onChange={e=>setMinutes(Number(e.target.value))}>{[3,5,7,10,12,15,20].map(m=><option key={m} value={m}>{m}</option>)}</select></label><button type="button" className={control} onClick={start}>Bắt đầu tính giờ</button></>:<>
      <div className="flex justify-between text-sm font-semibold">{submitted?<div className="w-full"><ReadingResults review={review} selected={selected} questionPrefix={questionPrefix} timed /></div>:<><span aria-label="Thời gian còn lại">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,"0")}</span><span>{count}/{review.questions.length} câu</span></>}</div>
      <p lang="ja" className="font-jp font-semibold">{review.titleJp}</p>
      {submitted?<><JapaneseSentence text={reviewText(review.passage)} furiganaTokens={tokens[reviewText(review.passage)]} workbookLookup/><p lang="vi" className="text-sm whitespace-pre-line">{review.translationVi}</p></>:<p lang="ja" className="font-jp whitespace-pre-line leading-relaxed">{reviewText(review.passage)}</p>}
      {review.questions.map((q,i)=>isChoiceQuestion(q)&&<div key={i} id={questionPrefix+i} tabIndex={-1} className="scroll-mt-24 space-y-2 border-t border-border pt-3"><p className="font-semibold text-xs">Câu {i+1}</p>
        {submitted?<><JapaneseSentence text={q.q} furiganaTokens={tokens[q.q]} workbookLookup compact/><p className="text-xs text-muted">{q.questionVi}</p></>:<p lang="ja" className="font-jp">{q.q}</p>}
        {q.choices.map((c,k)=><div key={k} className={"rounded-lg border p-2 "+(submitted&&k===q.correctIndex?"border-green-600":selected[i]===k?"border-accent":"border-border")}>
          {submitted?<><p className="text-xs font-semibold">{String.fromCharCode(65+k)} · {k===q.correctIndex?"Đúng":"Sai"}{selected[i]===k?" · Bạn đã chọn":""}</p><JapaneseSentence text={c.jp} furiganaTokens={tokens[c.jp]} workbookLookup compact/><p className="text-sm">{c.vi} — {c.explanationVi}</p></>:<label className="flex min-h-11 cursor-pointer items-center gap-2 font-jp"><input type="radio" name={"timed-"+level+"-"+review.start+"-"+i} checked={selected[i]===k} onChange={()=>choose(i,k)}/><span>{String.fromCharCode(65+k)}. {c.jp}</span></label>}
        </div>)}
        {submitted&&<div className="text-sm"><p className="font-semibold">Dẫn chứng</p><JapaneseSentence text={q.evidenceJp} furiganaTokens={tokens[q.evidenceJp]} workbookLookup compact/></div>}
        {submitted && <>
          <button type="button" className={control + " mt-2 text-accent"} aria-expanded={explaining === i} onClick={() => setExplaining(explaining === i ? null : i)}>Soi đáp án</button>
          {explaining === i && <ReadingEvidencePanel passage={reviewText(review.passage)} tokens={tokens} question={q} number={i + 1} chosen={selected[i]} onClose={() => setExplaining(null)} />}
        </>}
      </div>)}
      {submitted?<button type="button" className={control} onClick={()=>{setExplaining(null);setDeadline(null);setSubmitted(false);setSelected({});}}>Làm lại</button>:<button type="button" className={control+" font-semibold"} onClick={()=>setSubmitted(true)}>Nộp bài ({count}/{review.questions.length})</button>}
    </>}
  </section>;
}
