import type {FoundationLesson,FoundationExample,FoundationQuestion} from "./foundations";
type Card=FoundationExample&{parts?:string[]};
type Group={title:string;tip:string;existing:number[];rules:number[];extra:Card[]};
type Detail={intro:string;groups:Group[];questions:FoundationQuestion[];refs:{label:string;url:string}[]};
const details:Record<string,Detail>={
  "kanji-reading": {
    "intro": "On (音読み) là âm có nguồn gốc Hán được tiếp nhận vào tiếng Nhật; Kun (訓読み) gắn chữ với từ Nhật. Học cả từ và ngữ cảnh, không đoán âm chỉ từ số lượng chữ.",
    "groups": [
      {
        "title": "Một chữ, nhiều âm",
        "tip": "Từ điển thường ghi On bằng katakana, Kun bằng hiragana. Đối chiếu 山・食・生.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "登山",
            "kana": "とざん",
            "vi": "Leo núi",
            "note": "山 dùng On サン, ở đây đọc ざん."
          },
          {
            "jp": "食事",
            "kana": "しょくじ",
            "vi": "Bữa ăn; việc ăn",
            "note": "食 dùng On ショク."
          },
          {
            "jp": "食べる",
            "kana": "たべる",
            "vi": "Ăn",
            "note": "Kun; べる là okurigana."
          },
          {
            "jp": "学生",
            "kana": "がくせい",
            "vi": "Học sinh, sinh viên",
            "note": "生 dùng On セイ."
          },
          {
            "jp": "生きる",
            "kana": "いきる",
            "vi": "Sống",
            "note": "Kun いきる."
          },
          {
            "jp": "生まれる",
            "kana": "うまれる",
            "vi": "Được sinh ra",
            "note": "Kun khác: うまれる."
          }
        ]
      },
      {
        "title": "送り仮名 · okurigana",
        "tip": "Kana viết sau chữ giúp nhận diện từ và biến đổi ngữ pháp. Không phải mọi Kun đều có okurigana.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "読む",
            "kana": "よむ",
            "vi": "Đọc",
            "note": "む là okurigana."
          },
          {
            "jp": "読んだ",
            "kana": "よんだ",
            "vi": "Đã đọc",
            "note": "Kana đổi khi chia động từ."
          },
          {
            "jp": "高い",
            "kana": "たかい",
            "vi": "Cao; đắt",
            "note": "い là okurigana; 高く・高かった là dạng biến đổi."
          },
          {
            "jp": "高さ",
            "kana": "たかさ",
            "vi": "Độ cao",
            "note": "Danh từ, không phải quá khứ."
          },
          {
            "jp": "水",
            "kana": "みず",
            "vi": "Nước",
            "note": "Kun đứng riêng không có okurigana."
          },
          {
            "jp": "入口",
            "kana": "いりぐち",
            "vi": "Lối vào",
            "note": "入（いり）＋口（くち→ぐち）; 入口 là cách viết thông dụng không có okurigana. Không suy ra mọi từ ghép đều bỏ okurigana."
          }
        ]
      },
      {
        "title": "熟字訓 · đọc cả từ",
        "tip": "Ghi nhớ toàn tổ hợp, không chia kana tùy ý cho từng chữ.",
        "existing": [
          4
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "今日",
            "kana": "きょう",
            "vi": "Hôm nay",
            "note": "Đọc cả từ."
          },
          {
            "jp": "明日",
            "kana": "あした",
            "vi": "Ngày mai",
            "note": "Còn có あす・みょうにち tùy văn cảnh."
          },
          {
            "jp": "昨日",
            "kana": "きのう",
            "vi": "Hôm qua",
            "note": "さくじつ là cách đọc khác thường trang trọng hơn."
          },
          {
            "jp": "大人になりました。",
            "kana": "おとなになりました。",
            "vi": "Đã trưởng thành.",
            "note": "おとな là cách đọc cả từ."
          }
        ]
      },
      {
        "title": "Cạm bẫy âm Hán Việt",
        "tip": "Hán Việt giúp liên tưởng nghĩa, không xác định cách phát âm Nhật. Một chữ có thể có nhiều On hoặc thiếu một loại âm trong bảng thường dụng.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "電話",
            "kana": "でんわ",
            "vi": "Điện thoại",
            "note": "Học でんわ, không đọc theo Hán Việt."
          },
          {
            "jp": "行く",
            "kana": "いく",
            "vi": "Đi",
            "note": "Kun."
          },
          {
            "jp": "銀行",
            "kana": "ぎんこう",
            "vi": "Ngân hàng",
            "note": "行 đọc コウ."
          },
          {
            "jp": "行事",
            "kana": "ぎょうじ",
            "vi": "Sự kiện, hoạt động theo chương trình",
            "note": "行 đọc ギョウ."
          },
          {
            "jp": "駅",
            "kana": "えき",
            "vi": "Ga",
            "note": "Bảng thường dụng có On エキ, không có Kun trong bảng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "食べる và 食事 khác cách đọc 食 thế nào?",
        "choices": [
          "た・しょく",
          "しょく・た",
          "Cả hai là た"
        ],
        "answer": 0,
        "why": "食べる dùng Kun; 食事 dùng On."
      },
      {
        "prompt": "読んだ là dạng chia của từ nào?",
        "choices": [
          "読書",
          "読む",
          "読み方"
        ],
        "answer": 1,
        "why": "読む → 読んだ."
      },
      {
        "prompt": "Từ nào đọc cả tổ hợp?",
        "choices": [
          "電話（でんわ）",
          "銀行（ぎんこう）",
          "昨日（きのう）"
        ],
        "answer": 2,
        "why": "きのう là cách đọc cả 昨日."
      },
      {
        "prompt": "行事（ぎょうじ） cho thấy gì?",
        "choices": [
          "Một chữ có thể có nhiều On",
          "Mọi từ ghép dùng Kun",
          "Hán Việt quyết định âm Nhật"
        ],
        "answer": 0,
        "why": "行 có コウ và ギョウ."
      },
      {
        "prompt": "Kun bắt buộc có okurigana?",
        "choices": [
          "Có",
          "Không, 水（みず） là ví dụ",
          "Chỉ khi viết tên người"
        ],
        "answer": 1,
        "why": "Kun có thể đứng riêng."
      },
      {
        "prompt": "Đọc 大人になりました。",
        "choices": [
          "だいじんになりました",
          "おおひとになりました",
          "おとなになりました"
        ],
        "answer": 2,
        "why": "大人 khi nói người trưởng thành đọc おとな."
      }
    ],
    "refs": [
      {
        "label": "文化庁 · 音訓索引",
        "url": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/joyokanjisakuin/index.html"
      },
      {
        "label": "文化庁 · 送り仮名",
        "url": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/index.html"
      },
      {
        "label": "漢字ペディア · 熟字訓",
        "url": "https://www.kanjipedia.jp/include/popup_kotoba.html"
      },
      {
        "label": "漢字ペディア · định nghĩa 熟字訓",
        "url": "https://www.kanjipedia.jp/kotoba/0003212100"
      },
      {
        "label": "文化庁 · 送り仮名 通則6・通則7",
        "url": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/okurikana/honbun07.html"
      }
    ]
  },
  "compound-readings": {
    "intro": "Cách đọc thuộc về từ và nghĩa trong câu. Cùng mặt chữ có thể là nhiều từ khác nhau; tên riêng cần xác nhận với chính người hoặc tổ chức.",
    "groups": [
      {
        "title": "Quốc gia và tổ chức",
        "tip": "日本 có hai cách đọc. 日本銀行 tự gọi にっぽんぎんこう; luật không ấn định cách đọc.",
        "existing": [
          0,
          1,
          2
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "日本人",
            "kana": "にほんじん",
            "vi": "Người Nhật",
            "note": "Cách đọc thông dụng."
          },
          {
            "jp": "日本料理",
            "kana": "にほんりょうり",
            "vi": "Ẩm thực Nhật",
            "note": "Học theo từ thực tế."
          },
          {
            "jp": "日本語を勉強しています。",
            "kana": "にほんごをべんきょうしています。",
            "vi": "Tôi đang học tiếng Nhật.",
            "note": "Câu đời sống."
          }
        ]
      },
      {
        "title": "Cùng chữ, khác nghĩa",
        "tip": "Dựa vào từ đi kèm và chủ đề.",
        "existing": [
          3,
          4
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "人気の店",
            "kana": "にんきのみせ",
            "vi": "Cửa hàng được ưa chuộng",
            "note": "にんき là sự được yêu thích."
          },
          {
            "jp": "人気がない道",
            "kana": "ひとけがないみち",
            "vi": "Con đường vắng bóng người",
            "note": "ひとけ là dấu hiệu có người; にんきがない là không được ưa chuộng."
          },
          {
            "jp": "市場で魚を買う。",
            "kana": "いちばでさかなをかう。",
            "vi": "Mua cá ở chợ.",
            "note": "いちば chỉ chợ."
          },
          {
            "jp": "市場調査",
            "kana": "しじょうちょうさ",
            "vi": "Nghiên cứu thị trường",
            "note": "しじょう trong nghĩa kinh tế."
          }
        ]
      },
      {
        "title": "Ngày và thời lượng",
        "tip": "Cùng chữ 日 nhưng cách đọc phụ thuộc chức năng.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "一日",
            "kana": "ついたち",
            "vi": "Mùng một",
            "note": "Ngày đầu tháng."
          },
          {
            "jp": "一日",
            "kana": "いちにち",
            "vi": "Một ngày",
            "note": "Thời lượng."
          },
          {
            "jp": "二十日",
            "kana": "はつか",
            "vi": "Ngày hai mươi; hai mươi ngày",
            "note": "Nghĩa tùy ngữ cảnh."
          },
          {
            "jp": "四月一日",
            "kana": "しがつついたち",
            "vi": "Ngày 1 tháng 4",
            "note": "Tháng 4 đọc しがつ."
          },
          {
            "jp": "一日中働いた。",
            "kana": "いちにちじゅうはたらいた。",
            "vi": "Đã làm việc cả ngày.",
            "note": "一日中 là suốt ngày."
          }
        ]
      },
      {
        "title": "Tên riêng · xác nhận cách đọc",
        "tip": "Cùng chữ có thể đọc khác ở hai địa phương. Với tên người, hỏi trực tiếp.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "東京",
            "kana": "とうきょう",
            "vi": "Tokyo",
            "note": "Tên địa danh."
          },
          {
            "jp": "大阪",
            "kana": "おおさか",
            "vi": "Osaka",
            "note": "Tên địa danh."
          },
          {
            "jp": "日本橋",
            "kana": "にほんばし",
            "vi": "Nihonbashi, Tokyo",
            "note": "Tên khu vực Tokyo."
          },
          {
            "jp": "日本橋",
            "kana": "にっぽんばし",
            "vi": "Nipponbashi, Osaka",
            "note": "Tên khu vực Osaka."
          },
          {
            "jp": "お名前の読み方を教えていただけますか。",
            "kana": "おなまえのよみかたをおしえていただけますか。",
            "vi": "Anh/chị có thể cho tôi biết cách đọc tên của mình được không ạ?",
            "note": "Lời nhờ lịch sự; hỏi cách đọc tên, không đoán âm."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "一日 khi nghĩa mùng một đọc?",
        "choices": [
          "いちにち",
          "ついたち",
          "いちひ"
        ],
        "answer": 1,
        "why": "Ngày đầu tháng dùng ついたち."
      },
      {
        "prompt": "市場調査 đọc?",
        "choices": [
          "しじょうちょうさ",
          "いちばちょうさ",
          "いちじょうちょうさ"
        ],
        "answer": 0,
        "why": "Nghiên cứu thị trường dùng しじょう."
      },
      {
        "prompt": "ひとけがない道 nghĩa là?",
        "choices": [
          "Đường không được ưa chuộng",
          "Đường tắc",
          "Đường vắng bóng người"
        ],
        "answer": 2,
        "why": "ひとけ là dấu hiệu có người."
      },
      {
        "prompt": "Gặp tên người chưa biết đọc?",
        "choices": [
          "Hỏi cách đọc",
          "Chọn On bất kỳ",
          "Dùng âm Hán Việt"
        ],
        "answer": 0,
        "why": "Không đoán chắc tên riêng."
      },
      {
        "prompt": "一日中働いた nghĩa là?",
        "choices": [
          "Làm việc ngày mùng một",
          "Làm việc cả ngày",
          "Làm việc tháng một"
        ],
        "answer": 1,
        "why": "いちにちじゅう là suốt ngày."
      },
      {
        "prompt": "日本銀行 tự gọi?",
        "choices": [
          "Bắt buộc theo luật đọc にほん",
          "Chỉ được đọc にほん",
          "にっぽんぎんこう; luật không ấn định âm"
        ],
        "answer": 2,
        "why": "FAQ của ngân hàng xác nhận cách tự gọi."
      }
    ],
    "refs": [
      {
        "label": "日本銀行 · cách đọc",
        "url": "https://www.boj.or.jp/about/education/oshiete/history/j02.htm"
      },
      {
        "label": "漢字ペディア · tra từ",
        "url": "https://www.kanjipedia.jp/"
      },
      {
        "label": "文化庁 · 音訓索引",
        "url": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/joyokanjisakuin/index.html"
      },
      {
        "label": "大阪市 · 日本橋 にっぽんばし",
        "url": "https://www.city.osaka.lg.jp/naniwa/page/0000008866.html"
      },
      {
        "label": "漢字ペディア · 場 và hai cách đọc 市場",
        "url": "https://www.kanjipedia.jp/kanji/0003516000"
      },
      {
        "label": "文化庁 · 敬語の基本",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter2/detail.html"
      }
    ]
  },
  "kanji-shape": {
    "intro": "部首 là mục phân loại trong từ điển; 構成要素 là các phần tạo nên chữ. Học cấu trúc để nhận dạng, dùng sơ đồ nét thật để viết, phân biệt mẹo nhớ với lịch sử chữ.",
    "groups": [
      {
        "title": "部首 và cấu kiện",
        "tip": "Một chữ được xếp dưới một bộ trong hệ phân loại đang dùng, nhưng có thể có nhiều thành phần. Vị trí và hình dạng bộ có thể thay đổi.",
        "existing": [
          0,
          1,
          2,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "海",
            "kana": "うみ",
            "vi": "Biển",
            "note": "Bộ 水 dạng 氵; 毎 là phần còn lại.",
            "parts": [
              "氵",
              "毎"
            ]
          },
          {
            "jp": "花",
            "kana": "はな",
            "vi": "Hoa",
            "note": "Bộ 艸 dạng 艹; 化 là phần còn lại.",
            "parts": [
              "艹",
              "化"
            ]
          }
        ]
      },
      {
        "title": "形声 · gợi nghĩa và âm",
        "tip": "Một số chữ hình thanh có phần gợi nghĩa và phần gợi âm. Cùng phần âm không đảm bảo cùng âm hiện đại.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "清",
            "kana": "せい",
            "vi": "Thanh, trong sạch (On)",
            "note": "氵＋青; 清潔（せいけつ）: sạch sẽ.",
            "parts": [
              "氵",
              "青"
            ]
          },
          {
            "jp": "晴",
            "kana": "せい",
            "vi": "Trời quang (On)",
            "note": "日＋青; 晴天（せいてん）: trời quang.",
            "parts": [
              "日",
              "青"
            ]
          },
          {
            "jp": "情",
            "kana": "じょう",
            "vi": "Tình cảm (On)",
            "note": "忄＋青; 感情（かんじょう）: cảm xúc. Còn âm セイ như 風情（ふぜい）.",
            "parts": [
              "忄",
              "青"
            ]
          },
          {
            "jp": "青",
            "kana": "あお",
            "vi": "Màu xanh",
            "note": "青い（あおい） và 青年（せいねん） có âm khác."
          }
        ]
      },
      {
        "title": "筆順 · nguyên tắc và tỷ lệ",
        "tip": "Thường trên trước dưới, trái trước phải, ngang trước dọc giao nhau trong nhiều chữ, viết khung trước và đóng đáy sau. Có ngoại lệ.",
        "existing": [],
        "rules": [
          1,
          2
        ],
        "extra": [
          {
            "jp": "十",
            "kana": "じゅう",
            "vi": "Mười",
            "note": "Ngang trước, dọc sau."
          },
          {
            "jp": "川",
            "kana": "かわ",
            "vi": "Sông",
            "note": "Ba nét theo thứ tự trái sang phải."
          },
          {
            "jp": "三",
            "kana": "さん",
            "vi": "Ba",
            "note": "Ba nét ngang từ trên xuống."
          },
          {
            "jp": "田",
            "kana": "た",
            "vi": "Ruộng",
            "note": "Khép đáy cuối."
          },
          {
            "jp": "近い",
            "kana": "ちかい",
            "vi": "Gần",
            "note": "斤 viết trước, 辶 viết sau."
          },
          {
            "jp": "書く",
            "kana": "かく",
            "vi": "Viết",
            "note": "Tra sơ đồ nét thật, không suy từ font."
          }
        ]
      },
      {
        "title": "Chữ dễ nhầm",
        "tip": "So sánh chiều dài và số nét. Học cả từ ứng dụng.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "未",
            "kana": "み",
            "vi": "Chưa (On)",
            "note": "Nét ngang trên ngắn hơn nét ngang thứ hai. 未来（みらい）: tương lai."
          },
          {
            "jp": "末",
            "kana": "まつ",
            "vi": "Cuối (On)",
            "note": "Nét ngang trên dài hơn nét ngang thứ hai. 週末（しゅうまつ）: cuối tuần."
          },
          {
            "jp": "土",
            "kana": "つち",
            "vi": "Đất",
            "note": "Nét ngang dưới dài hơn. 土地（とち）: đất đai."
          },
          {
            "jp": "士",
            "kana": "し",
            "vi": "Sĩ (On)",
            "note": "Nét ngang trên dài hơn. 電気工事士（でんきこうじし）: thợ điện có chứng chỉ."
          },
          {
            "jp": "日",
            "kana": "ひ",
            "vi": "Ngày, mặt trời",
            "note": "Một nét ngang bên trong."
          },
          {
            "jp": "目",
            "kana": "め",
            "vi": "Mắt",
            "note": "Hai nét ngang bên trong. 目的（もくてき）: mục đích."
          }
        ]
      },
      {
        "title": "Ghi nhớ có căn cứ",
        "tip": "Mẹo nhớ là công cụ học, không tự bịa lịch sử hình thành.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "休憩",
            "kana": "きゅうけい",
            "vi": "Nghỉ giải lao",
            "note": "Có thể liên tưởng người và cây để nhớ 休; đây là mẹo học."
          },
          {
            "jp": "清潔",
            "kana": "せいけつ",
            "vi": "Sạch sẽ",
            "note": "Không suy nghĩa từ riêng bộ 水."
          },
          {
            "jp": "未完成",
            "kana": "みかんせい",
            "vi": "Chưa hoàn thành",
            "note": "未 là chưa."
          },
          {
            "jp": "週末",
            "kana": "しゅうまつ",
            "vi": "Cuối tuần",
            "note": "末 là cuối; luyện cùng 未."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Trong 語, bộ thủ là?",
        "choices": [
          "言",
          "吾",
          "口"
        ],
        "answer": 0,
        "why": "言 là bộ phân loại."
      },
      {
        "prompt": "清・晴・情 có 青. Kết luận đúng?",
        "choices": [
          "Luôn đọc せい",
          "Phần gợi âm không đảm bảo cùng âm hiện đại",
          "Cùng bộ 青"
        ],
        "answer": 1,
        "why": "情 đọc ジョウ trong 感情."
      },
      {
        "prompt": "未来 dùng chữ nào?",
        "choices": [
          "末",
          "木",
          "未"
        ],
        "answer": 2,
        "why": "未 là chưa."
      },
      {
        "prompt": "Nét ngang dưới dài hơn?",
        "choices": [
          "土",
          "士",
          "十"
        ],
        "answer": 0,
        "why": "土 có nét dưới dài hơn."
      },
      {
        "prompt": "近 viết phần nào cuối?",
        "choices": [
          "斤",
          "辶",
          "Cả hai cùng lúc"
        ],
        "answer": 1,
        "why": "辶 viết sau 斤."
      },
      {
        "prompt": "Font in khác chữ viết tay, làm gì?",
        "choices": [
          "Tự thêm nét theo font",
          "Mọi nét khác đều sai",
          "Đối chiếu sơ đồ nét và mẫu tay đáng tin"
        ],
        "answer": 2,
        "why": "Font và chữ viết tay có thể khác về hình thức."
      }
    ],
    "refs": [
      {
        "label": "漢字ペディア · 部首 và cấu tạo",
        "url": "https://www.kanjipedia.jp/include/popup_kanji.html"
      },
      {
        "label": "漢字ペディア · 清",
        "url": "https://www.kanjipedia.jp/kanji/0003887800"
      },
      {
        "label": "漢字ペディア · 晴",
        "url": "https://www.kanjipedia.jp/kanji/0003900400"
      },
      {
        "label": "漢字ペディア · 情",
        "url": "https://www.kanjipedia.jp/kanji/0003510400"
      },
      {
        "label": "漢字ペディア · 未",
        "url": "https://www.kanjipedia.jp/kanji/0006595900"
      },
      {
        "label": "漢字ペディア · 末",
        "url": "https://www.kanjipedia.jp/kanji/0006556900"
      },
      {
        "label": "文化庁 · mẫu chữ viết tay",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/joyokanjihyo_sakuin/"
      },
      {
        "label": "漢字ペディア · 休",
        "url": "https://www.kanjipedia.jp/kanji/0001375100/"
      },
      {
        "label": "漢字ペディア · bộ thủ và phân loại",
        "url": "https://www.kanjipedia.jp/include/popup_bushu.html"
      }
    ]
  },
  "compound-patterns": {
    "intro": "Nhận diện bốn kiểu ghép On/Kun để tra từ nhanh hơn, nhưng phải nhớ cách đọc cả từ. Biến âm không đổi bản chất On/Kun.",
    "groups": [
      {
        "title": "音＋音 · On–On",
        "tip": "Từ gốc Hán thường dùng On. Âm có thể biến đổi khi ghép.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "学校",
            "kana": "がっこう",
            "vi": "Trường học",
            "note": "ガク＋コウ; âm ngắt っ."
          },
          {
            "jp": "学生",
            "kana": "がくせい",
            "vi": "Học sinh, sinh viên",
            "note": "ガク＋セイ; không có âm ngắt."
          },
          {
            "jp": "電車",
            "kana": "でんしゃ",
            "vi": "Tàu điện",
            "note": "デン＋シャ."
          },
          {
            "jp": "安全",
            "kana": "あんぜん",
            "vi": "An toàn",
            "note": "アン＋ゼン."
          }
        ]
      },
      {
        "title": "訓＋訓 · Kun–Kun",
        "tip": "Có thể có hoặc không có biến âm đục.",
        "existing": [
          1
        ],
        "rules": [],
        "extra": [
          {
            "jp": "手紙",
            "kana": "てがみ",
            "vi": "Thư",
            "note": "て＋かみ → がみ."
          },
          {
            "jp": "花火",
            "kana": "はなび",
            "vi": "Pháo hoa",
            "note": "はな＋ひ → び."
          },
          {
            "jp": "雨水",
            "kana": "あまみず",
            "vi": "Nước mưa",
            "note": "あま là dạng ghép của あめ."
          },
          {
            "jp": "山道を歩く。",
            "kana": "やまみちをあるく。",
            "vi": "Đi bộ trên đường núi.",
            "note": "みち không biến âm."
          }
        ]
      },
      {
        "title": "重箱読み · On＋Kun",
        "tip": "重箱 minh họa kiểu này; biến âm đục không biến Kun thành On.",
        "existing": [
          2,
          4
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "番組",
            "kana": "ばんぐみ",
            "vi": "Chương trình TV, phát thanh",
            "note": "バン＋くみ → ぐみ."
          },
          {
            "jp": "本棚",
            "kana": "ほんだな",
            "vi": "Kệ sách",
            "note": "ホン＋たな → だな."
          },
          {
            "jp": "台所で料理する。",
            "kana": "だいどころでりょうりする。",
            "vi": "Nấu ăn trong bếp.",
            "note": "だい＋ところ → どころ."
          }
        ]
      },
      {
        "title": "湯桶読み · Kun＋On",
        "tip": "Kiểu ngược với 重箱.",
        "existing": [
          3
        ],
        "rules": [],
        "extra": [
          {
            "jp": "手本",
            "kana": "てほん",
            "vi": "Mẫu để noi theo",
            "note": "て＋ホン."
          },
          {
            "jp": "場所",
            "kana": "ばしょ",
            "vi": "Địa điểm",
            "note": "ば＋ショ."
          },
          {
            "jp": "夕刊",
            "kana": "ゆうかん",
            "vi": "Báo buổi chiều",
            "note": "ゆう＋カン."
          }
        ]
      },
      {
        "title": "Ngoại lệ · không ép chia âm",
        "tip": "熟字訓 đọc cả tổ hợp. Tra toàn từ thay vì biến đổi máy móc.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "今日",
            "kana": "きょう",
            "vi": "Hôm nay",
            "note": "Không phân きょ・う thành On/Kun từng chữ."
          },
          {
            "jp": "大人",
            "kana": "おとな",
            "vi": "Người lớn",
            "note": "Cách đọc toàn từ."
          },
          {
            "jp": "日記",
            "kana": "にっき",
            "vi": "Nhật ký",
            "note": "ニチ＋キ → にっき."
          },
          {
            "jp": "日曜日",
            "kana": "にちようび",
            "vi": "Chủ nhật",
            "note": "Không có っ; cuối từ 日 đọc び."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "本棚 thuộc kiểu?",
        "choices": [
          "On–Kun",
          "Kun–On",
          "Kun–Kun"
        ],
        "answer": 0,
        "why": "ホン＋たな → だな."
      },
      {
        "prompt": "場所 thuộc kiểu?",
        "choices": [
          "On–On",
          "Kun–On",
          "On–Kun"
        ],
        "answer": 1,
        "why": "ば là Kun, ショ là On."
      },
      {
        "prompt": "花火 thuộc kiểu?",
        "choices": [
          "On–On",
          "On–Kun",
          "Kun–Kun"
        ],
        "answer": 2,
        "why": "はな＋ひ; び vẫn là Kun."
      },
      {
        "prompt": "学校 và 学生 dùng âm nào của 学?",
        "choices": [
          "On ガク; 学校 có âm ngắt",
          "Kun まなぶ",
          "Hai âm không liên quan"
        ],
        "answer": 0,
        "why": "ガク＋コウ → がっこう, ガク＋セイ giữ がく."
      },
      {
        "prompt": "手本 thuộc kiểu?",
        "choices": [
          "On–Kun",
          "Kun–On",
          "On–On"
        ],
        "answer": 1,
        "why": "て là Kun, ホン là On."
      },
      {
        "prompt": "今日（きょう） xếp thế nào?",
        "choices": [
          "Bắt buộc On–Kun",
          "Bắt buộc Kun–Kun theo từng mora",
          "Cách đọc toàn từ"
        ],
        "answer": 2,
        "why": "熟字訓 không phân tách theo âm từng chữ."
      }
    ],
    "refs": [
      {
        "label": "漢字ペディア · 重箱",
        "url": "https://www.kanjipedia.jp/kotoba/0003179100"
      },
      {
        "label": "漢字ペディア · 湯桶読み",
        "url": "https://www.kanjipedia.jp/kotoba/0005203400"
      },
      {
        "label": "文化庁 · 音訓索引",
        "url": "https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/joyokanjisakuin/index.html"
      }
    ]
  }
};
const shapeParts:Record<string,string[]>={"休む":["亻","木"],"林":["木","木"],"国":["囗","玉"],"語":["言","吾"]};
export const kanjiVisualIds=Object.keys(details);
export function expandKanjiLesson(lesson:FoundationLesson):FoundationLesson{
 const d=details[lesson.id];if(lesson.group!=="kanji"||!d)return lesson;
 const extras=d.groups.flatMap(g=>g.extra.map(({jp,kana,vi,note})=>({jp,kana,vi,note})));
 const examples=lesson.examples.map(x=>lesson.id==="compound-readings"&&x.jp==="日本銀行"?{...x,note:"Cách ngân hàng tự dùng; pháp luật không ấn định cách đọc."}:lesson.id==="kanji-shape"&&x.jp==="休む"?{...x,note:"Bộ 人 dạng 亻; 木 là thành phần khác."}:lesson.id==="kanji-shape"&&x.jp==="林"?{...x,note:"Bộ 木; hai 木 trong cấu tạo."}:lesson.id==="kanji-shape"&&x.jp==="国"?{...x,note:"Bộ 囗 (くにがまえ), không phải 口; khép đáy sau phần trong."}:x);
 return {...lesson,examples:[...examples,...extras],questions:[...lesson.questions,...d.questions],references:[...new Map([...(lesson.references??[]),...d.refs].map(r=>[r.url,r])).values()]};
}
export function kanjiVisualLayout(lesson:FoundationLesson){
 const d=details[lesson.id];if(lesson.group!=="kanji"||!d)return null;
 let next=d.groups.reduce((n,g)=>n+g.existing.length,0);
 const groups=d.groups.map(g=>({...g,cards:[...g.existing.map(i=>({...lesson.examples[i],sourceIndex:i,parts:lesson.id==="kanji-shape"?shapeParts[lesson.examples[i].jp]:undefined})),...g.extra.map(x=>({...x,sourceIndex:next++}))]}));
 return {intro:d.intro,groups};
}
export const kanjiPracticeCharacters=["休","林","国","語","清","晴","情","十","川","三","田","近","未","末","土","士","日","目"] as const;

