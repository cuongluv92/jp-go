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
