type SampleExplanation = {
  evidence: Array<{ japanese: string; why: string }>;
  reasoning: string;
  options: [string, string, string, string];
  labels: [string, string, string, string];
};

export const n4SampleExplanations: Readonly<Partial<Record<number, SampleExplanation>>> = {
  0: {
    evidence: [{ japanese: "味が へん", why: "Có vị hơi lạ. Chữ cần đọc là 味 trong cụm 味が." }],
    reasoning: "Ở đây 味 đứng riêng như một danh từ chỉ vị, đọc là 「あじ」. Câu nhận xét vị của thứ đang nếm. Cách đọc み thường gặp trong từ ghép như 味覚（みかく, vị giác）.",
    labels: ["Nhầm với giọng nói", "Đúng cách đọc", "Nhầm với âm thanh", "Nhầm mùi với vị"],
    options: ["こえ là cách đọc của **声**, giọng nói.", "あじ là cách đọc của **味** khi chỉ vị.", "おと là cách đọc của **音**, âm thanh.", "におい là cách đọc của **匂い**, mùi. Mùi và vị là hai cảm giác khác nhau."],
  },
  15: {
    evidence: [
      { japanese: "とても 行きたかったのに", why: "Rất muốn đi, vậy mà… のに báo hiệu kết quả trái mong muốn." },
      { japanese: "りょこうが ちゅうしに なって", why: "Chuyến đi đã bị hủy. Chỗ trống diễn tả cảm xúc trước kết quả đã xảy ra." },
    ],
    reasoning: "Người nói rất mong chuyến đi nhưng chuyến đi bị hủy, nên 「残念です」 diễn tả đúng sự tiếc nuối.",
    labels: ["Đúng cảm xúc", "Nhầm với bất tiện", "Nhầm kết quả với cảm xúc", "Nhầm lo lắng với tiếc nuối"],
    options: ["**残念** diễn tả sự tiếc nuối khi điều mong đợi không thành.", "**不便** nói về sự bất tiện, chẳng hạn đi lại khó khăn. Đề không nói việc hủy chuyến làm trở ngại sinh hoạt.", "**だめ** thường diễn tả việc không được phép, không đạt hoặc không còn khả thi. Kết quả hủy đã được nêu, chỗ trống cần cảm xúc trước kết quả đó.", "心配 là lo về một vấn đề hoặc kết quả chưa yên tâm. Ở đây kết quả đã rõ và **のに** nhấn vào sự hụt hẫng."],
  },
  25: {
    evidence: [{ japanese: "あそこで アルバイトを しています", why: "Đang làm thêm ở đó. Cần giữ địa điểm và hoạt động làm việc." }],
    reasoning: "「アルバイトをする」 là làm thêm. 「働く」 có nghĩa rộng hơn, bao gồm cả làm thêm. Dạng ～ています và địa điểm あそこで đều được giữ trong phương án 4.",
    labels: ["Đổi thành đang đợi", "Đổi thành đang nghỉ", "Đổi thành đang chơi", "Giữ nghĩa làm việc"],
    options: ["**待っています** là đang đợi, đổi mất hoạt động làm việc.", "**休んでいます** là đang nghỉ, đổi mất hoạt động làm việc.", "**遊んでいます** là đang chơi, đổi mất hoạt động làm việc.", "**働いています** giữ đúng ý đang làm việc ở đó. Chi tiết làm thêm được diễn đạt bằng từ có nghĩa rộng hơn."],
  },
  30: {
    evidence: [{ japanese: "山も 川も あって", why: "Có cả núi lẫn sông. Đây là các chi tiết tạo nên phong cảnh của thị trấn." }],
    reasoning: "「景色」 chỉ cảnh vật trải ra trước mắt. 「景色がいい」 là cách nói quen dùng để khen phong cảnh đẹp. Khi mô tả tình trạng hay dáng vẻ của người, dùng 様子.",
    labels: ["Nhầm độ sáng với phong cảnh", "Nhầm dáng vẻ với phong cảnh", "Đúng ngữ cảnh và cách kết hợp", "Nhầm tình trạng với phong cảnh"],
    options: ["Độ sáng bên trong tiệm nói bằng **店の中が明るい**. Nếu nói bầu không khí, có thể dùng 雰囲気.", "Quay lại dáng vẻ vui vẻ của gia đình thì nói **家族の楽しそうな様子を撮る**.", "Núi và sông tạo nên phong cảnh nhìn thấy được. **景色がいい** dùng tự nhiên ở đây.", "Trẻ có biểu hiện khác thường thì nói **子どもの様子が変だ**. Câu nói về tình trạng của trẻ."],
  },
  50: {
    evidence: [
      { japanese: "父が 買ってきた → ケーキ", why: "Cụm đứng trước bổ nghĩa cho danh từ, nghĩa là chiếc bánh bố mua mang về." },
      { japanese: "父が 買ってきた【★ ケーキが】残っていた", why: "ケーキが là chủ ngữ của 残っていた. Thứ tự ② → ③ → ① → ④." },
    ],
    reasoning: "Ghép 「父が買ってきた」 với ケーキ trước, rồi dùng が đánh dấu chiếc bánh là thứ còn lại. Cả cụm kết thúc bằng 「残っていたので」 để nêu lý do người nói đã ăn bánh.",
    labels: ["Đúng ô ★", "Ở ô 1", "Ở ô 2", "Ở ô 4"],
    options: ["**ケーキが** đứng thứ ba, đúng ô ★.", "**父が** ở ô 1, đứng đầu cụm bổ nghĩa và chỉ người đi mua bánh.", "**買ってきた** ở ô 2, đứng ngay trước ケーキ để bổ nghĩa cho chiếc bánh.", "**残っていた** ở ô 4, là vị ngữ chính đứng trước ので."],
  },
  60: {
    evidence: [
      { japanese: "書いたことに関係がある切手を選んで", why: "Quy tắc là chọn tem có liên quan tới điều đã viết." },
      { japanese: "海で泳いだことを書いたときは、魚の切手をはります", why: "Ví dụ cụ thể nối việc bơi ở biển với tem hình cá." },
    ],
    reasoning: "Câu hỏi hỏi vì sao chọn đúng tem cá. 「海で泳いだこと」 trong bài được khái quát thành 「海に関係があること」 ở phương án 1. Câu cuối nói mục đích làm người đọc thích thú, còn chi tiết biển giải thích vì sao chọn hình cá.",
    labels: ["Khớp chi tiết trong bài", "Thu hẹp sở thích thành tem cá", "Thêm sở thích của người đọc", "Nhầm đặc điểm với lý do"],
    options: ["Trong bài, **海で泳いだこと** là việc bơi ở biển. Phương án đổi cách nói thành **海に関係があること**, tức chuyện liên quan đến biển. Hai cụm chỉ cùng nội dung lá thư trong ví dụ, nên tác giả chọn tem cá.", "Bài viết **きれいな切手をたくさん集めています**: sưu tập nhiều tem đẹp. Phương án đổi thành **魚の切手を集める**: sưu tập tem cá. Chi tiết tem cá chỉ xuất hiện khi tác giả lấy ví dụ về lá thư kể chuyện bơi biển.", "Câu **切手も楽しんでもらいたい** nói tác giả muốn người nhận cũng thích thú khi xem tem. Từ đó không suy ra được **海が好き**, tức người nhận thích biển.", "Từ **きれいな** mô tả các tem trong bộ sưu tập nói chung. Khi chọn tem cho phong bì, tác giả dựa vào **書いたことに関係がある**: tem có liên quan đến nội dung thư. Bài không nói tem cá đẹp hơn các tem khác."],
  },
  70: {
    evidence: [
      { japanese: "来週の火曜は午後しか空いていませんね", why: "しか～ない giới hạn lịch trống: thứ Ba chỉ có buổi chiều." },
      { japanese: "その日は午後会議があってこられないんですよ", why: "Người nam có họp chiều thứ Ba nên loại luôn ngày đó." },
      { japanese: "前の日の月曜日なら空いていますよ。／その日だったら、3時にお願いします", why: "その日 chỉ thứ Hai vừa nêu. Lịch chốt là thứ Hai lúc 3 giờ chiều." },
    ],
    reasoning: "Theo dõi lịch được đề nghị và lịch được xác nhận. 「10時」 là giờ người nam hỏi ban đầu cho thứ Ba. Đến cuối đoạn, nhân viên đổi sang 「月曜日」, người nam chốt 「3時」 và nhân viên xác nhận 「承知しました」.",
    labels: ["Đúng ngày, sai giờ", "Khớp lịch đã chốt", "Giờ này không còn trống", "Bỏ qua lịch họp"],
    options: ["Thứ Hai là ngày đúng, nhưng **10 giờ** là giờ hỏi ban đầu cho thứ Ba.", "Đúng. **月曜日** là ngày được đề xuất cuối cùng và 3時 là giờ chốt.", "Thứ Ba 10 giờ bị loại vì hôm đó **chỉ còn trống buổi chiều**.", "Thứ Ba buổi chiều còn lịch trống, nhưng người nam nói **có họp** và không thể đến."],
  },
};
