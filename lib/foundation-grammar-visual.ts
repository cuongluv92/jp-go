import type {FoundationLesson,FoundationExample,FoundationQuestion} from "./foundations";
type Group={title:string;tip:string;existing:number[];rules:number[];extra:FoundationExample[]};
type Detail={intro:string;groups:Group[];questions:FoundationQuestion[];refs:{label:string;url:string}[]};
const details:Record<string,Detail>={
  "transitivity": {
    "intro": "Nhìn vai trò của danh từ trước khi chọn động từ: vật thay đổi trạng thái thường đi với が, vật bị tác động thường đi với を. Không suy từ việc có người gây ra hay không.",
    "groups": [
      {
        "title": "が mở · を mở",
        "tip": "Cùng sự kiện nhưng góc nhìn khác. Cặp 開く／開ける và 消える／消す.",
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
            "jp": "自動ドアが開きます。",
            "kana": "じどうドアがあきます。",
            "vi": "Cửa tự động mở.",
            "note": "Chủ thể là cửa, không nêu người mở."
          },
          {
            "jp": "係員がドアを開けます。",
            "kana": "かかりいんがドアをあけます。",
            "vi": "Nhân viên mở cửa.",
            "note": "Người thực hiện が; đối tượng を."
          }
        ]
      },
      {
        "title": "ている · てある",
        "tip": "Một bên nêu trạng thái, bên kia thường cho thấy kết quả do ai đó chủ động chuẩn bị.",
        "existing": [
          4,
          5
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "窓が閉まっています。",
            "kana": "まどがしまっています。",
            "vi": "Cửa sổ đang đóng.",
            "note": "Trạng thái; không biết ai đóng."
          },
          {
            "jp": "窓が閉めてあります。",
            "kana": "まどがしめてあります。",
            "vi": "Cửa sổ đã được đóng sẵn.",
            "note": "Nêu trạng thái do đóng có chủ ý."
          },
          {
            "jp": "資料を印刷してあります。",
            "kana": "しりょうをいんさつしてあります。",
            "vi": "Tài liệu đã được in sẵn.",
            "note": "を＋てある nhấn việc chuẩn bị đã hoàn tất."
          }
        ]
      },
      {
        "title": "Không đoán theo trợ từ hoặc đuôi chữ",
        "tip": "を có thể đánh dấu lối đi, nơi rời khỏi; không phải cứ thấy を là tha động từ.",
        "existing": [],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "公園を散歩します。",
            "kana": "こうえんをさんぽします。",
            "vi": "Đi dạo trong công viên.",
            "note": "を chỉ tuyến/không gian di chuyển."
          },
          {
            "jp": "家を出ます。",
            "kana": "いえをでます。",
            "vi": "Rời nhà.",
            "note": "を chỉ nơi rời khỏi; 出る là tự động từ."
          },
          {
            "jp": "電車が止まりました。",
            "kana": "でんしゃがとまりました。",
            "vi": "Tàu đã dừng.",
            "note": "Không kết luận tàu tự dừng hay người lái dừng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Cửa sổ được ai đó đóng sẵn: 窓が（　）。",
        "choices": [
          "閉まってあります",
          "閉めてあります",
          "閉めています"
        ],
        "answer": 1,
        "why": "閉める là tha động từ; ～てある chỉ trạng thái chuẩn bị."
      },
      {
        "prompt": "家を出る: を làm gì?",
        "choices": [
          "Nơi rời khỏi",
          "Vật bị phá hỏng",
          "Thời gian"
        ],
        "answer": 0,
        "why": "出る là tự động từ chỉ rời một nơi."
      },
      {
        "prompt": "係員がドアを開ける: chủ thể?",
        "choices": [
          "ドア",
          "開ける",
          "係員"
        ],
        "answer": 2,
        "why": "係員 là người thực hiện."
      },
      {
        "prompt": "電車が止まった có khẳng định không ai tác động?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
        "why": "Câu chỉ thông báo sự kiện tàu dừng."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 046",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/046.html"
      },
      {
        "label": "TUFS · 日本語文法 053",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      }
    ]
  },
  "verb-pairs": {
    "intro": "Học theo cặp cùng ngữ cảnh, không học danh sách đuôi máy móc. Trước hết xác định đang thông báo hiện tượng hay mô tả ai làm gì.",
    "groups": [
      {
        "title": "Bắt đầu · kết thúc · dừng",
        "tip": "Một câu nói sự việc, câu kia nói người điều khiển sự việc.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "授業が終わりました。",
            "kana": "じゅぎょうがおわりました。",
            "vi": "Tiết học đã kết thúc.",
            "note": "終わる: sự việc kết thúc."
          },
          {
            "jp": "今日はここで授業を終えます。",
            "kana": "きょうはここでじゅぎょうをおえます。",
            "vi": "Hôm nay kết thúc tiết học tại đây.",
            "note": "終える: chủ động kết thúc."
          },
          {
            "jp": "機械が止まりました。",
            "kana": "きかいがとまりました。",
            "vi": "Máy đã dừng.",
            "note": "止まる."
          },
          {
            "jp": "機械を止めます。",
            "kana": "きかいをとめます。",
            "vi": "Tôi sẽ dừng máy.",
            "note": "止める."
          }
        ]
      },
      {
        "title": "Hỏng · rơi",
        "tip": "Người gây ra có thể vô ý. Tha động từ không luôn đồng nghĩa cố ý.",
        "existing": [
          2,
          3,
          4,
          5
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "コップが割れました。",
            "kana": "コップがわれました。",
            "vi": "Cốc đã vỡ.",
            "note": "割れる: vật thay đổi trạng thái."
          },
          {
            "jp": "コップを割ってしまいました。",
            "kana": "コップをわってしまいました。",
            "vi": "Tôi lỡ làm vỡ cốc.",
            "note": "割る; てしまう biểu thị tiếc nuối trong câu."
          }
        ]
      },
      {
        "title": "Ra vào · gắn tháo",
        "tip": "Dùng các cặp với đúng đối tượng; tự động từ không nói rõ nguyên nhân.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "鍵がかかっています。",
            "kana": "かぎがかかっています。",
            "vi": "Cửa đang khóa.",
            "note": "鍵がかかる: trạng thái."
          },
          {
            "jp": "鍵をかけてください。",
            "kana": "かぎをかけてください。",
            "vi": "Hãy khóa cửa.",
            "note": "鍵をかける: thao tác."
          },
          {
            "jp": "荷物を車に入れます。",
            "kana": "にもつをくるまにいれます。",
            "vi": "Cho hành lý vào xe.",
            "note": "入れる nhận đối tượng."
          },
          {
            "jp": "荷物が車に入っています。",
            "kana": "にもつがくるまにはいっています。",
            "vi": "Hành lý đang ở trong xe.",
            "note": "入る mô tả trạng thái kết quả."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Cốc đã vỡ: コップが（　）。",
        "choices": [
          "割りました",
          "割れました",
          "割らせました"
        ],
        "answer": 1,
        "why": "割れる là tự động từ."
      },
      {
        "prompt": "Hãy khóa cửa:",
        "choices": [
          "鍵をかけてください",
          "鍵がかけてください",
          "鍵をかかってください"
        ],
        "answer": 0,
        "why": "かける nhận đối tượng 鍵."
      },
      {
        "prompt": "Đã lỡ làm vỡ cốc:",
        "choices": [
          "コップが割る",
          "コップを割れる",
          "コップを割ってしまった"
        ],
        "answer": 2,
        "why": "割る là tha động từ; ～てしまった trong câu có sắc thái tiếc."
      },
      {
        "prompt": "荷物を車に（　）。 Cho hành lý vào xe.",
        "choices": [
          "入ります",
          "入れます",
          "入りました"
        ],
        "answer": 1,
        "why": "入れる là tha động từ."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 053",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 日本語文法 046",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/046.html"
      }
    ]
  },
  "verbs": {
    "intro": "Chọn nhóm trước rồi chia thể. Học bằng đối chiếu các đuôi và ngoại lệ; dùng bảng chia động từ tương tác của app để tự kiểm.",
    "groups": [
      {
        "title": "Nhóm 1 · 五段動詞",
        "tip": "ます chuyển hàng i; ない chuyển hàng a, riêng う→わ. Thể て／た có nhiều quy tắc theo đuôi.",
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
            "jp": "買う → 買わない → 買って",
            "kana": "かう → かわない → かって",
            "vi": "Mua → không mua → thể te",
            "note": "う→わ ở phủ định; う→って ở thể te."
          },
          {
            "jp": "泳ぐ → 泳いで → 泳いだ",
            "kana": "およぐ → およいで → およいだ",
            "vi": "Bơi → thể te → thể ta",
            "note": "ぐ→いで／いだ."
          },
          {
            "jp": "話す → 話して → 話した",
            "kana": "はなす → はなして → はなした",
            "vi": "Nói → thể te → thể ta",
            "note": "す→して／した."
          }
        ]
      },
      {
        "title": "Nhóm 2 · 一段動詞",
        "tip": "Bỏ る và thêm đuôi; phân biệt âm cuối giống nhóm 1.",
        "existing": [
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "見る → 見ない → 見て",
            "kana": "みる → みない → みて",
            "vi": "Nhìn → không nhìn → thể te",
            "note": "Nhóm 2."
          },
          {
            "jp": "起きる → 起きます",
            "kana": "おきる → おきます",
            "vi": "Thức dậy → dạng lịch sự",
            "note": "Nhóm 2."
          },
          {
            "jp": "走る → 走らない → 走って",
            "kana": "はしる → はしらない → はしって",
            "vi": "Chạy → không chạy → thể te",
            "note": "Dù kết thúc いる, vẫn nhóm 1."
          }
        ]
      },
      {
        "title": "Nhóm 3 và ngoại lệ",
        "tip": "する và 来る chia bất quy tắc; 行く là nhóm 1 nhưng thể te ngoại lệ.",
        "existing": [
          4
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "する → しない → して",
            "kana": "する → しない → して",
            "vi": "Làm → không làm → thể te",
            "note": "Nhóm 3."
          },
          {
            "jp": "来る → 来ます → 来て",
            "kana": "くる → きます → きて",
            "vi": "Đến → dạng lịch sự → thể te",
            "note": "Cách đọc 来 thay đổi."
          },
          {
            "jp": "行く → 行って → 行った",
            "kana": "いく → いって → いった",
            "vi": "Đi → thể te → thể ta",
            "note": "Ngoại lệ 行く."
          },
          {
            "jp": "ある → ない",
            "kana": "ある → ない",
            "vi": "Có → không có",
            "note": "Phủ định đặc biệt."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "買う ở thể ない?",
        "choices": [
          "買あない",
          "買わない",
          "買いない"
        ],
        "answer": 1,
        "why": "う chuyển thành わ."
      },
      {
        "prompt": "走る ở thể て?",
        "choices": [
          "走って",
          "走て",
          "走りて"
        ],
        "answer": 0,
        "why": "走る nhóm 1; る→って."
      },
      {
        "prompt": "泳ぐ ở thể た?",
        "choices": [
          "泳った",
          "泳いた",
          "泳いだ"
        ],
        "answer": 2,
        "why": "ぐ→いだ."
      },
      {
        "prompt": "来ます đọc thế nào?",
        "choices": [
          "こます",
          "きます",
          "くます"
        ],
        "answer": 1,
        "why": "来る là bất quy tắc."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 039",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/039.html"
      },
      {
        "label": "TUFS · 日本語文法 043",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/043.html"
      }
    ]
  },
  "adjectives": {
    "intro": "Tính từ い tự chia; tính từ な cần dạng liên kết phù hợp. Không nhận diện chỉ bằng âm cuối i.",
    "groups": [
      {
        "title": "い形容詞",
        "tip": "Tự biến đổi đuôi い thành くない／かった／くて; đứng trước danh từ không thêm な.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "高い山",
            "kana": "たかいやま",
            "vi": "Núi cao",
            "note": "い nối trực tiếp danh từ."
          },
          {
            "jp": "昨日は寒かったです。",
            "kana": "きのうはさむかったです。",
            "vi": "Hôm qua trời lạnh.",
            "note": "Quá khứ tính từ い."
          },
          {
            "jp": "安くておいしいです。",
            "kana": "やすくておいしいです。",
            "vi": "Rẻ và ngon.",
            "note": "くて nối hai tính chất."
          }
        ]
      },
      {
        "title": "な形容詞",
        "tip": "Trước danh từ dùng な, kết thúc câu thường dùng です／だ, khi nối dùng で.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "便利な駅",
            "kana": "べんりなえき",
            "vi": "Ga thuận tiện",
            "note": "な trước danh từ."
          },
          {
            "jp": "この辺は静かではありません。",
            "kana": "このへんはしずかではありません。",
            "vi": "Khu vực này không yên tĩnh.",
            "note": "Phủ định lịch sự."
          },
          {
            "jp": "部屋は広くて静かです。",
            "kana": "へやはひろくてしずかです。",
            "vi": "Phòng rộng và yên tĩnh.",
            "note": "い＋くて; な ở cuối dùng です."
          }
        ]
      },
      {
        "title": "Ngoại lệ · いい và きれい",
        "tip": "いい biến đổi bằng よ; きれい・嫌い là tính từ な, không phải い.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "この方法はよくないです。",
            "kana": "このほうほうはよくないです。",
            "vi": "Phương pháp này không tốt.",
            "note": "いい→よくない."
          },
          {
            "jp": "きれいな花",
            "kana": "きれいなはな",
            "vi": "Hoa đẹp",
            "note": "きれい＋な."
          },
          {
            "jp": "魚は嫌いではありません。",
            "kana": "さかなはきらいではありません。",
            "vi": "Tôi không ghét cá.",
            "note": "嫌い là tính từ な."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Núi cao?",
        "choices": [
          "高いな山",
          "高い山",
          "高く山"
        ],
        "answer": 1,
        "why": "Tính từ い đứng trực tiếp trước danh từ."
      },
      {
        "prompt": "Không tốt?",
        "choices": [
          "よくない",
          "いいくない",
          "いいではない"
        ],
        "answer": 0,
        "why": "いい dùng gốc よ."
      },
      {
        "prompt": "Ga thuận tiện?",
        "choices": [
          "便利い駅",
          "便利の駅",
          "便利な駅"
        ],
        "answer": 2,
        "why": "便利 là tính từ な."
      },
      {
        "prompt": "Rẻ và ngon?",
        "choices": [
          "安いでおいしい",
          "安くておいしい",
          "安なておいしい"
        ],
        "answer": 1,
        "why": "安い→安くて."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 040",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/040.html"
      }
    ]
  },
  "particles": {
    "intro": "Trợ từ cho biết quan hệ giữa các thành phần: chủ đề, chủ thể, vị trí, hướng đi, phương tiện, đối tượng. Chọn theo chức năng trong câu, không dịch từng trợ từ cứng nhắc.",
    "groups": [
      {
        "title": "に ↔ で · tồn tại và hành động",
        "tip": "Động từ ある／いる chỉ tồn tại thường dùng に, nhưng sự kiện tổ chức ở đâu dùng で.",
        "existing": [
          0,
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "駅前で祭りがあります。",
            "kana": "えきまえでまつりがあります。",
            "vi": "Có lễ hội diễn ra trước ga.",
            "note": "Sự kiện, dùng で."
          },
          {
            "jp": "駅前に銀行があります。",
            "kana": "えきまえにぎんこうがあります。",
            "vi": "Có ngân hàng trước ga.",
            "note": "Vị trí tồn tại, dùng に."
          }
        ]
      },
      {
        "title": "を・に・へ・と · vai trò khác nhau",
        "tip": "に chỉ đích/đối tượng tiếp nhận, へ nhấn hướng, で chỉ phương tiện, と chỉ cùng với.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "友達と駅へ行きます。",
            "kana": "ともだちとえきへいきます。",
            "vi": "Đi về phía ga cùng bạn.",
            "note": "と chỉ người cùng làm; へ chỉ hướng."
          },
          {
            "jp": "先生に質問します。",
            "kana": "せんせいにしつもんします。",
            "vi": "Tôi hỏi giáo viên.",
            "note": "に chỉ đối tượng hướng tới."
          },
          {
            "jp": "道を歩きます。",
            "kana": "みちをあるきます。",
            "vi": "Đi bộ dọc đường.",
            "note": "を chỉ tuyến đường, không phải vật bị tác động."
          }
        ]
      },
      {
        "title": "は ↔ が · chủ đề và chủ thể",
        "tip": "Khi hỏi ai, câu trả lời thường dùng が; は đưa một đối tượng làm chủ đề hoặc đối chiếu.",
        "existing": [
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "田中さんが来ました。",
            "kana": "たなかさんがきました。",
            "vi": "Anh Tanaka đã đến.",
            "note": "Trả lời 誰が来ましたか."
          },
          {
            "jp": "田中さんは会社員です。",
            "kana": "たなかさんはかいしゃいんです。",
            "vi": "Anh Tanaka là nhân viên công ty.",
            "note": "Nói thông tin về chủ đề Tanaka."
          },
          {
            "jp": "日本語が分かります。",
            "kana": "にほんごがわかります。",
            "vi": "Tôi hiểu tiếng Nhật.",
            "note": "が có thể đánh dấu đối tượng được hiểu."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Có lễ hội diễn ra trước ga: 駅前（　）祭りがあります。",
        "choices": [
          "に",
          "で",
          "を"
        ],
        "answer": 1,
        "why": "Sự kiện diễn ra tại nơi dùng で."
      },
      {
        "prompt": "Hỏi giáo viên: 先生（　）質問します。",
        "choices": [
          "に",
          "を",
          "へ"
        ],
        "answer": 0,
        "why": "に chỉ đối tượng tiếp nhận câu hỏi."
      },
      {
        "prompt": "道を歩く, を chỉ gì?",
        "choices": [
          "Thời gian",
          "Vật bị tác động",
          "Tuyến đường"
        ],
        "answer": 2,
        "why": "を có thể chỉ lối di chuyển."
      },
      {
        "prompt": "Ai đã đến? 田中さん（　）来ました。",
        "choices": [
          "を",
          "が",
          "で"
        ],
        "answer": 1,
        "why": "が trả lời trọng tâm 誰が."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 006",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/006.html"
      },
      {
        "label": "TUFS · 日本語文法 052",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/052.html"
      },
      {
        "label": "TUFS · 日本語文法 053",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      }
    ]
  },
  "counters": {
    "intro": "Chọn trợ số từ theo loại vật và tình huống. Sau đó đọc số＋đơn vị như một cụm; không áp dụng quy luật biến âm giống nhau cho mọi đơn vị.",
    "groups": [
      {
        "title": "本・冊 · vật dài và sách",
        "tip": "本 dùng cho vật dài như chai, bút; 冊 dùng cho sách, vở. Âm ngắt và bán đục phụ thuộc đơn vị.",
        "existing": [
          0,
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "水を二本ください。",
            "kana": "みずをにほんください。",
            "vi": "Cho tôi hai chai nước.",
            "note": "Số lượng đứng sau 水を."
          },
          {
            "jp": "本を三冊借りました。",
            "kana": "ほんをさんさつかりました。",
            "vi": "Tôi mượn ba quyển sách.",
            "note": "冊 đếm quyển; 三冊 không có âm ngắt."
          },
          {
            "jp": "ペンを一本買いました。",
            "kana": "ペンをいっぽんかいました。",
            "vi": "Tôi mua một cây bút.",
            "note": "一＋本→いっぽん."
          }
        ]
      },
      {
        "title": "人・枚・個 · chọn đơn vị",
        "tip": "人 đếm người, 枚 đếm vật mỏng phẳng, 個 đếm nhiều loại vật rời.",
        "existing": [
          2
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "切符を二枚ください。",
            "kana": "きっぷをにまいください。",
            "vi": "Cho tôi hai vé.",
            "note": "枚 đếm vé dạng tờ."
          },
          {
            "jp": "りんごを三個買います。",
            "kana": "りんごをさんこかいます。",
            "vi": "Tôi mua ba quả táo.",
            "note": "個 đếm vật rời."
          },
          {
            "jp": "会議に四人来ました。",
            "kana": "かいぎによにんきました。",
            "vi": "Bốn người đến cuộc họp.",
            "note": "四人 đọc よにん."
          }
        ]
      },
      {
        "title": "日 · ngày trên lịch và thời lượng",
        "tip": "Ngày 1 đọc ついたち nhưng một ngày đọc いちにち. Nhiều ngày khác dùng cùng âm cho hai nghĩa.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "一日に出発します。",
            "kana": "ついたちにしゅっぱつします。",
            "vi": "Khởi hành vào mùng một.",
            "note": "Ngày trên lịch."
          },
          {
            "jp": "一日休みます。",
            "kana": "いちにちやすみます。",
            "vi": "Nghỉ một ngày.",
            "note": "Thời lượng."
          },
          {
            "jp": "四日間休みます。",
            "kana": "よっかかんやすみます。",
            "vi": "Nghỉ bốn ngày.",
            "note": "間 làm rõ thời lượng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Hai vé giấy: 切符を（　）ください。",
        "choices": [
          "二本",
          "二枚",
          "二人"
        ],
        "answer": 1,
        "why": "枚 đếm vật mỏng phẳng."
      },
      {
        "prompt": "Ba quyển sách?",
        "choices": [
          "三冊（さんさつ）",
          "三冊（さんざつ）",
          "三本（さんぼん）"
        ],
        "answer": 0,
        "why": "冊 là trợ số từ đếm quyển."
      },
      {
        "prompt": "Nghỉ một ngày: 一日 đọc?",
        "choices": [
          "ついたち",
          "いっか",
          "いちにち"
        ],
        "answer": 2,
        "why": "Thời lượng một ngày là いちにち."
      },
      {
        "prompt": "Bốn người?",
        "choices": [
          "しにん",
          "よにん",
          "よんにん"
        ],
        "answer": 1,
        "why": "Cách đếm thông thường là よにん."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法 017",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/017.html"
      },
      {
        "label": "TUFS · 日本語文法 055",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/055.html"
      }
    ]
  },
  "potential": {
    "intro": "Thể khả năng nói về năng lực hoặc điều kiện cho phép. Không đồng nhất với việc hành động đã thực sự xảy ra.",
    "groups": [
      {
        "title": "Chia thể theo nhóm",
        "tip": "五段: hàng e＋る; 一段: bỏ る＋られる; する→できる, 来る→こられる.",
        "existing": [
          0,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "書く → 書ける",
            "kana": "かく → かける",
            "vi": "Viết → có thể viết",
            "note": "く→ける."
          },
          {
            "jp": "見る → 見られる",
            "kana": "みる → みられる",
            "vi": "Xem → có thể xem",
            "note": "Nhóm 2."
          },
          {
            "jp": "来る → 来られる",
            "kana": "くる → こられる",
            "vi": "Đến → có thể đến",
            "note": "Âm 来 đổi thành こ."
          }
        ]
      },
      {
        "title": "Khả năng và điều kiện",
        "tip": "が thường đánh dấu đối tượng khả năng; を cũng có thể dùng trong nhiều câu khả năng. Đừng chấm sai chỉ vì thấy を.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "自転車に乗れます。",
            "kana": "じてんしゃにのれます。",
            "vi": "Tôi đi được xe đạp.",
            "note": "に của 乗る được giữ."
          },
          {
            "jp": "この券で入れます。",
            "kana": "このけんではいれます。",
            "vi": "Có thể vào bằng vé này.",
            "note": "Điều kiện cho phép, 入る là nhóm 1."
          }
        ]
      },
      {
        "title": "見える・見られる và ら抜き",
        "tip": "見える: hiện ra trong tầm nhìn; 見られる: có khả năng/cơ hội xem. 食べれる là khẩu ngữ, ưu tiên 食べられる trong văn chuẩn.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "窓から富士山が見えます。",
            "kana": "まどからふじさんがみえます。",
            "vi": "Từ cửa sổ nhìn thấy núi Phú Sĩ.",
            "note": "Tầm nhìn, không cần chủ động."
          },
          {
            "jp": "この映画は家で見られます。",
            "kana": "このえいがはいえでみられます。",
            "vi": "Có thể xem phim này ở nhà.",
            "note": "Điều kiện cho phép xem."
          },
          {
            "jp": "音楽が聞こえます。",
            "kana": "おんがくがきこえます。",
            "vi": "Nghe thấy tiếng nhạc.",
            "note": "Âm thanh tự lọt vào tai."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Từ nào là khả năng của 泳ぐ?",
        "choices": [
          "泳がれる",
          "泳げる",
          "泳がせる"
        ],
        "answer": 1,
        "why": "ぐ→げる."
      },
      {
        "prompt": "Từ cửa sổ nhìn thấy núi: 山が（　）。",
        "choices": [
          "見える",
          "見せる",
          "見させる"
        ],
        "answer": 0,
        "why": "見える chỉ hiện ra trong tầm nhìn."
      },
      {
        "prompt": "Động từ 乗る ở thể khả năng?",
        "choices": [
          "乗られる",
          "乗させる",
          "乗れる"
        ],
        "answer": 2,
        "why": "乗る là 五段."
      },
      {
        "prompt": "Trong văn chuẩn, dạng khả năng của 食べる?",
        "choices": [
          "食べられる",
          "食べさせる",
          "食べされる"
        ],
        "answer": 0,
        "why": "Bỏ る thêm られる."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "passive": {
    "intro": "受身 chuyển góc nhìn sang người/vật chịu tác động. Có cả bị động trực tiếp, sở hữu và gián tiếp.",
    "groups": [
      {
        "title": "Chủ động ↔ bị động",
        "tip": "Tác nhân thường đi với に. Học biến đổi vai trò chứ không chỉ thêm れる.",
        "existing": [
          0
        ],
        "rules": [
          0,
          1
        ],
        "extra": [
          {
            "jp": "先生が私を褒めました。",
            "kana": "せんせいがわたしをほめました。",
            "vi": "Giáo viên khen tôi.",
            "note": "Chủ động: giáo viên là người hành động."
          },
          {
            "jp": "私は先生に褒められました。",
            "kana": "わたしはせんせいにほめられました。",
            "vi": "Tôi được giáo viên khen.",
            "note": "Bị động: tôi là người nhận tác động."
          },
          {
            "jp": "買う → 買われる",
            "kana": "かう → かわれる",
            "vi": "Mua → được/bị mua",
            "note": "う→わ."
          }
        ]
      },
      {
        "title": "Vật và sự kiện được mô tả",
        "tip": "Tác nhân có thể không nêu; によって thường gặp khi giới thiệu tác giả, phát minh.",
        "existing": [
          1
        ],
        "rules": [],
        "extra": [
          {
            "jp": "この橋は去年造られました。",
            "kana": "このはしはきょねんつくられました。",
            "vi": "Cây cầu này được xây năm ngoái.",
            "note": "Tập trung vào công trình, không cần nêu ai xây."
          },
          {
            "jp": "この絵は有名な画家によって描かれました。",
            "kana": "このえはゆうめいながかによってかかれました。",
            "vi": "Bức tranh được một họa sĩ nổi tiếng vẽ.",
            "note": "によって nêu tác giả."
          }
        ]
      },
      {
        "title": "Sở hữu và bị động gián tiếp",
        "tip": "Chủ thể chịu ảnh hưởng, dù vật trực tiếp bị tác động là thứ thuộc về họ. Động từ tự động cũng có thể dùng trong bị động gián tiếp.",
        "existing": [
          2,
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "弟にケーキを食べられました。",
            "kana": "おとうとにケーキをたべられました。",
            "vi": "Tôi bị em trai ăn mất bánh.",
            "note": "ケーキ giữ を; tôi là người chịu ảnh hưởng."
          },
          {
            "jp": "帰り道で雨に降られました。",
            "kana": "かえりみちであめにふられました。",
            "vi": "Trên đường về tôi gặp mưa.",
            "note": "Bị động gián tiếp của 降る."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "買う ở bị động?",
        "choices": [
          "買われる",
          "買える",
          "買わせる"
        ],
        "answer": 0,
        "why": "う→わ＋れる."
      },
      {
        "prompt": "誰かが私の傘を持っていった: người chịu ảnh hưởng là?",
        "choices": [
          "傘だけ",
          "私",
          "誰か"
        ],
        "answer": 1,
        "why": "Có thể nói 私は傘を持っていかれた."
      },
      {
        "prompt": "雨に降られた nhấn gì?",
        "choices": [
          "Mưa được chế tạo",
          "Có thể làm mưa",
          "Người nói chịu ảnh hưởng vì mưa"
        ],
        "answer": 2,
        "why": "Bị động gián tiếp của 降る."
      },
      {
        "prompt": "Câu mô tả cây cầu được xây năm ngoái?",
        "choices": [
          "橋は去年造られた",
          "橋は去年造らせた",
          "橋は去年造れる"
        ],
        "answer": 0,
        "why": "造られた là bị động quá khứ."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "causative": {
    "intro": "使役 cho phép hoặc khiến người khác làm; 使役受身 nhìn từ người phải thực hiện. Không tự động dịch mọi させる là ép buộc.",
    "groups": [
      {
        "title": "Cách chia",
        "tip": "五段 hàng a＋せる; 一段 bỏ る＋させる. する→させる, 来る→こさせる.",
        "existing": [
          2
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "読む → 読ませる",
            "kana": "よむ → よませる",
            "vi": "Đọc → cho/bắt đọc",
            "note": "む→ま＋せる."
          },
          {
            "jp": "待つ → 待たせる",
            "kana": "まつ → またせる",
            "vi": "Đợi → khiến đợi",
            "note": "つ→た＋せる."
          },
          {
            "jp": "来る → 来させる",
            "kana": "くる → こさせる",
            "vi": "Đến → cho/bắt đến",
            "note": "Bất quy tắc."
          }
        ]
      },
      {
        "title": "Cho phép · sai khiến · xin phép",
        "tip": "Với động từ tha động, thường dùng に cho người thực hiện và を cho vật. Với tự động từ, を hoặc に tùy cấu trúc và ý nghĩa.",
        "existing": [
          0,
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "子どもを自由に遊ばせます。",
            "kana": "こどもをじゆうにあそばせます。",
            "vi": "Cho trẻ chơi tự do.",
            "note": "Cho phép; 遊ぶ là tự động từ."
          },
          {
            "jp": "私に説明させてください。",
            "kana": "わたしにせつめいさせてください。",
            "vi": "Xin cho tôi giải thích.",
            "note": "Người nói xin quyền thực hiện."
          }
        ]
      },
      {
        "title": "使役受身 · bị yêu cầu làm",
        "tip": "Dạng rút phổ biến ở nhiều 五段 nhưng không áp dụng cho mọi động từ, đặc biệt す.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "書かせられる → 書かされる",
            "kana": "かかせられる → かかされる",
            "vi": "Bị bắt viết",
            "note": "Dạng đầy đủ và dạng rút."
          },
          {
            "jp": "話させられました。",
            "kana": "はなさせられました。",
            "vi": "Tôi bị bắt nói.",
            "note": "Không rút thành 話さされた theo chuẩn học."
          },
          {
            "jp": "苦手な野菜を食べさせられました。",
            "kana": "にがてなやさいをたべさせられました。",
            "vi": "Tôi bị bắt ăn rau mình không thích.",
            "note": "一段 không rút như 五段."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "待つ ở thể sai khiến?",
        "choices": [
          "待たせる",
          "待てる",
          "待たれる"
        ],
        "answer": 0,
        "why": "つ→た＋せる."
      },
      {
        "prompt": "Xin cho tôi giải thích?",
        "choices": [
          "説明されてください",
          "説明させてください",
          "説明してください"
        ],
        "answer": 1,
        "why": "させてください xin phép bản thân làm."
      },
      {
        "prompt": "話す ở sai khiến bị động chuẩn?",
        "choices": [
          "話される",
          "話させる",
          "話させられる"
        ],
        "answer": 2,
        "why": "Không dùng quy tắc rút của 書かされる cho 話す."
      },
      {
        "prompt": "自由に遊ばせる thường có sắc thái?",
        "choices": [
          "Cho phép chơi tự do",
          "Bị cấm chơi",
          "Không biết chơi"
        ],
        "answer": 0,
        "why": "使役 có thể là cho phép."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "aspect": {
    "intro": "Chọn mẫu theo góc nhìn thời gian: tiến trình, kết quả còn lại, sự chuẩn bị hoặc việc hoàn tất. Không dịch cứng ている thành đang.",
    "groups": [
      {
        "title": "ている · tiến trình, thói quen, kết quả",
        "tip": "Cùng hình thức nhưng phụ thuộc động từ và ngữ cảnh.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "毎朝走っています。",
            "kana": "まいあさはしっています。",
            "vi": "Tôi chạy bộ mỗi sáng.",
            "note": "Thói quen, không nhất thiết đang chạy lúc nói."
          },
          {
            "jp": "東京に住んでいます。",
            "kana": "とうきょうにすんでいます。",
            "vi": "Tôi sống ở Tokyo.",
            "note": "Trạng thái cư trú."
          },
          {
            "jp": "結婚しています。",
            "kana": "けっこんしています。",
            "vi": "Tôi đã kết hôn.",
            "note": "Trạng thái hôn nhân."
          }
        ]
      },
      {
        "title": "てある ↔ ておく",
        "tip": "てある nêu kết quả đã được tạo ra; ておく nêu việc làm trước hoặc giữ nguyên để dùng sau.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "机に書類が並べてあります。",
            "kana": "つくえにしょるいがならべてあります。",
            "vi": "Giấy tờ đã được xếp sẵn trên bàn.",
            "note": "Trạng thái kết quả."
          },
          {
            "jp": "会議の前に書類を並べておきます。",
            "kana": "かいぎのまえにしょるいをならべておきます。",
            "vi": "Tôi sẽ xếp giấy tờ trước cuộc họp.",
            "note": "Hành động chuẩn bị."
          },
          {
            "jp": "そのままにしておいてください。",
            "kana": "そのままにしておいてください。",
            "vi": "Hãy cứ để nguyên như vậy.",
            "note": "Giữ nguyên trạng thái."
          }
        ]
      },
      {
        "title": "てしまう · hoàn tất hoặc tiếc nuối",
        "tip": "Không phải lúc nào cũng mang nghĩa lỡ. Khẩu ngữ: てしまう→ちゃう, でしまう→じゃう.",
        "existing": [
          4
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "今日中に全部読んでしまいます。",
            "kana": "きょうじゅうにぜんぶよんでしまいます。",
            "vi": "Tôi sẽ đọc hết trong hôm nay.",
            "note": "Hoàn tất, không nhất thiết tiếc nuối."
          },
          {
            "jp": "電車に乗り遅れちゃった。",
            "kana": "でんしゃにのりおくれちゃった。",
            "vi": "Tôi lỡ chuyến tàu mất rồi.",
            "note": "Khẩu ngữ của 乗り遅れてしまった."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "毎朝走っている biểu thị gì?",
        "choices": [
          "Đang chạy ngay lúc nói luôn luôn",
          "Thói quen",
          "Đã bỏ chạy"
        ],
        "answer": 1,
        "why": "毎朝 cho biết thói quen."
      },
      {
        "prompt": "Chuẩn bị trước tài liệu cho ngày mai?",
        "choices": [
          "資料を用意しておく",
          "資料が用意している",
          "資料を用意させられる"
        ],
        "answer": 0,
        "why": "ておく chỉ chuẩn bị trước."
      },
      {
        "prompt": "読んでしまう luôn có nghĩa tiếc nuối?",
        "choices": [
          "Luôn luôn",
          "Chỉ với người khác",
          "Không; cũng có thể là hoàn tất"
        ],
        "answer": 2,
        "why": "Sắc thái phụ thuộc ngữ cảnh."
      },
      {
        "prompt": "乗り遅れちゃった là dạng khẩu ngữ của?",
        "choices": [
          "乗り遅れてしまった",
          "乗り遅れておいた",
          "乗り遅れてある"
        ],
        "answer": 0,
        "why": "てしまった→ちゃった."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "conditionals": {
    "intro": "と・ば・たら・なら đều có thể dịch là nếu/khi, nhưng điều kiện và thứ tự thời gian khác nhau. Nhiều câu có hơn một mẫu tự nhiên.",
    "groups": [
      {
        "title": "と · kết quả thường xuyên",
        "tip": "Phù hợp quy luật, hướng dẫn máy hoặc đường đi; hạn chế yêu cầu/ý chí ở vế sau trong kiểu điều kiện tự động.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "春になると、桜が咲きます。",
            "kana": "はるになると、さくらがさきます。",
            "vi": "Đến mùa xuân thì hoa anh đào nở.",
            "note": "Quy luật theo mùa."
          },
          {
            "jp": "右に曲がると、駅があります。",
            "kana": "みぎにまがると、えきがあります。",
            "vi": "Rẽ phải thì sẽ thấy ga.",
            "note": "Kết quả khi đi theo đường."
          }
        ]
      },
      {
        "title": "ば · たら",
        "tip": "ば nhấn điều kiện; たら dùng rộng và có thể chỉ sau khi hoàn thành. Vế yêu cầu/ý chí sau ば có giới hạn, nhưng điều kiện trạng thái như 時間があれば vẫn tự nhiên.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "安ければ買います。",
            "kana": "やすければかいます。",
            "vi": "Nếu rẻ thì tôi mua.",
            "note": "い形容詞: い→ければ; trạng thái."
          },
          {
            "jp": "家に帰ったら、すぐ電話します。",
            "kana": "いえにかえったら、すぐでんわします。",
            "vi": "Về đến nhà tôi sẽ gọi ngay.",
            "note": "Sau khi về nhà."
          },
          {
            "jp": "時間があれば、手伝ってください。",
            "kana": "じかんがあれば、てつだってください。",
            "vi": "Nếu có thời gian, hãy giúp tôi.",
            "note": "Điều kiện trạng thái nên yêu cầu tự nhiên."
          }
        ]
      },
      {
        "title": "なら · lấy thông tin làm tiền đề",
        "tip": "Vế sau có thể là hành động thực hiện trước việc ở vế điều kiện.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "車で行くなら、駐車場を調べておこう。",
            "kana": "くるまでいくなら、ちゅうしゃじょうをしらべておこう。",
            "vi": "Nếu đi ô tô thì hãy tra chỗ đỗ trước.",
            "note": "Tra trước khi đi."
          },
          {
            "jp": "雨だったら、家にいます。",
            "kana": "あめだったら、いえにいます。",
            "vi": "Nếu trời mưa thì tôi ở nhà.",
            "note": "たら với danh từ: だったら."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Quy luật: 春になる（　）、桜が咲く。 Chọn mẫu điển hình.",
        "choices": [
          "までに",
          "と",
          "のに"
        ],
        "answer": 1,
        "why": "と chỉ kết quả thường xuyên."
      },
      {
        "prompt": "安い ở thể ば?",
        "choices": [
          "安ければ",
          "安いれば",
          "安かったば"
        ],
        "answer": 0,
        "why": "い→ければ."
      },
      {
        "prompt": "Nếu đi ô tô thì tra bãi đỗ trước; mẫu lấy dự định làm tiền đề?",
        "choices": [
          "と",
          "のに",
          "なら"
        ],
        "answer": 2,
        "why": "なら phù hợp lời khuyên trước hành động."
      },
      {
        "prompt": "時間があれば、手伝ってください。 có tự nhiên?",
        "choices": [
          "Có",
          "Không bao giờ dùng ば với yêu cầu"
        ],
        "answer": 0,
        "why": "Vế điều kiện trạng thái cho phép yêu cầu."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "wa-ga": {
    "intro": "は đưa chủ đề hoặc tạo đối chiếu; が đánh dấu chủ thể và có thể làm nổi bật thông tin. Không áp dụng công thức cũ/mới như luật tuyệt đối.",
    "groups": [
      {
        "title": "Hỏi ai · nói về ai",
        "tip": "Xác định người trong câu hỏi dùng が; tiếp tục nói về người đó thường dùng は.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0,
          1
        ],
        "extra": [
          {
            "jp": "誰がこの資料を作りましたか。",
            "kana": "だれがこのしりょうをつくりましたか。",
            "vi": "Ai đã làm tài liệu này?",
            "note": "Tiêu điểm là người làm."
          },
          {
            "jp": "私が作りました。",
            "kana": "わたしがつくりました。",
            "vi": "Tôi là người làm.",
            "note": "Trả lời 誰が."
          }
        ]
      },
      {
        "title": "Đối chiếu",
        "tip": "は có thể đưa cả đối tượng hoặc địa điểm lên làm chủ đề đối lập.",
        "existing": [
          2
        ],
        "rules": [],
        "extra": [
          {
            "jp": "肉は食べますが、魚は食べません。",
            "kana": "にくはたべますが、さかなはたべません。",
            "vi": "Tôi ăn thịt nhưng không ăn cá.",
            "note": "は thay vị trí を trong đối chiếu."
          },
          {
            "jp": "東京では働いていますが、大阪では働いていません。",
            "kana": "とうきょうでははたらいていますが、おおさかでははたらいていません。",
            "vi": "Tôi làm việc ở Tokyo, không làm ở Osaka.",
            "note": "で＋は; giữ chức năng địa điểm."
          }
        ]
      },
      {
        "title": "Hiện tượng và mệnh đề",
        "tip": "が tự nhiên khi mô tả hiện tượng, trong mệnh đề bổ nghĩa hoặc xác định chủ thể. Không phải cứ đã biết thì phải dùng は.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "子どもが泣いています。",
            "kana": "こどもがないています。",
            "vi": "Đứa trẻ đang khóc.",
            "note": "Mô tả sự việc đang quan sát."
          },
          {
            "jp": "父が作った料理です。",
            "kana": "ちちがつくったりょうりです。",
            "vi": "Đây là món bố nấu.",
            "note": "が là chủ thể mệnh đề bổ nghĩa."
          },
          {
            "jp": "私は日本語が好きです。",
            "kana": "わたしはにほんごがすきです。",
            "vi": "Tôi thích tiếng Nhật.",
            "note": "は chủ đề; が đối tượng sở thích."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "誰が作った？ — 私（　）作った。",
        "choices": [
          "が",
          "で",
          "を"
        ],
        "answer": 0,
        "why": "が xác định người làm."
      },
      {
        "prompt": "東京では: は kết hợp với gì?",
        "choices": [
          "Đối tượng を",
          "Trợ từ địa điểm で",
          "Thời hạn までに"
        ],
        "answer": 1,
        "why": "で giữ chức năng địa điểm."
      },
      {
        "prompt": "父が作った料理: が thuộc mệnh đề nào?",
        "choices": [
          "Vị ngữ chính",
          "Trợ từ nối nhưng",
          "父が作った"
        ],
        "answer": 2,
        "why": "が đánh dấu chủ thể của mệnh đề bổ nghĩa."
      },
      {
        "prompt": "は chỉ dùng được cho chủ thể?",
        "choices": [
          "Không; có thể đưa đối tượng làm chủ đề",
          "Có"
        ],
        "answer": 0,
        "why": "肉は食べる có は thay vị trí を."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "time-limits": {
    "intro": "Phân biệt điểm thời gian, khoảng kéo dài và hạn chót. まで và までに khác nhau về điều gì phải xảy ra.",
    "groups": [
      {
        "title": "まで · kéo dài đến",
        "tip": "Hành động/trạng thái tiếp tục tới mốc cuối.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "金曜日まで休みます。",
            "kana": "きんようびまでやすみます。",
            "vi": "Tôi nghỉ đến thứ Sáu.",
            "note": "Kéo dài tới mốc thứ Sáu."
          },
          {
            "jp": "九時から五時まで働きます。",
            "kana": "くじからごじまではたらきます。",
            "vi": "Tôi làm từ 9 giờ đến 5 giờ.",
            "note": "から bắt đầu; まで kết thúc."
          }
        ]
      },
      {
        "title": "までに · hạn chót",
        "tip": "Việc phải hoàn thành không muộn hơn mốc, có thể sớm hơn.",
        "existing": [
          1
        ],
        "rules": [],
        "extra": [
          {
            "jp": "金曜日までに報告書を出します。",
            "kana": "きんようびまでにほうこくしょをだします。",
            "vi": "Tôi sẽ nộp báo cáo chậm nhất thứ Sáu.",
            "note": "Không cần nộp đúng thứ Sáu."
          },
          {
            "jp": "三時までに来てください。",
            "kana": "さんじまでにきてください。",
            "vi": "Hãy đến chậm nhất 3 giờ.",
            "note": "Đến sớm hơn được."
          }
        ]
      },
      {
        "title": "に · thời điểm; khoảng thời lượng",
        "tip": "Mốc cụ thể thường có に; 今日・毎日 thường không có に. Thời lượng đứng trực tiếp hoặc dùng 間 để nhấn kéo dài.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1,
          2
        ],
        "extra": [
          {
            "jp": "明日、会議があります。",
            "kana": "あした、かいぎがあります。",
            "vi": "Ngày mai có cuộc họp.",
            "note": "明日 chỉ thời gian tương đối."
          },
          {
            "jp": "一時間待ちました。",
            "kana": "いちじかんまちました。",
            "vi": "Tôi đã đợi một tiếng.",
            "note": "Thời lượng."
          },
          {
            "jp": "二時間で終わりました。",
            "kana": "にじかんでおわりました。",
            "vi": "Đã hoàn thành trong hai tiếng.",
            "note": "で chỉ thời gian cần để hoàn thành."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Làm từ 9 tới 5: 九時から五時（　）働く。",
        "choices": [
          "まで",
          "までに",
          "に"
        ],
        "answer": 0,
        "why": "まで chỉ điểm cuối kéo dài."
      },
      {
        "prompt": "Nộp chậm nhất thứ Sáu: 金曜日（　）出す。",
        "choices": [
          "から",
          "までに",
          "を"
        ],
        "answer": 1,
        "why": "までに là hạn chót."
      },
      {
        "prompt": "二時間で終わった nghĩa là?",
        "choices": [
          "Bắt đầu lúc 2 giờ",
          "Đợi tới 2 giờ",
          "Hoàn thành trong hai tiếng"
        ],
        "answer": 2,
        "why": "で chỉ thời gian cần hoàn thành."
      },
      {
        "prompt": "Ngày mai có họp, câu tự nhiên?",
        "choices": [
          "明日、会議があります",
          "明日を会議があります",
          "明日で会議があります"
        ],
        "answer": 0,
        "why": "明日 thông thường không cần に."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "relative-clause": {
    "intro": "Tìm danh từ trung tâm, sau đó đọc phần đứng trước như một cụm bổ nghĩa. Vị ngữ chính có thể ở xa danh từ.",
    "groups": [
      {
        "title": "V thể thường ＋ N",
        "tip": "Không thêm の giữa động từ và danh từ; phần bổ nghĩa đứng trước.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "明日使う資料を用意します。",
            "kana": "あしたつかうしりょうをよういします。",
            "vi": "Tôi chuẩn bị tài liệu sẽ dùng ngày mai.",
            "note": "明日使う bổ nghĩa 資料."
          },
          {
            "jp": "昨日買わなかった本を買います。",
            "kana": "きのうかわなかったほんをかいます。",
            "vi": "Tôi sẽ mua cuốn sách hôm qua không mua.",
            "note": "Phủ định quá khứ cũng bổ nghĩa được."
          }
        ]
      },
      {
        "title": "Chủ thể trong mệnh đề",
        "tip": "が thường đánh dấu chủ thể; の có thể thay が trong một số mệnh đề danh từ nhưng không phải mọi trường hợp.",
        "existing": [
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "母が作った弁当を食べます。",
            "kana": "ははがつくったべんとうをたべます。",
            "vi": "Tôi ăn cơm hộp mẹ làm.",
            "note": "母 là chủ thể 作った; người ăn là tôi."
          },
          {
            "jp": "母の作った弁当",
            "kana": "ははのつくったべんとう",
            "vi": "Cơm hộp mẹ làm",
            "note": "の thay が trong cụm này; tránh nếu gây mơ hồ."
          }
        ]
      },
      {
        "title": "Tách danh từ trung tâm và vị ngữ",
        "tip": "Không coi danh từ cuối mệnh đề phụ là chủ thể mọi động từ.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "駅で待っている人に電話しました。",
            "kana": "えきでまっているひとにでんわしました。",
            "vi": "Tôi gọi cho người đang đợi ở ga.",
            "note": "人 là đối tượng của 電話する."
          },
          {
            "jp": "昨日会った人が来ました。",
            "kana": "きのうあったひとがきました。",
            "vi": "Người tôi gặp hôm qua đã đến.",
            "note": "人が来ました là câu chính."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Tài liệu sẽ dùng ngày mai?",
        "choices": [
          "明日使う資料",
          "明日使います資料",
          "明日使うの資料"
        ],
        "answer": 0,
        "why": "V thể thường đứng ngay trước N."
      },
      {
        "prompt": "母が作った弁当を食べる: ai làm cơm?",
        "choices": [
          "Người ăn",
          "母",
          "弁当"
        ],
        "answer": 1,
        "why": "母 là chủ thể mệnh đề 作った."
      },
      {
        "prompt": "昨日会った人が来た: ai đến?",
        "choices": [
          "昨日",
          "Người nói",
          "人"
        ],
        "answer": 2,
        "why": "人が来た là câu chính."
      },
      {
        "prompt": "の có luôn thay được が trong mọi mệnh đề?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 0,
        "why": "Chỉ trong một số cấu trúc bổ nghĩa; xét mơ hồ."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "TUFS · V＋N 連体修飾",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c02/lesson39/step2/explanation/079.html"
      }
    ]
  },
  "connections": {
    "intro": "Nối hai vế theo quan hệ thực tế: lý do, đối lập, trái kỳ vọng hoặc mục đích. Học theo cả cấu trúc nối và sắc thái.",
    "groups": [
      {
        "title": "から・ので · lý do",
        "tip": "Cả hai có thể nêu lý do. ので thường ít trực diện, không tự động lịch sự hơn trong mọi ngữ cảnh.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "疲れたから、今日は早く帰ります。",
            "kana": "つかれたから、きょうははやくかえります。",
            "vi": "Vì mệt nên hôm nay tôi về sớm.",
            "note": "から trình bày lý do trực tiếp."
          },
          {
            "jp": "雨なので、試合は中止です。",
            "kana": "あめなので、しあいはちゅうしです。",
            "vi": "Vì mưa nên trận đấu bị hủy.",
            "note": "Danh từ＋なので."
          }
        ]
      },
      {
        "title": "が・けれど・のに",
        "tip": "が/けれど đối lập hoặc mở lời; のに thường nhấn kết quả trái kỳ vọng.",
        "existing": [
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "高いですが、品質はいいです。",
            "kana": "たかいですが、ひんしつはいいです。",
            "vi": "Đắt nhưng chất lượng tốt.",
            "note": "Đối lập trung tính."
          },
          {
            "jp": "十分寝たのに、まだ眠いです。",
            "kana": "じゅうぶんねたのに、まだねむいです。",
            "vi": "Dù ngủ đủ mà vẫn buồn ngủ.",
            "note": "Kết quả trái kỳ vọng."
          }
        ]
      },
      {
        "title": "ために・ように · mục đích",
        "tip": "ために thường là mục tiêu chủ ý; ように hướng tới khả năng/trạng thái. ため còn có nghĩa nguyên nhân.",
        "existing": [
          2,
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "日本で働くために日本語を学びます。",
            "kana": "にほんではたらくためににほんごをまなびます。",
            "vi": "Tôi học tiếng Nhật để làm việc ở Nhật.",
            "note": "Mục tiêu chủ ý."
          },
          {
            "jp": "日本語が話せるように練習します。",
            "kana": "にほんごがはなせるようにれんしゅうします。",
            "vi": "Tôi luyện để có thể nói tiếng Nhật.",
            "note": "Khả năng mong muốn."
          },
          {
            "jp": "台風のため、電車が止まりました。",
            "kana": "たいふうのため、でんしゃがとまりました。",
            "vi": "Vì bão nên tàu dừng.",
            "note": "ため chỉ nguyên nhân, không phải mục đích."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Vì mưa: 雨（　）、中止です。",
        "choices": [
          "なので",
          "のに",
          "ように"
        ],
        "answer": 0,
        "why": "Danh từ＋なので."
      },
      {
        "prompt": "Ngủ đủ mà vẫn buồn ngủ: 十分寝た（　）、眠い。",
        "choices": [
          "から",
          "のに",
          "ために"
        ],
        "answer": 1,
        "why": "のに diễn tả trái kỳ vọng."
      },
      {
        "prompt": "日本語が話せる（　）練習する。",
        "choices": [
          "のに",
          "から",
          "ように"
        ],
        "answer": 2,
        "why": "Khả năng mong muốn dùng ように."
      },
      {
        "prompt": "台風のため trong 電車が止まった chỉ gì?",
        "choices": [
          "Nguyên nhân",
          "Mục đích của tàu",
          "So sánh"
        ],
        "answer": 0,
        "why": "ため có thể chỉ nguyên nhân."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "counter-patterns": {
    "intro": "Đối chiếu từng đơn vị, đặc biệt số 3, 6, 8 và 10. Không dùng chung biến âm 本 cho 匹・階・冊.",
    "groups": [
      {
        "title": "本 ↔ 匹",
        "tip": "Âm đục ở 3, bán đục và ngắt ở 1/6/8/10 thường gặp ở hai nhóm này.",
        "existing": [
          0,
          1,
          4
        ],
        "rules": [
          0,
          1
        ],
        "extra": [
          {
            "jp": "一本・一匹",
            "kana": "いっぽん・いっぴき",
            "vi": "Một vật dài / một con nhỏ",
            "note": "Cùng âm ngắt, khác nguyên âm."
          },
          {
            "jp": "三本・三匹",
            "kana": "さんぼん・さんびき",
            "vi": "Ba vật dài / ba con nhỏ",
            "note": "Âm đục."
          },
          {
            "jp": "六本・六匹",
            "kana": "ろっぽん・ろっぴき",
            "vi": "Sáu vật dài / sáu con nhỏ",
            "note": "Âm ngắt＋p."
          },
          {
            "jp": "十本・十匹",
            "kana": "じゅっぽん・じゅっぴき",
            "vi": "Mười vật dài / mười con nhỏ",
            "note": "じっぽん・じっぴき cũng được dùng."
          }
        ]
      },
      {
        "title": "階 ↔ 冊",
        "tip": "六階 có ngắt; 六冊 giữ ろく. 三階 có hai cách đọc, さんがい là cách truyền thống.",
        "existing": [
          2,
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "六階・六冊",
            "kana": "ろっかい・ろくさつ",
            "vi": "Tầng sáu / sáu quyển",
            "note": "Khác quy luật sau 六."
          },
          {
            "jp": "八階・八冊",
            "kana": "はっかい・はっさつ",
            "vi": "Tầng tám / tám quyển",
            "note": "Cả hai có っ."
          },
          {
            "jp": "三階・三冊",
            "kana": "さんがい・さんさつ",
            "vi": "Tầng ba / ba quyển",
            "note": "階 cũng có cách đọc さんかい."
          }
        ]
      },
      {
        "title": "Ứng dụng đời sống",
        "tip": "Chọn đơn vị theo vật và đọc cả cụm; không coi biến thể hợp lệ là sai.",
        "existing": [],
        "rules": [],
        "extra": [
          {
            "jp": "猫が六匹います。",
            "kana": "ねこがろっぴきいます。",
            "vi": "Có sáu con mèo.",
            "note": "匹 đếm động vật nhỏ."
          },
          {
            "jp": "本を八冊借りました。",
            "kana": "ほんをはっさつかりました。",
            "vi": "Tôi mượn tám quyển sách.",
            "note": "八冊 đọc はっさつ."
          },
          {
            "jp": "会議室は六階です。",
            "kana": "かいぎしつはろっかいです。",
            "vi": "Phòng họp ở tầng sáu.",
            "note": "階 đếm tầng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "六階 và 六冊 đọc thế nào?",
        "choices": [
          "ろっかい・ろくさつ",
          "ろくかい・ろっさつ",
          "ろっかい・ろっさつ"
        ],
        "answer": 0,
        "why": "階 có ngắt, 冊 không."
      },
      {
        "prompt": "Đếm sáu con mèo?",
        "choices": [
          "ろくひき",
          "ろっぴき",
          "ろくびき"
        ],
        "answer": 1,
        "why": "六匹 đọc ろっぴき."
      },
      {
        "prompt": "三階 có thể gặp cách đọc nào?",
        "choices": [
          "Chỉ さんぱい",
          "Chỉ みかい",
          "さんがい và さんかい"
        ],
        "answer": 2,
        "why": "Không loại biến thể さんかい."
      },
      {
        "prompt": "十本 có biến thể nào ngoài じゅっぽん?",
        "choices": [
          "じっぽん",
          "じゅうぼん",
          "とおほん"
        ],
        "answer": 0,
        "why": "じっぽん cũng được dùng."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "adverb-time": {
    "intro": "もう và まだ diễn tả thay đổi/trạng thái chưa thay đổi; そろそろ là gần tới lúc; たった今 là vừa mới.",
    "groups": [
      {
        "title": "もう ↔ まだ",
        "tip": "Xét vị ngữ khẳng định hay phủ định. もう＋ない có thể nghĩa không còn/không làm nữa.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "まだ時間があります。",
            "kana": "まだじかんがあります。",
            "vi": "Vẫn còn thời gian.",
            "note": "まだ＋khẳng định."
          },
          {
            "jp": "もう時間がありません。",
            "kana": "もうじかんがありません。",
            "vi": "Không còn thời gian nữa.",
            "note": "もう＋phủ định."
          },
          {
            "jp": "もう一杯ください。",
            "kana": "もういっぱいください。",
            "vi": "Cho tôi thêm một ly.",
            "note": "もう chỉ thêm."
          }
        ]
      },
      {
        "title": "そろそろ ↔ たった今",
        "tip": "Một bên sắp đến lúc, bên kia việc vừa xảy ra.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "そろそろ出発しましょう。",
            "kana": "そろそろしゅっぱつしましょう。",
            "vi": "Sắp đến lúc đi rồi, xuất phát thôi.",
            "note": "Gần tới thời điểm nên làm."
          },
          {
            "jp": "たった今、仕事が終わりました。",
            "kana": "たったいま、しごとがおわりました。",
            "vi": "Tôi vừa mới làm xong việc.",
            "note": "Việc vừa hoàn thành."
          }
        ]
      },
      {
        "title": "しばらく · một khoảng thời gian",
        "tip": "Không ấn định số phút; có thể nói một thời gian sắp tới hoặc đã qua.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "しばらくお待ちください。",
            "kana": "しばらくおまちください。",
            "vi": "Xin vui lòng chờ một lát.",
            "note": "Khoảng thời gian chưa xác định."
          },
          {
            "jp": "しばらく会っていません。",
            "kana": "しばらくあっていません。",
            "vi": "Đã một thời gian tôi không gặp.",
            "note": "Khoảng thời gian từ trước đến nay."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Vẫn còn thời gian?",
        "choices": [
          "まだ時間がある",
          "もう時間がない",
          "たった今時間がない"
        ],
        "answer": 0,
        "why": "まだ＋khẳng định."
      },
      {
        "prompt": "Không làm nữa: （　）しません。",
        "choices": [
          "まだ",
          "もう",
          "たった今"
        ],
        "answer": 1,
        "why": "もう＋phủ định."
      },
      {
        "prompt": "Xin chờ một lát?",
        "choices": [
          "そろそろ帰ってください",
          "たった今帰ります",
          "しばらくお待ちください"
        ],
        "answer": 2,
        "why": "しばらく chỉ một khoảng thời gian."
      },
      {
        "prompt": "もう一杯 nghĩa là?",
        "choices": [
          "Thêm một ly",
          "Một ly vẫn chưa có",
          "Một ly hôm qua"
        ],
        "answer": 0,
        "why": "もう có nghĩa thêm."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  },
  "adverb-degree": {
    "intro": "Phân biệt tần suất với mức độ. あまり・ほとんど thường kết hợp phủ định trong mẫu chỉ ít; 全然 có cả cách dùng khẳng định trong hội thoại.",
    "groups": [
      {
        "title": "Tần suất",
        "tip": "よく là thường xuyên, たまに là thỉnh thoảng; không có phần trăm cố định.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "毎日歩きます。",
            "kana": "まいにちあるきます。",
            "vi": "Tôi đi bộ mỗi ngày.",
            "note": "Tần suất hằng ngày."
          },
          {
            "jp": "ほとんど外食しません。",
            "kana": "ほとんどがいしょくしません。",
            "vi": "Tôi hầu như không ăn ngoài.",
            "note": "ほとんど＋phủ định."
          },
          {
            "jp": "ほとんど毎日練習します。",
            "kana": "ほとんどまいにちれんしゅうします。",
            "vi": "Tôi luyện gần như mỗi ngày.",
            "note": "ほとんど cũng kết hợp khẳng định."
          }
        ]
      },
      {
        "title": "あまり ↔ 全然",
        "tip": "あまり＋ない: không nhiều/không lắm; 全然＋ない: hoàn toàn không.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "あまり難しくないです。",
            "kana": "あまりむずかしくないです。",
            "vi": "Không khó lắm.",
            "note": "Phủ định mức độ."
          },
          {
            "jp": "全然分かりません。",
            "kana": "ぜんぜんわかりません。",
            "vi": "Tôi hoàn toàn không hiểu.",
            "note": "Phủ định mạnh."
          }
        ]
      },
      {
        "title": "Ngữ cảnh và ngoại lệ",
        "tip": "全然大丈夫 trong hội thoại có nghĩa hoàn toàn ổn; よく có thể chỉ chất lượng thay vì tần suất.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "全然大丈夫です。",
            "kana": "ぜんぜんだいじょうぶです。",
            "vi": "Hoàn toàn không sao.",
            "note": "Cách dùng khẳng định trong giao tiếp."
          },
          {
            "jp": "よく分かりました。",
            "kana": "よくわかりました。",
            "vi": "Tôi đã hiểu rõ.",
            "note": "よく chỉ mức độ hiểu."
          },
          {
            "jp": "よく確認してください。",
            "kana": "よくかくにんしてください。",
            "vi": "Hãy kiểm tra kỹ.",
            "note": "よく chỉ cách làm cẩn thận."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Hầu như không ăn ngoài?",
        "choices": [
          "ほとんど外食しない",
          "いつも外食する",
          "よく外食する"
        ],
        "answer": 0,
        "why": "ほとんど＋phủ định."
      },
      {
        "prompt": "Không khó lắm?",
        "choices": [
          "全然難しい",
          "あまり難しくない",
          "たまに難しくない"
        ],
        "answer": 1,
        "why": "あまり＋phủ định chỉ mức độ thấp."
      },
      {
        "prompt": "よく確認してください nghĩa là?",
        "choices": [
          "Không cần kiểm tra",
          "Thỉnh thoảng kiểm tra",
          "Hãy kiểm tra kỹ"
        ],
        "answer": 2,
        "why": "よく chỉ cách thức."
      },
      {
        "prompt": "全然大丈夫 trong giao tiếp có được dùng?",
        "choices": [
          "Có",
          "Không bao giờ"
        ],
        "answer": 0,
        "why": "全然 có cách dùng khẳng định trong khẩu ngữ."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/en/resources.html"
      }
    ]
  }
};
export const grammarVisualIds=Object.keys(details);
export function hasGrammarVisual(lesson:FoundationLesson){return lesson.group==="grammar"&&Object.hasOwn(details,lesson.id);}
export function expandGrammarLesson(lesson:FoundationLesson):FoundationLesson{
 if(!hasGrammarVisual(lesson))return lesson;const d=details[lesson.id];
 return {...lesson,examples:[...lesson.examples,...d.groups.flatMap(g=>g.extra)],questions:[...lesson.questions,...d.questions],references:[...new Map([...(lesson.references??[]),...d.refs].map(r=>[r.url,r])).values()]};
}
export function grammarVisualLayout(lesson:FoundationLesson){
 if(!hasGrammarVisual(lesson))return null;const d=details[lesson.id];let next=d.groups.reduce((n,g)=>n+g.existing.length,0);
 return {intro:d.intro,groups:d.groups.map(g=>({...g,cards:[...g.existing.map(i=>({...lesson.examples[i],sourceIndex:i})),...g.extra.map(e=>({...e,sourceIndex:next++}))]}))};
}
// Speak each conjugation or counter independently; do not pass separators to the voice.
export function grammarAudioParts(example:FoundationExample):string[]{
 if(example.jp.includes(" → "))return example.kana.split(" → ");
 if(example.jp.includes("・")&&!/[。！？]/u.test(example.jp))return example.kana.split("・");
 return [example.jp];
}
