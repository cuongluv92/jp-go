// Curated dictionary forms with explicit group labels, not inferred from spelling.
// References: https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/039.html
// https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/074.html
export type VerbGroup="godan"|"ichidan"|"suru"|"kuru"|"aru";
export type Verb={jp:string;kana:string;vi:string;group:VerbGroup};
export const verb=(jp:string,kana:string,vi:string,group:VerbGroup):Verb=>({jp,kana,vi,group});
export const formLabels={dictionary:"辞書形 · Từ điển",masu:"ます · Lịch sự",masen:"ません · Phủ định lịch sự",mashita:"ました · Quá khứ lịch sự",masendeshita:"ませんでした · Quá khứ phủ định lịch sự",nai:"ない · Phủ định",nakatta:"なかった · Quá khứ phủ định",te:"て · Nối câu",ta:"た · Quá khứ",potential:"可能形 · Khả năng",passive:"受身形 · Bị động",causative:"使役形 · Sai khiến",causativePassive:"使役受身 · Bị sai khiến",conditional:"ば · Điều kiện",tara:"たら · Điều kiện",volitional:"意向形 · Ý chí",imperative:"命令形 · Mệnh lệnh",prohibitive:"禁止 · Cấm"} as const;
export type VerbForm=keyof typeof formLabels;
export const formKeys=Object.keys(formLabels) as VerbForm[];
type Forms=Partial<Record<VerbForm,string>>;
const rows:Record<string,[string,string,string,string,string,string]>={
 "う":["わ","い","え","お","って","った"],"く":["か","き","け","こ","いて","いた"],"ぐ":["が","ぎ","げ","ご","いで","いだ"],"す":["さ","し","せ","そ","して","した"],"つ":["た","ち","て","と","って","った"],"ぬ":["な","に","ね","の","んで","んだ"],"ぶ":["ば","び","べ","ぼ","んで","んだ"],"む":["ま","み","め","も","んで","んだ"],"る":["ら","り","れ","ろ","って","った"]
};
function formsFor(word:string,v:Verb,kana:boolean):Forms{
 let polite:string,negative:string,te:string,ta:string,other:Forms={};
 if(v.group==="suru"){
  const stem=word.slice(0,-2);polite=stem+"し";negative=stem+"しない";te=stem+"して";ta=stem+"した";
  other={potential:stem+"できる",passive:stem+"される",causative:stem+"させる",causativePassive:stem+"させられる",conditional:stem+"すれば",volitional:stem+"しよう",imperative:stem+"しろ"};
 }else if(v.group==="kuru"){
  const stem=kana?"":word.slice(0,-1);
  polite=kana?"き":stem;negative=kana?"こない":stem+"ない";te=kana?"きて":stem+"て";ta=kana?"きた":stem+"た";
  other={potential:kana?"こられる":stem+"られる",passive:kana?"こられる":stem+"られる",causative:kana?"こさせる":stem+"させる",causativePassive:kana?"こさせられる":stem+"させられる",conditional:kana?"くれば":stem+"れば",volitional:kana?"こよう":stem+"よう",imperative:kana?"こい":stem+"い"};
 }else if(v.group==="ichidan"){
  const stem=word.slice(0,-1);polite=stem;negative=stem+"ない";te=stem+"て";ta=stem+"た";
  other={potential:stem+"られる",passive:stem+"られる",causative:stem+"させる",causativePassive:stem+"させられる",conditional:stem+"れば",volitional:stem+"よう",imperative:stem+"ろ"};
 }else{
  const stem=word.slice(0,-1),end=word.slice(-1),r=rows[end];if(!r)throw Error("Unsupported godan ending");
  const [a,i,e,o,t,p]=r;polite=stem+i;negative=v.group==="aru"?"ない":stem+a+"ない";te=stem+(v.kana==="いく"?"って":t);ta=stem+(v.kana==="いく"?"った":p);
  other=v.group==="aru"?{conditional:stem+e+"ば"}:{potential:stem+e+"る",passive:stem+a+"れる",causative:stem+a+"せる",causativePassive:stem+a+"せられる",conditional:stem+e+"ば",volitional:stem+o+"う",imperative:stem+e};
 }
 return {dictionary:word,masu:polite+"ます",masen:polite+"ません",mashita:polite+"ました",masendeshita:polite+"ませんでした",nai:negative,nakatta:negative.slice(0,-1)+"かった",te,ta,...other,tara:ta+"ら",...(v.group==="aru"?{}:{prohibitive:word+"な"})};
}
export function conjugate(v:Verb){const jp=formsFor(v.jp,v,false),kana=formsFor(v.kana,v,true);return formKeys.flatMap(id=>jp[id]&&kana[id]?[{id,label:formLabels[id],jp:jp[id]!,kana:kana[id]!}]:[]);}
export const verbs:Verb[]=[
 verb("買う","かう","mua","godan"),verb("会う","あう","gặp","godan"),verb("洗う","あらう","rửa","godan"),verb("使う","つかう","sử dụng","godan"),verb("言う","いう","nói","godan"),verb("書く","かく","viết","godan"),verb("聞く","きく","nghe/hỏi","godan"),verb("行く","いく","đi","godan"),verb("歩く","あるく","đi bộ","godan"),verb("働く","はたらく","làm việc","godan"),verb("泳ぐ","およぐ","bơi","godan"),verb("急ぐ","いそぐ","vội","godan"),verb("話す","はなす","nói chuyện","godan"),verb("探す","さがす","tìm","godan"),verb("返す","かえす","trả lại","godan"),verb("待つ","まつ","đợi","godan"),verb("持つ","もつ","cầm/mang","godan"),verb("立つ","たつ","đứng","godan"),verb("死ぬ","しぬ","chết","godan"),verb("遊ぶ","あそぶ","chơi","godan"),verb("選ぶ","えらぶ","chọn","godan"),verb("飛ぶ","とぶ","bay","godan"),verb("読む","よむ","đọc","godan"),verb("飲む","のむ","uống","godan"),verb("休む","やすむ","nghỉ","godan"),verb("住む","すむ","sống/cư trú","godan"),verb("帰る","かえる","về","godan"),verb("入る","はいる","vào","godan"),verb("走る","はしる","chạy","godan"),verb("切る","きる","cắt","godan"),verb("知る","しる","biết","godan"),verb("要る","いる","cần","godan"),verb("取る","とる","lấy","godan"),verb("作る","つくる","làm/tạo","godan"),verb("食べる","たべる","ăn","ichidan"),verb("見る","みる","xem/nhìn","ichidan"),verb("起きる","おきる","thức dậy","ichidan"),verb("寝る","ねる","ngủ","ichidan"),verb("教える","おしえる","dạy/chỉ","ichidan"),verb("覚える","おぼえる","ghi nhớ","ichidan"),verb("忘れる","わすれる","quên","ichidan"),verb("借りる","かりる","mượn","ichidan"),verb("着る","きる","mặc","ichidan"),verb("降りる","おりる","xuống","ichidan"),verb("開ける","あける","mở","ichidan"),verb("閉める","しめる","đóng","ichidan"),verb("する","する","làm","suru"),verb("勉強する","べんきょうする","học","suru"),verb("確認する","かくにんする","xác nhận","suru"),verb("連絡する","れんらくする","liên lạc","suru"),verb("来る","くる","đến","kuru"),verb("ある","ある","có (vật/sự việc)","aru")
];
export const verbGroupLabels:Record<VerbGroup,string>={godan:"Nhóm I · 五段",ichidan:"Nhóm II · 一段",suru:"Nhóm III · する",kuru:"Nhóm III · 来る",aru:"Nhóm I · ある (ngoại lệ)"};
export function normalizeJapaneseAnswer(value:string){return value.normalize("NFKC").replace(/[\s。]/g,"").replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));}
export function matchesVerbAnswer(input:string,answers:readonly string[]){const n=normalizeJapaneseAnswer(input);return !!n&&answers.some(a=>normalizeJapaneseAnswer(a)===n);}
export function verbFormNote(v:Verb,id:VerbForm){
 if(v.group==="aru"&&["nai","nakatta"].includes(id))return "ある có phủ định đặc biệt: ない／なかった.";
 if(v.group==="kuru")return "来る đổi cách đọc theo thể (く・き・こ).";
 if(v.kana==="いく"&&["te","ta","tara"].includes(id))return "行く là ngoại lệ: 行って／行った.";
 if(v.group==="suru"&&id==="potential")return "する → できる; danh từ＋する → danh từ＋できる.";
 if(v.group==="ichidan"&&["potential","passive"].includes(id))return "Nhóm II: bỏ る, thêm られる; phân biệt khả năng và bị động qua ngữ cảnh.";
 if(v.group==="godan"&&["nai","passive","causative","causativePassive"].includes(id))return "Nhóm I: chuyển âm cuối sang hàng a (う→わ), thêm đuôi tương ứng.";
 if(v.group==="godan"&&id==="potential")return "Nhóm I: chuyển âm cuối sang hàng e rồi thêm る.";
 if(v.group==="godan"&&["te","ta","tara"].includes(id))return "Nhóm I: chọn biến âm theo đuôi う・つ・る／む・ぶ・ぬ／く／ぐ／す.";
 return "Đối chiếu thể từ điển và nhóm của động từ. Dạng hiển thị là dạng chuẩn trong bảng này.";
}
export function acceptedVerbAnswers(v:Verb,id:VerbForm,jp:string,kana:string){const out=[jp,kana];if(id==="imperative"&&v.group==="ichidan")out.push(jp.slice(0,-1)+"よ",kana.slice(0,-1)+"よ");if(id==="imperative"&&v.group==="suru")out.push(jp.slice(0,-2)+"せよ",kana.slice(0,-2)+"せよ");if(id==="causativePassive"&&v.group==="godan"&&!v.kana.endsWith("す"))out.push(jp.replace(/せられる$/,"される"),kana.replace(/せられる$/,"される"));return out;}
export function makeVerbRound(pool:readonly Verb[],forms:readonly VerbForm[],random:()=>number=Math.random,limit=10,shuffleTargets=true){const candidates=pool.flatMap(v=>conjugate(v).filter(f=>forms.includes(f.id)&&f.id!=="dictionary").map(f=>({verb:v,form:f})));if(shuffleTargets)for(let i=candidates.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}return candidates.slice(0,limit);}