export type KanjiRubyPart=readonly [text:string,reading?:string];
// Curated mixed-script spans; never infer a reading from character count.
const mixedRuby:Record<string,readonly KanjiRubyPart[]>={
  "食べる": [
    [
      "食",
      "た"
    ],
    [
      "べる"
    ]
  ],
  "生きる": [
    [
      "生",
      "い"
    ],
    [
      "きる"
    ]
  ],
  "生まれる": [
    [
      "生",
      "う"
    ],
    [
      "まれる"
    ]
  ],
  "読む": [
    [
      "読",
      "よ"
    ],
    [
      "む"
    ]
  ],
  "読んだ": [
    [
      "読",
      "よ"
    ],
    [
      "んだ"
    ]
  ],
  "高い": [
    [
      "高",
      "たか"
    ],
    [
      "い"
    ]
  ],
  "高さ": [
    [
      "高",
      "たか"
    ],
    [
      "さ"
    ]
  ],
  "大人になりました。": [
    [
      "大人",
      "おとな"
    ],
    [
      "になりました。"
    ]
  ],
  "行く": [
    [
      "行",
      "い"
    ],
    [
      "く"
    ]
  ],
  "日本語を勉強しています。": [
    [
      "日本語",
      "にほんご"
    ],
    [
      "を"
    ],
    [
      "勉強",
      "べんきょう"
    ],
    [
      "しています。"
    ]
  ],
  "人気の店": [
    [
      "人気",
      "にんき"
    ],
    [
      "の"
    ],
    [
      "店",
      "みせ"
    ]
  ],
  "人気がない道": [
    [
      "人気",
      "ひとけ"
    ],
    [
      "がない"
    ],
    [
      "道",
      "みち"
    ]
  ],
  "市場で魚を買う。": [
    [
      "市場",
      "いちば"
    ],
    [
      "で"
    ],
    [
      "魚",
      "さかな"
    ],
    [
      "を"
    ],
    [
      "買",
      "か"
    ],
    [
      "う。"
    ]
  ],
  "四月一日": [
    [
      "四月",
      "しがつ"
    ],
    [
      "一日",
      "ついたち"
    ]
  ],
  "一日中働いた。": [
    [
      "一日中",
      "いちにちじゅう"
    ],
    [
      "働",
      "はたら"
    ],
    [
      "いた。"
    ]
  ],
  "休む": [
    [
      "休",
      "やす"
    ],
    [
      "む"
    ]
  ],
  "近い": [
    [
      "近",
      "ちか"
    ],
    [
      "い"
    ]
  ],
  "書く": [
    [
      "書",
      "か"
    ],
    [
      "く"
    ]
  ],
  "山道を歩く。": [
    [
      "山道",
      "やまみち"
    ],
    [
      "を"
    ],
    [
      "歩",
      "ある"
    ],
    [
      "く。"
    ]
  ],
  "台所で料理する。": [
    [
      "台所",
      "だいどころ"
    ],
    [
      "で"
    ],
    [
      "料理",
      "りょうり"
    ],
    [
      "する。"
    ]
  ],
  "お名前の読み方を教えていただけますか。": [
    [
      "お"
    ],
    [
      "名前",
      "なまえ"
    ],
    [
      "の"
    ],
    [
      "読",
      "よ"
    ],
    [
      "み"
    ],
    [
      "方",
      "かた"
    ],
    [
      "を"
    ],
    [
      "教",
      "おし"
    ],
    [
      "えていただけますか。"
    ]
  ]
};
export function kanjiRuby(jp:string,kana:string):readonly KanjiRubyPart[]|null{
 const parts=mixedRuby[jp]??(/^[\p{Script=Han}]+$/u.test(jp)?[[jp,kana] as const]:null);
 if(!parts||parts.map(p=>p[0]).join("")!==jp||parts.map(p=>p[1]??p[0]).join("")!==kana)return null;
 return parts;
}
