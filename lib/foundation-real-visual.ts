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
          "住所はいません",
          "住所はできません"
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
          "人があります",
          "人ができます",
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
          "読んでしまう",
          "読んでおく",
          "読んでいる"
        ],
        "answer": 1,
        "why": "でおく→どく."
      },
      {
        "prompt": "飲んじゃった tương ứng?",
        "choices": [
          "飲んでおいた",
          "飲んでいた",
          "飲んでしまった"
        ],
        "answer": 2,
        "why": "でしまった→じゃった."
      },
      {
        "prompt": "帰らなきゃ nghĩa là?",
        "choices": [
          "Phải về",
          "Không được về",
          "Đã về"
        ],
        "answer": 0,
        "why": "なければ được rút gọn, lược vế nghĩa vụ."
      },
      {
        "prompt": "Báo cáo khách hàng: dạng phù hợp?",
        "choices": [
          "確認しとくね",
          "確認しておきます",
          "確認しとくよ"
        ],
        "answer": 1,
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
      "tip": "Khách dùng いらっしゃる để hỏi về Tanaka bên đối tác. Nhân viên nói với khách về đồng nghiệp phía mình nên dùng 田中は…おります, không nâng Tanaka bằng 尊敬語."
    },
    "questions": [
      {
        "prompt": "Khách đã đến, dùng tôn kính?",
        "choices": [
          "お客様が参りました",
          "お客様が伺いました",
          "お客様がいらっしゃいました"
        ],
        "answer": 2,
        "why": "いらっしゃる nâng chủ thể khách."
      },
      {
        "prompt": "Tự giới thiệu tên lịch sự?",
        "choices": [
          "山田と申します",
          "山田とおっしゃいます",
          "山田がいらっしゃいます"
        ],
        "answer": 0,
        "why": "申す là 謙譲語II."
      },
      {
        "prompt": "Nói với khách về trưởng phòng phía mình đang ra ngoài?",
        "choices": [
          "田中がいないよ",
          "部長の田中は外出しております",
          "田中様は外出なさっています"
        ],
        "answer": 1,
        "why": "Không nâng người thuộc phía mình khi nói với bên ngoài."
      },
      {
        "prompt": "Nhờ điền vào đây?",
        "choices": [
          "こちらが記入しました",
          "こちらを伺います",
          "こちらにご記入いただけますか"
        ],
        "answer": 2,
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
          "友達にプレゼントをあげた",
          "友達がプレゼントをもらった"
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
          "見てくれた",
          "見てあげますか",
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
          "佐藤様が伺います",
          "佐藤様をお願いできますか",
          "佐藤様が申します"
        ],
        "answer": 1,
        "why": "Xin gặp người cần trao đổi."
      },
      {
        "prompt": "Nhờ nhắn rằng Yamada đã gọi?",
        "choices": [
          "山田は電話を切ります",
          "山田が外出します",
          "山田から電話があったとお伝えいただけますか"
        ],
        "answer": 2,
        "why": "お伝えいただけますか nhờ chuyển lời."
      },
      {
        "prompt": "午後にこちらからかけ直します: ai gọi?",
        "choices": [
          "Người nói",
          "Đối tác",
          "Không ai"
        ],
        "answer": 0,
        "why": "こちらから là phía người nói."
      },
      {
        "prompt": "Kết thúc cảm ơn khi đối phương đang bận?",
        "choices": [
          "もう電話しません",
          "お忙しいところ、ありがとうございました",
          "早く出てください"
        ],
        "answer": 1,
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
          "原因は絶対ありません",
          "原因を確認済みです",
          "原因を特定できていません"
        ],
        "answer": 2,
        "why": "Nêu rõ giới hạn xác nhận."
      },
      {
        "prompt": "届き次第 nghĩa là?",
        "choices": [
          "Ngay khi đến",
          "Trước khi đến",
          "Không đến"
        ],
        "answer": 0,
        "why": "次第 chỉ hành động tiếp theo."
      },
      {
        "prompt": "Xin hướng dẫn cách làm phần này?",
        "choices": [
          "何も確認しません",
          "この部分の進め方を教えていただけますか",
          "もう全部終わりました"
        ],
        "answer": 1,
        "why": "Xin hướng dẫn cụ thể, lịch sự."
      },
      {
        "prompt": "残りの二件は確認中です có nghĩa?",
        "choices": [
          "Hai mục đã xác nhận xong",
          "Không có hai mục",
          "Hai mục còn lại đang kiểm tra"
        ],
        "answer": 2,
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
  },
  "near-receive": {
    "intro": "Phân biệt nhận từ người khác, tiếp nhận vật được chuyển đến, lấy vật và lựa chọn. Cùng một sự kiện có thể dùng nhiều động từ nhưng trọng tâm khác nhau.",
    "groups": [
      {
        "title": "もらう ↔ 受け取る",
        "tip": "もらう nhấn người nhận được cho; 受け取る nhấn việc tiếp nhận, không nhất thiết là quà.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "母から誕生日のプレゼントをもらいました。",
            "kana": "ははからたんじょうびのプレゼントをもらいました。",
            "vi": "Tôi được mẹ tặng quà sinh nhật.",
            "note": "Người nhận và người tặng."
          },
          {
            "jp": "宅配便を受け取りました。",
            "kana": "たくはいびんをうけとりました。",
            "vi": "Tôi đã nhận bưu kiện.",
            "note": "Tiếp nhận hàng giao đến."
          },
          {
            "jp": "領収書を受け取ってください。",
            "kana": "りょうしゅうしょをうけとってください。",
            "vi": "Xin nhận biên lai.",
            "note": "Hành động nhận giấy tờ."
          }
        ]
      },
      {
        "title": "取る ↔ 選ぶ",
        "tip": "取る lấy, giữ hoặc đạt được; 選ぶ chọn trong nhiều phương án.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "休みを取ります。",
            "kana": "やすみをとります。",
            "vi": "Tôi xin nghỉ.",
            "note": "取る không chỉ là cầm lấy."
          },
          {
            "jp": "好きな色を選んでください。",
            "kana": "すきないろをえらんでください。",
            "vi": "Hãy chọn màu bạn thích.",
            "note": "Chọn trong các màu."
          }
        ]
      },
      {
        "title": "Nhận và giao trong cùng tình huống",
        "tip": "Xác định chiều hành động, có thể đối chiếu 渡す với 受け取る.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "受付で書類を渡しました。",
            "kana": "うけつけでしょるいをわたしました。",
            "vi": "Tôi giao giấy tờ ở quầy tiếp tân.",
            "note": "渡す là giao cho người khác."
          },
          {
            "jp": "担当者から資料を受け取りました。",
            "kana": "たんとうしゃからしりょうをうけとりました。",
            "vi": "Tôi đã nhận tài liệu từ người phụ trách.",
            "note": "Chiều nhận, không phải giao."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Nhận hàng tại quầy",
      "context": "Khách đến nhận bưu kiện, nhân viên hỏi giấy tờ.",
      "turns": [
        {
          "speaker": "Khách",
          "jp": "荷物を受け取りに来ました。",
          "kana": "にもつをうけとりにきました。",
          "vi": "Tôi đến nhận bưu kiện."
        },
        {
          "speaker": "Nhân viên",
          "jp": "こちらの番号を確認させてください。",
          "kana": "こちらのばんごうをかくにんさせてください。",
          "vi": "Xin cho tôi kiểm tra mã số này."
        },
        {
          "speaker": "Khách",
          "jp": "はい、これです。",
          "kana": "はい、これです。",
          "vi": "Vâng, đây ạ."
        },
        {
          "speaker": "Nhân viên",
          "jp": "ありがとうございます。こちらが荷物です。",
          "kana": "ありがとうございます。こちらがにもつです。",
          "vi": "Cảm ơn anh/chị. Đây là bưu kiện."
        }
      ],
      "tip": "受け取りに来る = đến để nhận; 渡す là phía giao vật."
    },
    "questions": [
      {
        "prompt": "Tiếp nhận bưu kiện được giao?",
        "choices": [
          "宅配便を受け取る",
          "宅配便を返す",
          "宅配便を選ぶ"
        ],
        "answer": 0,
        "why": "受け取る nhấn tiếp nhận vật được chuyển đến."
      },
      {
        "prompt": "Xin nghỉ phép?",
        "choices": [
          "休みを渡す",
          "休みを取る",
          "休みを返す"
        ],
        "answer": 1,
        "why": "休みを取る là cách nói xin/nghỉ phép."
      },
      {
        "prompt": "Chọn màu yêu thích?",
        "choices": [
          "色を返す",
          "色を受け取る",
          "色を選ぶ"
        ],
        "answer": 2,
        "why": "選ぶ chọn giữa các phương án."
      },
      {
        "prompt": "Giao giấy tờ cho người khác?",
        "choices": [
          "書類を渡す",
          "書類を受け取る",
          "書類をもらう"
        ],
        "answer": 0,
        "why": "渡す là chiều giao."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      }
    ]
  },
  "near-teach": {
    "intro": "Học với người hướng dẫn, tiếp thu tri thức, tra cứu và ghi nhớ là các bước khác nhau. 勉強する là cách nói học nói chung.",
    "groups": [
      {
        "title": "習う ↔ 学ぶ",
        "tip": "習う thường nhấn học với người hướng dẫn; 学ぶ nhấn điều tiếp thu, có thể học từ trải nghiệm.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "先生に日本語を習っています。",
            "kana": "せんせいににほんごをならっています。",
            "vi": "Tôi đang học tiếng Nhật với giáo viên.",
            "note": "習う nhấn học với người hướng dẫn."
          },
          {
            "jp": "経験から安全の大切さを学びました。",
            "kana": "けいけんからあんぜんのたいせつさをまなびました。",
            "vi": "Tôi học được tầm quan trọng của an toàn từ kinh nghiệm.",
            "note": "学ぶ nhấn điều tiếp thu."
          }
        ]
      },
      {
        "title": "調べる ↔ 覚える",
        "tip": "調べる tìm thông tin; 覚える đưa thông tin/kỹ năng vào trí nhớ.",
        "existing": [
          2,
          3
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "分からない言葉を調べます。",
            "kana": "わからないことばをしらべます。",
            "vi": "Tôi tra từ chưa hiểu.",
            "note": "Tìm nghĩa."
          },
          {
            "jp": "仕事の手順を覚えました。",
            "kana": "しごとのてじゅんをおぼえました。",
            "vi": "Tôi đã nắm được trình tự công việc.",
            "note": "Nhớ cách làm."
          }
        ]
      },
      {
        "title": "勉強する・教わる",
        "tip": "勉強する học nói chung; 教わる nhấn được người khác dạy, không giống 教える là dạy.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "毎晩、日本語を勉強しています。",
            "kana": "まいばん、にほんごをべんきょうしています。",
            "vi": "Tối nào tôi cũng học tiếng Nhật.",
            "note": "Không cần nêu giáo viên."
          },
          {
            "jp": "先輩に使い方を教わりました。",
            "kana": "せんぱいにつかいかたをおそわりました。",
            "vi": "Tôi được tiền bối chỉ cách dùng.",
            "note": "Người nhận sự hướng dẫn."
          },
          {
            "jp": "後輩に使い方を教えました。",
            "kana": "こうはいにつかいかたをおしえました。",
            "vi": "Tôi chỉ cách dùng cho đàn em.",
            "note": "Người thực hiện việc dạy."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Học cách sử dụng phần mềm",
      "context": "Nhân viên mới được chỉ thao tác, sau đó tự ôn lại.",
      "turns": [
        {
          "speaker": "Nhân viên mới",
          "jp": "このソフトの使い方を教えていただけますか。",
          "kana": "このソフトのつかいかたをおしえていただけますか。",
          "vi": "Anh/chị chỉ giúp tôi cách dùng phần mềm này được không?"
        },
        {
          "speaker": "Tiền bối",
          "jp": "もちろんです。まず説明を読みましょう。",
          "kana": "もちろんです。まずせつめいをよみましょう。",
          "vi": "Được chứ. Trước hết đọc hướng dẫn nhé."
        },
        {
          "speaker": "Nhân viên mới",
          "jp": "分からない言葉は自分で調べます。",
          "kana": "わからないことばはじぶんでしらべます。",
          "vi": "Từ chưa hiểu tôi sẽ tự tra."
        },
        {
          "speaker": "Tiền bối",
          "jp": "何度か練習すれば、手順を覚えられますよ。",
          "kana": "なんどかれんしゅうすれば、てじゅんをおぼえられますよ。",
          "vi": "Luyện vài lần sẽ nhớ được trình tự đấy."
        }
      ],
      "tip": "教わる là được dạy; 調べる là tra cứu; 覚える là nắm được và ghi nhớ."
    },
    "questions": [
      {
        "prompt": "Học được điều quan trọng từ kinh nghiệm?",
        "choices": [
          "経験を渡す",
          "経験から学ぶ",
          "経験を忘れる"
        ],
        "answer": 1,
        "why": "学ぶ có thể chỉ tiếp thu từ trải nghiệm."
      },
      {
        "prompt": "Được tiền bối chỉ cách dùng?",
        "choices": [
          "先輩に教える",
          "先輩を調べる",
          "先輩に教わる"
        ],
        "answer": 2,
        "why": "教わる là nhận sự hướng dẫn."
      },
      {
        "prompt": "Tra từ chưa hiểu?",
        "choices": [
          "言葉を調べる",
          "言葉を渡す",
          "言葉を覚えない"
        ],
        "answer": 0,
        "why": "調べる là tìm thông tin."
      },
      {
        "prompt": "Nắm được trình tự công việc?",
        "choices": [
          "手順を忘れる",
          "手順を覚える",
          "手順を受け取らない"
        ],
        "answer": 1,
        "why": "覚える có nghĩa ghi nhớ hoặc học được thao tác."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      }
    ]
  },
  "near-understand": {
    "intro": "知っている là trạng thái có thông tin; 分かる là hiểu/nhận ra; できる là làm được; 覚えている là còn nhớ. Trả lời tùy câu hỏi, không dịch máy móc.",
    "groups": [
      {
        "title": "知る ↔ 分かる",
        "tip": "知る có thể chỉ thời điểm biết được; 知っている là đã biết. 分かりました có thể xác nhận vừa hiểu.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "昨日、そのニュースを知りました。",
            "kana": "きのう、そのニュースをしりました。",
            "vi": "Hôm qua tôi mới biết tin đó.",
            "note": "Sự kiện biết được."
          },
          {
            "jp": "使い方がよく分かりません。",
            "kana": "つかいかたがよくわかりません。",
            "vi": "Tôi chưa hiểu rõ cách dùng.",
            "note": "Không hiểu."
          },
          {
            "jp": "そのニュースは知りませんでした。",
            "kana": "そのニュースはしりませんでした。",
            "vi": "Trước đó tôi không biết tin ấy.",
            "note": "Phủ định trạng thái biết."
          }
        ]
      },
      {
        "title": "できる · năng lực và hoàn thành",
        "tip": "Biết cách không bảo đảm đã làm được; できる còn chỉ việc hoàn thành.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "意味は分かりますが、まだ話せません。",
            "kana": "いみはわかりますが、まだはなせません。",
            "vi": "Tôi hiểu nghĩa nhưng chưa nói được.",
            "note": "Hiểu khác khả năng."
          },
          {
            "jp": "資料ができました。",
            "kana": "しりょうができました。",
            "vi": "Tài liệu đã làm xong.",
            "note": "Kết quả hoàn thành."
          }
        ]
      },
      {
        "title": "覚える ↔ 覚えている",
        "tip": "覚えた nhấn đã ghi nhớ; 覚えている nhấn trạng thái còn nhớ. Trong công việc có thể nói chưa xác nhận thay vì suy đoán.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "電話番号を覚えました。",
            "kana": "でんわばんごうをおぼえました。",
            "vi": "Tôi đã ghi nhớ số điện thoại.",
            "note": "Đã học/ghi nhớ."
          },
          {
            "jp": "まだ電話番号を覚えています。",
            "kana": "まだでんわばんごうをおぼえています。",
            "vi": "Tôi vẫn nhớ số điện thoại.",
            "note": "Trạng thái còn nhớ."
          },
          {
            "jp": "担当者が誰か、まだ確認できていません。",
            "kana": "たんとうしゃがだれか、まだかくにんできていません。",
            "vi": "Tôi vẫn chưa xác nhận được ai là người phụ trách.",
            "note": "Nêu rõ thông tin chưa xác minh, không biến thành kết luận."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Xác nhận địa điểm hẹn",
      "context": "Hai người trao đổi về một cửa hàng đã từng đến.",
      "turns": [
        {
          "speaker": "A",
          "jp": "駅前の店、覚えていますか。",
          "kana": "えきまえのみせ、おぼえていますか。",
          "vi": "Bạn còn nhớ cửa hàng trước ga không?"
        },
        {
          "speaker": "B",
          "jp": "店は覚えていますが、名前は覚えていません。",
          "kana": "みせはおぼえていますが、なまえはおぼえていません。",
          "vi": "Tôi nhớ cửa hàng nhưng không nhớ tên."
        },
        {
          "speaker": "A",
          "jp": "名前はさくらです。地図を送りますね。",
          "kana": "なまえはさくらです。ちずをおくりますね。",
          "vi": "Tên là Sakura. Tôi gửi bản đồ nhé."
        },
        {
          "speaker": "B",
          "jp": "分かりました。ありがとうございます。",
          "kana": "わかりました。ありがとうございます。",
          "vi": "Tôi hiểu rồi. Cảm ơn bạn."
        }
      ],
      "tip": "覚えている hỏi trí nhớ, 分かりました xác nhận đã hiểu thông tin vừa nhận."
    },
    "questions": [
      {
        "prompt": "Hôm qua mới biết tin?",
        "choices": [
          "昨日、そのニュースがいます",
          "昨日、そのニュースを覚えています",
          "昨日、そのニュースを知りました"
        ],
        "answer": 2,
        "why": "知った nhấn thời điểm biết được."
      },
      {
        "prompt": "Tài liệu đã làm xong?",
        "choices": [
          "資料ができました",
          "資料が分かりました",
          "資料が知りました"
        ],
        "answer": 0,
        "why": "できる chỉ hoàn thành."
      },
      {
        "prompt": "Vẫn nhớ số điện thoại?",
        "choices": [
          "番号を調べています",
          "番号を覚えています",
          "番号を習っています"
        ],
        "answer": 1,
        "why": "覚えている là còn nhớ."
      },
      {
        "prompt": "Vẫn chưa xác nhận được ai là người phụ trách?",
        "choices": [
          "担当者は確実です",
          "担当者は確認済みです",
          "担当者が誰か、まだ確認できていません"
        ],
        "answer": 2,
        "why": "Nêu giới hạn xác nhận."
      }
    ],
    "refs": [
      {
        "label": "国際交流基金 · いろどり",
        "url": "https://www.irodori.jpf.go.jp/about.html"
      }
    ]
  },
  "near-finish": {
    "intro": "終わる là kết thúc; 済む nhấn việc cần làm đã xong hoặc chỉ cần mức đó; 仕上げる hoàn thiện sản phẩm; 間に合う là kịp mốc.",
    "groups": [
      {
        "title": "終わる ↔ 済む",
        "tip": "終わる nêu sự kiện kết thúc, 済む nhấn công việc cần xử lý đã được giải quyết.",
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
            "note": "Sự kiện kết thúc."
          },
          {
            "jp": "手続きはもう済みました。",
            "kana": "てつづきはもうすみました。",
            "vi": "Thủ tục đã xong rồi.",
            "note": "Không cần làm lại việc đó."
          }
        ]
      },
      {
        "title": "仕上げる · hoàn thiện",
        "tip": "Người thực hiện hoàn thiện sản phẩm; 仕上がる là sản phẩm hoàn thành.",
        "existing": [
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "報告書を仕上げました。",
            "kana": "ほうこくしょをしあげました。",
            "vi": "Tôi đã hoàn thiện báo cáo.",
            "note": "Tha động từ."
          },
          {
            "jp": "報告書が仕上がりました。",
            "kana": "ほうこくしょがしあがりました。",
            "vi": "Báo cáo đã hoàn thiện.",
            "note": "Tự động từ."
          }
        ]
      },
      {
        "title": "間に合う ↔ ～で済む",
        "tip": "間に合う là kịp mốc; ～で済む chỉ cần đến mức đó, không phải thêm.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "締め切りに間に合いませんでした。",
            "kana": "しめきりにまにあいませんでした。",
            "vi": "Tôi đã không kịp hạn chót.",
            "note": "Không đạt mốc thời gian."
          },
          {
            "jp": "電話で済みます。",
            "kana": "でんわですみます。",
            "vi": "Chỉ cần gọi điện là được.",
            "note": "Không cần làm nhiều hơn."
          },
          {
            "jp": "修理は一時間で済みました。",
            "kana": "しゅうりはいちじかんですみました。",
            "vi": "Việc sửa chữa chỉ mất một giờ là xong.",
            "note": "Mức thời gian đủ để xử lý."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Hoàn thiện báo cáo đúng hạn",
      "context": "Đồng nghiệp hỏi tiến độ báo cáo trước cuộc họp.",
      "turns": [
        {
          "speaker": "A",
          "jp": "報告書はもう仕上がりましたか。",
          "kana": "ほうこくしょはもうしあがりましたか。",
          "vi": "Báo cáo đã hoàn thiện chưa?"
        },
        {
          "speaker": "B",
          "jp": "内容の確認は済みました。あと少し修正します。",
          "kana": "ないようのかくにんはすみました。あとすこししゅうせいします。",
          "vi": "Đã kiểm tra xong nội dung. Tôi sẽ sửa thêm một chút."
        },
        {
          "speaker": "A",
          "jp": "三時の会議に間に合いますか。",
          "kana": "さんじのかいぎにまにあいますか。",
          "vi": "Có kịp cuộc họp lúc ba giờ không?"
        },
        {
          "speaker": "B",
          "jp": "はい、会議の前に提出できそうです。",
          "kana": "はい、かいぎのまえにていしゅつできそうです。",
          "vi": "Vâng, có vẻ tôi sẽ nộp được trước cuộc họp."
        }
      ],
      "tip": "済む chỉ phần đã xong; 仕上がる chỉ báo cáo hoàn thiện; 間に合う đánh giá mốc thời gian."
    },
    "questions": [
      {
        "prompt": "Báo cáo đã hoàn thiện, chủ thể là báo cáo?",
        "choices": [
          "報告書が仕上がった",
          "報告書を仕上がった",
          "報告書が仕上げた"
        ],
        "answer": 0,
        "why": "仕上がる là tự động từ."
      },
      {
        "prompt": "Chỉ cần gọi điện là được?",
        "choices": [
          "電話が終わらない",
          "電話で済む",
          "電話を仕上げる"
        ],
        "answer": 1,
        "why": "～で済む chỉ mức đủ."
      },
      {
        "prompt": "Không kịp hạn chót?",
        "choices": [
          "締め切りを受け取った",
          "締め切りを覚えた",
          "締め切りに間に合わなかった"
        ],
        "answer": 2,
        "why": "間に合う là kịp mốc."
      },
      {
        "prompt": "Thủ tục đã xong, không cần làm nữa?",
        "choices": [
          "手続きは済んだ",
          "手続きは始まった",
          "手続きはまだだ"
        ],
        "answer": 0,
        "why": "済む nhấn việc cần xử lý đã xong."
      }
    ],
    "refs": [
      {
        "label": "小学館 · デジタル大辞泉「済む」",
        "url": "https://kotobank.jp/word/%E6%B8%88%E3%82%80-543664"
      },
      {
        "label": "小学館 · デジタル大辞泉「仕上げる」",
        "url": "https://kotobank.jp/word/%E4%BB%95%E4%B8%8A%E3%81%92%E3%82%8B-515363"
      }
    ]
  },
  "mimetics-sound": {
    "intro": "擬音語・擬声語 mô phỏng tiếng động/tiếng kêu. Học theo nguồn âm và cụm động từ; cùng từ có thể biểu thị âm thanh hoặc trạng thái.",
    "groups": [
      {
        "title": "Mưa · tiếng động môi trường",
        "tip": "ザーザー nhấn mưa mạnh; しとしと gợi mưa nhẹ liên tục; ぽつぽつ gợi giọt rơi rải rác.",
        "existing": [
          0
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "雨がしとしと降っています。",
            "kana": "あめがしとしとふっています。",
            "vi": "Mưa đang rơi nhẹ đều đều.",
            "note": "Mưa nhỏ, liên tục."
          },
          {
            "jp": "雨がぽつぽつ降り始めました。",
            "kana": "あめがぽつぽつふりはじめました。",
            "vi": "Mưa bắt đầu rơi lác đác.",
            "note": "Giọt rơi rải rác."
          }
        ]
      },
      {
        "title": "Tiếng gõ · tiếng động vật",
        "tip": "と thường nối từ tượng thanh với động từ; nhiều từ cũng dùng trực tiếp hoặc với する.",
        "existing": [
          1,
          2
        ],
        "rules": [
          1
        ],
        "extra": [
          {
            "jp": "猫がニャーニャー鳴いています。",
            "kana": "ねこがニャーニャーないています。",
            "vi": "Mèo đang kêu meo meo.",
            "note": "Tiếng mèo."
          },
          {
            "jp": "ドアがバタンと閉まりました。",
            "kana": "ドアがバタンとしまりました。",
            "vi": "Cửa đóng sầm lại.",
            "note": "バタン mô phỏng tiếng đóng mạnh."
          }
        ]
      },
      {
        "title": "Âm báo · văn phong",
        "tip": "Có thể dùng hiragana hoặc katakana tùy từ; trong báo cáo nêu nguồn âm và hiện tượng cụ thể.",
        "existing": [
          3
        ],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "電子レンジがピッと鳴りました。",
            "kana": "でんしレンジがピッとなりました。",
            "vi": "Lò vi sóng kêu bíp.",
            "note": "Âm điện tử ngắn."
          },
          {
            "jp": "警報音が鳴りました。",
            "kana": "けいほうおんがなりました。",
            "vi": "Âm báo đã vang lên.",
            "note": "Mô tả trung tính hơn, không giả định nguyên nhân."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Nghe tiếng mưa trước khi ra ngoài",
      "context": "Hai người ở trong nhà, nghe mưa mạnh rồi yếu dần.",
      "turns": [
        {
          "speaker": "A",
          "jp": "外はザーザー降っていますね。",
          "kana": "そとはザーザーふっていますね。",
          "vi": "Bên ngoài mưa ào ào nhỉ."
        },
        {
          "speaker": "B",
          "jp": "そうですね。少し待ちましょう。",
          "kana": "そうですね。すこしまちましょう。",
          "vi": "Đúng vậy. Chờ một chút nhé."
        },
        {
          "speaker": "A",
          "jp": "今はしとしと降っています。",
          "kana": "いまはしとしとふっています。",
          "vi": "Giờ mưa rơi nhẹ đều đều rồi."
        },
        {
          "speaker": "B",
          "jp": "傘を持って出かけましょう。",
          "kana": "かさをもってでかけましょう。",
          "vi": "Mang ô rồi ra ngoài nhé."
        }
      ],
      "tip": "ザーザー và しとしと mô tả hai kiểu mưa khác nhau; không phải số đo lượng mưa."
    },
    "questions": [
      {
        "prompt": "Mưa nhẹ, rơi đều?",
        "choices": [
          "ぴかぴか降る",
          "しとしと降る",
          "ワンワン降る"
        ],
        "answer": 1,
        "why": "しとしと gợi mưa nhẹ liên tục."
      },
      {
        "prompt": "Cửa đóng sầm?",
        "choices": [
          "ニャーニャー閉まる",
          "ぐっすり閉まる",
          "バタンと閉まる"
        ],
        "answer": 2,
        "why": "バタン mô phỏng tiếng đóng mạnh."
      },
      {
        "prompt": "Tiếng mèo kêu?",
        "choices": [
          "ニャーニャー",
          "ザーザー",
          "トントン"
        ],
        "answer": 0,
        "why": "ニャーニャー là tiếng mèo."
      },
      {
        "prompt": "Báo cáo trung tính khi nghe âm báo?",
        "choices": [
          "警報の原因は絶対に分かりました",
          "警報音が鳴りました",
          "警報音はぐっすりです"
        ],
        "answer": 1,
        "why": "Chỉ mô tả hiện tượng đã quan sát."
      }
    ],
    "refs": [
      {
        "label": "国立国語研究所 · オノマトペ",
        "url": "https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-236/"
      },
      {
        "label": "国立国語研究所 · ざあざあ",
        "url": "https://www2.ninjal.ac.jp/Onomatope/50_on/zaazaa.html"
      }
    ]
  },
  "mimetics-state": {
    "intro": "擬態語 mô tả trạng thái, cách chuyển động hoặc cảm xúc mà không nhất thiết phát ra âm thanh. Học cách kết hợp に・と・する và động từ.",
    "groups": [
      {
        "title": "Trạng thái bề mặt · cách ngủ",
        "tip": "ぴかぴか là sáng bóng, ざらざら là thô ráp, ぐっすり là ngủ sâu.",
        "existing": [
          0,
          1
        ],
        "rules": [
          0
        ],
        "extra": [
          {
            "jp": "机の表面がざらざらしています。",
            "kana": "つくえのひょうめんがざらざらしています。",
            "vi": "Bề mặt bàn thô ráp.",
            "note": "ざらざら mô tả cảm giác khi chạm."
          },
          {
            "jp": "床をぴかぴかにしました。",
            "kana": "ゆかをぴかぴかにしました。",
            "vi": "Tôi lau/làm sàn sáng bóng.",
            "note": "ぴかぴかに chỉ trạng thái kết quả."
          }
        ]
      },
      {
        "title": "Cảm xúc · cách làm",
        "tip": "わくわく mong chờ, いらいら bực bội, どきどき hồi hộp; ゆっくり chỉ chậm/thảnh thơi.",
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
            "jp": "面接の前はどきどきしました。",
            "kana": "めんせつのまえはどきどきしました。",
            "vi": "Trước phỏng vấn tôi hồi hộp.",
            "note": "Có thể do lo hoặc háo hức."
          },
          {
            "jp": "休みの日はのんびり過ごします。",
            "kana": "やすみのひはのんびりすごします。",
            "vi": "Ngày nghỉ tôi thư thả nghỉ ngơi.",
            "note": "のんびり nhấn không vội vã."
          }
        ]
      },
      {
        "title": "Chuyển động · học cả cụm",
        "tip": "すいすい gợi chuyển động trôi chảy, ふらふら gợi không vững hoặc đi lang thang tùy câu.",
        "existing": [],
        "rules": [
          2
        ],
        "extra": [
          {
            "jp": "仕事がすいすい進みました。",
            "kana": "しごとがすいすいすすみました。",
            "vi": "Công việc tiến triển rất trôi chảy.",
            "note": "Cách tiến triển thuận lợi."
          },
          {
            "jp": "疲れてふらふら歩いていました。",
            "kana": "つかれてふらふらあるいていました。",
            "vi": "Vì mệt nên tôi đi loạng choạng.",
            "note": "Chuyển động không vững."
          }
        ]
      }
    ],
    "dialogue": {
      "title": "Trước chuyến đi ngày mai",
      "context": "Hai người bạn trò chuyện về chuyến đi, một người đang hồi hộp vì phải dậy sớm.",
      "turns": [
        {
          "speaker": "A",
          "jp": "明日の旅行、楽しみですね。",
          "kana": "あしたのりょこう、たのしみですね。",
          "vi": "Chuyến đi ngày mai đáng mong chờ nhỉ."
        },
        {
          "speaker": "B",
          "jp": "はい、わくわくしています。でも朝早いので、少しどきどきします。",
          "kana": "はい、わくわくしています。でもあさはやいので、すこしどきどきします。",
          "vi": "Vâng, tôi rất háo hức. Nhưng vì sáng phải dậy sớm nên hơi hồi hộp."
        },
        {
          "speaker": "A",
          "jp": "今日はゆっくり休んでください。",
          "kana": "きょうはゆっくりやすんでください。",
          "vi": "Hôm nay hãy nghỉ ngơi thư thả nhé."
        },
        {
          "speaker": "B",
          "jp": "そうします。ぐっすり眠れるといいですね。",
          "kana": "そうします。ぐっすりねむれるといいですね。",
          "vi": "Tôi sẽ làm vậy. Mong là ngủ thật ngon."
        }
      ],
      "tip": "わくわく là háo hức; どきどき có thể là lo lắng; ぐっすり mô tả ngủ sâu."
    },
    "questions": [
      {
        "prompt": "Bề mặt thô ráp?",
        "choices": [
          "ぐっすりしている",
          "わくわくしている",
          "ざらざらしている"
        ],
        "answer": 2,
        "why": "ざらざら mô tả cảm giác thô ráp."
      },
      {
        "prompt": "Hồi hộp trước phỏng vấn?",
        "choices": [
          "どきどきする",
          "ぴかぴかする",
          "しとしとする"
        ],
        "answer": 0,
        "why": "どきどき gợi tim đập nhanh/hồi hộp."
      },
      {
        "prompt": "Công việc tiến triển trôi chảy?",
        "choices": [
          "いらいら進む",
          "すいすい進む",
          "ふらふら進む"
        ],
        "answer": 1,
        "why": "すいすい gợi tiến triển trôi chảy."
      },
      {
        "prompt": "Ngày nghỉ thư thả?",
        "choices": [
          "バタンと過ごす",
          "ワンワン過ごす",
          "のんびり過ごす"
        ],
        "answer": 2,
        "why": "のんびり nhấn không vội."
      }
    ],
    "refs": [
      {
        "label": "国立国語研究所 · オノマトペ",
        "url": "https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-236/"
      }
    ]
  }
};
export const realVisualIds=Object.keys(details);
export function hasRealVisual(l:FoundationLesson){return l.group==="real"&&Object.hasOwn(details,l.id);}
export function expandRealLesson(l:FoundationLesson):FoundationLesson{if(!hasRealVisual(l))return l;const d=details[l.id];return {...l,examples:[...l.examples,...d.groups.flatMap(g=>g.extra)],questions:[...l.questions,...d.questions],references:[...new Map([...(l.references??[]),...d.refs].map(r=>[r.url,r])).values()]};}
export function realVisualLayout(l:FoundationLesson){if(!hasRealVisual(l))return null;const d=details[l.id];let next=d.groups.reduce((n,g)=>n+g.existing.length,0);return {intro:d.intro,dialogue:d.dialogue,groups:d.groups.map(g=>({...g,cards:[...g.existing.map(i=>({...l.examples[i],sourceIndex:i})),...g.extra.map(e=>({...e,sourceIndex:next++}))]}))};}
