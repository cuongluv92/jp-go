export interface N5TranslationLesson {
  id: string;
  number: number;
  pattern: string;
  meaning: string;
  title: string;
  titleJp: string;
  vocab: string[];
  pairs: { vi: string; jp: string }[];
}
export const n5TranslationLessons: N5TranslationLesson[] = [
  {
    "id": "4899cadb-d2c9-447b-968f-b4fa203475fc",
    "pattern": "A は B です",
    "title": "Người mới ở lớp",
    "titleJp": "新しいクラスメート",
    "vocab": [
      "留学生（りゅうがくせい）: du học sinh",
      "隣（となり）: bên cạnh",
      "先生（せんせい）: giáo viên",
      "学生（がくせい）: sinh viên"
    ],
    "pairs": [
      {
        "vi": "A: Xin chào, tôi là Minh, du học sinh người Việt Nam.",
        "jp": "A：こんにちは、私はベトナム人の留学生、ミンです。"
      },
      {
        "vi": "B: Chào anh Minh, anh Tanaka bên cạnh anh là giáo viên phải không?",
        "jp": "B：ミンさん、こんにちは。隣の田中さんは先生ですか。"
      },
      {
        "vi": "A: Không, anh ấy không phải giáo viên mà là sinh viên.",
        "jp": "A：いいえ、先生ではありません。学生です。"
      },
      {
        "vi": "B: Ra vậy. Tôi cũng là sinh viên. Rất vui được làm quen.",
        "jp": "B：そうですか。私も学生です。よろしくお願いします。"
      }
    ],
    "number": 1,
    "meaning": "Câu khẳng định/phủ định/nghi vấn: A là B"
  },
  {
    "id": "dfbf0679-9db0-4a0b-bade-632a8594c013",
    "pattern": "N も",
    "title": "Một người bạn cùng quê",
    "titleJp": "同じ国の友達",
    "vocab": [
      "出身（しゅっしん）: quê quán",
      "大学（だいがく）: đại học",
      "一年生（いちねんせい）: sinh viên năm nhất",
      "趣味（しゅみ）: sở thích"
    ],
    "pairs": [
      {
        "vi": "Tôi là sinh viên năm nhất của một trường đại học ở Tokyo.",
        "jp": "私は東京の大学の一年生です。"
      },
      {
        "vi": "Bạn cùng lớp của tôi, anh Nam, cũng là sinh viên năm nhất.",
        "jp": "クラスメートのナムさんも一年生です。"
      },
      {
        "vi": "Quê tôi ở Việt Nam và quê anh Nam cũng vậy.",
        "jp": "私の出身はベトナムです。ナムさんの出身もベトナムです。"
      },
      {
        "vi": "Sở thích của hai chúng tôi cũng giống nhau: bóng đá.",
        "jp": "趣味も同じです。サッカーです。"
      }
    ],
    "number": 2,
    "meaning": "Trợ từ も: Cũng..."
  },
  {
    "id": "98800b21-96eb-4682-828b-8db11d879000",
    "pattern": "これ／それ／あれ",
    "title": "Chiếc ô của ai?",
    "titleJp": "誰の傘？",
    "vocab": [
      "傘（かさ）: ô",
      "忘れ物（わすれもの）: đồ bỏ quên",
      "黒（くろ）: màu đen",
      "青（あお）: màu xanh"
    ],
    "pairs": [
      {
        "vi": "A: Cái này là ô của bạn phải không?",
        "jp": "A：これはあなたの傘ですか。"
      },
      {
        "vi": "B: Không, ô của tôi là cái kia.",
        "jp": "B：いいえ、私の傘はあれです。"
      },
      {
        "vi": "A: Vậy chiếc ô đó thì sao?",
        "jp": "A：じゃ、それは？"
      },
      {
        "vi": "B: Đó là đồ anh Tanaka để quên.",
        "jp": "B：それは田中さんの忘れ物です。"
      }
    ],
    "number": 3,
    "meaning": "Đây là／Đó là／Kia là (đại từ chỉ thị sự vật, đứng độc lập)"
  },
  {
    "id": "026071bb-2c28-435b-816f-746c37da691f",
    "pattern": "この／その／あの + N",
    "title": "Chọn chiếc ô",
    "titleJp": "傘を選ぶ",
    "vocab": [
      "傘（かさ）: ô",
      "小さい（ちいさい）: nhỏ",
      "丈夫（じょうぶ）: chắc chắn",
      "青（あお）: màu xanh"
    ],
    "pairs": [
      {
        "vi": "A: Chiếc ô này nhỏ nhỉ.",
        "jp": "A：この傘は小さいですね。"
      },
      {
        "vi": "B: Chiếc ô đó cũng nhỏ nhưng rất bền.",
        "jp": "B：その傘も小さいですが、丈夫です。"
      },
      {
        "vi": "A: Chiếc ô kia có màu xanh rất đẹp.",
        "jp": "A：あの傘はきれいな青ですね。"
      },
      {
        "vi": "B: Vậy anh chọn chiếc ô kia nhé.",
        "jp": "B：じゃ、あの傘ですね。"
      }
    ],
    "number": 4,
    "meaning": "Danh từ này/đó/kia; từ chỉ định đứng trước danh từ, không đứng độc lập."
  },
  {
    "id": "f5dcc24f-98aa-4fe4-9715-9a5340634c1d",
    "pattern": "N1 の N2",
    "title": "Cuốn sách trên bàn",
    "titleJp": "机の上の本",
    "vocab": [
      "机（つくえ）: bàn",
      "料理（りょうり）: nấu ăn",
      "写真（しゃしん）: ảnh",
      "母（はは）: mẹ tôi"
    ],
    "pairs": [
      {
        "vi": "Đây là bàn học của tôi.",
        "jp": "これは私の机です。"
      },
      {
        "vi": "Trên bàn có một quyển sách dạy nấu món Nhật.",
        "jp": "机の上に日本料理の本があります。"
      },
      {
        "vi": "Cuốn sách đó là của mẹ tôi.",
        "jp": "その本は母の本です。"
      },
      {
        "vi": "Những bức ảnh món ăn trong sách rất đẹp.",
        "jp": "本の中の料理の写真はとてもきれいです。"
      }
    ],
    "number": 5,
    "meaning": "Trợ từ の: ①Của (sở hữu), ②Chỉ nội dung/chủ đề của danh từ đứng sau の"
  },
  {
    "id": "7b0fb54a-a3e2-4f60-acc9-737f197ee64e",
    "pattern": "ここ／そこ／あそこ・こちら／そちら／あちら",
    "title": "Ngày đầu ở công ty",
    "titleJp": "会社の案内",
    "vocab": [
      "受付（うけつけ）: lễ tân",
      "会議室（かいぎしつ）: phòng họp",
      "休憩室（きゅうけいしつ）: phòng nghỉ",
      "案内（あんない）: hướng dẫn"
    ],
    "pairs": [
      {
        "vi": "A: Đây là quầy lễ tân của công ty.",
        "jp": "A：こちらは会社の受付です。"
      },
      {
        "vi": "B: Phòng kia là phòng họp phải không ạ?",
        "jp": "B：あそこは会議室ですか。"
      },
      {
        "jp": "A：はい、あちらは会議室です。こちらは休憩室です。",
        "vi": "A: Vâng, phía kia là phòng họp. Còn chỗ này là phòng nghỉ."
      },
      {
        "vi": "B: Cảm ơn anh đã hướng dẫn.",
        "jp": "B：案内、ありがとうございます。"
      }
    ],
    "number": 6,
    "meaning": "Giới thiệu về địa điểm: Ở đây／Ở đó／Ở kia"
  },
  {
    "id": "b01bb0c7-ca5b-4bd6-934a-7c59d9e3646b",
    "pattern": "N は どこ／どちらですか",
    "title": "Lạc trong ga",
    "titleJp": "駅で道を聞く",
    "vocab": [
      "駅（えき）: ga",
      "出口（でぐち）: lối ra",
      "東口（ひがしぐち）: cửa đông",
      "階段（かいだん）: cầu thang"
    ],
    "pairs": [
      {
        "vi": "A: Xin lỗi, cửa đông ở đâu ạ?",
        "jp": "A：すみません、東口はどちらですか。"
      },
      {
        "vi": "B: Ở phía kia ạ.",
        "jp": "B：あちらです。"
      },
      {
        "vi": "A: Vậy cầu thang ở đâu ạ?",
        "jp": "A：じゃ、階段はどこですか。"
      },
      {
        "vi": "B: Ngay bên cạnh cửa ra đấy.",
        "jp": "B：出口のすぐ横です。"
      }
    ],
    "number": 7,
    "meaning": "Hỏi vị trí của N; どちら lịch sự hơn hoặc hỏi phương hướng."
  },
  {
    "id": "629dfc1d-58a2-424d-be37-dfa8351e5508",
    "pattern": "学校／お国／会社 は どこ／どちらですか",
    "title": "Gặp nhau tại buổi giao lưu",
    "titleJp": "交流会で",
    "vocab": [
      "お国（おくに）: đất nước",
      "学生（がくせい）: sinh viên",
      "学校（がっこう）: trường",
      "新宿駅（しんじゅくえき）: ga Shinjuku"
    ],
    "pairs": [
      {
        "vi": "A: Chào anh, anh đến từ nước nào ạ?",
        "jp": "A：こんにちは、お国はどちらですか。"
      },
      {
        "vi": "B: Tôi đến từ Việt Nam, hiện là sinh viên.",
        "jp": "B：ベトナムです。今は学生です。"
      },
      {
        "vi": "A: Anh học ở trường nào ạ?",
        "jp": "A：学校はどちらですか。"
      },
      {
        "vi": "B: Một trường tiếng Nhật gần ga Shinjuku ạ.",
        "jp": "B：新宿駅の近くの日本語学校です。"
      }
    ],
    "number": 8,
    "meaning": "Hỏi trường, nước xuất thân hoặc công ty (tên hoặc địa điểm tùy ngữ cảnh)."
  },
  {
    "id": "cbc3d331-13ca-455d-848e-3aaf45632a6d",
    "pattern": "N は いくらですか",
    "title": "Mua quà cho em gái",
    "titleJp": "妹へのプレゼント",
    "vocab": [
      "誕生日（たんじょうび）: sinh nhật",
      "妹（いもうと）: em gái",
      "人形（にんぎょう）: búp bê",
      "円（えん）: yên"
    ],
    "pairs": [
      {
        "vi": "A: Ngày mai là sinh nhật em gái tôi. Con búp bê này giá bao nhiêu ạ?",
        "jp": "A：明日は妹の誕生日です。この人形はいくらですか。"
      },
      {
        "vi": "B: Con này giá 1.500 yên.",
        "jp": "B：こちらは千五百円です。"
      },
      {
        "vi": "A: Tôi có 1.000 yên, con kia giá bao nhiêu ạ?",
        "jp": "A：千円あります。あの人形はいくらですか。"
      },
      {
        "vi": "B: Con kia giá 800 yên ạ.",
        "jp": "B：あちらは八百円です。"
      }
    ],
    "number": 9,
    "meaning": "Hỏi giá: ~ bao nhiêu tiền"
  },
  {
    "id": "46b6594c-6fb4-43c6-8897-49ab5d703528",
    "pattern": "Tính từ đuôi い (Aい)",
    "title": "Quán ăn nhỏ ở gần ga",
    "titleJp": "駅の近くの小さな店",
    "vocab": [
      "店（みせ）: quán",
      "狭い（せまい）: chật",
      "辛い（からい）: cay",
      "値段（ねだん）: giá",
      "安い（やすい）: rẻ"
    ],
    "pairs": [
      {
        "vi": "Gần ga có một quán cà ri nhỏ.",
        "jp": "駅の近くに小さいカレーの店があります。"
      },
      {
        "vi": "Quán hơi chật nhưng món ăn rất ngon.",
        "jp": "店は少し狭いですが、料理はとてもおいしいです。"
      },
      {
        "vi": "Món cà ri ở đây không cay lắm và giá cũng rẻ.",
        "jp": "ここのカレーはあまり辛くないです。値段も安いです。"
      },
      {
        "vi": "Đây là quán yêu thích của tôi.",
        "jp": "私の好きな店です。"
      }
    ],
    "number": 10,
    "meaning": "Tính từ nhóm い; không phải mọi từ kết thúc bằng い đều thuộc nhóm này (ví dụ きれい thuộc nhóm な)."
  },
  {
    "id": "a7c45010-b0a8-4e13-9361-31768e4a7bd9",
    "pattern": "Tính từ đuôi な (Aな)",
    "title": "Nơi tôi muốn sống",
    "titleJp": "住みたい町",
    "vocab": [
      "静か（しずか）: yên tĩnh",
      "便利（べんり）: tiện",
      "にぎやか: náo nhiệt",
      "親切（しんせつ）: tốt bụng"
    ],
    "pairs": [
      {
        "vi": "Khu phố tôi đang sống không náo nhiệt lắm.",
        "jp": "私の町はあまりにぎやかではありません。"
      },
      {
        "vi": "Tuy nhiên, đó là một khu phố yên tĩnh và rất đẹp.",
        "jp": "でも、静かでとてもきれいな町です。"
      },
      {
        "vi": "Người dân ở đây tốt bụng, việc mua sắm cũng tiện lợi.",
        "jp": "町の人は親切です。買い物も便利です。"
      },
      {
        "vi": "Tôi rất thích khu phố này.",
        "jp": "私はこの町が大好きです。"
      }
    ],
    "number": 11,
    "meaning": "Tính từ nhóm な; thêm な trước danh từ, không thêm な trước です."
  },
  {
    "id": "3fe1c8c3-c46f-4a3b-a577-b8ff116c9617",
    "pattern": "今 ～時～分です",
    "title": "Suýt muộn chuyến tàu",
    "titleJp": "電車に遅れそう",
    "vocab": [
      "今（いま）: bây giờ",
      "半（はん）: rưỡi",
      "電車（でんしゃ）: tàu",
      "急ぐ（いそぐ）: vội"
    ],
    "pairs": [
      {
        "vi": "A: Bây giờ là mấy giờ rồi?",
        "jp": "A：今、何時ですか。"
      },
      {
        "vi": "B: Bây giờ là 8 giờ 20 phút.",
        "jp": "B：今、八時二十分です。"
      },
      {
        "vi": "A: Chuyến tàu của chúng ta lúc 8 giờ rưỡi đấy.",
        "jp": "A：私たちの電車は八時半です。"
      },
      {
        "vi": "B: Chỉ còn mười phút thôi, nhanh lên nào!",
        "jp": "B：あと十分です。急ぎましょう。"
      }
    ],
    "number": 12,
    "meaning": "Nói/hỏi giờ hiện tại: Bây giờ là ...giờ...phút"
  },
  {
    "id": "57dc0af9-fcde-430e-abe4-f3aef7bcce27",
    "pattern": "N (ngày) は ～曜日です",
    "title": "Hẹn gặp cuối tuần",
    "titleJp": "週末の約束",
    "vocab": [
      "今日（きょう）: hôm nay",
      "明日（あした）: ngày mai",
      "あさって: ngày kia",
      "休み（やすみ）: ngày nghỉ"
    ],
    "pairs": [
      {
        "vi": "Hôm nay là thứ Năm, tôi rất mong đến cuối tuần.",
        "jp": "今日は木曜日です。週末が楽しみです。"
      },
      {
        "vi": "Ngày mai là thứ Sáu, tôi vẫn phải đi làm.",
        "jp": "明日は金曜日です。仕事があります。"
      },
      {
        "vi": "Ngày kia là thứ Bảy. Hôm đó tôi được nghỉ làm.",
        "jp": "あさっては土曜日です。仕事は休みです。"
      },
      {
        "vi": "Hẹn gặp bạn vào Chủ nhật nhé.",
        "jp": "日曜日に会いましょう。"
      }
    ],
    "number": 13,
    "meaning": "Nói hoặc hỏi thứ trong tuần."
  },
  {
    "id": "1a9743c4-3fc3-4410-9acf-935b790ccd34",
    "pattern": "Vます／Vません／Vました／Vませんでした",
    "title": "Một ngày không như mọi khi",
    "titleJp": "いつもと違う一日",
    "vocab": [
      "いつも: thường",
      "寝坊する（ねぼうする）: ngủ quên",
      "朝ご飯（あさごはん）: bữa sáng",
      "出る（でる）: ra khỏi"
    ],
    "pairs": [
      {
        "vi": "Tôi thường thức dậy lúc sáu giờ.",
        "jp": "いつも六時に起きます。"
      },
      {
        "vi": "Nhưng hôm qua tôi ngủ quên và thức dậy lúc tám giờ.",
        "jp": "でも、昨日は寝坊しました。八時に起きました。"
      },
      {
        "vi": "Tôi không ăn sáng mà ra khỏi nhà ngay.",
        "jp": "朝ご飯は食べませんでした。すぐ家を出ました。"
      },
      {
        "vi": "Hôm nay tôi sẽ đi ngủ sớm.",
        "jp": "今日は早く寝ます。"
      }
    ],
    "number": 14,
    "meaning": "Dạng lịch sự: không quá khứ (hiện tại/tương lai) và quá khứ, khẳng định/phủ định."
  },
  {
    "id": "98416a06-995f-4ef8-b1fd-026aa40d6abd",
    "pattern": "何時に Vますか",
    "title": "Cuộc hẹn với bác sĩ",
    "titleJp": "病院の予約",
    "vocab": [
      "病院（びょういん）: bệnh viện",
      "予約（よやく）: lịch hẹn",
      "帰る（かえる）: về",
      "昼ご飯（ひるごはん）: bữa trưa"
    ],
    "pairs": [
      {
        "vi": "A: Ngày mai bạn đi bệnh viện lúc mấy giờ?",
        "jp": "A：明日、何時に病院へ行きますか。"
      },
      {
        "vi": "B: Tôi có lịch khám lúc 10 giờ nên sẽ đi lúc 9 giờ.",
        "jp": "B：予約は十時ですから、九時に行きます。"
      },
      {
        "vi": "A: Bạn về nhà lúc mấy giờ?",
        "jp": "A：何時に家に帰りますか。"
      },
      {
        "vi": "B: Khoảng 12 giờ, chúng ta ăn trưa cùng nhau nhé.",
        "jp": "B：十二時ごろです。一緒に昼ご飯を食べましょう。"
      }
    ],
    "number": 15,
    "meaning": "Làm gì vào lúc mấy giờ"
  },
  {
    "id": "c3ef7665-38bb-4b7c-83e5-a5c51cef1cd6",
    "pattern": "何時から何時まで／何曜日から何曜日まで",
    "title": "Việc làm thêm sau giờ học",
    "titleJp": "放課後のアルバイト",
    "vocab": [
      "授業（じゅぎょう）: tiết học",
      "アルバイト: việc làm thêm",
      "店（みせ）: cửa hàng",
      "休む（やすむ）: nghỉ"
    ],
    "pairs": [
      {
        "vi": "Từ thứ Hai đến thứ Sáu tôi học ở trường.",
        "jp": "月曜日から金曜日まで学校で勉強します。"
      },
      {
        "vi": "Buổi học kéo dài từ 9 giờ đến 3 giờ chiều.",
        "jp": "授業は九時から午後三時までです。"
      },
      {
        "vi": "Sau đó tôi làm thêm ở cửa hàng từ 5 giờ đến 8 giờ tối.",
        "jp": "そのあと、夕方五時から夜八時まで店でアルバイトをします。"
      },
      {
        "vi": "Cuối tuần tôi nghỉ và dành thời gian cho gia đình.",
        "jp": "週末は休みです。家族と過ごします。"
      }
    ],
    "number": 16,
    "meaning": "Từ mấy giờ đến mấy giờ／Từ thứ mấy đến thứ mấy"
  },
  {
    "id": "2b3c8291-13bd-434d-a92b-3dbfa33f4fa3",
    "pattern": "N は何年／何月／何日ですか",
    "title": "Tấm thiệp sinh nhật",
    "titleJp": "誕生日のカード",
    "vocab": [
      "誕生日（たんじょうび）: sinh nhật",
      "来週（らいしゅう）: tuần sau",
      "カード: thiệp",
      "送る（おくる）: gửi"
    ],
    "pairs": [
      {
        "vi": "A: Sinh nhật của Yuki là ngày mấy tháng mấy ạ?",
        "jp": "A：ゆきさんの誕生日は何月何日ですか。"
      },
      {
        "vi": "B: Ngày 12 tháng 6, tức thứ Sáu tuần sau.",
        "jp": "B：六月十二日です。来週の金曜日です。"
      },
      {
        "vi": "A: Hôm nay là ngày 5 tháng 6, vẫn còn một tuần.",
        "jp": "A：今日は六月五日です。まだ一週間あります。"
      },
      {
        "vi": "B: Vậy hôm nay chúng ta gửi thiệp cho chị ấy nhé.",
        "jp": "B：じゃ、今日カードを送りましょう。"
      }
    ],
    "number": 17,
    "meaning": "Hỏi năm, tháng hoặc ngày của N; 何日 đọc なんにち trong câu hỏi ngày."
  },
  {
    "id": "2c69e6c2-7c84-4530-9d68-3396cb7c6d5c",
    "pattern": "(Địa điểm) へ(に) + 行きます／来ます／帰ります",
    "title": "Đón mẹ ở Tokyo",
    "titleJp": "母が東京に来る",
    "vocab": [
      "母（はは）: mẹ tôi",
      "東京駅（とうきょうえき）: ga Tokyo",
      "迎え（むかえ）: đón",
      "家（いえ）: nhà"
    ],
    "pairs": [
      {
        "vi": "Thứ Bảy mẹ tôi đến Tokyo từ Osaka.",
        "jp": "土曜日に母が大阪から東京へ来ます。"
      },
      {
        "vi": "Buổi sáng tôi đi đến ga Tokyo để đón mẹ.",
        "jp": "朝、母を迎えに東京駅へ行きます。"
      },
      {
        "vi": "Sau đó hai mẹ con đi đến nhà hàng gần ga.",
        "jp": "そのあと、母と駅の近くのレストランへ行きます。"
      },
      {
        "vi": "Buổi chiều chúng tôi cùng về nhà.",
        "jp": "午後、一緒に家へ帰ります。"
      }
    ],
    "number": 18,
    "meaning": "Đi đâu／Đến đâu／Về đâu"
  },
  {
    "id": "001cd48a-2590-4a3c-9bf7-5b84ad1c356f",
    "pattern": "どこ(へ)もいきません",
    "title": "Một Chủ nhật ở nhà",
    "titleJp": "家で過ごす日曜日",
    "vocab": [
      "一日中（いちにちじゅう）: cả ngày",
      "ゆっくり: thong thả",
      "雨（あめ）: mưa",
      "休む（やすむ）: nghỉ"
    ],
    "pairs": [
      {
        "vi": "A: Hôm nay trời mưa suốt từ sáng nhỉ.",
        "jp": "A：今日は朝から雨ですね。"
      },
      {
        "vi": "B: Vâng, hôm qua tôi làm việc cả ngày.",
        "jp": "B：ええ、昨日は一日中働きました。"
      },
      {
        "vi": "A: Hôm nay bạn đi đâu không?",
        "jp": "A：今日はどこへ行きますか。"
      },
      {
        "vi": "B: Tôi không đi đâu cả, sẽ nghỉ ngơi ở nhà.",
        "jp": "B：どこへも行きません。家でゆっくり休みます。"
      }
    ],
    "number": 19,
    "meaning": "Không đi đâu cả"
  },
  {
    "id": "4f4df88e-135b-448b-bc56-9738de140aa7",
    "pattern": "なにで／どうやって [V di chuyển] か",
    "title": "Đi làm khi tàu không chạy",
    "titleJp": "電車が止まった朝",
    "vocab": [
      "電車（でんしゃ）: tàu điện",
      "動く（うごく）: chạy/chuyển động",
      "隣（となり）: bên cạnh",
      "自転車（じてんしゃ）: xe đạp",
      "バス: xe buýt"
    ],
    "pairs": [
      {
        "vi": "Tôi thường đi làm bằng tàu điện.",
        "jp": "いつも電車で会社へ行きます。"
      },
      {
        "vi": "Nhưng sáng nay tàu điện không chạy.",
        "jp": "でも、今朝は電車が動きません。"
      },
      {
        "vi": "Tôi sẽ đi đến ga bên cạnh bằng xe buýt.",
        "jp": "バスで隣の駅へ行きます。"
      },
      {
        "vi": "Ngày mai tôi đi làm bằng xe đạp.",
        "jp": "明日は自転車で会社へ行きます。"
      }
    ],
    "number": 20,
    "meaning": "Hỏi đi bằng phương tiện gì"
  },
  {
    "id": "91129479-6604-4375-83c5-3eae5e34ece4",
    "pattern": "N(chỉ người) と Vます",
    "title": "Nấu ăn cùng con",
    "titleJp": "子どもと料理",
    "vocab": [
      "娘（むすめ）: con gái",
      "買い物（かいもの）: mua sắm",
      "野菜（やさい）: rau",
      "肉（にく）: thịt",
      "カレー: cà ri"
    ],
    "pairs": [
      {
        "vi": "Chủ nhật tôi đi mua sắm cùng con gái.",
        "jp": "日曜日に娘と買い物に行きます。"
      },
      {
        "vi": "Tôi mua rau và thịt nấu cà ri cùng con gái.",
        "jp": "娘とカレーの野菜や肉を買います。"
      },
      {
        "vi": "Ở nhà, tôi nấu ăn cùng con.",
        "jp": "家で娘と料理をします。"
      },
      {
        "vi": "Buổi tối cả gia đình cùng ăn món cà ri ấy.",
        "jp": "夜は家族とそのカレーを食べます。"
      }
    ],
    "number": 21,
    "meaning": "Làm gì cùng ai"
  },
  {
    "id": "eda5d119-e29d-44da-bb6e-8740efa60164",
    "pattern": "N を Vます",
    "title": "Một lá thư từ quê",
    "titleJp": "ふるさとからの手紙",
    "vocab": [
      "手紙（てがみ）: thư",
      "開ける（あける）: mở",
      "読む（よむ）: đọc",
      "返事（へんじ）: hồi âm"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi nhận được một lá thư từ mẹ.",
        "jp": "昨日、母から手紙をもらいました。"
      },
      {
        "vi": "Tôi mở phong bì và đọc lá thư.",
        "jp": "封筒を開けました。それから手紙を読みました。"
      },
      {
        "vi": "Trong phong bì còn có một bức ảnh gia đình.",
        "jp": "封筒の中には家族の写真もありました。"
      },
      {
        "vi": "Tối nay tôi sẽ viết thư trả lời mẹ.",
        "jp": "今晩、母に返事を書きます。"
      }
    ],
    "number": 22,
    "meaning": "Làm việc gì (tân ngữ trực tiếp)"
  },
  {
    "id": "e23ab7b6-8f7f-4dea-b8f0-2c7768c3b0fe",
    "pattern": "なにも Vません",
    "title": "Bữa sáng bị bỏ lỡ",
    "titleJp": "朝ご飯を食べなかった日",
    "vocab": [
      "忙しい（いそがしい）: bận",
      "何も（なにも）: không gì",
      "昼休み（ひるやすみ）: nghỉ trưa",
      "お腹（おなか）: bụng"
    ],
    "pairs": [
      {
        "vi": "Sáng nay tôi rất bận nên không ăn gì cả.",
        "jp": "今朝はとても忙しかったですから、何も食べませんでした。"
      },
      {
        "vi": "Từ sáng đến trưa tôi cũng không uống gì.",
        "jp": "朝から昼まで何も飲みませんでした。"
      },
      {
        "vi": "Đến giờ nghỉ trưa, tôi rất đói bụng.",
        "jp": "昼休みにとてもお腹がすきました。"
      },
      {
        "jp": "食堂でたくさんご飯を食べました。",
        "vi": "Tôi đã ăn rất nhiều cơm ở nhà ăn."
      }
    ],
    "number": 23,
    "meaning": "Không làm gì cả"
  },
  {
    "id": "cab5f045-b9c2-4682-8284-87e794e23f2b",
    "pattern": "どこで N を Vます",
    "title": "Một chỗ học mới",
    "titleJp": "新しい勉強の場所",
    "vocab": [
      "図書館（としょかん）: thư viện",
      "うるさい: ồn",
      "静か（しずか）: yên tĩnh",
      "近く（ちかく）: gần"
    ],
    "pairs": [
      {
        "vi": "Tôi thường học tiếng Nhật ở nhà.",
        "jp": "いつも家で日本語を勉強します。"
      },
      {
        "vi": "Nhưng hôm nay nhà tôi rất ồn.",
        "jp": "でも、今日は家がうるさいです。"
      },
      {
        "vi": "Gần ga có một thư viện yên tĩnh.",
        "jp": "駅の近くに静かな図書館があります。"
      },
      {
        "vi": "Chiều nay tôi sẽ đọc sách và học ở đó.",
        "jp": "今日の午後はそこで本を読みます。勉強もします。"
      }
    ],
    "number": 24,
    "meaning": "Làm gì ở đâu"
  },
  {
    "id": "cce07fee-8266-4245-a1e6-e7d06243dce7",
    "pattern": "いっしょに Vませんか",
    "title": "Rủ bạn đi ngắm hoa",
    "titleJp": "花見への誘い",
    "vocab": [
      "桜（さくら）: hoa anh đào",
      "花見（はなみ）: ngắm hoa",
      "弁当（べんとう）: cơm hộp",
      "飲み物（のみもの）: đồ uống"
    ],
    "pairs": [
      {
        "vi": "A: Hoa anh đào trong công viên rất đẹp đấy.",
        "jp": "A：公園の桜がとてもきれいですよ。"
      },
      {
        "vi": "B: Vậy Chủ nhật đi ngắm hoa cùng nhau nhé?",
        "jp": "B：じゃ、日曜日に一緒に花見に行きませんか。"
      },
      {
        "vi": "A: Hay đấy, chúng ta ăn cơm hộp ở công viên nhé?",
        "jp": "A：いいですね。公園でお弁当を食べませんか。"
      },
      {
        "vi": "B: Vâng, tôi sẽ mang đồ uống.",
        "jp": "B：ええ、私は飲み物を持って行きます。"
      }
    ],
    "number": 25,
    "meaning": "Cùng làm gì với mình chứ? (lời mời/rủ rê)"
  },
  {
    "id": "3ae34551-3ee1-4435-8125-5d4ba7f43638",
    "pattern": "V ましょう",
    "title": "Một buổi chiều ở công viên",
    "titleJp": "公園で過ごす午後",
    "vocab": [
      "天気（てんき）: thời tiết",
      "散歩（さんぽ）: đi dạo",
      "池（いけ）: ao",
      "ベンチ: ghế dài"
    ],
    "pairs": [
      {
        "vi": "A: Hôm nay thời tiết đẹp, đi dạo ở công viên nhé.",
        "jp": "A：今日は天気がいいですね。公園を散歩しましょう。"
      },
      {
        "vi": "B: Hay đấy, chúng ta đi đến chỗ cái ao nhé.",
        "jp": "B：いいですね。池のところまで行きましょう。"
      },
      {
        "vi": "A: Tôi mang cơm hộp đấy, ăn ở ghế dài kia nhé.",
        "jp": "A：お弁当があります。あのベンチで食べましょう。"
      },
      {
        "vi": "B: Vâng, sau đó cùng chụp một bức ảnh nhé.",
        "jp": "B：ええ、そのあと、一緒に写真を撮りましょう。"
      }
    ],
    "number": 26,
    "meaning": "Làm ... thôi! (đề nghị/rủ rê hành động chung)"
  },
  {
    "id": "81376f13-09a6-4639-a56e-f2e6308ce094",
    "pattern": "なにで Vますか（N で + V ます）",
    "title": "Bữa cơm đầu tiên ở Nhật",
    "titleJp": "日本で初めての食事",
    "vocab": [
      "箸（はし）: đũa",
      "スプーン: thìa",
      "使い方（つかいかた）: cách dùng",
      "上手（じょうず）: giỏi"
    ],
    "pairs": [
      {
        "vi": "A: Ở Nhật mọi người ăn cơm bằng đũa phải không?",
        "jp": "A：日本では箸でご飯を食べますか。"
      },
      {
        "vi": "B: Vâng, nhưng ăn cà ri bằng thìa.",
        "jp": "B：はい。でも、カレーはスプーンで食べます。"
      },
      {
        "vi": "A: Tôi chưa giỏi dùng đũa lắm.",
        "jp": "A：私はまだ箸の使い方があまり上手ではありません。"
      },
      {
        "vi": "B: Không sao đâu. Mỗi ngày chúng ta hãy tập ăn bằng đũa nhé.",
        "jp": "B：大丈夫です。毎日箸で食べましょう。"
      }
    ],
    "number": 27,
    "meaning": "Làm việc gì bằng phương tiện/công cụ gì"
  },
  {
    "id": "8d93317a-9bd3-4b30-b3c6-3f4e9c002338",
    "pattern": "（Từ/Câu）は～語で何ですか",
    "title": "Tấm biển ở nhà ga",
    "titleJp": "駅の表示",
    "vocab": [
      "表示（ひょうじ）: biển chỉ dẫn",
      "出口（でぐち）: lối ra",
      "入口（いりぐち）: lối vào",
      "英語（えいご）: tiếng Anh"
    ],
    "pairs": [
      {
        "vi": "A: Chữ “exit” trong tiếng Nhật là gì ạ?",
        "jp": "A：「exit」は日本語で何ですか。"
      },
      {
        "vi": "B: Là chữ 出口 (deguchi).",
        "jp": "B：「出口」です。"
      },
      {
        "vi": "A: Vậy 入口 (いりぐち) trong tiếng Anh là gì?",
        "jp": "A：じゃ、「入口」は英語で何ですか。"
      },
      {
        "vi": "B: Là “entrance”, biển đó ở phía bên kia đấy.",
        "jp": "B：「entrance」です。表示はあちらですよ。"
      }
    ],
    "number": 28,
    "meaning": "\"Từ/câu\" trong tiếng ~ là gì?"
  },
  {
    "id": "16c1bb6a-98b1-43e7-a0b3-807a149a29cb",
    "pattern": "だれに 何を Vますか（N1 に N2 を Vます）",
    "title": "Chuẩn bị sinh nhật mẹ",
    "titleJp": "母の誕生日の準備",
    "vocab": [
      "花（はな）: hoa",
      "プレゼント: quà",
      "送る（おくる）: gửi",
      "見せる（みせる）: cho xem"
    ],
    "pairs": [
      {
        "vi": "Chủ nhật là sinh nhật mẹ tôi.",
        "jp": "日曜日は母の誕生日です。"
      },
      {
        "vi": "Tôi sẽ tặng mẹ hoa.",
        "jp": "母に花をあげます。"
      },
      {
        "vi": "Anh trai tôi ở Việt Nam sẽ gửi quà cho mẹ.",
        "jp": "ベトナムにいる兄は母にプレゼントを送ります。"
      },
      {
        "vi": "Tôi sẽ cho mẹ xem ảnh của anh trai nữa.",
        "jp": "母に兄の写真も見せます。"
      }
    ],
    "number": 29,
    "meaning": "Làm gì cho ai (trao/gửi/dạy cho ai cái gì)"
  },
  {
    "id": "858e0712-db92-42be-88c9-9fa28bd4d541",
    "pattern": "だれに／から 何を Vますか (nhận)",
    "title": "Bức ảnh cũ",
    "titleJp": "古い写真",
    "vocab": [
      "ふるさと: quê",
      "祖母（そぼ）: bà tôi",
      "昔（むかし）: ngày xưa",
      "話（はなし）: câu chuyện"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi về quê thăm bà.",
        "jp": "昨日、ふるさとへ祖母に会いに行きました。"
      },
      {
        "vi": "Tôi nhận được một bức ảnh cũ từ bà.",
        "jp": "祖母から古い写真をもらいました。"
      },
      {
        "vi": "Tôi còn nghe bà kể về gia đình ngày xưa.",
        "jp": "祖母に昔の家族の話も聞きました。"
      },
      {
        "vi": "Đó là một ngày rất vui đối với tôi.",
        "jp": "私にはとても楽しい一日でした。"
      }
    ],
    "number": 30,
    "meaning": "Nhận hoặc học/nghe điều gì từ ai (もらう、聞く…); に hoặc から tùy động từ."
  },
  {
    "id": "d872d7b8-f56c-4a25-9fa5-9702e020e8cf",
    "pattern": "だれが くれましたか",
    "title": "Chiếc khăn mùa đông",
    "titleJp": "冬のマフラー",
    "vocab": [
      "マフラー: khăn quàng",
      "暖かい（あたたかい）: ấm",
      "姉（あね）: chị tôi",
      "苦手（にがて）: không giỏi/không thích"
    ],
    "pairs": [
      {
        "vi": "A: Chiếc khăn của bạn đẹp quá, ai tặng bạn vậy?",
        "jp": "A：きれいなマフラーですね。誰がくれましたか。"
      },
      {
        "vi": "B: Chị tôi tặng tôi vào sinh nhật năm nay.",
        "jp": "B：今年の誕生日に姉がくれました。"
      },
      {
        "vi": "A: Chiếc khăn rất ấm nhỉ.",
        "jp": "A：とても暖かいですね。"
      },
      {
        "jp": "B：はい、私は寒いのが苦手ですから、姉がこれをくれました。",
        "vi": "B: Vâng, vì tôi chịu lạnh kém nên chị tặng tôi chiếc khăn này."
      }
    ],
    "number": 31,
    "meaning": "Ai đã tặng/cho cái gì (cho chính mình)"
  },
  {
    "id": "5ed97dfd-145f-4652-864d-a3a92a41866f",
    "pattern": "もう + Vましたか",
    "title": "Trước khi đi du lịch",
    "titleJp": "旅行の前の確認",
    "vocab": [
      "荷物（にもつ）: hành lý",
      "切符（きっぷ）: vé",
      "準備（じゅんび）: chuẩn bị",
      "服（ふく）: quần áo"
    ],
    "pairs": [
      {
        "vi": "A: Bạn chuẩn bị hành lý xong chưa?",
        "jp": "A：もう荷物の準備をしましたか。"
      },
      {
        "vi": "B: Rồi, quần áo và máy ảnh đều ở trong túi.",
        "jp": "B：はい、もうしました。服もカメラもかばんの中です。"
      },
      {
        "vi": "A: Bạn mua vé tàu rồi chứ?",
        "jp": "A：電車の切符はもう買いましたか。"
      },
      {
        "vi": "B: Chưa, chúng ta đến ga sớm một chút nhé.",
        "jp": "B：いいえ、まだです。少し早く駅へ行きましょう。"
      }
    ],
    "number": 32,
    "meaning": "Đã làm V chưa? Trả lời はい、もう～ました hoặc いいえ、まだです."
  },
  {
    "id": "41c8e6c8-bd80-4942-a5e3-ab8052b147f4",
    "pattern": "そして；が",
    "title": "Tìm được căn hộ",
    "titleJp": "部屋が見つかった",
    "vocab": [
      "家賃（やちん）: tiền thuê",
      "明るい（あかるい）: sáng",
      "駅（えき）: ga",
      "不便（ふべん）: bất tiện"
    ],
    "pairs": [
      {
        "vi": "Tôi đã xem một căn hộ vào hôm qua.",
        "jp": "昨日、部屋を見に行きました。"
      },
      {
        "vi": "Căn hộ rộng và sáng, hơn nữa tiền thuê cũng rẻ.",
        "jp": "部屋は広くて明るいです。そして、家賃も安いです。"
      },
      {
        "jp": "でも、駅からかなり遠いですから、少し不便です。",
        "vi": "Tuy nhiên, vì khá xa ga nên hơi bất tiện."
      },
      {
        "vi": "Căn hộ đẹp, nhưng ngày mai tôi sẽ đi xem một căn khác.",
        "jp": "いい部屋ですが、明日、別の部屋も見に行きます。"
      }
    ],
    "number": 33,
    "meaning": "Và, hơn nữa (そして) ； Nhưng, tuy nhiên (が)"
  },
  {
    "id": "b946ec25-e6fb-434c-a36d-ff3d5c663d67",
    "pattern": "どう、どんな、どれ",
    "title": "Mua quà cho đồng nghiệp",
    "titleJp": "同僚へのプレゼント",
    "vocab": [
      "同僚（どうりょう）: đồng nghiệp",
      "お菓子（おかし）: bánh kẹo",
      "甘い（あまい）: ngọt",
      "箱（はこ）: hộp"
    ],
    "pairs": [
      {
        "vi": "A: Đồng nghiệp của anh thích loại bánh kẹo nào?",
        "jp": "A：同僚はどんなお菓子が好きですか。"
      },
      {
        "vi": "B: Tôi thích đồ ngọt, nhưng đồng nghiệp tôi không thích lắm.",
        "jp": "B：私は甘いものが好きですが、同僚はあまり好きではありません。"
      },
      {
        "vi": "A: Vậy bánh quy này thì sao?",
        "jp": "A：じゃ、このクッキーはどうですか。"
      },
      {
        "vi": "B: Hay đấy. Trong số này, loại nào rẻ nhất?",
        "jp": "B：いいですね。この中でどれが一番安いですか。"
      }
    ],
    "number": 34,
    "meaning": "Thế nào? (どう) ／ Như thế nào? (どんな+N) ／ Cái nào? (どれ)"
  },
  {
    "id": "606dacc4-e1ff-4c1a-a5ac-1ee01f657e01",
    "pattern": "Vる（Thể từ điển）",
    "title": "Một ngày chủ nhật trong sổ tay",
    "titleJp": "日曜日のメモ",
    "vocab": [
      "洗濯（せんたく）: giặt đồ",
      "一週間分（いっしゅうかんぶん）: phần đủ một tuần",
      "迎え（むかえ）: đón",
      "祖父母（そふぼ）: ông bà"
    ],
    "pairs": [
      {
        "jp": "明日の朝は早く起きて、洗濯する。",
        "vi": "Sáng mai tôi sẽ dậy sớm và giặt quần áo."
      },
      {
        "vi": "Sau đó đến siêu thị mua đồ ăn cho cả tuần.",
        "jp": "そのあと、スーパーで一週間分の食べ物を買う。"
      },
      {
        "vi": "Ba giờ chiều đi đón con ở nhà ông bà.",
        "jp": "午後三時に祖父母の家へ子どもを迎えに行く。"
      },
      {
        "vi": "Buổi tối nấu cơm cùng gia đình.",
        "jp": "夜は家族とご飯を作る。"
      }
    ],
    "number": 35,
    "meaning": "Dạng từ điển của động từ, cũng là dạng khẳng định không quá khứ của thể thông thường."
  },
  {
    "id": "a07d0ca6-c835-4eec-b41d-4801dac499e0",
    "pattern": "N が＋分かります／あります／好きです／嫌いです／上手です／下手です",
    "title": "Hai anh em khác nhau",
    "titleJp": "兄弟の違い",
    "vocab": [
      "芸術（げいじゅつ）: nghệ thuật",
      "絵（え）: tranh",
      "上手（じょうず）: giỏi",
      "美術館（びじゅつかん）: bảo tàng mỹ thuật"
    ],
    "pairs": [
      {
        "vi": "Tôi và em trai đều thích nghệ thuật.",
        "jp": "私も弟も芸術が好きです。"
      },
      {
        "jp": "絵を描くのが好きですが、あまり上手ではありません。",
        "vi": "Tôi thích vẽ tranh nhưng không giỏi lắm."
      },
      {
        "vi": "Còn em trai tôi thích âm nhạc và chơi guitar rất giỏi.",
        "jp": "弟は音楽が好きで、ギターがとても上手です。"
      },
      {
        "vi": "Cuối tuần chúng tôi thường cùng nhau đến bảo tàng mỹ thuật.",
        "jp": "週末はよく一緒に美術館へ行きます。"
      }
    ],
    "number": 36,
    "meaning": "Hiểu, có, thích/ghét, giỏi/kém N; が đánh dấu đối tượng trong các mẫu này."
  },
  {
    "id": "f1e41b32-3133-4eaa-8be7-9e83aa176d1e",
    "pattern": "どんな N が ...か",
    "title": "Chọn phim cho tối nay",
    "titleJp": "今夜の映画",
    "vocab": [
      "映画（えいが）: phim",
      "怖い（こわい）: đáng sợ",
      "外国（がいこく）: nước ngoài",
      "アニメ: hoạt hình"
    ],
    "pairs": [
      {
        "vi": "A: Tối nay xem phim nhé, cậu thích loại phim nào?",
        "jp": "A：今晩、映画を見ませんか。どんな映画が好きですか。"
      },
      {
        "vi": "B: Tớ thích phim hoạt hình Nhật nhưng không thích phim kinh dị.",
        "jp": "B：日本のアニメが好きですが、怖い映画は好きではありません。"
      },
      {
        "vi": "A: Thế cậu thích loại phim nước ngoài nào?",
        "jp": "A：どんな外国の映画が好きですか。"
      },
      {
        "vi": "B: Tớ thích phim về gia đình. Mình xem một bộ như thế nhé.",
        "jp": "B：家族についての映画が好きです。そんな映画を見ましょう。"
      }
    ],
    "number": 37,
    "meaning": "Bạn thích N như thế nào?"
  },
  {
    "id": "5d61ee1a-401e-4e52-9f62-baa5b0ec5346",
    "pattern": "よく・だいたい・たくさん・少し・あまり・全然",
    "title": "Tiến bộ từng ngày",
    "titleJp": "少しずつ上達する",
    "vocab": [
      "毎朝（まいあさ）: mỗi sáng",
      "ニュース: tin tức",
      "聞く（きく）: nghe",
      "全然（ぜんぜん）: hoàn toàn không"
    ],
    "pairs": [
      {
        "vi": "Trong năm đầu tiên sống ở Nhật, tôi hoàn toàn không hiểu tiếng Nhật.",
        "jp": "日本での一年目は、日本語が全然分かりませんでした。"
      },
      {
        "vi": "Bây giờ tôi thường nghe tin tức trên tàu điện.",
        "jp": "今は電車でよくニュースを聞きます。"
      },
      {
        "vi": "Tôi hiểu được một chút, nhưng tin khó thì vẫn chưa hiểu lắm.",
        "jp": "少し分かりますが、難しいニュースはまだあまり分かりません。"
      },
      {
        "vi": "Mỗi ngày tôi học thêm nhiều từ mới.",
        "jp": "毎日新しい言葉をたくさん勉強します。"
      }
    ],
    "number": 38,
    "meaning": "Trạng từ chỉ tần suất, mức độ hoặc số lượng; ở N5, あまり và 全然 thường đi với phủ định."
  },
  {
    "id": "8956534e-1627-4178-ad63-c7f13c6efc00",
    "pattern": "S1 から、S2",
    "title": "Hủy chuyến đi biển",
    "titleJp": "海へ行かなかった日",
    "vocab": [
      "海（うみ）: biển",
      "風（かぜ）: gió",
      "強い（つよい）: mạnh",
      "水族館（すいぞくかん）: thủy cung"
    ],
    "pairs": [
      {
        "vi": "Hôm nay là ngày nghỉ nên chúng tôi muốn đi biển.",
        "jp": "今日は休みですから、海へ行きたいです。"
      },
      {
        "vi": "Nhưng vì gió rất mạnh nên chúng tôi không đi biển nữa.",
        "jp": "でも、風がとても強いですから、海へ行きません。"
      },
      {
        "vi": "Con tôi thích cá nên chúng tôi đi thủy cung thay vào đó.",
        "jp": "子どもは魚が好きですから、代わりに水族館へ行きます。"
      },
      {
        "jp": "そこには魚がたくさんいますから、子どもはきっと喜びます。",
        "vi": "Ở đó có rất nhiều cá nên chắc chắn con tôi sẽ rất vui."
      }
    ],
    "number": 39,
    "meaning": "Vì S1, nên S2"
  },
  {
    "id": "7a077168-e367-4612-95e9-502ab3022ace",
    "pattern": "どうして + ～か。→ ～から",
    "title": "Lý do chọn xe đạp",
    "titleJp": "自転車で通う理由",
    "vocab": [
      "自転車（じてんしゃ）: xe đạp",
      "運動（うんどう）: vận động",
      "電車代（でんしゃだい）: tiền tàu",
      "近い（ちかい）: gần"
    ],
    "pairs": [
      {
        "vi": "A: Tại sao bạn không đi tàu đến công ty?",
        "jp": "A：どうして電車で会社へ行きませんか。"
      },
      {
        "vi": "B: Vì công ty ở gần nhà tôi.",
        "jp": "B：家から会社まで近いですから。"
      },
      {
        "vi": "A: Vậy tại sao bạn đi xe đạp mỗi ngày?",
        "jp": "A：じゃ、どうして毎日自転車で行きますか。"
      },
      {
        "vi": "B: Vì tôi thích vận động. Đi xe đạp cũng không tốn tiền tàu.",
        "jp": "B：運動が好きですから。電車代もかかりません。"
      }
    ],
    "number": 40,
    "meaning": "Tại sao ...? → Vì ..."
  },
  {
    "id": "7a3f745a-6c13-48e7-be82-d24ff6b228e0",
    "pattern": "N1 の N2（vị trí）",
    "title": "Tìm chiếc chìa khóa",
    "titleJp": "鍵を探す",
    "vocab": [
      "鍵（かぎ）: chìa khóa",
      "玄関（げんかん）: lối vào nhà",
      "棚（たな）: kệ",
      "引き出し（ひきだし）: ngăn kéo"
    ],
    "pairs": [
      {
        "vi": "Tôi định ra ngoài nhưng không thấy chìa khóa.",
        "jp": "出かけたいですが、鍵がありません。"
      },
      {
        "vi": "Trên kệ ở cửa ra vào có ví, nhưng không có chìa khóa.",
        "jp": "玄関の棚の上には財布がありますが、鍵はありません。"
      },
      {
        "vi": "Tôi nhìn vào trong ngăn kéo của bàn.",
        "jp": "机の引き出しの中を見ました。"
      },
      {
        "vi": "Chìa khóa ở trong ngăn kéo đó, cạnh chiếc đồng hồ.",
        "jp": "鍵はその中の時計の横にありました。"
      }
    ],
    "number": 41,
    "meaning": "Vị trí: trên/dưới/trong/bên cạnh N; N1 の N2 + に + あります／います"
  },
  {
    "id": "dc8c107a-bfb5-471a-b0cb-f1c5d3e9c1bb",
    "pattern": "（Người／con vật／đồ vật）は どこに + います／あります",
    "title": "Con mèo biến mất",
    "titleJp": "猫はどこ？",
    "vocab": [
      "猫（ねこ）: mèo",
      "庭（にわ）: vườn",
      "台所（だいどころ）: bếp",
      "ソファ: sofa"
    ],
    "pairs": [
      {
        "vi": "A: Con mèo ở đâu vậy?",
        "jp": "A：猫はどこにいますか。"
      },
      {
        "vi": "B: Nó không ở ngoài vườn cũng không ở trong bếp.",
        "jp": "B：庭にも台所にもいません。"
      },
      {
        "vi": "A: Dưới ghế sofa thì sao?",
        "jp": "A：ソファの下はどうですか。"
      },
      {
        "vi": "B: À, nó ở đây rồi, dưới ghế sofa này.",
        "jp": "B：あ、ここにいます。ソファの下です。"
      }
    ],
    "number": 42,
    "meaning": "Ai／cái gì／con gì ở đâu"
  },
  {
    "id": "7a875aa9-5e3c-457c-b45f-25469247b6fb",
    "pattern": "～や～など",
    "title": "Bữa tiệc nhỏ ở nhà",
    "titleJp": "家で小さなパーティー",
    "vocab": [
      "誕生日会（たんじょうびかい）: tiệc sinh nhật",
      "飾る（かざる）: trang trí",
      "風船（ふうせん）: bóng bay",
      "用意（ようい）: chuẩn bị"
    ],
    "pairs": [
      {
        "vi": "Ngày mai chúng tôi tổ chức sinh nhật cho con ở nhà.",
        "jp": "明日、家で子どもの誕生日会をします。"
      },
      {
        "vi": "Tôi sẽ mua bánh kem, trái cây và những thứ khác.",
        "jp": "ケーキや果物などを買います。"
      },
      {
        "vi": "Vợ tôi chuẩn bị nước trái cây, trà và các đồ uống khác.",
        "jp": "妻はジュースやお茶などを用意します。"
      },
      {
        "vi": "Chúng tôi sẽ trang trí phòng bằng bóng bay, hoa và những thứ tương tự.",
        "jp": "風船や花などで部屋を飾ります。"
      }
    ],
    "number": 43,
    "meaning": "Mẫu câu liệt kê: nào là ~ nào là ~ (liệt kê không đầy đủ)"
  },
  {
    "id": "ac7ee7d3-375d-415e-a3be-94ee361382d5",
    "pattern": "N + Trợ từ + Số đếm + Động từ",
    "title": "Chuẩn bị cơm hộp cho chuyến đi",
    "titleJp": "遠足のお弁当",
    "vocab": [
      "遠足（えんそく）: dã ngoại",
      "おにぎり: cơm nắm",
      "本（ほん）: đếm vật dài",
      "個（こ）: đếm vật nhỏ"
    ],
    "pairs": [
      {
        "vi": "Ngày mai ba người chúng tôi đi dã ngoại.",
        "jp": "明日、三人で遠足に行きます。"
      },
      {
        "vi": "Tôi làm sáu nắm cơm để mỗi người có hai cái.",
        "jp": "一人二個ですから、おにぎりを六個作ります。"
      },
      {
        "vi": "Tôi mua ba chai nước và ba quả táo.",
        "jp": "水を三本とりんごを三つ買います。"
      },
      {
        "vi": "Như vậy là đủ phần cho ba người.",
        "jp": "これで三人分です。"
      }
    ],
    "number": 44,
    "meaning": "Hỏi/nói số lượng đồ vật trong 1 câu (số đếm chen giữa trợ từ và động từ)"
  },
  {
    "id": "e4602c21-be56-41f3-964f-9129534f75c9",
    "pattern": "どのぐらい／どのくらい Vますか",
    "title": "Tính giờ đi học",
    "titleJp": "学校までの時間",
    "vocab": [
      "かかる: mất thời gian",
      "乗る（のる）: lên xe",
      "歩く（あるく）: đi bộ",
      "全部で（ぜんぶで）: tổng cộng"
    ],
    "pairs": [
      {
        "vi": "A: Từ nhà đến trường bạn mất khoảng bao lâu?",
        "jp": "A：家から学校までどのくらいかかりますか。"
      },
      {
        "vi": "B: Tôi đi tàu khoảng 20 phút.",
        "jp": "B：電車に二十分ぐらい乗ります。"
      },
      {
        "vi": "A: Từ ga đến trường đi bộ mất bao lâu?",
        "jp": "A：駅から学校まで歩いてどのくらいかかりますか。"
      },
      {
        "vi": "B: Khoảng mười phút, tổng cộng khoảng nửa giờ.",
        "jp": "B：十分ぐらいです。全部で三十分ぐらいです。"
      }
    ],
    "number": 45,
    "meaning": "Làm việc gì trong bao lâu／khoảng bao nhiêu"
  },
  {
    "id": "3503654e-1283-4554-b9a7-ce64c39a870c",
    "pattern": "Khoảng thời gian に＋số lần＋V",
    "title": "Giữ liên lạc với gia đình",
    "titleJp": "家族との連絡",
    "vocab": [
      "連絡（れんらく）: liên lạc",
      "電話（でんわ）: điện thoại",
      "一週間（いっしゅうかん）: một tuần",
      "帰る（かえる）: về"
    ],
    "pairs": [
      {
        "vi": "Gia đình tôi sống ở Việt Nam còn tôi ở Nhật.",
        "jp": "家族はベトナムに住んでいて、私は日本にいます。"
      },
      {
        "vi": "Tôi gọi điện về nhà ba lần mỗi tuần.",
        "jp": "一週間に三回、家族に電話します。"
      },
      {
        "vi": "Mỗi tháng một lần, chúng tôi gọi video và nói chuyện rất lâu.",
        "jp": "一か月に一回、ビデオ電話で長い時間話します。"
      },
      {
        "vi": "Tôi về Việt Nam thăm gia đình mỗi năm một lần.",
        "jp": "一年に一回、家族に会いにベトナムへ帰ります。"
      }
    ],
    "number": 46,
    "meaning": "Trong mỗi khoảng thời gian, làm V bao nhiêu lần (一週間に三回…)."
  },
  {
    "id": "c8275bcf-b739-440a-8253-335894d6cfc1",
    "pattern": "Số lượng＋だけ／N＋だけ",
    "title": "Bữa trưa trước giờ làm",
    "titleJp": "仕事前の昼ご飯",
    "vocab": [
      "時間（じかん）: thời gian",
      "おにぎり: cơm nắm",
      "一杯（いっぱい）: một cốc",
      "残す（のこす）: để lại"
    ],
    "pairs": [
      {
        "vi": "Hôm nay giờ nghỉ trưa của tôi chỉ có mười phút.",
        "jp": "今日は昼休みが十分だけです。"
      },
      {
        "vi": "Vì không có thời gian nên tôi chỉ ăn một nắm cơm.",
        "jp": "時間がありませんから、おにぎりを一つだけ食べます。"
      },
      {
        "jp": "お茶を一杯だけ飲んで、仕事に戻ります。",
        "vi": "Tôi chỉ uống một cốc trà rồi quay lại làm việc."
      },
      {
        "vi": "Buổi chiều tôi sẽ ăn nắm cơm còn lại.",
        "jp": "午後は残りのおにぎりを食べます。"
      }
    ],
    "number": 47,
    "meaning": "Chỉ một số lượng hoặc một đối tượng nhất định."
  },
  {
    "id": "0d8ab0e0-f906-48c0-9e86-af7c33639115",
    "pattern": "Dạng quá khứ của tính từ (A)",
    "title": "Khách sạn lần trước",
    "titleJp": "前の旅行のホテル",
    "vocab": [
      "景色（けしき）: phong cảnh",
      "建物（たてもの）: tòa nhà",
      "古い（ふるい）: cũ",
      "親切（しんせつ）: tốt bụng"
    ],
    "pairs": [
      {
        "vi": "Tuần trước chúng tôi đi du lịch và ở một khách sạn nhỏ.",
        "jp": "先週、旅行に行って、小さいホテルに泊まりました。"
      },
      {
        "vi": "Tòa nhà hơi cũ nhưng phòng rất sạch sẽ.",
        "jp": "建物は少し古かったですが、部屋はとてもきれいでした。"
      },
      {
        "vi": "Cảnh nhìn từ cửa sổ rất đẹp, nhưng buổi tối không yên tĩnh lắm.",
        "jp": "窓からの景色はきれいでしたが、夜はあまり静かではありませんでした。"
      },
      {
        "vi": "Dù vậy, nhân viên khách sạn rất tốt bụng nên chuyến đi rất vui.",
        "jp": "でも、ホテルの人はとても親切でしたから、楽しい旅行でした。"
      }
    ],
    "number": 48,
    "meaning": "Thể quá khứ (đã~/đã không~) của tính từ đuôi な và đuôi い"
  },
  {
    "id": "40276bdc-1505-4c00-80f7-e6c16e09b510",
    "pattern": "A は B より／よりずっと Adj です",
    "title": "Chọn nơi ở mới",
    "titleJp": "新しい住まいを選ぶ",
    "vocab": [
      "家賃（やちん）: tiền thuê",
      "探す（さがす）: tìm",
      "広い（ひろい）: rộng",
      "遠い（とおい）: xa"
    ],
    "pairs": [
      {
        "vi": "Tôi đang tìm căn hộ mới ở Tokyo.",
        "jp": "東京で新しい部屋を探しています。"
      },
      {
        "vi": "Căn hộ gần ga tiện lợi hơn căn hộ xa ga.",
        "jp": "駅に近い部屋は遠い部屋より便利です。"
      },
      {
        "vi": "Nhưng tiền thuê căn xa ga rẻ hơn hẳn tiền thuê căn gần ga.",
        "jp": "駅から遠い部屋の家賃は、近い部屋の家賃よりずっと安いです。"
      },
      {
        "jp": "駅から遠い部屋は今の部屋より広いですから、そこにします。",
        "vi": "Vì căn hộ xa ga rộng hơn căn hiện tại nên tôi sẽ chọn căn đó."
      }
    ],
    "number": 49,
    "meaning": "A thì Adj hơn B／A thì Adj hơn hẳn B"
  },
  {
    "id": "fa7782fd-b253-44e3-94a1-53922a824855",
    "pattern": "A と B とどちらが Adj ですか",
    "title": "Đi Kyoto bằng gì?",
    "titleJp": "京都への行き方",
    "vocab": [
      "新幹線（しんかんせん）: tàu cao tốc",
      "高速バス（こうそくバス）: xe buýt cao tốc",
      "安い（やすい）: rẻ",
      "速い（はやい）: nhanh"
    ],
    "pairs": [
      {
        "vi": "A: Đi Kyoto bằng Shinkansen hay xe buýt đường dài thì nhanh hơn?",
        "jp": "A：京都まで、新幹線と高速バスとどちらが速いですか。"
      },
      {
        "vi": "B: Tàu Shinkansen nhanh hơn.",
        "jp": "B：新幹線のほうが速いです。"
      },
      {
        "vi": "A: Nhưng phương tiện nào rẻ hơn?",
        "jp": "A：でも、どちらが安いですか。"
      },
      {
        "vi": "B: Xe buýt rẻ hơn, chúng ta có nhiều thời gian nên đi xe buýt nhé.",
        "jp": "B：バスのほうが安いです。時間がたくさんありますから、バスで行きましょう。"
      }
    ],
    "number": 50,
    "meaning": "A và B thì cái nào Adj hơn?"
  },
  {
    "id": "06c4b1ef-ce77-4546-859d-a36783f89501",
    "pattern": "N の中で A が一番 Adj です",
    "title": "Bữa tối gia đình",
    "titleJp": "家族の晩ご飯",
    "vocab": [
      "和食（わしょく）: món Nhật",
      "焼き魚（やきざかな）: cá nướng",
      "両方（りょうほう）: cả hai",
      "注文（ちゅうもん）: gọi món"
    ],
    "pairs": [
      {
        "vi": "Hôm nay cả nhà tôi đi ăn ở một nhà hàng Nhật.",
        "jp": "今日は家族で和食の店へ行きます。"
      },
      {
        "vi": "Trong các món Nhật, bố tôi thích cá nướng nhất.",
        "jp": "父は和食の中で焼き魚が一番好きです。"
      },
      {
        "vi": "Còn mẹ tôi thích sushi nhất.",
        "jp": "母はすしが一番好きです。"
      },
      {
        "jp": "私は両方食べたいですから、焼き魚もすしも注文します。",
        "vi": "Tôi muốn ăn cả hai nên sẽ gọi cả cá nướng và sushi."
      }
    ],
    "number": 51,
    "meaning": "Trong số N thì A là ~ nhất"
  },
  {
    "id": "c95c564c-1c6f-4900-868e-6ac1b5554a50",
    "pattern": "何が欲しいですか／Nが欲しいです",
    "title": "Món quà thật sự mong muốn",
    "titleJp": "本当に欲しいもの",
    "vocab": [
      "誕生日（たんじょうび）: sinh nhật",
      "おもちゃ: đồ chơi",
      "時間（じかん）: thời gian",
      "一緒に（いっしょに）: cùng nhau"
    ],
    "pairs": [
      {
        "vi": "A: Sắp đến sinh nhật con rồi, con muốn quà gì?",
        "jp": "A：もうすぐ誕生日だね。何が欲しい？"
      },
      {
        "vi": "B: Con không muốn đồ chơi mới đâu.",
        "jp": "B：新しいおもちゃは欲しくない。"
      },
      {
        "vi": "A: Vậy con muốn gì nào?",
        "jp": "A：じゃ、何が欲しい？"
      },
      {
        "vi": "B: Con muốn có thời gian đi chơi cùng bố mẹ.",
        "jp": "B：お父さんとお母さんと一緒に遊ぶ時間が欲しい。"
      }
    ],
    "number": 52,
    "meaning": "Muốn có N; 欲しい là tính từ い, phủ định 欲しくない."
  },
  {
    "id": "4f32f44d-f84a-4231-b479-7d0162632af7",
    "pattern": "Vます (bỏ ます)＋たいです",
    "title": "Chuyến du lịch đầu tiên của con",
    "titleJp": "子どもの初めての旅行",
    "vocab": [
      "夏休み（なつやすみ）: nghỉ hè",
      "海（うみ）: biển",
      "水族館（すいぞくかん）: thủy cung",
      "イルカ: cá heo"
    ],
    "pairs": [
      {
        "vi": "Mùa hè năm nay tôi muốn đưa con đi du lịch.",
        "jp": "今年の夏休みは子どもと旅行に行きたいです。"
      },
      {
        "vi": "Con tôi nói muốn bơi ở biển, còn tôi thì không muốn bơi.",
        "jp": "子どもは「海で泳ぎたい」と言いましたが、私は泳ぎたくないです。"
      },
      {
        "vi": "Tôi muốn xem cá heo ở thủy cung gần biển.",
        "jp": "海の近くの水族館でイルカを見たいです。"
      },
      {
        "vi": "Tôi muốn dành một ngày thật vui ở đó cùng con.",
        "jp": "そこで子どもと楽しい一日を過ごしたいです。"
      }
    ],
    "number": 53,
    "meaning": "Muốn làm V; phủ định たくないです. Tân ngữ có thể dùng を hoặc が trong nhiều trường hợp."
  },
  {
    "id": "b7ee2b77-4b11-450e-9f15-27faafa5449c",
    "pattern": "N1（Địa điểm）へ（に）+ V(masu gốc)に + 行きます／来ます／帰ります",
    "title": "Chuyến đi vì một bức ảnh",
    "titleJp": "写真を撮りに行く",
    "vocab": [
      "桜（さくら）: anh đào",
      "川（かわ）: sông",
      "撮る（とる）: chụp",
      "プリント: bản in"
    ],
    "pairs": [
      {
        "vi": "Hoa anh đào đang nở bên bờ sông gần nhà tôi.",
        "jp": "家の近くの川で桜が咲いています。"
      },
      {
        "jp": "日曜日の朝、そこへ桜の写真を撮りに行きます。",
        "vi": "Sáng Chủ nhật tôi sẽ đến đó để chụp ảnh hoa anh đào."
      },
      {
        "vi": "Bạn tôi cũng đến để chụp ảnh cùng tôi.",
        "jp": "友達も一緒に写真を撮りに来ます。"
      },
      {
        "vi": "Sau đó chúng tôi đến cửa hàng để in bức ảnh đẹp nhất.",
        "jp": "そのあと、一番きれいな写真をプリントしに店へ行きます。"
      }
    ],
    "number": 54,
    "meaning": "Đi／Đến／Về (địa điểm) để làm gì (mục đích di chuyển)"
  },
  {
    "id": "df790a09-2ee6-4f99-b917-92a51c53dfe0",
    "pattern": "どこか・なにか",
    "title": "Chiếc ví biến mất",
    "titleJp": "財布がない",
    "vocab": [
      "財布（さいふ）: ví",
      "落とす（おとす）: đánh rơi",
      "探す（さがす）: tìm",
      "ポケット: túi áo/quần"
    ],
    "pairs": [
      {
        "vi": "Ơ, ví của tôi đâu rồi? Không biết mình đã để ở đâu nhỉ.",
        "jp": "あれ、財布がありません。どこかに置いたかな。"
      },
      {
        "vi": "Tôi tìm trong túi nhưng không thấy.",
        "jp": "かばんの中を探しましたが、ありませんでした。"
      },
      {
        "vi": "Ơ, trong túi áo có thứ gì đó.",
        "jp": "あれ、ポケットの中に何かあります。"
      },
      {
        "vi": "À, chính là chiếc ví của tôi!",
        "jp": "あ、私の財布です！"
      }
    ],
    "number": 55,
    "meaning": "Nơi nào đó – Cái gì đó (phiếm chỉ, không xác định)"
  },
  {
    "id": "9d1806ce-c469-476d-8ede-07aed065cef0",
    "pattern": "Thể て của động từ",
    "title": "Buổi sáng có khách đến chơi",
    "titleJp": "お客さんが来る朝",
    "vocab": [
      "片付ける（かたづける）: dọn gọn",
      "沸かす（わかす）: đun",
      "お湯（おゆ）: nước nóng",
      "置く（おく）: đặt"
    ],
    "pairs": [
      {
        "vi": "Sáng nay bạn tôi sẽ đến chơi nhà.",
        "jp": "今朝、友達が家に遊びに来ます。"
      },
      {
        "vi": "Tôi dọn phòng và mở cửa sổ.",
        "jp": "部屋を片付けて、窓を開けます。"
      },
      {
        "vi": "Sau đó tôi đun nước và pha trà.",
        "jp": "それから、お湯を沸かして、お茶を入れます。"
      },
      {
        "vi": "Tôi bày bánh lên bàn và đợi bạn.",
        "jp": "テーブルにお菓子を置いて、友達を待ちます。"
      }
    ],
    "number": 56,
    "meaning": "Thể て (dùng để nối câu, làm nền cho nhiều mẫu ngữ pháp khác)"
  },
  {
    "id": "c34b715e-cb50-45ed-aeb9-5869eb04a4ea",
    "pattern": "V てください",
    "title": "Hướng dẫn người mới ở chỗ làm",
    "titleJp": "新人への案内",
    "vocab": [
      "名札（なふだ）: thẻ tên",
      "ロッカー: tủ cá nhân",
      "質問（しつもん）: câu hỏi",
      "荷物（にもつ）: hành lý"
    ],
    "pairs": [
      {
        "jp": "今日からこの会社で働きますね。",
        "vi": "Từ hôm nay bạn bắt đầu làm việc tại công ty này nhỉ."
      },
      {
        "vi": "Trước tiên hãy cất hành lý vào tủ này.",
        "jp": "まず、このロッカーに荷物を入れてください。"
      },
      {
        "vi": "Sau đó, hãy viết tên mình lên thẻ tên này.",
        "jp": "それから、この名札に名前を書いてください。"
      },
      {
        "vi": "Có câu hỏi gì thì cứ hỏi tôi nhé.",
        "jp": "質問はいつでも私に聞いてください。"
      }
    ],
    "number": 57,
    "meaning": "Hãy làm ...đi!"
  },
  {
    "id": "2c067970-1247-46ee-a2b5-073084d6564e",
    "pattern": "V ています",
    "title": "Một cuộc gọi về nhà",
    "titleJp": "家への電話",
    "vocab": [
      "電話（でんわ）: điện thoại",
      "台所（だいどころ）: bếp",
      "宿題（しゅくだい）: bài tập",
      "帰る（かえる）: về"
    ],
    "pairs": [
      {
        "vi": "Bây giờ tôi đang gọi điện về nhà trong giờ nghỉ ở công ty.",
        "jp": "今、会社の休み時間に家へ電話しています。"
      },
      {
        "vi": "Vợ tôi đang nấu bữa tối trong bếp.",
        "jp": "妻は台所で晩ご飯を作っています。"
      },
      {
        "vi": "Con gái tôi đang làm bài tập, nên tôi không nói chuyện với con.",
        "jp": "娘は宿題をしていますから、娘とは話しません。"
      },
      {
        "vi": "Tôi sẽ về nhà lúc bảy giờ và ăn cơm cùng cả nhà.",
        "jp": "七時に家へ帰って、家族とご飯を食べます。"
      }
    ],
    "number": 58,
    "meaning": "Đang làm ~／Trạng thái tiếp diễn của kết quả hành động／Thói quen, tập quán lặp lại"
  },
  {
    "id": "fcbd287e-4bd2-4411-96e6-0467fb9f7888",
    "pattern": "Vます (bỏ ます)＋ましょうか",
    "title": "Giúp người mang hành lý",
    "titleJp": "荷物を運ぶ手伝い",
    "vocab": [
      "荷物（にもつ）: hành lý",
      "重い（おもい）: nặng",
      "階段（かいだん）: cầu thang",
      "持つ（もつ）: mang"
    ],
    "pairs": [
      {
        "vi": "A: Anh mang nhiều hành lý quá, có nặng không?",
        "jp": "A：荷物が多いですね。重いですか。"
      },
      {
        "vi": "B: Vâng, tôi muốn đi lên tầng hai.",
        "jp": "B：ええ、二階へ行きたいです。"
      },
      {
        "vi": "A: Để tôi mang chiếc túi lớn giúp anh nhé?",
        "jp": "A：大きいかばんを持ちましょうか。"
      },
      {
        "vi": "B: Cảm ơn anh, vậy nhờ anh giúp tôi.",
        "jp": "B：ありがとうございます。では、お願いします。"
      }
    ],
    "number": 59,
    "meaning": "Đề nghị làm giúp hoặc hỏi ý kiến cùng thực hiện một việc."
  },
  {
    "id": "7e3fd288-270e-4b19-8bb2-5a00c782df70",
    "pattern": "V てもいいですか",
    "title": "Đến thăm nhà bạn",
    "titleJp": "友達の家で",
    "vocab": [
      "靴（くつ）: giày",
      "置く（おく）: đặt",
      "座る（すわる）: ngồi",
      "椅子（いす）: ghế"
    ],
    "pairs": [
      {
        "vi": "A: Tôi vào nhà được không ạ?",
        "jp": "A：入ってもいいですか。"
      },
      {
        "vi": "B: Vâng, mời anh vào, hãy để giày ở đây.",
        "jp": "B：ええ、どうぞ。靴はここに置いてください。"
      },
      {
        "vi": "A: Tôi đặt túi ở cạnh ghế được không?",
        "jp": "A：椅子の横にかばんを置いてもいいですか。"
      },
      {
        "vi": "B: Được chứ. Anh hãy ngồi ở đây nhé.",
        "jp": "B：いいですよ。ここに座ってください。"
      }
    ],
    "number": 60,
    "meaning": "Làm việc này được không?"
  },
  {
    "id": "e901190c-84fa-4059-a54d-742c2b070494",
    "pattern": "V てはいけません",
    "title": "Lần đầu đến hồ bơi",
    "titleJp": "初めてのプール",
    "vocab": [
      "プール: hồ bơi",
      "周り（まわり）: xung quanh",
      "表示（ひょうじ）: biển thông báo",
      "飛び込む（とびこむ）: nhảy xuống",
      "浅い（あさい）: nông"
    ],
    "pairs": [
      {
        "vi": "Hôm nay tôi đưa con đến hồ bơi lần đầu tiên.",
        "jp": "今日、初めて子どもとプールへ行きます。"
      },
      {
        "vi": "Có một tấm biển: Không được chạy quanh hồ bơi.",
        "jp": "「プールの周りを走ってはいけません」という表示があります。"
      },
      {
        "vi": "Không được nhảy từ thành hồ xuống nước.",
        "jp": "プールに飛び込んではいけません。"
      },
      {
        "vi": "Vì vậy tôi và con sẽ cùng bơi ở chỗ nông.",
        "jp": "ですから、子どもと一緒に浅いところで泳ぎます。"
      }
    ],
    "number": 61,
    "meaning": "Cấm làm gì／Không được làm gì"
  },
  {
    "id": "967ee554-1fc1-4a8d-a6ee-e5c86939f520",
    "pattern": "V1て、V2て、～Vます",
    "title": "Chuyến đi bằng tàu buổi sáng",
    "titleJp": "朝の電車",
    "vocab": [
      "駅（えき）: ga",
      "改札（かいさつ）: cổng soát vé",
      "乗り換える（のりかえる）: đổi tàu",
      "着く（つく）: tới"
    ],
    "pairs": [
      {
        "vi": "Sáng mai tôi dậy sớm, ăn sáng rồi rời nhà.",
        "jp": "明日の朝は早く起きて、朝ご飯を食べて、家を出ます。"
      },
      {
        "vi": "Tôi đi bộ đến ga, mua vé rồi qua cổng soát vé.",
        "jp": "駅まで歩いて、切符を買って、改札を通ります。"
      },
      {
        "vi": "Ở Shinjuku tôi đổi tàu và đi đến ga Tokyo.",
        "jp": "新宿で電車を乗り換えて、東京駅へ行きます。"
      },
      {
        "vi": "Đến ga Tokyo, tôi gặp bạn rồi cùng uống cà phê ở một quán.",
        "jp": "東京駅に着いて、友達に会って、一緒に喫茶店でコーヒーを飲みます。"
      }
    ],
    "number": 62,
    "meaning": "Liệt kê nhiều hành động theo trình tự"
  },
  {
    "id": "ef709bc5-f430-420d-887d-94e16a27ec82",
    "pattern": "Aい→くて、～／Aな→で、～",
    "title": "Căn nhà mơ ước",
    "titleJp": "理想の家",
    "vocab": [
      "明るい（あかるい）: sáng",
      "広い（ひろい）: rộng",
      "静か（しずか）: yên tĩnh",
      "便利（べんり）: tiện"
    ],
    "pairs": [
      {
        "vi": "Tôi muốn sống trong một căn nhà rộng rãi và sáng sủa.",
        "jp": "広くて明るい家に住みたいです。"
      },
      {
        "vi": "Tôi thích một khu phố yên tĩnh và sạch đẹp.",
        "jp": "静かできれいな町が好きです。"
      },
      {
        "vi": "Tôi muốn ga ở gần, việc mua sắm và đi làm cũng tiện lợi.",
        "jp": "駅が近くて、買い物や通勤に便利なところがいいです。"
      },
      {
        "vi": "Tôi muốn tìm một ngôi nhà như thế cùng gia đình.",
        "jp": "家族とそんな家を探したいです。"
      }
    ],
    "number": 63,
    "meaning": "Liệt kê nhiều tính từ"
  },
  {
    "id": "87c80aaf-685d-4c41-a251-8ac6f92ff010",
    "pattern": "V1てから、V2ます",
    "title": "Thói quen trước giờ ngủ",
    "titleJp": "寝る前の習慣",
    "vocab": [
      "晩ご飯（ばんごはん）: bữa tối",
      "片付ける（かたづける）: dọn",
      "風呂（ふろ）: tắm",
      "確認（かくにん）: kiểm tra"
    ],
    "pairs": [
      {
        "vi": "Sau khi ăn tối, tôi cùng con dọn bàn ăn.",
        "jp": "晩ご飯を食べてから、子どもとテーブルを片付けます。"
      },
      {
        "vi": "Sau khi tắm, hai bố con đọc một quyển sách.",
        "jp": "お風呂に入ってから、一緒に本を読みます。"
      },
      {
        "vi": "Sau khi con ngủ, tôi học tiếng Nhật khoảng 30 phút.",
        "jp": "子どもが寝てから、三十分ぐらい日本語を勉強します。"
      },
      {
        "vi": "Tôi kiểm tra lịch ngày mai rồi mới đi ngủ.",
        "jp": "明日の予定を確認してから、寝ます。"
      }
    ],
    "number": 64,
    "meaning": "Sau khi làm V1, làm V2"
  },
  {
    "id": "b7a61e42-ea45-482b-b008-eb0a37746785",
    "pattern": "N1 は N2 が Aです",
    "title": "Một ngày ở sở thú",
    "titleJp": "動物園で",
    "vocab": [
      "動物園（どうぶつえん）: sở thú",
      "象（ぞう）: voi",
      "鼻（はな）: vòi",
      "首（くび）: cổ",
      "キリン: hươu cao cổ"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi cùng con gái đi sở thú.",
        "jp": "昨日、娘と動物園へ行きました。"
      },
      {
        "vi": "Con gái tôi rất thích voi vì voi có chiếc vòi dài.",
        "jp": "象は鼻が長いですから、娘は象が大好きです。"
      },
      {
        "vi": "Con gái tôi nhìn hươu cao cổ rồi nói: “Cổ dài quá nhỉ!”",
        "jp": "娘はキリンを見て、「首が長いね！」と言いました。"
      },
      {
        "vi": "Chúng tôi chụp nhiều ảnh voi và hươu cao cổ rồi về nhà.",
        "jp": "象とキリンの写真をたくさん撮って、家へ帰りました。"
      }
    ],
    "number": 65,
    "meaning": "Nêu đặc điểm của N1 thông qua bộ phận hoặc khía cạnh N2."
  },
  {
    "id": "5141ffd8-14ba-40df-a1ef-d747a4b29fc2",
    "pattern": "どうやって ～ Vますか",
    "title": "Lần đầu dùng máy giặt",
    "titleJp": "洗濯機の使い方",
    "vocab": [
      "洗濯機（せんたくき）: máy giặt",
      "洗剤（せんざい）: nước/bột giặt",
      "ボタン: nút",
      "押す（おす）: bấm"
    ],
    "pairs": [
      {
        "vi": "A: Đây là lần đầu tôi dùng máy giặt này. Tôi phải dùng thế nào ạ?",
        "jp": "A：この洗濯機を使うのは初めてです。どうやって使いますか。"
      },
      {
        "vi": "B: Trước tiên hãy cho quần áo và nước giặt vào máy.",
        "jp": "B：まず、服と洗剤を入れてください。"
      },
      {
        "vi": "A: Sau đó khởi động máy như thế nào?",
        "jp": "A：そのあと、どうやって動かしますか。"
      },
      {
        "vi": "B: Hãy bấm nút màu xanh này, máy sẽ bắt đầu giặt.",
        "jp": "B：この青いボタンを押してください。洗濯が始まります。"
      }
    ],
    "number": 66,
    "meaning": "Làm như thế nào (hỏi cách thức chung, không chỉ riêng phương tiện di chuyển)"
  },
  {
    "id": "f0086732-514c-4797-8f1e-0ae4fe7e1d2f",
    "pattern": "どの N",
    "title": "Chọn chỗ ngồi trên tàu",
    "titleJp": "電車の席を選ぶ",
    "vocab": [
      "席（せき）: chỗ ngồi",
      "窓側（まどがわ）: cạnh cửa sổ",
      "通路側（つうろがわ）: cạnh lối đi",
      "空く（あく）: trống"
    ],
    "pairs": [
      {
        "vi": "A: Trên chuyến tàu này có ba chỗ trống, anh muốn chỗ nào?",
        "jp": "A：この電車には空いている席が三つあります。どの席がいいですか。"
      },
      {
        "vi": "B: Tôi muốn ngồi cạnh cửa sổ, còn anh thì sao?",
        "jp": "B：窓側の席がいいです。あなたは？"
      },
      {
        "vi": "A: Tôi thích chỗ cạnh lối đi, chỗ nào cạnh lối đi vậy?",
        "jp": "A：私は通路側が好きです。どの席が通路側ですか。"
      },
      {
        "vi": "B: Chỗ này đấy, chúng ta có thể ngồi cạnh nhau.",
        "jp": "B：この席です。隣に座れますね。"
      }
    ],
    "number": 67,
    "meaning": "N nào? (chọn 1 trong nhiều N đã biết, có mô tả kèm theo)"
  },
  {
    "id": "f40a7deb-c72b-4ac0-86e3-e9dff85b7122",
    "pattern": "動詞ない形（thể phủ định của động từ）",
    "title": "Quyết tâm vào ngày nghỉ",
    "titleJp": "休みの日の決意",
    "vocab": [
      "目覚まし時計（めざましどけい）: đồng hồ báo thức",
      "仕事（しごと）: công việc",
      "無理（むり）: quá sức",
      "散歩（さんぽ）: đi dạo"
    ],
    "pairs": [
      {
        "jp": "明日は休みだから、目覚まし時計をセットしない。",
        "vi": "Ngày mai là ngày nghỉ nên tôi sẽ không đặt báo thức."
      },
      {
        "vi": "Tôi sẽ không đọc thư điện tử công việc.",
        "jp": "仕事のメールも読まない。"
      },
      {
        "vi": "Tôi sẽ không cố làm việc nhà quá sức mà đi dạo cùng con.",
        "jp": "無理に家事をしない。子どもと散歩する。"
      },
      {
        "vi": "Buổi tối không thức khuya mà ngủ sớm.",
        "jp": "夜は遅くまで起きない。早く寝る。"
      }
    ],
    "number": 68,
    "meaning": "Thể ない (thể phủ định thông thường) của động từ, tương đương ～ません"
  },
  {
    "id": "65747019-393a-49b4-8e04-6621e8d0988e",
    "pattern": "V ないでください",
    "title": "Giữ yên lặng cho em bé",
    "titleJp": "赤ちゃんが寝ている",
    "vocab": [
      "赤ちゃん（あかちゃん）: em bé",
      "大きな声（おおきなこえ）: tiếng lớn",
      "静か（しずか）: yên tĩnh",
      "呼ぶ（よぶ）: gọi"
    ],
    "pairs": [
      {
        "vi": "Em bé đang ngủ, tôi muốn căn phòng yên tĩnh.",
        "jp": "赤ちゃんは今寝ています。部屋を静かにしたいです。"
      },
      {
        "vi": "Xin đừng nói to trong phòng.",
        "jp": "部屋で大きな声で話さないでください。"
      },
      {
        "vi": "Xin đừng bật tivi ở đây.",
        "jp": "ここでテレビをつけないでください。"
      },
      {
        "vi": "Tôi ở phòng bên cạnh, hãy gọi tôi khi em bé thức dậy.",
        "jp": "私は隣の部屋にいます。赤ちゃんが起きたときは、私を呼んでください。"
      }
    ],
    "number": 69,
    "meaning": "Xin đừng.../Hãy đừng làm gì"
  },
  {
    "id": "cdf7ec05-00a9-496e-9396-29a35d7981c8",
    "pattern": "V なければなりません（V ないといけない）",
    "title": "Trước chuyến công tác",
    "titleJp": "出張の準備",
    "vocab": [
      "出張（しゅっちょう）: công tác",
      "資料（しりょう）: tài liệu",
      "予約（よやく）: đặt trước",
      "確認（かくにん）: kiểm tra"
    ],
    "pairs": [
      {
        "vi": "Ngày mai tôi đi công tác ở Osaka.",
        "jp": "明日は大阪へ出張に行きます。"
      },
      {
        "vi": "Hôm nay tôi phải chuẩn bị tài liệu cho cuộc họp.",
        "jp": "今日は会議の資料を準備しなければなりません。"
      },
      {
        "vi": "Tôi cũng phải kiểm tra giờ tàu và đặt khách sạn.",
        "jp": "電車の時間を確認して、ホテルを予約しなければなりません。"
      },
      {
        "vi": "Tàu khởi hành lúc bảy giờ sáng nên ngày mai tôi phải dậy sớm.",
        "jp": "電車は朝七時ですから、明日は早く起きなければなりません。"
      }
    ],
    "number": 70,
    "meaning": "Phải làm...(bắt buộc)"
  },
  {
    "id": "18c29cf8-6f61-431d-9938-736ad58b1094",
    "pattern": "V なくてもいいです",
    "title": "Lần đầu đi học thêm",
    "titleJp": "初めての日本語教室",
    "vocab": [
      "教材（きょうざい）: tài liệu học",
      "辞書（じしょ）: từ điển",
      "教科書（きょうかしょ）: sách giáo khoa",
      "持つ（もつ）: mang"
    ],
    "pairs": [
      {
        "vi": "A: Ngày mai là buổi học đầu tiên, tôi phải mang sách giáo khoa không?",
        "jp": "A：明日は初めての授業です。教科書を持って行かなければなりませんか。"
      },
      {
        "vi": "B: Không cần mang sách, nhà trường có tài liệu rồi.",
        "jp": "B：持って行かなくてもいいです。学校に教材があります。"
      },
      {
        "vi": "A: Thế tôi cũng không cần mang từ điển phải không?",
        "jp": "A：辞書も持って行かなくてもいいですか。"
      },
      {
        "vi": "B: Vâng, nhưng hãy mang theo vở và bút.",
        "jp": "B：はい。でも、ノートとペンを持って来てください。"
      }
    ],
    "number": 71,
    "meaning": "Không phải làm...cũng được／Không cần...(đâu)"
  },
  {
    "id": "90ce4214-9813-49b4-9a40-d9d1eaf74a82",
    "pattern": "A は～（nhấn mạnh A）",
    "title": "Một người không uống cà phê",
    "titleJp": "コーヒーは飲まない",
    "vocab": [
      "苦い（にがい）: đắng",
      "紅茶（こうちゃ）: trà đen",
      "砂糖（さとう）: đường",
      "入れる（いれる）: cho vào"
    ],
    "pairs": [
      {
        "vi": "A: Anh có uống cà phê không?",
        "jp": "A：コーヒーは飲みますか。"
      },
      {
        "vi": "B: Cà phê thì tôi không uống vì nó đắng.",
        "jp": "B：コーヒーは苦いですから、飲みません。"
      },
      {
        "vi": "A: Vậy trà đen thì sao?",
        "jp": "A：じゃ、紅茶はどうですか。"
      },
      {
        "vi": "B: Trà đen thì tôi thích, nhưng tôi không cho đường.",
        "jp": "B：紅茶は好きですが、砂糖は入れません。"
      }
    ],
    "number": 72,
    "meaning": "A thì ~ (nhấn mạnh, tương phản riêng A với các đối tượng khác)"
  },
  {
    "id": "a6c2f7af-1cb4-4f61-8633-d2cd160aec92",
    "pattern": "N (thời điểm) までに",
    "title": "Hẹn giao hàng cuối ngày",
    "titleJp": "荷物の締め切り",
    "vocab": [
      "荷物（にもつ）: bưu kiện",
      "郵便局（ゆうびんきょく）: bưu điện",
      "閉まる（しまる）: đóng cửa",
      "届ける（とどける）: giao tới"
    ],
    "pairs": [
      {
        "vi": "Tôi muốn gửi quà sinh nhật cho mẹ chậm nhất vào cuối tuần.",
        "jp": "週末までに母に誕生日のプレゼントを送りたいです。"
      },
      {
        "vi": "Bưu điện đóng cửa lúc năm giờ nên tôi phải đến đó chậm nhất lúc bốn giờ rưỡi.",
        "jp": "郵便局は五時に閉まりますから、四時半までに行かなければなりません。"
      },
      {
        "vi": "Tôi phải đóng gói quà chậm nhất lúc bốn giờ chiều.",
        "jp": "午後四時までにプレゼントを箱に入れなければなりません。"
      },
      {
        "vi": "Tôi muốn món quà đến nơi chậm nhất vào thứ Sáu.",
        "jp": "金曜日までにプレゼントを届けたいです。"
      }
    ],
    "number": 73,
    "meaning": "Chậm nhất vào thời điểm N; phân biệt まで (kéo dài đến N)."
  },
  {
    "id": "7e444045-35ec-44a7-b745-17d33a355058",
    "pattern": "Vることができます／Nができます",
    "title": "Một người bạn mới ở công ty",
    "titleJp": "会社の新しい友達",
    "vocab": [
      "外国語（がいこくご）: ngoại ngữ",
      "案内（あんない）: hướng dẫn",
      "同僚（どうりょう）: đồng nghiệp",
      "お客さん（おきゃくさん）: khách"
    ],
    "pairs": [
      {
        "vi": "Đồng nghiệp mới của tôi có thể nói được ba ngoại ngữ.",
        "jp": "新しい同僚は三つの外国語を話すことができます。"
      },
      {
        "vi": "Tôi cũng có thể nói tiếng Việt nhưng tiếng Anh thì không.",
        "jp": "私もベトナム語を話すことができますが、英語はできません。"
      },
      {
        "vi": "Ngày mai có khách nước ngoài đến công ty.",
        "jp": "明日、外国のお客さんが会社に来ます。"
      },
      {
        "vi": "Hai chúng tôi có thể cùng nhau hướng dẫn khách.",
        "jp": "二人でお客さんを案内することができます。"
      }
    ],
    "number": 74,
    "meaning": "Có thể làm V; có khả năng thực hiện N (ví dụ 日本語ができます)."
  },
  {
    "id": "c886f301-ff05-4aa8-8ff0-90e5bc41cc5b",
    "pattern": "趣味はNです／趣味はVることです",
    "title": "Sở thích giúp tôi thư giãn",
    "titleJp": "私の楽しみ",
    "vocab": [
      "趣味（しゅみ）: sở thích",
      "写真（しゃしん）: ảnh",
      "季節（きせつ）: mùa",
      "景色（けしき）: phong cảnh"
    ],
    "pairs": [
      {
        "vi": "Sở thích của tôi là chụp ảnh phong cảnh.",
        "jp": "私の趣味は景色の写真を撮ることです。"
      },
      {
        "vi": "Cuối tuần tôi thường đi bộ dọc bờ sông gần nhà với máy ảnh.",
        "jp": "週末はよくカメラを持って、家の近くの川を散歩します。"
      },
      {
        "vi": "Phong cảnh thay đổi theo từng mùa nên lúc nào tôi cũng thấy thú vị.",
        "jp": "季節によって景色が違いますから、いつも楽しいです。"
      },
      {
        "vi": "Tôi muốn làm một cuốn album ảnh để tặng gia đình.",
        "jp": "家族のために写真のアルバムを作りたいです。"
      }
    ],
    "number": 75,
    "meaning": "Nói sở thích bằng danh từ hoặc động từ thể từ điển＋こと."
  },
  {
    "id": "b65d0088-ddac-40c3-94ba-fefc4e3e95a5",
    "pattern": "V1る／N の／Lượng từ（khoảng thời gian）+ 前に、V2ます",
    "title": "Trước giờ khởi hành",
    "titleJp": "出発前の準備",
    "vocab": [
      "出発（しゅっぱつ）: khởi hành",
      "荷物（にもつ）: hành lý",
      "確認（かくにん）: kiểm tra",
      "着く（つく）: tới"
    ],
    "pairs": [
      {
        "vi": "Ngày mai tôi đi Kyoto bằng chuyến tàu lúc tám giờ.",
        "jp": "明日、八時の電車で京都へ行きます。"
      },
      {
        "vi": "Tối nay, trước khi ngủ tôi sẽ kiểm tra vé và hành lý.",
        "jp": "今晩、寝る前に切符と荷物を確認します。"
      },
      {
        "vi": "Tôi muốn ăn sáng trước khi ra khỏi nhà.",
        "jp": "家を出る前に朝ご飯を食べたいです。"
      },
      {
        "vi": "Tôi sẽ đến ga trước giờ khởi hành 20 phút, rồi thong thả uống cà phê.",
        "jp": "出発の二十分前に駅に着いて、ゆっくりコーヒーを飲みます。"
      }
    ],
    "number": 76,
    "meaning": "Trước khi làm gì thì làm việc kia"
  },
  {
    "id": "55cc9a2b-acab-4ddc-aa01-3753731797c4",
    "pattern": "なかなか + Thể phủ định",
    "title": "Một từ mãi không nhớ",
    "titleJp": "なかなか覚えられない言葉",
    "vocab": [
      "単語（たんご）: từ vựng",
      "覚える（おぼえる）: ghi nhớ",
      "似る（にる）: giống",
      "復習（ふくしゅう）: ôn tập"
    ],
    "pairs": [
      {
        "vi": "Mỗi tối tôi học mười từ tiếng Nhật mới.",
        "jp": "毎晩、新しい日本語の単語を十個勉強しています。"
      },
      {
        "vi": "Tuy nhiên, có những từ giống nhau mà tôi mãi không nhớ được.",
        "jp": "でも、似ている言葉はなかなか覚えられません。"
      },
      {
        "vi": "Dù đọc đi đọc lại, tôi vẫn khó dùng được chúng khi trò chuyện.",
        "jp": "何度も読んでも、会話ではなかなか使えません。"
      },
      {
        "jp": "ですから、その言葉を使って短い文を書いて、明日復習します。",
        "vi": "Vì vậy, tôi sẽ viết những câu ngắn sử dụng các từ đó và ôn lại vào ngày mai."
      }
    ],
    "number": 77,
    "meaning": "Mãi mà không...(dù cố gắng nhưng chưa đạt được)"
  },
  {
    "id": "616171cb-18c6-437e-8a7b-8b23c19dc024",
    "pattern": "ぜひ、V てください／ぜひ、V たいです",
    "title": "Mời bạn đến quê nhà",
    "titleJp": "ふるさとへの招待",
    "vocab": [
      "ふるさと: quê",
      "名物（めいぶつ）: đặc sản",
      "市場（いちば）: chợ",
      "案内（あんない）: dẫn đi"
    ],
    "pairs": [
      {
        "vi": "Quê tôi là một thị trấn nhỏ ven biển, có một chợ cá nổi tiếng.",
        "jp": "私のふるさとは海の近くの小さな町で、有名な魚市場があります。"
      },
      {
        "vi": "Nếu có dịp, nhất định hãy đến chơi vào mùa hè nhé.",
        "jp": "時間があるとき、夏にぜひ遊びに来てください。"
      },
      {
        "vi": "Tôi rất muốn dẫn bạn đi chợ và giới thiệu các đặc sản của thị trấn.",
        "jp": "ぜひ市場を案内して、町の名物を紹介したいです。"
      },
      {
        "vi": "Đặc biệt, nhất định hãy ăn món cá nướng ở đó nhé.",
        "jp": "特に、そこの焼き魚をぜひ食べてください。"
      }
    ],
    "number": 78,
    "meaning": "Nhất định hãy.../Rất muốn..."
  },
  {
    "id": "5f73e6b0-6695-48e2-97c6-6b6320eff21a",
    "pattern": "動詞た形（thể た）",
    "title": "Ngày đầu tiên tự đi tàu",
    "titleJp": "初めて一人で電車に乗った日",
    "vocab": [
      "乗り換える（のりかえる）: đổi tàu",
      "違う（ちがう）: khác/nhầm",
      "駅員（えきいん）: nhân viên ga",
      "無事に（ぶじに）: bình an"
    ],
    "pairs": [
      {
        "jp": "昨日、東京で初めて一人で電車に乗った。",
        "vi": "Hôm qua, lần đầu tiên tôi đi tàu một mình ở Tokyo."
      },
      {
        "vi": "Tôi đã lên nhầm tàu ở ga Shinjuku.",
        "jp": "新宿駅で違う電車に乗った。"
      },
      {
        "vi": "Tôi hỏi nhân viên nhà ga rồi đổi sang đúng chuyến tàu.",
        "jp": "駅員に聞いて、正しい電車に乗り換えた。"
      },
      {
        "vi": "Cuối cùng tôi đã đến nơi an toàn, cảm thấy rất yên tâm.",
        "jp": "やっと無事に着いて、安心した。"
      }
    ],
    "number": 79,
    "meaning": "Dạng khẳng định quá khứ thể thông thường, tương ứng với ～ました trong câu đơn."
  },
  {
    "id": "62cc9049-e1a6-403f-bde9-92b498d9b16d",
    "pattern": "V たことがあります／ありません",
    "title": "Chuyến đi mà tôi chưa thực hiện",
    "titleJp": "まだ行ったことがない場所",
    "vocab": [
      "雪（ゆき）: tuyết",
      "温泉（おんせん）: suối nước nóng",
      "北海道（ほっかいどう）: Hokkaido",
      "箱根（はこね）: Hakone"
    ],
    "pairs": [
      {
        "vi": "Tôi đã sống ở Nhật ba năm và đã từng đi Kyoto hai lần.",
        "jp": "日本に三年住んでいて、京都へは二回行ったことがあります。"
      },
      {
        "vi": "Tôi cũng đã từng tắm suối nước nóng ở Hakone.",
        "jp": "箱根で温泉に入ったこともあります。"
      },
      {
        "vi": "Nhưng tôi chưa từng đến Hokkaido vào mùa đông.",
        "jp": "でも、冬の北海道へ行ったことはありません。"
      },
      {
        "vi": "Tôi muốn cùng gia đình đến đó ngắm tuyết vào kỳ nghỉ tới.",
        "jp": "今度の休みに家族と雪を見に行きたいです。"
      }
    ],
    "number": 80,
    "meaning": "Đã từng làm gì／Chưa từng làm gì"
  },
  {
    "id": "34fd6dbf-4f2b-442b-8c8e-e31d33032256",
    "pattern": "V たり、V たりします",
    "title": "Những ngày mưa cùng con",
    "titleJp": "雨の日の楽しみ",
    "vocab": [
      "積み木（つみき）: khối xếp hình",
      "お菓子（おかし）: bánh kẹo",
      "絵本（えほん）: sách tranh",
      "ときどき: đôi khi"
    ],
    "pairs": [
      {
        "vi": "Những ngày mưa, chúng tôi thường không ra ngoài.",
        "jp": "雨の日はあまり外へ出ません。"
      },
      {
        "vi": "Ở nhà, tôi cùng con chơi xếp hình, đọc sách tranh và làm những việc tương tự.",
        "jp": "家で子どもと積み木で遊んだり、絵本を読んだりします。"
      },
      {
        "vi": "Đôi khi chúng tôi còn làm bánh và xem phim hoạt hình.",
        "jp": "ときどき、お菓子を作ったり、アニメを見たりもします。"
      },
      {
        "vi": "Vì vậy, ngay cả ngày mưa cũng là một ngày vui đối với chúng tôi.",
        "jp": "ですから、雨の日も私たちには楽しい一日です。"
      }
    ],
    "number": 81,
    "meaning": "Liệt kê vài hành động tiêu biểu trong 1 nhóm hành động (không quan tâm thứ tự)"
  },
  {
    "id": "567747e9-1802-45d1-bf24-0ab85d1b90f8",
    "pattern": "Aい → くなります／Aな → になります／N → になります",
    "title": "Con đường đi làm đổi thay",
    "titleJp": "通勤路の変化",
    "vocab": [
      "通勤路（つうきんろ）: đường đi làm",
      "暗い（くらい）: tối",
      "街灯（がいとう）: đèn đường",
      "安全（あんぜん）: an toàn"
    ],
    "pairs": [
      {
        "vi": "Trước đây con đường từ ga về nhà tôi rất tối.",
        "jp": "前は駅から家までの道がとても暗かったです。"
      },
      {
        "vi": "Gần đây có thêm đèn đường nên con đường trở nên sáng hơn.",
        "jp": "最近、街灯が増えて、道が明るくなりました。"
      },
      {
        "vi": "Việc đi bộ về nhà vào buổi tối cũng trở nên an toàn hơn.",
        "jp": "夜、歩いて家に帰るのも前より安全になりました。"
      },
      {
        "vi": "Giờ đây tôi thích đi bộ về nhà sau giờ làm.",
        "jp": "今は仕事のあと、歩いて帰るのが好きになりました。"
      }
    ],
    "number": 82,
    "meaning": "Trở nên／Trở thành..."
  },
  {
    "id": "7cf26de1-5d63-49d9-b823-7be8a05fef98",
    "pattern": "Thể lịch sự ⇔ Thể thông thường",
    "title": "Tin nhắn cho bạn thân",
    "titleJp": "友達へのメッセージ",
    "vocab": [
      "遅れる（おくれる）: đến muộn",
      "先に（さきに）: trước",
      "終わる（おわる）: xong",
      "電話（でんわ）: điện thoại"
    ],
    "pairs": [
      {
        "jp": "ごめん、今日はまだ仕事が終わらない。",
        "vi": "Xin lỗi, hôm nay công việc của mình vẫn chưa xong."
      },
      {
        "vi": "Có lẽ mình đến ga muộn một chút.",
        "jp": "駅に着くのが少し遅れると思う。"
      },
      {
        "vi": "Cậu cứ đến quán trước nhé.",
        "jp": "先に店へ行って。"
      },
      {
        "vi": "Mình sẽ gọi khi đến ga.",
        "jp": "駅に着いたら、電話する。"
      }
    ],
    "number": 83,
    "meaning": "Thể lịch sự (です／ます) và thể thông thường; cách dùng tùy quan hệ và cấu trúc câu."
  },
  {
    "id": "f1e798d2-97e3-4a02-aa7b-053261991558",
    "pattern": "Câu hỏi thân mật: thể thường／V・Aい＋の？／N・Aな＋なの？",
    "title": "Rủ bạn đi chơi qua điện thoại",
    "titleJp": "電話で遊びの相談",
    "vocab": [
      "暇（ひま）: rảnh",
      "予定（よてい）: kế hoạch",
      "新しい（あたらしい）: mới",
      "映画館（えいがかん）: rạp phim"
    ],
    "pairs": [
      {
        "jp": "A：明日、暇なの？",
        "vi": "A: Mai cậu có rảnh không?"
      },
      {
        "vi": "B: Ừ, mình chưa có kế hoạch gì, sao thế?",
        "jp": "B：うん、まだ予定はないよ。どうしたの？"
      },
      {
        "vi": "A: Có rạp phim mới gần ga đấy, cậu có muốn đi không?",
        "jp": "A：駅の近くに新しい映画館があるよ。行かない？"
      },
      {
        "vi": "B: Hay đấy, chúng mình gặp nhau lúc mấy giờ?",
        "jp": "B：いいね。何時に会うの？"
      }
    ],
    "number": 84,
    "meaning": "Câu hỏi thân mật; の có thể dùng để hỏi hoàn cảnh hoặc xác nhận."
  },
  {
    "id": "d9e0005d-f00d-468a-81a3-5a61a61ee326",
    "pattern": "…けど…",
    "title": "Đi ăn sau giờ làm",
    "titleJp": "仕事のあとの食事",
    "vocab": [
      "残業（ざんぎょう）: làm thêm giờ",
      "予約（よやく）: đặt chỗ",
      "難しい（むずかしい）: khó",
      "あさって: ngày kia"
    ],
    "pairs": [
      {
        "vi": "A: Hôm nay muốn đi ăn cùng cậu, nhưng mình phải làm thêm giờ.",
        "jp": "A：今日は一緒に食べに行きたいけど、残業があるんだ。"
      },
      {
        "vi": "B: Ngày mai tớ rảnh, còn cậu thì sao?",
        "jp": "B：明日は暇だけど、どう？"
      },
      {
        "vi": "A: Mai hơi khó, nhưng ngày kia thì được.",
        "jp": "A：明日はちょっと難しいけど、あさってなら大丈夫。"
      },
      {
        "vi": "B: Vậy mình đặt chỗ ở quán gần ga vào ngày kia nhé.",
        "jp": "B：じゃ、あさって駅の近くの店を予約するね。"
      }
    ],
    "number": 85,
    "meaning": "Nhưng...(liên từ nối câu, sắc thái thân mật hơn が)"
  },
  {
    "id": "f9a4f888-4068-4726-bee6-de65f72a2cf7",
    "pattern": "V る／V た／V ない／V たい／Aい・くない／Aなだ／Nだ + と思います",
    "title": "Có nên đi dã ngoại không?",
    "titleJp": "ピクニックに行く？",
    "vocab": [
      "天気予報（てんきよほう）: dự báo",
      "曇り（くもり）: nhiều mây",
      "すく: vắng",
      "傘（かさ）: ô"
    ],
    "pairs": [
      {
        "vi": "Dự báo thời tiết nói ngày mai nhiều mây, nhưng tôi nghĩ trời sẽ không mưa.",
        "jp": "天気予報では明日は曇りですが、雨は降らないと思います。"
      },
      {
        "vi": "Tôi nghĩ công viên sẽ khá vắng vào buổi sáng.",
        "jp": "朝は公園がすいていると思います。"
      },
      {
        "vi": "Tôi nghĩ chúng tôi có thể ăn trưa ở đó.",
        "jp": "そこで昼ご飯を食べることができると思います。"
      },
      {
        "vi": "Tôi nghĩ mang ô theo thì tốt hơn.",
        "jp": "傘を持って行くほうがいいと思います。"
      }
    ],
    "number": 86,
    "meaning": "Tôi nghĩ là.../Tôi nghĩ rằng..."
  },
  {
    "id": "e736fbbd-859b-4a4a-a6ed-ba208fe3a942",
    "pattern": "～と言いますか／言いましたか",
    "title": "Lời nhắn gửi lại đồng nghiệp",
    "titleJp": "同僚への伝言",
    "vocab": [
      "伝言（でんごん）: lời nhắn",
      "会議（かいぎ）: họp",
      "伝える（つたえる）: truyền đạt",
      "メンバー: thành viên"
    ],
    "pairs": [
      {
        "vi": "Sáng nay anh Tanaka gọi điện đến công ty.",
        "jp": "今朝、田中さんが会社に電話してきました。"
      },
      {
        "vi": "Anh ấy nói rằng cuộc họp hôm nay bắt đầu lúc ba giờ thay vì hai giờ.",
        "jp": "今日の会議は二時ではなく三時からだと言いました。"
      },
      {
        "vi": "Anh ấy cũng nói rằng sẽ đến trước cuộc họp mười phút.",
        "jp": "会議の十分前に来るとも言いました。"
      },
      {
        "vi": "Tôi sẽ nói lại nội dung đó với những người khác trong nhóm.",
        "jp": "そのことをほかのメンバーにも伝えます。"
      }
    ],
    "number": 87,
    "meaning": "Nói là gì／Đã nói (bảo) là gì"
  },
  {
    "id": "d7cdc25f-2cfb-46a4-805d-c48e861422f7",
    "pattern": "V・Aい (thể thường)／N・Aな (bỏ だ ở khẳng định hiện tại)＋でしょう？",
    "title": "Chuẩn bị chuyến đi cuối tuần",
    "titleJp": "週末の旅行の確認",
    "vocab": [
      "集合（しゅうごう）: tập trung",
      "切符（きっぷ）: vé",
      "出発（しゅっぱつ）: khởi hành",
      "大丈夫（だいじょうぶ）: ổn"
    ],
    "pairs": [
      {
        "vi": "A: Chuyến tàu ngày mai khởi hành lúc tám giờ, phải không?",
        "jp": "A：明日の電車は八時に出発するでしょう？"
      },
      {
        "vi": "B: Đúng rồi, chúng ta tập trung ở ga lúc bảy giờ rưỡi nhé.",
        "jp": "B：そうです。七時半に駅に集まりましょう。"
      },
      {
        "vi": "A: Bạn đã mua vé cho hai người rồi, phải không?",
        "jp": "A：二人分の切符はもう買ったでしょう？"
      },
      {
        "vi": "B: Vâng, cả hai vé đều ở trong túi của tôi, yên tâm nhé.",
        "jp": "B：はい、二枚とも私のかばんの中です。大丈夫ですよ。"
      }
    ],
    "number": 88,
    "meaning": "Dự đoán hoặc xin xác nhận; ngữ điệu lên ở câu hỏi xác nhận."
  },
  {
    "id": "c68300a8-0f70-4c51-8800-2546d05478c1",
    "pattern": "地点 で N があります",
    "title": "Cuối tuần ở khu phố",
    "titleJp": "町の週末",
    "vocab": [
      "祭り（まつり）: lễ hội",
      "広場（ひろば）: quảng trường",
      "コンサート: hòa nhạc",
      "屋台（やたい）: quầy hàng"
    ],
    "pairs": [
      {
        "vi": "Cuối tuần này có lễ hội mùa hè ở công viên gần nhà tôi.",
        "jp": "今週末、家の近くの公園で夏祭りがあります。"
      },
      {
        "vi": "Chiều thứ Bảy có buổi hòa nhạc ở quảng trường trong công viên.",
        "jp": "土曜日の午後、公園の広場でコンサートがあります。"
      },
      {
        "vi": "Buổi tối còn có lễ hội đèn lồng ở trước ga.",
        "jp": "夜は駅前でちょうちん祭りもあります。"
      },
      {
        "vi": "Tôi muốn đi cùng gia đình, nghe nhạc và ăn đồ ăn ở các quầy hàng.",
        "jp": "家族と行って、音楽を聞いたり、屋台で食べたりしたいです。"
      }
    ],
    "number": 89,
    "meaning": "(sự kiện) được tổ chức/diễn ra tại (địa điểm)"
  },
  {
    "id": "37da3267-9a44-4710-9caf-f51a82091e6d",
    "pattern": "Mệnh đề quan hệ（V thể thường + N）",
    "title": "Cuốn album của mẹ",
    "titleJp": "母のアルバム",
    "vocab": [
      "アルバム: album",
      "若い（わかい）: trẻ",
      "働く（はたらく）: làm việc",
      "旅行（りょこう）: du lịch"
    ],
    "pairs": [
      {
        "vi": "Hôm qua mẹ cho tôi xem một cuốn album cũ.",
        "jp": "昨日、母が古いアルバムを見せてくれました。"
      },
      {
        "vi": "Đây là bức ảnh mẹ chụp khi còn trẻ.",
        "jp": "これは母が若いときに撮った写真です。"
      },
      {
        "vi": "Tòa nhà trong ảnh là công ty nơi mẹ tôi từng làm việc.",
        "jp": "写真の建物は母が働いていた会社です。"
      },
      {
        "vi": "Còn người đứng cạnh mẹ là người bạn đã cùng mẹ đi du lịch.",
        "jp": "母の隣にいる人は母と旅行に行った友達です。"
      }
    ],
    "number": 90,
    "meaning": "Đây là N mà~ (vật mà~／nơi mà~／người mà~) — mệnh đề quan hệ bổ nghĩa cho danh từ"
  },
  {
    "id": "fd25f09e-7c24-4b91-bdce-efe600004da5",
    "pattern": "V thể thường + N を・が…（mệnh đề phụ trong câu）",
    "title": "Món quà có ý nghĩa",
    "titleJp": "大切な贈り物",
    "vocab": [
      "手袋（てぶくろ）: găng tay",
      "編む（あむ）: đan",
      "大切（たいせつ）: quý",
      "思い出す（おもいだす）: nhớ lại"
    ],
    "pairs": [
      {
        "vi": "Mùa đông năm ngoái, bà đan cho tôi một đôi găng tay.",
        "jp": "去年の冬、祖母が手袋を編んでくれました。"
      },
      {
        "vi": "Mỗi sáng tôi đeo đôi găng tay bà đã đan khi đi làm.",
        "jp": "毎朝、祖母が編んでくれた手袋をして、仕事に行きます。"
      },
      {
        "vi": "Đôi găng tay tôi mua ở cửa hàng cũng ấm, nhưng đôi của bà còn ấm hơn.",
        "jp": "店で買った手袋も暖かいですが、祖母の手袋のほうが暖かいです。"
      },
      {
        "vi": "Mỗi khi đeo đôi găng tay ấy, tôi lại nhớ đến bà.",
        "jp": "その手袋をすると、祖母を思い出します。"
      }
    ],
    "number": 91,
    "meaning": "Sử dụng mệnh đề động từ làm thành phần phụ (tân ngữ/chủ ngữ) trong câu"
  },
  {
    "id": "ffcd4bbd-5a1f-4dce-afad-31291b3af94a",
    "pattern": "V thể thường + 時間・約束・用事・お金 がある・ない",
    "title": "Một ngày kín lịch",
    "titleJp": "予定がいっぱいの日",
    "vocab": [
      "約束（やくそく）: hẹn",
      "用事（ようじ）: việc",
      "銀行（ぎんこう）: ngân hàng",
      "時間（じかん）: thời gian"
    ],
    "pairs": [
      {
        "vi": "Ngày mai tôi có hẹn gặp bạn cũ lúc mười giờ.",
        "jp": "明日は十時に昔の友達と会う約束があります。"
      },
      {
        "vi": "Trước đó tôi có việc cần đến ngân hàng.",
        "jp": "その前に銀行へ行く用事があります。"
      },
      {
        "vi": "Vì buổi chiều phải làm việc nên tôi không có thời gian ăn trưa cùng bạn.",
        "jp": "午後は仕事がありますから、友達と昼ご飯を食べる時間がありません。"
      },
      {
        "vi": "Vì thế chúng tôi sẽ chỉ uống cà phê cùng nhau vào buổi sáng.",
        "jp": "ですから、朝、一緒にコーヒーだけ飲みます。"
      }
    ],
    "number": 92,
    "meaning": "Có／Không có thời gian, hẹn, việc, tiền để làm gì"
  },
  {
    "id": "6635c635-b17e-4e7f-bcda-7dd96f59d94b",
    "pattern": "V (thể thường)／Aい／Aな＋な／N＋の ＋とき",
    "title": "Kinh nghiệm khi đi xa",
    "titleJp": "遠くへ行くとき",
    "vocab": [
      "充電（じゅうでん）: sạc",
      "地図（ちず）: bản đồ",
      "住所（じゅうしょ）: địa chỉ",
      "駅員（えきいん）: nhân viên ga"
    ],
    "pairs": [
      {
        "vi": "Khi đi đến một nơi xa, tôi luôn sạc đầy điện thoại trước.",
        "jp": "遠くへ行くとき、いつも先に携帯電話を充電します。"
      },
      {
        "vi": "Khi đến nhà ga lạ, tôi xem bản đồ để tìm đường.",
        "jp": "知らない駅に着いたとき、地図を見て道を探します。"
      },
      {
        "jp": "道が分からないとき、駅員に聞きます。",
        "vi": "Khi không biết đường, tôi hỏi nhân viên nhà ga."
      },
      {
        "vi": "Khi đi du lịch, tôi cũng ghi địa chỉ khách sạn vào sổ tay.",
        "jp": "旅行のとき、ホテルの住所もノートに書きます。"
      }
    ],
    "number": 93,
    "meaning": "Khi/lúc ~; động từ trước とき có thể ở dạng không quá khứ hoặc quá khứ tùy quan hệ thời điểm."
  },
  {
    "id": "ab09cdb2-49bd-46eb-89bb-6c3f0a23090d",
    "pattern": "V る + と",
    "title": "Con đường quen thuộc vào mùa xuân",
    "titleJp": "春の散歩道",
    "vocab": [
      "春（はる）: xuân",
      "桜（さくら）: anh đào",
      "咲く（さく）: nở",
      "花びら（はなびら）: cánh hoa"
    ],
    "pairs": [
      {
        "vi": "Có một hàng cây anh đào dọc con sông gần nhà tôi.",
        "jp": "家の近くの川に桜の木が並んでいます。"
      },
      {
        "vi": "Cứ đến mùa xuân, hoa anh đào lại nở.",
        "jp": "春になると、桜が咲きます。"
      },
      {
        "vi": "Khi gió thổi, những cánh hoa rơi xuống mặt sông.",
        "jp": "風が吹くと、花びらが川に落ちます。"
      },
      {
        "vi": "Cứ nhìn phong cảnh đó, tôi lại muốn đi dạo lâu hơn một chút.",
        "jp": "その景色を見ると、もう少し散歩したくなります。"
      }
    ],
    "number": 94,
    "meaning": "Hễ... thì sẽ... (chỉ sự thật hiển nhiên, quy luật tự nhiên)"
  },
  {
    "id": "f45c30bb-e64d-4891-8eb8-db1f89059776",
    "pattern": "N（Địa điểm）を V（di chuyển）",
    "title": "Đường đến quán cà phê bí mật",
    "titleJp": "小さな喫茶店への道",
    "vocab": [
      "橋（はし）: cầu",
      "渡る（わたる）: qua",
      "角（かど）: góc phố",
      "曲がる（まがる）: rẽ"
    ],
    "pairs": [
      {
        "jp": "駅の東口を出ると、小さな道があります。",
        "vi": "Khi ra khỏi cửa phía đông của nhà ga, bạn sẽ thấy một con đường nhỏ."
      },
      {
        "vi": "Đi dọc con đường đó rồi qua một cây cầu.",
        "jp": "その道を歩いて、小さな橋を渡ります。"
      },
      {
        "vi": "Sau khi đi qua công viên, rẽ phải ở góc phố đầu tiên.",
        "jp": "公園を通って、最初の角を右に曲がります。"
      },
      {
        "vi": "Ngay bên trái có một quán cà phê nhỏ. Đó là nơi tôi thích nhất.",
        "jp": "すぐ左に小さな喫茶店があります。私の一番好きな場所です。"
      }
    ],
    "number": 95,
    "meaning": "Di chuyển qua／ngang qua N (địa điểm)"
  },
  {
    "id": "d8e03326-cb7f-4b78-a5ea-df3dacd9a1d1",
    "pattern": "V て + あげます／もらいます／くれます",
    "title": "Giúp đỡ nhau ở công ty",
    "titleJp": "職場で助け合う",
    "vocab": [
      "同僚（どうりょう）: đồng nghiệp",
      "書類（しょるい）: giấy tờ",
      "直す（なおす）: sửa",
      "教える（おしえる）: chỉ"
    ],
    "pairs": [
      {
        "vi": "Hôm qua một đồng nghiệp người Nhật giúp tôi đọc tài liệu khó.",
        "jp": "昨日、日本人の同僚が難しい資料を読んでくれました。"
      },
      {
        "vi": "Tôi còn nhờ anh ấy sửa lỗi tiếng Nhật trong thư của mình.",
        "jp": "メールの日本語も直してもらいました。"
      },
      {
        "jp": "今日、同僚はベトナム人のお客さんの名前を書かなければなりません。",
        "vi": "Hôm nay, đồng nghiệp ấy phải viết tên của một khách hàng người Việt Nam."
      },
      {
        "jp": "今度は私が名前を書いて、読み方を教えてあげます。",
        "vi": "Lần này tôi sẽ viết tên và giúp đồng nghiệp biết cách đọc."
      }
    ],
    "number": 96,
    "meaning": "Làm gì cho ai／Được ai làm gì cho／Ai đó làm gì cho mình"
  },
  {
    "id": "ab56745a-392b-4b37-9ab7-a535dee13c03",
    "pattern": "Vたら／Aい→かったら／Aな・N→だったら",
    "title": "Chuyến đi ngắm lá đỏ",
    "titleJp": "紅葉を見に行く計画",
    "vocab": [
      "紅葉（こうよう）: lá đỏ",
      "晴れる（はれる）: trời quang",
      "美術館（びじゅつかん）: bảo tàng mỹ thuật",
      "寄る（よる）: ghé"
    ],
    "pairs": [
      {
        "vi": "Ngày mai nếu trời đẹp, tôi sẽ đi ngắm lá đỏ cùng bạn.",
        "jp": "明日晴れたら、友達と紅葉を見に行きます。"
      },
      {
        "vi": "Nếu trời mưa, chúng tôi sẽ đến bảo tàng mỹ thuật thay vào đó.",
        "jp": "雨だったら、代わりに美術館へ行きます。"
      },
      {
        "vi": "Sau khi ăn sáng xong, tôi sẽ gọi điện để quyết định nơi gặp.",
        "jp": "朝ご飯を食べたら、電話して会う場所を決めます。"
      },
      {
        "vi": "Nếu có thời gian vào buổi chiều, chúng tôi muốn ghé một quán cà phê.",
        "jp": "午後、時間があったら、喫茶店にも寄りたいです。"
      }
    ],
    "number": 97,
    "meaning": "Nếu ~ hoặc sau khi ~; phủ định dùng dạng なかったら tương ứng."
  },
  {
    "id": "3804a4e0-f248-45c0-b4dc-0ea4546f862d",
    "pattern": "Vて／Aい→くて／Aな・N→で＋も",
    "title": "Mười phút mỗi ngày",
    "titleJp": "毎日十分の勉強",
    "vocab": [
      "忙しい（いそがしい）: bận",
      "続ける（つづける）: duy trì",
      "無理（むり）: quá sức",
      "習慣（しゅうかん）: thói quen"
    ],
    "pairs": [
      {
        "vi": "Trước đây tôi thường bỏ học tiếng Nhật vào những ngày bận rộn.",
        "jp": "前は忙しい日に日本語の勉強をしませんでした。"
      },
      {
        "vi": "Bây giờ dù công việc bận đến đâu, tôi vẫn đọc sách tiếng Nhật ít nhất mười phút.",
        "jp": "今はいくら仕事が忙しくても、十分は日本語の本を読みます。"
      },
      {
        "vi": "Dù gặp những từ không hiểu, tôi vẫn đọc đến cuối đoạn văn.",
        "jp": "分からない言葉があっても、文の最後まで読みます。"
      },
      {
        "vi": "Tôi muốn duy trì thói quen này mỗi ngày mà không làm bản thân quá sức.",
        "jp": "無理をしないで、この習慣を毎日続けたいです。"
      }
    ],
    "number": 98,
    "meaning": "Dù ~ vẫn ~; いくら…ても nhấn mạnh mức độ."
  }
];
export function findN5TranslationLesson(id: string, pattern: string) {
  return n5TranslationLessons.find((lesson) => lesson.id === id) ??
    n5TranslationLessons.find((lesson) => lesson.pattern === pattern);
}
