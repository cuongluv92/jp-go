import type { ConversationLesson } from "./grammar-conversation-types";
import type { N5TranslationLesson } from "./n5-translation-lessons";
import type { ReadingReview } from "./reading-review-types";

export const n1TranslationLessons: N5TranslationLesson[] = [
  {
    "id": "91820418-143c-5a6f-9f42-c0bef0250b96",
    "number": 1,
    "pattern": "N をもって",
    "meaning": "Dùng một căn cứ hay phương thức để xác lập quyết định.",
    "title": "Một con số nói được gì?",
    "titleJp": "数字から見えないもの",
    "vocab": [
      "貸出（かしだし）: cho mượn",
      "把握（はあく）: nắm được tình hình",
      "指標（しひょう）: chỉ số dùng để đánh giá"
    ],
    "pairs": [
      {
        "jp": "市は、利用実態を把握するため、図書館での滞在時間も調べることにした。",
        "vi": "Để nắm tình hình sử dụng thực tế, thành phố quyết định khảo sát cả thời gian người dùng ở lại thư viện."
      },
      {
        "jp": "貸出冊数の減少だけをもって、夜の利用者が減ったと結論づけるのは早い。",
        "vi": "Chỉ dựa vào số sách cho mượn giảm mà kết luận số người dùng buổi tối đã giảm thì còn quá sớm."
      },
      {
        "jp": "暑い日に涼むために立ち寄る人もいれば、仕事帰りに資料を調べる人もいる。",
        "vi": "Có người ghé vào tránh nóng, cũng có người đến tra cứu tài liệu trên đường đi làm về."
      },
      {
        "jp": "どちらも貸出にはつながらない場合があるが、施設の役割を考えるうえでは見落とせない。",
        "vi": "Cả hai trường hợp có thể không dẫn đến việc mượn sách, nhưng đều đáng chú ý khi cân nhắc vai trò của thư viện."
      }
    ]
  },
  {
    "id": "e3419f4c-24b6-5671-8a34-e35f67d0b57d",
    "number": 2,
    "pattern": "N（の）いかんでは",
    "meaning": "Tùy tình hình hay kết quả, một khả năng cụ thể có thể xảy ra.",
    "title": "Mở thử hai buổi tối",
    "titleJp": "二晩から始める試行",
    "vocab": [
      "試行（しこう）: thử áp dụng trước khi quyết định",
      "集約（しゅうやく）: gom, tập trung",
      "見直す（みなおす）: xem xét lại"
    ],
    "pairs": [
      {
        "jp": "図書館は夜間の開館を週二日に集約することにしたが、曜日までは固定しなかった。",
        "vi": "Thư viện quyết định gom lịch mở cửa buổi tối vào hai ngày mỗi tuần, nhưng chưa ấn định lâu dài là ngày nào."
      },
      {
        "jp": "三か月の試行の結果いかんでは、相談の少ない曜日を別の曜日に替えることもある。",
        "vi": "Tùy kết quả ba tháng thử nghiệm, thư viện có thể đổi ngày có ít người đến tư vấn sang một ngày khác."
      },
      {
        "jp": "ただ、相談件数が少ない理由が、その曜日に来られないことなのか、支援が求められていないことなのかは、数字だけでは分からない。",
        "vi": "Tuy nhiên, chỉ nhìn số liệu thì không thể biết lượt tư vấn ít là vì người dùng không đến được hôm đó hay vì họ không cần hỗ trợ."
      },
      {
        "jp": "そこで、試行中は来館できなかった人の意見もウェブで受け付けることにした。",
        "vi": "Vì vậy, trong đợt thử nghiệm, thư viện quyết định nhận cả ý kiến qua mạng của những người không thể đến."
      }
    ]
  },
  {
    "id": "662bf4af-1a02-585c-a833-b07dfe86a2e7",
    "number": 3,
    "pattern": "N もさることながら",
    "meaning": "Thừa nhận tầm quan trọng của A rồi hướng sự chú ý sang B.",
    "title": "Điều không thể thay bằng tủ nhận sách",
    "titleJp": "ロッカーでは代えられない支援",
    "vocab": [
      "利便性（りべんせい）: mức độ tiện lợi",
      "受け渡し（うけわたし）: việc giao nhận",
      "肝心（かんじん）: điều quan trọng nhất trong tình huống"
    ],
    "pairs": [
      {
        "jp": "ロッカーを利用するようになって、閉館時刻を気にせず本を受け取れるようになった。",
        "vi": "Từ khi dùng tủ nhận sách, tôi có thể lấy sách mà không phải để ý giờ đóng cửa."
      },
      {
        "jp": "受け渡しの手軽さもさることながら、何を読むべきか迷ったときに相談できることにも、図書館ならではの価値がある。",
        "vi": "Việc giao nhận thuận tiện rất đáng kể, và khả năng hỏi ý kiến khi chưa biết nên đọc gì cũng là giá trị riêng của thư viện."
      },
      {
        "jp": "必要な資料の題名すら分からなければ、そもそもロッカーに取り寄せることはできない。",
        "vi": "Nếu ngay cả tên tài liệu cần tìm còn chưa biết thì ngay từ đầu đã không thể đặt tài liệu để nhận ở tủ."
      },
      {
        "jp": "仕組みを変える際に肝心なのは、便利になった手続きだけでなく、その前後にどんな支援が必要かも確かめることだ。",
        "vi": "Khi thay đổi cách vận hành, điều quan trọng là xem cả những hỗ trợ cần trước và sau thủ tục đã trở nên thuận tiện hơn."
      }
    ]
  }
];

