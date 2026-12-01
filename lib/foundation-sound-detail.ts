// Original JP-GO explanations, examples and exercises; source links support the concepts, not verbatim textbook content.
import type {FoundationLesson} from "./foundations";
export type SoundContrast=readonly [left:string,right:string,explanation:string];
type Detail={source:string;rules:string[];examples:[string,string,string,string][];contrasts:SoundContrast[];practice:string[];questions:[string,string[],number,string][];refs:[string,string][]};
const details:Record<string,Detail>={
  "mora": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/01-10-01.php",
    "rules": [
      "Nhịp mora (拍・モーラ) là đơn vị thời gian tương đối, không đồng nhất với âm tiết tiếng Việt. Hình dung mỗi mora là một ô nhịp: に・ほ・ん gồm 3 ô, không phải chỉ hai âm に・ほん.",
      "Năm nguyên âm: あ mở hàm; い nâng lưỡi phía trước; う nâng lưỡi phía sau, môi ít chu/tròn hơn u tiếng Việt; え mở vừa; お môi tròn. Giữ chất âm, không trượt sang nguyên âm khác.",
      "Kana nhỏ ゃ・ゅ・ょ ghép với kana trước: きゃ, しゃ, ちょ mỗi cụm chiếm một mora. Kana lớn や・ゆ・よ là một mora riêng.",
      "Ba nhịp đặc biệt: ん là nhịp mũi, っ giữ phụ âm kế tiếp, phần kéo dài nguyên âm thêm một nhịp. Không đọc っ thành つ, không biến ん thành な.",
      "Tách がっこう = が｜っ｜こ｜う, とうきょう = と｜う｜きょ｜う. Đọc từng ô rồi nối liền, không chèn hơi ngắt giữa các ô.",
      "Cao độ không đồng nghĩa với kéo dài. Trong lời nói thật mora không dài tuyệt đối bằng nhau; gõ nhịp là bài tập để tránh nuốt âm."
    ],
    "examples": [
      [
        "雨",
        "あめ",
        "Mưa",
        "あ｜め = 2."
      ],
      [
        "駅",
        "えき",
        "Nhà ga",
        "え｜き = 2."
      ],
      [
        "写真",
        "しゃしん",
        "Ảnh",
        "しゃ｜し｜ん = 3."
      ],
      [
        "学校",
        "がっこう",
        "Trường học",
        "が｜っ｜こ｜う = 4."
      ],
      [
        "東京",
        "とうきょう",
        "Tokyo",
        "と｜う｜きょ｜う = 4."
      ],
      [
        "コンビニ",
        "コンビニ",
        "Cửa hàng tiện lợi",
        "コ｜ン｜ビ｜ニ = 4."
      ],
      [
        "おじいさん",
        "おじいさん",
        "Ông, cụ ông",
        "お｜じ｜い｜さ｜ん = 5."
      ],
      [
        "今日は学校へ行きます。",
        "きょうはがっこうへいきます。",
        "Hôm nay tôi đi học.",
        "きょう có 2 mora; がっこう có 4; trợ từ は・へ đọc わ・え."
      ]
    ],
    "contrasts": [
      [
        "きや（2）",
        "きゃ（1）",
        "Kana lớn tách nhịp; kana nhỏ ghép. Đây là chuỗi âm luyện."
      ],
      [
        "ビル（2）",
        "ビール（3）",
        "Tòa nhà và bia: thêm trường âm làm đổi nghĩa."
      ]
    ],
    "practice": [
      "Đọc năm nguyên âm trước gương, giữ chất âm ổn định.",
      "Gõ nhịp にほん・きって・がっこう・とうきょう rồi nói liền.",
      "Nghe mẫu nguồn, nói lại câu và tự kiểm tra ん・っ・trường âm."
    ],
    "questions": [
      [
        "写真 có mấy mora?",
        [
          "2",
          "3",
          "4"
        ],
        1,
        "しゃ｜し｜ん = 3."
      ],
      [
        "がっこう có mấy mora?",
        [
          "3",
          "5",
          "4"
        ],
        2,
        "が｜っ｜こ｜う = 4."
      ],
      [
        "Luyện う thế nào?",
        [
          "Môi ít chu, giữ nguyên âm",
          "Chu môi rất mạnh",
          "Đọc hai nguyên âm"
        ],
        0,
        "う Nhật thường ít tròn môi."
      ],
      [
        "きゃ có mấy mora?",
        [
          "2",
          "3",
          "1"
        ],
        2,
        "き và ゃ nhỏ cùng một mora."
      ]
    ],
    "refs": [
      [
        "TUFS · nguyên âm",
        "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/01-07-01.php"
      ]
    ]
  },
  "long-yoon": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/02-02-01.php",
    "rules": [
      "Trường âm 長音 kéo dài cùng một nguyên âm trong hai mora, không tách thành hai âm tiết có ngắt hơi. Chỉ một nhịp dài hơn cũng có thể đổi nghĩa.",
      "Trong hiragana, hàng お＋う thường nghe như o dài (がっこう), nhưng có おお (おおきい). Hàng え＋い thường nghe như e dài (せんせい); chính tả vẫn theo từ.",
      "Không gộp tất cả hai nguyên âm: 思う（おもう） gồm お・も・う; も và う có chất âm khác nhau. Học cách viết từng từ, không suy máy móc từ âm nghe.",
      "Katakana dùng ー kéo dài nguyên âm trước nó: コーヒー = コ｜ー｜ヒ｜ー; không bỏ dấu.",
      "拗音 ghép kana hàng i với ゃゅょ nhỏ: きゃ・しゃ・ちゃ・にゃ・ひゃ・みゃ・りゃ và các biến thể đục/bán đục ぎゃ・じゃ・びゃ・ぴゃ; mỗi cụm là một mora.",
      "Âm ghép có thể dài: きょ (1) ↔ きょう (2); びょう = びょ｜う, còn びよう = び｜よ｜う. Phân biệt cả độ dài lẫn kích thước kana."
    ],
    "examples": [
      [
        "ビル",
        "ビル",
        "Tòa nhà",
        "ビ｜ル = 2."
      ],
      [
        "ビール",
        "ビール",
        "Bia",
        "ビ｜ー｜ル = 3."
      ],
      [
        "地図",
        "ちず",
        "Bản đồ",
        "ち｜ず = 2."
      ],
      [
        "チーズ",
        "チーズ",
        "Phô mai",
        "チ｜ー｜ズ = 3."
      ],
      [
        "住所",
        "じゅうしょ",
        "Địa chỉ",
        "じゅ｜う｜しょ = 3."
      ],
      [
        "授業",
        "じゅぎょう",
        "Giờ học",
        "じゅ｜ぎょ｜う = 3."
      ],
      [
        "大きい",
        "おおきい",
        "To, lớn",
        "お｜お｜き｜い = 4; viết おお."
      ],
      [
        "先生",
        "せんせい",
        "Giáo viên",
        "せ｜ん｜せ｜い = 4."
      ],
      [
        "病院に行きます。",
        "びょういんにいきます。",
        "Tôi đi bệnh viện.",
        "びょ là một mora."
      ],
      [
        "美容院を予約しました。",
        "びよういんをよやくしました。",
        "Tôi đã đặt lịch ở tiệm làm tóc.",
        "び・よ tách riêng."
      ]
    ],
    "contrasts": [
      [
        "おじさん",
        "おじいさん",
        "Chú/bác và ông: thêm nhịp い đổi nghĩa."
      ],
      [
        "びょういん",
        "びよういん",
        "Bệnh viện 4 mora; tiệm làm tóc 5 mora."
      ]
    ],
    "practice": [
      "Gõ nhịp rồi đọc ビル／ビール, おじさん／おじいさん.",
      "Đọc きゃ・きゅ・きょ rồi nối trường âm ở きゅう・きょう.",
      "Nhìn nghĩa, viết kana của 病院 và 美容院, sau đó đọc cả câu."
    ],
    "questions": [
      [
        "ビール có mấy mora?",
        [
          "3",
          "2",
          "4"
        ],
        0,
        "ビ｜ー｜ル."
      ],
      [
        "大きい viết thế nào?",
        [
          "おうきい",
          "おきい",
          "おおきい"
        ],
        2,
        "Từ này viết おお."
      ],
      [
        "住所 có mấy mora?",
        [
          "2",
          "3",
          "4"
        ],
        1,
        "じゅ｜う｜しょ."
      ],
      [
        "きょう khác きょ ở đâu?",
        [
          "Có ん",
          "Thêm một mora dài",
          "Thêm っ"
        ],
        1,
        "う kéo dài âm o thêm một mora."
      ]
    ],
    "refs": [
      [
        "TUFS · âm ghép",
        "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/01-11-01.php"
      ]
    ]
  },
  "sokuon": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/02-01-01.php",
    "rules": [
      "促音 っ/ッ biểu thị thời lượng phụ âm tiếp theo, không có nguyên âm riêng: きて = き｜て, きって = き｜っ｜て.",
      "Trước k/t/p, chuẩn bị vị trí chặn luồng hơi và giữ thêm một nhịp; trước s/sh, kéo dài tiếng ma sát. Không ngắt hơi cứng nhắc ở mọi っ.",
      "Một số từ ghép: がく＋こう→がっこう, けつ＋こん→けっこん, はつ＋ひょう→はっぴょう (đổi cả h→p). Đây là cách đọc từ đã định hình, không phải quy tắc áp dụng mọi chữ.",
      "Số đếm 本: いち＋ほん→いっぽん, ろく＋ほん→ろっぽん; giữ cả ngắt và bán đục.",
      "Ngoại lệ giữ âm: 学生 がくせい, 国際 こくさい, 発音 はつおん. Phải học từ hoàn chỉnh.",
      "Âm ngắt có trong từ thuần Nhật, thể chia động từ, từ mượn: 待って・もっと・ベッド・チケット. っ nhỏ không phải つ lớn."
    ],
    "examples": [
      [
        "来て",
        "きて",
        "Đến đây (thể て)",
        "き｜て = 2."
      ],
      [
        "坂",
        "さか",
        "Dốc",
        "さ｜か = 2."
      ],
      [
        "作家",
        "さっか",
        "Nhà văn",
        "さ｜っ｜か = 3."
      ],
      [
        "一緒",
        "いっしょ",
        "Cùng nhau",
        "い｜っ｜しょ; kéo dài ma sát."
      ],
      [
        "発表",
        "はっぴょう",
        "Phát biểu, công bố",
        "は｜っ｜ぴょ｜う = 4."
      ],
      [
        "国際",
        "こくさい",
        "Quốc tế",
        "Giữ く."
      ],
      [
        "六本",
        "ろっぽん",
        "Sáu vật dài",
        "ろ｜っ｜ぽ｜ん."
      ],
      [
        "ちょっと待ってください。",
        "ちょっとまってください。",
        "Xin chờ một chút.",
        "Hai chỗ có っ."
      ],
      [
        "切手を二枚ください。",
        "きってをにまいください。",
        "Cho tôi hai con tem.",
        "きって khác きて."
      ]
    ],
    "contrasts": [
      [
        "来て（きて）",
        "切手（きって）",
        "Đến đây và tem thư; khác một nhịp ngắt."
      ],
      [
        "学校（がっこう）",
        "学生（がくせい）",
        "Cùng 学, cách ghép khác."
      ]
    ],
    "practice": [
      "Đọc きて→きって, giữ vị trí lưỡi trước て.",
      "Luyện さか／さっか rồi いっしょ, so sánh chặn với ma sát.",
      "Đọc いっぽん・ろっぽん・はっぴょう rồi hai câu ví dụ."
    ],
    "questions": [
      [
        "来て và 切手 khác nhau ở đâu?",
        [
          "Một nhịp ん",
          "Một nhịp っ",
          "Một trường âm"
        ],
        1,
        "きて 2 mora, きって 3."
      ],
      [
        "発表 đọc thế nào?",
        [
          "はつひょう",
          "はっひょう",
          "はっぴょう"
        ],
        2,
        "Có っ và ぴょ."
      ],
      [
        "Trước し trong いっしょ nên làm gì?",
        [
          "Kéo dài ma sát",
          "Đọc つ rõ",
          "Bỏ っ"
        ],
        0,
        "Phụ âm ma sát được kéo dài."
      ],
      [
        "Từ nào giữ âm く?",
        [
          "結婚",
          "国際",
          "作家"
        ],
        1,
        "国際 đọc こくさい."
      ]
    ],
    "refs": []
  },
  "nasal": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/02-03-01.php",
    "rules": [
      "ん (撥音) là một mora mũi, không phải âm tiết な/に/ぬ. Luồng hơi đi qua mũi; vị trí miệng thay đổi theo âm sau.",
      "Trước b/p/m, môi khép để chuẩn bị âm sau, ん nghe gần [m]: しんぶん・さんぽ・さんまい. Không đổi ん thành む hay ぶ thành ぷ.",
      "Trước t/d/n, đầu lưỡi thường ở vùng lợi, nghe gần [n]: ほんとう. Trước k/g, phần sau lưỡi nâng, nghe gần [ŋ]: ぎんこう・げんき.",
      "Trước nguyên âm, y/w hoặc ở cuối từ, ん có thể có dạng âm mũi khác hay nguyên âm mũi hóa. Không ép n/m/ng cố định; vẫn giữ một mora.",
      "ほんや = ほ｜ん｜や, khác ほにゃ (chuỗi luyện, hai mora). Kana mới là chính tả cần học, không phải romaji mô phỏng.",
      "Phân biệt ん với っ: ん có tiếng mũi, っ kéo dài phụ âm. Khi nghe, xác định từ theo ngữ cảnh rồi viết đúng kana."
    ],
    "examples": [
      [
        "本当",
        "ほんとう",
        "Thật sự",
        "ほ｜ん｜と｜う; trước t."
      ],
      [
        "天気",
        "てんき",
        "Thời tiết",
        "ん trước k."
      ],
      [
        "元気",
        "げんき",
        "Khỏe",
        "ん gần ng."
      ],
      [
        "案内",
        "あんない",
        "Hướng dẫn",
        "あ｜ん｜な｜い."
      ],
      [
        "本屋",
        "ほんや",
        "Hiệu sách",
        "ほ｜ん｜や."
      ],
      [
        "店員",
        "てんいん",
        "Nhân viên cửa hàng",
        "て｜ん｜い｜ん."
      ],
      [
        "三本",
        "さんぼん",
        "Ba vật dài",
        "Môi khép trước b."
      ],
      [
        "新聞を読みます。",
        "しんぶんをよみます。",
        "Tôi đọc báo.",
        "Nối ん với ぶ."
      ],
      [
        "駅まで散歩します。",
        "えきまでさんぽします。",
        "Tôi đi dạo đến ga.",
        "ん trước p vẫn một mora."
      ]
    ],
    "contrasts": [
      [
        "しんぶん",
        "さんぽ",
        "ん gần m trước b/p, nhưng ぶ và ぽ không đổi."
      ],
      [
        "ほんや",
        "ほにゃ（chuỗi luyện）",
        "Ba mora và hai mora; không nhập ん＋や thành にゃ."
      ]
    ],
    "practice": [
      "Đọc さんまい・さんぽ・しんぶん, quan sát môi.",
      "Đọc ほんとう・てんき・げんき, cảm nhận lưỡi đổi vị trí.",
      "Gõ ba nhịp ほんや, sau đó nghe và viết kana đúng."
    ],
    "questions": [
      [
        "本屋 đọc thế nào?",
        [
          "ほにゃ",
          "ほんや",
          "ほむや"
        ],
        1,
        "ほ｜ん｜や."
      ],
      [
        "ん trước ま thường gần âm nào?",
        [
          "ng",
          "t",
          "m"
        ],
        2,
        "Môi khép trước m."
      ],
      [
        "ん trước と thường gần gì?",
        [
          "n",
          "m",
          "p"
        ],
        0,
        "Lưỡi gần lợi trước t."
      ],
      [
        "店員 có mấy mora?",
        [
          "3",
          "4",
          "5"
        ],
        1,
        "て｜ん｜い｜ん."
      ]
    ],
    "refs": [
      [
        "TUFS · âm mũi trước nguyên âm",
        "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/02-04-01.php"
      ]
    ]
  },
  "rendaku": {
    "source": "https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/02-10-03.php",
    "rules": [
      "連濁 làm đục phụ âm đầu thành tố thứ hai của một số từ ghép: 手（て）＋紙（かみ）→手紙（てがみ）. Không đổi âm đầu toàn từ.",
      "Các chuyển đổi thường gặp: k→g, s→z, t→d, h→b; ち→ぢ và つ→づ có quy ước chính tả riêng. h→p là bán đục, không phải 連濁 thông thường.",
      "Thường gặp ở từ thuần Nhật nhưng không xảy ra ở mọi tổ hợp. Một hạn chế hay gặp là thành tố sau đã chứa phụ âm đục: 山火事 やまかじ vẫn giữ k; đây không phải quy tắc dự đoán tuyệt đối.",
      "So sánh 手紙 てがみ và 手首 てくび. Quan hệ giữa các thành tố và từng từ ảnh hưởng cách đọc. Tra từ hoàn chỉnh thay vì tự đổi âm.",
      "Đếm 本: 1/6/8/10 = いっぽん・ろっぽん・はっぽん・じゅっぽん (じっぽん cũng dùng); 3 さんぼん; 2/4/5/7/9 = にほん・よんほん・ごほん・ななほん・きゅうほん.",
      "日本 にほん・にっぽん là hai cách đọc quy ước, không phải tùy ý phát âm đục hoặc nói nhanh."
    ],
    "examples": [
      [
        "山小屋",
        "やまごや",
        "Nhà nhỏ trên núi",
        "やま＋こや→ごや."
      ],
      [
        "焼き魚",
        "やきざかな",
        "Cá nướng",
        "さかな→ざかな."
      ],
      [
        "鼻血",
        "はなぢ",
        "Máu mũi",
        "ち→ぢ khi ghép."
      ],
      [
        "三日月",
        "みかづき",
        "Trăng lưỡi liềm",
        "つき→づき."
      ],
      [
        "山火事",
        "やまかじ",
        "Cháy rừng trên núi",
        "Giữ かじ."
      ],
      [
        "手首",
        "てくび",
        "Cổ tay",
        "くび giữ nguyên."
      ],
      [
        "三本",
        "さんぼん",
        "Ba vật dài",
        "h→b."
      ],
      [
        "六本",
        "ろっぽん",
        "Sáu vật dài",
        "っ và h→p."
      ],
      [
        "手紙を書きました。",
        "てがみをかきました。",
        "Tôi đã viết thư.",
        "紙 đọc がみ trong từ này."
      ],
      [
        "ペンを三本ください。",
        "ペンをさんぼんください。",
        "Cho tôi ba cây bút.",
        "本 đọc ぼん sau 3."
      ]
    ],
    "contrasts": [
      [
        "手紙（てがみ）",
        "手首（てくび）",
        "Cùng 手 đứng đầu, có và không có 連濁."
      ],
      [
        "二本（にほん）",
        "三本（さんぼん）／一本（いっぽん）",
        "h/b/p khác nhau theo số."
      ]
    ],
    "practice": [
      "Đọc かみ→てがみ, ひ→はなび, さかな→やきざかな.",
      "Đối chiếu 山小屋／山火事 và 手紙／手首.",
      "Đếm bút 1–10, chú ý 1/3/6/8/10."
    ],
    "questions": [
      [
        "焼き魚 đọc thế nào?",
        [
          "やきさかな",
          "やきざかな",
          "やきだかな"
        ],
        1,
        "さかな đổi thành ざかな."
      ],
      [
        "Sáu vật dài?",
        [
          "ろくほん",
          "ろくぼん",
          "ろっぽん"
        ],
        2,
        "Có っ và p."
      ],
      [
        "連濁 đổi âm ở đâu?",
        [
          "Đầu thành tố thứ hai",
          "Cuối mọi từ",
          "Mọi nguyên âm"
        ],
        0,
        "Đây là biến âm đầu thành tố sau."
      ],
      [
        "山火事 đọc thế nào?",
        [
          "やまがじ",
          "やまかじ",
          "やまひじ"
        ],
        1,
        "火事 giữ かじ."
      ]
    ],
    "refs": []
  },
  "devoicing": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/02-11-01.php",
    "rules": [
      "無声化 là khi nguyên âm mất hoặc giảm rung dây thanh, khiến i/u rất nhẹ hoặc khó nghe; không có nghĩa xóa chữ.",
      "Trong phát âm Tokyo, i/u giữa các phụ âm vô thanh như k/s/t/h/p dễ vô thanh hóa: 好き・聞く・靴. Mức độ tùy người nói, tốc độ, cao độ và môi trường âm.",
      "Cuối một số phát ngôn, u sau phụ âm vô thanh cũng dễ nhẹ: です・ます. Không biến です thành で hoặc bỏ cả s.",
      "Nói chậm rõ trước rồi nghe người Nhật, giảm lực ở vị trí phù hợp. Không cố xóa mọi i/u; trong cách nói khác, nguyên âm có thể còn rõ.",
      "Vô thanh hóa khác っ: すき không có âm ngắt; きって có. Trường âm cũng phải giữ đúng nhịp.",
      "Khi nghe câu, nhận ra cấu trúc ～です・～ます và ngữ cảnh để ghi đúng kana. TTS chỉ là hỗ trợ, không phải chuẩn duy nhất."
    ],
    "examples": [
      [
        "明日",
        "あした",
        "Ngày mai",
        "i của し có thể nhẹ trước t."
      ],
      [
        "一つ",
        "ひとつ",
        "Một cái",
        "i của ひ có thể nhẹ."
      ],
      [
        "下",
        "した",
        "Bên dưới",
        "i giữa sh/t."
      ],
      [
        "人",
        "ひと",
        "Người",
        "Không xóa ひ."
      ],
      [
        "机",
        "つくえ",
        "Bàn",
        "u đầu giữa ts/k có thể nhẹ."
      ],
      [
        "少し",
        "すこし",
        "Một chút",
        "u của す trước k có thể nhẹ."
      ],
      [
        "好きです。",
        "すきです。",
        "Tôi thích.",
        "Nghe cả すき và です."
      ],
      [
        "明日、駅で会います。",
        "あした、えきであいます。",
        "Ngày mai gặp nhau ở ga.",
        "Nghe i của し và u cuối ます."
      ],
      [
        "靴を買いました。",
        "くつをかいました。",
        "Tôi đã mua giày.",
        "Giữ cách viết くつ."
      ]
    ],
    "contrasts": [
      [
        "すき",
        "すっき（chuỗi luyện）",
        "Vô thanh hóa không tạo っ."
      ],
      [
        "です（chậm）",
        "です（tự nhiên）",
        "Chữ viết giữ nguyên, u có thể nghe khác."
      ]
    ],
    "practice": [
      "Nói すき・きく・くつ chậm rồi bắt chước mẫu TUFS.",
      "Đọc です／ます theo hai tốc độ, không xóa s.",
      "Nghe câu rồi viết kana, không chỉ ghi âm rời nghe được."
    ],
    "questions": [
      [
        "Nguyên âm thường vô thanh hóa?",
        [
          "a/o",
          "i/u",
          "e/o"
        ],
        1,
        "i/u dễ mất rung trong môi trường thích hợp."
      ],
      [
        "Vì sao i trong した có thể nhẹ?",
        [
          "Giữa sh và t",
          "Có っ",
          "Vì trường âm"
        ],
        0,
        "Hai phụ âm vô thanh."
      ],
      [
        "Nghe です gần des, xóa す khi viết?",
        [
          "Có",
          "Chỉ lúc nói nhanh",
          "Không"
        ],
        2,
        "す vẫn thuộc từ."
      ],
      [
        "すき và すっき giống nhau vì u nhẹ?",
        [
          "Không",
          "Có",
          "Luôn giống ở Tokyo"
        ],
        0,
        "っ là mora riêng."
      ]
    ],
    "refs": []
  },
  "accent": {
    "source": "https://www.gavo.t.u-tokyo.ac.jp/ojad/vie/pages/home",
    "rules": [
      "Trọng âm kiểu Tokyo là mô hình cao–thấp, không phải nhấn lực hay dấu thanh Việt. Ngữ điệu là cao độ của cả cụm/câu, ví dụ khi hỏi hoặc nhấn ý.",
      "平板型 (0): không có điểm hạ trọng âm từ vựng; từ thường thấp→cao, trợ từ sau vẫn cao. 飴が: LHH.",
      "頭高型 (1): mora đầu cao, hạ ngay sau đó. 雨が: HLL. Đừng kéo dài mora đầu để tạo cao độ.",
      "中高型: hạ trong từ; あなたが (2) = LHLL. 尾高型: hạ sau mora cuối; 橋が (2) = LHL.",
      "橋 và 端 đứng riêng đều có thể nghe LH, nhưng 橋が LHL, 端が LHH. Số n chỉ điểm hạ sau mora thứ n, 0 là không có điểm hạ.",
      "Đồng âm không luôn khác trọng âm: 紙 và 髪 cùng mẫu trong dữ liệu Tokyo. Phải nghe ngữ cảnh; phương ngữ và cụm từ có thể khác.",
      "Tra OJAD theo chữ/cách đọc, nghe mẫu có sẵn. Sơ đồ là mô hình từ điển, không phải đường Hz đo từ người thật hay điểm chấm phát âm."
    ],
    "examples": [
      [
        "端",
        "はし",
        "Mép, đầu mút",
        "Tokyo 0: はL・しH・がH."
      ],
      [
        "鼻",
        "はな",
        "Mũi",
        "0: はL・なH・がH."
      ],
      [
        "花",
        "はな",
        "Hoa",
        "2: はL・なH・がL."
      ],
      [
        "あなた",
        "あなた",
        "Bạn",
        "2: あL・なH・たL・がL."
      ],
      [
        "湖",
        "みずうみ",
        "Hồ",
        "3: みL・ずH・うH・みL・がL."
      ],
      [
        "紙",
        "かみ",
        "Giấy",
        "2: かL・みH・がL."
      ],
      [
        "髪",
        "かみ",
        "Tóc",
        "2: cùng mẫu với 紙."
      ],
      [
        "神",
        "かみ",
        "Thần",
        "1: かH・みL・がL."
      ]
    ],
    "contrasts": [
      [
        "雨が（HLL）",
        "飴が（LHH）",
        "Mưa và kẹo; cùng あめ, khác điểm hạ."
      ],
      [
        "箸が（HLL）",
        "橋が（LHL）／端が（LHH）",
        "Đũa, cầu, mép; が giúp phân biệt."
      ],
      [
        "紙が（LHL）",
        "髪が（LHL）",
        "Cùng kana và mẫu Tokyo, cần ngữ cảnh."
      ]
    ],
    "practice": [
      "Nhìn ba sơ đồ はし＋が; đọc không kéo dài hay tăng lực.",
      "Tra 雨・飴・橋・箸・端 ở OJAD, nghe mẫu và lặp lại.",
      "Đọc câu 雨が降っています。飴を買いました。 Không áp máy móc cao độ từ riêng lên cả câu."
    ],
    "questions": [
      [
        "平板型 (0) có điểm hạ không?",
        [
          "Không",
          "Sau mora đầu",
          "Sau mora cuối"
        ],
        0,
        "Không có điểm hạ trọng âm từ vựng."
      ],
      [
        "橋が (Tokyo 2) cao thấp thế nào?",
        [
          "HLL",
          "LHL",
          "LHH"
        ],
        1,
        "橋 thấp–cao rồi hạ ở が."
      ],
      [
        "あなた (2) hạ sau mora nào?",
        [
          "あ",
          "た",
          "な"
        ],
        2,
        "あL・なH・たL."
      ],
      [
        "紙 và 髪 cùng mẫu. Phân biệt bằng gì?",
        [
          "Lực nhấn",
          "Ngữ cảnh và nghĩa",
          "Thêm âm dài"
        ],
        1,
        "Cao độ không luôn đủ."
      ]
    ],
    "refs": [
      [
        "TUFS · nhịp và cao độ",
        "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/03-01-01.php"
      ]
    ]
  },
  "consonants": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/",
    "rules": [
      "つ [tsɯ] chặn nhẹ luồng hơi ở vùng lợi rồi xả thành ma sát, nối う. Luyện た→つ→す; つ có pha chặn, す chỉ ma sát.",
      "し [ɕi] dùng phần trước lưỡi gần ngạc cứng; す [sɯ] thường ma sát ở vùng lợi hơn. Khác cả phụ âm và nguyên âm.",
      "ひ [çi] có ma sát ở ngạc cứng, phần giữa lưỡi nâng; khác し. Tập ひる／しる, không ép thành một âm Việt.",
      "ふ [ɸɯ] thường ma sát giữa hai môi, không cắn môi dưới bằng răng trên như f tiếng Anh; ファ・フィ・フェ・フォ là các tổ hợp mượn.",
      "Hàng ら thường là một cú chạm ngắn đầu lưỡi gần lợi. Không rung r kéo dài hoặc biến thành l cố định; có biến thiên theo người nói.",
      "Âm đục/không đục khác rung dây thanh: か/が, た/だ, ぱ/ば. Đặt tay nhẹ lên cổ khi luyện, không đánh đồng với thanh nặng tiếng Việt."
    ],
    "examples": [
      [
        "寿司",
        "すし",
        "Sushi",
        "す và し khác vị trí lưỡi và nguyên âm."
      ],
      [
        "靴",
        "くつ",
        "Giày",
        "Luyện つ cuối từ."
      ],
      [
        "釣り",
        "つり",
        "Câu cá",
        "つ rồi chạm nhanh り."
      ],
      [
        "汁",
        "しる",
        "Nước canh",
        "Đối chiếu 昼."
      ],
      [
        "服",
        "ふく",
        "Quần áo",
        "Ma sát hai môi ở ふ."
      ],
      [
        "船",
        "ふね",
        "Thuyền",
        "ふ nhẹ, không cắn môi."
      ],
      [
        "旅行",
        "りょこう",
        "Du lịch",
        "りょ một mora; こ・う hai."
      ],
      [
        "レストラン",
        "レストラン",
        "Nhà hàng",
        "Luyện レ・ラ."
      ],
      [
        "昼に寿司を食べます。",
        "ひるにすしをたべます。",
        "Buổi trưa tôi ăn sushi.",
        "Đổi vị trí lưỡi ひ・す・し."
      ]
    ],
    "contrasts": [
      [
        "月（つき）",
        "好き（すき）",
        "Nghe pha chặn của つ."
      ],
      [
        "汁（しる）",
        "昼（ひる）",
        "Nước canh và buổi trưa; khác vị trí ma sát."
      ]
    ],
    "practice": [
      "Nói た・つ・す rồi つき・すき, nghe lại mẫu.",
      "Luyện ひ・し, ひる・しる, ふ・ふね trước gương.",
      "Đọc らりるれろ và りょこう・りょうり, giữ động tác lưỡi ngắn."
    ],
    "questions": [
      [
        "し và す khác nhau ở đâu?",
        [
          "Chỉ độ dài",
          "Vị trí lưỡi và nguyên âm",
          "Không khác"
        ],
        1,
        "し [ɕi], す [sɯ]."
      ],
      [
        "Từ nào là giày?",
        [
          "ふく",
          "すし",
          "くつ"
        ],
        2,
        "靴 đọc くつ."
      ],
      [
        "ふ có cần cắn môi dưới không?",
        [
          "Không, thường dùng hai môi",
          "Có",
          "Luôn dùng đầu lưỡi"
        ],
        0,
        "ふ là ma sát hai môi."
      ],
      [
        "旅行 đọc thế nào?",
        [
          "りよこう",
          "りょこう",
          "りょうこう"
        ],
        1,
        "りょ một mora, こう hai."
      ]
    ],
    "refs": []
  },
  "kana-variants": {
    "source": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gendaikana/honbun_dai2.html",
    "rules": [
      "四つ仮名 là じ・ぢ・ず・づ. Chuẩn Tokyo hiện đại thường đồng âm từng cặp じ/ぢ, ず/づ; một số phương ngữ vẫn phân biệt.",
      "Chính tả thông thường dùng じ và ず: 時間 じかん, 地図 ちず, 水 みず. Không tự thay bằng ぢ・づ vì nghe giống.",
      "Khi ghép hai thành tố rõ ràng, ち・つ đầu thành tố sau bị đục có thể ghi ぢ・づ: 鼻＋血→はなぢ; 三日＋月→みかづき; 手＋作り→てづくり.",
      "Một số từ lặp âm rồi đục hóa ghi ぢ・づ: 縮む ちぢむ, 続く つづく. Học theo từ cụ thể.",
      "現代仮名遣い cho phép một số biến thể: いなずま／いなづま, せかいじゅう／せかいぢゅう; dạng じ/ず là chính, dạng kia cũng được chấp nhận.",
      "Bài chính tả phải dựa vào chữ, cấu tạo từ và ngữ cảnh, không yêu cầu nghe một âm đồng nhất rồi đoán kana. Tra từ điển khi chưa chắc."
    ],
    "examples": [
      [
        "縮む",
        "ちぢむ",
        "Co lại",
        "Lặp ち, viết ぢ."
      ],
      [
        "手作り",
        "てづくり",
        "Làm bằng tay",
        "て＋つくり→づくり."
      ],
      [
        "小包",
        "こづつみ",
        "Bưu kiện nhỏ",
        "こ＋つつみ→づつみ."
      ],
      [
        "片付ける",
        "かたづける",
        "Dọn dẹp",
        "かた＋つける→づける."
      ],
      [
        "地図",
        "ちず",
        "Bản đồ",
        "Viết ず."
      ],
      [
        "時間",
        "じかん",
        "Thời gian",
        "Viết じ."
      ],
      [
        "稲妻",
        "いなずま／いなづま",
        "Tia chớp",
        "ず là dạng chính, づ cũng được chấp nhận."
      ],
      [
        "手作りの弁当です。",
        "てづくりのべんとうです。",
        "Đây là cơm hộp tự làm.",
        "てづくり giữ づ."
      ],
      [
        "服が縮みました。",
        "ふくがちぢみました。",
        "Quần áo đã co lại.",
        "ちぢむ→ちぢみました."
      ]
    ],
    "contrasts": [
      [
        "地図（ちず）",
        "三日月（みかづき）",
        "ず và づ thường cùng âm Tokyo, khác chính tả."
      ],
      [
        "時間（じかん）",
        "鼻血（はなぢ）",
        "じ thông thường; ぢ do 血 ghép sau 鼻."
      ]
    ],
    "practice": [
      "Chia ví dụ thành cột じ/ず và ぢ/づ.",
      "Tách 鼻＋血, 三日＋月, 手＋作り rồi viết từ ghép.",
      "Tra quy định về 縮む・続く và các biến thể được phép."
    ],
    "questions": [
      [
        "手作り viết kana nào?",
        [
          "てずくり",
          "てつくり",
          "てづくり"
        ],
        2,
        "つ đổi thành づ."
      ],
      [
        "縮む viết thế nào?",
        [
          "ちぢむ",
          "ちじむ",
          "しぢむ"
        ],
        0,
        "Lặp ち rồi đục hóa."
      ],
      [
        "地図 viết thế nào?",
        [
          "ちづ",
          "ちず",
          "ぢず"
        ],
        1,
        "ちず."
      ],
      [
        "いなずま／いなづま thế nào?",
        [
          "Chỉ づ đúng",
          "Cả hai hợp lệ; ず là dạng chính",
          "Cả hai sai"
        ],
        1,
        "Quy định cho phép hai dạng."
      ]
    ],
    "refs": []
  },
  "loanwords": {
    "source": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairai/",
    "rules": [
      "外来語 thích nghi âm gốc theo hệ mora Nhật: desk→デスク (デ・ス・ク), không giữ nguyên cụm phụ âm cuối tiếng Anh.",
      "Kana bổ sung nguyên âm để tách cụm hoặc thích nghi phụ âm cuối: ストレス・テスト・クラブ. Không tự bỏ nguyên âm ghi trong Katakana.",
      "Trường âm ー và âm ngắt ッ có thể đổi nghĩa: ビル／ビール, ベッド. Không tự thêm ッ cho mọi phụ âm đôi tiếng Anh.",
      "Tổ hợp ngoại lai: ファ・フィ・フェ・フォ, ティ・ディ, ウィ・ウェ・ウォ, シェ・ジェ・チェ, トゥ・ドゥ. Kana nhỏ ghép một mora; ティ khác テイ.",
      "Có biến thể cách viết: コンピューター／コンピュータ, バイオリン／ヴァイオリン. Học dạng thường gặp và nhận biết biến thể, không phán sai tùy tiện.",
      "Từ mượn có thể đổi nghĩa: マンション thường là chung cư/căn hộ, サービス có thể là dịch vụ hay ưu đãi. Học nghĩa theo tình huống Nhật."
    ],
    "examples": [
      [
        "デスク",
        "デスク",
        "Bàn làm việc",
        "デ｜ス｜ク = 3."
      ],
      [
        "テスト",
        "テスト",
        "Bài kiểm tra",
        "テ｜ス｜ト = 3."
      ],
      [
        "ベッド",
        "ベッド",
        "Giường",
        "ベ｜ッ｜ド = 3."
      ],
      [
        "ベルト",
        "ベルト",
        "Thắt lưng, dây đai",
        "ベ｜ル｜ト."
      ],
      [
        "フォーク",
        "フォーク",
        "Nĩa",
        "フォ｜ー｜ク = 3."
      ],
      [
        "ディスク",
        "ディスク",
        "Đĩa, đĩa lưu trữ",
        "ディ｜ス｜ク = 3."
      ],
      [
        "ミーティング",
        "ミーティング",
        "Cuộc họp",
        "ミ｜ー｜ティ｜ン｜グ = 5."
      ],
      [
        "コンピューター",
        "コンピューター",
        "Máy tính",
        "コ｜ン｜ピュ｜ー｜タ｜ー = 6."
      ],
      [
        "マンションに住んでいます。",
        "マンションにすんでいます。",
        "Tôi đang sống ở chung cư.",
        "Nghĩa Nhật."
      ],
      [
        "カードで払います。",
        "カードではらいます。",
        "Tôi trả bằng thẻ.",
        "Giữ カ・ー・ド."
      ]
    ],
    "contrasts": [
      [
        "ビル",
        "ビール",
        "Tòa nhà và bia; thêm ー."
      ],
      [
        "ティ（1）",
        "テイ（2）",
        "ィ nhỏ kết hợp với テ; イ lớn là nhịp riêng."
      ]
    ],
    "practice": [
      "Tách mora デスク・フォーク・ミーティング.",
      "Đọc ビル／ビール, ベッド／ベルト, không bỏ ー hay ッ.",
      "Tra ba từ Katakana gặp ở công ty hay cửa hàng và đặt câu."
    ],
    "questions": [
      [
        "ミーティング có mấy mora?",
        [
          "5",
          "4",
          "6"
        ],
        0,
        "ミ｜ー｜ティ｜ン｜グ."
      ],
      [
        "ティ có mấy mora?",
        [
          "2",
          "1",
          "3"
        ],
        1,
        "Kana nhỏ ghép một mora."
      ],
      [
        "Giường viết thế nào?",
        [
          "ベルト",
          "ベド",
          "ベッド"
        ],
        2,
        "Có ッ."
      ],
      [
        "マンション thường nghĩa là gì?",
        [
          "Biệt thự theo tiếng Anh",
          "Chung cư/căn hộ",
          "Nhà ga"
        ],
        1,
        "Từ mượn có thể đổi nghĩa."
      ]
    ],
    "refs": []
  },
  "sound-calendar": {
    "source": "https://www.irodori.jpf.go.jp/en/starter/pdf.html",
    "rules": [
      "Tháng 1–12: いちがつ・にがつ・さんがつ・しがつ・ごがつ・ろくがつ・しちがつ・はちがつ・くがつ・じゅうがつ・じゅういちがつ・じゅうにがつ. Chú ý 4/7/9.",
      "Ngày 1–10: ついたち・ふつか・みっか・よっか・いつか・むいか・なのか・ようか・ここのか・とおか. Học theo nhóm, không suy từ số On.",
      "Ngày 11–31 thường số＋にち. Ngoại lệ 14 じゅうよっか, 20 はつか, 24 にじゅうよっか. 17/27 dùng しち, 19/29 dùng く trong mẫu thông dụng.",
      "何月何日（なんがつなんにち） hỏi ngày tháng; 何曜日（なんようび） hỏi thứ. Nói năm→tháng→ngày.",
      "Ngày lịch và thời lượng: 一日（ついたち） là mùng một; 一日（いちにち） là một ngày. 二日 có thể là ngày 2 hoặc hai ngày; 二日間 nói rõ thời lượng. 一か月（いっかげつ） khác 一月（いちがつ）.",
      "Dùng に khi nói ngày diễn ra hành động: 四月一日に入社します。 Khi nêu lịch hẹn có thể dùng ～です: 会議は七月九日です。"
    ],
    "examples": [
      [
        "四月",
        "しがつ",
        "Tháng tư",
        "Không よんがつ."
      ],
      [
        "九月",
        "くがつ",
        "Tháng chín",
        "Không きゅうがつ trong mẫu thông dụng."
      ],
      [
        "二日",
        "ふつか",
        "Ngày 2; hai ngày",
        "Theo ngữ cảnh."
      ],
      [
        "八日",
        "ようか",
        "Ngày 8",
        "Khác 八月 はちがつ."
      ],
      [
        "十日",
        "とおか",
        "Ngày 10",
        "Trường âm お."
      ],
      [
        "十七日",
        "じゅうしちにち",
        "Ngày 17",
        "しち＋にち."
      ],
      [
        "十九日",
        "じゅうくにち",
        "Ngày 19",
        "く＋にち."
      ],
      [
        "二十四日",
        "にじゅうよっか",
        "Ngày 24",
        "Ngoại lệ."
      ],
      [
        "一日",
        "いちにち",
        "Một ngày",
        "Thời lượng."
      ],
      [
        "一か月",
        "いっかげつ",
        "Một tháng",
        "Thời lượng."
      ],
      [
        "四月一日に入社します。",
        "しがつついたちににゅうしゃします。",
        "Tôi vào công ty ngày 1 tháng 4.",
        "Hai ngoại lệ liền nhau."
      ],
      [
        "二日間休みます。",
        "ふつかかんやすみます。",
        "Tôi nghỉ hai ngày.",
        "間 làm rõ thời lượng."
      ]
    ],
    "contrasts": [
      [
        "一日（ついたち）",
        "一日（いちにち）",
        "Mùng một và một ngày."
      ],
      [
        "一月（いちがつ）",
        "一か月（いっかげつ）",
        "Tháng 1 và thời lượng một tháng."
      ]
    ],
    "practice": [
      "Đọc 12 tháng rồi 1–10日 không nhìn romaji.",
      "Luyện 14,20,24,17,19,27,29; đọc cả tháng.",
      "Nói ngày sinh, lịch hẹn, số ngày nghỉ bằng câu."
    ],
    "questions": [
      [
        "Tháng 4 đọc thế nào?",
        [
          "よんがつ",
          "しがつ",
          "よつがつ"
        ],
        1,
        "四月 đọc しがつ."
      ],
      [
        "Ngày 19 đọc thế nào?",
        [
          "じゅうきゅうにち",
          "じゅうくか",
          "じゅうくにち"
        ],
        2,
        "じゅうくにち."
      ],
      [
        "一日休みます với nghĩa nghỉ một ngày đọc gì?",
        [
          "いちにち",
          "ついたち",
          "いっか"
        ],
        0,
        "Thời lượng một ngày."
      ],
      [
        "一か月 nghĩa gì?",
        [
          "Tháng 1",
          "Một tháng (thời lượng)",
          "Ngày đầu tháng"
        ],
        1,
        "か月 chỉ thời lượng."
      ]
    ],
    "refs": [
      [
        "Irodori · bài 12, âm thanh",
        "https://www.irodori.jpf.go.jp/en/starter/audio/lesson12.html"
      ]
    ]
  },
  "sound-people-time": {
    "source": "https://www.irodori.jpf.go.jp/en/starter/pdf.html",
    "rules": [
      "Đếm người: ひとり・ふたり・さんにん・よにん・ごにん・ろくにん・しちにん／ななにん・はちにん・きゅうにん・じゅうにん. Hỏi 何人（なんにん）.",
      "Giờ 1–12: いちじ・にじ・さんじ・よじ・ごじ・ろくじ・しちじ・はちじ・くじ・じゅうじ・じゅういちじ・じゅうにじ. Ngoại lệ 4/7/9; hỏi 何時（なんじ）.",
      "Phút 1–10: いっぷん・にふん・さんぷん・よんぷん・ごふん・ろっぷん・ななふん・はっぷん・きゅうふん・じゅっぷん／じっぷん. Hỏi 何分（なんぷん）.",
      "15分 じゅうごふん, 30分 さんじゅっぷん／さんじっぷん, 45分 よんじゅうごふん. 七時半 là 7 giờ rưỡi; 午前 AM, 午後 PM.",
      "四時（よじ） là mốc 4 giờ; 四時間（よじかん） là 4 tiếng. 十分 có thể đọc じゅっぷん／じっぷん (10 phút) hoặc じゅうぶん (đầy đủ).",
      "Lịch công việc: 九時から五時まで働きます。休憩は十分間です。 Dùng から／まで cho mốc thời gian, 間 cho thời lượng."
    ],
    "examples": [
      [
        "一人",
        "ひとり",
        "Một người",
        "Ngoại lệ."
      ],
      [
        "二人",
        "ふたり",
        "Hai người",
        "Ngoại lệ."
      ],
      [
        "七人",
        "しちにん／ななにん",
        "Bảy người",
        "Hai cách đọc."
      ],
      [
        "何人",
        "なんにん",
        "Bao nhiêu người",
        "Hỏi số người."
      ],
      [
        "七時",
        "しちじ",
        "7 giờ",
        "Mẫu thông dụng."
      ],
      [
        "九時",
        "くじ",
        "9 giờ",
        "Không きゅうじ."
      ],
      [
        "三分",
        "さんぷん",
        "3 phút",
        "ん＋p."
      ],
      [
        "四分",
        "よんぷん",
        "4 phút",
        "よん＋ぷん."
      ],
      [
        "八分",
        "はっぷん",
        "8 phút",
        "っ＋p."
      ],
      [
        "十五分",
        "じゅうごふん",
        "15 phút",
        "Kết thúc 5 → ごふん."
      ],
      [
        "午前七時半",
        "ごぜんしちじはん",
        "7 giờ rưỡi sáng",
        "午前 chỉ sáng."
      ],
      [
        "二人で来ました。",
        "ふたりできました。",
        "Hai người chúng tôi đã đến.",
        "二人で chỉ số người cùng làm."
      ],
      [
        "四時間働きます。",
        "よじかんはたらきます。",
        "Tôi làm việc bốn tiếng.",
        "時間 chỉ thời lượng."
      ]
    ],
    "contrasts": [
      [
        "四時（よじ）",
        "四時間（よじかん）",
        "Mốc giờ và thời lượng."
      ],
      [
        "十分（じゅっぷん／じっぷん）",
        "十分（じゅうぶん）",
        "Mười phút và đầy đủ."
      ]
    ],
    "practice": [
      "Đếm 1–10 người, trả lời 何人ですか.",
      "Đọc giờ 1–12, phút 1–10, chú ý っ/p.",
      "Nói giờ làm việc, giờ nghỉ và thời lượng bằng câu."
    ],
    "questions": [
      [
        "Bốn phút?",
        [
          "よんふん",
          "よんぷん",
          "しぷん"
        ],
        1,
        "四分 thông dụng よんぷん."
      ],
      [
        "Tám phút?",
        [
          "はちふん",
          "はちぷん",
          "はっぷん"
        ],
        2,
        "Có っ/p."
      ],
      [
        "Bốn tiếng?",
        [
          "よじかん",
          "よじ",
          "よんふん"
        ],
        0,
        "時間 là thời lượng."
      ],
      [
        "7 giờ rưỡi sáng?",
        [
          "ごごしちじはん",
          "ごぜんしちじはん",
          "ごぜんななふん"
        ],
        1,
        "午前七時半."
      ]
    ],
    "refs": [
      [
        "Irodori · bài 9, âm thanh",
        "https://www.irodori.jpf.go.jp/en/starter/audio/lesson09.html"
      ]
    ]
  },
  "sound-same-reading": {
    "source": "https://www.coelang.tufs.ac.jp/ja/en/pmod/practical/",
    "rules": [
      "同音異義語 là từ cùng cách đọc nhưng khác nghĩa, có thể khác chữ, trọng âm hoặc cả hai: かみ có 紙・髪・神.",
      "Dựa vào từ đi cùng: 紙を切る (cắt giấy), 髪を切る (cắt tóc), 神に祈る (cầu thần). Hai từ đầu cùng mẫu cao độ Tokyo; cần ngữ cảnh rộng.",
      "Đồng âm khác chữ khác với một mặt chữ nhiều cách đọc: 生物（せいぶつ） là sinh vật; 生物（なまもの） là đồ sống/tươi sống. Cách đọc theo nghĩa.",
      "Biến âm khi ghép: 学校 がっこう nhưng 学生 がくせい; 手紙 てがみ nhưng 手首 てくび; 一本 いっぽん nhưng 三本 さんぼん. Học từng từ.",
      "ん đồng hóa và i/u vô thanh hóa là ngữ âm: 新聞・散歩・好き・です. Chính tả không đổi theo cách nghe gần đúng.",
      "日本 có にほん・にっぽん, nhưng 日本語 thường にほんご; 日本銀行 にっぽんぎんこう. Tên riêng và từ ghép theo quy ước, không thay tùy ý."
    ],
    "examples": [
      [
        "紙を切ります。",
        "かみをきります。",
        "Tôi cắt giấy.",
        "紙 đọc かみ."
      ],
      [
        "髪を切りました。",
        "かみをきりました。",
        "Tôi đã cắt tóc.",
        "Cùng かみ, cần ngữ cảnh."
      ],
      [
        "神に祈ります。",
        "かみにいのります。",
        "Tôi cầu nguyện thần linh.",
        "神 cũng かみ."
      ],
      [
        "橋を渡ります。",
        "はしをわたります。",
        "Tôi đi qua cầu.",
        "渡る gợi nghĩa 橋."
      ],
      [
        "箸で食べます。",
        "はしでたべます。",
        "Tôi ăn bằng đũa.",
        "で chỉ công cụ."
      ],
      [
        "生物",
        "せいぶつ",
        "Sinh vật",
        "Nghĩa sinh học."
      ],
      [
        "生物",
        "なまもの",
        "Đồ sống/tươi sống",
        "Nghĩa thực phẩm."
      ],
      [
        "日本語を勉強しています。",
        "にほんごをべんきょうしています。",
        "Tôi đang học tiếng Nhật.",
        "日本語 đọc にほんご."
      ],
      [
        "日本銀行",
        "にっぽんぎんこう",
        "Ngân hàng Trung ương Nhật Bản",
        "Tên gọi quy ước."
      ],
      [
        "手紙を出しました。",
        "てがみをだしました。",
        "Tôi đã gửi thư.",
        "かみ→がみ."
      ]
    ],
    "contrasts": [
      [
        "紙／髪／神（かみ）",
        "生物（せいぶつ／なまもの）",
        "Nhiều chữ cùng âm và một mặt chữ nhiều cách đọc."
      ],
      [
        "新聞（しんぶん）",
        "学校（がっこう）",
        "Đồng hóa ん giữ chính tả; 学校 có cách đọc từ với っ."
      ]
    ],
    "practice": [
      "Che chữ Kanji trong câu 紙・髪・神 và chọn nghĩa theo ngữ cảnh.",
      "Tra 生物, 日本語, 日本銀行; ghi cách đọc cùng nghĩa.",
      "Phân loại てがみ・がっこう・しんぶん・すき theo bốn hiện tượng đã học."
    ],
    "questions": [
      [
        "はしをわたる thường là gì?",
        [
          "箸を渡る",
          "橋を渡る",
          "端で食べる"
        ],
        1,
        "Đi qua cầu: 橋."
      ],
      [
        "生物 nghĩa đồ sống đọc thế nào?",
        [
          "せいぶつ",
          "いきぶつ",
          "なまもの"
        ],
        2,
        "なまもの chỉ thực phẩm sống/tươi."
      ],
      [
        "日本語 đọc thông dụng?",
        [
          "にほんご",
          "にっぽんご",
          "にちほんご"
        ],
        0,
        "Học cách đọc theo từ."
      ],
      [
        "新聞 có hiện tượng gì?",
        [
          "Đổi ぶ thành ぷ",
          "ん đồng hóa theo môi, giữ chữ",
          "Thêm っ"
        ],
        1,
        "ん gần m trước b."
      ]
    ],
    "refs": [
      [
        "Bank of Japan · tên 日本銀行",
        "https://www.boj.or.jp/about/education/oshiete/history/j02.htm"
      ],
      [
        "OJAD",
        "https://www.gavo.t.u-tokyo.ac.jp/ojad/vie/pages/home"
      ]
    ]
  }
};
export const soundDetailIds=Object.keys(details);
export function expandSoundLesson(l:FoundationLesson):FoundationLesson{
 const d=details[l.id];if(l.group!=="sound"||!d)return l;
 const seen=new Set(l.examples.map(e=>e.jp+"|"+e.kana));
 const examples=[...l.examples,...d.examples.filter(([jp,kana])=>{const k=jp+"|"+kana;if(seen.has(k))return false;seen.add(k);return true;}).map(([jp,kana,vi,note])=>({jp,kana,vi,note}))];
 return {...l,rules:d.rules,examples,questions:[...l.questions,...d.questions.map(([prompt,choices,answer,why])=>({prompt,choices,answer,why}))],soundContrasts:d.contrasts,practiceSteps:d.practice,source:d.source,references:[...d.refs.map(([label,url])=>({label,url})),...(l.references??[]).filter(r=>!d.refs.some(([,url])=>url===r.url))]};
}
