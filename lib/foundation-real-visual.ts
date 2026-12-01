import type {FoundationLesson,FoundationExample,FoundationQuestion} from "./foundations";
type Group={title:string;tip:string;existing:number[];rules:number[];extra:FoundationExample[]};
type Turn={speaker:string;jp:string;kana:string;vi:string};
type Detail={intro:string;groups:Group[];dialogue:{title:string;context:string;turns:Turn[];tip:string};questions:FoundationQuestion[];refs:{label:string;url:string}[]};
const details:Record<string,Detail>={
  "near-meaning": {
    "intro": "Một từ tiếng Việt có thể tương ứng nhiều từ Nhật. Xác định mình đang biết thông tin, hiểu nội dung, có khả năng hay đang nói sự tồn tại.",
    "groups": [
      {
        "title": "知っている ↔ 分かる",
        "tip": "知っている chỉ trạng thái biết thông tin/người; 分かる nhấn hiểu hoặc nhận ra. 知らない và 分からない có thể đều tự nhiên tùy câu hỏi.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "この道を知っています。",
            "kana": "このみちをしっています。",
            "vi": "Tôi biết con đường này.",
            "note": "Biết thông tin/địa điểm."
          },
          {
            "jp": "説明を聞いて分かりました。",
            "kana": "せつめいをきいてわかりました。",
            "vi": "Nghe giải thích rồi tôi hiểu.",
            "note": "Vừa hiểu ra."
          },
          {
            "jp": "住所は知りません。",
            "kana": "じゅうしょはしりません。",
            "vi": "Tôi không biết địa chỉ.",
            "note": "Không có thông tin."
          }
        ]
      },
      {
        "title": "できる · năng lực hoặc hoàn thành",
        "tip": "Phân biệt làm được với đã hiểu, và できる chỉ việc hình thành/hoàn thành.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "一人で予約できます。",
            "kana": "ひとりでよやくできます。",
            "vi": "Tôi tự đặt chỗ được.",
            "note": "Khả năng."
          },
          {
            "jp": "夕食ができました。",
            "kana": "ゆうしょくができました。",
            "vi": "Bữa tối đã làm xong.",
            "note": "Hoàn thành."
          }
        ]
      },
      {
        "title": "ある ↔ いる",
        "tip": "いる thường dùng người/động vật; ある cho vật/sự kiện. Không suy cứng theo mỗi bản dịch 'có'.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "会議室に人がいます。",
            "kana": "かいぎしつにひとがいます。",
            "vi": "Có người trong phòng họp.",
            "note": "Người."
          },
          {
            "jp": "会議室に机があります。",
            "kana": "かいぎしつにつくえがあります。",
            "vi": "Có bàn trong phòng họp.",
            "note": "Vật."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Hỏi đường",
      "context": "Hai đồng nghiệp tìm phòng họp. Người được hỏi biết vị trí và giải thích.",
      "turns": [
        {
          "speaker": "A",
          "jp": "会議室はどこか知っていますか。",
          "kana": "かいぎしつはどこかしっていますか。",
          "vi": "Bạn biết phòng họp ở đâu không?"
        },
        {
          "speaker": "B",
          "jp": "はい、二階です。階段の右側にあります。",
          "kana": "はい、にかいです。かいだんのみぎがわにあります。",
          "vi": "Có, ở tầng hai. Nằm bên phải cầu thang."
        },
        {
          "speaker": "A",
          "jp": "分かりました。ありがとうございます。",
          "kana": "わかりました。ありがとうございます。",
          "vi": "Tôi hiểu rồi. Cảm ơn bạn."
        }
      ],
      "tip": "A hỏi thông tin bằng 知っていますか, sau khi nhận lời giải thích thì dùng 分かりました."
    },
    "questions": [
      {
        "prompt": "Không biết địa chỉ (không có thông tin):",
        "choices": [
          "住所は知りません",
          "住所はできません",
          "住所はいません"
        ],
        "answer": 0,
        "why": "知らない là phủ định thông dụng của trạng thái biết."
      },
      {
        "prompt": "Bữa tối đã làm xong?",
        "choices": [
          "夕食が分かりました",
          "夕食ができました",
          "夕食が知りました"
        ],
        "answer": 1,
        "why": "できる có thể chỉ hoàn thành."
      },
      {
        "prompt": "Có người trong phòng họp?",
        "choices": [
          "人ができます",
          "人があります",
          "人がいます"
        ],
        "answer": 2,
        "why": "いる chỉ tồn tại của người."
      },
      {
        "prompt": "Vừa hiểu lời giải thích?",
        "choices": [
          "分かりました",
          "知っていました",
          "できません"
        ],
        "answer": 0,
        "why": "分かりました xác nhận vừa hiểu."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      },
      {
        "label": "TUFS · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "spoken": {
    "intro": "Dạng rút gọn giúp nghe hội thoại tự nhiên. Học cả dạng đầy đủ, nhận diện âm biến đổi và giữ đúng mức lịch sự.",
    "groups": [
      {
        "title": "ている ↔ てる",
        "tip": "Lược い: ている→てる; でいる→でる. Câu hỏi thân mật còn hay lược を.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "何を読んでいるの？",
            "kana": "なにをよんでいるの？",
            "vi": "Bạn đang đọc gì?",
            "note": "Dạng đầy đủ thân mật."
          },
          {
            "jp": "何読んでるの？",
            "kana": "なによんでるの？",
            "vi": "Đang đọc gì vậy?",
            "note": "読んでいる→読んでる."
          }
        ]
      },
      {
        "title": "ておく・てしまう",
        "tip": "ておく→とく, でおく→どく; てしまう→ちゃう, でしまう→じゃう.",
        "existing": [
          1,
          2
        ],
        "rules": [],
        "extra": [
          {
            "jp": "資料を読んどくね。",
            "kana": "しりょうをよんどくね。",
            "vi": "Tôi đọc trước tài liệu nhé.",
            "note": "読んでおく→読んどく."
          },
          {
            "jp": "全部飲んじゃった。",
            "kana": "ぜんぶのんじゃった。",
            "vi": "Uống hết mất rồi.",
            "note": "飲んでしまった→飲んじゃった."
          }
        ]
      },
      {
        "title": "なきゃ · đổi cách nói theo đối tượng",
        "tip": "なければ→なきゃ; có thể lược いけない／ならない. Khi báo cáo, dùng dạng đầy đủ và lịch sự.",
        "existing": [
          3
        ],
        "rules": [
          1,
          2
        ],
        "extra": [
          {
            "jp": "もう帰らなきゃ。",
            "kana": "もうかえらなきゃ。",
            "vi": "Phải về rồi.",
            "note": "帰らなければならない."
          },
          {
            "jp": "先に確認しておきます。",
            "kana": "さきにかくにんしておきます。",
            "vi": "Tôi sẽ kiểm tra trước.",
            "note": "Dạng lịch sự trong công việc."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Chuẩn bị trước khi đi",
      "context": "Hai người bạn nói chuyện thân mật trước chuyến đi.",
      "turns": [
        {
          "speaker": "A",
          "jp": "明日の切符、もう買った？",
          "kana": "あしたのきっぷ、もうかった？",
          "vi": "Vé ngày mai mua rồi à?"
        },
        {
          "speaker": "B",
          "jp": "まだ。今から買っとくね。",
          "kana": "まだ。いまからかっとくね。",
          "vi": "Chưa. Giờ tôi sẽ mua trước nhé."
        },
        {
          "speaker": "A",
          "jp": "ありがとう。早く寝なきゃね。",
          "kana": "ありがとう。はやくねなきゃね。",
          "vi": "Cảm ơn. Phải ngủ sớm nhỉ."
        }
      ],
      "tip": "買っとく = 買っておく; 寝なきゃ = 寝なければ（ならない／いけない）."
    },
    "questions": [
      {
        "prompt": "読んどく là dạng rút gọn của?",
        "choices": [
          "読んでおく",
          "読んでいる",
          "読んでしまう"
        ],
        "answer": 0,
        "why": "でおく→どく."
      },
      {
        "prompt": "飲んじゃった tương ứng?",
        "choices": [
          "飲んでおいた",
          "飲んでしまった",
          "飲んでいた"
        ],
        "answer": 1,
        "why": "でしまった→じゃった."
      },
      {
        "prompt": "帰らなきゃ nghĩa là?",
        "choices": [
          "Đã về",
          "Không được về",
          "Phải về"
        ],
        "answer": 2,
        "why": "なければ được rút gọn, lược vế nghĩa vụ."
      },
      {
        "prompt": "Báo cáo khách hàng: dạng phù hợp?",
        "choices": [
          "確認しておきます",
          "確認しとくね",
          "確認しとくよ"
        ],
        "answer": 0,
        "why": "Dạng đầy đủ lịch sự."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      },
      {
        "label": "TUFS · 日本語文法",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/steplist.html"
      }
    ]
  },
  "keigo": {
    "intro": "敬語 không chỉ là hạ mình. 尊敬語 nâng người thực hiện; 謙譲語I nâng người mà hành động hướng tới; 謙譲語II trình bày hành động phía mình một cách trang trọng. 丁寧語 và 美化語 là hai nhóm khác.",
    "groups": [
      {
        "title": "尊敬語 ↔ 謙譲語",
        "tip": "Xác định chủ thể và hướng hành động. いらっしゃる là tôn kính, 伺う là khiêm nhường hướng đến người được kính trọng.",
        "existing": [
          2,
          3
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "お客様がいらっしゃいました。",
            "kana": "おきゃくさまがいらっしゃいました。",
            "vi": "Khách đã đến.",
            "note": "尊敬語 nâng chủ thể khách."
          },
          {
            "jp": "明日、そちらに伺います。",
            "kana": "あした、そちらにうかがいます。",
            "vi": "Ngày mai tôi sẽ đến chỗ anh/chị.",
            "note": "謙譲語I."
          },
          {
            "jp": "私は山田と申します。",
            "kana": "わたしはやまだともうします。",
            "vi": "Tôi tên là Yamada.",
            "note": "謙譲語II (丁重語) của 言う."
          }
        ]
      },
      {
        "title": "Trong công ty ↔ đối tác bên ngoài",
        "tip": "Khi nói với người ngoài, thường không tôn kính người thuộc phía mình, kể cả cấp trên. Khi nói trực tiếp với cấp trên thì khác.",
        "existing": [
          1
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "部長の田中は外出しております。",
            "kana": "ぶちょうのたなかはがいしゅつしております。",
            "vi": "Trưởng phòng Tanaka bên tôi đang ra ngoài.",
            "note": "Nói với khách về người phía mình."
          },
          {
            "jp": "部長はもうお帰りになりましたか。",
            "kana": "ぶちょうはもうおかえりになりましたか。",
            "vi": "Trưởng phòng đã về rồi ạ?",
            "note": "Hỏi trong ngữ cảnh nội bộ, 尊敬語."
          }
        ]
      },
      {
        "title": "Nhờ vả lịch sự · không cần quá cầu kỳ",
        "tip": "Nêu rõ việc, thời hạn và đối tượng. お／ご〜いただけますか phù hợp nhiều lời nhờ công việc.",
        "existing": [
          0
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "こちらにご記入いただけますか。",
            "kana": "こちらにごきにゅういただけますか。",
            "vi": "Anh/chị có thể điền vào đây giúp tôi không?",
            "note": "Nhờ lịch sự."
          },
          {
            "jp": "お時間のあるときにご確認ください。",
            "kana": "おじかんのあるときにごかくにんください。",
            "vi": "Xin kiểm tra khi có thời gian.",
            "note": "Yêu cầu lịch sự, không tạo hạn gấp."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Khách hỏi người phụ trách",
      "context": "Nhân viên tiếp khách, người phụ trách tạm vắng.",
      "turns": [
        {
          "speaker": "Khách",
          "jp": "田中様はいらっしゃいますか。",
          "kana": "たなかさまはいらっしゃいますか。",
          "vi": "Anh/chị Tanaka có ở đây không ạ?"
        },
        {
          "speaker": "Nhân viên",
          "jp": "田中はただいま席を外しております。",
          "kana": "たなかはただいませきをはずしております。",
          "vi": "Tanaka bên tôi hiện không có ở chỗ."
        },
        {
          "speaker": "Khách",
          "jp": "では、後ほどまた伺います。",
          "kana": "では、のちほどまたうかがいます。",
          "vi": "Vậy lát nữa tôi sẽ ghé lại."
        },
        {
          "speaker": "Nhân viên",
          "jp": "かしこまりました。お待ちしております。",
          "kana": "かしこまりました。おまちしております。",
          "vi": "Tôi hiểu rồi ạ. Xin đợi anh/chị."
        }
      ],
      "tip": "Chủ thể phía khách dùng 尊敬語 khi hỏi người đối diện, phía nhân viên không nâng đồng nghiệp của mình."
    },
    "questions": [
      {
        "prompt": "Khách đã đến, dùng tôn kính?",
        "choices": [
          "お客様がいらっしゃいました",
          "お客様が伺いました",
          "お客様が参りました"
        ],
        "answer": 0,
        "why": "いらっしゃる nâng chủ thể khách."
      },
      {
        "prompt": "Tự giới thiệu tên lịch sự?",
        "choices": [
          "山田とおっしゃいます",
          "山田と申します",
          "山田がいらっしゃいます"
        ],
        "answer": 1,
        "why": "申す là 謙譲語II."
      },
      {
        "prompt": "Nói với khách về trưởng phòng phía mình đang ra ngoài?",
        "choices": [
          "田中様は外出なさっています",
          "田中がいないよ",
          "部長の田中は外出しております"
        ],
        "answer": 2,
        "why": "Không nâng người thuộc phía mình khi nói với bên ngoài."
      },
      {
        "prompt": "Nhờ điền vào đây?",
        "choices": [
          "こちらにご記入いただけますか",
          "こちらが記入しました",
          "こちらを伺います"
        ],
        "answer": 0,
        "why": "ご〜いただけますか là lời nhờ lịch sự."
      }
    ],
    "refs": [
      {
        "label": "文化庁 · 敬語の基本",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter2/detail.html"
      },
      {
        "label": "文化庁 · 尊敬語と謙譲語I",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter4/detail.html"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      }
    ]
  },
  "giving-receiving": {
    "intro": "Cùng một hành động cho nhận, chọn từ theo hướng và góc nhìn. あげる hướng từ người cho sang người nhận; くれる hướng về người nói/phía mình; もらう lấy người nhận làm chủ thể.",
    "groups": [
      {
        "title": "あげる ↔ くれる ↔ もらう",
        "tip": "Đổi chủ thể chứ không đổi sự kiện. もらう có người nhận làm chủ thể, người cho thường に hoặc から.",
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
            "jp": "私は妹にお菓子をあげました。",
            "kana": "わたしはいもうとにおかしをあげました。",
            "vi": "Tôi cho em gái bánh kẹo.",
            "note": "Người cho → người nhận."
          },
          {
            "jp": "友達が私にお菓子をくれました。",
            "kana": "ともだちがわたしにおかしをくれました。",
            "vi": "Bạn cho tôi bánh kẹo.",
            "note": "Hướng về người nói."
          },
          {
            "jp": "私は友達からお菓子をもらいました。",
            "kana": "わたしはともだちからおかしをもらいました。",
            "vi": "Tôi nhận bánh kẹo từ bạn.",
            "note": "Góc nhìn người nhận."
          }
        ]
      },
      {
        "title": "てくれる ↔ てもらう",
        "tip": "Hành động có lợi/được giúp. てくれる nêu người giúp; てもらう nêu người nhận giúp đỡ.",
        "existing": [
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "先輩が手伝ってくれました。",
            "kana": "せんぱいがてつだってくれました。",
            "vi": "Tiền bối đã giúp tôi.",
            "note": "Người giúp làm chủ thể."
          },
          {
            "jp": "先輩に手伝ってもらいました。",
            "kana": "せんぱいにてつだってもらいました。",
            "vi": "Tôi được tiền bối giúp.",
            "note": "Người nhận giúp làm chủ thể."
          }
        ]
      },
      {
        "title": "Nhờ giúp đỡ · いただく",
        "tip": "〜ていただけますか là lời nhờ trang trọng. Không nói てあげる như thể ban ơn cho người cần kính trọng.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "この資料を見ていただけますか。",
            "kana": "このしりょうをみていただけますか。",
            "vi": "Anh/chị xem tài liệu này giúp tôi được không?",
            "note": "Nhờ lịch sự."
          },
          {
            "jp": "私がお手伝いしましょうか。",
            "kana": "わたしがおてつだいしましょうか。",
            "vi": "Tôi giúp anh/chị nhé?",
            "note": "Đề nghị hỗ trợ, tránh sắc thái ban ơn."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Được hướng dẫn công việc",
      "context": "Nhân viên mới nhờ người đi trước kiểm tra tài liệu.",
      "turns": [
        {
          "speaker": "Nhân viên",
          "jp": "すみません。この書類を見ていただけますか。",
          "kana": "すみません。このしょるいをみていただけますか。",
          "vi": "Xin lỗi, anh/chị xem giấy tờ này giúp tôi được không?"
        },
        {
          "speaker": "Tiền bối",
          "jp": "いいですよ。ここを直してください。",
          "kana": "いいですよ。ここをなおしてください。",
          "vi": "Được chứ. Hãy sửa chỗ này."
        },
        {
          "speaker": "Nhân viên",
          "jp": "ありがとうございます。確認していただいて助かりました。",
          "kana": "ありがとうございます。かくにんしていただいてたすかりました。",
          "vi": "Cảm ơn anh/chị. Nhờ được kiểm tra giúp mà tôi thấy rất nhẹ nhõm."
        }
      ],
      "tip": "いただく biểu thị nhận sự giúp đỡ với sắc thái khiêm nhường."
    },
    "questions": [
      {
        "prompt": "Tôi nhận quà từ bạn?",
        "choices": [
          "友達からプレゼントをもらった",
          "友達がプレゼントをもらった",
          "友達にプレゼントをあげた"
        ],
        "answer": 0,
        "why": "Người nói là người nhận."
      },
      {
        "prompt": "Tiền bối giúp tôi, chủ thể là tiền bối?",
        "choices": [
          "先輩に手伝ってもらった",
          "先輩が手伝ってくれた",
          "先輩に手伝ってあげた"
        ],
        "answer": 1,
        "why": "くれる lấy người giúp làm chủ thể."
      },
      {
        "prompt": "Nhờ xem tài liệu lịch sự?",
        "choices": [
          "見てあげますか",
          "見てくれた",
          "見ていただけますか"
        ],
        "answer": 2,
        "why": "ていただけますか là lời nhờ."
      },
      {
        "prompt": "Đề nghị hỗ trợ cấp trên?",
        "choices": [
          "お手伝いしましょうか",
          "手伝ってあげるよ",
          "手伝わせられた"
        ],
        "answer": 0,
        "why": "Đề nghị hỗ trợ lịch sự."
      }
    ],
    "refs": [
      {
        "label": "TUFS · やりもらい",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson22/step1/explanation/085.html"
      },
      {
        "label": "TUFS · Vてあげる・くれる・もらう",
        "url": "https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/086.html"
      }
    ]
  },
  "phone-work": {
    "intro": "Cuộc gọi công việc cần rõ người gọi, người cần gặp, mục đích và ai thực hiện bước tiếp theo. Không lẫn gọi lại chủ động với nhờ đối phương gọi.",
    "groups": [
      {
        "title": "Mở đầu · xác nhận người cần gặp",
        "tip": "Tự giới thiệu tên/công ty rồi hỏi người cần gặp; không mặc định cần mọi lời chào dài trong cuộc gọi nội bộ.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "株式会社さくらの山田と申します。",
            "kana": "かぶしきがいしゃさくらのやまだともうします。",
            "vi": "Tôi là Yamada, công ty Sakura.",
            "note": "Nêu công ty và tên."
          },
          {
            "jp": "営業部の佐藤様をお願いできますか。",
            "kana": "えいぎょうぶのさとうさまをおねがいできますか。",
            "vi": "Xin cho tôi gặp anh/chị Sato phòng kinh doanh được không?",
            "note": "Xin nối máy."
          }
        ]
      },
      {
        "title": "Vắng mặt · gọi lại · chuyển lời",
        "tip": "こちらから là phía người nói; 折り返し〜いただく là nhờ phía bên kia.",
        "existing": [
          2,
          3,
          4
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "お戻りの予定は分かりますか。",
            "kana": "おもどりのよていはわかりますか。",
            "vi": "Anh/chị có biết dự kiến khi nào người ấy trở lại không?",
            "note": "Hỏi dự kiến, không đòi thời gian chính xác."
          },
          {
            "jp": "戻られましたら、山田から電話があったとお伝えいただけますか。",
            "kana": "もどられましたら、やまだからでんわがあったとおつたえいただけますか。",
            "vi": "Khi anh/chị ấy về, xin nhắn rằng Yamada đã gọi được không?",
            "note": "Nhờ chuyển lời."
          },
          {
            "jp": "念のため、電話番号を申し上げます。",
            "kana": "ねんのため、でんわばんごうをもうしあげます。",
            "vi": "Để chắc chắn, tôi xin đọc số điện thoại.",
            "note": "Cung cấp số liên hệ."
          }
        ]
      },
      {
        "title": "Kết thúc · xác nhận bước sau",
        "tip": "Nhắc lại thỏa thuận ngắn, cảm ơn và chào kết thúc.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "では、午後に改めてお電話します。",
            "kana": "では、ごごにあらためておでんわします。",
            "vi": "Vậy chiều tôi sẽ gọi lại.",
            "note": "Phía mình gọi."
          },
          {
            "jp": "お忙しいところ、ありがとうございました。",
            "kana": "おいそがしいところ、ありがとうございました。",
            "vi": "Cảm ơn anh/chị dù đang bận.",
            "note": "Kết thúc lịch sự."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Gọi đối tác khi người phụ trách vắng mặt",
      "context": "Người gọi muốn trao đổi lịch giao hàng; phía nhận thông báo vắng mặt.",
      "turns": [
        {
          "speaker": "Người gọi",
          "jp": "お世話になっております。山田と申します。佐藤様はいらっしゃいますか。",
          "kana": "おせわになっております。やまだともうします。さとうさまはいらっしゃいますか。",
          "vi": "Xin chào, tôi là Yamada. Anh/chị Sato có ở đó không?"
        },
        {
          "speaker": "Người nhận",
          "jp": "申し訳ございません。佐藤はただいま外出しております。",
          "kana": "もうしわけございません。さとうはただいまがいしゅつしております。",
          "vi": "Rất xin lỗi. Sato hiện đang ra ngoài."
        },
        {
          "speaker": "Người gọi",
          "jp": "では、午後にこちらからかけ直します。",
          "kana": "では、ごごにこちらからかけなおします。",
          "vi": "Vậy chiều tôi sẽ chủ động gọi lại."
        },
        {
          "speaker": "Người nhận",
          "jp": "かしこまりました。ありがとうございます。",
          "kana": "かしこまりました。ありがとうございます。",
          "vi": "Tôi hiểu rồi ạ. Cảm ơn anh/chị."
        }
      ],
      "tip": "Câu cuối xác nhận người gọi sẽ gọi lại, không cần nhờ Sato gọi."
    },
    "questions": [
      {
        "prompt": "Muốn xin nối máy cho Sato?",
        "choices": [
          "佐藤様をお願いできますか",
          "佐藤様が申します",
          "佐藤様が伺います"
        ],
        "answer": 0,
        "why": "Xin gặp người cần trao đổi."
      },
      {
        "prompt": "Nhờ nhắn rằng Yamada đã gọi?",
        "choices": [
          "山田は電話を切ります",
          "山田から電話があったとお伝えいただけますか",
          "山田が外出します"
        ],
        "answer": 1,
        "why": "お伝えいただけますか nhờ chuyển lời."
      },
      {
        "prompt": "午後にこちらからかけ直します: ai gọi?",
        "choices": [
          "Không ai",
          "Đối tác",
          "Người nói"
        ],
        "answer": 2,
        "why": "こちらから là phía người nói."
      },
      {
        "prompt": "Kết thúc cảm ơn khi đối phương đang bận?",
        "choices": [
          "お忙しいところ、ありがとうございました",
          "もう電話しません",
          "早く出てください"
        ],
        "answer": 0,
        "why": "Lời cảm ơn phù hợp công việc."
      }
    ],
    "refs": [
      {
        "label": "文化庁 · 敬語の基本",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter2/detail.html"
      },
      {
        "label": "国立国語研究所 · お電話の敬語",
        "url": "https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-186/"
      },
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      }
    ]
  },
  "work-report": {
    "intro": "Báo cáo theo thứ tự kết quả đã xác nhận → việc còn lại → bước tiếp theo hoặc câu hỏi cụ thể. Không đánh đồng chưa xác nhận với không có vấn đề.",
    "groups": [
      {
        "title": "Kết quả · việc chưa xong",
        "tip": "Phân biệt đã hoàn thành với phần còn kiểm tra, nêu số lượng hay đối tượng cụ thể nếu biết.",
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
            "jp": "十件のうち八件は確認済みです。",
            "kana": "じゅっけんのうちはっけんはかくにんずみです。",
            "vi": "Trong 10 mục, đã xác nhận 8 mục.",
            "note": "Nêu phạm vi rõ ràng."
          },
          {
            "jp": "残りの二件は確認中です。",
            "kana": "のこりのにけんはかくにんちゅうです。",
            "vi": "Hai mục còn lại đang kiểm tra.",
            "note": "Chưa khẳng định kết quả."
          },
          {
            "jp": "現時点では原因を特定できていません。",
            "kana": "げんじてんではげんいんをとくていできていません。",
            "vi": "Hiện tại vẫn chưa xác định được nguyên nhân.",
            "note": "Không suy đoán như sự thật."
          }
        ]
      },
      {
        "title": "Bước tiếp theo · báo khi có kết quả",
        "tip": "念のため chỉ kiểm tra dự phòng; 次第 chỉ hành động tiếp theo khi điều kiện hoàn thành.",
        "existing": [
          2,
          4
        ],
        "rules": [],
        "extra": [
          {
            "jp": "確認後、結果を報告します。",
            "kana": "かくにんご、けっかをほうこくします。",
            "vi": "Sau khi kiểm tra, tôi sẽ báo kết quả.",
            "note": "Nêu bước tiếp theo."
          },
          {
            "jp": "資料が届き次第、確認します。",
            "kana": "しりょうがとどきしだい、かくにんします。",
            "vi": "Ngay khi nhận tài liệu, tôi sẽ kiểm tra.",
            "note": "V連用形＋次第."
          }
        ]
      },
      {
        "title": "Xin chỉ dẫn · xác nhận hiểu đúng",
        "tip": "Nêu điều mình chưa rõ, phương án dự kiến và xin xác nhận. Tránh chỉ nói 分かりません.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "この部分の進め方を教えていただけますか。",
            "kana": "このぶぶんのすすめかたをおしえていただけますか。",
            "vi": "Anh/chị chỉ giúp tôi cách tiến hành phần này được không?",
            "note": "Xin hướng dẫn cụ thể."
          },
          {
            "jp": "先にこちらを確認するという理解でよろしいでしょうか。",
            "kana": "さきにこちらをかくにんするというりかいでよろしいでしょうか。",
            "vi": "Tôi hiểu là sẽ kiểm tra phần này trước, như vậy đúng không ạ?",
            "note": "Xác nhận cách hiểu."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Báo cáo tiến độ tài liệu",
      "context": "Nhân viên báo cấp trên rằng đã kiểm tra phần lớn hồ sơ, nhưng còn hai mục.",
      "turns": [
        {
          "speaker": "Nhân viên",
          "jp": "十件のうち八件は確認済みです。残りの二件は確認中です。",
          "kana": "じゅっけんのうちはっけんはかくにんずみです。のこりのにけんはかくにんちゅうです。",
          "vi": "Trong 10 mục đã xác nhận 8, còn hai mục đang kiểm tra."
        },
        {
          "speaker": "Cấp trên",
          "jp": "残りは今日中に確認できそうですか。",
          "kana": "のこりはきょうじゅうにかくにんできそうですか。",
          "vi": "Phần còn lại có vẻ kiểm tra xong hôm nay được không?"
        },
        {
          "speaker": "Nhân viên",
          "jp": "資料がまだ届いていません。届き次第、確認して報告します。",
          "kana": "しりょうがまだとどいていません。とどきしだい、かくにんしてほうこくします。",
          "vi": "Tài liệu chưa đến. Ngay khi nhận được tôi sẽ kiểm tra và báo cáo."
        },
        {
          "speaker": "Cấp trên",
          "jp": "分かりました。お願いします。",
          "kana": "わかりました。おねがいします。",
          "vi": "Tôi hiểu rồi. Nhờ bạn nhé."
        }
      ],
      "tip": "Nhân viên không cam kết thời điểm khi còn phụ thuộc tài liệu chưa đến."
    },
    "questions": [
      {
        "prompt": "Chưa xác định nguyên nhân?",
        "choices": [
          "原因を特定できていません",
          "原因を確認済みです",
          "原因は絶対ありません"
        ],
        "answer": 0,
        "why": "Nêu rõ giới hạn xác nhận."
      },
      {
        "prompt": "届き次第 nghĩa là?",
        "choices": [
          "Trước khi đến",
          "Ngay khi đến",
          "Không đến"
        ],
        "answer": 1,
        "why": "次第 chỉ hành động tiếp theo."
      },
      {
        "prompt": "Xin hướng dẫn cách làm phần này?",
        "choices": [
          "もう全部終わりました",
          "何も確認しません",
          "この部分の進め方を教えていただけますか"
        ],
        "answer": 2,
        "why": "Xin hướng dẫn cụ thể, lịch sự."
      },
      {
        "prompt": "残りの二件は確認中です có nghĩa?",
        "choices": [
          "Hai mục còn lại đang kiểm tra",
          "Hai mục đã xác nhận xong",
          "Không có hai mục"
        ],
        "answer": 0,
        "why": "確認中 chưa có kết quả cuối."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      },
      {
        "label": "文化庁 · 敬語の基本",
        "url": "https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter2/detail.html"
      }
    ]
  }
};
export const realVisualIds=Object.keys(details);
export function hasRealVisual(l:FoundationLesson){return l.group==="real"&&Object.hasOwn(details,l.id);}
export function expandRealLesson(l:FoundationLesson):FoundationLesson{if(!hasRealVisual(l))return l;const d=details[l.id];return {...l,examples:[...l.examples,...d.groups.flatMap(g=>g.extra)],questions:[...l.questions,...d.questions],references:[...new Map([...(l.references??[]),...d.refs].map(r=>[r.url,r])).values()]};}
export function realVisualLayout(l:FoundationLesson){if(!hasRealVisual(l))return null;const d=details[l.id];let next=d.groups.reduce((n,g)=>n+g.existing.length,0);return {intro:d.intro,dialogue:d.dialogue,groups:d.groups.map(g=>({...g,cards:[...g.existing.map(i=>({...l.examples[i],sourceIndex:i})),...g.extra.map(e=>({...e,sourceIndex:next++}))]}))};}
