"use client";

import { useEffect, useRef, useState } from "react";
import { speakJapanese, type JapaneseSpeechRate } from "@/lib/speech";
import type { ConversationLesson } from "@/lib/data/grammar-conversation-types";
import type { N5FuriganaMap } from "@/lib/data/n5-reading-text";
import { JapaneseSentence } from "@/components/japanese-sentence";

const control="min-h-11 rounded-lg border border-border bg-surface px-3 py-2 text-sm disabled:opacity-40";
const MAX_SECONDS=60;
const MAX_BYTES=2*1024*1024;

function LocalRecording({beforeRecord}:{beforeRecord:()=>void}){
  const [state,setState]=useState<"idle"|"requesting"|"recording"|"stopping">("idle");
  const [audio,setAudio]=useState("");
  const [error,setError]=useState("");
  const [seconds,setSeconds]=useState(0);
  const resource=useRef<{rec:MediaRecorder|null;stream:MediaStream|null;url:string;timer:ReturnType<typeof setInterval>|null;generation:number}>({rec:null,stream:null,url:"",timer:null,generation:0});
  useEffect(()=>{
    const stopWhenHidden=()=>{if(document.visibilityState==="hidden"){const x=resource.current;
      if(x.rec?.state==="recording"){if(x.timer)clearInterval(x.timer);x.timer=null;setState("stopping");x.rec.stop();x.stream?.getTracks().forEach(t=>t.stop());}
      else if(!x.rec){x.generation++;setState("idle");}
    }};
    if(typeof document!=="undefined")document.addEventListener("visibilitychange",stopWhenHidden);
    return()=>{if(typeof document!=="undefined")document.removeEventListener("visibilitychange",stopWhenHidden);const x=resource.current;x.generation++;if(x.timer)clearInterval(x.timer);if(x.rec?.state==="recording")x.rec.stop();x.stream?.getTracks().forEach(t=>t.stop());if(x.url)URL.revokeObjectURL(x.url);};
  },[]);
  function stop(){
    const x=resource.current;
    if(x.timer)clearInterval(x.timer);x.timer=null;
    if(x.rec?.state==="recording"){setState("stopping");x.rec.stop();}
  }
  async function start(){
    const x=resource.current;if(state!=="idle")return;
    if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==="undefined"){setError("Trình duyệt chưa hỗ trợ thu âm. Bạn vẫn có thể luyện nghe và nói.");return;}
    beforeRecord();
    const generation=++x.generation;
    setState("requesting");setError("");setSeconds(0);
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(x.generation!==generation){stream.getTracks().forEach(t=>t.stop());return;}
      if(typeof document!=="undefined"&&document.visibilityState==="hidden"){stream.getTracks().forEach(t=>t.stop());setState("idle");return;}
      x.stream=stream;
      const rec=new MediaRecorder(stream);x.rec=rec;
      const chunks:Blob[]=[];let bytes=0;let tooLarge=false;
      rec.ondataavailable=e=>{if(x.generation!==generation)return;bytes+=e.data.size;if(bytes>MAX_BYTES){tooLarge=true;if(rec.state==="recording")stop();return;}if(e.data.size)chunks.push(e.data);};
      rec.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop());
        if(x.generation!==generation)return;
        if(x.timer)clearInterval(x.timer);x.timer=null;x.rec=null;x.stream=null;setState("idle");
        if(tooLarge||!chunks.length){setError(tooLarge?"Bản thu vượt 2 MB. Hãy thử đoạn ngắn hơn.":"Không thu được âm thanh.");return;}
        if(x.url)URL.revokeObjectURL(x.url);
        x.url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||chunks[0].type}));
        setAudio(x.url);
      };
      rec.onerror=()=>{if(x.generation!==generation)return;x.generation++;if(x.timer)clearInterval(x.timer);x.timer=null;if(rec.state==="recording")rec.stop();stream.getTracks().forEach(t=>t.stop());x.rec=null;x.stream=null;setState("idle");setError("Thu âm gặp lỗi.");};
      rec.start(250);setState("recording");
      const started=Date.now();
      x.timer=setInterval(()=>{const elapsed=Math.floor((Date.now()-started)/1000);setSeconds(Math.min(MAX_SECONDS,elapsed));if(elapsed>=MAX_SECONDS)stop();},250);
    }catch{if(x.generation!==generation)return;x.stream?.getTracks().forEach(t=>t.stop());x.stream=null;x.rec=null;setState("idle");setError("Không mở được micro. Kiểm tra quyền micro và thử lại.");}
  }
  return <div className="space-y-2 rounded-lg border border-border p-3">
    <p className="text-xs text-muted">Thu âm riêng trên thiết bị, tối đa 60 giây / 2 MB; không tải lên máy chủ, không chấm phát âm tự động.</p>
    <button type="button" className={control} disabled={state==="requesting"||state==="stopping"} onClick={()=>state==="recording"?stop():void start()}>{state==="recording"?"■ Dừng thu ("+seconds+"s)":state==="requesting"?"Đang xin quyền micro…":state==="stopping"?"Đang xử lý…":"🎙 Thu giọng của bạn"}</button>
    {error&&<p role="alert" className="text-xs text-rose-600">{error}</p>}
    {audio&&<div className="space-y-2"><audio controls src={audio} className="w-full"/><button type="button" className={control} disabled={state!=="idle"} onClick={()=>{URL.revokeObjectURL(resource.current.url);resource.current.url="";setAudio("");}}>Xóa bản thu cục bộ</button></div>}
  </div>;
}

