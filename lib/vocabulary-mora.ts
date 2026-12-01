// Kana-based mora segmentation; does not infer lexical pronunciation, pitch or vowel devoicing.
// TUFS: https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/01-10-01.php
export type MoraKind="regular"|"combined"|"sokuon"|"nasal"|"long-mark"|"possible-long";
export type MoraUnit={kana:string;kind:MoraKind;breakBefore?:boolean};
export type MoraReading={reading:string;units:MoraUnit[];note?:string};
const small=/^[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ]$/u;
const toHira=(s:string)=>s.replace(/[ァ-ヶ]/gu,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const kana=/^[ぁ-ゔァ-ヴー]$/u;
const vowelRows=["あかがさざただなはばぱまやらわぁゃ","いきぎしじちぢにひびぴみりぃ","うくぐすずつづぬふぶぷむゆるゔぅゅ","えけげせぜてでねへべぺめれぇ","おこごそぞとどのほぼぽもよろをぉょ"];
function lastVowel(s:string){const c=toHira(s).at(-1)??"";return vowelRows.findIndex(row=>row.includes(c));}
function classify(units:{kana:string;breakBefore?:boolean}[]):MoraUnit[]{return units.map((u,i)=>{const k=toHira(u.kana),prev=units[i-1];let kind:MoraKind="regular";if(k==="っ")kind="sokuon";else if(k==="ん")kind="nasal";else if(k==="ー")kind="long-mark";else if(k.length>1)kind="combined";else if(prev&&!u.breakBefore&&/^[あいうえお]$/.test(k)){const v=lastVowel(prev.kana);const now=lastVowel(k);if(v>=0&&(v===now||(v===4&&now===2)||(v===3&&now===1)))kind="possible-long";}return {...u,kind};});}
/** Preserve original kana script and count each reading independently. Only explicit slash means alternative. */
export function vocabularyMora(reading:string):MoraReading[]|null{
 const raw=reading.normalize("NFKC").trim();if(!raw||raw.length>240)return null;
 // Explicit exceptions verified against the existing N5–N2 inventory; do not generalize parentheses.
 const known:Record<string,string>={"しかた(が)ない":"しかたない/しかたがない","あのひと(あのかた)":"あのひと/あのかた","だれ(どなた)":"だれ/どなた"};
 const placeholder=/^[~〜]からきました$/u.test(raw);
 const readings=(placeholder?"からきました":known[raw]??raw).split("/").map(s=>s.trim());if(readings.length>8||readings.some(s=>!s))return null;
 const output:MoraReading[]=[];
 for(const r of readings){
  const units:{kana:string;breakBefore?:boolean}[]=[];let boundary=false;
  for(const c of r){
   if(/[\s・]/u.test(c)){if(!units.length||boundary&&c==="・")return null;boundary=true;continue;}
   if(!kana.test(c))return null;
   if(small.test(c)){const prev=units.at(-1);if(!prev||boundary||prev.kana.length!==1||/[っんーッンー]/u.test(prev.kana))return null;prev.kana+=c;}
   else {if(c==="ー"&&(!units.length||boundary||/[っんッン]/u.test(units.at(-1)!.kana)))return null;units.push({kana:c,...(boundary?{breakBefore:true}:{})});boundary=false;}
  }
  if(!units.length||boundary||units.length>80)return null;
  output.push({reading:r,units:classify(units),...(placeholder?{note:"Chỉ tính phần cố định; ～ là chỗ điền tên nơi chốn."}: {})});
 }
 return output;
}
export function moraKindsForAccent(mora:readonly string[],reading?:string){const parsed=reading?vocabularyMora(reading):null;const exact=parsed?.find(r=>r.units.length===mora.length&&r.units.every((u,i)=>toHira(u.kana)===toHira(mora[i])));return exact?.units??classify(mora.map(kana=>({kana})));}
export const moraLabels:Record<MoraKind,string>={regular:"Nhịp thường",combined:"Âm ghép · một mora",sokuon:"Âm ngắt · một mora",nasal:"Âm mũi · một mora","long-mark":"Dấu kéo dài · một mora","possible-long":"Có thể là phần kéo dài; kiểm tra cách đọc thực tế"};
export const moraSource="https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/01-10-01.php";
