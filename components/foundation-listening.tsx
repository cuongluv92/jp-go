"use client";
import {useEffect,useRef,useState} from "react";
import {PracticeOptions} from "./practice-options";
import {selectPracticeItems,type PracticeSize,type PracticeOrder} from "@/lib/practice-selection";
import {listeningPairs,makeListeningRound} from "@/lib/foundation-listening";
const button="min-h-11 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold disabled:opacity-40";
export function FoundationListening({onBack}:{onBack:()=>void}){
 const [size,setSize]=useState<PracticeSize>("all"),[order,setOrder]=useState<PracticeOrder>("ordered");
 const [round,setRound]=useState<ReturnType<typeof makeListeningRound>|null>(null);
 const [index,setIndex]=useState(0);const [picked,setPicked]=useState<0|1|null>(null);
 const [correct,setCorrect]=useState(0);const [status,setStatus]=useState("");const [heard,setHeard]=useState(false);const [playing,setPlaying]=useState(false);
 const utterance=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>()=>{const current=utterance.current;utterance.current=null;if(typeof window!=="undefined"&&current)window.speechSynthesis?.cancel();},[]);
 function cancelPlayback(){const current=utterance.current;utterance.current=null;if(current)window.speechSynthesis?.cancel();setPlaying(false);}
 function stopPlayback(){cancelPlayback();if(picked===null)setHeard(false);setStatus(picked===null?"Đã dừng. Hãy nghe lại trước khi chọn.":"Đã dừng phát lại.");}
 function start(){cancelPlayback();setPlaying(false);setRound(selectPracticeItems(makeListeningRound(),size,order));setIndex(0);setPicked(null);setCorrect(0);setStatus("");setHeard(false);}
 function play(slow:boolean){
  if(!round||index>=round.length||utterance.current)return;
  const synth=window.speechSynthesis;
  if(!synth||typeof SpeechSynthesisUtterance==="undefined"){setStatus("Thiết bị không hỗ trợ âm thanh. Hãy dùng bài học lý thuyết.");return;}
  const voice=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith("ja")&&v.localService)??synth.getVoices().find(v=>v.lang.toLowerCase().startsWith("ja"));
  if(!voice){setStatus("Chưa tìm thấy giọng Nhật. Hãy cài giọng tiếng Nhật trên thiết bị, rồi thử lại.");return;}
  utterance.current=null;synth.cancel();setPlaying(true);setHeard(false);setStatus("Đang phát giọng tổng hợp Nhật…");
  const row=round[index];const u=new SpeechSynthesisUtterance(row.target===0?row.pair.a:row.pair.b);u.lang="ja-JP";u.voice=voice;u.rate=slow?0.7:1;utterance.current=u;
  u.onend=()=>{if(utterance.current!==u)return;utterance.current=null;setHeard(true);setPlaying(false);setStatus(picked===null?"Đã phát xong. Hãy chọn âm nghe được.":"Đã phát lại âm đúng.");};
  u.onerror=()=>{if(utterance.current!==u)return;utterance.current=null;setPlaying(false);setStatus("Không phát được âm thanh. Hãy thử lại.");};
  try{synth.speak(u);}catch{utterance.current=null;setPlaying(false);setStatus("Không phát được âm thanh.");}
 }
 if(!round)return <section className="space-y-3"><button className={button} onClick={onBack}>← Mục lục</button><h1 className="text-xl font-bold">Nghe phân biệt âm gần giống</h1><p className="text-sm">{listeningPairs.length} cặp luyện âm ngắt, trường âm, âm ghép và phụ âm. Mỗi lượt chọn ngẫu nhiên một trong hai từ. Nghe rồi chọn kana, xem nghĩa và giải thích.</p><p className="text-xs text-muted">Dùng giọng tổng hợp Nhật trên thiết bị; chỉ là bài luyện hỗ trợ, không phải kiểm định phát âm chuẩn hoặc chấm giọng nói. Không thu âm.</p><PracticeOptions size={size} setSize={setSize} order={order} setOrder={setOrder} available={listeningPairs.length}/><button className={button} onClick={start}>Bắt đầu luyện nghe</button></section>;
 if(index>=round.length)return <section className="space-y-3"><h1 className="text-xl font-bold">Hoàn thành · {correct}/{round.length}</h1><p className="text-sm">Kết quả phản ánh lượt nghe bằng giọng máy này, không đánh giá toàn bộ năng lực nghe.</p><button className={button} onClick={start}>Làm lại</button><button className={button} onClick={()=>{cancelPlayback();setRound(null);}}>Đổi số lượng / thứ tự</button><button className={button} onClick={onBack}>Về mục lục</button></section>;
 const row=round[index],p=row.pair;
 function choose(n:0|1){if(!heard||picked!==null||playing)return;setPicked(n);if(n===row.target)setCorrect(s=>s+1);}
 return <section className="space-y-3"><button className={button} onClick={onBack}>← Mục lục</button><h1 className="text-xl font-bold">Nghe phân biệt âm</h1><p className="text-sm text-muted">Câu {index+1}/{round.length} · Đúng {correct}</p><div className="flex gap-2"><button className={button} disabled={playing} onClick={()=>play(false)}>{picked===null?"▶ Nghe":"▶ Nghe lại âm đúng"}</button><button className={button} disabled={playing} onClick={()=>play(true)}>Nghe chậm</button>{playing&&<button className={button} onClick={stopPlayback}>Dừng</button>}</div><p role="status" className="text-xs text-muted">{status}</p><div className="grid grid-cols-2 gap-2">{([p.a,p.b] as const).map((kana,i)=><button key={i} lang="ja" className={button+" text-xl font-jp "+(picked!==null&&i===row.target?"border-accent bg-accent-soft":"")} disabled={!heard||picked!==null} onClick={()=>choose(i as 0|1)}>{kana}</button>)}</div>{picked!==null&&<div className="rounded-xl border border-border p-3 space-y-2"><strong>{picked===row.target?"Đúng":"Chưa đúng"} · {row.target===0?p.a:p.b}</strong><p>{p.a} — {p.aVi}</p><p>{p.b} — {p.bVi}</p><p className="text-sm">{p.tip}</p><button className={button} onClick={()=>{cancelPlayback();setIndex(i=>i+1);setPicked(null);setHeard(false);setStatus("");}}>Câu tiếp →</button></div>}</section>;
}