export function SpeakingWorkshop({conversation,tokens}:{conversation:ConversationLesson;tokens:N5FuriganaMap}){
  const [mode,setMode]=useState<"shadow"|"role">("shadow");
  const [index,setIndex]=useState(0);
  const [role,setRole]=useState<0|1>(0);
  const [rate,setRate]=useState<JapaneseSpeechRate>(1);
  const [show,setShow]=useState(false);
  const [translation,setTranslation]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [done,setDone]=useState(false);
  const [error,setError]=useState("");
  const stopRef=useRef<(()=>void)|null>(null);
  useEffect(()=>()=>stopRef.current?.(),[]);
  const turn=conversation.turns[index];
  const own=mode==="role"&&index%2===role;
  function reset(nextMode:typeof mode,nextRole:0|1=role){stopRef.current?.();setMode(nextMode);setRole(nextRole);setIndex(0);setDone(false);setShow(false);setTranslation(false);setError("");}
  function move(delta:number){stopRef.current?.();setShow(false);setTranslation(false);setError("");if(index+delta>=conversation.turns.length){setDone(true);return;}setIndex(Math.max(0,index+delta));}
  function play(){if(playing){stopRef.current?.();return;}if(!turn)return;setError("");setPlaying(true);stopRef.current=speakJapanese(turn.jp,{rate,onError:()=>setError("Không phát được câu mẫu. Kiểm tra giọng Nhật rồi thử lại."),onEnd:()=>setPlaying(false)});}
  if(!turn)return null;
  return <section className="rounded-xl border border-border bg-surface p-3 space-y-3">
    <h4 className="font-semibold">Luyện nghe nói</h4>
    <div className="flex flex-wrap gap-2">{(["shadow","role"] as const).map(m=><button type="button" key={m} className={control} aria-pressed={mode===m} onClick={()=>reset(m)}>{m==="shadow"?"Shadowing":"Đóng vai A/B"}</button>)}</div>
    {mode==="role"&&<div className="flex gap-2">{([0,1] as const).map(r=><button type="button" key={r} className={control} aria-pressed={role===r} onClick={()=>reset("role",r)}>Bạn là {r?"B":"A"}</button>)}</div>}
    <p className="text-xs text-muted">{mode==="shadow"?"Nghe mẫu, nghe lại và nói đuổi theo. Dùng tai nghe để hạn chế tiếng mẫu lọt vào micro.":"Hội thoại theo kịch bản, không phải AI tự do. Nghe vai đối diện rồi tự trả lời khi đến lượt bạn."}</p>
    {done?<div className="space-y-2"><p role="status" className="font-semibold">Đã hoàn thành lượt luyện {conversation.turns.length} câu.</p><button type="button" className={control} onClick={()=>reset(mode)}>Luyện lại</button></div>:<>
      <div className="flex justify-between text-xs text-muted"><span>Lượt {index+1}/{conversation.turns.length} · {index%2?"B":"A"}</span><span>{own?"Đến lượt bạn":mode==="role"?"Vai đối diện":"Nghe và nói đuổi"}</span></div>
      {(!own||show)?<JapaneseSentence text={turn.jp} furiganaTokens={tokens[turn.jp]} workbookLookup compact/>:<p className="text-sm">Gợi ý ý cần diễn đạt: {turn.vi}</p>}
      <div className="flex flex-wrap gap-2">
        {own&&!show?<button type="button" className={control} onClick={()=>setShow(true)}>Hiện câu mẫu</button>:<button type="button" className={control} onClick={play}>{playing?"■ Dừng":"🔊 Nghe mẫu"}</button>}
        <select className={control} aria-label="Tốc độ Shadowing" value={rate} onChange={e=>{stopRef.current?.();setRate(Number(e.target.value) as JapaneseSpeechRate);}}><option value={0.7}>0.7×</option><option value={1}>1×</option><option value={1.2}>1.2×</option></select>
        {!own&&<button type="button" className={control} onClick={()=>setTranslation(v=>!v)}>{translation?"Ẩn nghĩa":"Hiện nghĩa"}</button>}
      </div>
      {translation&&!own&&<p className="text-sm text-muted">{turn.vi}</p>}
      {error&&<p role="alert" className="text-xs text-rose-600">{error}</p>}
      {(own||mode==="shadow")&&<LocalRecording key={mode+":"+role+":"+index} beforeRecord={()=>stopRef.current?.()}/>}
      <div className="flex justify-between gap-2"><button type="button" className={control} disabled={index===0} onClick={()=>move(-1)}>← Lượt trước</button><button type="button" className={control} onClick={()=>move(1)}>{index+1===conversation.turns.length?"Hoàn thành":"Lượt tiếp →"}</button></div>
    </>}
  </section>;
}
