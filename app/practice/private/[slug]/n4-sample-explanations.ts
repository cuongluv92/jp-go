type SampleExplanation = {
  evidence: Array<{ japanese: string; why: string }>;
  reasoning: string;
  examTip?: string;
  caution?: string;
  options: [string, string, string, string];
  labels: [string, string, string, string];
};

export const n4SampleExplanations: Readonly<Partial<Record<number, SampleExplanation>>> = {
  0: {
    evidence: [{ japanese: "味が へん", why: "Người nói nhận xét món ăn có vị hơi lạ." }],
    reasoning: "Đề hỏi cách đọc chữ 「味」. Trong 「味がへん」, chữ này đứng riêng và chỉ vị, nên đọc 「あじ」. Âm み thường gặp trong từ ghép như 味覚（みかく, vị giác）.",
    examTip: "Xem chữ được hỏi đứng riêng hay nằm trong từ ghép. Cùng chữ 味 nhưng 「味が」 đọc あじが, còn 「味覚」 đọc みかく.",
    caution: "「味がへん」 nghĩa là vị hơi lạ hoặc có gì đó không ổn. Câu chưa cho biết món ăn bị hỏng hay có mùi lạ.",
    labels: ["Nhầm với giọng nói", "Đúng cách đọc", "Nhầm với âm thanh", "Nhầm mùi với vị"],
    options: ["こえ là cách đọc của **声**, giọng nói.", "あじ là cách đọc của **味** khi chỉ vị.", "おと là cách đọc của **音**, âm thanh.", "におい là cách đọc của **匂い**, mùi. Mùi và vị là hai cảm giác khác nhau."],
  },
  15: {
    evidence: [
      { japanese: "とても 行きたかったのに", why: "Rất muốn đi, vậy mà… のに báo hiệu kết quả trái mong muốn." },
      { japanese: "りょこうが ちゅうしに なって", why: "Chuyến đi đã bị hủy. Chỗ trống hỏi người nói cảm thấy thế nào về việc đó." },
    ],
    reasoning: "Người nói rất mong chuyến đi nhưng chuyến đi bị hủy, nên 「残念です」 diễn tả đúng sự tiếc nuối.",
    examTip: "Gặp 「のに」, tìm điều người nói mong muốn và kết quả trái với mong muốn đó. Hai vế này giúp phân biệt tiếc nuối với lo lắng.",
    caution: "「行きたかった」 là đã muốn đi. Nó diễn tả mong muốn trước đó, chưa nói người đó đã đi.",
    labels: ["Đúng cảm xúc", "Nhầm với bất tiện", "Nhầm kết quả với cảm xúc", "Nhầm lo lắng với tiếc nuối"],
    options: ["**残念** diễn tả sự tiếc nuối khi điều mong đợi không thành.", "**不便** nói về sự bất tiện, chẳng hạn đi lại khó khăn. Đề không nói việc hủy chuyến làm trở ngại sinh hoạt.", "**だめ** thường diễn tả việc không được phép, không đạt hoặc không còn khả thi. Kết quả hủy đã được nêu, chỗ trống cần cảm xúc trước kết quả đó.", "心配 là lo về một vấn đề hoặc kết quả chưa yên tâm. Ở đây kết quả đã rõ và **のに** nhấn vào sự hụt hẫng."],
  },
  25: {
    evidence: [{ japanese: "あそこで アルバイトを しています", why: "Đang làm thêm ở đó. Cần giữ địa điểm và hoạt động làm việc." }],
    reasoning: "「アルバイトをする」 là làm thêm. 「働く」 có nghĩa rộng hơn, bao gồm cả làm thêm. Dạng ～ています và địa điểm あそこで đều được giữ trong phương án 4.",
    examTip: "So động từ trước. Các lựa chọn có thể giữ nguyên người, nơi chốn và ～ています nhưng đã đổi hoạt động.",
    caution: "「アルバイト」 là công việc làm thêm. 「働く」 vẫn khớp trong câu này dù không nêu loại công việc. Hai từ có độ rộng nghĩa khác nhau.",
    labels: ["Thay việc làm bằng chờ đợi", "Thay việc làm bằng nghỉ ngơi", "Thay việc làm bằng vui chơi", "Giữ nghĩa làm việc"],
    options: ["**待っています** nghĩa là đang đợi ở đó. Câu gốc nói em trai đang làm thêm ở đó.", "**休んでいます** nghĩa là đang nghỉ. Dù giữ nguyên địa điểm, câu đã đổi sang một hoạt động khác.", "**遊んでいます** nghĩa là đang chơi. Trong câu gốc, **アルバイト** chỉ công việc làm thêm.", "**働いています** giữ đúng ý đang làm việc ở đó. Chi tiết làm thêm được diễn đạt bằng từ có nghĩa rộng hơn."],
  },
  30: {
    evidence: [{ japanese: "山も 川も あって", why: "Có cả núi lẫn sông. Đây là các chi tiết tạo nên phong cảnh của thị trấn." }],
    reasoning: "「景色」 chỉ cảnh vật trải ra trước mắt. 「景色がいい」 là cách nói quen dùng để khen phong cảnh đẹp. Khi mô tả tình trạng hay dáng vẻ của người, dùng 様子.",
    examTip: "Nếu phân vân giữa hai từ gần nghĩa, thử ghép từ đó với đối tượng trong câu. 「景色がいい」 tả cảnh vật, còn 「様子がおかしい」 có thể tả biểu hiện bất thường của một người.",
    caution: "Để nói bên trong tiệm có nhiều ánh sáng, dùng 「店の中が明るい」. 「明るい雰囲気」 thường tả không khí vui vẻ hoặc cởi mở.",
    labels: ["Nhầm độ sáng với phong cảnh", "Nhầm dáng vẻ với phong cảnh", "Đúng ngữ cảnh và cách kết hợp", "Nhầm tình trạng với phong cảnh"],
    options: ["Độ sáng bên trong tiệm nói bằng **店の中が明るい**. Nếu nói bầu không khí, có thể dùng 雰囲気.", "Quay lại dáng vẻ vui vẻ của gia đình thì nói **家族の楽しそうな様子を撮る**.", "Núi và sông tạo nên phong cảnh nhìn thấy được. **景色がいい** dùng tự nhiên ở đây.", "Trẻ có biểu hiện khác thường thì nói **子どもの様子が変だ**. Câu nói về tình trạng của trẻ."],
  },
  50: {
    evidence: [
      { japanese: "父が 買ってきた → ケーキ", why: "Cụm đứng trước bổ nghĩa cho danh từ, nghĩa là chiếc bánh bố mua mang về." },
      { japanese: "父が 買ってきた【★ ケーキが】残っていた", why: "ケーキが là chủ ngữ của 残っていた. Thứ tự ② → ③ → ① → ④." },
    ],
    reasoning: "Đọc cả câu đã ghép: 「れいぞうこに 父が 買ってきた ケーキが 残っていたので、食べました。」 Hai chữ が đánh dấu hai chủ ngữ khác nhau. 「父が」 đi với 買ってきた, còn 「ケーキが」 đi với 残っていた. Vì chiếc bánh bố mua vẫn còn trong tủ lạnh nên người nói đã ăn.",
    examTip: "Ghép cụm bổ nghĩa với danh từ trước, sau đó mới đếm vị trí từ trái sang phải. Đề hỏi mảnh ở ★, vì vậy một mảnh cần thiết vẫn có thể nằm sai ô.",
    caution: "「父が」 chỉ người mua bánh trong cụm bổ nghĩa. Chủ thể của 「食べました」 được lược bỏ và hiểu là người kể, vì vậy đừng dịch thành “bố đã ăn”.",
    labels: ["Đúng ô ★", "Ở ô 1", "Ở ô 2", "Ở ô 4"],
    options: ["**ケーキが** đứng thứ ba, đúng ô ★.", "**父が** ở ô 1, đứng đầu cụm bổ nghĩa và chỉ người đi mua bánh.", "**買ってきた** ở ô 2, đứng ngay trước ケーキ để bổ nghĩa cho chiếc bánh.", "**残っていた** ở ô 4, là vị ngữ chính đứng trước ので."],
  },
  60: {
    evidence: [
      { japanese: "書いたことに関係がある切手を選んで", why: "Quy tắc là chọn tem có liên quan tới điều đã viết." },
      { japanese: "海で泳いだことを書いたときは、魚の切手をはります", why: "Ví dụ cụ thể nối việc bơi ở biển với tem hình cá." },
    ],
    reasoning: "Câu hỏi hỏi vì sao chọn đúng tem cá. 「海で泳いだこと」 trong bài được khái quát thành 「海に関係があること」 ở phương án 1. Câu cuối nói mục đích làm người đọc thích thú, còn chi tiết biển giải thích vì sao chọn hình cá.",
    examTip: "Xác định câu hỏi đang hỏi lý do của chi tiết nào. Với câu này, tìm lý do chọn 「魚の切手」 trước khi xét mục đích chung của việc dán tem.",
    caution: "「切手も」 có nghĩa là người nhận cũng có thể thưởng thức cả con tem. Đây là mục đích chung của cách chọn tem, còn hình cá gắn riêng với nội dung về biển.",
    labels: ["Khớp chi tiết trong bài", "Thu hẹp sở thích thành tem cá", "Thêm sở thích của người đọc", "Nhầm đặc điểm với lý do"],
    options: ["Trong bài, **海で泳いだこと** là việc bơi ở biển. Phương án đổi cách nói thành **海に関係があること**, tức chuyện liên quan đến biển. Hai cụm chỉ cùng nội dung lá thư trong ví dụ, nên tác giả chọn tem cá.", "Bài viết **きれいな切手をたくさん集めています**: sưu tập nhiều tem đẹp. Phương án đổi thành **魚の切手を集める**: sưu tập tem cá. Chi tiết tem cá chỉ xuất hiện khi tác giả lấy ví dụ về lá thư kể chuyện bơi biển.", "Câu **切手も楽しんでもらいたい** nói tác giả muốn người nhận cũng thích thú khi xem tem. Từ đó không suy ra được **海が好き**, tức người nhận thích biển.", "Từ **きれいな** mô tả các tem trong bộ sưu tập nói chung. Khi chọn tem cho phong bì, tác giả dựa vào **書いたことに関係がある**: tem có liên quan đến nội dung thư. Bài không nêu vẻ đẹp của tem cá làm lý do chọn nó."],
  },
  70: {
    evidence: [
      { japanese: "来週の火曜は午後しか空いていませんね", why: "しか～ない giới hạn lịch trống: thứ Ba chỉ có buổi chiều." },
      { japanese: "その日は午後会議があってこられないんですよ", why: "Người nam có họp chiều thứ Ba nên loại luôn ngày đó." },
      { japanese: "前の日の月曜日なら空いていますよ。／その日だったら、3時にお願いします", why: "その日 chỉ thứ Hai vừa nêu. Lịch chốt là thứ Hai lúc 3 giờ chiều." },
    ],
    reasoning: "Theo dõi lịch được đề nghị và lịch được xác nhận. 「10時」 là giờ người nam hỏi ban đầu cho thứ Ba. Đến cuối đoạn, nhân viên đổi sang 「月曜日」, người nam chốt 「3時」 và nhân viên xác nhận 「承知しました」.",
    examTip: "Khi nghe nhiều ngày và giờ, ghi mỗi cặp cạnh nhau. Nếu lịch đổi, cập nhật cả cặp và nghe lời xác nhận cuối đoạn.",
    caution: "「午後しか空いていません」 nói về lịch trống tại nơi hẹn. Còn 「会議があってこられない」 nói về lịch của người nam. Hai câu cùng loại thứ Ba, mỗi câu loại một khung giờ.",
    labels: ["Đúng ngày, sai giờ", "Khớp lịch đã chốt", "Giờ này không còn trống", "Bỏ qua lịch họp"],
    options: ["Ngày **月曜日** khớp, nhưng **10時** chỉ là giờ người nam hỏi lúc còn bàn lịch thứ Ba. Lịch cuối cùng là 3 giờ.", "Người nam nói **その日だったら、3時にお願いします** ngay sau khi người nữ đề nghị **月曜日**. Vì vậy その日 chỉ thứ Hai.", "**午後しか空いていません** nghĩa là chỉ còn trống buổi chiều, nên thứ Ba lúc 10 giờ sáng không đặt được.", "Có chỗ trống vào chiều thứ Ba, nhưng **午後会議があってこられない** cho biết người nam có họp và không đến được."],
  },
};
