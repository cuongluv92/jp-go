// Visual grouping of the existing 13 sound lessons; source examples and question IDs are retained.
import type {FoundationLesson} from "./foundations";
type Example=FoundationLesson["examples"][number];
export type SoundVisual="people"|"hour"|"minute"|"calendar"|"month"|"object";
export type SoundCard=Example&{visual?:SoundVisual;number?:number;special?:boolean;sourceIndex?:number;displayJp?:string};
export type SoundGroup={title:string;tip:string;cards:SoundCard[];detailRules:number[];contrastIndexes:number[]};
type Spec={title:string;tip:string;keys:string[];rules:number[];contrasts?:number[];extra?:SoundCard[]};
type Layout={intro:string;groups:Spec[]};
const card=(jp:string,kana:string,vi:string,note:string,visual?:SoundVisual,number?:number,special=false,displayJp?:string):SoundCard=>({jp,kana,vi,note,visual,number,special,displayJp});
const nums=["","一","二","三","四","五","六","七","八","九","十","十一","十二","十三","十四","十五","十六","十七","十八","十九","二十","二十一","二十二","二十三","二十四","二十五","二十六","二十七","二十八","二十九","三十","三十一"];
const sequence=(readings:string[],suffix:string,vi:string,visual:SoundVisual,exceptions:number[],notes:Record<number,string>={})=>readings.map((kana,i)=>{const n=i+1;return card(nums[n]+suffix,kana,visual==="calendar"?"Ngày "+n:visual==="month"?"Tháng "+n:n+" "+vi,notes[n]??(exceptions.includes(n)?"Cách đọc đặc biệt.":""),visual,n,exceptions.includes(n),n+suffix);});
const people=sequence(["ひとり","ふたり","さんにん","よにん","ごにん","ろくにん","しちにん／ななにん","はちにん","きゅうにん","じゅうにん"],"人","người","people",[1,2,4],{1:"ひとり, không いちにん.",2:"ふたり, không ににん.",4:"よにん, không よんにん.",7:"Hai cách đọc thông dụng."});
const hours=sequence(["いちじ","にじ","さんじ","よじ","ごじ","ろくじ","しちじ","はちじ","くじ","じゅうじ","じゅういちじ","じゅうにじ"],"時","giờ","hour",[4,7,9],{4:"よじ, không よんじ.",7:"しちじ.",9:"くじ, không きゅうじ."});
const minutes=sequence(["いっぷん","にふん","さんぷん","よんぷん","ごふん","ろっぷん","ななふん","はっぷん","きゅうふん","じゅっぷん／じっぷん"],"分","phút","minute",[1,3,4,6,8,10],{1:"Âm ngắt っ + ぷん.",3:"さん＋ぷん.",4:"よん＋ぷん.",6:"Âm ngắt っ + ぷん.",8:"Âm ngắt っ + ぷん.",10:"Hai cách đọc thông dụng."});
const months=sequence(["いちがつ","にがつ","さんがつ","しがつ","ごがつ","ろくがつ","しちがつ","はちがつ","くがつ","じゅうがつ","じゅういちがつ","じゅうにがつ"],"月","","month",[4,7,9],{4:"しがつ, không よんがつ.",7:"しちがつ.",9:"くがつ."});
const dates=sequence(["ついたち","ふつか","みっか","よっか","いつか","むいか","なのか","ようか","ここのか","とおか","じゅういちにち","じゅうににち","じゅうさんにち","じゅうよっか","じゅうごにち","じゅうろくにち","じゅうしちにち","じゅうはちにち","じゅうくにち","はつか","にじゅういちにち","にじゅうににち","にじゅうさんにち","にじゅうよっか","にじゅうごにち","にじゅうろくにち","にじゅうしちにち","にじゅうはちにち","にじゅうくにち","さんじゅうにち","さんじゅういちにち"],"日","","calendar",[1,2,3,4,5,6,7,8,9,10,14,20,24],{1:"Ngày mùng 1; thời lượng là いちにち.",14:"Ngoại lệ よっか.",20:"はつか, không にじゅうにち.",24:"Ngoại lệ よっか."});
const spec=(title:string,tip:string,keys:string[],rules:number[],contrasts:number[]=[],extra:SoundCard[]=[]):Spec=>({title,tip,keys,rules,contrasts,extra});
const layouts:Record<string,Layout>={
 mora:{intro:"Mora là đơn vị nhịp tương đối. Âm ghép nhỏ tính một nhịp; ん, っ và phần kéo dài đều có nhịp riêng. Gõ nhịp khi đọc nhưng không ngắt hơi giữa các âm.",groups:[
 spec("Năm nguyên âm · 母音","Quan sát khẩu hình, giữ nguyên chất âm; う ít chu môi hơn u tiếng Việt.",["雨","駅"],[1],[],[card("あ","あ","a","Hàm hạ, lưỡi thấp."),card("い","い","i","Môi hẹp theo chiều ngang."),card("う","う","u","Môi ít chu."),card("え","え","e","Mở vừa."),card("お","お","o","Môi tròn.")]),
 spec("Đếm nhịp cơ bản","Mỗi kana thường chiếm một nhịp; ん cũng tính một nhịp.",["日本","コンビニ"],[0,3]),
 spec("Âm ghép và trường âm","Kana nhỏ không đứng thành nhịp riêng. っ và trường âm thì có.",["今日","写真","切手","学校","東京","お母さん","おじいさん"],[2,4],[0,1]),
 spec("Đọc trong câu","Nối nhịp tự nhiên; cao độ không đồng nghĩa kéo dài.",["今日は学校へ行きます。"],[5])]},
 "long-yoon":{intro:"Trường âm thêm một mora. ゃ・ゅ・ょ nhỏ ghép với âm trước thành một mora. Độ dài và kích thước kana đều có thể làm đổi nghĩa.",groups:[
 spec("Ngắn ↔ dài","Giữ cùng chất âm, kéo dài thêm một nhịp.",["おばさん","おばあさん","ビル","ビール","地図","チーズ"],[0],[0]),
 spec("Cách viết trường âm","おう・おお・えい phụ thuộc từng từ; ー kéo dài âm trước.",["大きい","先生","コーヒー"],[1,2,3]),
 spec("Âm ghép · 拗音","Kana nhỏ kết hợp với âm trước. びょ một nhịp, び・よ hai nhịp.",["病院","美容院","住所","授業","病院に行きます。","美容院を予約しました。"],[4,5],[1])]},
 sokuon:{intro:"っ/ッ là một nhịp giữ phụ âm kế tiếp, không đọc thành つ. Trước k/t/p giữ vị trí chặn; trước s/sh kéo dài ma sát.",groups:[
 spec("Có っ ↔ không có っ","Chỉ thêm một nhịp ngắt đã có thể đổi nghĩa.",["来て","坂","作家","一緒"],[0,1],[0],[card("切手","きって","Tem thư","き｜っ｜て = 3 mora.")]),
 spec("Ghép Kanji · 促音化","Học cách đọc của từng từ, không thay mọi く/つ bằng っ.",["学校","結婚","日記","切符","学生","発表","国際"],[2,4],[1]),
 spec("Số đếm và hội thoại","Giữ cả âm ngắt và âm bán đục.",["六本","ちょっと待ってください。","切手を二枚ください。"],[3,5])]},
 nasal:{intro:"ん luôn là một mora mũi; môi và lưỡi đổi vị trí theo âm kế tiếp. Chính tả ん không đổi thành む hay な.",groups:[
 spec("Trước b / p / m","Hai môi khép, nghe gần m; giữ nguyên ぶ・ぽ・ま.",["新聞","散歩","先輩","三枚","三本","新聞を読みます。","駅まで散歩します。"],[1],[0]),
 spec("Trước t / d / n","Đầu lưỡi gần lợi, thường nghe gần n.",["本当","案内"],[0,2]),
 spec("Trước k / g","Phần sau lưỡi nâng, nghe gần ng.",["銀行","天気","元気"],[]),
 spec("Trước nguyên âm, y và cuối từ","Không ép một âm n/m/ng cố định; ほんや vẫn có ba mora.",["本屋","店員"],[3,4,5],[1])]},
 rendaku:{intro:"連濁 làm đục phụ âm đầu thành tố sau trong một số từ ghép. h→p là bán đục; không áp máy móc cho mọi từ.",groups:[
 spec("Âm đục trong từ ghép","k→g, s→z, t→d, h→b. Nhìn cách ghép và đọc từ hoàn chỉnh.",["手紙","花火","山小屋","焼き魚","鼻血","三日月","手紙を書きました。"],[0,1]),
 spec("Không phải từ nào cũng đổi","Những từ sau giữ phụ âm đầu thành tố thứ hai.",["山道","山火事","手首"],[2,3],[0]),
 spec("Đếm vật dài · 本","Đọc ほん / ぼん / ぽん tùy số.",["ペンを三本ください。"],[4],[1],sequence(["いっぽん","にほん","さんぼん","よんほん","ごほん","ろっぽん","ななほん","はっぽん","きゅうほん","じゅっぽん／じっぽん"],"本","vật dài","object",[1,3,6,8,10])),
 spec("Cách đọc quy ước","にほん và にっぽん đều có căn cứ; không phải biến âm tùy ý.",["日本"],[5])]},
 devoicing:{intro:"i/u có thể mất hoặc giảm rung dây thanh, thường giữa phụ âm vô thanh hoặc ở cuối phát ngôn. Đừng xóa kana hoặc tạo thêm âm ngắt.",groups:[
 spec("Ở giữa từ","Nghe i/u rất nhẹ trong môi trường phù hợp; cách nói thực tế có thể khác.",["好き","聞く","靴","明日","一つ","下","人","机","少し"],[0,1]),
 spec("Cuối câu lịch sự","u của です・ます có thể rất nhẹ nhưng âm s vẫn còn.",["です","食べます","好きです。"],[2,3],[1]),
 spec("Đọc cả câu · không nuốt nhịp","Vô thanh hóa không phải っ; nghe người thật và dựa ngữ cảnh.",["明日、駅で会います。","靴を買いました。"],[4,5],[0])]},
 accent:{intro:"Trọng âm Tokyo là cao–thấp, không phải nhấn lực. Số 0 không có điểm hạ; số n hạ sau mora thứ n. Nghe cả trợ từ が để phân biệt bình bản và cuối cao.",groups:[
 spec("Mưa ↔ kẹo · あめ","Cùng kana nhưng điểm hạ khác.",["雨","飴"],[0,1,2],[0]),
 spec("Đũa ↔ cầu ↔ mép · はし","Thêm が mới thấy rõ 橋 và 端.",["箸","橋","端"],[4],[1]),
 spec("Bốn kiểu cao độ","Bình bản, đầu cao, giữa cao, cuối cao: nhìn đường cao độ theo mora.",["鼻","花","あなた","湖"],[3]),
 spec("Đồng âm không luôn khác cao độ","紙 và 髪 cùng mẫu; cần ngữ cảnh. Nghe bản mẫu người Nhật tại OJAD.",["紙","髪","神"],[5,6],[2])]},
 consonants:{intro:"Luyện vị trí lưỡi, môi và luồng hơi trước khi đọc nhanh. Chỉ nhìn môi không đủ phân biệt phụ âm trong miệng.",groups:[
 spec("つ ↔ す","つ có pha chặn rồi xả ma sát, す chỉ ma sát.",["月","好き","寿司","靴","釣り"],[0],[0]),
 spec("し ↔ ひ","し gần ngạc cứng phía trước; ひ dùng phần giữa lưỡi.",["知る","汁","昼","昼に寿司を食べます。"],[1,2],[1]),
 spec("ふ · luồng hơi giữa hai môi","Không cắn môi dưới bằng răng như f tiếng Anh.",["冬","服","船"],[3]),
 spec("Hàng ら và âm đục","Chạm lưỡi nhanh ở hàng ら; âm đục khác rung dây thanh.",["料理","旅行","レストラン"],[4,5])]},
 "kana-variants":{intro:"じ/ぢ và ず/づ thường đồng âm trong chuẩn Tokyo. Chính tả phụ thuộc từ và cấu tạo từ, không thể chỉ nghe rồi suy ra chữ.",groups:[
 spec("Dạng thường dùng · じ／ず","Các từ thông dụng thường viết じ hoặc ず.",["地面","水","地図","時間"],[0,1],[0,1]),
 spec("Ghép từ · ぢ／づ","ち hoặc つ ở đầu thành tố sau bị đục trong từ ghép.",["鼻血","三日月","手作り","小包","片付ける","手作りの弁当です。"],[2]),
 spec("Lặp âm và biến thể hợp lệ","Học từ cụ thể; không tự sửa dạng được phép.",["続く","縮む","稲妻","服が縮みました。"],[3,4,5])]},
 loanwords:{intro:"Katakana thích nghi âm nước ngoài theo hệ mora Nhật. Giữ nguyên âm bổ sung, ー, ッ và kana nhỏ. Nghĩa Nhật đôi khi khác nghĩa gốc.",groups:[
 spec("Thích nghi âm · 外来語","Không đọc theo cụm phụ âm tiếng Anh.",["デスク","テスト","ストップ","チケット"],[0,1]),
 spec("Trường âm và âm ngắt","Thêm ー hay ッ có thể đổi nghĩa.",["カード","ベッド","ベルト","カードで払います。"],[2],[0],[card("ビル","ビル","Tòa nhà","Không có trường âm."),card("ビール","ビール","Bia","Có ー.")]),
 spec("Tổ hợp âm ngoại lai","ファ・ティ・ディ・フォ là âm ghép một mora.",["ファイル","パーティー","フォーク","ディスク","ミーティング"],[3],[1]),
 spec("Biến thể và nghĩa sử dụng","Ghi nhớ cả dạng chữ và nghĩa trong ngữ cảnh Nhật.",["コンピューター","マンションに住んでいます。"],[4,5])]},
 "sound-calendar":{intro:"Tháng dùng ～月（がつ）; ngày dùng ～日. Ngày 1–10 và 14/20/24 có cách đọc đặc biệt. Phân biệt ngày trên lịch với thời lượng.",groups:[
 spec("12 tháng · 月","4・7・9 có cách đọc cần ghi nhớ.",[],[0],[],months),
 spec("Ngày 1–10 · 日","Học từng ô; đây là nhóm cách đọc riêng.",[],[1],[],dates.slice(0,10)),
 spec("Ngày 11–31 · 日","Chú ý 14・20・24; 17/27 dùng しち, 19/29 dùng く.",[],[2],[],dates.slice(10)),
 spec("Hỏi ngày và thời lượng","何月何日 hỏi ngày tháng. ついたち là mùng 1; いちにち là một ngày.",["一日|いちにち","一か月","七月九日","四月一日に入社します。","二日間休みます。"],[3,4,5],[0,1],[card("何月何日","なんがつなんにち","Ngày mấy tháng mấy?","Hỏi ngày tháng."),card("何曜日","なんようび","Thứ mấy?","Hỏi thứ trong tuần.")])]},
 "sound-people-time":{intro:"Người dùng 人, giờ dùng 時, phút dùng 分. Một số số đếm đổi cách đọc, âm ngắt hoặc bán đục. Học theo từng bảng, sau đó ghép giờ và luyện câu.",groups:[
 spec("Đếm người · 人","1・2・4 có cách đọc đặc biệt. Hỏi 何人（なんにん）.",["何人","二人で来ました。"],[0],[],people),
 spec("Giờ đồng hồ · 時","4・7・9 đọc よじ・しちじ・くじ. Hỏi 何時（なんじ）.",[],[1],[],[...hours,card("何時","なんじ","Mấy giờ?","Hỏi giờ.")]),
 spec("Phút · 分","Nhớ nhóm ぷん và っぷん; hỏi 何分（なんぷん）.",[],[2],[],[...minutes,card("十五分","じゅうごふん","15 phút","", "minute",15,false,"15分"),card("何分","なんぷん","Bao nhiêu phút?","Hỏi phút."),card("三十分","さんじゅっぷん／さんじっぷん","30 phút","", "minute",30),card("四十五分","よんじゅうごふん","45 phút","","minute",45)]),
 spec("Ghép giờ và thời lượng","午前 = sáng, 午後 = chiều/tối. 時 chỉ mốc giờ, 時間 chỉ thời lượng.",["四時間働きます。"],[3,4,5],[0,1],[card("九時十分","くじじゅっぷん","9 giờ 10 phút","十分 còn đọc じっぷん.", "hour",9+10/60,false,"9時10分"),card("午前七時半","ごぜんしちじはん","7 giờ rưỡi sáng","", "hour",7.5),card("七時半","しちじはん","7 giờ rưỡi","", "hour",7.5),card("午後七時半","ごごしちじはん","7 giờ rưỡi tối","","hour",7.5),card("四時間","よじかん","4 tiếng","Không phải mốc giờ."),card("十分","じゅうぶん","Đầy đủ","Khác cách đọc じゅっぷん."),card("九時から五時まで働きます。","くじからごじまではたらきます。","Tôi làm việc từ 9 giờ đến 5 giờ.","から／まで chỉ mốc."),card("休憩は十分間です。","きゅうけいはじゅっぷんかんです。","Nghỉ giải lao 10 phút.","間 chỉ thời lượng.")])]},
 "sound-same-reading":{intro:"Đồng âm khác chữ phải dựa vào nghĩa và ngữ cảnh. Một chữ cũng có thể có nhiều cách đọc. Không tự suy biến âm từ Kanji.",groups:[
 spec("Cùng âm · khác nghĩa","Nghe cả câu để biết từ nào; cao độ không luôn phân biệt.",["橋／箸／端","紙を切ります。","髪を切りました。","神に祈ります。","橋を渡ります。","箸で食べます。"],[0,1],[0]),
 spec("Cùng chữ · khác cách đọc","生物 đọc theo nghĩa; tên riêng và từ ghép có quy ước.",["生物","日本","日本語を勉強しています。","日本銀行"],[2,5]),
 spec("Biến âm khi ghép và khi nói","Phân biệt biến âm từ vựng với đồng hóa trong lời nói.",["学校／学生","新聞／散歩","手紙を出しました。"],[3,4],[1])]}
};
export const soundVisualIds=Object.keys(layouts);
export function soundVisualLayout(lesson:FoundationLesson):{intro:string;groups:SoundGroup[]}|null{
 const layout=layouts[lesson.id];if(lesson.group!=="sound"||!layout)return null;
 const used=new Set<number>();
 const groups=layout.groups.map(g=>{
  const cards:SoundCard[]=(g.extra??[]).map(x=>{const i=lesson.examples.findIndex((e,j)=>!used.has(j)&&e.jp===x.jp&&(e.kana===x.kana||x.kana.split("／").includes(e.kana)));if(i<0)return {...x};used.add(i);const e=lesson.examples[i];return {...x,sourceIndex:i,note:x.note||e.note};});
  for(const key of g.keys)for(let i=0;i<lesson.examples.length;i++){if(used.has(i))continue;const e=lesson.examples[i];if(key===e.jp||key===e.jp+"|"+e.kana){cards.push({...e,sourceIndex:i});used.add(i);}}
  return {title:g.title,tip:g.tip,cards,detailRules:g.rules,contrastIndexes:g.contrasts??[]};
 });
 // Retain any future new example in the final relevant group rather than silently drop it.
 for(let i=0;i<lesson.examples.length;i++)if(!used.has(i))groups[groups.length-1].cards.push({...lesson.examples[i],sourceIndex:i});
 return {intro:layout.intro,groups};
}

