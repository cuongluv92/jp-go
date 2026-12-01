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
            "jp": "鍵がかかっています。",
            "kana": "かぎがかかっています。",
            "vi": "Cửa đang khóa.",
            "note": "鍵がかかる chỉ trạng thái đã khóa, không nêu người khóa."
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
          "閉めてあります",
          "閉まってあります",
          "閉めています"
        ],
        "answer": 0,
        "why": "閉める là tha động từ; ～てある chỉ trạng thái chuẩn bị."
      },
      {
        "prompt": "家を出る: を làm gì?",
        "choices": [
          "Thời gian",
          "Nơi rời khỏi",
          "Vật bị phá hỏng"
        ],
        "answer": 1,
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
          "Không",
          "Có"
        ],
        "answer": 0,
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
          "割れました",
          "割らせました",
          "割りました"
        ],
        "answer": 0,
        "why": "割れる là tự động từ."
      },
      {
        "prompt": "Hãy khóa cửa:",
        "choices": [
          "鍵がかけてください",
          "鍵をかけてください",
          "鍵をかかってください"
        ],
        "answer": 1,
        "why": "かける nhận đối tượng 鍵."
      },
      {
        "prompt": "Đã lỡ làm vỡ cốc:",
        "choices": [
          "コップを割れる",
          "コップが割る",
          "コップを割ってしまった"
        ],
        "answer": 2,
        "why": "割る là tha động từ; ～てしまった trong câu có sắc thái tiếc."
      },
      {
        "prompt": "荷物を車に（　）。 Cho hành lý vào xe.",
        "choices": [
          "入れます",
          "入ります",
          "入りました"
        ],
        "answer": 0,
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
          "走りて",
          "走て",
          "走って"
        ],
        "answer": 2,
        "why": "走る nhóm 1; る→って."
      },
      {
        "prompt": "泳ぐ ở thể た?",
        "choices": [
          "泳いだ",
          "泳った",
          "泳いた"
        ],
        "answer": 0,
        "why": "ぐ→いだ."
      },
      {
        "prompt": "来ます đọc thế nào?",
        "choices": [
          "くます",
          "きます",
          "こます"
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
          "高く山",
          "高いな山",
          "高い山"
        ],
        "answer": 2,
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
          "便利の駅",
          "便利な駅",
          "便利い駅"
        ],
        "answer": 1,
        "why": "便利 là tính từ な."
      },
      {
        "prompt": "Rẻ và ngon?",
        "choices": [
          "安いでおいしい",
          "安なておいしい",
          "安くておいしい"
        ],
        "answer": 2,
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
          "で",
          "に",
          "を"
        ],
        "answer": 0,
        "why": "Sự kiện diễn ra tại nơi dùng で."
      },
      {
        "prompt": "Hỏi giáo viên: 先生（　）質問します。",
        "choices": [
          "が",
          "に",
          "を"
        ],
        "answer": 1,
        "why": "に đánh dấu người tiếp nhận câu hỏi; へ cũng có thể chỉ hướng trong một số ngữ cảnh nên không dùng làm phương án nhiễu."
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
          "が",
          "で",
          "を"
        ],
        "answer": 0,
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
          "二人",
          "二枚",
          "二本"
        ],
        "answer": 1,
        "why": "枚 đếm vật mỏng phẳng."
      },
      {
        "prompt": "Ba quyển sách?",
        "choices": [
          "三冊（さんざつ）",
          "三本（さんぼん）",
          "三冊（さんさつ）"
        ],
        "answer": 2,
        "why": "冊 là trợ số từ đếm quyển."
      },
      {
        "prompt": "Nghỉ một ngày: 一日 đọc?",
        "choices": [
          "いちにち",
          "いっか",
          "ついたち"
        ],
        "answer": 0,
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
          "泳がせる",
          "泳げる"
        ],
        "answer": 2,
        "why": "ぐ→げる."
      },
      {
        "prompt": "Từ cửa sổ nhìn thấy núi: 山が（　）。",
        "choices": [
          "見える",
          "見させる",
          "見せる"
        ],
        "answer": 0,
        "why": "見える chỉ hiện ra trong tầm nhìn."
      },
      {
        "prompt": "Động từ 乗る ở thể khả năng?",
        "choices": [
          "乗られる",
          "乗れる",
          "乗させる"
        ],
        "answer": 1,
        "why": "乗る là 五段."
      },
      {
        "prompt": "Trong văn chuẩn, dạng khả năng của 食べる?",
        "choices": [
          "食べされる",
          "食べさせる",
          "食べられる"
        ],
        "answer": 2,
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
          "買わせる",
          "買える"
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
          "Có thể làm mưa",
          "Mưa được chế tạo",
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
          "待てる",
          "待たせる",
          "待たれる"
        ],
        "answer": 1,
        "why": "つ→た＋せる."
      },
      {
        "prompt": "Xin cho tôi giải thích?",
        "choices": [
          "説明してください",
          "説明されてください",
          "説明させてください"
        ],
        "answer": 2,
        "why": "させてください xin phép bản thân làm."
      },
      {
        "prompt": "話す ở sai khiến bị động chuẩn?",
        "choices": [
          "話させられる",
          "話される",
          "話させる"
        ],
        "answer": 0,
        "why": "Không dùng quy tắc rút của 書かされる cho 話す."
      },
      {
        "prompt": "自由に遊ばせる thường có sắc thái?",
        "choices": [
          "Không biết chơi",
          "Cho phép chơi tự do",
          "Bị cấm chơi"
        ],
        "answer": 1,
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
          "Đã bỏ chạy",
          "Đang chạy ngay lúc nói luôn luôn",
          "Thói quen"
        ],
        "answer": 2,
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
          "Chỉ với người khác",
          "Không; cũng có thể là hoàn tất",
          "Luôn luôn"
        ],
        "answer": 1,
        "why": "Sắc thái phụ thuộc ngữ cảnh."
      },
      {
        "prompt": "乗り遅れちゃった là dạng khẩu ngữ của?",
        "choices": [
          "乗り遅れておいた",
          "乗り遅れてある",
          "乗り遅れてしまった"
        ],
        "answer": 2,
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
          "と",
          "までに",
          "のに"
        ],
        "answer": 0,
        "why": "と chỉ kết quả thường xuyên."
      },
      {
        "prompt": "安い ở thể ば?",
        "choices": [
          "安かったば",
          "安ければ",
          "安いれば"
        ],
        "answer": 1,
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
          "Không bao giờ dùng ば với yêu cầu",
          "Có"
        ],
        "answer": 1,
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
          "を",
          "で"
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
          "Trợ từ nối nhưng",
          "Vị ngữ chính",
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
          "を",
          "までに",
          "から"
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
          "明日で会議があります",
          "明日を会議があります"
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
          "明日使うの資料",
          "明日使う資料",
          "明日使います資料"
        ],
        "answer": 1,
        "why": "V thể thường đứng ngay trước N."
      },
      {
        "prompt": "母が作った弁当を食べる: ai làm cơm?",
        "choices": [
          "Người ăn",
          "弁当",
          "母"
        ],
        "answer": 2,
        "why": "母 là chủ thể mệnh đề 作った."
      },
      {
        "prompt": "昨日会った人が来た: ai đến?",
        "choices": [
          "人",
          "Người nói",
          "昨日"
        ],
        "answer": 0,
        "why": "人が来た là câu chính."
      },
      {
        "prompt": "の có luôn thay được が trong mọi mệnh đề?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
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
          "のに",
          "なので",
          "ように"
        ],
        "answer": 1,
        "why": "Danh từ＋なので."
      },
      {
        "prompt": "Ngủ đủ mà vẫn buồn ngủ: 十分寝た（　）、眠い。",
        "choices": [
          "ために",
          "から",
          "のに"
        ],
        "answer": 2,
        "why": "のに diễn tả trái kỳ vọng."
      },
      {
        "prompt": "日本語が話せる（　）練習する。",
        "choices": [
          "ように",
          "のに",
          "から"
        ],
        "answer": 0,
        "why": "Khả năng mong muốn dùng ように."
      },
      {
        "prompt": "台風のため trong 電車が止まった chỉ gì?",
        "choices": [
          "So sánh",
          "Nguyên nhân",
          "Mục đích của tàu"
        ],
        "answer": 1,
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
          "ろっかい・ろっさつ",
          "ろくかい・ろっさつ",
          "ろっかい・ろくさつ"
        ],
        "answer": 2,
        "why": "階 có ngắt, 冊 không."
      },
      {
        "prompt": "Đếm sáu con mèo?",
        "choices": [
          "ろっぴき",
          "ろくひき",
          "ろくびき"
        ],
        "answer": 0,
        "why": "六匹 đọc ろっぴき."
      },
      {
        "prompt": "三階 có thể gặp cách đọc nào?",
        "choices": [
          "Chỉ みかい",
          "さんがい và さんかい",
          "Chỉ さんぱい"
        ],
        "answer": 1,
        "why": "Không loại biến thể さんかい."
      },
      {
        "prompt": "十本 có biến thể nào ngoài じゅっぽん?",
        "choices": [
          "じゅうぼん",
          "とおほん",
          "じっぽん"
        ],
        "answer": 2,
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
          "たった今",
          "もう",
          "まだ"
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
          "Một ly hôm qua",
          "Một ly vẫn chưa có"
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
          "よく外食する",
          "ほとんど外食しない",
          "いつも外食する"
        ],
        "answer": 1,
        "why": "ほとんど＋phủ định."
      },
      {
        "prompt": "Không khó lắm?",
        "choices": [
          "全然難しい",
          "たまに難しくない",
          "あまり難しくない"
        ],
        "answer": 2,
        "why": "あまり＋phủ định chỉ mức độ thấp."
      },
      {
        "prompt": "よく確認してください nghĩa là?",
        "choices": [
          "Hãy kiểm tra kỹ",
          "Thỉnh thoảng kiểm tra",
          "Không cần kiểm tra"
        ],
        "answer": 0,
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
  },
  "particle-de": {
    "intro": "で chỉ bối cảnh hoặc cách thức của sự việc, không chỉ nơi chốn. Hãy nhìn loại vị ngữ trước khi chọn で hay に.",
    "groups": [
      {
        "title": "Nơi hành động ↔ nơi tồn tại",
        "tip": "Đọc sách, làm việc dùng で; có người/vật ở một nơi thường dùng に.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "工場で働いています。",
            "kana": "こうじょうではたらいています。",
            "vi": "Tôi làm việc tại nhà máy.",
            "note": "Nơi hành động."
          },
          {
            "jp": "工場に事務所があります。",
            "kana": "こうじょうにじむしょがあります。",
            "vi": "Có văn phòng trong nhà máy.",
            "note": "Nơi tồn tại."
          }
        ]
      },
      {
        "title": "Phương tiện · phạm vi · nguyên nhân",
        "tip": "で có thể chỉ công cụ, ngôn ngữ, số người cùng làm, nguyên nhân hoặc thời lượng để đạt kết quả.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "日本語で説明します。",
            "kana": "にほんごでせつめいします。",
            "vi": "Tôi giải thích bằng tiếng Nhật.",
            "note": "Ngôn ngữ."
          },
          {
            "jp": "二時間で作業が終わりました。",
            "kana": "にじかんでさぎょうがおわりました。",
            "vi": "Công việc đã xong trong hai giờ.",
            "note": "Thời gian cần để hoàn thành."
          },
          {
            "jp": "この店で一番安い商品です。",
            "kana": "このみせでいちばんやすいしょうひんです。",
            "vi": "Đây là món rẻ nhất trong cửa hàng này.",
            "note": "Phạm vi so sánh."
          }
        ]
      },
      {
        "title": "Sự kiện ある",
        "tip": "Nơi diễn ra hội họp, lễ hội dùng で, khác nơi tồn tại của phòng họp hoặc vật.",
        "existing": [
          4
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "会議室で説明会があります。",
            "kana": "かいぎしつでせつめいかいがあります。",
            "vi": "Có buổi giải thích tại phòng họp.",
            "note": "Sự kiện."
          },
          {
            "jp": "二階に会議室があります。",
            "kana": "にかいにかいぎしつがあります。",
            "vi": "Có phòng họp ở tầng hai.",
            "note": "Tồn tại."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Giải thích bằng tiếng Nhật: 日本語（　）説明する。",
        "choices": [
          "に",
          "で",
          "を"
        ],
        "answer": 1,
        "why": "で đánh dấu ngôn ngữ."
      },
      {
        "prompt": "Có phòng họp ở tầng 2: 二階（　）会議室がある。",
        "choices": [
          "へ",
          "で",
          "に"
        ],
        "answer": 2,
        "why": "に chỉ nơi tồn tại."
      },
      {
        "prompt": "二時間で終わった: で chỉ gì?",
        "choices": [
          "Thời lượng để hoàn thành",
          "Điểm bắt đầu",
          "Vị trí tồn tại"
        ],
        "answer": 0,
        "why": "で biểu thị thời gian cần đạt kết quả."
      },
      {
        "prompt": "Có buổi họp ở phòng này: この部屋（　）会議がある。",
        "choices": [
          "を",
          "で",
          "へ"
        ],
        "answer": 1,
        "why": "Sự kiện diễn ra ở nơi dùng で."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-ga": {
    "intro": "が xác định chủ thể hoặc đối tượng của một số vị ngữ trạng thái; は đưa chủ đề hoặc đối chiếu. Không mặc định が luôn là thông tin mới.",
    "groups": [
      {
        "title": "Xác định ai/cái gì",
        "tip": "が trả lời trọng tâm 誰が・何が và mô tả sự việc.",
        "existing": [
          0,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "何が壊れましたか。",
            "kana": "なにがこわれましたか。",
            "vi": "Cái gì đã hỏng?",
            "note": "Hỏi chủ thể thay đổi trạng thái."
          },
          {
            "jp": "機械が壊れました。",
            "kana": "きかいがこわれました。",
            "vi": "Máy đã hỏng.",
            "note": "Trả lời cái gì hỏng."
          }
        ]
      },
      {
        "title": "Chủ đề và đối lập",
        "tip": "は có thể đưa chủ thể hoặc đối tượng lên làm chủ đề, không giới hạn thông tin cũ.",
        "existing": [
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "今日は私が担当します。",
            "kana": "きょうはわたしがたんとうします。",
            "vi": "Hôm nay tôi là người phụ trách.",
            "note": "は chủ đề thời gian; が xác định người."
          },
          {
            "jp": "肉は食べますが、魚は食べません。",
            "kana": "にくはたべますが、さかなはたべません。",
            "vi": "Tôi ăn thịt nhưng không ăn cá.",
            "note": "は đối chiếu; が giữa vế là liên từ."
          }
        ]
      },
      {
        "title": "Cảm nhận và khả năng",
        "tip": "好き・分かる・できる thường dùng が; khả năng cũng có thể dùng を. Không cấm を tuyệt đối.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "私は音楽が好きです。",
            "kana": "わたしはおんがくがすきです。",
            "vi": "Tôi thích âm nhạc.",
            "note": "が đánh dấu đối tượng sở thích."
          },
          {
            "jp": "漢字が読めます。",
            "kana": "かんじがよめます。",
            "vi": "Tôi đọc được Kanji.",
            "note": "が đánh dấu đối tượng khả năng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "何が壊れた？ — 機械（　）壊れた。",
        "choices": [
          "で",
          "を",
          "が"
        ],
        "answer": 2,
        "why": "が trả lời trọng tâm."
      },
      {
        "prompt": "今日は私が担当する: は chỉ gì?",
        "choices": [
          "Chủ đề thời gian",
          "Người làm",
          "Đối tượng"
        ],
        "answer": 0,
        "why": "今日 là chủ đề thời gian."
      },
      {
        "prompt": "音楽が好き: が đánh dấu gì?",
        "choices": [
          "Thời hạn",
          "Đối tượng sở thích",
          "Địa điểm"
        ],
        "answer": 1,
        "why": "好き thường có đối tượng が."
      },
      {
        "prompt": "が trong 肉は食べるが、魚は食べない là?",
        "choices": [
          "Đánh dấu người ăn",
          "Công cụ",
          "Nối vế đối lập"
        ],
        "answer": 2,
        "why": "が ở cuối vế nối hai mệnh đề."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-ni": {
    "intro": "に xác định đích, điểm thời gian, vị trí tồn tại hoặc người nhận; へ chủ yếu chỉ hướng. Với động từ đi lại cả hai thường hợp lệ.",
    "groups": [
      {
        "title": "Đích đến ↔ hướng",
        "tip": "に nhấn điểm đến; へ nhấn hướng đi. Không bắt buộc phân biệt trong mọi câu 行く.",
        "existing": [
          2
        ],
        "rules": [
          0,
          1
        ],
        "extra": [
          {
            "jp": "駅に着きました。",
            "kana": "えきにつきました。",
            "vi": "Tôi đã đến ga.",
            "note": "着く thường dùng に chỉ điểm đến."
          },
          {
            "jp": "東京へ向かいます。",
            "kana": "とうきょうへむかいます。",
            "vi": "Tôi hướng về Tokyo.",
            "note": "へ chỉ hướng."
          }
        ]
      },
      {
        "title": "Người nhận · vị trí",
        "tip": "に đánh dấu người nhận thông tin/vật hoặc nơi có người/vật.",
        "existing": [
          1,
          3
        ],
        "rules": [],
        "extra": [
          {
            "jp": "上司に報告します。",
            "kana": "じょうしにほうこくします。",
            "vi": "Tôi báo cáo cho cấp trên.",
            "note": "Đối tượng tiếp nhận."
          },
          {
            "jp": "机の上に鍵があります。",
            "kana": "つくえのうえにかぎがあります。",
            "vi": "Có chìa khóa trên bàn.",
            "note": "Tồn tại."
          }
        ]
      },
      {
        "title": "Mốc thời gian",
        "tip": "Giờ, ngày cụ thể thường có に; thời gian tương đối như 明日 thường không cần.",
        "existing": [
          0
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "月曜日に出発します。",
            "kana": "げつようびにしゅっぱつします。",
            "vi": "Tôi khởi hành thứ Hai.",
            "note": "Mốc cụ thể."
          },
          {
            "jp": "明日、出発します。",
            "kana": "あした、しゅっぱつします。",
            "vi": "Tôi khởi hành ngày mai.",
            "note": "Thời gian tương đối."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Đã đến ga: 駅（　）着いた。",
        "choices": [
          "に",
          "を",
          "で"
        ],
        "answer": 0,
        "why": "着く nhận điểm đến に."
      },
      {
        "prompt": "Báo cáo cho cấp trên: 上司（　）報告する。",
        "choices": [
          "で",
          "に",
          "を"
        ],
        "answer": 1,
        "why": "に đánh dấu người tiếp nhận."
      },
      {
        "prompt": "Ngày mai khởi hành: cách thông thường?",
        "choices": [
          "明日を出発する",
          "明日で出発する",
          "明日、出発する"
        ],
        "answer": 2,
        "why": "明日 thường không cần に."
      },
      {
        "prompt": "東京に行く và 東京へ行く có thể đều đúng?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 1,
        "why": "Cả hai dùng với 行く; sắc thái có thể khác."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-wo": {
    "intro": "を thường chỉ đối tượng trực tiếp nhưng với động từ di chuyển còn chỉ nơi đi qua hoặc nơi rời khỏi.",
    "groups": [
      {
        "title": "Đối tượng bị tác động",
        "tip": "Xác định vật được đọc, mua, sửa, viết.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "資料を確認します。",
            "kana": "しりょうをかくにんします。",
            "vi": "Tôi kiểm tra tài liệu.",
            "note": "Đối tượng kiểm tra."
          },
          {
            "jp": "自転車を修理しました。",
            "kana": "じてんしゃをしゅうりしました。",
            "vi": "Tôi sửa xe đạp.",
            "note": "Đối tượng sửa."
          }
        ]
      },
      {
        "title": "Không gian đi qua",
        "tip": "を với 歩く・渡る・通る chỉ tuyến đường; で chỉ nơi thực hiện hành động.",
        "existing": [
          1,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "廊下を歩きます。",
            "kana": "ろうかをあるきます。",
            "vi": "Đi dọc hành lang.",
            "note": "Lộ trình."
          },
          {
            "jp": "公園で体操します。",
            "kana": "こうえんでたいそうします。",
            "vi": "Tập thể dục ở công viên.",
            "note": "Nơi hoạt động, không nhấn lộ trình."
          }
        ]
      },
      {
        "title": "Nơi rời khỏi ↔ đích đến",
        "tip": "出る dùng を cho nơi rời; 入る dùng に cho nơi vào.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "電車を降ります。",
            "kana": "でんしゃをおります。",
            "vi": "Xuống tàu.",
            "note": "Nơi/phương tiện rời khỏi."
          },
          {
            "jp": "部屋に入ります。",
            "kana": "へやにはいります。",
            "vi": "Vào phòng.",
            "note": "Đích đến."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Kiểm tra tài liệu: 資料（　）確認する。",
        "choices": [
          "を",
          "へ",
          "で"
        ],
        "answer": 0,
        "why": "を đánh dấu đối tượng."
      },
      {
        "prompt": "廊下を歩く: を chỉ gì?",
        "choices": [
          "Người nhận",
          "Tuyến đường",
          "Thời lượng"
        ],
        "answer": 1,
        "why": "Đi qua hành lang."
      },
      {
        "prompt": "Vào phòng: 部屋（　）入る。",
        "choices": [
          "を",
          "で",
          "に"
        ],
        "answer": 2,
        "why": "に chỉ đích."
      },
      {
        "prompt": "Có を có chắc là tha động từ?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 0,
        "why": "を còn chỉ tuyến đường, điểm rời."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-to-ya": {
    "intro": "と nối các mục được nêu, や・など liệt kê mở; と còn chỉ người cùng tham gia và nội dung trích dẫn.",
    "groups": [
      {
        "title": "Liệt kê đóng ↔ mở",
        "tip": "と nêu các mục như một nhóm; や nêu ví dụ, không cần liệt kê hết.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "りんごとみかんを買いました。",
            "kana": "りんごとみかんをかいました。",
            "vi": "Tôi mua táo và quýt.",
            "note": "Hai mục được nêu cùng nhau."
          },
          {
            "jp": "りんごやみかんなどを売っています。",
            "kana": "りんごやみかんなどをうっています。",
            "vi": "Có bán táo, quýt và các loại khác.",
            "note": "Liệt kê mở."
          }
        ]
      },
      {
        "title": "Cùng làm · trao đổi",
        "tip": "と đánh dấu người cùng thực hiện hoặc đối tác tương tác, tùy động từ.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "同僚と相談します。",
            "kana": "どうりょうとそうだんします。",
            "vi": "Tôi bàn bạc với đồng nghiệp.",
            "note": "Đối tác cùng trao đổi."
          },
          {
            "jp": "家族と旅行します。",
            "kana": "かぞくとりょこうします。",
            "vi": "Tôi đi du lịch cùng gia đình.",
            "note": "Người cùng tham gia."
          }
        ]
      },
      {
        "title": "Trích lời và suy nghĩ",
        "tip": "Mệnh đề thể thường＋と＋言う／思う. Không dùng や thay と.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "明日は雨だと思います。",
            "kana": "あしたはあめだとおもいます。",
            "vi": "Tôi nghĩ mai trời mưa.",
            "note": "Danh từ＋だ＋と."
          },
          {
            "jp": "田中さんは「行きます」と言いました。",
            "kana": "たなかさんは「いきます」といいました。",
            "vi": "Anh Tanaka nói: Tôi sẽ đi.",
            "note": "Trích trực tiếp giữ lời nói."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Liệt kê ví dụ, còn loại khác: りんご（　）みかんなど。",
        "choices": [
          "や",
          "へ",
          "に"
        ],
        "answer": 0,
        "why": "や liệt kê mở."
      },
      {
        "prompt": "Bàn bạc cùng đồng nghiệp: 同僚（　）相談する。",
        "choices": [
          "を",
          "と",
          "が"
        ],
        "answer": 1,
        "why": "と chỉ đối tác trao đổi."
      },
      {
        "prompt": "雨だ（　）思う。",
        "choices": [
          "や",
          "など",
          "と"
        ],
        "answer": 2,
        "why": "と đánh dấu suy nghĩ."
      },
      {
        "prompt": "AとB có khẳng định ngoài A, B không tồn tại gì khác?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
        "why": "Chỉ nhóm các mục đang được nêu."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-no-mo": {
    "intro": "の tạo quan hệ bổ nghĩa hoặc danh từ hóa; も thêm đối tượng tương tự, cũng có thể nhấn lượng hoặc toàn bộ phủ định.",
    "groups": [
      {
        "title": "NのN · quan hệ giữa danh từ",
        "tip": "Không chỉ sở hữu: nguồn gốc, loại, nội dung, vị trí đều có thể dùng の.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "日本の会社",
            "kana": "にほんのかいしゃ",
            "vi": "Công ty Nhật Bản",
            "note": "Nguồn gốc/thuộc tính."
          },
          {
            "jp": "机の上",
            "kana": "つくえのうえ",
            "vi": "Trên bàn",
            "note": "Quan hệ vị trí."
          }
        ]
      },
      {
        "title": "も · thêm và kết hợp",
        "tip": "も có thể thay は・が・を; giữ に・で trong にも・でも khi cần.",
        "existing": [
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "私も参加します。",
            "kana": "わたしもさんかします。",
            "vi": "Tôi cũng tham gia.",
            "note": "Thêm chủ thể."
          },
          {
            "jp": "大阪にも行きました。",
            "kana": "おおさかにもいきました。",
            "vi": "Tôi cũng đã đến Osaka.",
            "note": "に＋も giữ đích đến."
          },
          {
            "jp": "三時間も待ちました。",
            "kana": "さんじかんもまちました。",
            "vi": "Tôi đợi tới ba tiếng.",
            "note": "Nhấn lượng lớn theo cảm nhận."
          }
        ]
      },
      {
        "title": "疑問詞＋も · danh từ hóa",
        "tip": "誰も／何も＋phủ định mang nghĩa toàn bộ phủ định. V＋の tạo cụm danh từ.",
        "existing": [
          2,
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "何も食べていません。",
            "kana": "なにもたべていません。",
            "vi": "Tôi chưa ăn gì cả.",
            "note": "何も＋phủ định."
          },
          {
            "jp": "本を読むのが好きです。",
            "kana": "ほんをよむのがすきです。",
            "vi": "Tôi thích đọc sách.",
            "note": "の danh từ hóa hành động."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "日本の会社: の chỉ gì?",
        "choices": [
          "Thuộc tính/nguồn gốc",
          "Thời hạn",
          "Phủ định"
        ],
        "answer": 0,
        "why": "の nối hai danh từ."
      },
      {
        "prompt": "Cũng đến Osaka: 大阪（　）行った。",
        "choices": [
          "をも",
          "にも",
          "がも"
        ],
        "answer": 1,
        "why": "に＋も giữ đích đến."
      },
      {
        "prompt": "何も食べなかった nghĩa là?",
        "choices": [
          "Ăn một món",
          "Ăn mọi thứ",
          "Không ăn gì"
        ],
        "answer": 2,
        "why": "何も＋phủ định."
      },
      {
        "prompt": "読書するのが好き: の làm gì?",
        "choices": [
          "Danh từ hóa",
          "Chỉ đích",
          "Chỉ nguyên nhân"
        ],
        "answer": 0,
        "why": "の tạo cụm danh từ."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-focus": {
    "intro": "だけ và しか đều giới hạn nhưng しか yêu cầu vị ngữ phủ định trong mẫu này. ばかり và くらい có trọng tâm khác.",
    "groups": [
      {
        "title": "だけ ↔ しか",
        "tip": "だけ dùng với khẳng định hoặc phủ định tùy nghĩa; しか＋phủ định giới hạn không còn gì khác.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "水だけ飲みました。",
            "kana": "みずだけのみました。",
            "vi": "Tôi chỉ uống nước.",
            "note": "Giới hạn trung tính."
          },
          {
            "jp": "水しか飲みませんでした。",
            "kana": "みずしかのみませんでした。",
            "vi": "Tôi không uống gì ngoài nước.",
            "note": "Nhấn loại duy nhất."
          }
        ]
      },
      {
        "title": "ばかり · thiên lệch hoặc vừa mới",
        "tip": "Nばかり／Vてばかり nhấn lặp lại; Vたばかり là vừa mới theo cảm nhận.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "休みの日は寝てばかりいます。",
            "kana": "やすみのひはねてばかりいます。",
            "vi": "Ngày nghỉ tôi cứ ngủ suốt.",
            "note": "Vてばかり."
          },
          {
            "jp": "日本に来たばかりです。",
            "kana": "にほんにきたばかりです。",
            "vi": "Tôi mới đến Nhật.",
            "note": "Vたばかり, không ấn định thời gian."
          }
        ]
      },
      {
        "title": "くらい · ước lượng",
        "tip": "Không phải con số chính xác; くらい／ぐらい đều dùng.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "三十分ぐらいかかります。",
            "kana": "さんじゅっぷんぐらいかかります。",
            "vi": "Mất khoảng 30 phút.",
            "note": "Ước lượng."
          },
          {
            "jp": "一人でできるくらい簡単です。",
            "kana": "ひとりでできるくらいかんたんです。",
            "vi": "Dễ đến mức có thể tự làm một mình.",
            "note": "Mức độ."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Chỉ có nước: 水しか（　）。",
        "choices": [
          "あります",
          "ありません",
          "でした"
        ],
        "answer": 1,
        "why": "しか đi với phủ định."
      },
      {
        "prompt": "来たばかり nghĩa là?",
        "choices": [
          "Không đến",
          "Cứ đến liên tục",
          "Vừa mới đến"
        ],
        "answer": 2,
        "why": "Vたばかり chỉ việc mới hoàn thành."
      },
      {
        "prompt": "Khoảng 30 phút?",
        "choices": [
          "三十分ぐらい",
          "三十分こそ",
          "三十分しか"
        ],
        "answer": 0,
        "why": "ぐらい biểu thị ước lượng."
      },
      {
        "prompt": "Vてばかり nhấn gì?",
        "choices": [
          "Khả năng",
          "Cứ lặp lại một việc",
          "Thời hạn chót"
        ],
        "answer": 1,
        "why": "Nhấn thiên về một hành động."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-comparison": {
    "intro": "より đặt mốc so sánh, ほど biểu thị mức độ và cấu trúc không bằng, くらい chỉ mức độ hoặc lượng xấp xỉ.",
    "groups": [
      {
        "title": "AよりBのほうが",
        "tip": "B hơn A; có thể đưa B làm chủ đề rồi dùng Aより.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "バスより電車のほうが速いです。",
            "kana": "バスよりでんしゃのほうがはやいです。",
            "vi": "Tàu điện nhanh hơn xe buýt.",
            "note": "A là mốc so sánh."
          },
          {
            "jp": "電車はバスより速いです。",
            "kana": "でんしゃはバスよりはやいです。",
            "vi": "Tàu điện nhanh hơn xe buýt.",
            "note": "Cùng quan hệ, trật tự khác."
          }
        ]
      },
      {
        "title": "Aほど～ない",
        "tip": "Chủ thể không đạt mức của A. ほど cũng có thể chỉ mức độ trong câu khẳng định.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "この部屋は前の部屋ほど広くないです。",
            "kana": "このへやはまえのへやほどひろくないです。",
            "vi": "Phòng này không rộng bằng phòng trước.",
            "note": "So sánh không bằng."
          },
          {
            "jp": "立っていられないほど疲れました。",
            "kana": "たっていられないほどつかれました。",
            "vi": "Mệt đến mức không đứng nổi.",
            "note": "Mức độ."
          }
        ]
      },
      {
        "title": "くらい · より chỉ điểm bắt đầu",
        "tip": "くらい thường ước lượng; より còn dùng chỉ mốc bắt đầu trong thông báo trang trọng.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "千円ぐらいです。",
            "kana": "せんえんぐらいです。",
            "vi": "Khoảng 1.000 yên.",
            "note": "Ước lượng."
          },
          {
            "jp": "九時より受付を開始します。",
            "kana": "くじよりうけつけをかいしします。",
            "vi": "Bắt đầu tiếp nhận từ 9 giờ.",
            "note": "より chỉ thời điểm bắt đầu, không so sánh."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Tàu nhanh hơn xe buýt: バス（　）電車のほうが速い。",
        "choices": [
          "しか",
          "までに",
          "より"
        ],
        "answer": 2,
        "why": "より là mốc so sánh."
      },
      {
        "prompt": "前の部屋ほど広くない: nghĩa?",
        "choices": [
          "Không rộng bằng phòng trước",
          "Rộng hơn phòng trước",
          "Rộng bằng phòng trước"
        ],
        "answer": 0,
        "why": "ほど＋phủ định."
      },
      {
        "prompt": "九時より受付開始: より chỉ gì?",
        "choices": [
          "Mức độ",
          "Mốc bắt đầu",
          "So sánh giá"
        ],
        "answer": 1,
        "why": "より có nghĩa từ trong thông báo."
      },
      {
        "prompt": "ほど có bắt buộc đi với phủ định không?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 0,
        "why": "ほど cũng nêu mức độ câu khẳng định."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-emphasis": {
    "intro": "でも gợi lựa chọn hoặc trường hợp cực hạn; さえ và こそ nhấn trọng tâm theo cách khác; って là dạng hội thoại.",
    "groups": [
      {
        "title": "でも · ví dụ nhẹ hoặc cực hạn",
        "tip": "Nでも trong lời mời là một lựa chọn. Với 子どもでも, nhấn ngay cả đối tượng đó.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "散歩でもしませんか。",
            "kana": "さんぽでもしませんか。",
            "vi": "Đi dạo hay làm gì đó không?",
            "note": "Gợi một lựa chọn."
          },
          {
            "jp": "初心者でも使えます。",
            "kana": "しょしんしゃでもつかえます。",
            "vi": "Ngay cả người mới cũng dùng được.",
            "note": "Nêu trường hợp cực hạn."
          }
        ]
      },
      {
        "title": "さえ ↔ こそ",
        "tip": "さえ nêu điều tối thiểu/cực hạn, こそ nhấn chính đối tượng hoặc nguyên nhân.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "名前さえ覚えていません。",
            "kana": "なまえさえおぼえていません。",
            "vi": "Tôi không nhớ nổi cả tên.",
            "note": "Điều tối thiểu cũng không."
          },
          {
            "jp": "今こそ始める時です。",
            "kana": "いまこそはじめるときです。",
            "vi": "Chính bây giờ là lúc bắt đầu.",
            "note": "Nhấn thời điểm."
          }
        ]
      },
      {
        "title": "って · khẩu ngữ",
        "tip": "Dùng trích lời hoặc nêu chủ đề trong giao tiếp; văn trang trọng chọn cách tương ứng と／という／は.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "明日来るって言ってたよ。",
            "kana": "あしたくるっていってたよ。",
            "vi": "Người ấy nói mai sẽ đến đấy.",
            "note": "って trích lời; ていた→てた."
          },
          {
            "jp": "この言葉ってどういう意味？",
            "kana": "このことばってどういういみ？",
            "vi": "Từ này nghĩa là gì vậy?",
            "note": "って nêu chủ đề thân mật."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Gợi đi dạo: 散歩（　）しませんか。",
        "choices": [
          "しか",
          "こそ",
          "でも"
        ],
        "answer": 2,
        "why": "でも nêu lựa chọn."
      },
      {
        "prompt": "Chính bây giờ: 今（　）始めよう。",
        "choices": [
          "こそ",
          "へ",
          "しか"
        ],
        "answer": 0,
        "why": "こそ nhấn thời điểm."
      },
      {
        "prompt": "名前さえ覚えていない nghĩa là?",
        "choices": [
          "Chỉ nhớ tên",
          "Ngay cả tên cũng không nhớ",
          "Nhớ tên rất rõ"
        ],
        "answer": 1,
        "why": "さえ nhấn cực hạn."
      },
      {
        "prompt": "Dạng trang trọng thay 来るって言った?",
        "choices": [
          "来るで言いました",
          "来るや言いました",
          "来ると言いました"
        ],
        "answer": 2,
        "why": "と đánh dấu trích lời."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-complex": {
    "intro": "Những cụm trợ từ N2 có nhiều nghĩa. Xác định chủ đề, đối tượng hướng tới, điều kiện/nguyên nhân hay tư cách.",
    "groups": [
      {
        "title": "について ↔ に対して",
        "tip": "について là về chủ đề; に対して hướng tới đối tượng, cũng có thể đối chiếu hai sự việc.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "安全対策について話し合います。",
            "kana": "あんぜんたいさくについてはなしあいます。",
            "vi": "Bàn bạc về biện pháp an toàn.",
            "note": "Chủ đề bàn luận."
          },
          {
            "jp": "客の苦情に対して対応しました。",
            "kana": "きゃくのくじょうにたいしてたいおうしました。",
            "vi": "Đã xử lý phản ánh của khách.",
            "note": "Đối tượng phản hồi."
          },
          {
            "jp": "兄は外向的なのに対して、弟は内向的です。",
            "kana": "あにはがいこうてきなのにたいして、おとうとはないこうてきです。",
            "vi": "Anh hướng ngoại, trái lại em hướng nội.",
            "note": "Đối chiếu hai đặc điểm."
          }
        ]
      },
      {
        "title": "によって · tùy, nguyên nhân, phương thức",
        "tip": "Từ đứng trước và vị ngữ giúp phân biệt nghĩa.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "人によって考え方が違います。",
            "kana": "ひとによってかんがえかたがちがいます。",
            "vi": "Cách nghĩ khác nhau tùy người.",
            "note": "Biến đổi theo đối tượng."
          },
          {
            "jp": "地震によって建物が壊れました。",
            "kana": "じしんによってたてものがこわれました。",
            "vi": "Tòa nhà hư hại do động đất.",
            "note": "Nguyên nhân."
          },
          {
            "jp": "この装置はセンサーによって温度を測定します。",
            "kana": "このそうちはセンサーによっておんどをそくていします。",
            "vi": "Thiết bị này đo nhiệt độ bằng cảm biến.",
            "note": "Phương thức; cách nói kỹ thuật."
          }
        ]
      },
      {
        "title": "として · tư cách",
        "tip": "Nとして chỉ vai trò hoặc lập trường, không phải đối tượng bàn luận.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "通訳として働いています。",
            "kana": "つうやくとしてはたらいています。",
            "vi": "Tôi làm việc với tư cách phiên dịch.",
            "note": "Vai trò."
          },
          {
            "jp": "参考資料として使います。",
            "kana": "さんこうしりょうとしてつかいます。",
            "vi": "Dùng làm tài liệu tham khảo.",
            "note": "Mục đích sử dụng với tư cách một loại tài liệu."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Bàn về biện pháp an toàn: 安全対策（　）話し合う。",
        "choices": [
          "について",
          "に応じて",
          "として"
        ],
        "answer": 0,
        "why": "について nêu chủ đề."
      },
      {
        "prompt": "Cách nghĩ khác nhau tùy người: 人（　）違う。",
        "choices": [
          "として",
          "によって",
          "について"
        ],
        "answer": 1,
        "why": "によって chỉ biến đổi tùy người."
      },
      {
        "prompt": "Làm việc với tư cách phiên dịch: 通訳（　）働く。",
        "choices": [
          "について",
          "に対して",
          "として"
        ],
        "answer": 2,
        "why": "として chỉ vai trò."
      },
      {
        "prompt": "兄は外向的なのに対して、弟は内向的: に対して chỉ gì?",
        "choices": [
          "Đối chiếu",
          "Phương thức",
          "Tư cách"
        ],
        "answer": 0,
        "why": "Hai tình hình tương phản."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "particle-deadline": {
    "intro": "まで nói mốc cuối kéo dài; までに nói hạn xảy ra/hoàn thành một việc. Cả hai đều có thể đi sau danh từ thời gian hoặc mệnh đề.",
    "groups": [
      {
        "title": "まで · kéo dài",
        "tip": "Hành động hoặc trạng thái tiếp tục đến mốc cuối.",
        "existing": [
          0,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "雨がやむまで待ちます。",
            "kana": "あめがやむまでまちます。",
            "vi": "Tôi chờ đến khi mưa tạnh.",
            "note": "Mệnh đề＋まで."
          },
          {
            "jp": "十時まで店は開いています。",
            "kana": "じゅうじまでみせはあいています。",
            "vi": "Cửa hàng mở đến 10 giờ.",
            "note": "Trạng thái kéo dài."
          }
        ]
      },
      {
        "title": "までに · hạn chót",
        "tip": "Hành động cần xảy ra/hoàn thành trước hoặc đúng mốc.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "会議が始まるまでに準備します。",
            "kana": "かいぎがはじまるまでにじゅんびします。",
            "vi": "Tôi chuẩn bị xong trước khi cuộc họp bắt đầu.",
            "note": "Hạn theo sự kiện."
          },
          {
            "jp": "月末までに支払います。",
            "kana": "げつまつまでにしはらいます。",
            "vi": "Tôi thanh toán chậm nhất cuối tháng.",
            "note": "Hạn thanh toán."
          }
        ]
      },
      {
        "title": "Cùng mốc, khác mục tiêu",
        "tip": "待つ nhấn kéo dài; 来る nhấn việc đến đúng hạn.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "八時まで待ってください。",
            "kana": "はちじまでまってください。",
            "vi": "Hãy chờ đến 8 giờ.",
            "note": "Kéo dài việc chờ."
          },
          {
            "jp": "八時までに来てください。",
            "kana": "はちじまでにきてください。",
            "vi": "Hãy đến chậm nhất 8 giờ.",
            "note": "Đến sớm hơn được."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Chờ đến mưa tạnh: 雨がやむ（　）待つ。",
        "choices": [
          "までに",
          "まで",
          "から"
        ],
        "answer": 1,
        "why": "待つ kéo dài tới mốc."
      },
      {
        "prompt": "Thanh toán chậm nhất cuối tháng: 月末（　）支払う。",
        "choices": [
          "を",
          "から",
          "までに"
        ],
        "answer": 2,
        "why": "までに là hạn."
      },
      {
        "prompt": "八時まで待つ nghĩa là?",
        "choices": [
          "Chờ kéo dài đến 8 giờ",
          "Đến trước 8 giờ",
          "Bắt đầu chờ lúc 8 giờ"
        ],
        "answer": 0,
        "why": "まで chỉ điểm cuối."
      },
      {
        "prompt": "までに có thể đứng sau mệnh đề?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 1,
        "why": "会議が始まるまでに là ví dụ."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "particle-minimum": {
    "intro": "さえ chỉ tối thiểu/cực hạn; まで có thể mở rộng phạm vi tới trường hợp bất ngờ; こそ nhấn chính trọng tâm.",
    "groups": [
      {
        "title": "さえ～ば · điều kiện tối thiểu",
        "tip": "Chỉ cần điều kiện được nhấn là đủ theo nhận định người nói.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "住所さえ分かれば、送れます。",
            "kana": "じゅうしょさえわかれば、おくれます。",
            "vi": "Chỉ cần biết địa chỉ là gửi được.",
            "note": "Điều kiện tối thiểu."
          },
          {
            "jp": "時間さえあれば、行きたいです。",
            "kana": "じかんさえあれば、いきたいです。",
            "vi": "Chỉ cần có thời gian thì tôi muốn đi.",
            "note": "Không khẳng định thời gian thực tế."
          }
        ]
      },
      {
        "title": "まで ↔ さえ · bất ngờ/cực hạn",
        "tip": "まで mở phạm vi đến đối tượng bất ngờ; さえ nhấn điều tối thiểu cũng không. Có ngữ cảnh dùng được cả hai.",
        "existing": [
          1,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "先生まで驚いていました。",
            "kana": "せんせいまでおどろいていました。",
            "vi": "Ngay cả giáo viên cũng ngạc nhiên.",
            "note": "Phạm vi mở rộng."
          },
          {
            "jp": "理由さえ分かりません。",
            "kana": "りゆうさえわかりません。",
            "vi": "Ngay cả lý do cũng không hiểu.",
            "note": "Nhấn mức tối thiểu."
          }
        ]
      },
      {
        "title": "こそ · chính điều đó",
        "tip": "Nこそ nhấn đối tượng/thời điểm; からこそ nhấn chính vì lý do đó.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "今日こそ終わらせます。",
            "kana": "きょうこそおわらせます。",
            "vi": "Chính hôm nay tôi sẽ làm cho xong.",
            "note": "Quyết tâm."
          },
          {
            "jp": "大切だからこそ、慎重に考えます。",
            "kana": "たいせつだからこそ、しんちょうにかんがえます。",
            "vi": "Chính vì quan trọng nên tôi cân nhắc kỹ.",
            "note": "Nhấn lý do."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Chỉ cần biết địa chỉ: 住所（　）分かれば送れる。",
        "choices": [
          "ほど",
          "さえ",
          "しか"
        ],
        "answer": 1,
        "why": "さえ～ば nêu tối thiểu."
      },
      {
        "prompt": "Ngay cả giáo viên cũng ngạc nhiên: 先生まで驚いた nhấn?",
        "choices": [
          "Thời hạn",
          "Người duy nhất",
          "Phạm vi bất ngờ"
        ],
        "answer": 2,
        "why": "まで mở rộng phạm vi."
      },
      {
        "prompt": "大切だからこそ: こそ nhấn gì?",
        "choices": [
          "Chính lý do",
          "Phương tiện",
          "Mốc thời gian"
        ],
        "answer": 0,
        "why": "からこそ nhấn nguyên nhân."
      },
      {
        "prompt": "さえ và まで có thể chồng lấn nghĩa?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 0,
        "why": "Đều có thể nhấn trường hợp cực hạn."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 格助詞",
        "url": "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/053.html"
      },
      {
        "label": "TUFS · 副助詞",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/095.html"
      }
    ]
  },
  "adverb-time-extra": {
    "intro": "Xác định đang nói một điểm trong quá khứ, thời điểm sắp tới hay cả một khoảng. Không quy đổi các từ này thành số phút cố định.",
    "groups": [
      {
        "title": "すぐ ↔ さっき",
        "tip": "すぐ chỉ ngay/sớm so với một mốc; さっき chỉ quá khứ gần. たった今 nhấn sát thời điểm nói.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "さっき資料を送りました。",
            "kana": "さっきしりょうをおくりました。",
            "vi": "Tôi vừa gửi tài liệu lúc nãy.",
            "note": "Quá khứ gần."
          },
          {
            "jp": "着いたらすぐ連絡します。",
            "kana": "ついたらすぐれんらくします。",
            "vi": "Đến nơi tôi sẽ liên lạc ngay.",
            "note": "すぐ tính từ lúc đến."
          }
        ]
      },
      {
        "title": "そのうち ↔ しばらく",
        "tip": "そのうち là lúc nào đó trong tương lai, しばらく là một khoảng thời gian.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "そのうち会いましょう。",
            "kana": "そのうちあいましょう。",
            "vi": "Hôm nào đó gặp nhau nhé.",
            "note": "Không hẹn thời điểm cụ thể."
          },
          {
            "jp": "しばらく会っていません。",
            "kana": "しばらくあっていません。",
            "vi": "Đã một thời gian không gặp.",
            "note": "Khoảng thời gian tới hiện tại."
          }
        ]
      },
      {
        "title": "そろそろ · gần đến lúc",
        "tip": "Gần thời điểm dự kiến hoặc nên hành động, không nhất thiết ngay lập tức.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "そろそろ会議が始まります。",
            "kana": "そろそろかいぎがはじまります。",
            "vi": "Sắp đến lúc cuộc họp bắt đầu.",
            "note": "Gần thời điểm."
          },
          {
            "jp": "そろそろ帰りましょう。",
            "kana": "そろそろかえりましょう。",
            "vi": "Đến lúc về rồi, về thôi.",
            "note": "Gợi hành động."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Vừa gửi tài liệu lúc nãy?",
        "choices": [
          "そのうち送る",
          "さっき送った",
          "しばらく待つ"
        ],
        "answer": 1,
        "why": "さっき chỉ quá khứ gần."
      },
      {
        "prompt": "Sau khi đến sẽ liên lạc ngay: 着いたら（　）連絡する。",
        "choices": [
          "そのうち",
          "さっき",
          "すぐ"
        ],
        "answer": 2,
        "why": "すぐ nhấn ngay sau mốc."
      },
      {
        "prompt": "Một khoảng thời gian không xác định?",
        "choices": [
          "しばらく",
          "たった今",
          "さっき"
        ],
        "answer": 0,
        "why": "しばらく là khoảng."
      },
      {
        "prompt": "Sắp đến lúc về?",
        "choices": [
          "たった今帰ろう",
          "そろそろ帰ろう",
          "さっき帰ろう"
        ],
        "answer": 1,
        "why": "そろそろ gợi gần đến lúc."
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
  "adverb-frequency": {
    "intro": "Tần suất là mức lặp lại tương đối, không phải phần trăm cố định. Chọn theo thói quen thực và vị ngữ khẳng định/phủ định.",
    "groups": [
      {
        "title": "いつも・よく・時々・たまに",
        "tip": "いつも thường là luôn; よく thường xuyên; 時々/たまに đôi lúc, tùy ngữ cảnh.",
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
            "jp": "よく自転車で通勤します。",
            "kana": "よくじてんしゃでつうきんします。",
            "vi": "Tôi thường đi làm bằng xe đạp.",
            "note": "Tần suất."
          },
          {
            "jp": "たまに弁当を作ります。",
            "kana": "たまにべんとうをつくります。",
            "vi": "Thỉnh thoảng tôi làm cơm hộp.",
            "note": "Không thường xuyên."
          }
        ]
      },
      {
        "title": "あまり・ほとんど・全然",
        "tip": "Với phủ định: không nhiều, hầu như không, hoàn toàn không.",
        "existing": [
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "あまり外食しません。",
            "kana": "あまりがいしょくしません。",
            "vi": "Tôi không ăn ngoài nhiều.",
            "note": "Tần suất thấp."
          },
          {
            "jp": "全然飲みません。",
            "kana": "ぜんぜんのみません。",
            "vi": "Tôi hoàn toàn không uống.",
            "note": "Phủ định mạnh."
          }
        ]
      },
      {
        "title": "Không gán tỷ lệ cứng",
        "tip": "ほとんど cũng có thể chỉ hầu hết trong câu khẳng định; よく còn chỉ mức độ/cách thức.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "ほとんど毎日運動します。",
            "kana": "ほとんどまいにちうんどうします。",
            "vi": "Tôi vận động gần như mỗi ngày.",
            "note": "ほとんど＋khẳng định."
          },
          {
            "jp": "よく聞いてください。",
            "kana": "よくきいてください。",
            "vi": "Hãy nghe kỹ.",
            "note": "Cách thức, không phải tần suất."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Thường đi làm bằng xe đạp?",
        "choices": [
          "たった今通勤した",
          "全然通勤しない",
          "よく自転車で通勤する"
        ],
        "answer": 2,
        "why": "よく có nghĩa thường."
      },
      {
        "prompt": "Không ăn ngoài nhiều?",
        "choices": [
          "あまり外食しない",
          "いつも外食する",
          "もう外食した"
        ],
        "answer": 0,
        "why": "あまり＋phủ định."
      },
      {
        "prompt": "ほとんど毎日: nghĩa?",
        "choices": [
          "Đúng một ngày",
          "Gần như mỗi ngày",
          "Không ngày nào"
        ],
        "answer": 1,
        "why": "ほとんど chỉ gần như."
      },
      {
        "prompt": "よく聞いてください nghĩa là?",
        "choices": [
          "Hãy thường xuyên đến",
          "Không cần nghe",
          "Hãy nghe kỹ"
        ],
        "answer": 2,
        "why": "よく chỉ cách nghe."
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
  "adverb-strength": {
    "intro": "Mức độ và thái độ người nói không trùng nhau. Đặc biệt ずいぶん thường phản ánh cảm nhận, ちょっと có thể làm mềm lời nói.",
    "groups": [
      {
        "title": "とても・かなり",
        "tip": "とても nhấn mức cao; かなり nhấn đáng kể, không định lượng cố định.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "とても助かりました。",
            "kana": "とてもたすかりました。",
            "vi": "Tôi được giúp đỡ rất nhiều.",
            "note": "Mức độ cao."
          },
          {
            "jp": "かなり時間がかかりました。",
            "kana": "かなりじかんがかかりました。",
            "vi": "Mất khá nhiều thời gian.",
            "note": "Mức đáng kể."
          }
        ]
      },
      {
        "title": "ずいぶん・けっこう",
        "tip": "Cảm nhận nhiều hơn dự kiến có thể đi cùng nhận xét hoặc ngạc nhiên.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "ずいぶん早く着きましたね。",
            "kana": "ずいぶんはやくつきましたね。",
            "vi": "Đến sớm thật nhỉ.",
            "note": "Nhận xét chủ quan."
          },
          {
            "jp": "この店はけっこう安いです。",
            "kana": "このみせはけっこうやすいです。",
            "vi": "Cửa hàng này khá rẻ.",
            "note": "Mức độ khá."
          }
        ]
      },
      {
        "title": "ちょっと · văn phong",
        "tip": "ちょっと có thể làm nhẹ lời yêu cầu/từ chối; すごく thường dùng trong hội thoại.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "今日はちょっと難しいです。",
            "kana": "きょうはちょっとむずかしいです。",
            "vi": "Hôm nay hơi khó (khó thu xếp).",
            "note": "Có thể là lời từ chối mềm."
          },
          {
            "jp": "すごく楽しかったです。",
            "kana": "すごくたのしかったです。",
            "vi": "Vui lắm.",
            "note": "Hội thoại."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Mất khá nhiều thời gian?",
        "choices": [
          "かなり時間がかかった",
          "たまに時間がかかった",
          "全然時間がなかった"
        ],
        "answer": 0,
        "why": "かなり nhấn đáng kể."
      },
      {
        "prompt": "ずいぶん早いですね có thể thể hiện?",
        "choices": [
          "Phủ định",
          "Cảm nhận ngạc nhiên",
          "Thời hạn bắt buộc"
        ],
        "answer": 1,
        "why": "ずいぶん kèm cảm nhận."
      },
      {
        "prompt": "Làm nhẹ lời từ chối: 今日は（　）難しいです。",
        "choices": [
          "たった今",
          "いつも",
          "ちょっと"
        ],
        "answer": 2,
        "why": "ちょっと làm nhẹ."
      },
      {
        "prompt": "Có thể gán phần trăm cố định cho かなり và とても?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
        "why": "Mức độ tùy ngữ cảnh."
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
  "adverb-manner": {
    "intro": "Phân biệt độ chắc chắn/đầy đủ, làm đúng yêu cầu, ngăn nắp và tốc độ. Có nhiều trường hợp các từ đầu chồng lấn.",
    "groups": [
      {
        "title": "しっかり ↔ ちゃんと",
        "tip": "しっかり nhấn chắc/đầy đủ; ちゃんと nhấn làm đúng, thường trong hội thoại.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "説明をしっかり聞いてください。",
            "kana": "せつめいをしっかりきいてください。",
            "vi": "Hãy nghe kỹ lời giải thích.",
            "note": "Chú ý đầy đủ."
          },
          {
            "jp": "ちゃんと鍵をかけたよ。",
            "kana": "ちゃんとかぎをかけたよ。",
            "vi": "Tôi đã khóa cửa cẩn thận rồi.",
            "note": "Đúng việc cần làm."
          }
        ]
      },
      {
        "title": "きちんと ↔ ゆっくり",
        "tip": "きちんと nhấn đúng quy củ; ゆっくり nhấn tốc độ/thảnh thơi.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "書類をきちんと保管します。",
            "kana": "しょるいをきちんとほかんします。",
            "vi": "Lưu giữ giấy tờ đúng quy củ.",
            "note": "Ngăn nắp/đúng cách."
          },
          {
            "jp": "休日はゆっくり過ごします。",
            "kana": "きゅうじつはゆっくりすごします。",
            "vi": "Ngày nghỉ tôi thư thả nghỉ ngơi.",
            "note": "Thảnh thơi."
          }
        ]
      },
      {
        "title": "Cách nói công việc",
        "tip": "Nêu cụ thể việc cần kiểm tra thay vì chỉ nói ちゃんと. Ba từ có thể thay nhau trong một số ngữ cảnh.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "日付と名前を確認してください。",
            "kana": "ひづけとなまえをかくにんしてください。",
            "vi": "Hãy kiểm tra ngày tháng và tên.",
            "note": "Yêu cầu cụ thể."
          },
          {
            "jp": "きちんと記録を残します。",
            "kana": "きちんときろくをのこします。",
            "vi": "Tôi lưu lại hồ sơ đúng quy củ.",
            "note": "Cách nói công việc."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Nghỉ thư thả?",
        "choices": [
          "ゆっくり過ごす",
          "さっき過ごす",
          "わざと過ごす"
        ],
        "answer": 0,
        "why": "ゆっくり chỉ thảnh thơi."
      },
      {
        "prompt": "ちゃんと鍵をかけたよ nghĩa là?",
        "choices": [
          "Chưa khóa",
          "Đã khóa cửa đúng yêu cầu",
          "Cố tình mở cửa"
        ],
        "answer": 1,
        "why": "ちゃんと nhấn làm đúng."
      },
      {
        "prompt": "Nhấn đúng quy củ: 書類を（　）保管する。",
        "choices": [
          "さっき",
          "たまたま",
          "きちんと"
        ],
        "answer": 2,
        "why": "きちんと nhấn quy củ."
      },
      {
        "prompt": "Trong công việc, có nên nói cụ thể mục cần kiểm tra?",
        "choices": [
          "Có",
          "Không, luôn chỉ nói ちゃんと"
        ],
        "answer": 0,
        "why": "Cụ thể giúp tránh mơ hồ."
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
  "adverb-intention": {
    "intro": "ぜひ là mong muốn/lời mời mạnh, どうしても nhấn quyết tâm hoặc không thể dù cố. わざと đối lập với たまたま; わざわざ là bỏ công.",
    "groups": [
      {
        "title": "ぜひ ↔ どうしても",
        "tip": "ぜひ khuyến khích tích cực; どうしても có thể đi với khẳng định hoặc phủ định.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "ぜひ参加したいです。",
            "kana": "ぜひさんかしたいです。",
            "vi": "Tôi rất muốn tham gia.",
            "note": "Mong muốn mạnh."
          },
          {
            "jp": "どうしても今日中に終わらせたいです。",
            "kana": "どうしてもきょうじゅうにおわらせたいです。",
            "vi": "Tôi nhất định muốn hoàn thành trong hôm nay.",
            "note": "Quyết tâm."
          }
        ]
      },
      {
        "title": "わざと ↔ たまたま",
        "tip": "Hành động có chủ ý so với sự gặp gỡ/tình huống ngẫu nhiên.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "わざとゆっくり話しました。",
            "kana": "わざとゆっくりはなしました。",
            "vi": "Tôi cố ý nói chậm.",
            "note": "Chủ ý, không nhất thiết xấu."
          },
          {
            "jp": "たまたま同じ電車に乗りました。",
            "kana": "たまたまおなじでんしゃにのりました。",
            "vi": "Tình cờ đi cùng một chuyến tàu.",
            "note": "Ngẫu nhiên."
          }
        ]
      },
      {
        "title": "わざわざ · bỏ công",
        "tip": "Không đồng nghĩa với cố ý làm sai; thường dùng cảm ơn vì người kia mất công.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "わざわざ来てくれてありがとう。",
            "kana": "わざわざきてくれてありがとう。",
            "vi": "Cảm ơn bạn đã cất công đến.",
            "note": "Bỏ công."
          },
          {
            "jp": "わざと壊したわけではありません。",
            "kana": "わざとこわしたわけではありません。",
            "vi": "Không phải tôi cố ý làm hỏng.",
            "note": "Phủ định chủ ý."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Tình cờ đi cùng tàu?",
        "choices": [
          "たまたま同じ電車に乗った",
          "わざと同じ電車に乗った",
          "ぜひ同じ電車に乗った"
        ],
        "answer": 0,
        "why": "たまたま chỉ ngẫu nhiên."
      },
      {
        "prompt": "Cất công đến: （　）来てくれてありがとう。",
        "choices": [
          "全然",
          "わざわざ",
          "さっき"
        ],
        "answer": 1,
        "why": "わざわざ nhấn bỏ công."
      },
      {
        "prompt": "Nhất định muốn hoàn thành hôm nay?",
        "choices": [
          "たまたま終わらせたい",
          "しばらく終わらせたい",
          "どうしても今日中に終わらせたい"
        ],
        "answer": 2,
        "why": "どうしても nhấn quyết tâm."
      },
      {
        "prompt": "わざと có luôn mang nghĩa xấu?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
        "why": "Chỉ chủ ý; đánh giá tùy hành động."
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
  "adverb-inference": {
    "intro": "Phân biệt dự đoán, niềm tin, khả năng chưa chắc và yêu cầu/cam kết. Không gán các mức xác suất số học.",
    "groups": [
      {
        "title": "たぶん ↔ おそらく",
        "tip": "Cả hai chỉ dự đoán; おそらく thường xuất hiện trong văn phong tương đối trang trọng.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "たぶん間に合います。",
            "kana": "たぶんまにあいます。",
            "vi": "Có lẽ sẽ kịp.",
            "note": "Dự đoán."
          },
          {
            "jp": "おそらく原因は別にあります。",
            "kana": "おそらくげんいんはべつにあります。",
            "vi": "Có lẽ nguyên nhân nằm ở chỗ khác.",
            "note": "Suy đoán."
          }
        ]
      },
      {
        "title": "きっと ↔ 必ず",
        "tip": "きっと nhấn tin tưởng/dự đoán; 必ず dùng cho quy tắc, yêu cầu hoặc cam kết chắc chắn.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "きっとうまくいきますよ。",
            "kana": "きっとうまくいきますよ。",
            "vi": "Tôi tin mọi việc sẽ thuận lợi.",
            "note": "Khích lệ, không đảm bảo."
          },
          {
            "jp": "必ず確認してから提出してください。",
            "kana": "かならずかくにんしてからていしゅつしてください。",
            "vi": "Nhất định kiểm tra trước khi nộp.",
            "note": "Yêu cầu bắt buộc."
          }
        ]
      },
      {
        "title": "もしかすると · khả năng",
        "tip": "Thường kết hợp かもしれない; không khẳng định thực tế.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "もしかすると雨が降るかもしれません。",
            "kana": "もしかするとあめがふるかもしれません。",
            "vi": "Có thể trời sẽ mưa.",
            "note": "Khả năng chưa chắc."
          },
          {
            "jp": "予定が変わるかもしれません。",
            "kana": "よていがかわるかもしれません。",
            "vi": "Kế hoạch có thể thay đổi.",
            "note": "Không nhất thiết có もしかすると."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Nhất định kiểm tra trước khi nộp?",
        "choices": [
          "必ず確認してから提出してください",
          "たまたま提出した",
          "たぶん確認した"
        ],
        "answer": 0,
        "why": "必ず nhấn yêu cầu."
      },
      {
        "prompt": "きっとうまくいく là?",
        "choices": [
          "Đã xảy ra chắc chắn",
          "Tin tưởng sẽ thuận lợi",
          "Không thể xảy ra"
        ],
        "answer": 1,
        "why": "きっと thể hiện niềm tin."
      },
      {
        "prompt": "Khả năng chưa chắc: もしかすると雨が降る（　）。",
        "choices": [
          "わけがない",
          "べきだ",
          "かもしれない"
        ],
        "answer": 2,
        "why": "かもしれない nêu khả năng."
      },
      {
        "prompt": "たぶん có xác suất số cố định?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 0,
        "why": "Sắc thái phụ thuộc ngữ cảnh."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "TUFS · 推量・様態",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/076.html"
      }
    ]
  },
  "adverb-time-change": {
    "intro": "もう・まだ chỉ thay đổi hoặc chưa thay đổi; やっと nhấn nỗ lực/chờ đợi; とうとう nhấn kết cục.",
    "groups": [
      {
        "title": "もう ↔ まだ",
        "tip": "Khẳng định/phủ định quyết định nghĩa đã/chưa, còn/không còn.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "まだ席があります。",
            "kana": "まだせきがあります。",
            "vi": "Vẫn còn chỗ.",
            "note": "Trạng thái còn."
          },
          {
            "jp": "もう電車はありません。",
            "kana": "もうでんしゃはありません。",
            "vi": "Không còn chuyến tàu nữa.",
            "note": "もう＋phủ định."
          }
        ]
      },
      {
        "title": "やっと · đạt được sau chờ đợi",
        "tip": "Có thể nhấn nhẹ nhõm hoặc vất vả; thường dùng khi kết quả mong muốn cuối cùng đạt được.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "やっと仕事が終わりました。",
            "kana": "やっとしごとがおわりました。",
            "vi": "Cuối cùng công việc cũng xong.",
            "note": "Sau thời gian/nỗ lực."
          },
          {
            "jp": "やっと間に合いました。",
            "kana": "やっとまにあいました。",
            "vi": "Cuối cùng cũng kịp.",
            "note": "Sau khó khăn."
          }
        ]
      },
      {
        "title": "とうとう · kết cục",
        "tip": "Có thể là tốt hoặc xấu, nhấn kết quả cuối của quá trình.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "とうとう目標を達成しました。",
            "kana": "とうとうもくひょうをたっせいしました。",
            "vi": "Cuối cùng đã đạt mục tiêu.",
            "note": "Kết quả tích cực."
          },
          {
            "jp": "とうとう店が閉店しました。",
            "kana": "とうとうみせがへいてんしました。",
            "vi": "Cuối cùng cửa hàng đã đóng cửa.",
            "note": "Kết cục."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Vẫn còn chỗ?",
        "choices": [
          "まだ席がある",
          "もう席がない",
          "とうとう席がない"
        ],
        "answer": 0,
        "why": "まだ＋khẳng định."
      },
      {
        "prompt": "Sau nhiều cố gắng cuối cùng cũng kịp: （　）間に合った。",
        "choices": [
          "たまたま",
          "やっと",
          "まだ"
        ],
        "answer": 1,
        "why": "やっと nhấn nỗ lực."
      },
      {
        "prompt": "とうとう có thể diễn tả?",
        "choices": [
          "Chỉ tiêu cực",
          "Chỉ tích cực",
          "Kết cục tốt hoặc xấu"
        ],
        "answer": 2,
        "why": "Không cố định đánh giá."
      },
      {
        "prompt": "もう電車がない nghĩa là?",
        "choices": [
          "Không còn tàu nữa",
          "Vẫn còn tàu",
          "Tàu sắp đến"
        ],
        "answer": 0,
        "why": "もう＋phủ định."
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
  "adverb-reasoning": {
    "intro": "あえて chọn có chủ ý dù không dễ, あらかじめ làm trước, かえって nêu kết quả ngược dự kiến, むしろ điều chỉnh đánh giá/ưu tiên.",
    "groups": [
      {
        "title": "あえて · chấp nhận lựa chọn khác thường",
        "tip": "Không nhất thiết là làm trái lời khuyên; người nói chủ động lựa chọn dù có khó khăn hoặc phương án khác.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "失敗を恐れず、あえて難しい方法を選んだ。",
            "kana": "しっぱいをおそれず、あえてむずかしいほうほうをえらんだ。",
            "vi": "Không sợ thất bại, tôi chủ động chọn cách khó.",
            "note": "Chấp nhận khó khăn."
          },
          {
            "jp": "今はあえて何も言わないことにした。",
            "kana": "いまはあえてなにもいわないことにした。",
            "vi": "Lúc này tôi quyết định chủ động không nói gì.",
            "note": "Lựa chọn có chủ ý."
          }
        ]
      },
      {
        "title": "あらかじめ · chuẩn bị trước",
        "tip": "Hành động diễn ra trước thời điểm cần dùng, thường gặp trong hướng dẫn/công việc.",
        "existing": [
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "参加者にあらかじめ予定を知らせておきます。",
            "kana": "さんかしゃにあらかじめよていをしらせておきます。",
            "vi": "Tôi báo trước lịch trình cho người tham gia.",
            "note": "Chuẩn bị trước."
          },
          {
            "jp": "必要な書類をあらかじめ確認してください。",
            "kana": "ひつようなしょるいをあらかじめかくにんしてください。",
            "vi": "Hãy kiểm tra trước giấy tờ cần thiết.",
            "note": "Yêu cầu làm trước."
          }
        ]
      },
      {
        "title": "かえって ↔ むしろ",
        "tip": "かえって nhấn hệ quả trái mong đợi; むしろ đưa đánh giá/ưu tiên khác. Có vùng giao nhau.",
        "existing": [
          2,
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "手順を省いたら、かえって作業が増えた。",
            "kana": "てじゅんをはぶいたら、かえってさぎょうがふえた。",
            "vi": "Bỏ bớt bước thì trái lại việc lại nhiều hơn.",
            "note": "Hệ quả ngược."
          },
          {
            "jp": "速さより、むしろ正確さを優先したい。",
            "kana": "はやさより、むしろせいかくさをゆうせんしたい。",
            "vi": "Thay vì tốc độ, tôi muốn ưu tiên độ chính xác.",
            "note": "Ưu tiên khác."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Chủ động chọn cách khó dù có lựa chọn khác: （　）難しい方法を選んだ。",
        "choices": [
          "たまたま",
          "あえて",
          "あらかじめ"
        ],
        "answer": 1,
        "why": "あえて chỉ lựa chọn có chủ ý."
      },
      {
        "prompt": "Báo lịch trình trước: （　）予定を知らせる。",
        "choices": [
          "むしろ",
          "かえって",
          "あらかじめ"
        ],
        "answer": 2,
        "why": "あらかじめ chỉ làm trước."
      },
      {
        "prompt": "Bỏ bước để nhanh nhưng việc lại tăng: （　）作業が増えた。",
        "choices": [
          "かえって",
          "あえて",
          "あらかじめ"
        ],
        "answer": 0,
        "why": "かえって nhấn hệ quả ngược."
      },
      {
        "prompt": "速さよりむしろ正確さ: nhấn gì?",
        "choices": [
          "Nguyên nhân bất lợi",
          "Ưu tiên độ chính xác",
          "Thời điểm trước"
        ],
        "answer": 1,
        "why": "むしろ điều chỉnh ưu tiên."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "contrast-reason": {
    "intro": "から và ので đều có thể nêu lý do. Khác biệt về cách trình bày và cấu trúc nối; không phân loại cứng chủ quan/khách quan.",
    "groups": [
      {
        "title": "から ↔ ので",
        "tip": "から nêu lý do trực tiếp; ので thường trình bày lý do như hoàn cảnh, có thể mềm trong xin phép.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "疲れたから、今日は休みます。",
            "kana": "つかれたから、きょうはやすみます。",
            "vi": "Vì mệt nên hôm nay tôi nghỉ.",
            "note": "Lý do trực tiếp."
          },
          {
            "jp": "体調が悪いので、今日は休ませてください。",
            "kana": "たいちょうがわるいので、きょうはやすませてください。",
            "vi": "Vì không khỏe, xin cho tôi nghỉ hôm nay.",
            "note": "Lời giải thích khi xin phép."
          }
        ]
      },
      {
        "title": "Danh từ・な形容詞",
        "tip": "Dạng thường nối だから／なので; V và い形容詞 nối trực tiếp.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "静かだから、この部屋が好きです。",
            "kana": "しずかだから、このへやがすきです。",
            "vi": "Vì yên tĩnh nên tôi thích phòng này.",
            "note": "な形容詞＋だから."
          },
          {
            "jp": "静かなので、集中できます。",
            "kana": "しずかなので、しゅうちゅうできます。",
            "vi": "Vì yên tĩnh nên có thể tập trung.",
            "note": "な形容詞＋なので."
          }
        ]
      },
      {
        "title": "Mức lịch sự tùy cả câu",
        "tip": "Có thể dùng dạng lịch sự trước から・ので. Chọn lời phù hợp quan hệ, không coi から luôn thô.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "準備ができましたので、始めます。",
            "kana": "じゅんびができましたので、はじめます。",
            "vi": "Vì đã chuẩn bị xong nên xin bắt đầu.",
            "note": "丁寧形＋ので."
          },
          {
            "jp": "危ないですから、気をつけてください。",
            "kana": "あぶないですから、きをつけてください。",
            "vi": "Vì nguy hiểm nên hãy cẩn thận.",
            "note": "丁寧形＋から."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Nối 静か với ので ở dạng thường?",
        "choices": [
          "静かだので",
          "静かので",
          "静かなので"
        ],
        "answer": 2,
        "why": "な形容詞＋なので."
      },
      {
        "prompt": "Danh từ 休日 nối から?",
        "choices": [
          "休日だから",
          "休日からだ",
          "休日なから"
        ],
        "answer": 0,
        "why": "N＋だから chỉ nguyên nhân."
      },
      {
        "prompt": "Dạng lịch sự trước ので hợp lệ?",
        "choices": [
          "できたなで",
          "できましたので",
          "できただので"
        ],
        "answer": 1,
        "why": "丁寧形＋ので dùng được."
      },
      {
        "prompt": "から có luôn thiếu lịch sự?",
        "choices": [
          "Có",
          "Không"
        ],
        "answer": 1,
        "why": "Tùy cả câu và quan hệ."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 理由",
        "url": "https://www.coelang.tufs.ac.jp/modules/ja/gmod/contents/explanation/081.html"
      }
    ]
  },
  "contrast-cause": {
    "intro": "ため nêu nguyên nhân hoặc mục đích; おかげで thường biểu thị biết ơn/kết quả tốt, せいで thường quy kết bất lợi.",
    "groups": [
      {
        "title": "ため（に） · nguyên nhân và mục đích",
        "tip": "Nのため hoặc V thể thường＋ため có thể chỉ nguyên nhân; mục tiêu có chủ ý là cách dùng khác.",
        "existing": [
          0,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "故障のため、運転を見合わせています。",
            "kana": "こしょうのため、うんてんをみあわせています。",
            "vi": "Do hỏng hóc, đang tạm ngừng vận hành.",
            "note": "Nguyên nhân thông báo."
          },
          {
            "jp": "資格を取るために勉強します。",
            "kana": "しかくをとるためにべんきょうします。",
            "vi": "Tôi học để lấy chứng chỉ.",
            "note": "Mục đích."
          }
        ]
      },
      {
        "title": "おかげで ↔ せいで",
        "tip": "Một bên thường nhấn đóng góp tốt, bên kia quy kết kết quả bất lợi.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "友達のおかげで助かりました。",
            "kana": "ともだちのおかげでたすかりました。",
            "vi": "Nhờ bạn mà tôi được giúp đỡ.",
            "note": "Biết ơn."
          },
          {
            "jp": "寝不足のせいで集中できません。",
            "kana": "ねぶそくのせいでしゅうちゅうできません。",
            "vi": "Vì thiếu ngủ nên tôi không tập trung được.",
            "note": "Bất lợi."
          }
        ]
      },
      {
        "title": "Cấu trúc nối",
        "tip": "N＋の; V thể thường nối trực tiếp. Không coi đánh giá tích cực/tiêu cực tuyệt đối trong câu mỉa mai.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "手伝ってくれたおかげで早く終わりました。",
            "kana": "てつだってくれたおかげではやくおわりました。",
            "vi": "Nhờ được giúp mà xong sớm.",
            "note": "Vた＋おかげで."
          },
          {
            "jp": "確認しなかったせいで間違えました。",
            "kana": "かくにんしなかったせいでまちがえました。",
            "vi": "Vì không kiểm tra nên tôi làm sai.",
            "note": "Vなかった＋せいで."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Thông báo do hỏng hóc?",
        "choices": [
          "故障として運転する",
          "故障こそ運転する",
          "故障のため運転を見合わせる"
        ],
        "answer": 2,
        "why": "Nのため nêu nguyên nhân."
      },
      {
        "prompt": "Nhấn biết ơn bạn: 友達（　）助かった。",
        "choices": [
          "のおかげで",
          "のせいで",
          "について"
        ],
        "answer": 0,
        "why": "おかげで thường tích cực."
      },
      {
        "prompt": "Quy kết thiếu ngủ làm không tập trung: 寝不足（　）集中できない。",
        "choices": [
          "のように",
          "のせいで",
          "のおかげで"
        ],
        "answer": 1,
        "why": "せいで thường bất lợi."
      },
      {
        "prompt": "資格を取るために学ぶ: ために là?",
        "choices": [
          "Phủ định",
          "Truyền đạt",
          "Mục đích"
        ],
        "answer": 2,
        "why": "Mục tiêu có chủ ý."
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
  "contrast-purpose": {
    "intro": "ために thường nêu mục tiêu chủ ý/lợi ích; ように thường nêu khả năng, tránh việc hoặc trạng thái mong muốn. Có vùng giao nhau.",
    "groups": [
      {
        "title": "ために · mục tiêu/lợi ích",
        "tip": "V từ điển có chủ ý＋ために, Nのために vì lợi ích N.",
        "existing": [
          0,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "日本で働くために日本語を勉強します。",
            "kana": "にほんではたらくためににほんごをべんきょうします。",
            "vi": "Tôi học tiếng Nhật để làm việc ở Nhật.",
            "note": "Mục tiêu chủ ý."
          },
          {
            "jp": "健康のために歩いています。",
            "kana": "けんこうのためにあるいています。",
            "vi": "Tôi đi bộ vì sức khỏe.",
            "note": "Nのために."
          }
        ]
      },
      {
        "title": "ように · khả năng và phòng tránh",
        "tip": "Thường dùng với thể khả năng, phủ định hoặc động từ/trạng thái khó trực tiếp kiểm soát.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "聞き取れるように練習します。",
            "kana": "ききとれるようにれんしゅうします。",
            "vi": "Tôi luyện để nghe hiểu được.",
            "note": "Khả năng mong muốn."
          },
          {
            "jp": "遅れないように早く出ます。",
            "kana": "おくれないようにはやくでます。",
            "vi": "Tôi đi sớm để không trễ.",
            "note": "Phòng tránh."
          }
        ]
      },
      {
        "title": "ようにする ↔ ようになる",
        "tip": "Một bên là cố gắng tạo thói quen, bên kia là trạng thái/khả năng thay đổi.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "毎日復習するようにしています。",
            "kana": "まいにちふくしゅうするようにしています。",
            "vi": "Tôi cố ôn mỗi ngày.",
            "note": "Thói quen."
          },
          {
            "jp": "簡単な会話ができるようになりました。",
            "kana": "かんたんなかいわができるようになりました。",
            "vi": "Tôi đã có thể hội thoại đơn giản.",
            "note": "Thay đổi khả năng."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Vì sức khỏe: 健康（　）歩く。",
        "choices": [
          "のために",
          "のように",
          "をために"
        ],
        "answer": 0,
        "why": "Nのために."
      },
      {
        "prompt": "Để không trễ: 遅れない（　）早く出る。",
        "choices": [
          "のに",
          "ように",
          "そうに"
        ],
        "answer": 1,
        "why": "～ないように phòng tránh."
      },
      {
        "prompt": "Đã có thể hội thoại?",
        "choices": [
          "会話することにした",
          "会話したそうだ",
          "会話ができるようになった"
        ],
        "answer": 2,
        "why": "ようになる chỉ thay đổi."
      },
      {
        "prompt": "Cố ôn mỗi ngày?",
        "choices": [
          "毎日復習するようにしている",
          "毎日復習したばかりだ",
          "毎日復習したそうだ"
        ],
        "answer": 0,
        "why": "ようにする tạo thói quen."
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
  "contrast-inference": {
    "intro": "Nhìn hình thức trước そうだ để phân biệt vẻ ngoài và truyền đạt. ようだ／みたいだ／らしい dựa vào dấu hiệu hoặc thông tin, tùy văn phong.",
    "groups": [
      {
        "title": "様態そうだ ↔ 伝聞そうだ",
        "tip": "Vます bỏ ます＋そう, Aい bỏ い＋そう chỉ dấu hiệu; thể thường＋そうだ truyền đạt.",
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
            "jp": "この料理はおいしそうです。",
            "kana": "このりょうりはおいしそうです。",
            "vi": "Món này trông ngon.",
            "note": "Vẻ ngoài, bỏ い."
          },
          {
            "jp": "この料理はおいしいそうです。",
            "kana": "このりょうりはおいしいそうです。",
            "vi": "Nghe nói món này ngon.",
            "note": "Truyền đạt, giữ い."
          },
          {
            "jp": "元気だそうです。",
            "kana": "げんきだそうです。",
            "vi": "Nghe nói vẫn khỏe.",
            "note": "な形容詞＋だ＋そうだ."
          }
        ]
      },
      {
        "title": "ようだ ↔ みたいだ",
        "tip": "Cả hai có thể suy đoán từ dấu hiệu hoặc so sánh; みたいだ thân mật hơn.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "誰もいないようです。",
            "kana": "だれもいないようです。",
            "vi": "Có vẻ không có ai.",
            "note": "Suy đoán."
          },
          {
            "jp": "誰もいないみたいだね。",
            "kana": "だれもいないみたいだね。",
            "vi": "Có vẻ không có ai nhỉ.",
            "note": "Hội thoại."
          }
        ]
      },
      {
        "title": "らしい · thông tin gián tiếp hoặc đặc trưng",
        "tip": "らしい có thể dự đoán dựa tin gián tiếp, hoặc chỉ nét điển hình của N.",
        "existing": [
          3
        ],
        "rules": [],
        "extra": [
          {
            "jp": "明日は休みらしいです。",
            "kana": "あしたはやすみらしいです。",
            "vi": "Nghe đâu mai nghỉ.",
            "note": "Thông tin gián tiếp."
          },
          {
            "jp": "子どもらしい発想です。",
            "kana": "こどもらしいはっそうです。",
            "vi": "Đó là ý tưởng rất trẻ con.",
            "note": "Đặc trưng điển hình, không truyền đạt."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Trông có vẻ ngon?",
        "choices": [
          "おいしくそう",
          "おいしそう",
          "おいしいそう（様態）"
        ],
        "answer": 1,
        "why": "様態 bỏ い."
      },
      {
        "prompt": "Nghe nói vẫn khỏe?",
        "choices": [
          "元気そう（伝聞）",
          "元気なそうだ",
          "元気だそうだ"
        ],
        "answer": 2,
        "why": "な形容詞＋だ＋そうだ truyền đạt."
      },
      {
        "prompt": "みたいだ thường dùng ở?",
        "choices": [
          "Hội thoại thân mật",
          "Kính ngữ tôn kính",
          "Văn pháp luật"
        ],
        "answer": 0,
        "why": "みたいだ thân mật."
      },
      {
        "prompt": "子どもらしい発想: らしい chỉ?",
        "choices": [
          "Hạn chót",
          "Đặc trưng điển hình",
          "Mệnh lệnh"
        ],
        "answer": 1,
        "why": "Nらしい chỉ nét điển hình."
      }
    ],
    "refs": [
      {
        "label": "TUFS · 推量・様態",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/076.html"
      },
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "contrast-decision": {
    "intro": "ことにする nói quyết định; ことになる trình bày kết quả sắp xếp. ようにする nói cố gắng, ようになる nói thay đổi.",
    "groups": [
      {
        "title": "ことにする ↔ ことになる",
        "tip": "Tập trung lựa chọn của chủ thể hoặc kết quả quyết định, không bắt buộc quyết định phải do người khác.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "今年は受験しないことにしました。",
            "kana": "ことしはじゅけんしないことにしました。",
            "vi": "Tôi quyết định năm nay không thi.",
            "note": "Quyết định cá nhân."
          },
          {
            "jp": "会議は来週行うことになりました。",
            "kana": "かいぎはらいしゅうおこなうことになりました。",
            "vi": "Đã có quyết định tổ chức họp tuần sau.",
            "note": "Kết quả sắp xếp."
          }
        ]
      },
      {
        "title": "ようにする ↔ ようになる",
        "tip": "ようにする cố gắng tạo thói quen hoặc tránh việc; ようになる mô tả thay đổi khả năng/trạng thái.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "忘れ物をしないようにしています。",
            "kana": "わすれものをしないようにしています。",
            "vi": "Tôi cố không quên đồ.",
            "note": "Duy trì nỗ lực."
          },
          {
            "jp": "一人でできるようになりました。",
            "kana": "ひとりでできるようになりました。",
            "vi": "Tôi đã có thể làm một mình.",
            "note": "Thay đổi khả năng."
          }
        ]
      },
      {
        "title": "ことになっている · quy định",
        "tip": "Trình bày lịch hoặc quy định đã được thiết lập.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "ここでは靴を脱ぐことになっています。",
            "kana": "ここではくつをぬぐことになっています。",
            "vi": "Ở đây có quy định phải cởi giày.",
            "note": "Quy định."
          },
          {
            "jp": "来週、面談することになっています。",
            "kana": "らいしゅう、めんだんすることになっています。",
            "vi": "Đã có lịch phỏng vấn tuần sau.",
            "note": "Lịch định trước."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Tự quyết định không thi?",
        "choices": [
          "受験しないそうだ",
          "受験しないばかりだ",
          "受験しないことにした"
        ],
        "answer": 2,
        "why": "ことにする là quyết định."
      },
      {
        "prompt": "Đã có sắp xếp họp tuần sau?",
        "choices": [
          "来週行うことになった",
          "来週行ったばかりだ",
          "来週行うようにした"
        ],
        "answer": 0,
        "why": "ことになる nêu kết quả sắp xếp."
      },
      {
        "prompt": "Đã có thể làm một mình?",
        "choices": [
          "一人でできることにした",
          "一人でできるようになった",
          "一人でできるそうだ"
        ],
        "answer": 1,
        "why": "ようになる nêu thay đổi."
      },
      {
        "prompt": "靴を脱ぐことになっている nghĩa là?",
        "choices": [
          "Không thể cởi giày",
          "Đã quên giày",
          "Có quy định cởi giày"
        ],
        "answer": 2,
        "why": "ことになっている chỉ quy định."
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
  "contrast-simultaneous": {
    "intro": "Hai hành động đồng thời, cả khoảng thời gian, một sự việc trong khoảng, và tranh thủ trước khi đổi trạng thái là bốn quan hệ khác nhau.",
    "groups": [
      {
        "title": "ながら・つつ · đồng thời/đối lập",
        "tip": "V連用形＋ながら thường cùng chủ thể; つつ thường văn viết hơn, cũng có nghĩa đối lập. つつある chỉ biến đổi đang diễn ra.",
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
            "jp": "歩きながら電話しました。",
            "kana": "あるきながらでんわしました。",
            "vi": "Tôi vừa đi bộ vừa gọi điện.",
            "note": "Đồng thời cùng người."
          },
          {
            "jp": "問題を認識しつつも、対応が遅れた。",
            "kana": "もんだいをにんしきしつつも、たいおうがおくれた。",
            "vi": "Dù nhận thức vấn đề, việc xử lý vẫn chậm.",
            "note": "Đối lập."
          },
          {
            "jp": "利用者は増えつつあります。",
            "kana": "りようしゃはふえつつあります。",
            "vi": "Số người sử dụng đang tăng dần.",
            "note": "Biến đổi tiến triển."
          }
        ]
      },
      {
        "title": "間 ↔ 間に",
        "tip": "間 thường nhấn suốt khoảng; 間に nhấn việc xảy ra trong khoảng đó.",
        "existing": [
          2
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "子どもが寝ている間、静かにしていました。",
            "kana": "こどもがねているあいだ、しずかにしていました。",
            "vi": "Suốt lúc con ngủ, tôi giữ yên lặng.",
            "note": "Trạng thái kéo dài."
          },
          {
            "jp": "子どもが寝ている間に、電話がかかってきました。",
            "kana": "こどもがねているあいだに、でんわがかかってきました。",
            "vi": "Trong lúc con ngủ, có điện thoại gọi đến.",
            "note": "Sự kiện trong khoảng."
          }
        ]
      },
      {
        "title": "うちに · trước khi trạng thái đổi",
        "tip": "Tranh thủ điều kiện còn thuận lợi hoặc sự thay đổi xảy ra trong quá trình.",
        "existing": [
          3
        ],
        "rules": [],
        "extra": [
          {
            "jp": "明るいうちに帰りましょう。",
            "kana": "あかるいうちにかえりましょう。",
            "vi": "Hãy về khi trời còn sáng.",
            "note": "Trước khi tối."
          },
          {
            "jp": "練習しているうちに上手になりました。",
            "kana": "れんしゅうしているうちにじょうずになりました。",
            "vi": "Trong quá trình luyện tập tôi dần giỏi hơn.",
            "note": "Thay đổi trong quá trình."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Đang tăng dần: 増え（　）。",
        "choices": [
          "つつある",
          "ながらである",
          "間である"
        ],
        "answer": 0,
        "why": "V連用形＋つつある."
      },
      {
        "prompt": "Suốt lúc con ngủ, giữ yên lặng: 寝ている（　）、静かにしていた。",
        "choices": [
          "うちで",
          "間",
          "がてら"
        ],
        "answer": 1,
        "why": "間 nhấn kéo dài xuyên suốt."
      },
      {
        "prompt": "Tranh thủ khi trời còn sáng: 明るい（　）帰る。",
        "choices": [
          "ばかりに",
          "次第",
          "うちに"
        ],
        "answer": 2,
        "why": "うちに nhấn điều kiện còn."
      },
      {
        "prompt": "認識しつつも対応が遅れた: quan hệ?",
        "choices": [
          "Đối lập",
          "Thời hạn chót",
          "So sánh hơn"
        ],
        "answer": 0,
        "why": "つつも chỉ trái với điều đã biết."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "contrast-advice": {
    "intro": "Lời khuyên, chuẩn mực và nghĩa vụ không giống nhau. ほうがいい mềm hơn trong nhiều tình huống; べき có thể nghe áp đặt.",
    "groups": [
      {
        "title": "ほうがいい · lời khuyên",
        "tip": "Vたほうがいい và Vないほうがいい thường dùng cho lời khuyên cụ thể.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "今日は無理をしないほうがいいです。",
            "kana": "きょうはむりをしないほうがいいです。",
            "vi": "Hôm nay bạn không nên cố quá sức.",
            "note": "Khuyên tránh."
          },
          {
            "jp": "早めに相談したほうがいいです。",
            "kana": "はやめにそうだんしたほうがいいです。",
            "vi": "Nên trao đổi sớm.",
            "note": "Lời khuyên."
          }
        ]
      },
      {
        "title": "べき · điều nên làm",
        "tip": "V辞書形＋べき; するべき／すべき đều dùng. Đưa đánh giá/chuẩn mực, không nhất thiết luật pháp.",
        "existing": [
          1
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "事実を確認すべきです。",
            "kana": "じじつをかくにんすべきです。",
            "vi": "Nên xác minh sự thật.",
            "note": "Đánh giá chuẩn mực."
          },
          {
            "jp": "人の意見を尊重するべきです。",
            "kana": "ひとのいけんをそんちょうするべきです。",
            "vi": "Nên tôn trọng ý kiến người khác.",
            "note": "Dạng するべき."
          }
        ]
      },
      {
        "title": "ないと ↔ なければならない",
        "tip": "ないと（いけない） thường dùng trong hội thoại; なければならない thể hiện nghĩa vụ.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "そろそろ準備しないと。",
            "kana": "そろそろじゅんびしないと。",
            "vi": "Phải chuẩn bị thôi.",
            "note": "Dạng rút gọn."
          },
          {
            "jp": "申請書を提出しなければなりません。",
            "kana": "しんせいしょをていしゅつしなければなりません。",
            "vi": "Phải nộp đơn đăng ký.",
            "note": "Nghĩa vụ."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Khuyên không cố quá sức?",
        "choices": [
          "無理をしたそうだ",
          "無理をしないほうがいい",
          "無理をするばかりだ"
        ],
        "answer": 1,
        "why": "Vない＋ほうがいい."
      },
      {
        "prompt": "Cách nói する＋べき khác?",
        "choices": [
          "されべき",
          "しべき",
          "すべき"
        ],
        "answer": 2,
        "why": "すべき là dạng được dùng."
      },
      {
        "prompt": "Chuẩn bị thôi, dạng hội thoại nghĩa vụ?",
        "choices": [
          "準備しないと",
          "準備したばかり",
          "準備するそうだ"
        ],
        "answer": 0,
        "why": "ないと rút từ ないといけない."
      },
      {
        "prompt": "べき có luôn nghĩa quy định pháp luật?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 0,
        "why": "Có thể là đánh giá chuẩn mực."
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
  "contrast-rareru": {
    "intro": "Một đuôi có thể có nhiều chức năng. Dựa vào chủ thể, tác nhân, ý nghĩa và tình huống để phân biệt khả năng, bị động, tôn kính, tự phát.",
    "groups": [
      {
        "title": "Khả năng ↔ bị động",
        "tip": "一段 có cùng hình thức られる. 五段 có thể khả năng riêng, như 書ける đối lập 書かれる.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0,
          2
        ],
        "extra": [
          {
            "jp": "この映画は無料で見られます。",
            "kana": "このえいがはむりょうでみられます。",
            "vi": "Có thể xem phim này miễn phí.",
            "note": "Khả năng/điều kiện."
          },
          {
            "jp": "同僚に画面を見られました。",
            "kana": "どうりょうにがめんをみられました。",
            "vi": "Tôi bị đồng nghiệp nhìn màn hình.",
            "note": "Bị động."
          },
          {
            "jp": "書ける・書かれる",
            "kana": "かける・かかれる",
            "vi": "Có thể viết / được hoặc bị viết",
            "note": "五段 có hình thức riêng."
          }
        ]
      },
      {
        "title": "Tôn kính",
        "tip": "Dạng れる／られる có thể nâng chủ thể được kính trọng, không phải cứ có られる là bị động.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "部長は何時に来られますか。",
            "kana": "ぶちょうはなんじにこられますか。",
            "vi": "Trưởng phòng sẽ đến lúc mấy giờ ạ?",
            "note": "Trong ngữ cảnh hỏi lịch, tôn kính."
          },
          {
            "jp": "先生は何とおっしゃいましたか。",
            "kana": "せんせいはなんとおっしゃいましたか。",
            "vi": "Thầy đã nói gì ạ?",
            "note": "Tôn kính bằng động từ đặc biệt."
          }
        ]
      },
      {
        "title": "Tự phát",
        "tip": "Một số động từ tâm lý dùng れる／られる cho cảm xúc/suy nghĩ tự nảy sinh.",
        "existing": [
          3
        ],
        "rules": [],
        "extra": [
          {
            "jp": "将来のことが案じられます。",
            "kana": "しょうらいのことがあんじられます。",
            "vi": "Tôi không khỏi lo về tương lai.",
            "note": "Tự phát."
          },
          {
            "jp": "故郷のことが思い出されます。",
            "kana": "ふるさとのことがおもいだされます。",
            "vi": "Quê hương tự hiện về trong trí nhớ.",
            "note": "Tự phát."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "書く ở thể khả năng?",
        "choices": [
          "書かせる",
          "書ける",
          "書かれる"
        ],
        "answer": 1,
        "why": "五段 chuyển hàng e."
      },
      {
        "prompt": "同僚に画面を見られた: chức năng?",
        "choices": [
          "Khả năng",
          "Tôn kính người nói",
          "Bị động"
        ],
        "answer": 2,
        "why": "Đồng nghiệp là tác nhân."
      },
      {
        "prompt": "部長は何時に来られますか trong ngữ cảnh hỏi lịch?",
        "choices": [
          "Tôn kính",
          "Tự phát",
          "Sai khiến"
        ],
        "answer": 0,
        "why": "Nâng chủ thể 部長."
      },
      {
        "prompt": "思い出される trong 故郷のことが思い出される?",
        "choices": [
          "Sai khiến",
          "Tự phát",
          "Hạn chót"
        ],
        "answer": 1,
        "why": "Ký ức tự hiện về."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "contrast-expectation": {
    "intro": "Dự đoán, khả năng, kỳ vọng có căn cứ và kết luận hiểu ra là các mức nhận định khác nhau; không đồng nghĩa sự thật đã xác nhận.",
    "groups": [
      {
        "title": "だろう・でしょう ↔ かもしれない",
        "tip": "だろう／でしょう diễn tả dự đoán hoặc xác nhận tùy ngữ điệu; かもしれない nêu khả năng chưa chắc.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "明日は雨になるだろう。",
            "kana": "あしたはあめになるだろう。",
            "vi": "Có lẽ mai trời sẽ mưa.",
            "note": "Dự đoán."
          },
          {
            "jp": "予定が変わるかもしれません。",
            "kana": "よていがかわるかもしれません。",
            "vi": "Có thể kế hoạch thay đổi.",
            "note": "Khả năng."
          }
        ]
      },
      {
        "title": "はずだ · kỳ vọng có căn cứ",
        "tip": "Dựa lịch, thông tin hoặc suy luận. Có thể không xảy ra thực tế.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "予定では十時に着くはずです。",
            "kana": "よていではじゅうじにつくはずです。",
            "vi": "Theo kế hoạch thì chắc sẽ đến lúc 10 giờ.",
            "note": "Kỳ vọng dựa lịch."
          },
          {
            "jp": "来るはずだったのに、来ませんでした。",
            "kana": "くるはずだったのに、きませんでした。",
            "vi": "Lẽ ra sẽ đến, nhưng đã không đến.",
            "note": "Kỳ vọng không thành."
          }
        ]
      },
      {
        "title": "わけだ ↔ ことになる",
        "tip": "わけだ diễn tả hiểu ra/kết luận; ことになる nêu hệ quả tính toán hoặc sắp xếp.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "休みだったんですね。誰もいないわけですね。",
            "kana": "やすみだったんですね。だれもいないわけですね。",
            "vi": "À, là ngày nghỉ. Thảo nào không có ai.",
            "note": "Hiểu ra lý do."
          },
          {
            "jp": "一日二千円なら、五日で一万円ということになります。",
            "kana": "いちにちにせんえんなら、いつかでいちまんえんということになります。",
            "vi": "Nếu mỗi ngày 2.000 yên thì 5 ngày thành 10.000 yên.",
            "note": "Hệ quả tính toán."
          }
        ]
      }
    ],
    "questions": [
      {
        "prompt": "Chưa rõ có đổi lịch không?",
        "choices": [
          "予定が変わったことは確実だ",
          "予定が変わるべきだ",
          "予定が変わるかもしれない"
        ],
        "answer": 2,
        "why": "かもしれない nêu khả năng."
      },
      {
        "prompt": "Kỳ vọng dựa lịch: 予定では十時に着く（　）。",
        "choices": [
          "はずだ",
          "ばかりだ",
          "わけがない"
        ],
        "answer": 0,
        "why": "はず dựa trên căn cứ."
      },
      {
        "prompt": "À, ngày nghỉ. Thảo nào không ai: 誰もいない（　）。",
        "choices": [
          "はずがない",
          "わけだ",
          "べきだ"
        ],
        "answer": 1,
        "why": "わけだ diễn tả hiểu ra."
      },
      {
        "prompt": "はずだったが来なかった: điều này có thể xảy ra?",
        "choices": [
          "Không",
          "Có"
        ],
        "answer": 1,
        "why": "Kỳ vọng có thể khác thực tế."
      }
    ],
    "refs": [
      {
        "label": "東京外国語大学 · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      },
      {
        "label": "TUFS · 推量・様態",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/076.html"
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
