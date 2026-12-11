export type PaperStudyNote = {
  term: string;
  reading?: string;
  meaning?: string;
  note?: string;
  example?: string;
  important?: boolean;
};

type Note = [term: string, meaning: string, important?: boolean];

function notes(entries: Note[]): PaperStudyNote[] {
  return entries.map(([term, meaning, important]) => ({ term, meaning, important }));
}

export const n4SampleStudyNotes: Readonly<Partial<Record<number, {
  grammar: PaperStudyNote[];
  vocabulary: PaperStudyNote[];
}>>> = {
  0: {
    grammar: notes([
      ["Nが変です", "N có gì đó lạ. 味が変です nhận xét về vị", true],
      ["ちょっと＋tính từ", "hơi…, dùng để làm nhẹ nhận xét"],
      ["～ですよ", "よ báo cho người nghe biết điều người nói nhận thấy"],
      ["どう＋Vますか", "hỏi làm thế nào, như どう書きますか"],
      ["Nで書く", "viết bằng một hệ chữ, như ひらがなで書く"],
    ]),
    vocabulary: notes([
      ["味", "vị", true], ["変", "lạ, khác thường"], ["ちょっと", "hơi, một chút"],
      ["声", "giọng nói"], ["音", "âm thanh"], ["匂い", "mùi"], ["味覚", "vị giác"],
      ["言葉", "từ, lời nói"], ["ひらがな", "chữ hiragana"], ["書く", "viết"],
    ]),
  },
  15: {
    grammar: notes([
      ["Vたかった", "đã muốn làm gì. 行きたかった là đã muốn đi", true],
      ["～のに", "vậy mà. Nối mong muốn với kết quả trái mong muốn", true],
      ["Nに なる", "chuyển sang một trạng thái, như 中止になる là bị hủy"],
      ["Vて、～", "nối sự việc với cảm xúc sau đó. 中止になって、残念です"],
      ["残念です", "tiếc, đáng tiếc. 残念 đứng trước です"],
      ["Nに何を入れますか", "hỏi điền gì vào một vị trí. に chỉ chỗ điền, を đánh dấu thứ được điền"],
    ]),
    vocabulary: notes([
      ["残念", "tiếc, đáng tiếc", true], ["中止になる", "bị hủy", true], ["旅行", "chuyến đi, du lịch"],
      ["行く", "đi"], ["とても", "rất"], ["不便", "bất tiện"], ["だめ", "không được, không ổn"],
      ["心配", "lo lắng"], ["入れる", "cho vào, điền vào"],
    ]),
  },
  25: {
    grammar: notes([
      ["Nをする", "thực hiện hoạt động, như アルバイトをする", true],
      ["Vている", "diễn tả hoạt động đang diễn ra hoặc công việc đang làm", true],
      ["場所＋で＋V", "で chỉ nơi diễn ra hành động, như あそこで働く"],
      ["Nは", "đặt chủ đề của câu, như 弟は"],
      ["Nと同じ", "giống với N. だいたい同じ là gần giống"],
      ["同じ意味の文", "câu có cùng nghĩa. の nối đặc điểm 同じ意味 với 文"],
    ]),
    vocabulary: notes([
      ["アルバイト", "việc làm thêm", true], ["働く", "làm việc", true], ["弟", "em trai của mình"],
      ["あそこ", "chỗ kia"], ["待つ", "đợi"], ["休む", "nghỉ"], ["遊ぶ", "chơi"],
      ["だいたい", "đại khái, gần như"], ["同じ", "giống nhau"], ["意味", "nghĩa"], ["文", "câu"],
    ]),
  },
  30: {
    grammar: notes([
      ["NもNも", "cả N lẫn N. 山も川も là cả núi lẫn sông", true],
      ["Nがある／あって", "có N. あって nối chi tiết có núi sông với nhận xét về phong cảnh"],
      ["Nがいい", "N tốt hoặc đẹp. 景色がいい là phong cảnh đẹp", true],
      ["Vた＋N", "động từ bổ nghĩa cho danh từ, như できた店 là cửa hàng mới mở"],
      ["Aそうな＋N", "trông có vẻ…, như 楽しそうな様子 là dáng vẻ vui tươi"],
      ["手段＋で", "bằng phương tiện gì, như ビデオで撮る"],
      ["～ので", "nêu lý do. 様子が変だったので là vì biểu hiện khác thường"],
      ["Vていく", "làm rồi đi hoặc mang theo ra xa. 連れていく là dẫn đi"],
      ["いちばん＋形容詞", "… nhất, như いちばんいい"],
      ["Vてください", "yêu cầu lịch sự, như 選んでください"],
    ]),
    vocabulary: notes([
      ["景色", "phong cảnh", true], ["様子", "dáng vẻ, tình trạng", true], ["雰囲気", "bầu không khí"],
      ["山", "núi"], ["川", "sông"], ["町", "thị trấn, khu phố"], ["先週", "tuần trước"],
      ["駅前", "trước ga"], ["店", "cửa hàng"], ["中", "bên trong"], ["できる", "được mở, được xây dựng"],
      ["明るい", "sáng, tươi sáng"], ["家族", "gia đình"], ["楽しそう", "trông có vẻ vui"],
      ["いつも", "luôn, thường xuyên"], ["ビデオ", "video"], ["撮る", "quay, chụp"],
      ["子ども", "trẻ em, con"], ["変", "lạ, khác thường"], ["病院", "bệnh viện"],
      ["連れていく", "dẫn đi"], ["使い方", "cách dùng"], ["選ぶ", "chọn"],
    ]),
  },
  50: {
    grammar: notes([
      ["Vた＋N", "cụm 父が買ってきた đứng trước và bổ nghĩa cho ケーキ", true],
      ["Vてくる", "làm một việc rồi quay về hoặc đến chỗ người nói. 買ってくる là mua mang về"],
      ["場所＋に＋残る", "còn lại ở một nơi, như 冷蔵庫に残る"],
      ["Nが", "đánh dấu chủ ngữ. 父が mua bánh, ケーキが còn lại", true],
      ["Vていた", "trạng thái đã tồn tại ở thời điểm quá khứ. 残っていた là lúc đó vẫn còn"],
      ["～ので", "nêu lý do. 残っていたので là vì bánh vẫn còn", true],
      ["Vました", "quá khứ lịch sự. 食べました là đã ăn"],
      ["～に入るものはどれですか", "hỏi mảnh nào điền vào vị trí đã chỉ"],
    ]),
    vocabulary: notes([
      ["買ってくる", "mua mang về", true], ["残る", "còn lại", true], ["冷蔵庫", "tủ lạnh"],
      ["父", "bố của mình"], ["ケーキ", "bánh ngọt"], ["買う", "mua"],
      ["食べる", "ăn"], ["入る", "vào, vừa chỗ"], ["どれ", "cái nào trong các lựa chọn"],
    ]),
  },
  60: {
    grammar: notes([
      ["Vた＋こと", "biến hành động đã làm thành danh từ, như 海で泳いだこと", true],
      ["Nに関係がある", "có liên quan đến N. に chỉ điều được liên hệ", true],
      ["Mệnh đề＋N", "関係がある切手 là tem có liên quan, 手紙を読む人 là người đọc thư"],
      ["V辞書形／Vた＋とき", "khi làm hoặc khi đã làm. 手紙を出すとき và 書いたとき dùng hai mốc khác nhau"],
      ["Vて、～", "nối hành động theo trình tự, như 選んで、はります"],
      ["場所＋で＋V", "nơi hành động diễn ra. 海で泳ぐ là bơi ở biển"],
      ["場所＋に＋はる", "に chỉ nơi dán, như 封筒にはる"],
      ["Vてもらいたい", "muốn người khác làm gì. 楽しんでもらいたい là muốn người nhận thấy thích thú", true],
      ["Nも", "cũng, thêm vào. 切手も là cả con tem nữa"],
      ["Vるのは、どうしてですか", "hỏi lý do của hành động vừa đưa ra"],
      ["～からです", "đưa ra lý do để trả lời câu hỏi どうして"],
      ["Vることが趣味だ", "coi một hoạt động là sở thích, như 切手を集めることが趣味だ"],
      ["Nが好き", "thích N. 海が好き là thích biển"],
      ["Vています", "trong 集めています, diễn tả việc sưu tầm được làm thường xuyên"],
    ]),
    vocabulary: notes([
      ["切手", "tem thư", true], ["関係がある", "có liên quan", true],
      ["手紙", "thư"], ["封筒", "phong bì"], ["出す", "gửi, như 手紙を出す"], ["書く", "viết"],
      ["選ぶ", "chọn"], ["貼る", "dán"], ["集める", "sưu tầm"], ["きれい", "đẹp"], ["たくさん", "nhiều"],
      ["例えば", "ví dụ"], ["海", "biển"], ["泳ぐ", "bơi"], ["魚", "cá"],
      ["読む", "đọc"], ["楽しむ", "thưởng thức, thấy thích thú"], ["趣味", "sở thích"], ["好き", "thích"],
    ]),
  },
  70: {
    grammar: notes([
      ["Nしか～ない", "chỉ có N. 午後しか空いていません là chỉ còn trống buổi chiều", true],
      ["Nなら", "nếu là N. 月曜日なら đưa ra thứ Hai như một phương án", true],
      ["Nだったら", "nếu là N. その日だったら nối lại ngày vừa nhắc", true],
      ["Vている", "空いている chỉ trạng thái đang còn trống"],
      ["Nと同じ", "giống N. 今日と同じ火曜日 là thứ Ba, cùng ngày trong tuần như hôm nay"],
      ["Nにお願いします", "xin chọn N làm lịch hẹn, như 10時にお願いします"],
      ["～があって、～", "nối lý do với kết quả. 会議があってこられない là có họp nên không đến được"],
      ["来られない", "dạng phủ định khả năng của 来る, không thể đến"],
      ["～んですよ", "giải thích thêm hoàn cảnh cho người nghe"],
      ["いつがよろしいですか", "cách hỏi lịch sự khi nào thuận tiện"],
      ["どうぞお大事に", "lời chúc giữ gìn sức khỏe khi chào người bệnh"],
    ]),
    vocabulary: notes([
      ["空く", "trống, còn lịch", true], ["その日", "ngày vừa nhắc", true], ["承知しました", "vâng, tôi đã hiểu"],
      ["次", "lần sau"], ["来週", "tuần sau"], ["今日", "hôm nay"], ["同じ", "giống, cùng"],
      ["月曜日", "thứ Hai"], ["火曜日", "thứ Ba"], ["午前", "buổi sáng"], ["午後", "buổi chiều"],
      ["10時", "10 giờ"], ["3時", "3 giờ"], ["前の日", "ngày hôm trước"], ["会議", "cuộc họp"],
      ["来る", "đến"], ["よろしい", "được, thuận tiện, cách nói lịch sự"], ["お願いします", "xin, nhờ"],
      ["お大事に", "giữ gìn sức khỏe"],
    ]),
  },
};
