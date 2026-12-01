"use client";
import {useState} from "react";
import {soundVisualLayout,soundContrastAudio,type SoundCard,type SoundGroup} from "@/lib/foundation-sound-visual";
import type {FoundationLesson} from "@/lib/foundations";
import {pitchWords,pitchKind,pitchVietnamese,pitchAudioSource,pitchSource} from "@/lib/foundation-pitch";
import {vocabularyMora} from "@/lib/vocabulary-mora";
import {VocabularyMora} from "./vocabulary-mora";
import {PitchDiagram} from "./foundation-pitch";
import {KanaMouthWorkshop} from "./kana-mouth";
const btn="rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-semibold";
const panels=["border-sky-500/25 bg-sky-500/5","border-violet-500/25 bg-violet-500/5","border-emerald-500/25 bg-emerald-500/5","border-amber-500/25 bg-amber-500/5"];
function CountVisual({card:c}:{card:SoundCard}){
 if(!c.visual||c.number===undefined)return null;
 const n=c.number;
 if(c.visual==="people"||c.visual==="object")return <svg viewBox="0 0 92 42" className="h-10 w-full max-w-[92px]" role="img" aria-label={c.vi}>{Array.from({length:n},(_,i)=>{const x=13+(i%5)*16,y=n>5?2+Math.floor(i/5)*19:11;return c.visual==="people"?<g key={i} fill="currentColor"><circle cx={x} cy={y+4} r="3.1"/><path d={"M"+(x-4)+" "+(y+9)+"Q"+x+" "+(y+5)+" "+(x+4)+" "+(y+9)+"L"+(x+5)+" "+(y+14)+"H"+(x+2)+"V"+(y+18)+"H"+(x-2)+"V"+(y+14)+"H"+(x-5)+"Z"}/></g>:<rect key={i} x={x-3} y={y} width="6" height="17" rx="2" fill="currentColor"/>;})}</svg>;
 if(c.visual==="calendar"||c.visual==="month")return <svg viewBox="0 0 72 42" className="h-10 w-full max-w-[72px]" role="img" aria-label={c.vi}><rect x="14" y="5" width="44" height="33" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M14 15H58M24 3V10M48 3V10" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"/><text x="36" y="31" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="bold">{n}</text></svg>;
 const hr=c.visual==="hour"?n%12:0,min=c.visual==="hour"?Math.round((n%1)*60):n;const point=(angle:number,r:number)=>[36+Math.sin(angle)*r,21-Math.cos(angle)*r];
 const [hx,hy]=point(hr*Math.PI/6,10),[mx,my]=point(min*Math.PI/30,15);
 return <svg viewBox="0 0 72 42" className="h-10 w-full max-w-[72px]" role="img" aria-label={c.vi}><circle cx="36" cy="21" r="18" fill="none" stroke="currentColor" strokeWidth="1.6"/>{[0,3,6,9].map(k=>{const [x,y]=point(k*Math.PI/6,14.5);return <circle key={k} cx={x} cy={y} r="1.1" fill="currentColor"/>;})}{c.visual==="hour"?<><path d={"M36 21L"+hx+" "+hy+"M36 21L"+mx+" "+my} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><circle cx="36" cy="21" r="1.5" fill="currentColor"/></>:<text x="36" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">{n}</text>}</svg>;
}
function ExampleCard({card:c,lesson,showKana,slow,listen,print=false}:{card:SoundCard;lesson:FoundationLesson;showKana:boolean;slow:boolean;listen?:(text:string,slow:boolean)=>void;print?:boolean}){
 const pitch=lesson.id==="accent"?pitchWords.find(w=>w.jp===c.jp&&w.mora.join("")===c.kana):undefined;
 const isSentence=/[。！？]/u.test(c.jp),long=c.jp.length>9||c.kana.length>20||isSentence;
 const readings=isSentence?[c.jp]:c.kana.split("／");
 const simple=vocabularyMora(c.kana);
 return <article data-sound-card={c.jp} data-source-index={c.sourceIndex} className={"sound-card min-w-0 rounded-xl border border-border bg-surface p-2.5 shadow-sm "+(long?"sound-wide col-span-2 ":"")+(c.special?"ring-1 ring-amber-500/40 ":"")}>
 {(c.visual||c.special)&&<div className="flex items-center justify-between gap-1"><div className="text-accent"><CountVisual card={c}/></div>{c.special&&<span className="rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">Đặc biệt</span>}</div>}
 <div className="min-w-0 space-y-1"><strong lang="ja" className={"block font-jp break-words leading-snug "+(isSentence?"text-base":"text-lg sm:text-xl")}>{c.displayJp??c.jp}</strong>{showKana&&<><p lang="ja" className="font-jp text-xs sm:text-sm break-words">{c.kana}</p>{simple&&!isSentence&&<VocabularyMora reading={c.kana} compact/>}</>}<p className="text-xs font-medium leading-snug">{c.vi}</p>{c.note&&<p className="text-[11px] text-muted leading-snug">{c.note}</p>}{pitch&&showKana&&<div className="space-y-0.5"><PitchDiagram word={pitch}/><p className="text-[11px]">{pitchKind(pitch)} · {pitchVietnamese[pitchKind(pitch)]}</p></div>}</div>
 {!print&&<div className="mt-2 flex flex-wrap gap-1">{lesson.id==="accent"?<a href={pitchAudioSource} target="_blank" rel="noreferrer" className={btn}>Nghe tại OJAD ↗</a>:readings.map((r,i)=><button key={i} type="button" className={btn+" text-accent"} aria-label={"Nghe "+(c.displayJp??c.jp)+(readings.length>1?" cách "+(i+1):"")} onClick={()=>listen?.(r,slow)}>▶ {readings.length>1?"Cách "+(i+1):"Nghe"}</button>)}</div>}
 </article>;
}
export const soundVisualPrintCss="@media print{.sound-print .sound-group{margin:3mm 0;break-inside:auto}.sound-print .sound-group h3{font-size:11pt;margin:2mm 0;break-after:avoid}.sound-print .sound-card-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2mm}.sound-print .sound-card{display:block;break-inside:avoid;page-break-inside:avoid;box-shadow:none!important;border:1px solid #aaa;border-radius:2mm;padding:2mm;min-width:0}.sound-print .sound-card.sound-wide{grid-column:span 2}.sound-print .sound-card svg{max-width:100%;height:auto}.sound-print .sound-card p{font-size:9pt;line-height:1.3;margin:1mm 0}.sound-print .sound-card strong{font-size:12pt}.sound-print .sound-card span{font-size:9pt}.sound-print .sound-card [role=img]{max-height:23mm}.sound-print .sound-compare{break-inside:avoid;border:1px solid #bbb;border-radius:2mm;margin:1mm 0;padding:2mm}.sound-print .sound-pair{display:grid;grid-template-columns:1fr 1fr;gap:2mm}.sound-print .sound-pair>div{border:1px solid #ddd;padding:1mm}.sound-print .sound-intro{border:1px solid #aaa;padding:2mm;border-radius:2mm}}";
function GroupCards({group,index,lesson,print=false,showKana=true,slow=false,listen}:{group:SoundGroup;index:number;lesson:FoundationLesson;print?:boolean;showKana?:boolean;slow?:boolean;listen?:(text:string,slow:boolean)=>void}){
 return <section data-sound-group={index} className={"sound-group space-y-2 rounded-2xl border p-3 "+panels[index%4]}>
 <header><h3 className="font-bold text-base">{index+1}. {group.title}</h3><p className="text-sm leading-relaxed">{group.tip}</p></header>
 <div className="sound-card-grid grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">{group.cards.map((c,i)=><ExampleCard key={i} card={c} lesson={lesson} showKana={showKana} slow={slow} listen={listen} print={print}/>)}</div>
 {group.contrastIndexes.length>0&&<div className="space-y-2">{group.contrastIndexes.map(i=>{const contrast=lesson.soundContrasts?.[i];if(!contrast)return null;const [a,b,n]=contrast,audio=soundContrastAudio(lesson.id,i);const pairAudio=(side:"left"|"right")=>!print&&audio?<div className="mt-1 flex flex-wrap gap-1">{audio[side].map((r,j)=><button key={j} type="button" className={btn+" text-accent"} aria-label={"Nghe đối chiếu "+r} onClick={()=>listen?.(r,(side==="left"?audio.leftSlow:audio.rightSlow)??slow)}>▶ {audio[side].length>1?"Cách "+(j+1):"Nghe"}</button>)}</div>:null;return <div key={i} className="sound-compare rounded-xl border border-border bg-surface p-2"><p className="text-[11px] font-semibold text-muted">Đối chiếu</p><div className="sound-pair grid grid-cols-2 gap-2"><div lang="ja" className="rounded-lg bg-sky-500/10 p-2 font-jp text-sm font-semibold">{a}{pairAudio("left")}</div><div lang="ja" className="rounded-lg bg-amber-500/10 p-2 font-jp text-sm font-semibold">{b}{pairAudio("right")}</div></div><p className="mt-1 text-xs leading-relaxed">{n}</p></div>;})}</div>}
 {!print&&group.detailRules.length>0&&<details className="rounded-lg bg-surface/80 px-2 py-1.5"><summary className="cursor-pointer text-xs font-medium text-muted">Giải thích sâu & ngoại lệ</summary><div className="space-y-2 pt-2">{group.detailRules.map(i=><p key={i} className="text-xs leading-relaxed">{lesson.rules[i]}</p>)}</div></details>}
 </section>;
}
export function SoundLessonCards({lesson,listen,stop,audioStatus,onOpen}:{lesson:FoundationLesson;listen:(text:string,slow:boolean)=>void;stop:()=>void;audioStatus:string;onOpen?:(id:string)=>void}){
 const layout=soundVisualLayout(lesson);const [showKana,setShowKana]=useState(true),[slow,setSlow]=useState(false);
 if(!layout)return null;
 return <div className="space-y-3" data-sound-layout={lesson.id}><section className="sound-intro rounded-xl border border-accent bg-accent-soft p-3"><h2 className="font-bold">Giải thích · {lesson.term}</h2><p className="mt-1 text-sm leading-relaxed">{layout.intro}</p><p className="mt-2 text-xs text-muted">Mỗi ô có cách đọc, nghĩa và lưu ý ngay tại chỗ.</p></section>
 {(lesson.id==="mora"||lesson.id==="consonants")&&<details className="rounded-xl border border-accent p-2"><summary className="cursor-pointer font-semibold text-sm">発音ラボ · Mở bảng kana và khẩu hình chuyển động</summary><div className="mt-2"><KanaMouthWorkshop/></div></details>}
 <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border bg-surface p-2"><h2 className="mr-auto text-sm font-bold">Nghe và học theo nhóm</h2><label className="text-xs"><input type="checkbox" checked={showKana} onChange={e=>setShowKana(e.target.checked)}/> Kana & mora</label>{lesson.id!=="accent"&&<><label className="text-xs"><input type="checkbox" checked={slow} onChange={e=>setSlow(e.target.checked)}/> Nghe chậm</label><button type="button" className={btn} onClick={stop}>Dừng</button></>}</div>
 {layout.groups.map((g,i)=><GroupCards key={i} group={g} index={i} lesson={lesson} showKana={showKana} slow={slow} listen={listen}/>)}
 {audioStatus&&<p role="status" className="text-xs text-muted">{audioStatus}</p>}
 {lesson.id==="accent"?<div className="space-y-2 text-xs text-muted"><p>Biểu đồ mẫu Tokyo từ TUFS/Kanjium; không dùng giọng máy để phân biệt cao độ.</p><a className="block underline" href={pitchSource} target="_blank" rel="noreferrer">TUFS · nghe mẫu</a><button type="button" className={btn} onClick={()=>onOpen?.("pitch")}>Mở toàn bộ biểu đồ trọng âm →</button></div>:<p className="text-xs text-muted">Giọng tổng hợp tiếng Nhật trên thiết bị; không chấm phát âm. Mora là nhịp theo cách viết, không phải điểm cao độ.</p>}
 </div>;
}
export function SoundLessonPrint({lesson}:{lesson:FoundationLesson}){
 const layout=soundVisualLayout(lesson);if(!layout)return null;
 return <div className="sound-print" data-sound-layout={lesson.id}><div className="sound-intro"><h2>Giải thích</h2><p>{layout.intro}</p></div>{layout.groups.map((g,i)=><GroupCards key={i} group={g} index={i} lesson={lesson} print/>)}</div>;
}