export const n1Conversations: ConversationLesson[] = [
  {
    "id": "91820418-143c-5a6f-9f42-c0bef0250b96",
    "number": 1,
    "turns": [
      {
        "jp": "夜の貸出が減ったそうですね。あの時間はもう閉めるんですか。",
        "vi": "Nghe nói lượt mượn buổi tối giảm. Thư viện sắp đóng cửa vào giờ đó ạ?"
      },
      {
        "jp": "まだ決まっていません。その数字だけをもって判断するのは早いと思っています。",
        "vi": "Vẫn chưa quyết định. Chúng tôi cho rằng chỉ dựa vào con số ấy để phán đoán thì còn sớm."
      },
      {
        "jp": "助かります。私は仕事の帰りに寄って、ここで資料を読むだけの日も多いので。",
        "vi": "Vậy thì tốt quá. Tôi thường ghé sau giờ làm, nhiều hôm chỉ đọc tài liệu ở đây thôi."
      },
      {
        "jp": "そうした使い方も把握できるように、今度の調査では質問を増やす予定です。",
        "vi": "Để nắm được cả những cách sử dụng như vậy, chúng tôi định thêm câu hỏi vào đợt khảo sát tới."
      }
    ]
  },
  {
    "id": "e3419f4c-24b6-5671-8a34-e35f67d0b57d",
    "number": 2,
    "turns": [
      {
        "jp": "来月から夜は火曜と木曜だけですか。どちらも残業が多いんです。",
        "vi": "Từ tháng sau buổi tối chỉ mở thứ Ba và thứ Năm ạ? Cả hai hôm đó tôi thường phải tăng ca."
      },
      {
        "jp": "まずはその二日で試しますが、試行の結果いかんでは、別の曜日に変えることもあります。",
        "vi": "Trước mắt chúng tôi thử vào hai hôm ấy, nhưng tùy kết quả có thể đổi sang ngày khác."
      },
      {
        "jp": "来られない人も意見を出せますか。",
        "vi": "Người không đến được cũng có thể góp ý chứ ạ?"
      },
      {
        "jp": "はい。ウェブの意見欄に、利用しやすい曜日を書いていただけると助かります。",
        "vi": "Được ạ. Nếu anh chị ghi ngày thuận tiện vào mục góp ý trên web thì rất hữu ích cho chúng tôi."
      }
    ]
  },
  {
    "id": "662bf4af-1a02-585c-a833-b07dfe86a2e7",
    "number": 3,
    "turns": [
      {
        "jp": "ロッカーがあれば、図書館に行かなくても困らないと思っていたんだけどね。",
        "vi": "Tôi cứ nghĩ có tủ nhận sách thì không cần đến thư viện cũng chẳng sao."
      },
      {
        "jp": "何か探しているんですか。",
        "vi": "Anh đang tìm tài liệu gì à?"
      },
      {
        "jp": "古い地図なんです。題名が分からないから、予約の画面でどう探したらいいか分からなくて。",
        "vi": "Một tấm bản đồ cũ. Tôi không biết tên nên cũng chẳng biết tìm thế nào trên màn hình đặt trước."
      },
      {
        "jp": "受け取りの便利さもさることながら、そういうときに一緒に探せるのも、カウンターがある利点ですね。",
        "vi": "Nhận sách tiện là một chuyện. Những lúc như vậy có thể cùng anh tìm cũng là lợi thế của việc có quầy tư vấn."
      }
    ]
  }
];

