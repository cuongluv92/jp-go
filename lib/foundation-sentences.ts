// Original constrained sentence-building tasks. Multiple natural orders are accepted where specified.
export type SentenceExercise={id:string;level:"N5"|"N4"|"N3"|"N2";vi:string;context:string;chunks:string[];orders:number[][];kana:string;why:string};
const s=(id:string,level:SentenceExercise["level"],vi:string,context:string,chunks:string[],kana:string,why:string,alternatives:number[][]=[]):SentenceExercise=>({id,level,vi,context,chunks,kana,why,orders:[chunks.map((_,i)=>i),...alternatives]});
export const sentenceExercises:SentenceExercise[]=[
s("daily","N5","Mỗi sáng tôi uống cà phê.","Thói quen.",["毎朝","コーヒーを","飲みます"],"まいあさコーヒーをのみます","を đánh dấu đối tượng của 飲む.",[[1,0,2]]),
s("station","N5","Ngày mai tôi đi ga bằng xe buýt.","Nói về kế hoạch.",["明日","バスで","駅へ","行きます"],"あしたバスでえきへいきます","で chỉ phương tiện, へ chỉ hướng.",[[0,2,1,3],[1,0,2,3],[1,2,0,3],[2,0,1,3],[2,1,0,3]]),
s("book","N5","Có một quyển sách trên bàn.","Giới thiệu sự vật.",["机の上に","本が","一冊","あります"],"つくえのうえにほんがいっさつあります","に chỉ nơi tồn tại; 一冊 bổ nghĩa số lượng.",[[1,0,2,3],[1,2,0,3],[0,2,1,3]]),
s("request","N5","Xin hãy viết tên ở đây.","Chỉ dẫn.",["ここに","名前を","書いてください"],"ここになまえをかいてください","～てください là yêu cầu lịch sự.",[[1,0,2]]),
s("past","N5","Hôm qua tôi không đi làm.","Nói việc đã qua.",["昨日は","会社に","行きませんでした"],"きのうはかいしゃにいきませんでした","ませんでした phủ định quá khứ.",[[1,0,2]]),
s("want","N5","Tôi muốn ăn món Nhật.","Nói mong muốn.",["日本料理を","食べたいです"],"にほんりょうりをたべたいです","ます bỏ ます + たい."),
s("before","N4","Trước khi đi ngủ, tôi đọc sách.","Thói quen buổi tối.",["寝る前に","本を","読みます"],"ねるまえにほんをよみます","V từ điển + 前に.",[[1,0,2]]),
s("after","N4","Sau khi ăn, tôi uống thuốc.","Trình tự hành động.",["ご飯を食べてから","薬を","飲みます"],"ごはんをたべてからくすりをのみます","～てから: sau khi làm.",[[1,0,2]]),
s("experience","N4","Tôi đã từng leo núi Phú Sĩ.","Kinh nghiệm.",["富士山に","登ったことが","あります"],"ふじさんにのぼったことがあります","Vた + ことがある."),
s("permission","N4","Tôi có thể mở cửa sổ không?","Xin phép.",["窓を","開けても","いいですか"],"まどをあけてもいいですか","～てもいいですか xin phép."),
s("conditional","N4","Nếu trời mưa, tôi sẽ ở nhà.","Giả định.",["雨が降ったら","家に","います"],"あめがふったらいえにいます","～たら diễn tả điều kiện.",[[1,0,2]]),
s("relative","N4","Đây là chiếc áo tôi mua hôm qua.","Giới thiệu đồ vật.",["これは","昨日買った","シャツです"],"これはきのうかったシャツです","Mệnh đề bổ nghĩa đặt ngay trước danh từ."),
s("purpose","N3","Tôi ghi chú để khỏi quên.","Mục đích phòng tránh.",["忘れないように","メモを","取っています"],"わすれないようにメモをとっています","～ないように: để tránh xảy ra việc.",[[1,0,2]]),
s("change","N3","Tôi đã có thể đọc báo bằng tiếng Nhật.","Khả năng thay đổi theo thời gian.",["日本語で","新聞が","読めるようになりました"],"にほんごでしんぶんがよめるようになりました","Thể khả năng + ようになる.",[[1,0,2]]),
s("decision","N3","Từ tháng sau, tôi quyết định đi bộ đến công ty.","Quyết định của bản thân.",["来月から","会社まで","歩くことにしました"],"らいげつからかいしゃまであるくことにしました","～ことにする: tự quyết định.",[[1,0,2]]),
s("while","N3","Trong lúc còn nóng, hãy ăn đi.","Khuyên trước khi trạng thái đổi.",["温かいうちに","食べてください"],"あたたかいうちにたべてください","～うちに: khi còn ở trạng thái đó."),
s("despite","N3","Dù đã kiểm tra nhiều lần, vẫn còn lỗi.","Đối lập kết quả.",["何度も確認したのに","間違いが","残っていました"],"なんどもかくにんしたのにまちがいがのこっていました","～のに biểu thị kết quả trái kỳ vọng."),
s("report","N3","Tôi nghe nói cuộc họp ngày mai bị hoãn.","Truyền đạt thông tin nghe được.",["明日の会議は","延期になった","そうです"],"あしたのかいぎはえんきになったそうです","Thể thường + そうだ (truyền đạt)."),
s("as-soon","N2","Ngay khi có kết quả, tôi sẽ liên lạc.","Báo bước tiếp theo.",["結果が分かり次第","ご連絡します"],"けっかがわかりしだいごれんらくします","ます-stem + 次第: ngay khi."),
s("not-only","N2","Không chỉ giá mà chất lượng cũng quan trọng.","So sánh tiêu chí.",["値段だけでなく","品質も","大切です"],"ねだんだけでなくひんしつもたいせつです","～だけでなく～も."),
s("depending","N2","Cách xử lý khác nhau tùy tình huống.","Giải thích quy trình.",["状況によって","対応の仕方が","異なります"],"じょうきょうによってたいおうのしかたがことなります","～によって: tùy theo.",[[1,0,2]]),
s("regardless","N2","Bất kể kinh nghiệm, ai cũng có thể ứng tuyển.","Điều kiện tuyển dụng giả định.",["経験の有無にかかわらず","誰でも","応募できます"],"けいけんのうむにかかわらずだれでもおうぼできます","～にかかわらず: bất kể.",[[1,0,2]]),
s("because","N2","Vì là việc quan trọng nên cần xác nhận kỹ.","Nêu lý do.",["重要なことだけに","十分な確認が","必要です"],"じゅうようなことだけにじゅうぶんなかくにんがひつようです","～だけに: chính vì đặc điểm đó."),
s("without","N2","Không thể tiến hành nếu không có sự hợp tác của mọi người.","Nêu điều kiện cần.",["皆さんの協力なしには","進めることが","できません"],"みなさんのきょうりょくなしにはすすめることができません","～なしには～ない: nếu không có thì không thể.")
];
export const sentenceText=(e:SentenceExercise,order=e.orders[0])=>order.map(i=>e.chunks[i]).join("")+"。";
export function shuffledChunks(e:SentenceExercise,random:()=>number=Math.random){const order=e.chunks.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}if(e.orders.some(o=>o.join(",")===order.join(",")))order.reverse();return order;}
export const correctOrder=(e:SentenceExercise,order:readonly number[])=>e.orders.some(o=>o.join(",")===order.join(","));
export const sentenceOptions=(e:SentenceExercise)=>e.orders.map(o=>sentenceText(e,o));
