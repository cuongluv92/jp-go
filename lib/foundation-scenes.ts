// Original practical dialogues; not medical/legal advice or reproduced textbook content.
export type SceneTurn={role:"A"|"B";jp:string;kana:string;vi:string;tip:string};
export type Scene={id:string;title:string;roleA:string;roleB:string;context:string;turns:SceneTurn[]};
const t=(role:"A"|"B",jp:string,kana:string,vi:string,tip:string):SceneTurn=>({role,jp,kana,vi,tip});
export const foundationScenes:Scene[]=[
{id:"clinic",title:"Bệnh viện · mô tả triệu chứng",roleA:"Nhân viên tiếp nhận",roleB:"Người đến khám",context:"Bạn đến phòng khám lần đầu và muốn hỏi thủ tục.",turns:[
t("A","本日はどうされましたか。","ほんじつはどうされましたか。","Hôm nay anh/chị gặp vấn đề gì?","Câu hỏi lịch sự về tình trạng"),
t("B","昨日から喉が痛くて、熱もあります。","きのうからのどがいたくて、ねつもあります。","Từ hôm qua tôi đau họng và cũng bị sốt.","Nêu triệu chứng và thời điểm"),
t("A","こちらの病院は初めてですか。","こちらのびょういんははじめてですか。","Đây là lần đầu anh/chị đến bệnh viện này phải không?","Xác nhận lần đầu"),
t("B","はい。先に何か記入するものはありますか。","はい。さきになにかきにゅうするものはありますか。","Vâng. Trước tiên có giấy tờ nào cần điền không?","Hỏi thủ tục"),
t("A","こちらの問診票にご記入ください。","こちらのもんしんひょうにごきにゅうください。","Vui lòng điền phiếu hỏi bệnh này.","問診票: phiếu hỏi bệnh"),
t("B","分かりました。書き終わったら、受付に出せばいいですか。","わかりました。かきおわったら、うけつけにだせばいいですか。","Tôi hiểu rồi. Điền xong thì nộp ở quầy tiếp nhận phải không?","Xác nhận bước tiếp theo"),
t("A","はい。終わりましたら、お持ちください。","はい。おわりましたら、おもちください。","Vâng. Khi xong, vui lòng mang đến đây.","～ましたら lịch sự"),
t("B","ありがとうございます。","ありがとうございます。","Xin cảm ơn.","Kết thúc")]},
{id:"city-hall",title:"Hành chính · xin giấy chứng nhận cư trú",roleA:"Nhân viên quầy",roleB:"Người xin giấy tờ",context:"Bạn muốn xin 住民票 và hỏi giấy tờ cần thiết; thủ tục thực tế tùy địa phương.",turns:[
t("A","いらっしゃいませ。今日はどのようなご用件ですか。","いらっしゃいませ。きょうはどのようなごようけんですか。","Xin chào. Hôm nay anh/chị cần làm việc gì?","ご用件: việc cần giải quyết"),
t("B","住民票の写しを一通取りたいのですが。","じゅうみんひょうのうつしをいっつうとりたいのですが。","Tôi muốn xin một bản sao giấy chứng nhận cư trú.","一通: một bản văn bản"),
t("A","ご本人の分ですか。","ごほんにんのぶんですか。","Là phần của chính anh/chị phải không?","Xác nhận đối tượng"),
t("B","はい。本人確認に必要なものを教えていただけますか。","はい。ほんにんかくにんにひつようなものをおしえていただけますか。","Vâng. Anh/chị có thể cho biết cần gì để xác minh danh tính không?","Nhờ giải thích"),
t("A","まずこちらの案内をご確認ください。","まずこちらのあんないをごかくにんください。","Trước tiên vui lòng xem hướng dẫn này.","Không giả định hồ sơ giống mọi nơi"),
t("B","手数料はいくらですか。","てすうりょうはいくらですか。","Lệ phí là bao nhiêu?","Hỏi phí"),
t("A","申請内容を確認してから、ご案内します。","しんせいないようをかくにんしてから、ごあんないします。","Sau khi kiểm tra nội dung đơn, tôi sẽ hướng dẫn.","～てから"),
t("B","承知しました。お願いします。","しょうちしました。おねがいします。","Tôi hiểu rồi. Nhờ anh/chị giúp.","承知しました trang trọng")]},
{id:"shop",title:"Mua sắm · đổi kích cỡ",roleA:"Nhân viên cửa hàng",roleB:"Khách",context:"Áo đã mua hơi chật. Bạn mang theo hóa đơn và hỏi khả năng đổi.",turns:[
t("B","すみません。昨日買ったシャツなのですが。","すみません。きのうかったシャツなのですが。","Xin lỗi, tôi muốn hỏi về chiếc áo mua hôm qua.","Nêu chủ đề"),
t("A","はい、どうされましたか。","はい、どうされましたか。","Vâng, có vấn đề gì ạ?","Hỏi lý do"),
t("B","少し小さかったので、別のサイズに交換できますか。","すこしちいさかったので、べつのサイズにこうかんできますか。","Vì hơi nhỏ nên tôi có thể đổi sang cỡ khác không?","～ので, khả năng"),
t("A","レシートはお持ちですか。","レシートはおもちですか。","Anh/chị có mang hóa đơn không?","Hỏi giấy tờ"),
t("B","はい、こちらです。","はい、こちらです。","Vâng, đây ạ.","Đưa vật lịch sự"),
t("A","商品の状態と在庫を確認します。少々お待ちください。","しょうひんのじょうたいとざいこをかくにんします。しょうしょうおまちください。","Tôi sẽ kiểm tra tình trạng hàng và tồn kho. Xin đợi một chút.","Không hứa đổi khi chưa kiểm tra"),
t("B","分かりました。よろしくお願いします。","わかりました。よろしくおねがいします。","Tôi hiểu rồi. Nhờ anh/chị giúp.","Xác nhận")]},
{id:"work-delay",title:"Công ty · báo chậm tiến độ",roleA:"Người phụ trách",roleB:"Nhân viên",context:"Bạn chưa hoàn tất một tài liệu vì còn dữ liệu chưa được xác nhận.",turns:[
t("A","資料は今日中に提出できそうですか。","しりょうはきょうじゅうにていしゅつできそうですか。","Có vẻ hôm nay nộp tài liệu được không?","できそう: dự kiến có thể"),
t("B","大部分は終わりましたが、一部のデータがまだ確認できていません。","だいぶぶんはおわりましたが、いちぶのデータがまだかくにんできていません。","Phần lớn đã xong, nhưng một phần dữ liệu vẫn chưa xác nhận được.","Báo kết quả và trở ngại"),
t("A","いつごろ確認できそうですか。","いつごろかくにんできそうですか。","Khoảng khi nào có thể xác nhận được?","Hỏi dự kiến"),
t("B","担当者に問い合わせています。返事が来次第、確認します。","たんとうしゃにといあわせています。へんじがきしだい、かくにんします。","Tôi đang hỏi người phụ trách. Có phản hồi tôi sẽ kiểm tra ngay.","次第: ngay khi"),
t("A","では、まず確認済みの部分だけ共有してください。","では、まずかくにんずみのぶぶんだけきょうゆうしてください。","Vậy trước hết hãy chia sẻ riêng phần đã xác nhận.","確認済み"),
t("B","承知しました。未確認の箇所が分かるようにして送ります。","しょうちしました。みかくにんのかしょがわかるようにしておくります。","Tôi hiểu rồi. Tôi sẽ đánh dấu rõ chỗ chưa xác nhận rồi gửi.","～ようにする"),
t("A","お願いします。","おねがいします。","Nhờ anh/chị.","Kết thúc")]},
{id:"phone-appointment",title:"Điện thoại · đổi lịch hẹn",roleA:"Nhân viên tiếp nhận",roleB:"Người đặt lịch",context:"Bạn có lịch hẹn ngày mai nhưng đột xuất có việc, muốn đổi sang ngày khác.",turns:[
t("A","お電話ありがとうございます。予約受付です。","おでんわありがとうございます。よやくうけつけです。","Cảm ơn đã gọi. Đây là bộ phận đặt lịch.","Lời mở đầu"),
t("B","明日の予約を変更したいのですが。","あしたのよやくをへんこうしたいのですが。","Tôi muốn đổi lịch hẹn ngày mai.","Mục đích"),
t("A","ご予約のお名前をお願いします。","ごよやくのおなまえをおねがいします。","Xin cho biết tên đã đặt lịch.","Xác nhận thông tin"),
t("B","山田です。午後二時に予約しています。","やまだです。ごごにじによやくしています。","Tôi là Yamada. Tôi có lịch lúc 2 giờ chiều.","Thời điểm"),
t("A","別の日をご希望ですか。","べつのひをごきぼうですか。","Anh/chị muốn ngày khác phải không?","Hỏi nguyện vọng"),
t("B","はい。来週の火曜日は空いていますか。","はい。らいしゅうのかようびはあいていますか。","Vâng. Thứ Ba tuần sau còn chỗ không?","空いている"),
t("A","空き状況を確認しますので、少々お待ちください。","あきじょうきょうをかくにんしますので、しょうしょうおまちください。","Tôi sẽ kiểm tra lịch trống, xin đợi một chút.","Không xác nhận lịch trước kiểm tra"),
t("B","はい、お願いします。","はい、おねがいします。","Vâng, nhờ anh/chị.","Kết thúc")]}
];
