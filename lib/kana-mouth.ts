// Original schematic practice, not measured lip motion. Reference: TUFS pronunciation module.
export type Vowel="a"|"i"|"u"|"e"|"o";
export type MouthPlace="vowel"|"velar"|"alveolar"|"palatal"|"bilabial"|"glottal"|"tap"|"nasal"|"glide";
export type KanaMouth={kana:string;katakana:string;romaji:string;vowel:Vowel|null;place:MouthPlace;start:string;word:string;reading:string;vi:string};
export const vowelShapes:Record<Vowel,{width:number;height:number;tip:string;tongue:string}> = {
 a:{width:48,height:31,tip:"Hàm hạ, môi mở tự nhiên.",tongue:"Lưỡi ở vị trí thấp."},
 i:{width:63,height:8,tip:"Môi mở hẹp theo chiều ngang, không kéo căng.",tongue:"Phần trước lưỡi nâng về ngạc cứng."},
 u:{width:36,height:9,tip:"Môi mở nhẹ, ít chu ra; không ép môi tròn như u tiếng Việt.",tongue:"Phần sau lưỡi nâng, thả lỏng môi."},
 e:{width:55,height:17,tip:"Môi mở vừa, rộng hơn い theo chiều dọc.",tongue:"Phần trước lưỡi ở độ cao trung bình."},
 o:{width:31,height:24,tip:"Môi tròn, mở hơn う.",tongue:"Phần sau lưỡi ở độ cao trung bình."}
};
type RowSpec={name:string;cells:readonly (readonly [string,string,string,string,string]|null)[];place:MouthPlace;start:string};
const rows:RowSpec[]=[
 {name:"あ",place:"vowel",start:"Bắt đầu trực tiếp bằng nguyên âm, không thêm phụ âm.",cells:[["あ","a","朝","あさ","Buổi sáng"],["い","i","家","いえ","Nhà"],["う","u","海","うみ","Biển"],["え","e","駅","えき","Ga"],["お","o","音","おと","Âm thanh"]]},
 {name:"か",place:"velar",start:"Phần sau lưỡi chạm ngạc mềm, nhả luồng hơi rồi chuyển sang nguyên âm.",cells:[["か","ka","傘","かさ","Ô"],["き","ki","木","き","Cây"],["く","ku","靴","くつ","Giày"],["け","ke","毛","け","Lông, tóc"],["こ","ko","声","こえ","Giọng"]]},
 {name:"さ",place:"alveolar",start:"Tạo khe hẹp gần lợi cho hơi ma sát rồi nối nguyên âm.",cells:[["さ","sa","魚","さかな","Cá"],["し","shi","塩","しお","Muối"],["す","su","寿司","すし","Sushi"],["せ","se","背","せ","Lưng"],["そ","so","空","そら","Bầu trời"]]},
 {name:"た",place:"alveolar",start:"Đầu lưỡi chặn hơi gần lợi rồi nhả ra, nối nguyên âm.",cells:[["た","ta","卵","たまご","Trứng"],["ち","chi","地図","ちず","Bản đồ"],["つ","tsu","月","つき","Mặt trăng, tháng"],["て","te","手","て","Tay"],["と","to","鳥","とり","Chim"]]},
 {name:"な",place:"nasal",start:"Đầu lưỡi gần lợi, hơi qua mũi, sau đó mở sang nguyên âm.",cells:[["な","na","夏","なつ","Mùa hè"],["に","ni","肉","にく","Thịt"],["ぬ","nu","布","ぬの","Vải"],["ね","ne","猫","ねこ","Mèo"],["の","no","海苔","のり","Rong biển"]]},
 {name:"は",place:"glottal",start:"Thở nhẹ qua thanh môn, nối nguyên âm; không ép thành âm khàn.",cells:[["は","ha","花","はな","Hoa"],["ひ","hi","昼","ひる","Buổi trưa"],["ふ","fu","船","ふね","Thuyền"],["へ","he","部屋","へや","Phòng"],["ほ","ho","本","ほん","Sách"]]},
 {name:"ま",place:"bilabial",start:"Hai môi khép, hơi qua mũi, rồi mở sang nguyên âm.",cells:[["ま","ma","窓","まど","Cửa sổ"],["み","mi","水","みず","Nước"],["む","mu","虫","むし","Côn trùng"],["め","me","目","め","Mắt"],["も","mo","桃","もも","Đào"]]},
 {name:"や",place:"glide",start:"Nâng phần trước lưỡi gần ngạc cứng, lướt nhanh sang nguyên âm.",cells:[["や","ya","山","やま","Núi"],null,["ゆ","yu","雪","ゆき","Tuyết"],null,["よ","yo","夜","よる","Đêm"]]},
 {name:"ら",place:"tap",start:"Đầu lưỡi chạm nhanh gần lợi trên rồi rời ngay; không rung kéo dài.",cells:[["ら","ra","来年","らいねん","Năm sau"],["り","ri","林檎","りんご","Táo"],["る","ru","留守","るす","Vắng nhà"],["れ","re","冷蔵庫","れいぞうこ","Tủ lạnh"],["ろ","ro","廊下","ろうか","Hành lang"]]},
 {name:"わ",place:"glide",start:"Chuyển từ tư thế lưỡi phía sau sang あ; không chu môi mạnh.",cells:[["わ","wa","私","わたし","Tôi"],null,null,null,["を","o","本を読む","ほんをよむ","Đọc sách (を là trợ từ)"]]},
 {name:"ん",place:"nasal",start:"Giữ một nhịp mũi; vị trí môi/lưỡi phụ thuộc âm tiếp theo. Không có một khẩu hình cố định.",cells:[["ん","n","新聞","しんぶん","Báo"],null,null,null,null]}
];
const special:Record<string,{place:MouthPlace;start:string}>={"し":{place:"palatal",start:"Phần trước lưỡi tiến gần ngạc cứng, tạo ma sát [ɕ], rồi nối い."},"ち":{place:"palatal",start:"Chặn hơi gần vùng lợi–ngạc, nhả thành ma sát [tɕ] rồi nối い."},"つ":{place:"alveolar",start:"Đầu lưỡi chặn ở vùng lợi, nhả thành ma sát [ts] rồi nối う; khác す chỉ ma sát."},"ひ":{place:"palatal",start:"Phần giữa lưỡi tiến gần ngạc cứng, hơi tạo ma sát [ç] rồi nối い; khác し."},"ふ":{place:"bilabial",start:"Hai môi tạo khe hẹp, hơi ma sát giữa hai môi [ɸ]; không cắn môi dưới bằng răng."},"に":{place:"nasal",start:"Lưỡi chạm vùng lợi–ngạc, hơi qua mũi, rồi nối い."},"を":{place:"vowel",start:"Trong tiếng Nhật chuẩn hiện đại, trợ từ を thường phát âm như お. Không cố thêm w."}};
const vowelOrder:Vowel[]=["a","i","u","e","o"];
export const kanaMouthRows=rows.map(r=>({name:r.name,cells:r.cells.map((c,i):KanaMouth|null=>c?{kana:c[0],katakana:String.fromCharCode(c[0].charCodeAt(0)+0x60),romaji:c[1],vowel:c[0]==="ん"?null:vowelOrder[i],place:special[c[0]]?.place??r.place,start:special[c[0]]?.start??r.start,word:c[2],reading:c[3],vi:c[4]}:null)}));
export const kanaMouths=kanaMouthRows.flatMap(r=>r.cells.filter((c):c is KanaMouth=>c!==null));
export const kanaMouth=(kana:string)=>kanaMouths.find(x=>x.kana===kana||x.katakana===kana);
export const mouthComparisons=[{a:"あ",b:"い",note:"Hàm mở rộng và khe môi ngang."},{a:"う",b:"お",note:"う mở nhẹ, お tròn và mở hơn."},{a:"し",b:"ひ",note:"Mặt trước gần giống; vị trí lưỡi và ma sát khác."},{a:"つ",b:"す",note:"つ có pha chặn rồi ma sát; す chỉ ma sát."},{a:"ふ",b:"う",note:"ふ có ma sát ở môi trước khi vào nguyên âm う."},{a:"ら",b:"な",note:"ら chạm lưỡi rất nhanh; な giữ đường hơi qua mũi."}] as const;
export type MouthPhase="ready"|"consonant"|"vowel";
export function mouthShape(item:KanaMouth,phase:MouthPhase){if(phase==="ready")return {width:44,height:3};if(item.vowel===null)return {width:39,height:7};const v=vowelShapes[item.vowel];if(phase==="vowel"||item.place==="vowel")return v;if(item.kana==="ふ")return {width:36,height:3};if(item.place==="bilabial")return {width:43,height:1};return {width:v.width,height:Math.max(3,Math.min(v.height,7))};}
export const mouthSources=[{label:"TUFS · 5 nguyên âm",url:"https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-07-01.php"},{label:"TUFS · âm つ",url:"https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-01-01.php"},{label:"TUFS · âm し",url:"https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-04-01.php"},{label:"TUFS · は・ひ・ふ",url:"https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/03-06-01.php"},{label:"TUFS · toàn bộ mô-đun phát âm",url:"https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/"}];
