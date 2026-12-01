"use client";
import {useEffect,useMemo,useState} from "react";
import {VocabularyMora,moraTone} from "./vocabulary-mora";
import {moraKindsForAccent,moraLabels} from "@/lib/vocabulary-mora";
import {accentKey,accentLevels,accentKind,accentStepPath,accentNotice,accentSource,accentLicense,loadAccents,type AccentInput,type AccentMatch,type AccentMap} from "@/lib/vocabulary-accent";
export function useAccentBatch(words:readonly AccentInput[],enabled:boolean){
 const signature=JSON.stringify(words.map(w=>[w.word,w.reading,w.meaningVi??""]));
 const inputs=useMemo(()=>JSON.parse(signature).map(([word,reading,meaningVi]:[string,string,string])=>({word,reading,meaningVi})),[signature]) as AccentInput[];
 const [retry,setRetry]=useState(0);const [state,setState]=useState<{key:string;map:AccentMap;errors:number[]}>({key:"",map:{},errors:[]});const key=signature+":"+retry;
 useEffect(()=>{if(!enabled)return;const controller=new AbortController();void loadAccents(inputs,undefined,controller.signal).then(r=>{if(!controller.signal.aborted)setState({key,map:r.results,errors:r.errors});});return()=>controller.abort();},[enabled,inputs,key]);
 return {map:enabled&&state.key===key?state.map:{},loading:enabled&&state.key!==key,errors:enabled&&state.key===key?state.errors:[],retry:()=>setRetry(x=>x+1)};
}
export function AccentStair({match,drop,particle="",reading}:{match:AccentMatch;drop:number;particle?:""|"が"|"を"|"に"|"で";reading?:string}){
 const units=moraKindsForAccent(match.mora,reading);const pts=accentLevels(units.map(u=>u.kana),drop,particle);const w=8+pts.length*24;
 return <svg viewBox={"0 0 "+w+" 48"} width={Math.min(w,240)} style={{maxWidth:"100%",height:"auto",verticalAlign:"middle"}} role="img" aria-label={pts.map(p=>p.kana+":"+(p.high?"cao":"thấp")).join(" ")}><path d={accentStepPath(pts)} stroke="currentColor" strokeWidth="1.9" fill="none" strokeLinejoin="round"/>{pts.map((p,i)=><g key={i}><circle cx={16+i*24} cy={p.high?7:25} r="2.8" fill="currentColor"/><text x={16+i*24} y="43" fontSize="15" textAnchor="middle" fill="currentColor" className={p.particle?"text-muted":moraTone[units[i].kind]} fontFamily="Noto Sans JP, sans-serif">{p.kana}{!p.particle&&<title>{moraLabels[units[i].kind]}</title>}</text></g>)}</svg>;
}
export function AccentDisplay({match,compact=false,particle="",failed=false,reading}:{match:AccentMatch|null|undefined;compact?:boolean;particle?:""|"が"|"を"|"に"|"で";failed?:boolean;reading?:string}){
 if(!match&&failed)return <span className="text-xs text-muted">Không tải được trọng âm</span>;
 if(!match)return <span className="text-xs text-muted">Chưa có dữ liệu khớp</span>;
 return <div className={compact?"space-y-0.5":"space-y-2"}>{match.sourceWord&&<p className="text-[10px] text-muted">Cách viết đối chiếu: {match.sourceWord}</p>}{match.patterns.map((p,i)=><div className="flex flex-wrap items-center gap-x-2" key={i}><AccentStair match={match} drop={p.drop} particle={particle} reading={reading}/><span className="text-xs">[{p.drop}]{!compact?" "+accentKind(p.drop,match.mora.length):""}{p.tags.length?" · "+p.tags.join("・"):""}</span></div>)}</div>;
}
export function VocabularyPitch({word,defaultVisible=true,compact=false}:{word:AccentInput;defaultVisible?:boolean;compact?:boolean}){
 const [show,setShow]=useState(defaultVisible);const [particle,setParticle]=useState<""|"が"|"を"|"に"|"で">("");
 const {map,loading,errors,retry}=useAccentBatch([word],show);const match=map[accentKey(word)];
 return <div className="w-full space-y-2 rounded-lg border border-border p-2 text-left"><VocabularyMora reading={word.reading} compact={compact}/><label className="flex items-center gap-2 text-xs font-semibold"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)}/> Trọng âm Tokyo (アクセント)</label>{show&&<>{loading?<p className="text-xs text-muted" role="status">Đang tải trọng âm…</p>:errors.length?<p className="text-xs">Không tải được dữ liệu. <button type="button" className="underline" onClick={retry}>Thử lại</button></p>:<><AccentDisplay match={match} compact={compact} particle={particle} reading={word.reading}/>{match&&!compact&&<><label className="text-xs">Trợ từ minh họa <select className="rounded border border-border bg-surface p-1" value={particle} onChange={e=>setParticle(e.target.value as typeof particle)}>{["","が","を","に","で"].map(p=><option key={p} value={p}>{p||"Không"}</option>)}</select></label><p className="text-xs text-muted">Mẫu cao/thấp của dạng từ đang tra, không phải cao độ Hz. Trợ từ chỉ minh họa vị trí hạ giọng, không xác nhận kết hợp ngữ pháp hoặc trọng âm của cả câu. Nhiều mẫu có thể khác nghĩa/loại từ.</p></>}</>}<p className="text-[10px] text-muted"><a href={accentSource} target="_blank" rel="noreferrer">{accentNotice}</a> · <a href={accentLicense} target="_blank" rel="noreferrer">Giấy phép</a></p></>}</div>;
}
