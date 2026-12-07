// Derived accent notation: Uros O., Kanjium, CC BY-SA 4.0.
// Original TSV rows are preserved in public/pitch-accent/v1. See NOTICE.txt.
import {accentAliases} from "./vocabulary-accent-aliases";
export const accentNotice="Kanjium · Uros O. · CC BY-SA 4.0";
export const accentLicense="/pitch-accent/v1/LICENSE.txt";
export const accentSource="/pitch-accent/v1/NOTICE.txt";
export type AccentInput={word:string;reading:string;dictionaryForm?:string;meaningVi?:string;jlpt?:string};
export type AccentPattern={drop:number;tags:string[]};
export type AccentMatch={reading:string;mora:string[];patterns:AccentPattern[];sourceWord?:string};
export type AccentLookup=AccentMatch|null;
export type AccentMap=Record<string,AccentLookup>;
export const normalizeAccentWord=(word:string)=>word.normalize("NFC").trim().replace(/[①-⑳]+$/u,"");
export const normalizeAccentReading=(reading:string)=>reading.normalize("NFKC").trim().replace(/[ァ-ヶ]/gu,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
export function accentMora(reading:string):string[]|null{
 const r=normalizeAccentReading(reading);if(!/^[ぁ-ゖー]+$/u.test(r)||r.length>40)return null;
 const out:string[]=[];for(const c of r){if(/[ぁぃぅぇぉゃゅょゎ]/u.test(c)){if(!out.length||/[っんー]$/u.test(out.at(-1)!))return null;out[out.length-1]+=c;}else out.push(c);}
 return out.length?out:null;
}
const aliasMap=new Map(accentAliases.map(([word,reading,meaning,target])=>[word+"\t"+reading+"\t"+meaning,target]));
// V37 review candidates: N1 only, exact taught spelling, reading and meaning.
const n1V37Aliases=new Map<string,string>([
  ["やっつける\tやっつける\tđánh bại, hạ gục; xử lý cho xong công việc (khẩu ngữ)","遣っ付ける"],
  ["にじむ\tにじむ\tthấm ra, loang, nhòe (mực, mồ hôi, nước mắt); tình cảm hay tâm trạng lộ ra thấp thoáng","滲む"],
  ["もむ\tもむ\txoa bóp, nhào; được tôi luyện (もまれる); lo lắng (気をもむ)","揉む"],
  ["もめる\tもめる\txảy ra tranh cãi, bất hòa; 気がもめる: lo lắng, bồn chồn","揉める"],
  ["おんぶ\tおんぶ\tCõng, địu, phụ thuộc","負んぶ"],
  ["さも\tさも\tNhư thể là","然も"],
  ["すかさず\tすかさず\tNgay lập tức","透かさず"],
  ["おのおの\tおのおの\tTừng, mỗi một","各々"],
  ["もろに\tもろに\tTrực tiếp, hoàn toàn","諸に"],
  ["やたら\tやたら\tQuá mức/ Bừa bãi","矢鱈"],
]);
// V38 review: N1 only; preserve source variants without assigning them to individual senses.
const n1V38Aliases=new Map<string,string>([
  ["もたれる\tもたれる\ttựa vào; khó tiêu, nặng bụng (胃がもたれる)","凭れる"],
  ["とろける\tとろける\ttan mềm, tan chảy (thức ăn); mê đắm, tan chảy vì cảm xúc","蕩ける"],
  ["なお\tなお\tHơn nữa, ngoài ra/ Vẫn","尚"],
]);
export function resolvedAccentWord(w:AccentInput){const word=normalizeAccentWord(w.word),reading=normalizeAccentReading(w.reading);// N1-only V32: exact reviewed DB gloss; never generalize kana aliases.
 if(w.jlpt==="N1"&&word==="いじる"&&reading==="いじる"&&w.meaningVi==="nghịch, táy máy, chỉnh sửa hoặc động vào đồ vật; trêu chọc người khác")return "弄る";
 if(w.jlpt==="N1"){const reviewed=n1V37Aliases.get(word+"\t"+reading+"\t"+(w.meaningVi??""));if(reviewed)return reviewed;}
 if(w.jlpt==="N1"){const reviewed=n1V38Aliases.get(word+"\t"+reading+"\t"+(w.meaningVi??""));if(reviewed)return reviewed;}
 return aliasMap.get(word+"\t"+reading+"\t"+(w.meaningVi??""))??word;}
export function accentKey(w:AccentInput){const word=normalizeAccentWord(w.word),reading=normalizeAccentReading(w.reading);return word+"\t"+reading+"\t"+resolvedAccentWord(w);}
export function accentShard(word:string,sourceLiteral=false){let n=2166136261;for(const c of sourceLiteral?word.normalize("NFC").trim():normalizeAccentWord(word))n=Math.imul(n^c.codePointAt(0)!,16777619);return (n>>>0)%64;}
export function accentLoadFailed(w:AccentInput,errors:readonly number[]){return !!accentMora(w.reading)&&errors.includes(accentShard(resolvedAccentWord(w)));}
export type AccentIndex=Map<string,AccentPattern[]>;
export function parseAccentShard(raw:string):AccentIndex{
 const index:AccentIndex=new Map();for(const line of raw.split(/\r?\n/)){if(!line)continue;const fields=line.split("\t");if(fields.length!==3)throw Error("Invalid accent TSV");const [word,r,p]=fields;const reading=normalizeAccentReading(r||word),mora=accentMora(reading);if(!mora)continue;const spec=p.replace(/^\)/,"");if(!/^(\([^ )\s]+\))?\d+(,(\([^ )\s]+\))?\d+)*$/u.test(spec))throw Error("Invalid accent position");const key=word.normalize("NFC").trim()+"\t"+reading;const found=index.get(key)??[];let tags:string[]=[];for(const m of spec.matchAll(/(?:\(([^)]+)\))?(\d+)/g)){if(m[1]!==undefined)tags=m[1].split(";");const drop=Number(m[2]);if(drop>mora.length)continue;if(!found.some(v=>v.drop===drop&&v.tags.join(";")===tags.join(";")))found.push({drop,tags:[...tags]});}if(found.length)index.set(key,found);}
 return index;
}
export function lookupAccent(index:AccentIndex,w:AccentInput):AccentLookup{const reading=normalizeAccentReading(w.reading),mora=accentMora(reading);if(!mora)return null;const sourceWord=resolvedAccentWord(w);const patterns=index.get(sourceWord+"\t"+reading);return patterns?.length?{reading,mora,patterns,...(sourceWord!==normalizeAccentWord(w.word)?{sourceWord}:{})}:null;}
export function accentKind(drop:number,n:number){return drop===0?"平板型":n===1?"有核（1拍）":drop===1?"頭高型":drop===n?"尾高型":"中高型";}
export function accentLevels(mora:string[],drop:number,particle="" as ""|"が"|"を"|"に"|"で"){const labels=[...mora,...(particle?[particle]:[])];return labels.map((kana,i)=>({kana,high:drop===1?i===0:i>0&&(drop===0||i<drop),particle:i>=mora.length}));}
export function accentStepPath(levels:{high:boolean}[],width=24){if(!levels.length)return "";const y=(i:number)=>levels[i].high?7:25;return "M 4 "+y(0)+levels.map((_,i)=>" H "+(4+(i+1)*width)+(i+1<levels.length?" V "+y(i+1):"")).join("");}
const cache=new Map<number,Promise<AccentIndex>>();
export function fetchAccentShard(shard:number,fetcher:typeof fetch=fetch):Promise<AccentIndex>{
 const old=cache.get(shard);if(old)return old;
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 const promise=fetcher("/pitch-accent/v1/"+String(shard).padStart(2,"0")+".tsv",{signal:controller.signal,cache:"force-cache"}).then(async r=>{if(!r.ok)throw Error("Accent source unavailable");const raw=await r.text();if(!raw.includes("\t")||raw.length>250000)throw Error("Invalid shard");return parseAccentShard(raw);}).catch(err=>{cache.delete(shard);throw err;}).finally(()=>clearTimeout(timer));cache.set(shard,promise);return promise;
}
export async function loadAccents(words:readonly AccentInput[],getShard=fetchAccentShard,signal?:AbortSignal){
 const unique=[...new Map(words.map(w=>[accentKey(w),w])).values()];const groups=new Map<number,AccentInput[]>();for(const w of unique){if(!accentMora(w.reading))continue;const n=accentShard(resolvedAccentWord(w));groups.set(n,[...(groups.get(n)??[]),w]);}
 const results:AccentMap=Object.fromEntries(unique.map(w=>[accentKey(w),null]));const errors:number[]=[];const queue=[...groups];let i=0;
 await Promise.all(Array.from({length:Math.min(4,queue.length)},async()=>{while(i<queue.length&&!signal?.aborted){const [id,items]=queue[i++];try{const index=await getShard(id);if(signal?.aborted)return;for(const w of items)results[accentKey(w)]=lookupAccent(index,w);}catch{errors.push(id);}}}));return {results,errors};
}