// Explicit kana readings for comparison tiles; no annotation text goes to speech.
export type ContrastAudio={left:string[];right:string[];leftSlow?:boolean;rightSlow?:boolean};
const comparisonAudio:Record<string,ContrastAudio[]>={
  "mora": [
    {
      "left": [
        "きや"
      ],
      "right": [
        "きゃ"
      ]
    },
    {
      "left": [
        "ビル"
      ],
      "right": [
        "ビール"
      ]
    }
  ],
  "long-yoon": [
    {
      "left": [
        "おじさん"
      ],
      "right": [
        "おじいさん"
      ]
    },
    {
      "left": [
        "びょういん"
      ],
      "right": [
        "びよういん"
      ]
    }
  ],
  "sokuon": [
    {
      "left": [
        "きて"
      ],
      "right": [
        "きって"
      ]
    },
    {
      "left": [
        "がっこう"
      ],
      "right": [
        "がくせい"
      ]
    }
  ],
  "nasal": [
    {
      "left": [
        "しんぶん"
      ],
      "right": [
        "さんぽ"
      ]
    },
    {
      "left": [
        "ほんや"
      ],
      "right": [
        "ほにゃ"
      ]
    }
  ],
  "rendaku": [
    {
      "left": [
        "てがみ"
      ],
      "right": [
        "てくび"
      ]
    },
    {
      "left": [
        "にほん"
      ],
      "right": [
        "さんぼん",
        "いっぽん"
      ]
    }
  ],
  "devoicing": [
    {
      "left": [
        "すき"
      ],
      "right": [
        "すっき"
      ]
    },
    {
      "left": [
        "です"
      ],
      "right": [
        "です"
      ],
      "leftSlow": true,
      "rightSlow": false
    }
  ],
  "consonants": [
    {
      "left": [
        "つき"
      ],
      "right": [
        "すき"
      ]
    },
    {
      "left": [
        "しる"
      ],
      "right": [
        "ひる"
      ]
    }
  ],
  "kana-variants": [
    {
      "left": [
        "ちず"
      ],
      "right": [
        "みかづき"
      ]
    },
    {
      "left": [
        "じかん"
      ],
      "right": [
        "はなぢ"
      ]
    }
  ],
  "loanwords": [
    {
      "left": [
        "ビル"
      ],
      "right": [
        "ビール"
      ]
    },
    {
      "left": [
        "ティ"
      ],
      "right": [
        "テイ"
      ]
    }
  ],
  "sound-calendar": [
    {
      "left": [
        "ついたち"
      ],
      "right": [
        "いちにち"
      ]
    },
    {
      "left": [
        "いちがつ"
      ],
      "right": [
        "いっかげつ"
      ]
    }
  ],
  "sound-people-time": [
    {
      "left": [
        "よじ"
      ],
      "right": [
        "よじかん"
      ]
    },
    {
      "left": [
        "じゅっぷん",
        "じっぷん"
      ],
      "right": [
        "じゅうぶん"
      ]
    }
  ],
  "sound-same-reading": [
    {
      "left": [
        "かみ"
      ],
      "right": [
        "せいぶつ",
        "なまもの"
      ]
    },
    {
      "left": [
        "しんぶん"
      ],
      "right": [
        "がっこう"
      ]
    }
  ]
};
export function soundContrastAudio(id:string,index:number){return comparisonAudio[id]?.[index];}
