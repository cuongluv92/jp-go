// Standard Tokyo teaching examples attested in TUFS pronunciation module 1.8.1.
// https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php
export const pitchSource="https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php";
export const pitchAudioSource="https://www.gavo.t.u-tokyo.ac.jp/ojad/vie/pages/home";
export type PitchWord={id:string;jp:string;vi:string;mora:string[];drop:number;particle?:string};
export const pitchWords:PitchWord[]=[
{id:"nose",jp:"鼻",vi:"mũi",mora:["は","な"],drop:0,particle:"が"},
{id:"chopsticks",jp:"箸",vi:"đũa",mora:["は","し"],drop:1,particle:"が"},
{id:"flower",jp:"花",vi:"hoa",mora:["は","な"],drop:2,particle:"が"},
{id:"you",jp:"あなた",vi:"bạn",mora:["あ","な","た"],drop:2,particle:"が"},
{id:"lake",jp:"湖",vi:"hồ",mora:["み","ず","う","み"],drop:3,particle:"が"},
{id:"vacation",jp:"夏休み",vi:"kỳ nghỉ hè",mora:["な","つ","や","す","み"],drop:3,particle:"が"}
];
export type PitchKind="平板型"|"頭高型"|"中高型"|"尾高型";
export const pitchKinds:PitchKind[]=["平板型","頭高型","中高型","尾高型"];
export function pitchKind(w:PitchWord):PitchKind{return w.drop===0?"平板型":w.drop===1?"頭高型":w.drop===w.mora.length?"尾高型":"中高型";}
export function pitchPoints(w:PitchWord,particle=true){const labels=[...w.mora,...(particle&&w.particle?[w.particle]:[])];return labels.map((mora,i)=>({mora,high:w.drop===1?i===0:i>0&&(w.drop===0||i<w.drop),particle:i>=w.mora.length}));}
export const pitchVietnamese:Record<PitchKind,string>={"平板型":"Bình bản — không có điểm hạ","頭高型":"Đầu cao — hạ sau nhịp đầu","中高型":"Giữa cao — hạ trong từ","尾高型":"Cuối cao — hạ ở trợ từ sau"};
