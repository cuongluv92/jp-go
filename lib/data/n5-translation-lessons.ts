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
    "title": "Bạn cùng lớp",
    "titleJp": "クラスメート",
    "vocab": [
      "学生（がくせい）: học sinh",
      "先生（せんせい）: giáo viên",
      "会社員（かいしゃいん）: nhân viên công ty",
      "日本人（にほんじん）: người Nhật"
    ],
    "pairs": [
      {
        "vi": "Tôi là học sinh.",
        "jp": "私は学生です。"
      },
      {
        "vi": "Anh Tanaka là giáo viên.",
        "jp": "田中さんは先生です。"
      },
      {
        "vi": "Anh Minh không phải là giáo viên.",
        "jp": "ミンさんは先生ではありません。"
      },
      {
        "vi": "Anh Minh là nhân viên công ty phải không?",
        "jp": "ミンさんは会社員ですか。"
      }
    ],
    "number": 1,
    "meaning": "Câu khẳng định/phủ định/nghi vấn: A là B"
  },
  {
    "id": "dfbf0679-9db0-4a0b-bade-632a8594c013",
    "pattern": "N も",
    "title": "Gia đình tôi",
    "titleJp": "私の家族",
    "vocab": [
      "父（ちち）: bố tôi",
      "母（はは）: mẹ tôi",
      "兄（あに）: anh trai tôi",
      "会社員（かいしゃいん）: nhân viên công ty"
    ],
    "pairs": [
      {
        "vi": "Bố tôi là nhân viên công ty.",
        "jp": "父は会社員です。"
      },
      {
        "vi": "Mẹ tôi cũng là nhân viên công ty.",
        "jp": "母も会社員です。"
      },
      {
        "vi": "Anh trai tôi là sinh viên.",
        "jp": "兄は学生です。"
      },
      {
        "vi": "Tôi cũng là sinh viên.",
        "jp": "私も学生です。"
      }
    ],
    "number": 2,
    "meaning": "Trợ từ も: Cũng..."
  },
  {
    "id": "98800b21-96eb-4682-828b-8db11d879000",
    "pattern": "これ／それ／あれ",
    "title": "Đồ vật trong lớp",
    "titleJp": "教室の物",
    "vocab": [
      "教室（きょうしつ）: lớp học",
      "辞書（じしょ）: từ điển",
      "時計（とけい）: đồng hồ",
      "鉛筆（えんぴつ）: bút chì"
    ],
    "pairs": [
      {
        "vi": "Đây là từ điển.",
        "jp": "これは辞書です。"
      },
      {
        "vi": "Đó là bút chì.",
        "jp": "それは鉛筆です。"
      },
      {
        "vi": "Kia là đồng hồ.",
        "jp": "あれは時計です。"
      },
      {
        "vi": "Kia là đồng hồ phải không?",
        "jp": "あれは時計ですか。"
      }
    ],
    "number": 3,
    "meaning": "Đây là／Đó là／Kia là (đại từ chỉ thị sự vật, đứng độc lập)"
  },
  {
    "id": "026071bb-2c28-435b-816f-746c37da691f",
    "pattern": "この／その／あの + N",
    "title": "Ba chiếc túi",
    "titleJp": "三つのかばん",
    "vocab": [
      "かばん: túi",
      "赤い（あかい）: màu đỏ",
      "黒い（くろい）: màu đen",
      "白い（しろい）: màu trắng",
      "新しい（あたらしい）: mới"
    ],
    "pairs": [
      {
        "vi": "Chiếc túi này màu đỏ.",
        "jp": "このかばんは赤いです。"
      },
      {
        "vi": "Chiếc túi đó màu đen.",
        "jp": "そのかばんは黒いです。"
      },
      {
        "vi": "Chiếc túi kia màu trắng.",
        "jp": "あのかばんは白いです。"
      },
      {
        "vi": "Chiếc túi này mới.",
        "jp": "このかばんは新しいです。"
      }
    ],
    "number": 4,
    "meaning": "Danh từ + Này／Đó／Kia (đại từ chỉ định đứng trước danh từ)"
  },
  {
    "id": "f5dcc24f-98aa-4fe4-9715-9a5340634c1d",
    "pattern": "N1 の N2",
    "title": "Góc học tập",
    "titleJp": "勉強の場所",
    "vocab": [
      "本（ほん）: sách",
      "日本語（にほんご）: tiếng Nhật",
      "妹（いもうと）: em gái",
      "机（つくえ）: bàn"
    ],
    "pairs": [
      {
        "vi": "Đây là bàn của tôi.",
        "jp": "これは私の机です。"
      },
      {
        "vi": "Đó là sách tiếng Nhật.",
        "jp": "それは日本語の本です。"
      },
      {
        "vi": "Kia là bàn của em gái tôi.",
        "jp": "あれは妹の机です。"
      },
      {
        "vi": "Chiếc túi đó cũng là của em gái tôi.",
        "jp": "そのかばんも妹のです。"
      }
    ],
    "number": 5,
    "meaning": "Trợ từ の: ①Của (sở hữu), ②Chỉ nội dung/chủ đề của danh từ đứng sau の"
  },
  {
    "id": "7b0fb54a-a3e2-4f60-acc9-737f197ee64e",
    "pattern": "ここ／そこ／あそこ・こちら／そちら／あちら",
    "title": "Tham quan trường",
    "titleJp": "学校の案内",
    "vocab": [
      "学校（がっこう）: trường",
      "教室（きょうしつ）: lớp",
      "図書室（としょしつ）: phòng đọc sách",
      "事務室（じむしつ）: văn phòng"
    ],
    "pairs": [
      {
        "vi": "Đây là lớp học.",
        "jp": "ここは教室です。"
      },
      {
        "vi": "Đó là phòng đọc sách.",
        "jp": "そこは図書室です。"
      },
      {
        "vi": "Kia là nhà vệ sinh.",
        "jp": "あそこはトイレです。"
      },
      {
        "vi": "Còn đây là văn phòng (cách nói lịch sự).",
        "jp": "こちらは事務室です。"
      }
    ],
    "number": 6,
    "meaning": "Giới thiệu về địa điểm: Ở đây／Ở đó／Ở kia"
  },
  {
    "id": "b01bb0c7-ca5b-4bd6-934a-7c59d9e3646b",
    "pattern": "N は どこ／どちらですか",
    "title": "Tìm phòng học",
    "titleJp": "教室はどこ",
    "vocab": [
      "教室（きょうしつ）: lớp học",
      "先生（せんせい）: giáo viên",
      "二階（にかい）: tầng hai",
      "受付（うけつけ）: quầy tiếp tân"
    ],
    "pairs": [
      {
        "vi": "Xin hỏi, quầy tiếp tân ở đâu ạ?",
        "jp": "すみません、受付はどちらですか。"
      },
      {
        "vi": "Ở đây ạ.",
        "jp": "こちらです。"
      },
      {
        "vi": "Lớp học ở đâu?",
        "jp": "教室はどこですか。"
      },
      {
        "vi": "Ở tầng hai.",
        "jp": "二階です。"
      }
    ],
    "number": 7,
    "meaning": "Hỏi ai／cái gì／con gì ở đâu"
  },
  {
    "id": "629dfc1d-58a2-424d-be37-dfa8351e5508",
    "pattern": "学校／お国／会社 は どこ／どちらですか",
    "title": "Lần đầu gặp mặt",
    "titleJp": "初めまして",
    "vocab": [
      "お国（おくに）: đất nước của bạn",
      "会社（かいしゃ）: công ty",
      "学校（がっこう）: trường",
      "日本（にほん）: Nhật Bản"
    ],
    "pairs": [
      {
        "vi": "Xin hỏi, anh đến từ nước nào ạ?",
        "jp": "お国はどちらですか。"
      },
      {
        "vi": "Tôi đến từ Việt Nam.",
        "jp": "ベトナムです。"
      },
      {
        "vi": "Anh làm ở công ty nào ạ?",
        "jp": "会社はどちらですか。"
      },
      {
        "vi": "Tôi làm ở công ty ABC.",
        "jp": "ABCです。"
      }
    ],
    "number": 8,
    "meaning": "Hỏi về trường học／quốc tịch／công ty"
  },
  {
    "id": "cbc3d331-13ca-455d-848e-3aaf45632a6d",
    "pattern": "N は いくらですか",
    "title": "Mua đồ dùng học tập",
    "titleJp": "文房具の買い物",
    "vocab": [
      "ノート: vở",
      "消しゴム（けしゴム）: tẩy",
      "円（えん）: yên",
      "百（ひゃく）: một trăm"
    ],
    "pairs": [
      {
        "vi": "Quyển vở này giá bao nhiêu?",
        "jp": "このノートはいくらですか。"
      },
      {
        "vi": "Giá 200 yên.",
        "jp": "二百円です。"
      },
      {
        "vi": "Cục tẩy kia giá bao nhiêu?",
        "jp": "あの消しゴムはいくらですか。"
      },
      {
        "vi": "Cục tẩy đó giá 100 yên.",
        "jp": "あの消しゴムは百円です。"
      }
    ],
    "number": 9,
    "meaning": "Hỏi giá: ~ bao nhiêu tiền"
  },
  {
    "id": "46b6594c-6fb4-43c6-8897-49ab5d703528",
    "pattern": "Tính từ đuôi い (Aい)",
    "title": "Bữa trưa ở quán",
    "titleJp": "昼ご飯",
    "vocab": [
      "店（みせ）: quán",
      "安い（やすい）: rẻ",
      "おいしい: ngon",
      "辛い（からい）: cay",
      "大きい（おおきい）: to"
    ],
    "pairs": [
      {
        "vi": "Quán này không lớn lắm.",
        "jp": "この店はあまり大きくないです。"
      },
      {
        "vi": "Cơm cà ri ở đây ngon.",
        "jp": "この店のカレーはおいしいです。"
      },
      {
        "vi": "Cơm cà ri không cay lắm.",
        "jp": "カレーはあまり辛くないです。"
      },
      {
        "vi": "Đây là một quán rẻ.",
        "jp": "ここは安い店です。"
      }
    ],
    "number": 10,
    "meaning": "Tính từ có đuôi tận cùng là い"
  },
  {
    "id": "a7c45010-b0a8-4e13-9361-31768e4a7bd9",
    "pattern": "Tính từ đuôi な (Aな)",
    "title": "Công viên gần nhà",
    "titleJp": "家の近くの公園",
    "vocab": [
      "公園（こうえん）: công viên",
      "静か（しずか）: yên tĩnh",
      "きれい: đẹp/sạch",
      "有名（ゆうめい）: nổi tiếng",
      "近く（ちかく）: gần"
    ],
    "pairs": [
      {
        "vi": "Đây là công viên gần nhà tôi.",
        "jp": "ここは私の家の近くの公園です。"
      },
      {
        "vi": "Đó là một công viên yên tĩnh.",
        "jp": "静かな公園です。"
      },
      {
        "vi": "Công viên rất đẹp.",
        "jp": "公園はとてもきれいです。"
      },
      {
        "vi": "Nhưng nó không nổi tiếng.",
        "jp": "でも、有名ではありません。"
      }
    ],
    "number": 11,
    "meaning": "Tính từ có đuôi tận cùng là な"
  },
  {
    "id": "3fe1c8c3-c46f-4a3b-a577-b8ff116c9617",
    "pattern": "今 ～時～分です",
    "title": "Buổi sáng ở nhà",
    "titleJp": "朝の時間",
    "vocab": [
      "今（いま）: bây giờ",
      "時（じ）: giờ",
      "分（ふん・ぷん）: phút",
      "朝（あさ）: sáng"
    ],
    "pairs": [
      {
        "vi": "Bây giờ là 7 giờ.",
        "jp": "今、七時です。"
      },
      {
        "vi": "Bây giờ là 7 giờ 15 phút.",
        "jp": "今、七時十五分です。"
      },
      {
        "vi": "Bây giờ là mấy giờ rồi?",
        "jp": "今、何時ですか。"
      },
      {
        "vi": "Bây giờ là 8 giờ rưỡi.",
        "jp": "今、八時半です。"
      }
    ],
    "number": 12,
    "meaning": "Nói/hỏi giờ hiện tại: Bây giờ là ...giờ...phút"
  },
  {
    "id": "57dc0af9-fcde-430e-abe4-f3aef7bcce27",
    "pattern": "N(thứ) は ～曜日です",
    "title": "Lịch trong tuần",
    "titleJp": "一週間",
    "vocab": [
      "今日（きょう）: hôm nay",
      "明日（あした）: ngày mai",
      "昨日（きのう）: hôm qua",
      "休み（やすみ）: ngày nghỉ"
    ],
    "pairs": [
      {
        "vi": "Hôm nay là thứ Sáu.",
        "jp": "今日は金曜日です。"
      },
      {
        "vi": "Ngày mai là thứ Bảy.",
        "jp": "明日は土曜日です。"
      },
      {
        "vi": "Ngày kia là Chủ nhật.",
        "jp": "あさっては日曜日です。"
      },
      {
        "vi": "Ngày nghỉ của tôi là Chủ nhật.",
        "jp": "私の休みは日曜日です。"
      }
    ],
    "number": 13,
    "meaning": "Nói/hỏi thứ trong tuần"
  },
  {
    "id": "1a9743c4-3fc3-4410-9acf-935b790ccd34",
    "pattern": "動詞ます形（現在・過去）",
    "title": "Hai ngày của tôi",
    "titleJp": "昨日と今日",
    "vocab": [
      "起きる（おきる）: thức dậy",
      "寝る（ねる）: ngủ",
      "働く（はたらく）: làm việc",
      "休む（やすむ）: nghỉ"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi thức dậy lúc 6 giờ.",
        "jp": "昨日は六時に起きました。"
      },
      {
        "vi": "Hôm qua tôi không làm việc.",
        "jp": "昨日は働きませんでした。"
      },
      {
        "vi": "Hôm nay tôi làm việc.",
        "jp": "今日は働きます。"
      },
      {
        "vi": "Ngày mai tôi không làm việc.",
        "jp": "明日は働きません。"
      }
    ],
    "number": 14,
    "meaning": "Thì hiện tại/tương lai và quá khứ của động từ dạng ます"
  },
  {
    "id": "98416a06-995f-4ef8-b1fd-026aa40d6abd",
    "pattern": "何時に Vますか",
    "title": "Thời gian biểu",
    "titleJp": "一日の時間",
    "vocab": [
      "朝（あさ）: sáng",
      "起きる（おきる）: thức dậy",
      "寝る（ねる）: ngủ",
      "勉強する（べんきょうする）: học"
    ],
    "pairs": [
      {
        "vi": "Buổi sáng bạn thức dậy lúc mấy giờ?",
        "jp": "朝、何時に起きますか。"
      },
      {
        "vi": "Tôi thức dậy lúc 6 giờ.",
        "jp": "六時に起きます。"
      },
      {
        "vi": "Tôi học lúc 8 giờ tối.",
        "jp": "夜八時に勉強します。"
      },
      {
        "vi": "Tôi ngủ lúc 11 giờ.",
        "jp": "十一時に寝ます。"
      }
    ],
    "number": 15,
    "meaning": "Làm gì vào lúc mấy giờ"
  },
  {
    "id": "c3ef7665-38bb-4b7c-83e5-a5c51cef1cd6",
    "pattern": "何時から何時まで／何曜日から何曜日まで",
    "title": "Lịch làm việc",
    "titleJp": "仕事の時間",
    "vocab": [
      "働く（はたらく）: làm việc",
      "昼休み（ひるやすみ）: nghỉ trưa",
      "月曜日（げつようび）: thứ Hai",
      "金曜日（きんようび）: thứ Sáu"
    ],
    "pairs": [
      {
        "vi": "Tôi làm việc từ thứ Hai đến thứ Sáu.",
        "jp": "月曜日から金曜日まで働きます。"
      },
      {
        "vi": "Tôi làm việc từ 9 giờ đến 5 giờ.",
        "jp": "九時から五時まで働きます。"
      },
      {
        "vi": "Giờ nghỉ trưa từ 12 giờ đến 1 giờ.",
        "jp": "昼休みは十二時から一時までです。"
      },
      {
        "vi": "Thứ Bảy và Chủ nhật là ngày nghỉ.",
        "jp": "土曜日と日曜日は休みです。"
      }
    ],
    "number": 16,
    "meaning": "Từ mấy giờ đến mấy giờ／Từ thứ mấy đến thứ mấy"
  },
  {
    "id": "2b3c8291-13bd-434d-a92b-3dbfa33f4fa3",
    "pattern": "N は何年／何月／何日ですか",
    "title": "Ngày sinh nhật",
    "titleJp": "誕生日",
    "vocab": [
      "誕生日（たんじょうび）: sinh nhật",
      "月（がつ）: tháng",
      "日（にち）: ngày",
      "父（ちち）: bố tôi"
    ],
    "pairs": [
      {
        "vi": "Sinh nhật của bạn là ngày mấy tháng mấy?",
        "jp": "誕生日は何月何日ですか。"
      },
      {
        "vi": "Sinh nhật của tôi là ngày 10 tháng 5.",
        "jp": "私の誕生日は五月十日です。"
      },
      {
        "vi": "Sinh nhật của bố tôi là ngày 3 tháng 6.",
        "jp": "父の誕生日は六月三日です。"
      },
      {
        "vi": "Hôm nay là ngày 10 tháng 5.",
        "jp": "今日は五月十日です。"
      }
    ],
    "number": 17,
    "meaning": "Hỏi năm／tháng／ngày bao nhiêu"
  },
  {
    "id": "2c69e6c2-7c84-4530-9d68-3396cb7c6d5c",
    "pattern": "(Địa điểm) へ(に) + 行きます／来ます／帰ります",
    "title": "Chuyến đi cuối tuần",
    "titleJp": "週末のお出かけ",
    "vocab": [
      "駅（えき）: ga",
      "行く（いく）: đi",
      "来る（くる）: đến",
      "帰る（かえる）: về"
    ],
    "pairs": [
      {
        "vi": "Thứ Bảy tôi đi Tokyo.",
        "jp": "土曜日に東京へ行きます。"
      },
      {
        "vi": "Bạn tôi cũng đến Tokyo.",
        "jp": "友達も東京へ来ます。"
      },
      {
        "vi": "Chủ nhật tôi đi Yokohama.",
        "jp": "日曜日に横浜へ行きます。"
      },
      {
        "vi": "Tối Chủ nhật tôi về nhà.",
        "jp": "日曜日の夜、家に帰ります。"
      }
    ],
    "number": 18,
    "meaning": "Đi đâu／Đến đâu／Về đâu"
  },
  {
    "id": "001cd48a-2590-4a3c-9bf7-5b84ad1c356f",
    "pattern": "どこ(へ)もいきません",
    "title": "Ngày nghỉ ở nhà",
    "titleJp": "家で休む日",
    "vocab": [
      "日曜日（にちようび）: Chủ nhật",
      "どこも: không nơi nào (với phủ định)",
      "行く（いく）: đi",
      "家（いえ）: nhà"
    ],
    "pairs": [
      {
        "vi": "Ngày mai là Chủ nhật.",
        "jp": "明日は日曜日です。"
      },
      {
        "vi": "Ngày mai bạn đi đâu?",
        "jp": "明日、どこへ行きますか。"
      },
      {
        "vi": "Tôi không đi đâu cả.",
        "jp": "どこへも行きません。"
      },
      {
        "vi": "Hôm qua tôi cũng không đi đâu cả.",
        "jp": "昨日もどこへも行きませんでした。"
      }
    ],
    "number": 19,
    "meaning": "Không đi đâu cả"
  },
  {
    "id": "4f4df88e-135b-448b-bc56-9738de140aa7",
    "pattern": "なにで／どうやって [V di chuyển] か",
    "title": "Đi đến trường",
    "titleJp": "学校への行き方",
    "vocab": [
      "電車（でんしゃ）: tàu điện",
      "バス: xe buýt",
      "自転車（じてんしゃ）: xe đạp",
      "歩く（あるく）: đi bộ"
    ],
    "pairs": [
      {
        "vi": "Bạn đi đến trường bằng gì?",
        "jp": "何で学校へ行きますか。"
      },
      {
        "vi": "Tôi đi đến trường bằng tàu điện.",
        "jp": "電車で学校へ行きます。"
      },
      {
        "vi": "Em trai tôi đi bằng xe đạp.",
        "jp": "弟は自転車で行きます。"
      },
      {
        "vi": "Hôm nay tôi về nhà bằng xe buýt.",
        "jp": "今日はバスで家に帰ります。"
      }
    ],
    "number": 20,
    "meaning": "Hỏi đi bằng phương tiện gì"
  },
  {
    "id": "91129479-6604-4375-83c5-3eae5e34ece4",
    "pattern": "N(chỉ người) と Vます",
    "title": "Cuối tuần cùng gia đình",
    "titleJp": "家族と週末",
    "vocab": [
      "家族（かぞく）: gia đình",
      "母（はは）: mẹ tôi",
      "友達（ともだち）: bạn",
      "公園（こうえん）: công viên"
    ],
    "pairs": [
      {
        "vi": "Thứ Bảy tôi đi siêu thị cùng mẹ.",
        "jp": "土曜日に母とスーパーへ行きます。"
      },
      {
        "vi": "Chủ nhật tôi đi công viên cùng bạn.",
        "jp": "日曜日に友達と公園へ行きます。"
      },
      {
        "vi": "Buổi tối tôi ăn cơm cùng gia đình.",
        "jp": "夜、家族とご飯を食べます。"
      },
      {
        "vi": "Sau đó tôi về nhà cùng mẹ.",
        "jp": "そのあと、母と家に帰ります。"
      }
    ],
    "number": 21,
    "meaning": "Làm gì cùng ai"
  },
  {
    "id": "eda5d119-e29d-44da-bb6e-8740efa60164",
    "pattern": "N を Vます",
    "title": "Một buổi sáng",
    "titleJp": "朝の生活",
    "vocab": [
      "朝ご飯（あさごはん）: bữa sáng",
      "飲む（のむ）: uống",
      "読む（よむ）: đọc",
      "新聞（しんぶん）: báo"
    ],
    "pairs": [
      {
        "vi": "Tôi ăn sáng.",
        "jp": "朝ご飯を食べます。"
      },
      {
        "vi": "Tôi uống nước.",
        "jp": "水を飲みます。"
      },
      {
        "vi": "Tôi đọc báo.",
        "jp": "新聞を読みます。"
      },
      {
        "vi": "Sau đó tôi học tiếng Nhật.",
        "jp": "そのあと、日本語を勉強します。"
      }
    ],
    "number": 22,
    "meaning": "Làm việc gì (tân ngữ trực tiếp)"
  },
  {
    "id": "e23ab7b6-8f7f-4dea-b8f0-2c7768c3b0fe",
    "pattern": "なにも Vません",
    "title": "Ngày nghỉ yên tĩnh",
    "titleJp": "静かな休み",
    "vocab": [
      "何も（なにも）: không gì (với phủ định)",
      "食べる（たべる）: ăn",
      "買う（かう）: mua",
      "する: làm"
    ],
    "pairs": [
      {
        "vi": "Sáng nay tôi không ăn gì cả.",
        "jp": "今朝は何も食べませんでした。"
      },
      {
        "vi": "Tôi cũng không uống gì cả.",
        "jp": "何も飲みませんでした。"
      },
      {
        "vi": "Ở cửa hàng tôi không mua gì cả.",
        "jp": "店で何も買いませんでした。"
      },
      {
        "vi": "Buổi chiều tôi không làm gì cả.",
        "jp": "午後は何もしませんでした。"
      }
    ],
    "number": 23,
    "meaning": "Không làm gì cả"
  },
  {
    "id": "cab5f045-b9c2-4682-8284-87e794e23f2b",
    "pattern": "どこで N を Vます",
    "title": "Một ngày đi học",
    "titleJp": "学校の一日",
    "vocab": [
      "図書館（としょかん）: thư viện",
      "教室（きょうしつ）: lớp",
      "食堂（しょくどう）: nhà ăn",
      "読む（よむ）: đọc"
    ],
    "pairs": [
      {
        "vi": "Bạn học tiếng Nhật ở đâu?",
        "jp": "どこで日本語を勉強しますか。"
      },
      {
        "vi": "Tôi học ở lớp.",
        "jp": "教室で勉強します。"
      },
      {
        "vi": "Tôi ăn trưa ở nhà ăn.",
        "jp": "食堂で昼ご飯を食べます。"
      },
      {
        "vi": "Tôi đọc sách ở thư viện.",
        "jp": "図書館で本を読みます。"
      }
    ],
    "number": 24,
    "meaning": "Làm gì ở đâu"
  },
  {
    "id": "cce07fee-8266-4245-a1e6-e7d06243dce7",
    "pattern": "いっしょに Vませんか",
    "title": "Rủ bạn đi chơi",
    "titleJp": "友達を誘う",
    "vocab": [
      "一緒に（いっしょに）: cùng",
      "映画（えいが）: phim",
      "見る（みる）: xem",
      "昼ご飯（ひるごはん）: bữa trưa"
    ],
    "pairs": [
      {
        "vi": "Ngày mai là ngày nghỉ.",
        "jp": "明日は休みです。"
      },
      {
        "vi": "Bạn đi xem phim cùng tôi nhé?",
        "jp": "一緒に映画を見ませんか。"
      },
      {
        "vi": "Bạn ăn trưa cùng tôi nhé?",
        "jp": "一緒に昼ご飯を食べませんか。"
      },
      {
        "vi": "Vâng, được đấy.",
        "jp": "ええ、いいですね。"
      }
    ],
    "number": 25,
    "meaning": "Cùng làm gì với mình chứ? (lời mời/rủ rê)"
  },
  {
    "id": "3ae34551-3ee1-4435-8125-5d4ba7f43638",
    "pattern": "V ましょう",
    "title": "Hẹn ở ga",
    "titleJp": "駅で会う",
    "vocab": [
      "会う（あう）: gặp",
      "駅（えき）: ga",
      "待つ（まつ）: đợi",
      "喫茶店（きっさてん）: quán cà phê"
    ],
    "pairs": [
      {
        "vi": "Ngày mai gặp nhau ở ga nhé.",
        "jp": "明日、駅で会いましょう。"
      },
      {
        "vi": "Gặp lúc 10 giờ nhé.",
        "jp": "十時に会いましょう。"
      },
      {
        "vi": "Cùng đi đến quán cà phê nhé.",
        "jp": "一緒に喫茶店へ行きましょう。"
      },
      {
        "vi": "Cùng uống cà phê nhé.",
        "jp": "コーヒーを飲みましょう。"
      }
    ],
    "number": 26,
    "meaning": "Làm ... thôi! (đề nghị/rủ rê hành động chung)"
  },
  {
    "id": "81376f13-09a6-4639-a56e-f2e6308ce094",
    "pattern": "なにで Vますか（N で + V ます）",
    "title": "Viết thư",
    "titleJp": "手紙を書く",
    "vocab": [
      "手紙（てがみ）: thư",
      "書く（かく）: viết",
      "ペン: bút",
      "はさみ: kéo",
      "切る（きる）: cắt"
    ],
    "pairs": [
      {
        "vi": "Tôi viết thư bằng bút.",
        "jp": "ペンで手紙を書きます。"
      },
      {
        "vi": "Tôi cắt giấy bằng kéo.",
        "jp": "はさみで紙を切ります。"
      },
      {
        "vi": "Bạn viết tên bằng gì?",
        "jp": "何で名前を書きますか。"
      },
      {
        "vi": "Tôi viết bằng bút chì.",
        "jp": "鉛筆で書きます。"
      }
    ],
    "number": 27,
    "meaning": "Làm việc gì bằng phương tiện/công cụ gì"
  },
  {
    "id": "8d93317a-9bd3-4b30-b3c6-3f4e9c002338",
    "pattern": "（Từ/Câu）は～語で何ですか",
    "title": "Trong lớp tiếng Nhật",
    "titleJp": "日本語の教室",
    "vocab": [
      "英語（えいご）: tiếng Anh",
      "日本語（にほんご）: tiếng Nhật",
      "ベトナム語（ご）: tiếng Việt",
      "猫（ねこ）: mèo"
    ],
    "pairs": [
      {
        "vi": "Trong tiếng Nhật, “cat” là gì?",
        "jp": "「cat」は日本語で何ですか。"
      },
      {
        "vi": "Là “neko”.",
        "jp": "「ねこ」です。"
      },
      {
        "vi": "Trong tiếng Anh, “inu” là gì?",
        "jp": "「いぬ」は英語で何ですか。"
      },
      {
        "vi": "Là “dog”.",
        "jp": "「dog」です。"
      }
    ],
    "number": 28,
    "meaning": "\"Từ/câu\" trong tiếng ~ là gì?"
  },
  {
    "id": "16c1bb6a-98b1-43e7-a0b3-807a149a29cb",
    "pattern": "だれに 何を Vますか（N1 に N2 を Vます）",
    "title": "Quà cho gia đình",
    "titleJp": "家族へのプレゼント",
    "vocab": [
      "あげる: cho/tặng",
      "送る（おくる）: gửi",
      "教える（おしえる）: dạy",
      "花（はな）: hoa"
    ],
    "pairs": [
      {
        "vi": "Tôi tặng hoa cho mẹ.",
        "jp": "母に花をあげます。"
      },
      {
        "vi": "Tôi tặng sách cho em gái.",
        "jp": "妹に本をあげます。"
      },
      {
        "vi": "Tôi gửi thư cho bố.",
        "jp": "父に手紙を送ります。"
      },
      {
        "vi": "Tôi dạy em gái tiếng Nhật.",
        "jp": "妹に日本語を教えます。"
      }
    ],
    "number": 29,
    "meaning": "Làm gì cho ai (trao/gửi/dạy cho ai cái gì)"
  },
  {
    "id": "858e0712-db92-42be-88c9-9fa28bd4d541",
    "pattern": "だれに（から）何を Vますか（nhận）",
    "title": "Quà sinh nhật",
    "titleJp": "誕生日のプレゼント",
    "vocab": [
      "もらう: nhận",
      "習う（ならう）: học từ ai",
      "父（ちち）: bố tôi",
      "時計（とけい）: đồng hồ"
    ],
    "pairs": [
      {
        "vi": "Hôm qua là sinh nhật tôi.",
        "jp": "昨日は私の誕生日でした。"
      },
      {
        "vi": "Tôi nhận đồng hồ từ bố.",
        "jp": "父から時計をもらいました。"
      },
      {
        "vi": "Tôi nhận sách từ bạn.",
        "jp": "友達に本をもらいました。"
      },
      {
        "vi": "Tôi học tiếng Nhật từ giáo viên.",
        "jp": "先生に日本語を習います。"
      }
    ],
    "number": 30,
    "meaning": "Ai đó làm gì cho mình / nhận cái gì từ ai"
  },
  {
    "id": "d872d7b8-f56c-4a25-9fa5-9702e020e8cf",
    "pattern": "だれが くれましたか",
    "title": "Món quà bất ngờ",
    "titleJp": "プレゼント",
    "vocab": [
      "くれる: cho tôi",
      "花（はな）: hoa",
      "姉（あね）: chị tôi",
      "写真（しゃしん）: ảnh"
    ],
    "pairs": [
      {
        "vi": "Hôm qua là sinh nhật tôi.",
        "jp": "昨日は私の誕生日でした。"
      },
      {
        "vi": "Bạn đã tặng tôi hoa.",
        "jp": "友達が花をくれました。"
      },
      {
        "vi": "Chị tôi tặng tôi một quyển sách.",
        "jp": "姉が本をくれました。"
      },
      {
        "vi": "Ai đã tặng bạn bức ảnh này?",
        "jp": "誰がこの写真をくれましたか。"
      }
    ],
    "number": 31,
    "meaning": "Ai đã tặng/cho cái gì (cho chính mình)"
  },
  {
    "id": "5ed97dfd-145f-4652-864d-a3a92a41866f",
    "pattern": "もう + Vましたか",
    "title": "Trước khi ra khỏi nhà",
    "titleJp": "出かける前",
    "vocab": [
      "もう: đã/rồi",
      "まだ: chưa",
      "朝ご飯（あさごはん）: bữa sáng",
      "宿題（しゅくだい）: bài tập về nhà"
    ],
    "pairs": [
      {
        "vi": "Bạn ăn sáng rồi à?",
        "jp": "もう朝ご飯を食べましたか。"
      },
      {
        "vi": "Vâng, tôi ăn rồi.",
        "jp": "はい、もう食べました。"
      },
      {
        "vi": "Bạn làm bài tập về nhà rồi à?",
        "jp": "もう宿題をしましたか。"
      },
      {
        "vi": "Chưa, tôi chưa làm.",
        "jp": "いいえ、まだです。"
      }
    ],
    "number": 32,
    "meaning": "Bạn đã làm ~ rồi phải không?"
  },
  {
    "id": "41c8e6c8-bd80-4942-a5e3-ab8052b147f4",
    "pattern": "そして；が",
    "title": "Cửa hàng mới",
    "titleJp": "新しい店",
    "vocab": [
      "新しい（あたらしい）: mới",
      "広い（ひろい）: rộng",
      "安い（やすい）: rẻ",
      "遠い（とおい）: xa"
    ],
    "pairs": [
      {
        "vi": "Cửa hàng này mới.",
        "jp": "この店は新しいです。"
      },
      {
        "vi": "Hơn nữa, nó rất rộng.",
        "jp": "そして、とても広いです。"
      },
      {
        "vi": "Đồ ở cửa hàng này rẻ, nhưng cửa hàng xa nhà tôi.",
        "jp": "この店の品物は安いですが、店は家から遠いです。"
      },
      {
        "vi": "Tôi đi đến đó bằng xe buýt.",
        "jp": "バスでそこへ行きます。"
      }
    ],
    "number": 33,
    "meaning": "Và, hơn nữa (そして) ； Nhưng, tuy nhiên (が)"
  },
  {
    "id": "b946ec25-e6fb-434c-a36d-ff3d5c663d67",
    "pattern": "どう、どんな、どれ",
    "title": "Chọn quà",
    "titleJp": "プレゼントを選ぶ",
    "vocab": [
      "時計（とけい）: đồng hồ",
      "かばん: túi",
      "便利（べんり）: tiện lợi",
      "選ぶ（えらぶ）: chọn"
    ],
    "pairs": [
      {
        "vi": "Chiếc đồng hồ này thế nào?",
        "jp": "この時計はどうですか。"
      },
      {
        "vi": "Bạn thích loại túi thế nào?",
        "jp": "どんなかばんが好きですか。"
      },
      {
        "vi": "Trong những cái này, cái nào tiện lợi?",
        "jp": "この中でどれが便利ですか。"
      },
      {
        "vi": "Chiếc túi này tiện lợi.",
        "jp": "このかばんが便利です。"
      }
    ],
    "number": 34,
    "meaning": "Thế nào? (どう) ／ Như thế nào? (どんな+N) ／ Cái nào? (どれ)"
  },
  {
    "id": "606dacc4-e1ff-4c1a-a5ac-1ee01f657e01",
    "pattern": "Vる（Thể từ điển／Thể ngắn）",
    "title": "Ghi chú lịch ngày mai",
    "titleJp": "明日のメモ",
    "vocab": [
      "起きる（おきる）: thức dậy",
      "行く（いく）: đi",
      "買う（かう）: mua",
      "帰る（かえる）: về"
    ],
    "pairs": [
      {
        "vi": "Ngày mai thức dậy lúc 7 giờ (ghi chú thể từ điển).",
        "jp": "明日、七時に起きる。"
      },
      {
        "vi": "Đi đến siêu thị lúc 10 giờ.",
        "jp": "十時にスーパーへ行く。"
      },
      {
        "vi": "Mua bánh mì và sữa.",
        "jp": "パンと牛乳を買う。"
      },
      {
        "vi": "Về nhà lúc 12 giờ.",
        "jp": "十二時に家に帰る。"
      }
    ],
    "number": 35,
    "meaning": "Thể từ điển: dạng nguyên thể của động từ, dùng trong ghi chú hoặc cấu trúc nối"
  },
  {
    "id": "a07d0ca6-c835-4eec-b41d-4801dac499e0",
    "pattern": "N が + Động từ／Tính từ（わかります・好きです）",
    "title": "Sở thích của hai anh em",
    "titleJp": "兄弟の趣味",
    "vocab": [
      "音楽（おんがく）: âm nhạc",
      "料理（りょうり）: nấu ăn",
      "好き（すき）: thích",
      "上手（じょうず）: giỏi",
      "分かる（わかる）: hiểu"
    ],
    "pairs": [
      {
        "vi": "Tôi thích âm nhạc.",
        "jp": "私は音楽が好きです。"
      },
      {
        "vi": "Anh trai tôi cũng thích âm nhạc.",
        "jp": "兄も音楽が好きです。"
      },
      {
        "vi": "Anh trai tôi nấu ăn giỏi.",
        "jp": "兄は料理が上手です。"
      },
      {
        "vi": "Anh ấy cũng hiểu tiếng Anh.",
        "jp": "兄は英語も分かります。"
      }
    ],
    "number": 36,
    "meaning": "Biết/hiểu N (わかります), có N/đồ vật (あります), thích/ghét/giỏi/kém N (好きです/嫌いです/上手です/下手です)"
  },
  {
    "id": "f1e41b32-3133-4eaa-8be7-9e83aa176d1e",
    "pattern": "どんな N が ...か",
    "title": "Chọn phim",
    "titleJp": "映画を選ぶ",
    "vocab": [
      "映画（えいが）: phim",
      "アニメ: phim hoạt hình",
      "音楽（おんがく）: âm nhạc",
      "ジャズ: nhạc jazz"
    ],
    "pairs": [
      {
        "vi": "Bạn thích loại phim nào?",
        "jp": "どんな映画が好きですか。"
      },
      {
        "vi": "Tôi thích phim hoạt hình.",
        "jp": "アニメが好きです。"
      },
      {
        "vi": "Bạn thích loại nhạc nào?",
        "jp": "どんな音楽が好きですか。"
      },
      {
        "vi": "Tôi thích nhạc jazz.",
        "jp": "ジャズが好きです。"
      }
    ],
    "number": 37,
    "meaning": "Bạn thích N như thế nào?"
  },
  {
    "id": "5d61ee1a-401e-4e52-9f62-baa5b0ec5346",
    "pattern": "よく・だいたい・たくさん・すこし・あまり・ぜんぜん",
    "title": "Học ngoại ngữ",
    "titleJp": "外国語の勉強",
    "vocab": [
      "よく: thường xuyên/hiểu rõ",
      "少し（すこし）: một chút",
      "あまり: không lắm (với phủ định)",
      "全然（ぜんぜん）: hoàn toàn không"
    ],
    "pairs": [
      {
        "vi": "Tôi thường đọc sách tiếng Nhật.",
        "jp": "よく日本語の本を読みます。"
      },
      {
        "vi": "Tôi hiểu tiếng Nhật một chút.",
        "jp": "日本語が少し分かります。"
      },
      {
        "vi": "Tôi không hiểu tiếng Anh lắm.",
        "jp": "英語はあまり分かりません。"
      },
      {
        "vi": "Tôi hoàn toàn không hiểu tiếng Pháp.",
        "jp": "フランス語は全然分かりません。"
      }
    ],
    "number": 38,
    "meaning": "Cách nói mức độ/số lượng: rất/hay, đại khái, nhiều, một ít, không...lắm, hoàn toàn không"
  },
  {
    "id": "8956534e-1627-4178-ad63-c7f13c6efc00",
    "pattern": "S1 から、S2",
    "title": "Một ngày trời mưa",
    "titleJp": "雨の日",
    "vocab": [
      "雨（あめ）: mưa",
      "休み（やすみ）: nghỉ",
      "寒い（さむい）: lạnh",
      "温かい（あたたかい）: ấm"
    ],
    "pairs": [
      {
        "vi": "Hôm nay là ngày nghỉ nên tôi không đi làm.",
        "jp": "今日は休みですから、仕事に行きません。"
      },
      {
        "vi": "Vì trời mưa nên tôi không đi công viên.",
        "jp": "雨ですから、公園へ行きません。"
      },
      {
        "vi": "Vì trời lạnh nên tôi uống trà nóng.",
        "jp": "寒いですから、温かいお茶を飲みます。"
      },
      {
        "vi": "Vì thích sách nên tôi đọc sách ở nhà.",
        "jp": "本が好きですから、家で本を読みます。"
      }
    ],
    "number": 39,
    "meaning": "Vì S1, nên S2"
  },
  {
    "id": "7a077168-e367-4612-95e9-502ab3022ace",
    "pattern": "どうして + ～か。→ ～から",
    "title": "Hỏi về ngày nghỉ",
    "titleJp": "休みについて",
    "vocab": [
      "どうして: tại sao",
      "忙しい（いそがしい）: bận",
      "試験（しけん）: kỳ thi",
      "勉強する（べんきょうする）: học"
    ],
    "pairs": [
      {
        "vi": "Tại sao hôm nay bạn không đi công viên?",
        "jp": "どうして今日は公園へ行きませんか。"
      },
      {
        "vi": "Vì tôi bận.",
        "jp": "忙しいですから。"
      },
      {
        "vi": "Tại sao bạn học tiếng Nhật hôm nay?",
        "jp": "どうして今日は日本語を勉強しますか。"
      },
      {
        "vi": "Vì ngày mai có kỳ thi.",
        "jp": "明日、試験がありますから。"
      }
    ],
    "number": 40,
    "meaning": "Tại sao ...? → Vì ..."
  },
  {
    "id": "7a3f745a-6c13-48e7-be82-d24ff6b228e0",
    "pattern": "N1 の N2（vị trí）",
    "title": "Trong phòng của tôi",
    "titleJp": "私の部屋",
    "vocab": [
      "机（つくえ）: bàn",
      "上（うえ）: trên",
      "下（した）: dưới",
      "横（よこ）: bên cạnh",
      "猫（ねこ）: mèo"
    ],
    "pairs": [
      {
        "vi": "Trên bàn có một quyển sách.",
        "jp": "机の上に本があります。"
      },
      {
        "vi": "Dưới bàn có con mèo.",
        "jp": "机の下に猫がいます。"
      },
      {
        "vi": "Bên cạnh bàn có ghế.",
        "jp": "机の横に椅子があります。"
      },
      {
        "vi": "Trên ghế có một chiếc túi.",
        "jp": "椅子の上にかばんがあります。"
      }
    ],
    "number": 41,
    "meaning": "Vị trí: trên/dưới/trong/bên cạnh N; N1 の N2 + に + あります／います"
  },
  {
    "id": "dc8c107a-bfb5-471a-b0cb-f1c5d3e9c1bb",
    "pattern": "（Người／con vật／đồ vật）は どこに + います／あります",
    "title": "Tìm đồ trong phòng",
    "titleJp": "部屋で物を探す",
    "vocab": [
      "鍵（かぎ）: chìa khóa",
      "机（つくえ）: bàn",
      "中（なか）: trong",
      "猫（ねこ）: mèo"
    ],
    "pairs": [
      {
        "vi": "Chìa khóa ở đâu?",
        "jp": "鍵はどこにありますか。"
      },
      {
        "vi": "Chìa khóa ở trong túi.",
        "jp": "鍵はかばんの中にあります。"
      },
      {
        "vi": "Con mèo ở đâu?",
        "jp": "猫はどこにいますか。"
      },
      {
        "vi": "Con mèo ở dưới bàn.",
        "jp": "猫は机の下にいます。"
      }
    ],
    "number": 42,
    "meaning": "Ai／cái gì／con gì ở đâu"
  },
  {
    "id": "7a875aa9-5e3c-457c-b45f-25469247b6fb",
    "pattern": "～や～など",
    "title": "Siêu thị gần nhà",
    "titleJp": "近くのスーパー",
    "vocab": [
      "野菜（やさい）: rau",
      "果物（くだもの）: trái cây",
      "牛乳（ぎゅうにゅう）: sữa",
      "売る（うる）: bán"
    ],
    "pairs": [
      {
        "vi": "Ở siêu thị có rau, trái cây và những thứ khác.",
        "jp": "スーパーには野菜や果物などがあります。"
      },
      {
        "vi": "Tôi mua táo, chuối và những thứ khác.",
        "jp": "りんごやバナナなどを買います。"
      },
      {
        "vi": "Mẹ tôi mua bánh mì, sữa và những thứ khác.",
        "jp": "母はパンや牛乳などを買います。"
      },
      {
        "vi": "Buổi tối chúng tôi ăn cơm và trái cây cùng những món khác.",
        "jp": "夜、ご飯や果物などを食べます。"
      }
    ],
    "number": 43,
    "meaning": "Mẫu câu liệt kê: nào là ~ nào là ~ (liệt kê không đầy đủ)"
  },
  {
    "id": "ac7ee7d3-375d-415e-a3be-94ee361382d5",
    "pattern": "N + Trợ từ + Số đếm + Động từ",
    "title": "Đi mua đồ",
    "titleJp": "買い物",
    "vocab": [
      "りんご: táo",
      "卵（たまご）: trứng",
      "本（ほん）: sách",
      "枚（まい）: đếm vật mỏng",
      "冊（さつ）: đếm sách"
    ],
    "pairs": [
      {
        "vi": "Tôi mua ba quả táo.",
        "jp": "りんごを三つ買います。"
      },
      {
        "vi": "Tôi mua sáu quả trứng.",
        "jp": "卵を六個買います。"
      },
      {
        "vi": "Tôi mua hai quyển sách.",
        "jp": "本を二冊買います。"
      },
      {
        "vi": "Tôi mua bốn tấm bưu thiếp.",
        "jp": "はがきを四枚買います。"
      }
    ],
    "number": 44,
    "meaning": "Hỏi/nói số lượng đồ vật trong 1 câu (số đếm chen giữa trợ từ và động từ)"
  },
  {
    "id": "e4602c21-be56-41f3-964f-9129534f75c9",
    "pattern": "どのぐらい／どのくらい Vますか",
    "title": "Thời gian học",
    "titleJp": "勉強時間",
    "vocab": [
      "時間（じかん）: thời gian/tiếng",
      "分（ふん・ぷん）: phút",
      "毎日（まいにち）: mỗi ngày",
      "かかる: mất thời gian"
    ],
    "pairs": [
      {
        "vi": "Mỗi ngày bạn học tiếng Nhật khoảng bao lâu?",
        "jp": "毎日、どのくらい日本語を勉強しますか。"
      },
      {
        "vi": "Tôi học khoảng một tiếng.",
        "jp": "一時間ぐらい勉強します。"
      },
      {
        "vi": "Từ nhà đến trường mất khoảng bao lâu?",
        "jp": "家から学校までどのくらいかかりますか。"
      },
      {
        "vi": "Mất khoảng 30 phút.",
        "jp": "三十分ぐらいかかります。"
      }
    ],
    "number": 45,
    "meaning": "Làm việc gì trong bao lâu／khoảng bao nhiêu"
  },
  {
    "id": "3503654e-1283-4554-b9a7-ce64c39a870c",
    "pattern": "Lượng từ（ngày, tiếng, đồng hồ...）に～回 + V",
    "title": "Thói quen mỗi tuần",
    "titleJp": "一週間の習慣",
    "vocab": [
      "一週間（いっしゅうかん）: một tuần",
      "回（かい）: lần",
      "泳ぐ（およぐ）: bơi",
      "一か月（いっかげつ）: một tháng"
    ],
    "pairs": [
      {
        "vi": "Tôi bơi hai lần mỗi tuần.",
        "jp": "一週間に二回泳ぎます。"
      },
      {
        "vi": "Tôi đi siêu thị ba lần mỗi tuần.",
        "jp": "一週間に三回スーパーへ行きます。"
      },
      {
        "vi": "Tôi gặp bạn một lần mỗi tháng.",
        "jp": "一か月に一回友達に会います。"
      },
      {
        "vi": "Tôi gọi điện cho mẹ mỗi ngày một lần.",
        "jp": "一日に一回母に電話します。"
      }
    ],
    "number": 46,
    "meaning": "Trong khoảng thời gian ~ làm việc gì bao nhiêu lần"
  },
  {
    "id": "c8275bcf-b739-440a-8253-335894d6cfc1",
    "pattern": "Lượng từ だけ／N だけ",
    "title": "Bữa sáng đơn giản",
    "titleJp": "簡単な朝ご飯",
    "vocab": [
      "だけ: chỉ",
      "牛乳（ぎゅうにゅう）: sữa",
      "卵（たまご）: trứng",
      "飲む（のむ）: uống"
    ],
    "pairs": [
      {
        "vi": "Sáng nay tôi chỉ ăn một quả trứng.",
        "jp": "今朝は卵を一つだけ食べました。"
      },
      {
        "vi": "Tôi chỉ uống sữa.",
        "jp": "牛乳だけ飲みました。"
      },
      {
        "vi": "Em gái tôi chỉ ăn bánh mì.",
        "jp": "妹はパンだけ食べました。"
      },
      {
        "vi": "Em ấy chỉ uống một cốc nước.",
        "jp": "水を一杯だけ飲みました。"
      }
    ],
    "number": 47,
    "meaning": "Chỉ (lượng từ)／Chỉ (danh từ)"
  },
  {
    "id": "0d8ab0e0-f906-48c0-9e86-af7c33639115",
    "pattern": "Dạng quá khứ của tính từ (A)",
    "title": "Chuyến đi hôm qua",
    "titleJp": "昨日の旅行",
    "vocab": [
      "旅行（りょこう）: du lịch",
      "楽しい（たのしい）: vui",
      "寒い（さむい）: lạnh",
      "静か（しずか）: yên tĩnh",
      "便利（べんり）: tiện"
    ],
    "pairs": [
      {
        "vi": "Chuyến đi hôm qua rất vui.",
        "jp": "昨日の旅行はとても楽しかったです。"
      },
      {
        "vi": "Buổi sáng không lạnh lắm.",
        "jp": "朝はあまり寒くなかったです。"
      },
      {
        "vi": "Khách sạn yên tĩnh.",
        "jp": "ホテルは静かでした。"
      },
      {
        "vi": "Nhưng giao thông không tiện lắm.",
        "jp": "でも、交通はあまり便利ではありませんでした。"
      }
    ],
    "number": 48,
    "meaning": "Thể quá khứ (đã~/đã không~) của tính từ đuôi な và đuôi い"
  },
  {
    "id": "40276bdc-1505-4c00-80f7-e6c16e09b510",
    "pattern": "A は B より／よりずっと Adj です",
    "title": "Hai thành phố",
    "titleJp": "二つの町",
    "vocab": [
      "町（まち）: thành phố",
      "大きい（おおきい）: lớn",
      "人（ひと）: người",
      "静か（しずか）: yên tĩnh"
    ],
    "pairs": [
      {
        "vi": "Tokyo lớn hơn thành phố của tôi.",
        "jp": "東京は私の町より大きいです。"
      },
      {
        "vi": "Tokyo đông người hơn thành phố của tôi.",
        "jp": "東京は私の町より人が多いです。"
      },
      {
        "vi": "Thành phố của tôi yên tĩnh hơn Tokyo.",
        "jp": "私の町は東京より静かです。"
      },
      {
        "vi": "Tiền thuê nhà ở thành phố tôi rẻ hơn hẳn ở Tokyo.",
        "jp": "私の町の家賃は東京よりずっと安いです。"
      }
    ],
    "number": 49,
    "meaning": "A thì Adj hơn B／A thì Adj hơn hẳn B"
  },
  {
    "id": "fa7782fd-b253-44e3-94a1-53922a824855",
    "pattern": "A と B とどちらが Adj ですか",
    "title": "Chọn phương tiện",
    "titleJp": "乗り物を選ぶ",
    "vocab": [
      "電車（でんしゃ）: tàu điện",
      "バス: xe buýt",
      "速い（はやい）: nhanh",
      "安い（やすい）: rẻ"
    ],
    "pairs": [
      {
        "vi": "Tàu điện và xe buýt, cái nào nhanh hơn?",
        "jp": "電車とバスとどちらが速いですか。"
      },
      {
        "vi": "Tàu điện nhanh hơn.",
        "jp": "電車のほうが速いです。"
      },
      {
        "vi": "Tàu điện và xe buýt, cái nào rẻ hơn?",
        "jp": "電車とバスとどちらが安いですか。"
      },
      {
        "vi": "Xe buýt rẻ hơn.",
        "jp": "バスのほうが安いです。"
      }
    ],
    "number": 50,
    "meaning": "A và B thì cái nào Adj hơn?"
  },
  {
    "id": "06c4b1ef-ce77-4546-859d-a36783f89501",
    "pattern": "N の中で A が一番 Adj です",
    "title": "Món ăn yêu thích",
    "titleJp": "好きな食べ物",
    "vocab": [
      "食べ物（たべもの）: đồ ăn",
      "果物（くだもの）: trái cây",
      "季節（きせつ）: mùa",
      "一番（いちばん）: nhất"
    ],
    "pairs": [
      {
        "vi": "Trong các món ăn Nhật, tôi thích sushi nhất.",
        "jp": "日本の食べ物の中ですしが一番好きです。"
      },
      {
        "vi": "Trong các loại trái cây, tôi thích táo nhất.",
        "jp": "果物の中でりんごが一番好きです。"
      },
      {
        "vi": "Bạn thích mùa nào nhất trong bốn mùa?",
        "jp": "四つの季節の中でどの季節が一番好きですか。"
      },
      {
        "vi": "Tôi thích mùa xuân nhất.",
        "jp": "春が一番好きです。"
      }
    ],
    "number": 51,
    "meaning": "Trong số N thì A là ~ nhất"
  },
  {
    "id": "c95c564c-1c6f-4900-868e-6ac1b5554a50",
    "pattern": "何がほしいですか",
    "title": "Quà sinh nhật mong muốn",
    "titleJp": "欲しいプレゼント",
    "vocab": [
      "欲しい（ほしい）: muốn có",
      "誕生日（たんじょうび）: sinh nhật",
      "新しい（あたらしい）: mới",
      "自転車（じてんしゃ）: xe đạp"
    ],
    "pairs": [
      {
        "vi": "Sắp đến sinh nhật tôi.",
        "jp": "もうすぐ私の誕生日です。"
      },
      {
        "vi": "Tôi muốn có một chiếc xe đạp mới.",
        "jp": "新しい自転車が欲しいです。"
      },
      {
        "vi": "Tôi không muốn có đồng hồ.",
        "jp": "時計は欲しくないです。"
      },
      {
        "vi": "Bạn muốn có gì?",
        "jp": "何が欲しいですか。"
      }
    ],
    "number": 52,
    "meaning": "Muốn cái gì／Không muốn cái gì (mong muốn sở hữu 1 vật)"
  },
  {
    "id": "4f32f44d-f84a-4231-b479-7d0162632af7",
    "pattern": "V たいですか／何を（が）V たいですか",
    "title": "Kế hoạch kỳ nghỉ",
    "titleJp": "休みの計画",
    "vocab": [
      "旅行する（りょこうする）: du lịch",
      "海（うみ）: biển",
      "泳ぐ（およぐ）: bơi",
      "食べる（たべる）: ăn"
    ],
    "pairs": [
      {
        "vi": "Kỳ nghỉ này tôi muốn đi du lịch.",
        "jp": "今度の休みに旅行したいです。"
      },
      {
        "vi": "Tôi muốn đi biển.",
        "jp": "海へ行きたいです。"
      },
      {
        "vi": "Tôi muốn bơi ở biển.",
        "jp": "海で泳ぎたいです。"
      },
      {
        "vi": "Tôi không muốn ăn ở khách sạn.",
        "jp": "ホテルで食べたくないです。"
      }
    ],
    "number": 53,
    "meaning": "Muốn làm gì／Không muốn làm gì"
  },
  {
    "id": "b7ee2b77-4b11-450e-9f15-27faafa5449c",
    "pattern": "N1（Địa điểm）へ（に）+ V(masu gốc)に + 行きます／来ます／帰ります",
    "title": "Đi chơi ngày nghỉ",
    "titleJp": "休みの日のお出かけ",
    "vocab": [
      "買う（かう）: mua",
      "見る（みる）: xem",
      "写真（しゃしん）: ảnh",
      "撮る（とる）: chụp"
    ],
    "pairs": [
      {
        "vi": "Sáng Chủ nhật tôi đi siêu thị để mua rau.",
        "jp": "日曜日の朝、スーパーへ野菜を買いに行きます。"
      },
      {
        "vi": "Tôi đi rạp chiếu phim để xem phim.",
        "jp": "映画館へ映画を見に行きます。"
      },
      {
        "vi": "Buổi chiều bạn tôi đến công viên để chụp ảnh.",
        "jp": "午後、友達は公園へ写真を撮りに来ます。"
      },
      {
        "vi": "Tối tôi về nhà để ăn cơm.",
        "jp": "夜、家へご飯を食べに帰ります。"
      }
    ],
    "number": 54,
    "meaning": "Đi／Đến／Về (địa điểm) để làm gì (mục đích di chuyển)"
  },
  {
    "id": "df790a09-2ee6-4f99-b917-92a51c53dfe0",
    "pattern": "どこか・なにか",
    "title": "Kế hoạch chưa định",
    "titleJp": "休みの予定",
    "vocab": [
      "どこか: nơi nào đó",
      "何か（なにか）: cái gì đó",
      "食べる（たべる）: ăn",
      "飲む（のむ）: uống"
    ],
    "pairs": [
      {
        "vi": "Ngày mai bạn có muốn đi đâu đó không?",
        "jp": "明日、どこかへ行きたいですか。"
      },
      {
        "vi": "Vâng, tôi muốn đi đâu đó.",
        "jp": "はい、どこかへ行きたいです。"
      },
      {
        "vi": "Bạn có muốn ăn gì đó không?",
        "jp": "何か食べたいですか。"
      },
      {
        "vi": "Tôi muốn uống gì đó.",
        "jp": "何か飲みたいです。"
      }
    ],
    "number": 55,
    "meaning": "Nơi nào đó – Cái gì đó (phiếm chỉ, không xác định)"
  },
  {
    "id": "9d1806ce-c469-476d-8ede-07aed065cef0",
    "pattern": "Thể て của động từ",
    "title": "Việc nhà buổi sáng",
    "titleJp": "朝の家事",
    "vocab": [
      "洗う（あらう）: rửa",
      "掃除する（そうじする）: dọn dẹp",
      "干す（ほす）: phơi",
      "作る（つくる）: làm/nấu"
    ],
    "pairs": [
      {
        "vi": "Tôi rửa mặt rồi ăn sáng.",
        "jp": "顔を洗って、朝ご飯を食べます。"
      },
      {
        "vi": "Tôi giặt quần áo rồi phơi.",
        "jp": "服を洗って、干します。"
      },
      {
        "vi": "Tôi dọn phòng rồi đọc sách.",
        "jp": "部屋を掃除して、本を読みます。"
      },
      {
        "vi": "Tôi nấu cơm rồi ăn cùng gia đình.",
        "jp": "ご飯を作って、家族と食べます。"
      }
    ],
    "number": 56,
    "meaning": "Thể て (dùng để nối câu, làm nền cho nhiều mẫu ngữ pháp khác)"
  },
  {
    "id": "c34b715e-cb50-45ed-aeb9-5869eb04a4ea",
    "pattern": "V てください",
    "title": "Trong lớp học",
    "titleJp": "教室で",
    "vocab": [
      "開ける（あける）: mở",
      "書く（かく）: viết",
      "聞く（きく）: nghe",
      "読む（よむ）: đọc"
    ],
    "pairs": [
      {
        "vi": "Hãy mở sách.",
        "jp": "本を開けてください。"
      },
      {
        "vi": "Hãy đọc trang số 10.",
        "jp": "十ページを読んでください。"
      },
      {
        "vi": "Hãy nghe giáo viên.",
        "jp": "先生の話を聞いてください。"
      },
      {
        "vi": "Hãy viết câu trả lời vào vở.",
        "jp": "答えをノートに書いてください。"
      }
    ],
    "number": 57,
    "meaning": "Hãy làm ...đi!"
  },
  {
    "id": "2c067970-1247-46ee-a2b5-073084d6564e",
    "pattern": "V ています",
    "title": "Gia đình tôi bây giờ",
    "titleJp": "今の家族",
    "vocab": [
      "住む（すむ）: sống",
      "働く（はたらく）: làm việc",
      "読む（よむ）: đọc",
      "作る（つくる）: làm"
    ],
    "pairs": [
      {
        "vi": "Gia đình tôi đang sống ở Tokyo.",
        "jp": "私の家族は東京に住んでいます。"
      },
      {
        "vi": "Bố tôi làm việc tại một công ty.",
        "jp": "父は会社で働いています。"
      },
      {
        "vi": "Bây giờ mẹ tôi đang nấu cơm.",
        "jp": "今、母はご飯を作っています。"
      },
      {
        "vi": "Em gái tôi đang đọc sách.",
        "jp": "妹は本を読んでいます。"
      }
    ],
    "number": 58,
    "meaning": "Đang làm ~／Trạng thái tiếp diễn của kết quả hành động／Thói quen, tập quán lặp lại"
  },
  {
    "id": "fcbd287e-4bd2-4411-96e6-0467fb9f7888",
    "pattern": "V（thể ます）ましょうか",
    "title": "Giúp đỡ bạn",
    "titleJp": "友達を手伝う",
    "vocab": [
      "重い（おもい）: nặng",
      "持つ（もつ）: cầm/mang",
      "窓（まど）: cửa sổ",
      "開ける（あける）: mở"
    ],
    "pairs": [
      {
        "vi": "Chiếc túi đó nặng nhỉ.",
        "jp": "そのかばんは重いですね。"
      },
      {
        "vi": "Để tôi mang giúp nhé?",
        "jp": "持ちましょうか。"
      },
      {
        "vi": "Trong phòng nóng nhỉ.",
        "jp": "部屋は暑いですね。"
      },
      {
        "vi": "Để tôi mở cửa sổ nhé?",
        "jp": "窓を開けましょうか。"
      }
    ],
    "number": 59,
    "meaning": "Để tôi làm giúp nhé?"
  },
  {
    "id": "7e3fd288-270e-4b19-8bb2-5a00c782df70",
    "pattern": "V てもいいですか",
    "title": "Tham quan thư viện",
    "titleJp": "図書館で",
    "vocab": [
      "座る（すわる）: ngồi",
      "借りる（かりる）: mượn",
      "使う（つかう）: sử dụng",
      "写真（しゃしん）: ảnh"
    ],
    "pairs": [
      {
        "vi": "Tôi ngồi ở đây được không ạ?",
        "jp": "ここに座ってもいいですか。"
      },
      {
        "vi": "Tôi mượn quyển sách này được không?",
        "jp": "この本を借りてもいいですか。"
      },
      {
        "vi": "Tôi dùng máy tính này được không?",
        "jp": "このパソコンを使ってもいいですか。"
      },
      {
        "vi": "Tôi chụp ảnh ở đây được không?",
        "jp": "ここで写真を撮ってもいいですか。"
      }
    ],
    "number": 60,
    "meaning": "Làm việc này được không?"
  },
  {
    "id": "e901190c-84fa-4059-a54d-742c2b070494",
    "pattern": "V てはいけません",
    "title": "Nội quy thư viện",
    "titleJp": "図書館のルール",
    "vocab": [
      "図書館（としょかん）: thư viện",
      "大きな声（おおきなこえ）: tiếng to",
      "話す（はなす）: nói",
      "走る（はしる）: chạy"
    ],
    "pairs": [
      {
        "vi": "Không được nói to trong thư viện.",
        "jp": "図書館で大きな声で話してはいけません。"
      },
      {
        "vi": "Không được ăn ở đây.",
        "jp": "ここで食べてはいけません。"
      },
      {
        "vi": "Không được chạy trong thư viện.",
        "jp": "図書館の中で走ってはいけません。"
      },
      {
        "vi": "Không được viết vào sách.",
        "jp": "本に字を書いてはいけません。"
      }
    ],
    "number": 61,
    "meaning": "Cấm làm gì／Không được làm gì"
  },
  {
    "id": "967ee554-1fc1-4a8d-a6ee-e5c86939f520",
    "pattern": "V1て、V2て、～Vます",
    "title": "Một ngày đi làm",
    "titleJp": "仕事の一日",
    "vocab": [
      "起きる（おきる）: thức dậy",
      "着替える（きがえる）: thay đồ",
      "乗る（のる）: lên xe",
      "帰る（かえる）: về"
    ],
    "pairs": [
      {
        "vi": "Tôi dậy lúc 6 giờ, rửa mặt rồi ăn sáng.",
        "jp": "六時に起きて、顔を洗って、朝ご飯を食べます。"
      },
      {
        "vi": "Tôi thay đồ, ra khỏi nhà rồi đi đến ga.",
        "jp": "着替えて、家を出て、駅へ行きます。"
      },
      {
        "vi": "Tôi lên tàu, đến công ty rồi làm việc.",
        "jp": "電車に乗って、会社へ行って、働きます。"
      },
      {
        "vi": "Buổi tối tôi về nhà, ăn cơm rồi ngủ.",
        "jp": "夜、家に帰って、ご飯を食べて、寝ます。"
      }
    ],
    "number": 62,
    "meaning": "Liệt kê nhiều hành động theo trình tự"
  },
  {
    "id": "ef709bc5-f430-420d-887d-94e16a27ec82",
    "pattern": "Aい→くて、～／Aな→で、～",
    "title": "Căn hộ mới",
    "titleJp": "新しい部屋",
    "vocab": [
      "広い（ひろい）: rộng",
      "明るい（あかるい）: sáng",
      "静か（しずか）: yên tĩnh",
      "便利（べんり）: tiện lợi",
      "安い（やすい）: rẻ"
    ],
    "pairs": [
      {
        "vi": "Phòng mới rộng và sáng.",
        "jp": "新しい部屋は広くて明るいです。"
      },
      {
        "vi": "Khu phố này yên tĩnh và đẹp.",
        "jp": "この町は静かできれいです。"
      },
      {
        "vi": "Siêu thị gần và tiện lợi.",
        "jp": "スーパーは近くて便利です。"
      },
      {
        "vi": "Căn phòng này mới và rẻ.",
        "jp": "この部屋は新しくて安いです。"
      }
    ],
    "number": 63,
    "meaning": "Liệt kê nhiều tính từ"
  },
  {
    "id": "87c80aaf-685d-4c41-a251-8ac6f92ff010",
    "pattern": "V1てから、V2ます",
    "title": "Sau giờ học",
    "titleJp": "授業のあと",
    "vocab": [
      "授業（じゅぎょう）: tiết học",
      "終わる（おわる）: kết thúc",
      "宿題（しゅくだい）: bài tập",
      "食べる（たべる）: ăn"
    ],
    "pairs": [
      {
        "vi": "Sau khi buổi học kết thúc, tôi đến thư viện.",
        "jp": "授業が終わってから、図書館へ行きます。"
      },
      {
        "vi": "Sau khi làm bài tập, tôi về nhà.",
        "jp": "宿題をしてから、家に帰ります。"
      },
      {
        "vi": "Sau khi ăn tối, tôi tắm.",
        "jp": "晩ご飯を食べてから、お風呂に入ります。"
      },
      {
        "vi": "Sau khi đọc sách, tôi ngủ.",
        "jp": "本を読んでから、寝ます。"
      }
    ],
    "number": 64,
    "meaning": "Sau khi làm V1, làm V2"
  },
  {
    "id": "b7a61e42-ea45-482b-b008-eb0a37746785",
    "pattern": "N1 は N2 が Tính từ です",
    "title": "Con vật trong sở thú",
    "titleJp": "動物園の動物",
    "vocab": [
      "象（ぞう）: voi",
      "鼻（はな）: mũi/vòi",
      "首（くび）: cổ",
      "耳（みみ）: tai",
      "キリン: hươu cao cổ"
    ],
    "pairs": [
      {
        "vi": "Voi có vòi dài.",
        "jp": "象は鼻が長いです。"
      },
      {
        "vi": "Voi có tai to.",
        "jp": "象は耳が大きいです。"
      },
      {
        "vi": "Hươu cao cổ có cổ dài.",
        "jp": "キリンは首が長いです。"
      },
      {
        "vi": "Thỏ có tai dài.",
        "jp": "うさぎは耳が長いです。"
      }
    ],
    "number": 65,
    "meaning": "Miêu tả đặc điểm, tính chất của sự vật/con người thông qua 1 bộ phận/khía cạnh cụ thể"
  },
  {
    "id": "5141ffd8-14ba-40df-a1ef-d747a4b29fc2",
    "pattern": "どうやって ～ Vますか",
    "title": "Cách dùng máy bán vé",
    "titleJp": "切符の買い方",
    "vocab": [
      "切符（きっぷ）: vé",
      "買う（かう）: mua",
      "押す（おす）: ấn",
      "入れる（いれる）: cho vào"
    ],
    "pairs": [
      {
        "vi": "Mua vé bằng cách nào?",
        "jp": "どうやって切符を買いますか。"
      },
      {
        "vi": "Trước tiên hãy cho tiền vào.",
        "jp": "まず、お金を入れてください。"
      },
      {
        "vi": "Sau đó hãy bấm nút.",
        "jp": "それから、ボタンを押してください。"
      },
      {
        "vi": "Lấy vé bằng cách nào?",
        "jp": "どうやって切符を取りますか。"
      }
    ],
    "number": 66,
    "meaning": "Làm như thế nào (hỏi cách thức chung, không chỉ riêng phương tiện di chuyển)"
  },
  {
    "id": "f0086732-514c-4797-8f1e-0ae4fe7e1d2f",
    "pattern": "どの N",
    "title": "Chọn áo",
    "titleJp": "服を選ぶ",
    "vocab": [
      "シャツ: áo sơ mi",
      "白い（しろい）: trắng",
      "黒い（くろい）: đen",
      "赤い（あかい）: đỏ"
    ],
    "pairs": [
      {
        "vi": "Bạn thích chiếc áo nào?",
        "jp": "どのシャツが好きですか。"
      },
      {
        "vi": "Tôi thích chiếc áo trắng.",
        "jp": "白いシャツが好きです。"
      },
      {
        "vi": "Bạn muốn mua chiếc áo nào?",
        "jp": "どのシャツを買いたいですか。"
      },
      {
        "vi": "Tôi muốn mua chiếc áo đen.",
        "jp": "黒いシャツを買いたいです。"
      }
    ],
    "number": 67,
    "meaning": "N nào? (chọn 1 trong nhiều N đã biết, có mô tả kèm theo)"
  },
  {
    "id": "f40a7deb-c72b-4ac0-86e3-e9dff85b7122",
    "pattern": "動詞ない形（thể phủ định của động từ）",
    "title": "Ghi chú ngày nghỉ",
    "titleJp": "休みの日のメモ",
    "vocab": [
      "起きる（おきる）: thức dậy",
      "行く（いく）: đi",
      "使う（つかう）: dùng",
      "する: làm"
    ],
    "pairs": [
      {
        "vi": "Ngày mai không dậy sớm (viết dạng ghi chú thân mật).",
        "jp": "明日は早く起きない。"
      },
      {
        "vi": "Không đi làm.",
        "jp": "仕事に行かない。"
      },
      {
        "vi": "Không dùng máy tính.",
        "jp": "パソコンを使わない。"
      },
      {
        "vi": "Không làm bài tập.",
        "jp": "宿題をしない。"
      }
    ],
    "number": 68,
    "meaning": "Thể ない (thể phủ định thông thường) của động từ, tương đương ～ません"
  },
  {
    "id": "65747019-393a-49b4-8e04-6621e8d0988e",
    "pattern": "V ないでください",
    "title": "Giữ yên lặng",
    "titleJp": "静かにしてください",
    "vocab": [
      "赤ちゃん（あかちゃん）: em bé",
      "起こす（おこす）: đánh thức",
      "開ける（あける）: mở",
      "鳴らす（ならす）: làm kêu"
    ],
    "pairs": [
      {
        "vi": "Em bé đang ngủ.",
        "jp": "赤ちゃんが寝ています。"
      },
      {
        "vi": "Xin đừng đánh thức em bé.",
        "jp": "赤ちゃんを起こさないでください。"
      },
      {
        "vi": "Xin đừng mở cửa.",
        "jp": "ドアを開けないでください。"
      },
      {
        "vi": "Xin đừng làm chuông kêu.",
        "jp": "ベルを鳴らさないでください。"
      }
    ],
    "number": 69,
    "meaning": "Xin đừng.../Hãy đừng làm gì"
  },
  {
    "id": "cdf7ec05-00a9-496e-9396-29a35d7981c8",
    "pattern": "V なければなりません（V ないといけない）",
    "title": "Chuẩn bị cho kỳ thi",
    "titleJp": "試験の準備",
    "vocab": [
      "試験（しけん）: kỳ thi",
      "勉強する（べんきょうする）: học",
      "覚える（おぼえる）: ghi nhớ",
      "持つ（もつ）: mang"
    ],
    "pairs": [
      {
        "vi": "Ngày mai có kỳ thi.",
        "jp": "明日、試験があります。"
      },
      {
        "vi": "Hôm nay tôi phải học.",
        "jp": "今日は勉強しなければなりません。"
      },
      {
        "vi": "Tôi phải ghi nhớ chữ Hán.",
        "jp": "漢字を覚えなければなりません。"
      },
      {
        "vi": "Ngày mai tôi phải mang bút chì.",
        "jp": "明日、鉛筆を持って行かなければなりません。"
      }
    ],
    "number": 70,
    "meaning": "Phải làm...(bắt buộc)"
  },
  {
    "id": "18c29cf8-6f61-431d-9938-736ad58b1094",
    "pattern": "V なくてもいいです",
    "title": "Một ngày nghỉ thoải mái",
    "titleJp": "ゆっくり休む日",
    "vocab": [
      "早く（はやく）: sớm",
      "起きる（おきる）: thức dậy",
      "弁当（べんとう）: cơm hộp",
      "作る（つくる）: làm"
    ],
    "pairs": [
      {
        "vi": "Ngày mai là ngày nghỉ.",
        "jp": "明日は休みです。"
      },
      {
        "vi": "Không cần dậy sớm.",
        "jp": "早く起きなくてもいいです。"
      },
      {
        "vi": "Không cần đi làm.",
        "jp": "仕事に行かなくてもいいです。"
      },
      {
        "vi": "Cũng không cần làm cơm hộp.",
        "jp": "お弁当も作らなくてもいいです。"
      }
    ],
    "number": 71,
    "meaning": "Không phải làm...cũng được／Không cần...(đâu)"
  },
  {
    "id": "90ce4214-9813-49b4-9a40-d9d1eaf74a82",
    "pattern": "A は～（nhấn mạnh A）",
    "title": "Sở thích khác nhau",
    "titleJp": "好みの違い",
    "vocab": [
      "肉（にく）: thịt",
      "魚（さかな）: cá",
      "飲む（のむ）: uống",
      "お茶（おちゃ）: trà"
    ],
    "pairs": [
      {
        "vi": "Tôi ăn thịt nhưng không ăn cá.",
        "jp": "肉は食べますが、魚は食べません。"
      },
      {
        "vi": "Tôi uống trà.",
        "jp": "お茶は飲みます。"
      },
      {
        "vi": "Riêng cà phê thì tôi không uống.",
        "jp": "コーヒーは飲みません。"
      },
      {
        "vi": "Em trai tôi thích cá nhưng không thích thịt.",
        "jp": "弟は魚は好きですが、肉は好きではありません。"
      }
    ],
    "number": 72,
    "meaning": "A thì ~ (nhấn mạnh, tương phản riêng A với các đối tượng khác)"
  },
  {
    "id": "a6c2f7af-1cb4-4f61-8633-d2cd160aec92",
    "pattern": "N（thời gian）までに",
    "title": "Hạn nộp bài",
    "titleJp": "宿題の締め切り",
    "vocab": [
      "までに: chậm nhất vào",
      "出す（だす）: nộp",
      "宿題（しゅくだい）: bài tập",
      "終わらせる（おわらせる）: hoàn thành"
    ],
    "pairs": [
      {
        "vi": "Hôm nay phải làm xong bài tập trước 8 giờ.",
        "jp": "今日、八時までに宿題を終わらせなければなりません。"
      },
      {
        "vi": "Ngày mai phải đến trường trước 9 giờ.",
        "jp": "明日、九時までに学校へ行かなければなりません。"
      },
      {
        "vi": "Phải nộp bài tập chậm nhất là thứ Sáu.",
        "jp": "金曜日までに宿題を出さなければなりません。"
      },
      {
        "vi": "Tôi muốn hoàn thành bài trước thứ Năm.",
        "jp": "木曜日までに宿題を終わらせたいです。"
      }
    ],
    "number": 73,
    "meaning": "(Làm gì đó) trước thời điểm"
  },
  {
    "id": "7e444045-35ec-44a7-b745-17d33a355058",
    "pattern": "N／V ことができます",
    "title": "Khả năng của gia đình",
    "titleJp": "家族のできること",
    "vocab": [
      "できる: có thể",
      "泳ぐ（およぐ）: bơi",
      "弾く（ひく）: chơi nhạc cụ",
      "話す（はなす）: nói"
    ],
    "pairs": [
      {
        "vi": "Tôi có thể bơi.",
        "jp": "私は泳ぐことができます。"
      },
      {
        "vi": "Em gái tôi có thể chơi piano.",
        "jp": "妹はピアノを弾くことができます。"
      },
      {
        "vi": "Bố tôi có thể nói tiếng Nhật.",
        "jp": "父は日本語を話すことができます。"
      },
      {
        "vi": "Mẹ tôi có thể lái xe.",
        "jp": "母は車を運転することができます。"
      }
    ],
    "number": 74,
    "meaning": "Có thể làm gì／Làm được gì (khả năng)"
  },
  {
    "id": "c886f301-ff05-4aa8-8ff0-90e5bc41cc5b",
    "pattern": "趣味は何ですか（趣味は N／V ことです）",
    "title": "Sở thích của tôi",
    "titleJp": "私の趣味",
    "vocab": [
      "趣味（しゅみ）: sở thích",
      "写真（しゃしん）: ảnh",
      "撮る（とる）: chụp",
      "動物（どうぶつ）: động vật"
    ],
    "pairs": [
      {
        "vi": "Sở thích của tôi là chụp ảnh.",
        "jp": "私の趣味は写真を撮ることです。"
      },
      {
        "vi": "Tôi thích động vật.",
        "jp": "動物が好きです。"
      },
      {
        "vi": "Cuối tuần tôi đi công viên để chụp ảnh.",
        "jp": "週末は公園へ写真を撮りに行きます。"
      },
      {
        "vi": "Sở thích của bạn tôi là vẽ tranh.",
        "jp": "友達の趣味は絵を描くことです。"
      }
    ],
    "number": 75,
    "meaning": "Sở thích của bạn là gì？→ Sở thích của tôi là ~"
  },
  {
    "id": "b65d0088-ddac-40c3-94ba-fefc4e3e95a5",
    "pattern": "V1る／N の／Lượng từ（khoảng thời gian）+ 前に、V2ます",
    "title": "Chuẩn bị trước chuyến đi",
    "titleJp": "旅行の準備",
    "vocab": [
      "旅行（りょこう）: du lịch",
      "準備（じゅんび）: chuẩn bị",
      "切符（きっぷ）: vé",
      "出る（でる）: ra khỏi"
    ],
    "pairs": [
      {
        "vi": "Trước chuyến đi, tôi mua vé.",
        "jp": "旅行の前に切符を買います。"
      },
      {
        "vi": "Trước khi ngủ, tôi chuẩn bị hành lý.",
        "jp": "寝る前に荷物を準備します。"
      },
      {
        "vi": "Trước khi ra khỏi nhà, tôi ăn sáng.",
        "jp": "家を出る前に朝ご飯を食べます。"
      },
      {
        "vi": "Tôi đến ga trước giờ khởi hành 30 phút.",
        "jp": "出発の三十分前に駅に着きます。"
      }
    ],
    "number": 76,
    "meaning": "Trước khi làm gì thì làm việc kia"
  },
  {
    "id": "55cc9a2b-acab-4ddc-aa01-3753731797c4",
    "pattern": "なかなか + Thể phủ định",
    "title": "Những khó khăn khi học",
    "titleJp": "勉強の悩み",
    "vocab": [
      "なかなか: mãi không",
      "覚える（おぼえる）: nhớ",
      "読める（よめる）: đọc được",
      "上手（じょうず）: giỏi"
    ],
    "pairs": [
      {
        "vi": "Tôi học chữ Hán mỗi ngày.",
        "jp": "毎日漢字を勉強しています。"
      },
      {
        "vi": "Nhưng tôi mãi vẫn không nhớ được.",
        "jp": "でも、なかなか覚えられません。"
      },
      {
        "vi": "Tôi cũng mãi không đọc được chữ khó.",
        "jp": "難しい漢字もなかなか読めません。"
      },
      {
        "vi": "Tiếng Nhật của tôi mãi không khá lên.",
        "jp": "日本語がなかなか上手になりません。"
      }
    ],
    "number": 77,
    "meaning": "Mãi mà không...(dù cố gắng nhưng chưa đạt được)"
  },
  {
    "id": "616171cb-18c6-437e-8a7b-8b23c19dc024",
    "pattern": "ぜひ、V てください／ぜひ、V たいです",
    "title": "Mời bạn về quê",
    "titleJp": "ふるさとへ",
    "vocab": [
      "ぜひ: nhất định/rất muốn",
      "遊びに来る（あそびにくる）: đến chơi",
      "案内する（あんないする）: dẫn đi",
      "有名（ゆうめい）: nổi tiếng"
    ],
    "pairs": [
      {
        "vi": "Quê tôi có một bãi biển đẹp.",
        "jp": "私のふるさとにはきれいな海があります。"
      },
      {
        "vi": "Nhất định hãy đến chơi nhé.",
        "jp": "ぜひ遊びに来てください。"
      },
      {
        "vi": "Tôi rất muốn dẫn bạn đi tham quan.",
        "jp": "ぜひ案内したいです。"
      },
      {
        "vi": "Nhất định hãy ăn món cá của vùng này.",
        "jp": "ぜひこの町の魚を食べてください。"
      }
    ],
    "number": 78,
    "meaning": "Nhất định hãy.../Rất muốn..."
  },
  {
    "id": "5f73e6b0-6695-48e2-97c6-6b6320eff21a",
    "pattern": "動詞た形（thể た = ました）",
    "title": "Nhật ký hôm qua",
    "titleJp": "昨日の日記",
    "vocab": [
      "起きる（おきる）: thức dậy",
      "飲む（のむ）: uống",
      "買う（かう）: mua",
      "見る（みる）: xem"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi dậy lúc 8 giờ (viết nhật ký dạng thông thường).",
        "jp": "昨日は八時に起きた。"
      },
      {
        "vi": "Tôi uống cà phê.",
        "jp": "コーヒーを飲んだ。"
      },
      {
        "vi": "Tôi mua một quyển sách ở hiệu sách.",
        "jp": "本屋で本を一冊買った。"
      },
      {
        "vi": "Buổi tối tôi xem phim ở nhà.",
        "jp": "夜、家で映画を見た。"
      }
    ],
    "number": 79,
    "meaning": "Thể た (thể quá khứ thông thường), tương đương ～ました"
  },
  {
    "id": "62cc9049-e1a6-403f-bde9-92b498d9b16d",
    "pattern": "V たことがあります／ありません",
    "title": "Kinh nghiệm du lịch",
    "titleJp": "旅行の経験",
    "vocab": [
      "京都（きょうと）: Kyoto",
      "北海道（ほっかいどう）: Hokkaido",
      "登る（のぼる）: leo",
      "富士山（ふじさん）: núi Phú Sĩ"
    ],
    "pairs": [
      {
        "vi": "Tôi đã từng đi Kyoto.",
        "jp": "京都へ行ったことがあります。"
      },
      {
        "vi": "Tôi đã từng leo núi Phú Sĩ.",
        "jp": "富士山に登ったことがあります。"
      },
      {
        "vi": "Nhưng tôi chưa từng đi Hokkaido.",
        "jp": "でも、北海道へ行ったことがありません。"
      },
      {
        "vi": "Bạn đã từng đi Okinawa chưa?",
        "jp": "沖縄へ行ったことがありますか。"
      }
    ],
    "number": 80,
    "meaning": "Đã từng làm gì／Chưa từng làm gì"
  },
  {
    "id": "34fd6dbf-4f2b-442b-8c8e-e31d33032256",
    "pattern": "V たり、V たりします",
    "title": "Những ngày nghỉ",
    "titleJp": "休みの日",
    "vocab": [
      "散歩する（さんぽする）: đi dạo",
      "掃除する（そうじする）: dọn",
      "音楽（おんがく）: âm nhạc",
      "買い物（かいもの）: mua sắm"
    ],
    "pairs": [
      {
        "vi": "Ngày nghỉ tôi làm những việc như đọc sách và nghe nhạc.",
        "jp": "休みの日は本を読んだり、音楽を聞いたりします。"
      },
      {
        "vi": "Buổi sáng tôi đi dạo, dọn phòng và làm những việc tương tự.",
        "jp": "朝は散歩したり、部屋を掃除したりします。"
      },
      {
        "vi": "Buổi chiều tôi mua sắm, gặp bạn và làm những việc tương tự.",
        "jp": "午後は買い物をしたり、友達に会ったりします。"
      },
      {
        "vi": "Buổi tối tôi xem phim, chơi game và làm những việc tương tự.",
        "jp": "夜は映画を見たり、ゲームをしたりします。"
      }
    ],
    "number": 81,
    "meaning": "Liệt kê vài hành động tiêu biểu trong 1 nhóm hành động (không quan tâm thứ tự)"
  },
  {
    "id": "567747e9-1802-45d1-bf24-0ab85d1b90f8",
    "pattern": "Aい → くなります／Aな → になります／N → になります",
    "title": "Mùa xuân đến",
    "titleJp": "春になる",
    "vocab": [
      "暖かい（あたたかい）: ấm",
      "長い（ながい）: dài",
      "きれい: đẹp",
      "春（はる）: xuân"
    ],
    "pairs": [
      {
        "vi": "Trời trở nên ấm áp.",
        "jp": "暖かくなりました。"
      },
      {
        "vi": "Ban ngày dài hơn.",
        "jp": "昼が長くなりました。"
      },
      {
        "vi": "Công viên trở nên đẹp.",
        "jp": "公園がきれいになりました。"
      },
      {
        "vi": "Đã sang mùa xuân.",
        "jp": "春になりました。"
      }
    ],
    "number": 82,
    "meaning": "Trở nên／Trở thành..."
  },
  {
    "id": "7cf26de1-5d63-49d9-b823-7be8a05fef98",
    "pattern": "Thể lịch sự ⇔ Thể thông thường",
    "title": "Trò chuyện với bạn",
    "titleJp": "友達との会話",
    "vocab": [
      "映画（えいが）: phim",
      "見る（みる）: xem",
      "忙しい（いそがしい）: bận",
      "暇（ひま）: rảnh"
    ],
    "pairs": [
      {
        "vi": "Hôm qua tôi đã xem phim (thể thông thường).",
        "jp": "昨日、映画を見た。"
      },
      {
        "vi": "Hôm nay tôi không đi làm.",
        "jp": "今日は仕事に行かない。"
      },
      {
        "vi": "Hôm qua tôi không bận.",
        "jp": "昨日は忙しくなかった。"
      },
      {
        "vi": "Hôm nay tôi rảnh.",
        "jp": "今日は暇だ。"
      }
    ],
    "number": 83,
    "meaning": "Bảng chuyển đổi qua lại giữa thể lịch sự (です/ます) và thể thông thường (thân mật)"
  },
  {
    "id": "f1e798d2-97e3-4a02-aa7b-053261991558",
    "pattern": "Câu hỏi thân mật trong hội thoại（thể ngắn + の）",
    "title": "Hẹn bạn qua điện thoại",
    "titleJp": "電話で約束",
    "vocab": [
      "明日（あした）: mai",
      "暇（ひま）: rảnh",
      "行く（いく）: đi",
      "会う（あう）: gặp"
    ],
    "pairs": [
      {
        "vi": "Ngày mai cậu có rảnh không? (hội thoại thân mật)",
        "jp": "明日、暇なの？"
      },
      {
        "vi": "Ừ, tớ rảnh.",
        "jp": "うん、暇だよ。"
      },
      {
        "vi": "Cậu đi đâu thế?",
        "jp": "どこに行くの？"
      },
      {
        "vi": "Tớ đi gặp bạn.",
        "jp": "友達に会いに行く。"
      }
    ],
    "number": 84,
    "meaning": "Cách hỏi thân mật, suồng sã hơn trong hội thoại đời thường, dùng thể ngắn (có thể thêm の để nhấn mạnh)"
  },
  {
    "id": "d9e0005d-f00d-468a-81a3-5a61a61ee326",
    "pattern": "…けど…",
    "title": "Hẹn đi ăn",
    "titleJp": "食事の約束",
    "vocab": [
      "行きたい（いきたい）: muốn đi",
      "忙しい（いそがしい）: bận",
      "安い（やすい）: rẻ",
      "おいしい: ngon"
    ],
    "pairs": [
      {
        "vi": "Tớ muốn đi ăn, nhưng hôm nay bận (thể thân mật).",
        "jp": "食べに行きたいけど、今日は忙しい。"
      },
      {
        "vi": "Ngày mai tớ rảnh, nhưng cậu có rảnh không?",
        "jp": "明日は暇だけど、君は暇？"
      },
      {
        "vi": "Quán này nhỏ nhưng món ăn ngon.",
        "jp": "この店は小さいけど、料理はおいしい。"
      },
      {
        "vi": "Quán kia hơi xa nhưng rẻ.",
        "jp": "あの店は少し遠いけど、安い。"
      }
    ],
    "number": 85,
    "meaning": "Nhưng...(liên từ nối câu, sắc thái thân mật hơn が)"
  },
  {
    "id": "f9a4f888-4068-4726-bee6-de65f72a2cf7",
    "pattern": "V る／V た／V ない／V たい／Aい・くない／Aなだ／Nだ + と思います",
    "title": "Dự định ngày mai",
    "titleJp": "明日の予定",
    "vocab": [
      "思う（おもう）: nghĩ",
      "雨（あめ）: mưa",
      "晴れる（はれる）: trời quang",
      "混む（こむ）: đông"
    ],
    "pairs": [
      {
        "vi": "Tôi nghĩ ngày mai trời sẽ mưa.",
        "jp": "明日は雨だと思います。"
      },
      {
        "vi": "Tôi nghĩ buổi chiều trời sẽ quang.",
        "jp": "午後は晴れると思います。"
      },
      {
        "vi": "Tôi nghĩ buổi sáng công viên không đông.",
        "jp": "朝は公園が混まないと思います。"
      },
      {
        "vi": "Tôi nghĩ đi buổi chiều thì tốt.",
        "jp": "午後に行くのがいいと思います。"
      }
    ],
    "number": 86,
    "meaning": "Tôi nghĩ là.../Tôi nghĩ rằng..."
  },
  {
    "id": "e736fbbd-859b-4a4a-a6ed-ba208fe3a942",
    "pattern": "～と言いますか／言いましたか",
    "title": "Lời nhắn của bạn",
    "titleJp": "友達の伝言",
    "vocab": [
      "言う（いう）: nói",
      "来る（くる）: đến",
      "休み（やすみ）: nghỉ",
      "待つ（まつ）: đợi"
    ],
    "pairs": [
      {
        "vi": "Anh Minh đã nói rằng ngày mai anh ấy đến.",
        "jp": "ミンさんは明日来ると言いました。"
      },
      {
        "vi": "Anh ấy nói rằng thứ Bảy được nghỉ.",
        "jp": "土曜日は休みだと言いました。"
      },
      {
        "vi": "Anh ấy nói rằng sẽ đợi ở ga.",
        "jp": "駅で待つと言いました。"
      },
      {
        "vi": "Anh ấy còn nói gì nữa?",
        "jp": "ほかに何と言いましたか。"
      }
    ],
    "number": 87,
    "meaning": "Nói là gì／Đã nói (bảo) là gì"
  },
  {
    "id": "d7cdc25f-2cfb-46a4-805d-c48e861422f7",
    "pattern": "V る／V た／V ない／V たい／Aい・くない／Aなだ／N だ + でしょう?",
    "title": "Xác nhận lịch hẹn",
    "titleJp": "予定の確認",
    "vocab": [
      "明日（あした）: ngày mai",
      "休み（やすみ）: nghỉ",
      "来る（くる）: đến",
      "大丈夫（だいじょうぶ）: ổn"
    ],
    "pairs": [
      {
        "vi": "Ngày mai bạn được nghỉ, phải không?",
        "jp": "明日は休みでしょう？"
      },
      {
        "vi": "Bạn cũng đến, phải không?",
        "jp": "あなたも来るでしょう？"
      },
      {
        "vi": "Gặp ở ga lúc 10 giờ, phải không?",
        "jp": "十時に駅で会うでしょう？"
      },
      {
        "vi": "Thời gian đó ổn, phải không?",
        "jp": "その時間で大丈夫でしょう？"
      }
    ],
    "number": 88,
    "meaning": "Chắc là…／…phải không? (phỏng đoán hoặc xin xác nhận)"
  },
  {
    "id": "c68300a8-0f70-4c51-8800-2546d05478c1",
    "pattern": "地点 で N があります",
    "title": "Sự kiện cuối tuần",
    "titleJp": "週末のイベント",
    "vocab": [
      "祭り（まつり）: lễ hội",
      "試合（しあい）: trận đấu",
      "会議（かいぎ）: họp",
      "文化祭（ぶんかさい）: lễ hội văn hóa"
    ],
    "pairs": [
      {
        "vi": "Thứ Sáu có cuộc họp ở công ty.",
        "jp": "金曜日に会社で会議があります。"
      },
      {
        "vi": "Thứ Bảy có lễ hội văn hóa ở trường.",
        "jp": "土曜日に学校で文化祭があります。"
      },
      {
        "vi": "Chủ nhật có lễ hội ở công viên.",
        "jp": "日曜日に公園で祭りがあります。"
      },
      {
        "vi": "Buổi chiều có trận đấu ở sân vận động.",
        "jp": "午後、競技場で試合があります。"
      }
    ],
    "number": 89,
    "meaning": "(sự kiện) được tổ chức/diễn ra tại (địa điểm)"
  },
  {
    "id": "37da3267-9a44-4710-9caf-f51a82091e6d",
    "pattern": "Mệnh đề quan hệ（V thể thường + N）",
    "title": "Những thứ trong chuyến đi",
    "titleJp": "旅行の思い出",
    "vocab": [
      "買う（かう）: mua",
      "撮る（とる）: chụp",
      "泊まる（とまる）: ở trọ",
      "会う（あう）: gặp"
    ],
    "pairs": [
      {
        "vi": "Đây là chiếc túi tôi mua ở Kyoto.",
        "jp": "これは京都で買ったかばんです。"
      },
      {
        "vi": "Đây là bức ảnh tôi chụp ở công viên.",
        "jp": "これは公園で撮った写真です。"
      },
      {
        "vi": "Kia là khách sạn chúng tôi đã ở.",
        "jp": "あれは私たちが泊まったホテルです。"
      },
      {
        "vi": "Người này là người tôi gặp trong chuyến đi.",
        "jp": "この人は旅行で会った人です。"
      }
    ],
    "number": 90,
    "meaning": "Đây là N mà~ (vật mà~／nơi mà~／người mà~) — mệnh đề quan hệ bổ nghĩa cho danh từ"
  },
  {
    "id": "fd25f09e-7c24-4b91-bdce-efe600004da5",
    "pattern": "V thể thường + N を・が…（mệnh đề phụ trong câu）",
    "title": "Quà từ gia đình",
    "titleJp": "家族からの贈り物",
    "vocab": [
      "作る（つくる）: làm",
      "読む（よむ）: đọc",
      "送る（おくる）: gửi",
      "使う（つかう）: dùng"
    ],
    "pairs": [
      {
        "vi": "Tôi ăn chiếc bánh mẹ làm.",
        "jp": "母が作ったケーキを食べます。"
      },
      {
        "vi": "Tôi đọc quyển sách bố gửi.",
        "jp": "父が送った本を読みます。"
      },
      {
        "vi": "Chiếc bút chị tôi dùng rất đẹp.",
        "jp": "姉が使っているペンはきれいです。"
      },
      {
        "vi": "Tôi xem bức ảnh em gái chụp.",
        "jp": "妹が撮った写真を見ます。"
      }
    ],
    "number": 91,
    "meaning": "Sử dụng mệnh đề động từ làm thành phần phụ (tân ngữ/chủ ngữ) trong câu"
  },
  {
    "id": "ffcd4bbd-5a1f-4dce-afad-31291b3af94a",
    "pattern": "V thể thường + 時間・約束・用事・お金 がある・ない",
    "title": "Lịch ngày mai",
    "titleJp": "明日の予定",
    "vocab": [
      "時間（じかん）: thời gian",
      "約束（やくそく）: lời hẹn",
      "用事（ようじ）: việc bận",
      "お金（おかね）: tiền"
    ],
    "pairs": [
      {
        "vi": "Ngày mai tôi có hẹn gặp bạn.",
        "jp": "明日、友達と会う約束があります。"
      },
      {
        "vi": "Tôi không có thời gian xem phim.",
        "jp": "映画を見る時間がありません。"
      },
      {
        "vi": "Tôi có việc cần đến ngân hàng.",
        "jp": "銀行へ行く用事があります。"
      },
      {
        "vi": "Tôi không có tiền mua máy tính mới.",
        "jp": "新しいパソコンを買うお金がありません。"
      }
    ],
    "number": 92,
    "meaning": "Có／Không có thời gian, hẹn, việc, tiền để làm gì"
  },
  {
    "id": "6635c635-b17e-4e7f-bcda-7dd96f59d94b",
    "pattern": "Vる／Vた／Vない／Aい／Aな／N の + とき、～",
    "title": "Thói quen khi ra ngoài",
    "titleJp": "外出するとき",
    "vocab": [
      "出る（でる）: ra khỏi",
      "着く（つく）: đến",
      "雨（あめ）: mưa",
      "傘（かさ）: ô"
    ],
    "pairs": [
      {
        "vi": "Khi ra khỏi nhà, tôi khóa cửa.",
        "jp": "家を出るとき、鍵をかけます。"
      },
      {
        "vi": "Khi đến ga, tôi gọi điện cho bạn.",
        "jp": "駅に着いたとき、友達に電話します。"
      },
      {
        "vi": "Khi trời lạnh, tôi mặc áo khoác.",
        "jp": "寒いとき、コートを着ます。"
      },
      {
        "vi": "Khi trời mưa, tôi dùng ô.",
        "jp": "雨のとき、傘を使います。"
      }
    ],
    "number": 93,
    "meaning": "Khi／Lúc ~ thì... (chỉ thời điểm xảy ra hành động/trạng thái vế sau)"
  },
  {
    "id": "ab09cdb2-49bd-46eb-89bb-6c3f0a23090d",
    "pattern": "V る + と",
    "title": "Công viên bốn mùa",
    "titleJp": "公園の四季",
    "vocab": [
      "春（はる）: xuân",
      "咲く（さく）: nở",
      "秋（あき）: thu",
      "落ちる（おちる）: rụng"
    ],
    "pairs": [
      {
        "vi": "Hễ đến mùa xuân thì hoa nở.",
        "jp": "春になると、花が咲きます。"
      },
      {
        "vi": "Hễ đến mùa hè thì trời nóng.",
        "jp": "夏になると、暑くなります。"
      },
      {
        "vi": "Hễ đến mùa thu thì lá rụng.",
        "jp": "秋になると、葉が落ちます。"
      },
      {
        "vi": "Hễ đến mùa đông thì trời lạnh.",
        "jp": "冬になると、寒くなります。"
      }
    ],
    "number": 94,
    "meaning": "Hễ... thì sẽ... (chỉ sự thật hiển nhiên, quy luật tự nhiên)"
  },
  {
    "id": "f45c30bb-e64d-4891-8eb8-db1f89059776",
    "pattern": "N（Địa điểm）を V（di chuyển）",
    "title": "Đường đến trường",
    "titleJp": "学校までの道",
    "vocab": [
      "道（みち）: đường",
      "橋（はし）: cầu",
      "渡る（わたる）: qua",
      "通る（とおる）: đi qua"
    ],
    "pairs": [
      {
        "vi": "Tôi rời khỏi nhà lúc 8 giờ.",
        "jp": "八時に家を出ます。"
      },
      {
        "vi": "Mỗi sáng tôi đi bộ qua công viên.",
        "jp": "毎朝、公園を歩きます。"
      },
      {
        "vi": "Tôi đi qua cây cầu nhỏ.",
        "jp": "小さい橋を渡ります。"
      },
      {
        "vi": "Tôi đi qua con đường trước nhà ga.",
        "jp": "駅の前の道を通ります。"
      }
    ],
    "number": 95,
    "meaning": "Di chuyển qua／ngang qua N (địa điểm)"
  },
  {
    "id": "d8e03326-cb7f-4b78-a5ea-df3dacd9a1d1",
    "pattern": "V て + あげます／もらいます／くれます",
    "title": "Giúp nhau học tập",
    "titleJp": "勉強の助け合い",
    "vocab": [
      "教える（おしえる）: dạy",
      "手伝う（てつだう）: giúp",
      "直す（なおす）: sửa",
      "貸す（かす）: cho mượn"
    ],
    "pairs": [
      {
        "vi": "Bạn tôi dạy tiếng Nhật cho tôi.",
        "jp": "友達が日本語を教えてくれます。"
      },
      {
        "vi": "Tôi được giáo viên sửa bài tập giúp.",
        "jp": "先生に宿題を直してもらいます。"
      },
      {
        "vi": "Tôi cho em gái mượn từ điển.",
        "jp": "妹に辞書を貸してあげます。"
      },
      {
        "vi": "Em gái giúp tôi làm việc nhà.",
        "jp": "妹が家事を手伝ってくれます。"
      }
    ],
    "number": 96,
    "meaning": "Làm gì cho ai／Được ai làm gì cho／Ai đó làm gì cho mình"
  },
  {
    "id": "ab56745a-392b-4b37-9ab7-a535dee13c03",
    "pattern": "V たら／（もし）A かったら／A だったら／N だったら、～",
    "title": "Kế hoạch ngày mai",
    "titleJp": "明日の計画",
    "vocab": [
      "晴れる（はれる）: trời quang",
      "雨（あめ）: mưa",
      "暇（ひま）: rảnh",
      "終わる（おわる）: xong"
    ],
    "pairs": [
      {
        "vi": "Nếu ngày mai trời quang, tôi sẽ đi công viên.",
        "jp": "明日晴れたら、公園へ行きます。"
      },
      {
        "vi": "Nếu trời mưa, tôi sẽ đọc sách ở nhà.",
        "jp": "雨だったら、家で本を読みます。"
      },
      {
        "vi": "Nếu bạn rảnh, hãy đến chơi nhé.",
        "jp": "暇だったら、遊びに来てください。"
      },
      {
        "vi": "Sau khi làm xong bài tập, tôi sẽ gọi điện cho bạn.",
        "jp": "宿題が終わったら、友達に電話します。"
      }
    ],
    "number": 97,
    "meaning": "Nếu.../Giả sử... (điều kiện giả định) ； Sau khi.../Khi... (trình tự thời gian)"
  },
  {
    "id": "3804a4e0-f248-45c0-b4dc-0ea4546f862d",
    "pattern": "V て／（いくら）A くて／A なで／N で + も、～",
    "title": "Quyết tâm học tập",
    "titleJp": "勉強を続ける",
    "vocab": [
      "忙しい（いそがしい）: bận",
      "難しい（むずかしい）: khó",
      "疲れる（つかれる）: mệt",
      "続ける（つづける）: tiếp tục"
    ],
    "pairs": [
      {
        "vi": "Dù bận, tôi vẫn học tiếng Nhật mỗi ngày.",
        "jp": "忙しくても、毎日日本語を勉強します。"
      },
      {
        "vi": "Dù chữ Hán khó, tôi vẫn học.",
        "jp": "漢字が難しくても、勉強します。"
      },
      {
        "vi": "Dù mệt, tôi vẫn đọc một trang sách.",
        "jp": "疲れていても、本を一ページ読みます。"
      },
      {
        "vi": "Dù là ngày nghỉ, tôi vẫn tiếp tục học.",
        "jp": "休みの日でも、勉強を続けます。"
      }
    ],
    "number": 98,
    "meaning": "Cho dù.../Mặc dù... (nhượng bộ, kết quả không như mong đợi/không thay đổi)"
  }
];
export function findN5TranslationLesson(id: string, pattern: string) {
  return n5TranslationLessons.find((lesson) => lesson.id === id) ??
    n5TranslationLessons.find((lesson) => lesson.pattern === pattern);
}
