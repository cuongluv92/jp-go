import {foundationLessons} from "./foundations";
import {sentenceExercises,sentenceText,sentenceOptions} from "./foundation-sentences";
import {pitchWords,pitchKind,pitchPoints,pitchKinds,pitchVietnamese} from "./foundation-pitch";
import {verbPairs,pairExample} from "./foundation-pairs";
import {verbs,conjugate,acceptedVerbAnswers,matchesVerbAnswer,verbFormNote} from "./foundation-verbs";
import {pendingReview,type ReviewState,type ReviewItem} from "./foundation-review";
export type ReviewDrill={id:string;title:string;prompt:string;answer:string;route:string;choices?:string[];accepted:string[];why:string};
export function reviewDrills(state:ReviewState,limit=10):ReviewDrill[]{
 return pendingReview(state).flatMap((entry):ReviewDrill[]=>{
  const [kind,key,suffix]=entry.id.split(":");
  if(kind==="lesson"){const lesson=foundationLessons.find(l=>l.id===key),q=lesson?.questions[Number(suffix)];if(!lesson||!q)return [];return [{id:entry.id,title:lesson.title,prompt:q.prompt,answer:q.choices[q.answer],route:lesson.id,choices:q.choices,accepted:[q.choices[q.answer]],why:q.why}];}
  if(kind==="verb"){const v=verbs.find(v=>v.jp===key);const form=v&&conjugate(v).find(f=>f.id===suffix);if(!v||!form)return [];return [{id:entry.id,title:"Chia động từ",prompt:v.jp+"（"+v.kana+"）→ "+form.label,answer:form.jp+"（"+form.kana+"）",route:"verb-workshop",accepted:acceptedVerbAnswers(v,form.id,form.jp,form.kana),why:verbFormNote(v,form.id)}];}
  if(kind==="pair"){const p=verbPairs.find(p=>p.id===key);if(!p||(suffix!=="auto"&&suffix!=="trans"))return [];const e=pairExample(p,suffix),other=pairExample(p,suffix==="auto"?"trans":"auto");return [{id:entry.id,title:"Tự động từ – tha động từ",prompt:e.prompt+" — "+e.vi,answer:e.jp,route:"pair-workshop",choices:[pairExample(p,"auto").answer,pairExample(p,"trans").answer],accepted:[e.answer],why:"So sánh: "+other.jp+" — "+other.vi}];}
  if(kind==="sentence"){const e=sentenceExercises.find(e=>e.id===key);if(!e)return [];return [{id:entry.id,title:"Tạo câu",prompt:e.vi+" — Ghép các cụm: "+[...e.chunks].reverse().join(" ／ "),answer:sentenceText(e),route:"sentences",accepted:[...sentenceOptions(e),e.kana],why:e.why}];}
  if(kind==="pitch"){const w=pitchWords.find(w=>w.id===key);if(!w)return [];return [{id:entry.id,title:"Trọng âm Tokyo",prompt:w.jp+" · "+pitchPoints(w).map(p=>p.mora+(p.high?" H":" L")).join(" "),answer:pitchKind(w),route:"pitch",choices:pitchKinds,accepted:[pitchKind(w)],why:pitchVietnamese[pitchKind(w)]}];}
  return [];
 }).slice(0,limit);
}
export function scoreReviewDrill(d:ReviewDrill,input:string):ReviewItem{
 return {id:d.id,title:d.title,prompt:d.prompt,answer:d.answer,route:d.route,answered:!!input.trim(),correct:d.choices?d.accepted.includes(input):matchesVerbAnswer(input,d.accepted)};
}