export const n1ReadingReviews: ReadingReview[] = [
  {
    "start": 1,
    "title": "Khi số lượt mượn giảm",
    "titleJp": "貸出冊数だけで測れるか",
    "passage": "駅前の図書館では、昨年度から予約した本を駅の受取ロッカーで受け取れるようになった。導入後、来館者数も貸出冊数も減った。市の担当者は、利用が減った以上、夜間の開館時間を短縮しても影響は小さいと判断した。\n\nところが、司書が夜の利用者に話を聞くと、通勤帰りにロッカーを使う人がいる一方、仕事の後に資料を探し、司書に相談したうえで借りる本を決める人もいた。館内で資料を調べるだけで帰る人も少なくない。貸出冊数の減少だけをもって、夜間の開館が不要になったとは言い切れない。\n\nもっとも、従来の時間帯をすべて維持することにも無理がある。そこで司書は、夜間の開館を週二日に集約し、その二日は相談を受けられる職員を配置する試行を提案した。試行後は、貸出冊数に加え、相談を受けた件数と、希望する日に利用できなかった人の声も集めるという。試行の結果いかんでは、開館する曜日を見直す余地もある。\n\nロッカーの利便性もさることながら、利用者が何のために図書館に来るのかを把握することが肝心だ。貸出資料の受け渡しと調べ物の支援を同じ数字だけで評価すれば、片方の改善によって、もう片方の必要性が見えにくくなる。",
    "translationVi": "Từ năm tài chính trước, thư viện trước ga cho phép người dùng nhận sách đã đặt qua tủ nhận sách ở ga. Sau khi triển khai, cả số người đến thư viện lẫn số sách cho mượn đều giảm. Cán bộ thành phố cho rằng vì mức sử dụng đã giảm, việc rút ngắn giờ mở cửa buổi tối sẽ ít ảnh hưởng.\n\nThế nhưng khi thủ thư hỏi những người đến vào buổi tối, họ thấy có người dùng tủ nhận sách trên đường đi làm về, đồng thời cũng có người đến tìm tài liệu sau giờ làm, hỏi ý kiến thủ thư rồi mới quyết định mượn sách nào. Không ít người chỉ tra cứu tài liệu tại chỗ rồi về. Chỉ dựa vào số sách cho mượn giảm thì chưa thể khẳng định thư viện không cần mở buổi tối nữa.\n\nDù vậy, giữ toàn bộ khung giờ như trước cũng khó thực hiện. Vì thế, thủ thư đề xuất thử tập trung giờ mở cửa buổi tối vào hai ngày mỗi tuần và bố trí nhân viên có thể tư vấn vào hai ngày đó. Sau đợt thử, ngoài số sách cho mượn, họ sẽ thống kê số lượt tư vấn và thu thập ý kiến của những người không thể đến vào ngày mong muốn. Tùy kết quả thử nghiệm, vẫn có thể xem lại việc nên mở cửa vào những ngày nào.\n\nSự tiện lợi của tủ nhận sách đáng kể, và điều quan trọng nữa là hiểu người dùng đến thư viện để làm gì. Nếu chỉ dùng cùng một con số để đánh giá cả việc giao nhận sách lẫn việc hỗ trợ tra cứu, sự cải thiện ở một mặt có thể khiến nhu cầu ở mặt kia khó nhận ra hơn.",
    "questions": [
      {
        "q": "市の担当者の判断について、筆者が問題にしている点は何か。",
        "questionVi": "Tác giả thấy điểm nào có vấn đề trong nhận định của cán bộ thành phố?",
        "evidenceJp": "館内で資料を調べるだけで帰る人も少なくない。貸出冊数の減少だけをもって、夜間の開館が不要になったとは言い切れない。",
        "a": "貸出の数字には、館内で資料を調べたり相談したりする需要が十分に表れないこと。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "新しい受取方法を利用する人の数を、実際より少なく見積もっていること。",
            "vi": "Ước tính số người dùng cách nhận sách mới thấp hơn thực tế.",
            "explanationVi": "Bài không nói cán bộ đếm sai số người dùng tủ. Vấn đề nằm ở điều mà chỉ số cho mượn không phản ánh."
          },
          {
            "jp": "貸出の数字には、館内で資料を調べたり相談したりする需要が十分に表れないこと。",
            "vi": "Số liệu cho mượn không phản ánh đầy đủ nhu cầu tra cứu hoặc hỏi tư vấn tại thư viện.",
            "explanationVi": "Người chỉ dùng tài liệu tại chỗ không tạo lượt mượn. Nhu cầu hỏi thủ thư trước khi chọn sách cũng không thể suy ra chỉ từ số sách đã mượn."
          },
          {
            "jp": "夜間にしかロッカーを利用できない人の事情を見落としていること。",
            "vi": "Bỏ qua hoàn cảnh của những người chỉ có thể dùng tủ vào buổi tối.",
            "explanationVi": "Bài có nói người đi làm dùng tủ trên đường về, nhưng không nói họ chỉ dùng được vào ban đêm. Quyết định đang xét là giờ mở cửa thư viện."
          },
          {
            "jp": "開館時間を短縮すると、予約した本の受取場所も減ると考えていること。",
            "vi": "Cho rằng rút ngắn giờ mở cửa sẽ làm giảm cả số điểm nhận sách đặt trước.",
            "explanationVi": "Không có nhận định nào như vậy. Tủ ở ga và giờ mở cửa thư viện là hai dịch vụ được phân biệt trong bài."
          }
        ]
      },
      {
        "q": "試行後、相談件数と、希望日に利用できなかった人の声を集める意図として最も適切なものはどれか。",
        "questionVi": "Mục đích hợp lý nhất của việc thu thập số lượt tư vấn và ý kiến người không thể sử dụng vào ngày mong muốn là gì?",
        "evidenceJp": "試行の結果いかんでは、開館する曜日を見直す余地もある。",
        "a": "相談の機会を確保できたかを確かめ、開館日を集約したことで利用しにくくなった人がいないかも把握するため。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "相談を受けた職員の人数と、ロッカーを増設すべき駅の数を決めるため。",
            "vi": "Để quyết định số nhân viên đã tư vấn và số ga cần lắp thêm tủ.",
            "explanationVi": "Hai dữ liệu bổ sung nói về nhu cầu tư vấn và khả năng đến thư viện. Chúng không xác định số ga cần thêm tủ."
          },
          {
            "jp": "曜日にかかわらず、夜間の利用者を全員ロッカーへ誘導するため。",
            "vi": "Để hướng toàn bộ người sử dụng buổi tối sang tủ nhận sách bất kể ngày trong tuần.",
            "explanationVi": "Thử nghiệm giữ hai buổi có nhân viên tư vấn, cho thấy mục đích là duy trì một cơ hội được hỗ trợ trực tiếp."
          },
          {
            "jp": "相談件数が多い日だけを残し、来館できなかった人は評価から外すため。",
            "vi": "Để chỉ giữ ngày có nhiều lượt tư vấn và loại những người không đến được khỏi đánh giá.",
            "explanationVi": "Thủ thư chủ động thu ý kiến của chính nhóm không đến được, nên phương án này trái với thiết kế đánh giá."
          },
          {
            "jp": "相談の機会を確保できたかを確かめ、開館日を集約したことで利用しにくくなった人がいないかも把握するため。",
            "vi": "Để xem cơ hội được tư vấn có được duy trì không, đồng thời tìm hiểu liệu việc gom ngày mở cửa có khiến ai khó sử dụng hơn không.",
            "explanationVi": "Số lượt tư vấn cho thấy mức dùng dịch vụ vào ngày mở. Ý kiến của nhóm vắng mặt giúp phát hiện nhu cầu bị bỏ sót ngay cả khi số lượt tư vấn cao."
          }
        ]
      },
      {
        "q": "筆者が最も伝えたいことは何か。",
        "questionVi": "Điều tác giả muốn nhấn mạnh nhất là gì?",
        "evidenceJp": "貸出資料の受け渡しと調べ物の支援を同じ数字だけで評価すれば、片方の改善によって、もう片方の必要性が見えにくくなる。",
        "a": "目的の異なるサービスを評価するときは、それぞれの利用実態が分かる指標を用いる必要がある。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "目的の異なるサービスを評価するときは、それぞれの利用実態が分かる指標を用いる必要がある。",
            "vi": "Khi đánh giá các dịch vụ có mục đích khác nhau, cần dùng chỉ số cho thấy tình hình sử dụng của từng dịch vụ.",
            "explanationVi": "Đoạn cuối nêu nguyên tắc chung. Chỉ số cho mượn đo một mặt, còn tư vấn và khả năng tiếp cận cần thêm chứng cứ riêng."
          },
          {
            "jp": "施設の運営時間を変更するときは、利用者の希望をすべて満たすまで試行を繰り返すべきだ。",
            "vi": "Khi đổi giờ hoạt động, nên tiếp tục thử đến khi đáp ứng mọi nguyện vọng.",
            "explanationVi": "Bài thừa nhận giới hạn nguồn lực và đề xuất cân nhắc điều chỉnh theo kết quả. Không đặt mục tiêu đáp ứng tất cả."
          },
          {
            "jp": "ロッカーと対面相談のうち、どちらか一方に予算を集中させるべきだ。",
            "vi": "Nên dồn ngân sách vào một trong hai dịch vụ, tủ nhận sách hoặc tư vấn trực tiếp.",
            "explanationVi": "Bài xem cả hai dịch vụ đều có giá trị riêng, không đề nghị dùng ngân sách để chọn bỏ một dịch vụ."
          },
          {
            "jp": "貸出冊数は利用者数ほど正確な数字ではないため、今後は集計をやめるべきだ。",
            "vi": "Số sách cho mượn kém chính xác hơn số người dùng nên từ nay cần ngừng thống kê.",
            "explanationVi": "Bài đề xuất giữ số sách cho mượn rồi bổ sung thêm chỉ số. Nhược điểm ở phạm vi phản ánh, không phải độ chính xác của phép đếm."
          }
        ]
      }
    ]
  }
];

export function findN1TranslationLesson(id: string): N5TranslationLesson | undefined {
  return n1TranslationLessons.find((lesson) => lesson.id === id);
}
