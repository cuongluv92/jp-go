// Device-local learning record. No answer text from the user is persisted.
export type ReviewItem={id:string;title:string;prompt:string;answer:string;route:string;correct:boolean;answered:boolean};
export type ReviewEntry=Omit<ReviewItem,"correct"|"answered">&{attempts:number;wrong:number;pending:boolean;last:number};
export type ReviewState=Record<string,ReviewEntry>;
const validRoute=(s:string)=>s==="verb-workshop"||s==="pair-workshop"||/^[a-z0-9-]{1,60}$/.test(s);
export function parseReview(raw:string|null):ReviewState{try{if(!raw)return {};const data=JSON.parse(raw);if(!data||typeof data!=="object"||Array.isArray(data))return {};return Object.fromEntries(Object.entries(data).filter(([k,v])=>{if(!v||typeof v!=="object")return false;const e=v as ReviewEntry;return k===e.id&&typeof e.title==="string"&&typeof e.prompt==="string"&&typeof e.answer==="string"&&typeof e.route==="string"&&validRoute(e.route)&&Number.isInteger(e.attempts)&&e.attempts>0&&Number.isInteger(e.wrong)&&e.wrong>=0&&e.wrong<=e.attempts&&typeof e.pending==="boolean"&&Number.isFinite(e.last);}).slice(0,5000)) as ReviewState;}catch{return {};}}
export function applyReview(state:ReviewState,items:readonly ReviewItem[],now=Date.now()):ReviewState{
 const next={...state};for(const item of items){if(!item.answered||!validRoute(item.route))continue;const prev=next[item.id];const {correct,answered,...base}=item;next[item.id]={...base,attempts:(prev?.attempts??0)+1,wrong:(prev?.wrong??0)+(correct?0:1),pending:!correct,last:now};}
 return Object.fromEntries(Object.entries(next).sort((a,b)=>b[1].last-a[1].last).slice(0,5000));
}
export function pendingReview(state:ReviewState){return Object.values(state).filter(e=>e.pending).sort((a,b)=>b.wrong-a.wrong||a.last-b.last);}
export const reviewStorageKey=(userId:string)=>"jp-go-foundations-review-v1:"+userId;
