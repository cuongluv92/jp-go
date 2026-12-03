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
        "vi": "Khi thay đổi cơ chế vận hành, điều quan trọng là xem xét không chỉ thủ tục đã trở nên thuận tiện mà còn cả những hỗ trợ cần thiết trước và sau thủ tục đó."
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
            "jp": "貸出冊数の減少を、ロッカーでの受取方法の変更だけで説明していること。",
            "vi": "Giải thích việc giảm số sách cho mượn chỉ bằng thay đổi phương thức nhận sách qua tủ.",
            "explanationVi": "Bài không xác định một nguyên nhân duy nhất cho sự sụt giảm; điểm chính là số liệu không phản ánh nhu cầu tra cứu và tư vấn."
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
            "jp": "相談を希望する人が多い曜日を特定し、その曜日だけロッカーの利用時間を延ばすため。",
            "vi": "Để xác định ngày nhiều người muốn được tư vấn và chỉ kéo dài giờ sử dụng tủ vào ngày đó.",
            "explanationVi": "Thử nghiệm nhằm đánh giá cơ hội tư vấn và nhu cầu bị bỏ sót, không nhằm điều chỉnh giờ của tủ."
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
            "jp": "新しい受取方法を導入した施設では、従来の利用指標を新しい指標に置き換える必要がある。",
            "vi": "Cơ sở áp dụng cách nhận mới cần thay chỉ số sử dụng cũ bằng chỉ số mới.",
            "explanationVi": "Bài chủ trương bổ sung chỉ số phù hợp với từng dịch vụ, không bỏ chỉ số cho mượn."
          }
        ]
      }
    ]
  }
];

export function findN1TranslationLesson(id: string): N5TranslationLesson | undefined {
  return n1TranslationLessons.find((lesson) => lesson.id === id);
}

// N1 workbook continuation, original bilingual material (lessons 04–108).
n1TranslationLessons.push(...[
  {
    "id": "6dce1e67-5f7f-55f2-a64e-4f2b407055dc",
    "number": 4,
    "pattern": "～なくして（は）",
    "meaning": "Nếu thiếu điều kiện này thì không thể đạt mục tiêu.",
    "title": "Sự cố tại nhà cung cấp",
    "titleJp": "仕入先で起きた被害",
    "vocab": [
      "仕入先（しいれさき）: nhà cung cấp",
      "浸水（しんすい）: ngập nước",
      "把握（はあく）: nắm được tình hình"
    ],
    "pairs": [
      {
        "jp": "大雨で主要な仕入先の工場が浸水し、部品の納入が遅れるとの連絡が入った。",
        "vi": "Do mưa lớn làm ngập nhà máy của nhà cung cấp chính, chúng tôi nhận được thông báo rằng linh kiện sẽ giao chậm."
      },
      {
        "jp": "調達部は代替品を探し始めたが、在庫の正確な把握なくしては、どの製品を優先すべきか判断できない。",
        "vi": "Bộ phận thu mua bắt đầu tìm linh kiện thay thế, nhưng nếu không nắm chính xác tồn kho thì không thể quyết định nên ưu tiên sản phẩm nào."
      },
      {
        "jp": "そこで、各製造ラインの担当者に、使用予定数と現在庫を照合してもらうことにした。",
        "vi": "Vì vậy, họ quyết định nhờ người phụ trách từng dây chuyền đối chiếu số lượng dự kiến sử dụng với tồn kho hiện tại."
      },
      {
        "jp": "結果がそろい次第、納期を守れる注文と日程調整が必要な注文を区別する方針だ。",
        "vi": "Ngay khi có đủ kết quả, họ sẽ phân loại đơn hàng có thể giao đúng hạn và đơn cần điều chỉnh lịch."
      }
    ]
  },
  {
    "id": "930648ee-0e8b-5c39-87f8-f0c27c40934f",
    "number": 5,
    "pattern": "N ～を踏まえて",
    "meaning": "Lấy kết quả, tình hình hay ý kiến làm căn cứ cho hành động tiếp theo.",
    "title": "Chọn phương án thay thế",
    "titleJp": "代替案をどう選ぶか",
    "vocab": [
      "代替（だいたい）: thay thế",
      "適合（てきごう）: phù hợp tiêu chuẩn",
      "検証（けんしょう）: kiểm chứng"
    ],
    "pairs": [
      {
        "jp": "在庫を確認したところ、今週の生産には支障がないことが分かった。",
        "vi": "Sau khi kiểm tra tồn kho, chúng tôi biết rằng sản xuất tuần này chưa bị ảnh hưởng."
      },
      {
        "jp": "一方、代替部品の寸法は同じでも、耐久性が従来の仕様を満たすとは限らない。",
        "vi": "Mặt khác, dù kích thước linh kiện thay thế giống nhau, chưa chắc độ bền đáp ứng thông số trước đây."
      },
      {
        "jp": "品質管理部は、試験結果を踏まえて採用の可否を判断することにした。",
        "vi": "Bộ phận quản lý chất lượng quyết định dựa vào kết quả thử nghiệm để xác định có sử dụng được hay không."
      },
      {
        "jp": "価格や納期だけでなく、長期使用時の安全性についても検証する必要がある。",
        "vi": "Cần kiểm chứng cả độ an toàn khi sử dụng lâu dài, chứ không chỉ giá cả và thời hạn giao hàng."
      }
    ]
  },
  {
    "id": "947933e1-88f4-5a67-96a9-ec2ed6f58a28",
    "number": 6,
    "pattern": "N ～を余儀なくされる",
    "meaning": "Bị hoàn cảnh khách quan buộc phải làm điều không mong muốn.",
    "title": "Điều chỉnh lịch giao hàng",
    "titleJp": "納期の見直し",
    "vocab": [
      "延期（えんき）: hoãn",
      "代替品（だいたいひん）: sản phẩm thay thế",
      "損失（そんしつ）: tổn thất"
    ],
    "pairs": [
      {
        "jp": "耐久試験の結果、代替品は一部の製品にしか使用できないことが判明した。",
        "vi": "Kết quả thử độ bền cho thấy linh kiện thay thế chỉ dùng được cho một số sản phẩm."
      },
      {
        "jp": "残りの製品については、従来の部品が届くまで出荷の延期を余儀なくされた。",
        "vi": "Với những sản phẩm còn lại, chúng tôi buộc phải hoãn xuất hàng cho đến khi linh kiện cũ được giao tới."
      },
      {
        "jp": "営業担当者は、延期の理由と新たな見通しを顧客ごとに説明した。",
        "vi": "Nhân viên kinh doanh giải thích cho từng khách lý do trì hoãn và dự kiến mới."
      },
      {
        "jp": "短期的な損失は避けられないものの、品質上の問題を抱えたまま出荷する事態は防げた。",
        "vi": "Dù không tránh được thiệt hại ngắn hạn, chúng tôi đã tránh được việc xuất hàng khi vẫn còn vấn đề về chất lượng."
      }
    ]
  },
  {
    "id": "c92dc12f-e096-50fd-9c49-9e4fb72d4075",
    "number": 7,
    "pattern": "N／Vる ～にとどまらず",
    "meaning": "Không chỉ giới hạn ở một phạm vi mà còn mở rộng ra ngoài.",
    "title": "Thông tin không chỉ dành cho du khách",
    "titleJp": "観光客だけではない情報の需要",
    "vocab": [
      "多言語（たげんご）: đa ngôn ngữ",
      "生活情報（せいかつじょうほう）: thông tin đời sống",
      "在住（ざいじゅう）: cư trú"
    ],
    "pairs": [
      {
        "jp": "市は外国人観光客向けに多言語の案内サイトを整備してきた。",
        "vi": "Thành phố đã xây dựng trang hướng dẫn đa ngôn ngữ dành cho khách du lịch nước ngoài."
      },
      {
        "jp": "しかし、調査で明らかになった需要は観光情報にとどまらず、ごみの出し方や医療機関の利用方法にも及んだ。",
        "vi": "Tuy nhiên, nhu cầu được làm rõ qua khảo sát không chỉ giới hạn ở thông tin du lịch mà còn bao gồm cách đổ rác và cách sử dụng các cơ sở y tế."
      },
      {
        "jp": "長期在住者であっても、制度の変更に気づかないまま手続きに行くことがあるという。",
        "vi": "Theo khảo sát, ngay cả người cư trú lâu năm đôi khi vẫn đi làm thủ tục mà chưa biết quy định đã thay đổi."
      },
      {
        "jp": "市は対象者を広げ、生活に必要な情報を優先的に更新することにした。",
        "vi": "Thành phố quyết định mở rộng đối tượng và ưu tiên cập nhật thông tin cần thiết cho đời sống."
      }
    ]
  },
  {
    "id": "15351c04-bba6-59a5-ae4d-8db17807a6d8",
    "number": 8,
    "pattern": "N ～に即して／～に則して",
    "meaning": "Dựa sát thực tế; tuân theo quy tắc hoặc chuẩn mực.",
    "title": "Sửa nội dung theo tình huống thực tế",
    "titleJp": "実情に即した案内",
    "vocab": [
      "実情（じつじょう）: tình hình thực tế",
      "窓口（まどぐち）: quầy tiếp nhận",
      "改訂（かいてい）: sửa đổi nội dung"
    ],
    "pairs": [
      {
        "jp": "従来の案内文は条例の表現をそのまま訳したものが多く、初めて読む人には分かりにくかった。",
        "vi": "Nhiều bản hướng dẫn cũ dịch nguyên cách diễn đạt trong quy định nên khó hiểu với người lần đầu đọc."
      },
      {
        "jp": "担当課は、窓口で実際に寄せられた質問に即して説明の順序を組み替えた。",
        "vi": "Bộ phận phụ trách sắp xếp lại thứ tự giải thích dựa sát vào những câu hỏi thực tế tại quầy."
      },
      {
        "jp": "ただし、必要書類や期限については、現行の規則に則して記載する必要がある。",
        "vi": "Tuy nhiên, về hồ sơ cần thiết và thời hạn, nội dung phải tuân theo quy định hiện hành."
      },
      {
        "jp": "分かりやすさを重視することと、制度上の要件を正確に伝えることは両立させなければならない。",
        "vi": "Phải cân bằng cả việc dễ hiểu lẫn việc truyền đạt chính xác các điều kiện của quy định."
      }
    ]
  },
  {
    "id": "362d1381-afcc-508a-a2a8-73f77a069a62",
    "number": 9,
    "pattern": "N ～を限りに",
    "meaning": "Lấy N làm mốc cuối để chấm dứt một hoạt động hoặc trạng thái.",
    "title": "Chuyển sang cách cập nhật mới",
    "titleJp": "古い案内の配布終了",
    "vocab": [
      "配布（はいふ）: phát tài liệu",
      "廃止（はいし）: bãi bỏ",
      "周知（しゅうち）: thông báo rộng rãi"
    ],
    "pairs": [
      {
        "jp": "情報を迅速に更新できるようになった一方、紙の案内を必要とする住民もいる。",
        "vi": "Trong khi thông tin có thể được cập nhật nhanh chóng, vẫn có cư dân cần bản hướng dẫn giấy."
      },
      {
        "jp": "市は今月を限りに、改訂前の冊子の配布を終了することにした。",
        "vi": "Thành phố quyết định lấy tháng này làm mốc cuối phát bản hướng dẫn cũ chưa sửa đổi."
      },
      {
        "jp": "来月からは新しい冊子を用意し、内容が変わった場合はウェブと窓口の双方で周知する。",
        "vi": "Từ tháng sau, thành phố sẽ chuẩn bị bản hướng dẫn mới và nếu nội dung thay đổi sẽ thông báo cả trên web và tại quầy."
      },
      {
        "jp": "単に紙をなくすのではなく、必要な人に最新の情報が届く仕組みに改めることが目的だ。",
        "vi": "Mục tiêu không phải đơn thuần bỏ giấy, mà là chuyển sang cơ chế giúp thông tin mới nhất đến với người cần."
      }
    ]
  },
  {
    "id": "33c53613-362b-5830-bb1d-72b47827095b",
    "number": 10,
    "pattern": "N ～を皮切りに",
    "meaning": "Bắt đầu bằng một sự kiện rồi tiếp tục mở rộng.",
    "title": "Triển lãm ký ức khu phố",
    "titleJp": "町の記憶を集める展覧会",
    "vocab": [
      "寄贈（きぞう）: hiến tặng",
      "巡回（じゅんかい）: lưu động, đi qua nhiều nơi",
      "所蔵（しょぞう）: lưu giữ trong bộ sưu tập"
    ],
    "pairs": [
      {
        "jp": "市立博物館は、住民から寄贈された古い写真を整理している。",
        "vi": "Bảo tàng thành phố đang sắp xếp những bức ảnh cũ được người dân hiến tặng."
      },
      {
        "jp": "来月の駅前会場での展示を皮切りに、市内五か所で巡回展を開く予定だ。",
        "vi": "Bắt đầu từ triển lãm tại địa điểm trước ga vào tháng tới, bảo tàng dự kiến tổ chức triển lãm lưu động ở năm nơi trong thành phố."
      },
      {
        "jp": "会場ごとに、その地区の暮らしを知る人から写真の説明を聞く機会も設ける。",
        "vi": "Tại mỗi địa điểm, họ cũng sẽ tạo cơ hội nghe những người am hiểu đời sống khu vực giải thích về các bức ảnh."
      },
      {
        "jp": "集まった情報は、展示終了後も所蔵資料の記録として残すことになっている。",
        "vi": "Thông tin thu thập được sẽ tiếp tục lưu dưới dạng hồ sơ tư liệu của bảo tàng ngay cả sau khi triển lãm kết thúc."
      }
    ]
  },
  {
    "id": "09b79eca-61ab-57cb-8157-bdb40012e63f",
    "number": 11,
    "pattern": "N ～に至るまで",
    "meaning": "Nhấn phạm vi rộng, bao gồm cả điểm cuối hoặc chi tiết nhỏ.",
    "title": "Chuẩn bị cho nhiều đối tượng",
    "titleJp": "誰もが見られる展示に",
    "vocab": [
      "配慮（はいりょ）: sự lưu tâm",
      "導線（どうせん）: lối di chuyển",
      "試作（しさく）: chế tạo thử"
    ],
    "pairs": [
      {
        "jp": "巡回展の準備では、高齢者や子ども連れの来場者にも配慮する必要がある。",
        "vi": "Khi chuẩn bị triển lãm lưu động, cần lưu tâm cả khách lớn tuổi và người đi cùng trẻ nhỏ."
      },
      {
        "jp": "展示台の高さから案内板の文字の大きさに至るまで、担当者は実際の会場で確かめた。",
        "vi": "Người phụ trách kiểm tra tại địa điểm thực tế mọi thứ, từ độ cao bục trưng bày đến cả cỡ chữ trên bảng hướng dẫn."
      },
      {
        "jp": "車椅子を利用する人の意見を聞き、入口付近の導線も変更した。",
        "vi": "Sau khi nghe ý kiến người dùng xe lăn, họ cũng thay đổi lối di chuyển gần cửa vào."
      },
      {
        "jp": "試作した案内板を使ってもらい、読みにくい箇所を修正してから印刷する。",
        "vi": "Họ nhờ khách dùng thử bảng hướng dẫn mẫu, sửa những chỗ khó đọc rồi mới in."
      }
    ]
  },
  {
    "id": "5116520e-db39-562b-922c-507c05982ee4",
    "number": 12,
    "pattern": "N1 ～ならではの N2／N ～ならではだ",
    "meaning": "Đặc điểm, giá trị chỉ riêng N mới có.",
    "title": "Giá trị của người kể chuyện",
    "titleJp": "地元ならではの語り",
    "vocab": [
      "解説（かいせつ）: lời giải thích",
      "裏付け（うらづけ）: căn cứ xác thực",
      "聞き取り（ききとり）: phỏng vấn thu thập thông tin"
    ],
    "pairs": [
      {
        "jp": "最初の展示では、写真に写った店の名前を知らない若い来場者が多かった。",
        "vi": "Tại triển lãm đầu tiên, nhiều khách trẻ không biết tên những cửa hàng xuất hiện trong ảnh."
      },
      {
        "jp": "そこで、かつてその通りで働いていた住民に解説を頼んだ。",
        "vi": "Vì vậy, bảo tàng nhờ những người từng làm việc trên con phố ấy giải thích."
      },
      {
        "jp": "当時の暮らしを体験した人ならではの語りに、来場者は熱心に耳を傾けた。",
        "vi": "Khách tham quan chăm chú lắng nghe những câu chuyện mang nét riêng của những người đã trải qua đời sống thời đó."
      },
      {
        "jp": "ただし、個人の記憶には違いもあるため、博物館は聞き取りの内容を他の資料と照合する。",
        "vi": "Tuy nhiên, vì ký ức mỗi người có thể khác nhau, bảo tàng đối chiếu nội dung phỏng vấn với các tư liệu khác."
      }
    ]
  },
  {
    "id": "2eef5756-93e1-59f2-8006-879616b9577b",
    "number": 13,
    "pattern": "N ～にあって",
    "meaning": "Trong hoàn cảnh đặc biệt, thường trang trọng.",
    "title": "Khi khu phố mất điện",
    "titleJp": "停電下の情報共有",
    "vocab": [
      "停電（ていでん）: mất điện",
      "掲示（けいじ）: niêm yết",
      "復旧（ふっきゅう）: khôi phục"
    ],
    "pairs": [
      {
        "jp": "台風の影響で、町の一部では翌朝まで停電が続いた。",
        "vi": "Do ảnh hưởng của bão, một phần thị trấn mất điện đến sáng hôm sau."
      },
      {
        "jp": "通信手段が限られる状況にあって、住民に確実に情報を届ける方法が課題となった。",
        "vi": "Trong tình cảnh phương tiện liên lạc bị hạn chế, cách chuyển thông tin chắc chắn đến người dân trở thành vấn đề cần giải quyết."
      },
      {
        "jp": "自治会は集会所に掲示板を設け、給水場所や復旧の見通しを知らせた。",
        "vi": "Hội dân cư đặt bảng thông báo tại nhà sinh hoạt cộng đồng để báo địa điểm cấp nước và triển vọng khôi phục."
      },
      {
        "jp": "情報が更新されるたびに時刻を書き添え、古い情報との混同を防いだ。",
        "vi": "Mỗi lần cập nhật thông tin, họ ghi thêm thời điểm để tránh nhầm lẫn với thông tin cũ."
      }
    ]
  },
  {
    "id": "7dddc497-ade8-5d4d-8127-6667ae15ede7",
    "number": 14,
    "pattern": "N ～をものともせず",
    "meaning": "Không coi khó khăn là trở ngại, vượt qua trở ngại để hành động.",
    "title": "Những người duy trì hỗ trợ",
    "titleJp": "支援をつなぐ人々",
    "vocab": [
      "支障（ししょう）: trở ngại",
      "迂回（うかい）: đi đường vòng",
      "連携（れんけい）: phối hợp"
    ],
    "pairs": [
      {
        "jp": "停電が解消しても、一部の道路では倒木による通行規制が続いた。",
        "vi": "Dù đã hết mất điện, một số con đường vẫn bị hạn chế lưu thông vì cây đổ."
      },
      {
        "jp": "支援団体の職員は、度重なる予定変更をものともせず、通行可能な経路を確認しながら物資を届けた。",
        "vi": "Nhân viên nhóm hỗ trợ không nản trước việc lịch trình thay đổi nhiều lần, vừa kiểm tra tuyến đường có thể đi vừa chuyển hàng cứu trợ."
      },
      {
        "jp": "ただ、無理な移動は避け、道路管理者と連携して迂回路を選んだ。",
        "vi": "Tuy vậy, họ tránh di chuyển mạo hiểm và phối hợp với đơn vị quản lý đường để chọn tuyến vòng."
      },
      {
        "jp": "各地区の担当者と到着時刻を共有したことで、配布にも大きな支障は出なかった。",
        "vi": "Nhờ chia sẻ giờ đến với người phụ trách từng khu vực, việc phân phát cũng không gặp trở ngại lớn."
      }
    ]
  },
  {
    "id": "cfc9e878-e193-5636-a7c8-2569108abd91",
    "number": 15,
    "pattern": "N ～にもまして",
    "meaning": "Hơn cả mốc so sánh, hơn những lần trước.",
    "title": "Rút kinh nghiệm từ sự cố",
    "titleJp": "これまでにもまして大切なこと",
    "vocab": [
      "検証（けんしょう）: kiểm chứng",
      "備蓄（びちく）: dự trữ",
      "改善策（かいぜんさく）: biện pháp cải thiện"
    ],
    "pairs": [
      {
        "jp": "自治会は台風の後、情報共有と物資配布について住民から意見を集めた。",
        "vi": "Sau bão, hội dân cư thu thập ý kiến người dân về chia sẻ thông tin và phân phát vật tư."
      },
      {
        "jp": "今回の経験から、これまでにもまして日頃の連絡体制が重要だと感じたという声が多かった。",
        "vi": "Nhiều người cho biết qua trải nghiệm lần này, họ càng thấy hệ thống liên lạc thường ngày quan trọng hơn trước."
      },
      {
        "jp": "備蓄品を増やすだけではなく、必要な人に物資が届く仕組みも検証することになった。",
        "vi": "Họ quyết định không chỉ tăng vật tư dự trữ mà còn kiểm chứng cơ chế đưa vật tư đến người cần."
      },
      {
        "jp": "次の防災訓練では、改善策が実際に機能するかを確かめる予定だ。",
        "vi": "Trong buổi diễn tập phòng chống thiên tai tiếp theo, họ dự kiến kiểm tra xem biện pháp cải thiện có thực sự hoạt động không."
      }
    ]
  },
  {
    "id": "83c50983-b261-517a-aa28-7f7f7809afc9",
    "number": 16,
    "pattern": "Nの／Vる ～かたわら",
    "meaning": "Song song với công việc chính, duy trì hoạt động khác.",
    "title": "Người gìn giữ nghề truyền thống",
    "titleJp": "仕事のかたわら技を伝える",
    "vocab": [
      "継承（けいしょう）: kế thừa",
      "工房（こうぼう）: xưởng thủ công",
      "後継者（こうけいしゃ）: người kế nghiệp"
    ],
    "pairs": [
      {
        "jp": "山間の町には、長年受け継がれてきた木工技術がある。",
        "vi": "Ở thị trấn miền núi có kỹ thuật chế tác gỗ được truyền lại nhiều năm."
      },
      {
        "jp": "地元の職人は、製品を作るかたわら、週末に初心者向けの教室を開いている。",
        "vi": "Người thợ địa phương vừa duy trì công việc làm sản phẩm, vừa mở lớp dành cho người mới vào cuối tuần."
      },
      {
        "jp": "後継者をすぐに育てることは難しいが、まず技術に触れる機会を増やしたいという。",
        "vi": "Ông cho biết khó đào tạo ngay người kế nghiệp, nhưng trước hết muốn tăng cơ hội tiếp xúc với kỹ thuật."
      },
      {
        "jp": "参加者の中には、何度も工房に通い、道具の扱いを学び始めた人もいる。",
        "vi": "Trong số người tham gia, có người đã nhiều lần đến xưởng và bắt đầu học cách sử dụng dụng cụ."
      }
    ]
  },
  {
    "id": "ec045d02-a871-56d8-830e-b4909976939e",
    "number": 17,
    "pattern": "N／Vます ～がてら",
    "meaning": "Nhân tiện một hoạt động, thực hiện thêm hoạt động khác.",
    "title": "Một chuyến ghé thăm xưởng",
    "titleJp": "散歩がてら工房へ",
    "vocab": [
      "端材（はざい）: gỗ thừa, vật liệu thừa",
      "見学（けんがく）: tham quan học hỏi",
      "手入れ（ていれ）: chăm sóc, bảo dưỡng"
    ],
    "pairs": [
      {
        "jp": "工房の近くには、地元の材料を使った作品を展示する小さな施設がある。",
        "vi": "Gần xưởng có một cơ sở nhỏ trưng bày tác phẩm sử dụng vật liệu địa phương."
      },
      {
        "jp": "休日に散歩がてら立ち寄った住民が、端材を使った作品に興味を持つこともある。",
        "vi": "Có người dân ngày nghỉ nhân tiện đi dạo ghé qua rồi quan tâm đến sản phẩm làm từ gỗ thừa."
      },
      {
        "jp": "展示の担当者は、作品だけでなく道具の手入れについても説明している。",
        "vi": "Người phụ trách trưng bày giải thích không chỉ về tác phẩm mà cả việc bảo dưỡng dụng cụ."
      },
      {
        "jp": "見学をきっかけに、翌月の体験教室に申し込む人も出てきた。",
        "vi": "Từ cơ hội tham quan, một số người đã đăng ký lớp trải nghiệm tháng sau."
      }
    ]
  },
  {
    "id": "42ea7ba7-bb4a-5c95-814b-6ea1ea2fadd3",
    "number": 18,
    "pattern": "N／Vる ～にかたくない",
    "meaning": "Không khó hình dung hoặc suy đoán từ căn cứ.",
    "title": "Điều không thể học trong một ngày",
    "titleJp": "一日では身につかない技術",
    "vocab": [
      "試行錯誤（しこうさくご）: thử và sai",
      "習得（しゅうとく）: học thành thạo",
      "根気（こんき）: sự kiên trì"
    ],
    "pairs": [
      {
        "jp": "体験教室に参加した人は、木材の性質によって道具の使い方を変える必要があることを知った。",
        "vi": "Người tham gia lớp trải nghiệm biết rằng phải thay đổi cách dùng dụng cụ tùy đặc tính của gỗ."
      },
      {
        "jp": "初心者が小さな作品を一つ仕上げるだけでも、何度も試行錯誤する。",
        "vi": "Ngay cả để hoàn thiện một sản phẩm nhỏ, người mới cũng phải thử và sửa nhiều lần."
      },
      {
        "jp": "この様子を見れば、職人が技術を習得するまでにどれほどの根気を要したかは想像にかたくない。",
        "vi": "Nhìn cảnh này, không khó hình dung người thợ đã phải kiên trì đến mức nào để thành thạo kỹ thuật."
      },
      {
        "jp": "教室では、完成品の出来栄えだけでなく、失敗から何を学んだかも大切にしている。",
        "vi": "Trong lớp, người ta coi trọng không chỉ chất lượng sản phẩm hoàn thành mà cả điều học được từ thất bại."
      }
    ]
  },
  {
    "id": "d03bb5ee-5444-57c8-be6b-89f26449f765",
    "number": 19,
    "pattern": "N／普通形の ～にひきかえ",
    "meaning": "Trái ngược với N hoặc sự việc đã nêu.",
    "title": "Kho tư liệu hai khu vực",
    "titleJp": "二つの地域の資料保存",
    "vocab": [
      "保管（ほかん）: bảo quản",
      "劣化（れっか）: xuống cấp",
      "目録（もくろく）: danh mục"
    ],
    "pairs": [
      {
        "jp": "市は合併前の二つの地域から引き継いだ資料の保管状況を調査した。",
        "vi": "Thành phố khảo sát tình trạng bảo quản tư liệu tiếp nhận từ hai khu vực trước khi sáp nhập."
      },
      {
        "jp": "旧市街では目録が整備されているのにひきかえ、山間部の資料は分類すら済んでいなかった。",
        "vi": "Trái với khu phố cũ đã có danh mục hoàn chỉnh, tư liệu ở vùng núi thậm chí còn chưa được phân loại."
      },
      {
        "jp": "紙の劣化も進んでおり、そのままでは記録を失うおそれがある。",
        "vi": "Giấy cũng đang xuống cấp; nếu để nguyên, có nguy cơ mất các ghi chép."
      },
      {
        "jp": "担当者は、利用者数よりも資料の保存状態を優先して予算を配分することにした。",
        "vi": "Người phụ trách quyết định phân bổ ngân sách ưu tiên tình trạng bảo quản hơn số người sử dụng."
      }
    ]
  },
  {
    "id": "c9a80da8-9dfe-50bc-81ce-543e037ecd49",
    "number": 20,
    "pattern": "N ～に至っては",
    "meaning": "Riêng đến trường hợp N thì còn nghiêm trọng hoặc đáng chú ý hơn.",
    "title": "Tư liệu không thể nhận dạng",
    "titleJp": "出所の分からない資料",
    "vocab": [
      "出所（でどころ）: nguồn gốc",
      "照合（しょうごう）: đối chiếu",
      "聞き取り（ききとり）: thu thập thông tin qua phỏng vấn"
    ],
    "pairs": [
      {
        "jp": "調査では、作成された年代が不明な資料が何点も見つかった。",
        "vi": "Trong đợt khảo sát, người ta tìm thấy nhiều tư liệu không rõ niên đại."
      },
      {
        "jp": "寄贈者の名前が残っていない写真に至っては、どこで撮影されたのかも分からなかった。",
        "vi": "Riêng những bức ảnh không còn tên người hiến tặng thì ngay cả địa điểm chụp cũng không rõ."
      },
      {
        "jp": "担当者は古い地図と写真を照合し、住民への聞き取りも始めた。",
        "vi": "Người phụ trách đối chiếu ảnh với bản đồ cũ và bắt đầu phỏng vấn người dân."
      },
      {
        "jp": "分からない情報を推測だけで確定させず、確認できた事実と区別して記録する方針だ。",
        "vi": "Chủ trương là không xác định thông tin chưa rõ chỉ bằng suy đoán, mà ghi riêng với sự thật đã xác minh."
      }
    ]
  },
  {
    "id": "4a125ebe-1edb-5343-bab8-24a00c3eaa03",
    "number": 21,
    "pattern": "N ～はおろか",
    "meaning": "Đừng nói tới N; ngay cả điều cơ bản hơn cũng không…",
    "title": "Tìm tư liệu từ xa",
    "titleJp": "遠隔で資料を探すには",
    "vocab": [
      "閲覧（えつらん）: xem tư liệu",
      "所蔵（しょぞう）: lưu giữ",
      "公開（こうかい）: công khai"
    ],
    "pairs": [
      {
        "jp": "保存作業が進み、資料の状態は少しずつ改善してきた。",
        "vi": "Công tác bảo quản tiến triển, tình trạng tư liệu dần được cải thiện."
      },
      {
        "jp": "しかし、現状では遠方の利用者は資料の閲覧はおろか、何が所蔵されているのかさえ確認できない。",
        "vi": "Tuy nhiên, hiện nay người ở xa đừng nói đến việc xem tư liệu, ngay cả biết có những tư liệu gì cũng không thể xác nhận."
      },
      {
        "jp": "すべてを電子化するには時間がかかるため、まず公開できる目録を作ることになった。",
        "vi": "Do số hóa toàn bộ cần thời gian, trước hết người ta quyết định lập danh mục có thể công khai."
      },
      {
        "jp": "目録に保存状態と問い合わせ先を添えれば、来館前に必要な手続きが分かる。",
        "vi": "Nếu bổ sung tình trạng bảo quản và nơi liên hệ vào danh mục, người dùng sẽ biết thủ tục cần thiết trước khi đến."
      }
    ]
  },
  {
    "id": "03690c75-19ad-5675-9740-0ba4f3a2703a",
    "number": 22,
    "pattern": "N ～をよそに",
    "meaning": "Phớt lờ, không quan tâm tới N.",
    "title": "Kế hoạch cải tạo khu phố",
    "titleJp": "住民の声と再開発",
    "vocab": [
      "再開発（さいかいはつ）: tái phát triển",
      "懸念（けねん）: lo ngại",
      "着工（ちゃっこう）: khởi công"
    ],
    "pairs": [
      {
        "jp": "商店街では老朽化した建物を改修する計画が立てられた。",
        "vi": "Tại phố mua sắm, một kế hoạch cải tạo các tòa nhà xuống cấp được lập ra."
      },
      {
        "jp": "住民は工事中の通行や営業への影響を心配していた。",
        "vi": "Cư dân lo lắng về ảnh hưởng của thi công tới việc đi lại và kinh doanh."
      },
      {
        "jp": "ところが、住民の懸念をよそに、事業者は説明会を開かず着工日を公表した。",
        "vi": "Thế nhưng, bất chấp lo ngại của cư dân, chủ dự án công bố ngày khởi công mà không tổ chức buổi giải thích."
      },
      {
        "jp": "商店会は工事の中止ではなく、着工前の協議を求めることにした。",
        "vi": "Hiệp hội tiểu thương quyết định yêu cầu thảo luận trước khi khởi công, chứ không yêu cầu dừng thi công."
      }
    ]
  },
  {
    "id": "ada29293-5ed3-5029-9553-4ed0584c6ef2",
    "number": 23,
    "pattern": "N ～にかこつけて",
    "meaning": "Lấy N làm cái cớ để thực hiện một việc khác.",
    "title": "Lý do và mục đích thật",
    "titleJp": "名目と実際の目的",
    "vocab": [
      "名目（めいもく）: danh nghĩa",
      "便乗（びんじょう）: lợi dụng dịp",
      "明細（めいさい）: bảng chi tiết"
    ],
    "pairs": [
      {
        "jp": "事業者から示された工事費の明細を商店会が確認した。",
        "vi": "Hiệp hội tiểu thương kiểm tra bảng chi tiết chi phí thi công do chủ dự án cung cấp."
      },
      {
        "jp": "安全対策にかこつけて、本来の改修とは無関係な設備まで導入しようとしているのではないかという疑いが出た。",
        "vi": "Xuất hiện nghi vấn rằng chủ dự án có thể đang lấy cớ biện pháp an toàn để lắp cả thiết bị không liên quan đến cải tạo ban đầu."
      },
      {
        "jp": "ただし、設備が必要かどうかは専門家の意見も聞かなければ判断できない。",
        "vi": "Tuy nhiên, chưa thể đánh giá thiết bị có cần thiết hay không nếu chưa nghe ý kiến chuyên gia."
      },
      {
        "jp": "商店会は疑いを事実として広めず、費用の根拠を文書で求めた。",
        "vi": "Hiệp hội không lan truyền nghi vấn như sự thật mà yêu cầu cung cấp căn cứ chi phí bằng văn bản."
      }
    ]
  },
  {
    "id": "9e6732e9-21e5-58c4-83e6-f9815df0f1b7",
    "number": 24,
    "pattern": "N ～を禁じ得ない",
    "meaning": "Không thể kìm được cảm xúc N.",
    "title": "Một lời phản hồi có trách nhiệm",
    "titleJp": "根拠を示す責任",
    "vocab": [
      "不信感（ふしんかん）: cảm giác thiếu tin tưởng",
      "釈明（しゃくめい）: giải thích làm rõ",
      "撤回（てっかい）: rút lại"
    ],
    "pairs": [
      {
        "jp": "協議の場で、事業者は一部の設備が当初の計画に含まれていなかったことを認めた。",
        "vi": "Tại buổi thảo luận, chủ dự án thừa nhận một số thiết bị không nằm trong kế hoạch ban đầu."
      },
      {
        "jp": "追加の理由が十分に説明されていないことに、商店会の代表は不信感を禁じ得ないと述べた。",
        "vi": "Đại diện hiệp hội cho biết không thể không cảm thấy mất lòng tin vì lý do bổ sung chưa được giải thích đầy đủ."
      },
      {
        "jp": "事業者は追加分の承認をいったん撤回し、専門家の評価を受けることにした。",
        "vi": "Chủ dự án quyết định tạm rút lại việc phê duyệt phần bổ sung và xin đánh giá của chuyên gia."
      },
      {
        "jp": "今後は変更の理由と費用を事前に共有し、住民との協議を経てから決定する。",
        "vi": "Từ nay họ sẽ chia sẻ trước lý do thay đổi và chi phí, rồi quyết định sau khi thảo luận với cư dân."
      }
    ]
  },
  {
    "id": "0d772888-1b1a-5c7b-a147-0ae7f22f6d5f",
    "number": 25,
    "pattern": "N ～といえども",
    "meaning": "Ngay cả N thì cũng không phải ngoại lệ.",
    "title": "Quy tắc kiểm chứng chung",
    "titleJp": "例外のない確認手順",
    "vocab": [
      "根拠（こんきょ）: căn cứ",
      "検証（けんしょう）: kiểm chứng",
      "例外（れいがい）: ngoại lệ"
    ],
    "pairs": [
      {
        "jp": "研究所では、報告書を公開する前に、別の担当者が計算と出典を確認することになっている。",
        "vi": "Viện nghiên cứu quy định trước khi công bố báo cáo, một người phụ trách khác phải kiểm tra phép tính và nguồn trích dẫn."
      },
      {
        "jp": "長年の実績を持つ研究者といえども、この手順を省くことは認められない。",
        "vi": "Ngay cả nhà nghiên cứu có nhiều năm thành tích cũng không được phép bỏ qua quy trình này."
      },
      {
        "jp": "確認する側も、著者の肩書ではなく、示された根拠を検討しなければならない。",
        "vi": "Người kiểm tra cũng phải xem xét căn cứ được đưa ra chứ không dựa vào chức danh tác giả."
      },
      {
        "jp": "こうした仕組みは、研究者を疑うためではなく、研究の信頼性を支えるためにある。",
        "vi": "Cơ chế này tồn tại không phải để nghi ngờ nhà nghiên cứu, mà để bảo đảm độ tin cậy của nghiên cứu."
      }
    ]
  },
  {
    "id": "11f122bb-2e95-5643-90f2-4e3b8f0f8693",
    "number": 26,
    "pattern": "N1 ～たる N2",
    "meaning": "Với cương vị N, cần đáp ứng trách nhiệm hoặc phẩm chất tương ứng.",
    "title": "Trách nhiệm của người phụ trách",
    "titleJp": "責任者の役割",
    "vocab": [
      "監督（かんとく）: giám sát",
      "指摘（してき）: chỉ ra",
      "訂正（ていせい）: đính chính"
    ],
    "pairs": [
      {
        "jp": "公開直前の報告書について、若手職員から集計方法に疑問があるとの指摘があった。",
        "vi": "Ngay trước lúc công bố báo cáo, một nhân viên trẻ nêu nghi vấn về cách tổng hợp số liệu."
      },
      {
        "jp": "責任者たるもの、予定の遅れを恐れてその指摘を退けてはならない。",
        "vi": "Người giữ cương vị phụ trách không được bác bỏ ý kiến đó vì sợ chậm tiến độ."
      },
      {
        "jp": "責任者は集計を担当した職員と確認者の双方から説明を聞くことにした。",
        "vi": "Người phụ trách quyết định nghe giải thích từ cả nhân viên tổng hợp số liệu và người kiểm tra."
      },
      {
        "jp": "誤りが見つかれば訂正し、その経緯も記録する方針を示した。",
        "vi": "Ông đưa ra chủ trương nếu phát hiện sai sót thì đính chính và ghi lại cả quá trình xử lý."
      }
    ]
  },
  {
    "id": "eeff2677-cc3d-5074-859c-0034d3ae0cfe",
    "number": 27,
    "pattern": "Vない ～ではすまない／Vず ～にはすまない",
    "meaning": "Không thể không làm vì trách nhiệm hoặc hậu quả.",
    "title": "Đính chính và thông báo",
    "titleJp": "訂正後の対応",
    "vocab": [
      "誤記（ごき）: ghi sai",
      "配布（はいふ）: phân phát",
      "影響範囲（えいきょうはんい）: phạm vi ảnh hưởng"
    ],
    "pairs": [
      {
        "jp": "調査の結果、すでに配布された資料にも同じ誤記があることが分かった。",
        "vi": "Kết quả kiểm tra cho thấy tài liệu đã phát đi cũng có lỗi ghi chép tương tự."
      },
      {
        "jp": "最新版を訂正するだけでは、古い資料を使っている人に誤りが伝わらない。",
        "vi": "Chỉ đính chính bản mới nhất thì người đang dùng bản cũ sẽ không biết có sai sót."
      },
      {
        "jp": "研究所は配布先にも事情を説明せずにはすまない。",
        "vi": "Viện nghiên cứu buộc phải giải thích tình hình cả cho những nơi đã nhận tài liệu."
      },
      {
        "jp": "そこで影響範囲を確認し、訂正箇所と正しい数値を一覧にして送ることにした。",
        "vi": "Vì vậy, viện quyết định xác định phạm vi ảnh hưởng, lập danh sách chỗ đính chính và số liệu đúng rồi gửi đi."
      }
    ]
  },
  {
    "id": "78a54e9a-d377-5942-a427-b739a3f4d5f0",
    "number": 28,
    "pattern": "N1 ～であれ N2 ～であれ",
    "meaning": "Dù là A hay B, cùng áp dụng nhận định hoặc điều kiện.",
    "title": "Dịch vụ xe buýt cho mọi người",
    "titleJp": "誰もが使えるバス",
    "vocab": [
      "運行（うんこう）: vận hành xe",
      "乗降（じょうこう）: lên xuống xe",
      "利便性（りべんせい）: tính thuận tiện"
    ],
    "pairs": [
      {
        "jp": "市はバス路線の見直しに先立ち、利用者がどこで不便を感じるかを調査した。",
        "vi": "Trước khi xem xét lại các tuyến xe buýt, thành phố khảo sát người dùng gặp bất tiện ở đâu."
      },
      {
        "jp": "通勤者であれ高齢者であれ、必要な時間帯に移動できることは生活を支える条件である。",
        "vi": "Dù là người đi làm hay người cao tuổi, có thể di chuyển vào khung giờ cần thiết đều là điều kiện duy trì cuộc sống."
      },
      {
        "jp": "ただし、目的地や乗降にかかる時間は利用者によって異なる。",
        "vi": "Tuy nhiên, điểm đến và thời gian lên xuống xe khác nhau tùy người sử dụng."
      },
      {
        "jp": "市は便数の多さだけでなく、乗り継ぎや停留所への移動も評価することにした。",
        "vi": "Thành phố quyết định đánh giá cả việc chuyển tuyến và di chuyển tới điểm dừng, chứ không chỉ số chuyến."
      }
    ]
  },
  {
    "id": "5a30d8b8-87be-5de7-9858-5d7391e1c2ca",
    "number": 29,
    "pattern": "N1 ～なり N2 ～なり／V1るなりV2るなり",
    "meaning": "Nêu một vài lựa chọn để người nghe chọn cách phù hợp.",
    "title": "Góp ý bằng nhiều hình thức",
    "titleJp": "意見を届ける方法",
    "vocab": [
      "窓口（まどぐち）: quầy tiếp nhận",
      "代筆（だいひつ）: viết thay",
      "要望（ようぼう）: nguyện vọng"
    ],
    "pairs": [
      {
        "jp": "市は路線変更案を公開したが、ウェブだけでは意見を出せない人もいた。",
        "vi": "Thành phố công bố phương án đổi tuyến, nhưng có người không thể góp ý nếu chỉ qua web."
      },
      {
        "jp": "電話なり窓口なり、利用しやすい手段で要望を伝えてもらうことにした。",
        "vi": "Thành phố quyết định để người dân truyền đạt nguyện vọng bằng phương thức thuận tiện, chẳng hạn điện thoại hoặc quầy tiếp nhận."
      },
      {
        "jp": "職員が代筆する場合は、本人に内容を読み上げて確認する。",
        "vi": "Nếu nhân viên viết thay, họ sẽ đọc lại nội dung để người góp ý xác nhận."
      },
      {
        "jp": "手段が異なっても、意見を同じ基準で整理することが重要だ。",
        "vi": "Dù phương thức khác nhau, điều quan trọng là tổng hợp ý kiến theo cùng một tiêu chí."
      }
    ]
  },
  {
    "id": "16587132-2e7a-52e2-9b67-2c51c47ea4a6",
    "number": 30,
    "pattern": "N1 あっての N2",
    "meaning": "Chính nhờ có N1 thì N2 mới tồn tại hoặc có ý nghĩa.",
    "title": "Tuyến xe và nhu cầu đi lại",
    "titleJp": "利用者が支える路線",
    "vocab": [
      "維持（いじ）: duy trì",
      "採算（さいさん）: cân đối thu chi",
      "代替（だいたい）: thay thế"
    ],
    "pairs": [
      {
        "jp": "調査では、ある地区の昼間の便は乗客が少ないものの、通院には欠かせないことが分かった。",
        "vi": "Khảo sát cho thấy chuyến ban ngày ở một khu vực ít khách nhưng không thể thiếu đối với việc đi khám bệnh."
      },
      {
        "jp": "運行会社の担当者は、利用者あっての路線だと述べ、採算と生活への影響を併せて検討した。",
        "vi": "Người phụ trách công ty xe buýt nói rằng có người dùng mới có tuyến xe, và xem xét đồng thời cân đối thu chi với ảnh hưởng đến cuộc sống."
      },
      {
        "jp": "市は空いている大型バスを維持する以外にも、小型車への変更という選択肢を示した。",
        "vi": "Ngoài việc duy trì xe buýt lớn ít khách, thành phố còn đưa ra lựa chọn đổi sang xe nhỏ."
      },
      {
        "jp": "試験運行の結果を基に、移動の機会を確保できる方法を選ぶ予定だ。",
        "vi": "Dự kiến dựa vào kết quả chạy thử để chọn phương thức bảo đảm cơ hội di chuyển."
      }
    ]
  },
  {
    "id": "70ef3bdc-070d-5878-a2d6-34f35156c026",
    "number": 31,
    "pattern": "Vる ～ともなく／～ともなしに",
    "meaning": "Làm một việc không chủ ý hoặc không tập trung vào mục đích cụ thể.",
    "title": "Lời nói tình cờ nghe được",
    "titleJp": "偶然耳にした一言",
    "vocab": [
      "待合室（まちあいしつ）: phòng chờ",
      "耳にする（みみにする）: tình cờ nghe thấy",
      "戸惑う（とまどう）: bối rối"
    ],
    "pairs": [
      {
        "jp": "新人研修の担当者は、休憩時間に待合室で資料を整理していた。",
        "vi": "Người phụ trách đào tạo nhân viên mới đang sắp xếp tài liệu ở phòng chờ trong giờ nghỉ."
      },
      {
        "jp": "近くの会話を聞くともなく聞いていると、研修の説明が難しくて戸惑ったという声が耳に入った。",
        "vi": "Khi vô tình nghe loáng thoáng cuộc nói chuyện bên cạnh, anh nghe thấy ý kiến rằng phần giải thích trong buổi đào tạo quá khó khiến người học bối rối."
      },
      {
        "jp": "その場で個人を問い詰めるのではなく、匿名で質問できる時間を設けることにした。",
        "vi": "Thay vì chất vấn cá nhân ngay tại chỗ, anh quyết định bố trí thời gian để đặt câu hỏi ẩn danh."
      },
      {
        "jp": "担当者は、理解できているかどうかを確かめる機会が必要だと考えた。",
        "vi": "Người phụ trách cho rằng cần có cơ hội xác định người học đã hiểu hay chưa."
      }
    ]
  },
  {
    "id": "f246b26c-7d30-5fa6-bfff-36f6ead57570",
    "number": 32,
    "pattern": "普通形 ～（か）と思いきや",
    "meaning": "Cứ tưởng A, ai ngờ xảy ra B khác với dự đoán.",
    "title": "Kết quả ngoài dự đoán",
    "titleJp": "予想外の研修結果",
    "vocab": [
      "実技（じつぎ）: thực hành",
      "手順（てじゅん）: trình tự",
      "把握（はあく）: nắm bắt"
    ],
    "pairs": [
      {
        "jp": "質問用紙を配ると、多くの参加者が実技の手順について尋ねてきた。",
        "vi": "Khi phát phiếu câu hỏi, nhiều người tham gia hỏi về trình tự thực hành."
      },
      {
        "jp": "専門用語に関する質問が多いかと思いきや、作業の目的を知りたいという意見が目立った。",
        "vi": "Cứ tưởng sẽ có nhiều câu hỏi về thuật ngữ chuyên môn, ai ngờ nổi bật lại là ý kiến muốn biết mục đích công việc."
      },
      {
        "jp": "参加者は手順を暗記していたが、なぜその順番なのかを十分に理解していなかった。",
        "vi": "Người tham gia đã thuộc trình tự nhưng chưa hiểu đầy đủ vì sao phải theo thứ tự đó."
      },
      {
        "jp": "担当者は説明の順序を変え、各手順の目的を説明してから作業を実演し、参加者に練習させることにした。",
        "vi": "Người phụ trách quyết định đổi thứ tự giải thích: nêu mục đích của từng bước, làm mẫu thao tác rồi cho người tham gia luyện tập."
      }
    ]
  },
  {
    "id": "20753881-b779-56e8-ab75-156340a51a08",
    "number": 33,
    "pattern": "普通形 ～なりに／～なりのN",
    "meaning": "Theo cách, khả năng hoặc hoàn cảnh riêng của mỗi người.",
    "title": "Học theo cách phù hợp",
    "titleJp": "それぞれの学び方",
    "vocab": [
      "習熟度（しゅうじゅくど）: mức độ thành thạo",
      "工夫（くふう）: tìm cách cải thiện",
      "到達（とうたつ）: đạt tới"
    ],
    "pairs": [
      {
        "jp": "研修では、到達すべき基準を全員に示したうえで、練習方法を選べるようにした。",
        "vi": "Trong đào tạo, sau khi trình bày tiêu chuẩn cần đạt cho mọi người, người phụ trách cho phép chọn cách luyện tập."
      },
      {
        "jp": "参加者は自分なりの方法で手順と目的を結び付け、理解を深めていった。",
        "vi": "Người tham gia liên hệ trình tự với mục đích theo cách riêng để hiểu sâu hơn."
      },
      {
        "jp": "図にまとめる人もいれば、先輩に説明してみる人もいた。",
        "vi": "Có người tổng hợp thành sơ đồ, cũng có người thử giải thích cho đàn anh."
      },
      {
        "jp": "練習方法は自由だが、最後は全員が同じ基準で実技を評価される。",
        "vi": "Cách luyện tập được tự chọn, nhưng cuối cùng mọi người đều được đánh giá thực hành theo cùng một tiêu chuẩn."
      }
    ]
  },
  {
    "id": "c32c4da6-eea7-5165-9b57-588340ca0d99",
    "number": 34,
    "pattern": "N ～を経て",
    "meaning": "Trải qua một quá trình hay giai đoạn trước khi đến kết quả hiện tại.",
    "title": "Từ ghi chép đến kho tư liệu",
    "titleJp": "記録が資料になるまで",
    "vocab": [
      "寄贈（きぞう）: hiến tặng",
      "照合（しょうごう）: đối chiếu",
      "目録（もくろく）: danh mục"
    ],
    "pairs": [
      {
        "jp": "市民から寄贈された写真には、撮影年が分からないものが多かった。",
        "vi": "Trong số ảnh do người dân hiến tặng, nhiều ảnh không rõ năm chụp."
      },
      {
        "jp": "職員は地図や新聞との照合を経て、ようやく写真の年代を特定した。",
        "vi": "Sau khi đối chiếu với bản đồ và báo chí, nhân viên cuối cùng xác định được niên đại của các bức ảnh."
      },
      {
        "jp": "確証が得られなかった写真には、推定であることを明記した。",
        "vi": "Với những ảnh chưa có bằng chứng xác thực, họ ghi rõ đó là niên đại ước đoán."
      },
      {
        "jp": "こうして作った目録は、後から新しい情報を追加できる仕組みになっている。",
        "vi": "Danh mục được lập theo cách đó có cơ chế cho phép bổ sung thông tin mới về sau."
      }
    ]
  },
  {
    "id": "32416740-e17e-5819-a57a-29177fd547b0",
    "number": 35,
    "pattern": "N／Vる ～にたる",
    "meaning": "Đủ giá trị, đủ căn cứ để được đánh giá hoặc thực hiện một việc.",
    "title": "Tư liệu đáng tin",
    "titleJp": "信頼に足る資料",
    "vocab": [
      "証言（しょうげん）: lời chứng",
      "裏付け（うらづけ）: căn cứ xác thực",
      "出典（しゅってん）: nguồn trích dẫn"
    ],
    "pairs": [
      {
        "jp": "地域の歴史をまとめる際、古い写真だけでは分からないこともある。",
        "vi": "Khi tổng hợp lịch sử địa phương, có những điều chỉ nhìn ảnh cũ không thể biết được."
      },
      {
        "jp": "職員は当時を知る住民から証言を集めたが、記憶には食い違いがあった。",
        "vi": "Nhân viên thu thập lời chứng của cư dân biết thời kỳ đó, nhưng ký ức của họ có sự khác biệt."
      },
      {
        "jp": "信頼に足る資料とするには、証言の出典や裏付けも記録する必要がある。",
        "vi": "Để trở thành tư liệu đáng tin, cần ghi lại cả nguồn lời chứng và căn cứ xác thực."
      },
      {
        "jp": "複数の証言が一致しない場合は、その違い自体を残すことにした。",
        "vi": "Khi nhiều lời chứng không thống nhất, họ quyết định lưu lại chính sự khác biệt đó."
      }
    ]
  },
  {
    "id": "5d17c37e-2b66-5f85-bed5-484e2730094e",
    "number": 36,
    "pattern": "N ～をもって（時点・区切り）",
    "meaning": "Dùng mốc thời gian hay sự kiện để thông báo kết thúc hoặc hiệu lực.",
    "title": "Chuyển sang hệ thống mới",
    "titleJp": "新しい閲覧システムへの移行",
    "vocab": [
      "閲覧（えつらん）: xem, tra cứu",
      "移行（いこう）: chuyển đổi",
      "周知（しゅうち）: thông báo rộng rãi"
    ],
    "pairs": [
      {
        "jp": "資料館では、紙の目録を使った閲覧申請を見直している。",
        "vi": "Nhà tư liệu đang xem xét lại cách đăng ký tra cứu bằng danh mục giấy."
      },
      {
        "jp": "今月末をもって旧システムの受付を終了し、翌月から新しい方式に移行する。",
        "vi": "Việc tiếp nhận qua hệ thống cũ sẽ kết thúc vào cuối tháng này, từ tháng sau sẽ chuyển sang phương thức mới."
      },
      {
        "jp": "ただし、インターネットに不慣れな人向けの窓口は引き続き設ける。",
        "vi": "Tuy nhiên, vẫn duy trì quầy dành cho những người chưa quen Internet."
      },
      {
        "jp": "混乱を防ぐため、変更点を館内の掲示と郵送で周知した。",
        "vi": "Để tránh xáo trộn, họ thông báo rộng rãi các thay đổi bằng bảng thông báo trong nhà tư liệu và thư gửi qua bưu điện."
      }
    ]
  },
  {
    "id": "8ecb706c-8bee-5984-a0d8-3ee3c0d41932",
    "number": 37,
    "pattern": "Vる／Vない／Aい／Aな語幹／N ～に越したことはない",
    "meaning": "Tốt nhất là như thế, dù không nhất thiết bắt buộc.",
    "title": "Chuẩn bị trước chuyến đi",
    "titleJp": "出発前にできる備え",
    "vocab": [
      "運休（うんきゅう）: ngừng chạy",
      "代替（だいたい）: thay thế",
      "余裕（よゆう）: thời gian hoặc mức dư dả"
    ],
    "pairs": [
      {
        "jp": "来週、調査チームは山間部の集落を訪れる予定だ。",
        "vi": "Tuần sau, nhóm khảo sát dự kiến đến một khu dân cư miền núi."
      },
      {
        "jp": "天候によってバスが運休することもあるため、代替の経路を調べておくに越したことはない。",
        "vi": "Vì xe buýt có thể ngừng chạy tùy thời tiết, tốt nhất nên tìm trước lộ trình thay thế."
      },
      {
        "jp": "ただし、準備に時間をかけすぎて訪問先との調整が遅れては本末転倒だ。",
        "vi": "Tuy nhiên, nếu chuẩn bị quá lâu khiến việc thống nhất với nơi đến bị chậm thì lại đảo lộn mục đích và phương tiện."
      },
      {
        "jp": "担当者は移動時間に余裕を持たせ、予定を変更する場合の連絡先も確認した。",
        "vi": "Người phụ trách bố trí thời gian di chuyển dư dả và xác nhận đầu mối liên lạc khi phải thay đổi kế hoạch."
      }
    ]
  },
  {
    "id": "94bf7c05-e681-5efc-af1a-c8aacc6a54a4",
    "number": 38,
    "pattern": "Vる ～までもない",
    "meaning": "Không cần phải làm việc đó vì có căn cứ rõ ràng hoặc việc đó không cần thiết.",
    "title": "Chọn thời điểm xuất phát",
    "titleJp": "判断に必要な情報",
    "vocab": [
      "警報（けいほう）: cảnh báo",
      "延期（えんき）: hoãn",
      "根拠（こんきょ）: căn cứ"
    ],
    "pairs": [
      {
        "jp": "訪問当日の朝、調査地域に大雨警報が発表された。",
        "vi": "Sáng ngày đi khảo sát, cảnh báo mưa lớn được phát tại khu vực khảo sát."
      },
      {
        "jp": "現地の職員からも、集落までの道路が通行止めになったとの連絡が入った。",
        "vi": "Nhân viên địa phương cũng báo đường đến khu dân cư đã bị cấm lưu thông."
      },
      {
        "jp": "こうした状況では、現地に行って確かめるまでもない。",
        "vi": "Trong tình hình này, không cần đến tận nơi để kiểm tra."
      },
      {
        "jp": "チームは訪問を延期し、その判断の根拠を関係者に共有した。",
        "vi": "Nhóm hoãn chuyến đi và chia sẻ căn cứ quyết định đó với những người liên quan."
      }
    ]
  },
  {
    "id": "3cc86d62-ad79-5860-a122-c0f01ee56526",
    "number": 39,
    "pattern": "Vる／Vた ～までのことである",
    "meaning": "Cùng lắm chỉ làm V; hoặc chỉ đơn giản đã làm V.",
    "title": "Điều chỉnh không phải thất bại",
    "titleJp": "予定を変えるという選択",
    "vocab": [
      "調整（ちょうせい）: điều chỉnh",
      "進捗（しんちょく）: tiến độ",
      "代案（だいあん）: phương án thay thế"
    ],
    "pairs": [
      {
        "jp": "訪問が延期になったことで、予定していた調査の一部は翌週にずれ込んだ。",
        "vi": "Do chuyến đi bị hoãn, một phần khảo sát dự kiến phải lùi sang tuần sau."
      },
      {
        "jp": "担当者は、今週中に聞き取りができなければ、資料の分析を先に進めるまでのことだと説明した。",
        "vi": "Người phụ trách giải thích rằng nếu không thể phỏng vấn trong tuần này thì cùng lắm cứ tiến hành phân tích tư liệu trước."
      },
      {
        "jp": "現地の住民の協力を得るには、こちらの都合だけを優先するわけにはいかない。",
        "vi": "Để nhận được sự hợp tác của cư dân địa phương, không thể chỉ ưu tiên sự thuận tiện của phía mình."
      },
      {
        "jp": "調査の目的を見失わない限り、日程の変更は必ずしも失敗ではない。",
        "vi": "Chừng nào không đánh mất mục tiêu khảo sát, thay đổi lịch trình không nhất thiết là thất bại."
      }
    ]
  },
  {
    "id": "8b0e42a1-921d-5c5b-8c0c-5a9d08763e2c",
    "number": 40,
    "pattern": "～手前",
    "meaning": "Vì đã nói hoặc làm điều gì đó trước người khác, cảm thấy khó thay đổi vì thể diện hay trách nhiệm.",
    "title": "Vì đã trót hứa",
    "titleJp": "約束をした手前",
    "vocab": [
      "納入（のうにゅう）: giao hàng",
      "撤回（てっかい）: rút lại",
      "見通し（みとおし）: triển vọng"
    ],
    "pairs": [
      {
        "jp": "営業担当者は、試作品の確認が済む前に納入日を伝えてしまった。",
        "vi": "Nhân viên kinh doanh đã thông báo ngày giao hàng trước khi kiểm tra xong mẫu thử."
      },
      {
        "jp": "客先に必ず間に合わせると言った手前、今さら納期の変更を申し出にくかった。",
        "vi": "Vì đã nói với khách rằng chắc chắn sẽ kịp hạn, giờ anh khó mở lời xin đổi ngày giao."
      },
      {
        "jp": "しかし、約束を守るために検査を省けば、かえって信用を失うことになる。",
        "vi": "Tuy nhiên, nếu bỏ qua kiểm tra để giữ lời hứa thì ngược lại sẽ đánh mất uy tín."
      },
      {
        "jp": "担当者は上司に相談し、現時点の見通しを客先に説明することにした。",
        "vi": "Nhân viên bàn với cấp trên rồi quyết định giải thích tình hình dự kiến hiện tại cho khách."
      }
    ]
  },
  {
    "id": "6c1320fc-0ec4-5a6f-a02c-87f35c01ab4a",
    "number": 41,
    "pattern": "～始末だ",
    "meaning": "Kết cục tồi tệ sau một chuỗi diễn biến; thường đi với đánh giá phê phán hoặc thất vọng.",
    "title": "Càng giấu càng rối",
    "titleJp": "隠した末の混乱",
    "vocab": [
      "食い違い（くいちがい）: sự không khớp",
      "後回し（あとまわし）: để lại làm sau",
      "訂正（ていせい）: đính chính"
    ],
    "pairs": [
      {
        "jp": "担当者は納期が遅れる可能性に気づいていたが、報告を後回しにしていた。",
        "vi": "Nhân viên đã nhận ra khả năng trễ hạn nhưng trì hoãn báo cáo."
      },
      {
        "jp": "その間に別の部署が古い予定表をもとに人員を手配してしまった。",
        "vi": "Trong thời gian ấy, bộ phận khác đã bố trí nhân lực dựa trên lịch cũ."
      },
      {
        "jp": "予定の食い違いが広がり、とうとう客先からの問い合わせにも答えられなくなる始末だった。",
        "vi": "Lịch trình ngày càng không khớp, rốt cuộc đến mức không thể trả lời cả câu hỏi của khách."
      },
      {
        "jp": "訂正した情報は、関係する部署すべてに同時に伝える必要があった。",
        "vi": "Thông tin đã đính chính cần được thông báo đồng thời cho tất cả bộ phận liên quan."
      }
    ]
  },
  {
    "id": "bd5b06bb-ad14-5ecc-b28f-efd6e2f467fb",
    "number": 42,
    "pattern": "Vる／Vない／N／A ～にもほどがある",
    "meaning": "Phê phán một hành vi hoặc tính chất vượt quá mức chấp nhận được.",
    "title": "Chậm báo cáo đến mức nào?",
    "titleJp": "報告が遅すぎる",
    "vocab": [
      "放置（ほうち）: bỏ mặc",
      "再発防止（さいはつぼうし）: ngăn tái diễn",
      "判断材料（はんだんざいりょう）: dữ liệu làm căn cứ quyết định"
    ],
    "pairs": [
      {
        "jp": "部長は報告の内容よりも、問題を三日間放置したことを重く見た。",
        "vi": "Trưởng phòng coi việc bỏ mặc vấn đề ba ngày nghiêm trọng hơn nội dung báo cáo."
      },
      {
        "jp": "「慎重になるのは分かるが、報告が遅いにもほどがある」と指摘した。",
        "vi": "Ông chỉ ra: Tôi hiểu việc thận trọng, nhưng báo cáo chậm cũng phải có giới hạn."
      },
      {
        "jp": "情報が不完全でも、分かっている範囲を伝えれば判断材料になる。",
        "vi": "Dù thông tin chưa đầy đủ, báo phần đã biết vẫn có thể làm căn cứ quyết định."
      },
      {
        "jp": "再発防止のため、速報と確定報告を分けることにした。",
        "vi": "Để ngăn tái diễn, họ quyết định tách báo cáo sơ bộ và báo cáo chính thức."
      }
    ]
  },
  {
    "id": "3cefec2c-7500-513b-8633-ee568b079a64",
    "number": 43,
    "pattern": "1＋助数詞＋たりとも",
    "meaning": "Dù chỉ một đơn vị nhỏ nhất cũng không; nhấn mạnh không cho phép ngoại lệ.",
    "title": "Không bỏ sót một kiện hàng",
    "titleJp": "一箱たりとも見落とさない",
    "vocab": [
      "仕分け（しわけ）: phân loại",
      "支援物資（しえんぶっし）: vật tư hỗ trợ",
      "照合（しょうごう）: đối chiếu"
    ],
    "pairs": [
      {
        "jp": "地域の倉庫に支援物資が届き、ボランティアが仕分けを始めた。",
        "vi": "Vật tư hỗ trợ đến kho địa phương, các tình nguyện viên bắt đầu phân loại."
      },
      {
        "jp": "責任者は、一箱たりとも行き先が分からなくなることがないようにと呼びかけた。",
        "vi": "Người phụ trách nhắc mọi người đừng để dù chỉ một kiện hàng không rõ nơi đến."
      },
      {
        "jp": "箱に番号を付け、搬出前に台帳と照合する手順を設けた。",
        "vi": "Họ đánh số thùng và đặt quy trình đối chiếu sổ trước khi chuyển đi."
      },
      {
        "jp": "手間は増えたが、届け先からの問い合わせにすぐ対応できるようになった。",
        "vi": "Công việc tăng lên, nhưng họ có thể nhanh chóng trả lời thắc mắc từ nơi nhận."
      }
    ]
  },
  {
    "id": "037da7a5-2846-5cf7-86c0-ebc6af311d8a",
    "number": 44,
    "pattern": "N ～ずくめ",
    "meaning": "Toàn là một màu, tính chất hoặc chuỗi sự việc cùng loại; hay gặp 黒ずくめ, いいことずくめ, 規則ずくめ.",
    "title": "Không phải toàn chuyện tốt",
    "titleJp": "いいことずくめではない",
    "vocab": [
      "負担（ふたん）: gánh nặng",
      "人手（ひとで）: nhân lực",
      "見直し（みなおし）: xem xét lại"
    ],
    "pairs": [
      {
        "jp": "新しい仕分け方法のおかげで、荷物を探す時間が大幅に減った。",
        "vi": "Nhờ cách phân loại mới, thời gian tìm hàng giảm đáng kể."
      },
      {
        "jp": "一見、いいことずくめのように思えるが、記録係の負担は増えていた。",
        "vi": "Thoạt nhìn tưởng toàn chuyện tốt, nhưng gánh nặng của người ghi sổ đã tăng."
      },
      {
        "jp": "そこで担当者を交代制にし、入力項目も必要なものに絞った。",
        "vi": "Vì vậy họ luân phiên người phụ trách và giới hạn mục nhập vào những thông tin cần thiết."
      },
      {
        "jp": "仕組みの見直しでは、誰の作業が増えるのかにも目を向けたい。",
        "vi": "Khi xem lại cơ chế, cần để ý công việc của ai sẽ tăng lên."
      }
    ]
  },
  {
    "id": "a0bda4ed-dfd3-544f-8634-5abc8f82f3b5",
    "number": 45,
    "pattern": "N ～まみれ",
    "meaning": "Bề mặt dính đầy một chất, thường là thứ bẩn hoặc khó chịu; cũng có cách dùng nghĩa bóng như 借金まみれ.",
    "title": "Kho hàng phủ bụi",
    "titleJp": "ほこりまみれの棚",
    "vocab": [
      "清掃（せいそう）: vệ sinh",
      "棚（たな）: kệ",
      "衛生（えいせい）: vệ sinh, điều kiện sạch sẽ"
    ],
    "pairs": [
      {
        "jp": "倉庫の奥には、長い間使われていなかった棚が残っていた。",
        "vi": "Phía sâu trong kho còn những kệ lâu ngày không được sử dụng."
      },
      {
        "jp": "ほこりまみれの棚に食品を置くわけにはいかない。",
        "vi": "Không thể đặt thực phẩm lên kệ phủ đầy bụi."
      },
      {
        "jp": "作業を急ぐ声もあったが、まず清掃と点検を済ませた。",
        "vi": "Dù có người giục làm nhanh, họ vẫn hoàn thành vệ sinh và kiểm tra trước."
      },
      {
        "jp": "物資を早く届けることと、衛生を確保することは両立させる必要がある。",
        "vi": "Cần bảo đảm đồng thời việc chuyển vật tư nhanh và điều kiện vệ sinh."
      }
    ]
  },
  {
    "id": "3ce88923-de45-5bf5-99bf-7237aa21ff00",
    "number": 46,
    "pattern": "Vる ～や否や",
    "meaning": "Ngay khi hành động trước xảy ra thì sự việc sau diễn ra tức thì; văn viết, tường thuật.",
    "title": "Hệ thống đặt vé mở cửa",
    "titleJp": "予約受付の開始",
    "vocab": [
      "受付（うけつけ）: tiếp nhận",
      "集中（しゅうちゅう）: tập trung",
      "アクセス: truy cập"
    ],
    "pairs": [
      {
        "jp": "市民ホールでは、人気公演の予約を午前十時から受け付けた。",
        "vi": "Nhà văn hóa thành phố bắt đầu nhận đặt vé buổi biểu diễn được yêu thích từ mười giờ sáng."
      },
      {
        "jp": "受付が始まるや否や、予約サイトにアクセスが集中した。",
        "vi": "Ngay khi mở tiếp nhận, lượt truy cập dồn vào trang đặt vé."
      },
      {
        "jp": "担当者は待ち時間の目安を表示し、重複した申し込みを防ぐよう案内した。",
        "vi": "Nhân viên hiển thị thời gian chờ dự kiến và hướng dẫn tránh đăng ký trùng."
      },
      {
        "jp": "受付を止めずに混雑を緩和できるかが課題だった。",
        "vi": "Vấn đề là có thể giảm ùn tắc mà không dừng tiếp nhận hay không."
      }
    ]
  },
  {
    "id": "64f8fa86-53be-5198-bfaa-e68cf6e2c7df",
    "number": 47,
    "pattern": "Vる ～なり",
    "meaning": "Vừa làm V thì lập tức làm một việc khác, thường cùng chủ thể và diễn biến bất ngờ.",
    "title": "Người phụ trách đến quầy",
    "titleJp": "窓口に駆けつけた担当者",
    "vocab": [
      "駆けつける（かけつける）: vội chạy đến",
      "対応（たいおう）: xử lý, ứng phó",
      "列（れつ）: hàng người"
    ],
    "pairs": [
      {
        "jp": "窓口でも、オンライン予約が難しい人のために受付を行っていた。",
        "vi": "Quầy cũng tiếp nhận cho những người gặp khó khi đặt vé trực tuyến."
      },
      {
        "jp": "連絡を受けた担当者は、窓口に来るなり列の整理を始めた。",
        "vi": "Nhân viên nhận được tin, vừa đến quầy đã bắt đầu sắp xếp hàng người."
      },
      {
        "jp": "予約方法の相談と実際の申し込みを別々に受け付けることにした。",
        "vi": "Họ quyết định tiếp nhận riêng việc tư vấn cách đặt và việc đăng ký thực tế."
      },
      {
        "jp": "単に人を増やすよりも、相談内容に応じて窓口を分ける方が効果的だった。",
        "vi": "So với chỉ tăng người, tách quầy theo nội dung tư vấn hiệu quả hơn."
      }
    ]
  },
  {
    "id": "9614f88f-3c3a-5e9a-939d-f1e1d1728da3",
    "number": 48,
    "pattern": "Vる／Vた ～が早いか",
    "meaning": "Ngay khi hành động trước vừa xảy ra thì hành động sau tiếp nối gần như không có khoảng cách.",
    "title": "Cơ hội vừa xuất hiện",
    "titleJp": "空席が出た瞬間",
    "vocab": [
      "空席（くうせき）: ghế trống",
      "取消（とりけし）: hủy",
      "通知（つうち）: thông báo"
    ],
    "pairs": [
      {
        "jp": "予約が埋まった後も、取り消しによって空席が出ることがある。",
        "vi": "Ngay cả khi đã kín chỗ, đôi lúc vẫn có ghế trống do người khác hủy."
      },
      {
        "jp": "空席を知らせる通知を受け取るが早いか、利用者は予約画面を開いた。",
        "vi": "Vừa nhận thông báo ghế trống, người dùng đã mở ngay màn hình đặt vé."
      },
      {
        "jp": "ただし、通知を受け取った順に必ず席が取れるとは限らない。",
        "vi": "Tuy nhiên, không phải lúc nào người nhận thông báo trước cũng đặt được chỗ trước."
      },
      {
        "jp": "主催者は、待機登録の順番を尊重する方式を検討することにした。",
        "vi": "Ban tổ chức quyết định xem xét phương thức tôn trọng thứ tự đăng ký chờ."
      }
    ]
  },
  {
    "id": "0f930441-bb4a-5508-83f0-df0de1016a51",
    "number": 49,
    "pattern": "～極まりない／～極まる",
    "meaning": "Cực kỳ, đến mức cao nhất; thường dùng với tính chất tiêu cực trong văn trang trọng.",
    "title": "Nhận xét vượt giới hạn",
    "titleJp": "行き過ぎた発言",
    "vocab": [
      "侮辱（ぶじょく）: xúc phạm",
      "記録（きろく）: ghi chép",
      "措置（そち）: biện pháp"
    ],
    "pairs": [
      {
        "jp": "相談窓口には、会議中の発言について匿名の相談が寄せられた。",
        "vi": "Quầy tư vấn nhận được phản ánh ẩn danh về một phát ngôn trong cuộc họp."
      },
      {
        "jp": "相談者は、相手の能力ではなく人格を否定する発言を無礼極まりないと感じた。",
        "vi": "Người phản ánh cảm thấy phát ngôn phủ nhận nhân cách thay vì năng lực là cực kỳ vô lễ."
      },
      {
        "jp": "窓口では、印象だけで結論を出さず、具体的な発言と状況を記録した。",
        "vi": "Quầy không kết luận chỉ dựa trên ấn tượng mà ghi lại phát ngôn cụ thể và hoàn cảnh."
      },
      {
        "jp": "関係者の話を確認したうえで、必要な措置を検討することになった。",
        "vi": "Sau khi xác minh lời kể của những người liên quan, họ sẽ xem xét biện pháp cần thiết."
      }
    ]
  },
  {
    "id": "7e25473a-26f1-54c2-a1fd-aa5318463226",
    "number": 50,
    "pattern": "Vる／Nとして＋ある ～まじき／あるまじき",
    "meaning": "Hành vi không thể chấp nhận hoặc không xứng với trách nhiệm của một vị trí; văn viết, phê phán mạnh.",
    "title": "Trách nhiệm người quản lý",
    "titleJp": "管理職としての責任",
    "vocab": [
      "守秘義務（しゅひぎむ）: nghĩa vụ bảo mật",
      "漏えい（ろうえい）: rò rỉ",
      "調査（ちょうさ）: điều tra"
    ],
    "pairs": [
      {
        "jp": "相談内容を扱う担当者には、厳格な守秘義務がある。",
        "vi": "Người xử lý nội dung tư vấn có nghĩa vụ bảo mật nghiêm ngặt."
      },
      {
        "jp": "相談者の氏名を無関係な人に明かすのは、管理職としてあるまじき行為だ。",
        "vi": "Tiết lộ tên người phản ánh cho người không liên quan là hành vi không thể chấp nhận ở cương vị quản lý."
      },
      {
        "jp": "ただし、漏えいが起きたと決めつける前に、事実関係を確かめなければならない。",
        "vi": "Tuy nhiên, trước khi khẳng định đã xảy ra rò rỉ, cần xác minh sự việc."
      },
      {
        "jp": "調査の範囲と情報を共有できる相手をあらかじめ定めた。",
        "vi": "Họ xác định trước phạm vi điều tra và đối tượng được chia sẻ thông tin."
      }
    ]
  },
  {
    "id": "a49e86ed-e34d-5e82-9d1d-f632d28fbeed",
    "number": 51,
    "pattern": "N ～を押して",
    "meaning": "Bất chấp phản đối hoặc trở ngại để chủ động làm một việc; khác với việc bị hoàn cảnh ép buộc.",
    "title": "Kiểm tra bất chấp phản đối",
    "titleJp": "反対を押して調査へ",
    "vocab": [
      "反対（はんたい）: phản đối",
      "独立性（どくりつせい）: tính độc lập",
      "是正（ぜせい）: chấn chỉnh"
    ],
    "pairs": [
      {
        "jp": "相談窓口の運用について、外部の専門家による点検が提案された。",
        "vi": "Có đề xuất chuyên gia bên ngoài kiểm tra cách vận hành quầy tư vấn."
      },
      {
        "jp": "一部の管理職は費用を理由に反対したが、責任者はその反対を押して点検を実施した。",
        "vi": "Một số quản lý phản đối vì chi phí, nhưng người phụ trách vẫn tiến hành kiểm tra bất chấp phản đối ấy."
      },
      {
        "jp": "点検では、相談内容の秘密を守りながら運用の独立性を確認した。",
        "vi": "Trong quá trình kiểm tra, họ xác minh tính độc lập của hoạt động đồng thời giữ bí mật nội dung tư vấn."
      },
      {
        "jp": "指摘事項を是正し、同じ問題が繰り返されない仕組みを作った。",
        "vi": "Họ chấn chỉnh các vấn đề được chỉ ra và xây dựng cơ chế tránh tái diễn."
      }
    ]
  },
  {
    "id": "2f941648-5596-5142-9290-cf50ed3c45b3",
    "number": 52,
    "pattern": "「発話文」～とばかりに",
    "meaning": "Như muốn nói rằng…; biểu thị hàm ý qua cử chỉ",
    "title": "Tấm bảng chỉ dẫn trong bảo tàng",
    "titleJp": "博物館の案内表示",
    "vocab": [
      "指さす（ゆびさす）: chỉ tay",
      "目を向ける（めをむける）: hướng mắt",
      "掲示（けいじ）: niêm yết",
      "身振り（みぶり）: cử chỉ"
    ],
    "pairs": [
      {
        "jp": "案内係は「こちらへどうぞ」とばかりに、入り口の奥を指さした。",
        "vi": "Nhân viên hướng dẫn chỉ vào phía trong lối vào, như muốn nói “Xin mời đi lối này”."
      },
      {
        "jp": "子どもは「もう帰りたくない」とばかりに、展示室の前から動こうとしなかった。",
        "vi": "Đứa trẻ không chịu rời trước phòng trưng bày, như muốn nói rằng chưa muốn về."
      },
      {
        "jp": "説明が長引くと、次の担当者は「そろそろ交代だ」とばかりに腕時計を見せた。",
        "vi": "Khi lời giải thích kéo dài, người phụ trách tiếp theo đưa đồng hồ đeo tay ra như muốn nói đã đến lúc đổi ca."
      },
      {
        "jp": "館長は質問に答えられたのがうれしかったのか、「よく勉強したね」とばかりに笑顔でうなずいた。",
        "vi": "Có lẽ vui vì người ấy trả lời được câu hỏi, giám đốc bảo tàng mỉm cười gật đầu như muốn khen đã học rất kỹ."
      }
    ]
  },
  {
    "id": "300de6b9-d8b3-5ac9-a579-a3383dd30c28",
    "number": 53,
    "pattern": "～きらいがある",
    "meaning": "Có xu hướng không tốt, nhận xét phê bình",
    "title": "Cách giải thích của tình nguyện viên",
    "titleJp": "ボランティアの説明の仕方",
    "vocab": [
      "専門用語（せんもんようご）: thuật ngữ chuyên ngành",
      "省く（はぶく）: lược bỏ",
      "配慮（はいりょ）: lưu tâm",
      "傾向（けいこう）: xu hướng"
    ],
    "pairs": [
      {
        "jp": "専門家は基本的な知識を誰もが持っていると思い込むきらいがある。",
        "vi": "Chuyên gia có xu hướng mặc định ai cũng có kiến thức cơ bản."
      },
      {
        "jp": "熱心な案内係ほど、相手の反応を見ずに説明を続けるきらいがある。",
        "vi": "Người hướng dẫn càng nhiệt tình lại càng có xu hướng tiếp tục giải thích mà không quan sát phản ứng người nghe."
      },
      {
        "jp": "この資料は数字を重視するあまり、利用者の声を軽視するきらいがある。",
        "vi": "Tài liệu này quá coi trọng số liệu nên có xu hướng xem nhẹ ý kiến người sử dụng."
      },
      {
        "jp": "新しい制度を導入すると、現場の負担を十分に検討しないきらいがある。",
        "vi": "Khi đưa ra cơ chế mới, người ta có xu hướng không cân nhắc đủ gánh nặng thực tế."
      }
    ]
  },
  {
    "id": "49bb634e-eabf-5d37-95c2-2b1e2cd0ed00",
    "number": 54,
    "pattern": "～ごとき／～ごとく",
    "meaning": "Như… (văn viết); ごとき có thể tự hạ hoặc khinh miệt",
    "title": "Trưng bày và cảm nhận nghệ thuật",
    "titleJp": "展示と作品の見方",
    "vocab": [
      "精巧（せいこう）: tinh xảo",
      "再現（さいげん）: tái hiện",
      "謙遜（けんそん）: khiêm nhường",
      "描写（びょうしゃ）: miêu tả"
    ],
    "pairs": [
      {
        "jp": "古い町並みは、当時に戻ったかのごとく精巧に再現されている。",
        "vi": "Phố cổ được tái hiện tinh xảo như thể quay về thời ấy."
      },
      {
        "jp": "画家は雲のごとく形を変える光を、何枚もの絵に描き留めた。",
        "vi": "Họa sĩ ghi lại ánh sáng biến đổi hình dạng như mây trong nhiều bức tranh."
      },
      {
        "jp": "私ごときが作品の価値を簡単に判断できるとは思いません。",
        "vi": "Tôi không nghĩ một người như tôi có thể dễ dàng phán định giá trị tác phẩm."
      },
      {
        "jp": "静かな展示室に、川の流れのごとき穏やかな音楽が響いていた。",
        "vi": "Trong phòng trưng bày tĩnh lặng vang lên bản nhạc êm dịu như dòng sông."
      }
    ]
  },
  {
    "id": "48eecddd-210e-5146-8832-5019c72450ab",
    "number": 55,
    "pattern": "～こととて",
    "meaning": "Vì hoàn cảnh đặc biệt nên… (trang trọng, hơi cổ)",
    "title": "Thông báo khi diễn tập sơ tán",
    "titleJp": "避難訓練のお知らせ",
    "vocab": [
      "不手際（ふてぎわ）: sơ suất",
      "手配（てはい）: sắp xếp",
      "不慣れ（ふなれ）: chưa quen",
      "ご了承（ごりょうしょう）: xin thông cảm, vui lòng chấp nhận"
    ],
    "pairs": [
      {
        "jp": "急なこととて、十分なご案内ができず申し訳ございません。",
        "vi": "Vì sự việc đột ngột, chúng tôi thành thật xin lỗi vì không thể hướng dẫn đầy đủ."
      },
      {
        "jp": "不慣れなこととて、何かとご迷惑をおかけするかもしれません。",
        "vi": "Vì chưa quen việc, có lẽ tôi sẽ gây phiền hà nhiều mặt."
      },
      {
        "jp": "初めてのこととて、細かな手順に不備があれば遠慮なくご指摘ください。",
        "vi": "Vì đây là lần đầu, xin cứ góp ý nếu thủ tục chi tiết có thiếu sót."
      },
      {
        "jp": "何分にも限られた人員で対応することとて、お待ちいただく場合がございます。",
        "vi": "Do phải ứng phó với nhân lực hạn chế, có trường hợp quý vị phải chờ."
      }
    ]
  },
  {
    "id": "ca7359c4-d1c3-5354-a426-7aac04713e18",
    "number": 56,
    "pattern": "～すら",
    "meaning": "Ngay cả… cũng; nhấn ví dụ tối thiểu",
    "title": "Thông tin tối thiểu khi khẩn cấp",
    "titleJp": "緊急時の最低限の情報",
    "vocab": [
      "安否（あんぴ）: an nguy",
      "途絶える（とだえる）: gián đoạn",
      "伝達（でんたつ）: truyền đạt",
      "把握（はあく）: nắm bắt"
    ],
    "pairs": [
      {
        "jp": "停電が長引き、避難所の所在地すら調べられない人がいた。",
        "vi": "Mất điện kéo dài, có người thậm chí không tra được vị trí nơi sơ tán."
      },
      {
        "jp": "手元の地図には、最も近い避難経路すら示されていなかった。",
        "vi": "Bản đồ trong tay thậm chí không chỉ ra đường sơ tán gần nhất."
      },
      {
        "jp": "自分の家族の安否すら分からない状況で、他の人を助けるのは容易ではない。",
        "vi": "Trong tình cảnh ngay cả an nguy gia đình cũng không biết, giúp người khác không dễ."
      },
      {
        "jp": "訓練に参加した職員の中には、受付の手順を説明することすら難しい人がいた。",
        "vi": "Trong số nhân viên tham gia diễn tập, có người ngay cả giải thích thủ tục tiếp nhận cũng thấy khó."
      }
    ]
  },
  {
    "id": "32236fc2-746e-5b26-af34-a5f62eb30c7e",
    "number": 57,
    "pattern": "～だに",
    "meaning": "Chỉ nghĩ, nghe hoặc nhìn thôi cũng…; ngay cả…",
    "title": "Chuẩn bị trước tình huống khó",
    "titleJp": "困難な事態への備え",
    "vocab": [
      "身震い（みぶるい）: rùng mình",
      "想像（そうぞう）: tưởng tượng",
      "備え（そなえ）: chuẩn bị",
      "孤立（こりつ）: cô lập"
    ],
    "pairs": [
      {
        "jp": "夜中に一人で避難しなければならない状況は、想像するだに不安になる。",
        "vi": "Chỉ tưởng tượng cảnh phải sơ tán một mình vào nửa đêm cũng thấy bất an."
      },
      {
        "jp": "被災直後の混乱は、聞くだに胸が痛む。",
        "vi": "Chỉ nghe về sự hỗn loạn ngay sau thảm họa cũng thấy đau lòng."
      },
      {
        "jp": "この橋が使えなくなるとは、以前は想像だにしなかった。",
        "vi": "Trước đây tôi thậm chí chưa từng tưởng tượng cây cầu này sẽ không thể sử dụng."
      },
      {
        "jp": "連絡が取れないまま家族を待ち続けることを思うだに、胸が締め付けられる。",
        "vi": "Chỉ nghĩ đến việc phải chờ người thân trong lúc không liên lạc được cũng thấy thắt lòng."
      }
    ]
  },
  {
    "id": "ec10d821-9b70-575f-be25-7cca85d1961a",
    "number": 58,
    "pattern": "～ではあるまいし",
    "meaning": "Đâu phải… mà…; sắc thái nhắc nhở hoặc phê bình",
    "title": "Chuẩn bị lễ hội trường",
    "titleJp": "学校祭の準備",
    "vocab": [
      "役割分担（やくわりぶんたん）: phân chia vai trò",
      "連絡網（れんらくもう）: mạng liên lạc",
      "抱え込む（かかえこむ）: ôm đồm",
      "相談（そうだん）: trao đổi"
    ],
    "pairs": [
      {
        "jp": "一人で全部やらなければならないわけではあるまいし、困ったら周りに相談すればいい。",
        "vi": "Đâu phải phải làm mọi thứ một mình; nếu gặp khó cứ hỏi người xung quanh."
      },
      {
        "jp": "試験を受けるわけではあるまいし、説明の途中で質問しても構わないよ。",
        "vi": "Đâu phải đang thi; hỏi giữa chừng cũng không sao."
      },
      {
        "jp": "初対面の人ではあるまいし、事情を正直に話してみたらどうだ。",
        "vi": "Đâu phải người mới gặp lần đầu; thử nói thật tình hình xem sao."
      },
      {
        "jp": "子どもではあるまいし、都合が悪くなったら黙って欠席するのはやめよう。",
        "vi": "Đâu còn là trẻ con; nếu không tiện thì đừng im lặng vắng mặt."
      }
    ]
  },
  {
    "id": "7ab80967-f1c0-5b60-8610-b9f2d56db21d",
    "number": 59,
    "pattern": "～とあって",
    "meaning": "Vì đúng dịp hoặc hoàn cảnh đặc biệt… nên…",
    "title": "Ngày hội thu hút khách",
    "titleJp": "来場者が集まる日",
    "vocab": [
      "混雑（こんざつ）: đông đúc",
      "来場者（らいじょうしゃ）: khách đến",
      "限定（げんてい）: giới hạn",
      "整理券（せいりけん）: vé thứ tự"
    ],
    "pairs": [
      {
        "jp": "久しぶりの一般公開とあって、開門前から保護者が並んでいた。",
        "vi": "Vì lâu rồi mới mở cửa cho công chúng nên phụ huynh đã xếp hàng trước khi mở cổng."
      },
      {
        "jp": "卒業生も参加できるとあって、例年以上に問い合わせが多かった。",
        "vi": "Vì cả cựu học sinh cũng có thể tham gia nên số lượt hỏi nhiều hơn mọi năm."
      },
      {
        "jp": "無料で体験できるとあって、工作教室は早々に定員に達した。",
        "vi": "Vì được trải nghiệm miễn phí nên lớp thủ công nhanh chóng đủ chỗ."
      },
      {
        "jp": "地元の有名な演奏家が出演するとあって、会場には朝から期待が高まっていた。",
        "vi": "Vì nhạc công nổi tiếng địa phương sẽ biểu diễn nên từ sáng hội trường đã tràn đầy mong đợi."
      }
    ]
  },
  {
    "id": "5f2ceda6-44cd-51b6-b845-5b51a8b999cb",
    "number": 60,
    "pattern": "～といおうか～といおうか",
    "meaning": "Không biết nên gọi là… hay…; lưỡng lự khi đánh giá",
    "title": "Đánh giá kết quả tổ chức",
    "titleJp": "行事の振り返り",
    "vocab": [
      "柔軟（じゅうなん）: linh hoạt",
      "無計画（むけいかく）: thiếu kế hoạch",
      "大胆（だいたん）: táo bạo",
      "評価（ひょうか）: đánh giá"
    ],
    "pairs": [
      {
        "jp": "彼の判断は大胆といおうか無謀といおうか、私には評価が難しい。",
        "vi": "Quyết định của anh ấy không biết nên gọi là táo bạo hay liều lĩnh; tôi khó đánh giá."
      },
      {
        "jp": "直前まで内容を変え続けるやり方は、柔軟といおうか無計画といおうか、疑問が残る。",
        "vi": "Cách liên tục thay đổi nội dung đến sát giờ không biết nên gọi là linh hoạt hay thiếu kế hoạch; vẫn còn điều đáng băn khoăn."
      },
      {
        "jp": "何も求めず手伝ってくれる彼女は、親切といおうか世話好きといおうか、とにかくありがたい存在だ。",
        "vi": "Cô ấy giúp mà không đòi gì, không biết gọi là tử tế hay thích chăm lo, dù sao cũng thật đáng quý."
      },
      {
        "jp": "その作品は素朴といおうか独特といおうか、妙に印象に残った。",
        "vi": "Tác phẩm ấy không biết nên gọi là mộc mạc hay độc đáo, nhưng kỳ lạ là rất đọng lại trong tâm trí."
      }
    ]
  },
  {
    "id": "66aa2239-ac63-507b-a420-7414a3a08337",
    "number": 61,
    "pattern": "～といったところだ",
    "meaning": "Ước lượng khoảng…; cùng lắm chỉ…",
    "title": "Dự toán ngày hội khu phố",
    "titleJp": "地域交流会の見積もり",
    "vocab": [
      "概算（がいさん）: ước tính",
      "上限（じょうげん）: giới hạn trên",
      "会場費（かいじょうひ）: phí địa điểm",
      "備品（びひん）: vật dụng"
    ],
    "pairs": [
      {
        "jp": "会場費と印刷費を合わせても、予算は五万円といったところだ。",
        "vi": "Dù cộng phí địa điểm và in ấn, ngân sách cũng khoảng năm vạn yên."
      },
      {
        "jp": "今の申し込み状況からすると、当日の参加者は多くても八十人といったところだろう。",
        "vi": "Xét tình hình đăng ký hiện nay, số người tham gia hôm đó cùng lắm khoảng tám mươi."
      },
      {
        "jp": "設営にかかる時間は、慣れた人がそろえば一時間といったところだ。",
        "vi": "Nếu đủ người quen việc, thời gian bố trí khoảng một giờ."
      },
      {
        "jp": "準備の進み具合は、全体の七割といったところだ。",
        "vi": "Mức độ tiến triển chuẩn bị khoảng bảy phần mười toàn bộ."
      }
    ]
  },
  {
    "id": "76f4a2af-a881-5f4a-a3eb-b554ccecd9fa",
    "number": 62,
    "pattern": "～といったらない",
    "meaning": "Vô cùng…; mức độ không thể diễn tả hết",
    "title": "Cảm xúc sau buổi giao lưu",
    "titleJp": "交流会を終えた気持ち",
    "vocab": [
      "達成感（たっせいかん）: cảm giác thành tựu",
      "安堵（あんど）: yên tâm",
      "戸惑い（とまどい）: bối rối",
      "報われる（むくわれる）: được đền đáp"
    ],
    "pairs": [
      {
        "jp": "準備が間に合わないかと思ったので、無事に開会できた時の安堵感といったらなかった。",
        "vi": "Tưởng chuẩn bị không kịp nên cảm giác nhẹ nhõm khi khai mạc suôn sẻ thật không tả nổi."
      },
      {
        "jp": "長い間会えなかった友人と再会した時のうれしさといったらない。",
        "vi": "Niềm vui khi gặp lại bạn lâu ngày không gặp thì không gì sánh nổi."
      },
      {
        "jp": "真夏の屋外で何時間も待たされた時のつらさといったらなかった。",
        "vi": "Nỗi khổ khi phải đợi hàng giờ ngoài trời giữa hè thật không tả nổi."
      },
      {
        "jp": "誰もが楽しそうに話す姿を見た時の達成感といったらなかった。",
        "vi": "Cảm giác thành tựu khi thấy mọi người vui vẻ trò chuyện thật khó diễn tả."
      }
    ]
  },
  {
    "id": "a49e7255-ac01-50e4-b1b6-2f939d69b0ef",
    "number": 63,
    "pattern": "～とはいえ",
    "meaning": "Tuy… nhưng vẫn…; thừa nhận rồi nêu giới hạn",
    "title": "Cải thiện ngày hội lần sau",
    "titleJp": "次回に向けた改善",
    "vocab": [
      "見直し（みなおし）: xem xét lại",
      "反映（はんえい）: phản ánh",
      "負担（ふたん）: gánh nặng",
      "継続（けいぞく）: duy trì"
    ],
    "pairs": [
      {
        "jp": "参加者が増えたとはいえ、地域のすべての世代に届いたわけではない。",
        "vi": "Tuy số người tham gia tăng nhưng không có nghĩa đã tiếp cận mọi thế hệ trong khu phố."
      },
      {
        "jp": "費用が安いとはいえ、安全性を犠牲にすることはできない。",
        "vi": "Tuy chi phí thấp nhưng không thể hy sinh tính an toàn."
      },
      {
        "jp": "アンケートでは好意的な回答が多かった。とはいえ、回答しなかった人の意見は把握できていない。",
        "vi": "Trong khảo sát, có nhiều phản hồi tích cực. Tuy vậy, vẫn chưa nắm được ý kiến của những người không trả lời."
      },
      {
        "jp": "今年の方法が成功したとはいえ、来年も同じ条件がそろうとは限らない。",
        "vi": "Tuy phương pháp năm nay thành công nhưng chưa chắc năm sau có đủ điều kiện tương tự."
      }
    ]
  },
  {
    "id": "62f0f593-a0ce-5215-b314-4cf2fa69f3ab",
    "number": 64,
    "pattern": "Vた ～ところで",
    "meaning": "Dù có làm cũng khó thay đổi kết quả",
    "title": "Sự cố hệ thống đặt chỗ",
    "titleJp": "予約システムの障害",
    "vocab": [
      "障害（しょうがい）: sự cố",
      "復旧（ふっきゅう）: khôi phục",
      "窓口（まどぐち）: quầy tiếp nhận",
      "代替手段（だいたいしゅだん）: phương án thay thế"
    ],
    "pairs": [
      {
        "jp": "サーバー自体が停止しているのだから、端末を何度再起動したところで予約はできない。",
        "vi": "Vì máy chủ đã dừng, dù khởi động lại thiết bị bao nhiêu lần cũng không đặt chỗ được."
      },
      {
        "jp": "今から駅へ急いだところで、終電には間に合わないよ。",
        "vi": "Giờ dù vội tới ga cũng không kịp chuyến cuối đâu."
      },
      {
        "jp": "原因を調べずに部品を交換したところで、同じ故障が起きる可能性がある。",
        "vi": "Dù thay linh kiện mà không tìm nguyên nhân, vẫn có khả năng sự cố tương tự xảy ra."
      },
      {
        "jp": "予約できない利用者に謝ったところで、代替手段を示さなければ不便は解消されない。",
        "vi": "Dù xin lỗi người không đặt chỗ được, sự bất tiện vẫn không được giải quyết nếu không đưa ra phương án thay thế."
      }
    ]
  },
  {
    "id": "b8aa88e9-25fd-5ff5-81e0-c62ff0f649ce",
    "number": 65,
    "pattern": "Vて ～はかなわない",
    "meaning": "Không chịu nổi nếu tình trạng khó chịu cứ tiếp diễn",
    "title": "Thông báo lỗi và sự bất tiện",
    "titleJp": "障害通知と利用者の負担",
    "vocab": [
      "通知（つうち）: thông báo",
      "重複（ちょうふく）: trùng lặp",
      "頻繁（ひんぱん）: thường xuyên",
      "消音（しょうおん）: tắt tiếng"
    ],
    "pairs": [
      {
        "jp": "障害のお知らせが数分おきに届いてはかなわないので、復旧時だけ知らせる設定にした。",
        "vi": "Không chịu nổi thông báo sự cố đến vài phút một lần nên tôi cài chỉ báo khi đã khôi phục."
      },
      {
        "jp": "夜中に何度も携帯が鳴ってはかなわないよ。",
        "vi": "Điện thoại reo liên tục lúc nửa đêm thì chịu không nổi đâu."
      },
      {
        "jp": "作業中に頻繁に確認画面が表示されてはかなわない。",
        "vi": "Không thể chịu nổi màn hình xác nhận hiện liên tục trong lúc làm việc."
      },
      {
        "jp": "窓口を訪れるたびに同じ事情を説明させられてはかなわない、と利用者が訴えた。",
        "vi": "Người dùng phàn nàn rằng không chịu nổi việc phải giải thích cùng một tình huống mỗi lần tới quầy."
      }
    ]
  },
  {
    "id": "5de670bd-7b04-5577-9426-a65f0a33580f",
    "number": 66,
    "pattern": "Vない ～ものか",
    "meaning": "Liệu có cách nào để… không (mong tìm giải pháp)",
    "title": "Thiết kế phương án dự phòng",
    "titleJp": "代替受付の設計",
    "vocab": [
      "混雑（こんざつ）: đông đúc",
      "照合（しょうごう）: đối chiếu",
      "仮受付（かりうけつけ）: tiếp nhận tạm",
      "一元化（いちげんか）: tập trung một đầu mối"
    ],
    "pairs": [
      {
        "jp": "オンライン予約が使えないときでも、窓口を混雑させずに受け付けられないものか。",
        "vi": "Liệu có cách nào tiếp nhận khi không đặt chỗ trực tuyến được mà không làm quầy đông đúc không?"
      },
      {
        "jp": "家にいながら手続きが済ませられないものかと、祖母がこぼしていた。",
        "vi": "Bà tôi than không biết có cách nào hoàn tất thủ tục ngay tại nhà không."
      },
      {
        "jp": "電話受付とオンライン受付の記録を一元化できないものかと、担当者は検討している。",
        "vi": "Người phụ trách đang cân nhắc liệu có thể tập trung hồ sơ tiếp nhận qua điện thoại và trực tuyến về một nơi không."
      },
      {
        "jp": "障害中の仮受付を復旧後のデータと自動で照合できないものか。",
        "vi": "Liệu có cách nào tự động đối chiếu hồ sơ tiếp nhận tạm lúc sự cố với dữ liệu sau khôi phục không?"
      }
    ]
  },
  {
    "id": "88a0b606-1832-52a0-a031-772621cd4792",
    "number": 67,
    "pattern": "N ～ときたら",
    "meaning": "N ấy thì… (thường than phiền, thân mật)",
    "title": "Xưởng thủ công của gia đình",
    "titleJp": "家族の工房",
    "vocab": [
      "道具（どうぐ）: dụng cụ",
      "出しっぱなし（だしっぱなし）: để nguyên đồ đã lấy ra",
      "後片付け（あとかたづけ）: dọn dẹp sau khi làm",
      "納期（のうき）: hạn giao"
    ],
    "pairs": [
      {
        "jp": "うちの弟ときたら、道具を使うたびに出しっぱなしにする。",
        "vi": "Cậu em nhà tôi ấy, cứ dùng dụng cụ xong là để bừa ra đấy."
      },
      {
        "jp": "この古い戸棚ときたら、また引き出しが開かなくなった。",
        "vi": "Cái tủ cũ này thật là, ngăn kéo lại không mở được nữa rồi."
      },
      {
        "jp": "あの職人ときたら、納期が迫っているのに細部の仕上げに夢中になっている。",
        "vi": "Người thợ ấy thật là, hạn giao sắp đến mà vẫn mải mê hoàn thiện chi tiết."
      },
      {
        "jp": "父ときたら、休むように言っても朝早くから工房にいる。",
        "vi": "Bố tôi ấy, dù bảo nghỉ ngơi vẫn có mặt ở xưởng từ sáng sớm."
      }
    ]
  },
  {
    "id": "1875362c-6458-56b8-bd2f-1072e51ba685",
    "number": 68,
    "pattern": "Vて ～からというもの",
    "meaning": "Kể từ khi…, trạng thái thay đổi rõ và tiếp diễn",
    "title": "Một thế hệ mới tiếp quản xưởng",
    "titleJp": "工房の世代交代",
    "vocab": [
      "引き継ぐ（ひきつぐ）: tiếp quản",
      "帳簿（ちょうぼ）: sổ sách",
      "見直す（みなおす）: xem xét lại",
      "受注（じゅちゅう）: nhận đơn hàng"
    ],
    "pairs": [
      {
        "jp": "娘が工房を引き継いでからというもの、注文の記録がきちんと整理されるようになった。",
        "vi": "Kể từ khi con gái tiếp quản xưởng, hồ sơ đơn hàng được sắp xếp ngăn nắp."
      },
      {
        "jp": "子どもが生まれてからというもの、父は以前より早く帰宅するようになった。",
        "vi": "Kể từ khi con ra đời, bố về nhà sớm hơn trước."
      },
      {
        "jp": "作業手順を写真で残すようになってからというもの、新人が同じ質問を繰り返すことが減った。",
        "vi": "Từ khi bắt đầu lưu quy trình bằng ảnh, người mới ít lặp lại cùng câu hỏi hơn."
      },
      {
        "jp": "材料費を毎月確認するようにしてからというもの、価格設定の根拠を説明しやすくなった。",
        "vi": "Từ khi duy trì việc kiểm tra chi phí vật liệu hằng tháng, việc giải thích căn cứ định giá trở nên dễ hơn."
      }
    ]
  },
  {
    "id": "927b0d80-89c8-5bdd-ae7f-3827cbdc6450",
    "number": 69,
    "pattern": "Vて ～やまない",
    "meaning": "Mong mỏi, kính trọng tha thiết (văn trang trọng)",
    "title": "Lời chúc cho nghề truyền thống",
    "titleJp": "伝統工芸への願い",
    "vocab": [
      "継承（けいしょう）: kế thừa",
      "末永く（すえながく）: lâu dài",
      "敬愛（けいあい）: kính yêu",
      "発展（はってん）: phát triển"
    ],
    "pairs": [
      {
        "jp": "地域の技術が次の世代にも受け継がれることを願ってやまない。",
        "vi": "Tôi tha thiết mong kỹ thuật địa phương được truyền lại cho thế hệ sau."
      },
      {
        "jp": "新しい工房が多くの人に愛されることを祈ってやみません。",
        "vi": "Tôi chân thành cầu chúc xưởng mới được nhiều người yêu mến."
      },
      {
        "jp": "長年にわたり後進の育成に力を注いだ師匠を、私たちは敬愛してやまない。",
        "vi": "Chúng tôi luôn kính yêu người thầy đã dành công sức đào tạo thế hệ sau nhiều năm."
      },
      {
        "jp": "この事業が地域の暮らしを支える取り組みとして末永く続くことを願ってやまない。",
        "vi": "Tôi tha thiết mong hoạt động này tiếp tục lâu dài với vai trò hỗ trợ đời sống địa phương."
      }
    ]
  },
  {
    "id": "d6ef6494-c1d2-57e3-8da4-c3a44c64c044",
    "number": 70,
    "pattern": "N ～いかんで（は）／～いかんだ；N（の）～いかんを問わず／～いかんに関わらず／～いかんによらず",
    "meaning": "Tùy kết quả/điều kiện; hoặc bất kể điều kiện đó",
    "title": "Tiêu chuẩn duyệt báo cáo",
    "titleJp": "報告書の審査基準",
    "vocab": [
      "審査（しんさ）: xét duyệt",
      "根拠（こんきょ）: căn cứ",
      "公表（こうひょう）: công bố",
      "一律（いちりつ）: đồng nhất"
    ],
    "pairs": [
      {
        "jp": "追加調査の結果いかんでは、報告書の公表を延期することもある。",
        "vi": "Tùy kết quả điều tra bổ sung, có thể hoãn công bố báo cáo."
      },
      {
        "jp": "今後の方針は、現場からどのような情報が得られるか、その内容いかんだ。",
        "vi": "Phương hướng sau này tùy thuộc vào nội dung thông tin thu được từ hiện trường."
      },
      {
        "jp": "提出者の所属のいかんを問わず、すべての報告書を同じ基準で審査する。",
        "vi": "Bất kể người nộp thuộc đơn vị nào, mọi báo cáo đều được xét duyệt theo cùng tiêu chuẩn."
      },
      {
        "jp": "採否のいかんにかかわらず、応募者全員に審査結果を通知します。",
        "vi": "Bất kể được chọn hay không, chúng tôi sẽ thông báo kết quả xét duyệt cho tất cả ứng viên."
      }
    ]
  },
  {
    "id": "e31b89ba-8e05-51d7-8c79-d0066bfbe63c",
    "number": 71,
    "pattern": "Vて ～はばからない",
    "meaning": "Công khai khẳng định hoặc hành động không hề ngần ngại",
    "title": "Phát ngôn thiếu căn cứ",
    "titleJp": "根拠を欠く発言",
    "vocab": [
      "断言（だんげん）: khẳng định chắc chắn",
      "誇張（こちょう）: phóng đại",
      "反証（はんしょう）: phản chứng",
      "訂正（ていせい）: đính chính"
    ],
    "pairs": [
      {
        "jp": "彼は資料も読まずに、審査には何の意味もないと言ってはばからない。",
        "vi": "Anh ta chẳng đọc tài liệu mà vẫn ngang nhiên nói việc xét duyệt hoàn toàn vô nghĩa."
      },
      {
        "jp": "自分の料理が世界一だと言ってはばからない友人がいる。",
        "vi": "Tôi có người bạn không ngần ngại tuyên bố món mình nấu là ngon nhất thế giới."
      },
      {
        "jp": "一部の業者は、検証もしていないのに絶対に効果があると公言してはばからない。",
        "vi": "Một số đơn vị ngang nhiên tuyên bố chắc chắn hiệu quả dù chưa kiểm chứng."
      },
      {
        "jp": "部長は、問題が起きても自分に責任はないと言ってはばからなかった。",
        "vi": "Trưởng bộ phận đã không ngần ngại nói rằng dù xảy ra vấn đề thì mình cũng không chịu trách nhiệm."
      }
    ]
  },
  {
    "id": "e783da1a-ec26-5bdb-afa5-045d6a75a1db",
    "number": 72,
    "pattern": "Vない ～までも",
    "meaning": "Dù chưa cần đến mức… thì ít nhất cũng…",
    "title": "Mức xác minh tối thiểu",
    "titleJp": "最低限の確認",
    "vocab": [
      "全件（ぜんけん）: toàn bộ trường hợp",
      "抜き取り（ぬきとり）: lấy mẫu",
      "照合（しょうごう）: đối chiếu",
      "明記（めいき）: ghi rõ"
    ],
    "pairs": [
      {
        "jp": "全件を再調査しないまでも、結論に関わる数値は原資料と照合すべきだ。",
        "vi": "Dù không điều tra lại toàn bộ, ít nhất số liệu liên quan đến kết luận cần được đối chiếu với tài liệu gốc."
      },
      {
        "jp": "全部覚えられないまでも、大切な連絡先だけは控えておこう。",
        "vi": "Dù chưa nhớ hết, ít nhất hãy ghi lại những số liên lạc quan trọng."
      },
      {
        "jp": "会議を開かないまでも、関係者に変更内容を知らせる必要がある。",
        "vi": "Dù chưa cần tổ chức họp, vẫn cần báo nội dung thay đổi cho những người liên quan."
      },
      {
        "jp": "専門家による評価を受けないまでも、判断の根拠と限界は明記してほしい。",
        "vi": "Dù chưa được chuyên gia đánh giá, tôi muốn ghi rõ căn cứ và giới hạn của nhận định."
      }
    ]
  },
  {
    "id": "ab1d6a99-7d57-593b-bb46-3ccbb398156b",
    "number": 73,
    "pattern": "N(数量) ～からある／～からいる／～からする",
    "meaning": "Lên tới… (khối lượng, số người hoặc giá tiền lớn)",
    "title": "Thiết bị và quy mô xưởng",
    "titleJp": "工房の設備と規模",
    "vocab": [
      "搬入（はんにゅう）: đưa vào",
      "重量（じゅうりょう）: trọng lượng",
      "見積もり（みつもり）: báo giá",
      "来場者（らいじょうしゃ）: khách đến"
    ],
    "pairs": [
      {
        "jp": "五百キロからある機械を搬入するには、床の耐荷重も確認しなければならない。",
        "vi": "Để đưa máy nặng tới 500 kg vào, phải kiểm tra cả khả năng chịu tải của sàn."
      },
      {
        "jp": "展示会には千人からいる来場者を受け入れるための案内係が必要だ。",
        "vi": "Triển lãm cần nhân viên hướng dẫn để đón lượng khách lên tới nghìn người."
      },
      {
        "jp": "百万円からする工作機械を買うのだから、修理費も含めて検討しよう。",
        "vi": "Vì mua máy công cụ giá tới một triệu yên, hãy cân nhắc cả phí sửa chữa."
      },
      {
        "jp": "十メートルからある材料を切らずに運ぶには、搬入経路の確保が欠かせない。",
        "vi": "Để vận chuyển vật liệu dài tới mười mét mà không cắt, việc bảo đảm đường đưa hàng vào là thiết yếu."
      }
    ]
  },
  {
    "id": "4daedcf0-53fc-58ae-813d-9b60fae51d1c",
    "number": 74,
    "pattern": "N ～ともなると",
    "meaning": "Một khi lên tới cấp độ/giai đoạn N thì…",
    "title": "Khi trở thành người phụ trách",
    "titleJp": "責任者になるということ",
    "vocab": [
      "責任者（せきにんしゃ）: người phụ trách",
      "采配（さいはい）: điều hành",
      "判断（はんだん）: phán đoán",
      "調整（ちょうせい）: điều phối"
    ],
    "pairs": [
      {
        "jp": "責任者ともなると、自分の作業だけでなく全体の進み具合にも目を配る必要がある。",
        "vi": "Một khi trở thành người phụ trách, cần để ý cả tiến độ toàn bộ chứ không chỉ việc của mình."
      },
      {
        "jp": "子どもも中学生ともなると、親がすべてを決めるわけにはいかなくなる。",
        "vi": "Con mà đến tuổi học cấp hai thì bố mẹ không còn có thể quyết định mọi thứ."
      },
      {
        "jp": "大規模な工事ともなれば、近隣住民への説明も重要な仕事になる。",
        "vi": "Một khi là công trình quy mô lớn, giải thích với cư dân lân cận cũng trở thành việc quan trọng."
      },
      {
        "jp": "海外への出荷ともなると、国内向けとは異なる書類の準備が必要になる。",
        "vi": "Khi đã là xuất hàng ra nước ngoài, cần chuẩn bị giấy tờ khác với xuất hàng nội địa."
      }
    ]
  },
  {
    "id": "76aa46f5-0956-54cf-b002-e1a3f62099ba",
    "number": 75,
    "pattern": "N1 と N2 が相まって／N1 が N2 と相まって／N1 に N2 が相まって",
    "meaning": "Hai yếu tố kết hợp, cộng hưởng tạo kết quả",
    "title": "Đào tạo nghề và chất lượng",
    "titleJp": "技能教育と品質",
    "vocab": [
      "熟練（じゅくれん）: thành thạo",
      "指導（しどう）: hướng dẫn",
      "設備（せつび）: thiết bị",
      "相乗効果（そうじょうこうか）: hiệu quả cộng hưởng"
    ],
    "pairs": [
      {
        "jp": "熟練者の指導と新しい測定設備が相まって、製品のばらつきが減った。",
        "vi": "Sự hướng dẫn của người lành nghề kết hợp thiết bị đo mới đã làm giảm độ sai lệch giữa các sản phẩm."
      },
      {
        "jp": "木の温かみが柔らかな照明と相まって、落ち着いた雰囲気を生み出している。",
        "vi": "Cảm giác ấm áp của gỗ kết hợp ánh sáng dịu tạo không khí thư thái."
      },
      {
        "jp": "原材料費の上昇と受注の減少が相まって、経営環境は厳しくなった。",
        "vi": "Chi phí nguyên liệu tăng cộng với đơn hàng giảm khiến môi trường kinh doanh khó khăn hơn."
      },
      {
        "jp": "使いやすい教材に先輩の丁寧な助言が相まって、新人が質問しやすくなった。",
        "vi": "Giáo trình dễ dùng cùng lời khuyên tận tình của người đi trước giúp người mới dễ đặt câu hỏi hơn."
      }
    ]
  },
  {
    "id": "57216948-1e18-5334-9664-be9163ea3cf2",
    "number": 76,
    "pattern": "N1 ～といい N2 ～といい",
    "meaning": "Xét cả A lẫn B đều có đặc điểm chung, đánh giá",
    "title": "Một triển lãm thiết kế",
    "titleJp": "デザイン展の工夫",
    "vocab": [
      "配色（はいしょく）: phối màu",
      "動線（どうせん）: luồng di chuyển",
      "展示（てんじ）: trưng bày",
      "統一感（とういつかん）: cảm giác đồng nhất"
    ],
    "pairs": [
      {
        "jp": "配色といい素材の選び方といい、この作品には作者の細やかな配慮が感じられる。",
        "vi": "Xét cả phối màu lẫn cách chọn chất liệu, tác phẩm cho thấy sự tinh tế của tác giả."
      },
      {
        "jp": "料理といい店の雰囲気といい、ここなら友達にも勧められるよ。",
        "vi": "Cả món ăn lẫn không khí của quán đều tốt, ở đây tôi có thể giới thiệu cho bạn bè."
      },
      {
        "jp": "案内板の位置といい通路の幅といい、車椅子での移動を考えた設計になっている。",
        "vi": "Xét cả vị trí bảng chỉ dẫn lẫn độ rộng lối đi, thiết kế có tính đến việc di chuyển bằng xe lăn."
      },
      {
        "jp": "説明文といい展示の順序といい、初めて見る人には分かりにくい構成だった。",
        "vi": "Cả phần thuyết minh lẫn thứ tự trưng bày đều khó hiểu với người xem lần đầu."
      }
    ]
  },
  {
    "id": "9c049c96-0296-5172-a50c-9d0932aafa66",
    "number": 77,
    "pattern": "N1 ～といわず N2 ～といわず",
    "meaning": "A cũng như B, khắp hoặc toàn bộ phạm vi",
    "title": "Sau cơn mưa tại hội trường",
    "titleJp": "雨上がりの会場",
    "vocab": [
      "水滴（すいてき）: giọt nước",
      "泥（どろ）: bùn",
      "浸水（しんすい）: nước tràn vào",
      "拭き取る（ふきとる）: lau sạch"
    ],
    "pairs": [
      {
        "jp": "強い雨が吹き込み、床といわず壁といわず水滴が付いていた。",
        "vi": "Mưa tạt mạnh, cả sàn lẫn tường đều bám đầy giọt nước."
      },
      {
        "jp": "泥の中で転んで、腕といわず足といわず泥だらけになった。",
        "vi": "Tôi ngã xuống bùn, cả tay lẫn chân đều lấm lem."
      },
      {
        "jp": "倉庫では棚といわず通路といわず、仮置きの荷物で埋まっていた。",
        "vi": "Trong kho, cả kệ lẫn lối đi đều đầy hàng để tạm."
      },
      {
        "jp": "催しの終了後、入り口といわず会場の奥といわず、撤収作業に追われる人の姿が見られた。",
        "vi": "Sau khi sự kiện kết thúc, từ lối vào đến sâu trong hội trường đều thấy người bận rộn thu dọn."
      }
    ]
  },
  {
    "id": "40783c44-1e5a-5020-96b7-e33ee4f3a4ba",
    "number": 78,
    "pattern": "Vます／N ～ながらに／～ながらのN",
    "meaning": "Giữ nguyên trạng thái, trong trạng thái vốn có",
    "title": "Bảo tồn phương pháp truyền thống",
    "titleJp": "昔ながらの製法",
    "vocab": [
      "製法（せいほう）: phương pháp chế tác",
      "風合い（ふうあい）: cảm giác chất liệu",
      "手作業（てさぎょう）: thủ công",
      "保存（ほぞん）: bảo tồn"
    ],
    "pairs": [
      {
        "jp": "この工房では昔ながらの製法を守りながら、道具の安全性を改善している。",
        "vi": "Xưởng này vừa giữ cách chế tác truyền thống vừa cải thiện độ an toàn của dụng cụ."
      },
      {
        "jp": "家にいながらにして、遠くの工芸品の制作過程を映像で見学できる。",
        "vi": "Ngay tại nhà mà vẫn có thể xem qua video quá trình chế tác đồ thủ công ở xa."
      },
      {
        "jp": "職人は、涙ながらに長年使ってきた工房との別れを語った。",
        "vi": "Người thợ vừa rơi nước mắt vừa kể về việc chia tay xưởng đã sử dụng nhiều năm."
      },
      {
        "jp": "生まれながらにして備わった才能だけでなく、日々の練習にも目を向けるべきだ。",
        "vi": "Không chỉ nên chú ý đến tài năng bẩm sinh mà cả việc luyện tập hằng ngày."
      }
    ]
  },
  {
    "id": "72591c17-d210-5cd2-a65b-16040a9c7714",
    "number": 79,
    "pattern": "N ～かたがた",
    "meaning": "Nhân dịp một việc chính, đồng thời làm việc khác (trang trọng)",
    "title": "Đến thăm để cảm ơn",
    "titleJp": "お礼を兼ねた訪問",
    "vocab": [
      "挨拶（あいさつ）: chào hỏi",
      "御礼（おれい）: lời cảm ơn",
      "訪問（ほうもん）: thăm",
      "ご報告（ごほうこく）: báo cáo"
    ],
    "pairs": [
      {
        "jp": "先日のお礼かたがた、展示会の結果をご報告に伺いました。",
        "vi": "Nhân dịp đến cảm ơn vì sự hỗ trợ hôm trước, tôi đến báo cáo kết quả triển lãm."
      },
      {
        "jp": "近くに参りましたので、ご挨拶かたがた立ち寄らせていただきました。",
        "vi": "Vì có dịp đến gần đây, tôi xin ghé qua nhân tiện chào hỏi."
      },
      {
        "jp": "新任のご挨拶かたがた、今後の連携についてご相談申し上げたいと存じます。",
        "vi": "Nhân dịp chào hỏi khi mới nhận nhiệm vụ, tôi mong được trao đổi về việc phối hợp sau này."
      },
      {
        "jp": "ご報告かたがた、改めて御礼を申し上げに参りました。",
        "vi": "Nhân dịp báo cáo, tôi đến để một lần nữa bày tỏ lời cảm ơn."
      }
    ]
  },
  {
    "id": "d573060e-6141-5983-8022-84669341f0b5",
    "number": 80,
    "pattern": "Aい／Nの ～ところ（を）",
    "meaning": "Thừa nhận hoàn cảnh người nghe rồi lịch sự cảm ơn/xin lỗi/nhờ vả",
    "title": "Nhờ kiểm tra tài liệu gấp",
    "titleJp": "資料確認のお願い",
    "vocab": [
      "恐縮（きょうしゅく）: ái ngại",
      "ご多忙（ごたぼう）: bận rộn",
      "確認（かくにん）: xác nhận",
      "差し支え（さしつかえ）: trở ngại"
    ],
    "pairs": [
      {
        "jp": "お忙しいところをお越しいただき、誠にありがとうございます。",
        "vi": "Xin chân thành cảm ơn quý vị đã đến dù đang bận."
      },
      {
        "jp": "お休みのところ申し訳ありませんが、納品日の確認をお願いできますか。",
        "vi": "Xin lỗi vì làm phiền lúc anh đang nghỉ, có thể nhờ anh xác nhận ngày giao hàng không ạ?"
      },
      {
        "jp": "お急ぎのところ恐縮ですが、こちらの記録にも目を通していただけませんか。",
        "vi": "Tôi rất ái ngại khi anh đang vội, nhưng anh có thể xem qua cả hồ sơ này không ạ?"
      },
      {
        "jp": "遠いところをわざわざご足労いただき、ありがとうございました。",
        "vi": "Cảm ơn quý khách đã cất công đến từ xa."
      }
    ]
  },
  {
    "id": "93cc8199-7685-5f47-b39d-bb7d86872a4b",
    "number": 81,
    "pattern": "A ～ならいざしらず B",
    "meaning": "Nếu là A thì còn khác, nhưng B không thể áp dụng như vậy",
    "title": "Khi nào có thể bỏ qua thủ tục?",
    "titleJp": "手続きの例外",
    "vocab": [
      "例外（れいがい）: ngoại lệ",
      "省略（しょうりゃく）: lược bỏ",
      "正規（せいき）: chính thức",
      "緊急時（きんきゅうじ）: lúc khẩn cấp"
    ],
    "pairs": [
      {
        "jp": "緊急時ならいざ知らず、通常の業務で承認手続きを省略するのは認められない。",
        "vi": "Nếu khẩn cấp thì còn khác, nhưng không được bỏ qua thủ tục phê duyệt trong công việc thông thường."
      },
      {
        "jp": "小さな子どもならいざ知らず、大人が列に割り込むなんて困るよ。",
        "vi": "Nếu trẻ nhỏ thì còn có thể hiểu, nhưng người lớn chen hàng thì thật phiền."
      },
      {
        "jp": "試作品ならいざ知らず、正式に販売する製品に未確認の部品を使うわけにはいかない。",
        "vi": "Nếu là mẫu thử thì còn khác, nhưng sản phẩm bán chính thức không thể dùng linh kiện chưa xác nhận."
      },
      {
        "jp": "個人的なメモならいざ知らず、公式の報告書に推測を事実として記載することはできない。",
        "vi": "Nếu là ghi chú cá nhân thì còn khác, nhưng không được ghi suy đoán như sự thật trong báo cáo chính thức."
      }
    ]
  },
  {
    "id": "a4d4ce03-530c-577b-9f34-ba8fca7c17de",
    "number": 82,
    "pattern": "Vる ～にたえない",
    "meaning": "Không thể chịu nổi khi nghe/nhìn; quá tệ để tiếp nhận",
    "title": "Trách nhiệm trong phát ngôn",
    "titleJp": "発言に伴う責任",
    "vocab": [
      "中傷（ちゅうしょう）: vu khống, nói xấu",
      "侮辱（ぶじょく）: xúc phạm",
      "表現（ひょうげん）: diễn đạt",
      "記録（きろく）: ghi chép"
    ],
    "pairs": [
      {
        "jp": "人の失敗を面白がって侮辱する映像は、見るにたえない。",
        "vi": "Đoạn video lấy thất bại của người khác làm trò vui rồi xúc phạm họ thật không thể chịu nổi khi xem."
      },
      {
        "jp": "事実とは無関係な悪口ばかりで、聞くにたえない話だった。",
        "vi": "Toàn những lời nói xấu không liên quan đến sự thật, câu chuyện thật không thể chịu nổi khi nghe."
      },
      {
        "jp": "誤記や引用の間違いが多く、提出された原稿は読むにたえないものだった。",
        "vi": "Bản thảo được nộp có nhiều lỗi ghi chép và trích dẫn sai, chất lượng tệ đến mức không thể đọc nổi."
      },
      {
        "jp": "問題を指摘することと、相手を傷つける聞くにたえない言葉を浴びせることは別だ。",
        "vi": "Chỉ ra vấn đề và trút lên người khác những lời khó nghe gây tổn thương là hai việc khác nhau."
      }
    ]
  },
  {
    "id": "f3e35087-118e-5ec5-8eaa-f3228eca84c0",
    "number": 83,
    "pattern": "N ～にたえない",
    "meaning": "Vô cùng cảm kích, biết ơn hoặc tiếc nuối (danh từ chỉ cảm xúc)",
    "title": "Lời cảm ơn người hỗ trợ",
    "titleJp": "支援者への感謝",
    "vocab": [
      "尽力（じんりょく）: dốc sức",
      "遺憾（いかん）: đáng tiếc",
      "感謝（かんしゃ）: biết ơn",
      "関係者（かんけいしゃ）: bên liên quan"
    ],
    "pairs": [
      {
        "jp": "長年にわたる皆様のご支援に、感謝にたえません。",
        "vi": "Tôi vô cùng biết ơn sự hỗ trợ của quý vị trong suốt nhiều năm."
      },
      {
        "jp": "貴重な資料を失ったことは、遺憾にたえない。",
        "vi": "Việc mất tài liệu quý giá thật vô cùng đáng tiếc."
      },
      {
        "jp": "困難な状況の中でも現場を支えてくださった方々のご尽力に、感謝にたえない。",
        "vi": "Tôi vô cùng biết ơn những người đã dốc sức hỗ trợ hiện trường ngay trong hoàn cảnh khó khăn."
      },
      {
        "jp": "再発防止を約束した直後に同じ問題が起きたことは、遺憾にたえません。",
        "vi": "Việc vấn đề tương tự xảy ra ngay sau khi cam kết ngăn tái diễn thật vô cùng đáng tiếc."
      }
    ]
  },
  {
    "id": "1f3748fd-a699-5eb0-bda5-476732f83c34",
    "number": 84,
    "pattern": "N ～の至り",
    "meaning": "Vô cùng…; tột bậc cảm xúc, lối nói trang trọng cố định",
    "title": "Phát biểu nhận trách nhiệm",
    "titleJp": "受賞と責任",
    "vocab": [
      "光栄（こうえい）: vinh dự",
      "恐縮（きょうしゅく）: ái ngại",
      "若気（わかげ）: sự bồng bột tuổi trẻ",
      "励み（はげみ）: động lực"
    ],
    "pairs": [
      {
        "jp": "このような賞を頂戴し、光栄の至りです。",
        "vi": "Được nhận giải thưởng như thế này là niềm vinh dự tột bậc đối với tôi."
      },
      {
        "jp": "身に余るお言葉をいただき、恐縮の至りです。",
        "vi": "Được nhận lời khen vượt quá khả năng của mình, tôi vô cùng ái ngại."
      },
      {
        "jp": "当時の無責任な発言は、若気の至りとはいえ、今も反省している。",
        "vi": "Dù phát ngôn vô trách nhiệm khi ấy là do bồng bột tuổi trẻ, đến nay tôi vẫn tự kiểm điểm."
      },
      {
        "jp": "貴重な機会を賜り、光栄の至りに存じます。",
        "vi": "Tôi vô cùng vinh dự được trao cơ hội quý báu này."
      }
    ]
  },
  {
    "id": "26ed6605-b02a-5088-a8f2-17dd5c564dd9",
    "number": 85,
    "pattern": "Vない ～でもない",
    "meaning": "Không hẳn là không; thừa nhận có khả năng nhưng dè dặt",
    "title": "Thương lượng phương án dự phòng",
    "titleJp": "代替案の交渉",
    "vocab": [
      "調整（ちょうせい）: điều chỉnh",
      "譲歩（じょうほ）: nhượng bộ",
      "条件（じょうけん）: điều kiện",
      "引き受ける（ひきうける）: nhận làm"
    ],
    "pairs": [
      {
        "jp": "予算を見直してくれるなら、追加作業を引き受けないでもない。",
        "vi": "Nếu bên kia xem xét lại ngân sách, tôi cũng không hẳn là không nhận việc bổ sung."
      },
      {
        "jp": "もう少し駅に近ければ、その部屋を借りないでもないんだけど。",
        "vi": "Nếu gần ga hơn chút thì tôi cũng có thể cân nhắc thuê phòng đó."
      },
      {
        "jp": "説明を聞けば反対する理由も分からないでもないが、全員の希望をかなえるのは難しい。",
        "vi": "Nghe giải thích thì tôi cũng phần nào hiểu lý do phản đối, nhưng khó đáp ứng mong muốn của mọi người."
      },
      {
        "jp": "条件次第では、こちらから日程の変更を申し出ないでもない。",
        "vi": "Tùy điều kiện, phía chúng tôi cũng có thể cân nhắc chủ động đề nghị đổi lịch."
      }
    ]
  },
  {
    "id": "6115b156-c190-568c-a16a-137287195778",
    "number": 86,
    "pattern": "普通形＋なら＋普通形＋で／VたらVたで",
    "meaning": "Nếu rơi vào tình huống đó thì lại có việc phải tính hoặc cách ứng phó riêng",
    "title": "Chuẩn bị cho các tình huống",
    "titleJp": "複数の状況に備える",
    "vocab": [
      "確保（かくほ）: bảo đảm",
      "会場（かいじょう）: hội trường",
      "代替（だいたい）: thay thế",
      "対応策（たいおうさく）: phương án ứng phó"
    ],
    "pairs": [
      {
        "jp": "会場が取れないなら取れないで、オンライン開催を検討しよう。",
        "vi": "Nếu không đặt được hội trường thì sẽ cân nhắc tổ chức trực tuyến."
      },
      {
        "jp": "晴れたら晴れたで、暑さ対策を考えないといけないね。",
        "vi": "Nếu trời nắng thì lại phải tính biện pháp chống nóng nhỉ."
      },
      {
        "jp": "注文が増えたら増えたで、人員と在庫を確保する必要がある。",
        "vi": "Nếu đơn hàng tăng thì lại cần bảo đảm nhân lực và hàng tồn kho."
      },
      {
        "jp": "小規模なら小規模で、参加者同士が話しやすいという利点がある。",
        "vi": "Nếu quy mô nhỏ thì cũng có lợi thế riêng là người tham dự dễ trò chuyện với nhau."
      }
    ]
  },
  {
    "id": "718e9dcd-2c40-5227-9901-4eead9ba5645",
    "number": 87,
    "pattern": "N ～にして",
    "meaning": "Đến đúng giai đoạn hoặc cấp độ N mới; nhấn tính đặc biệt",
    "title": "Thành quả sau nhiều lần thử",
    "titleJp": "試行を重ねた成果",
    "vocab": [
      "試作（しさく）: làm thử",
      "改良（かいりょう）: cải tiến",
      "熟達（じゅくたつ）: thành thạo",
      "到達（とうたつ）: đạt tới"
    ],
    "pairs": [
      {
        "jp": "十回目の試作にして、ようやく求めていた強度が得られた。",
        "vi": "Đến lần làm thử thứ mười mới đạt được độ bền cơ học mong muốn."
      },
      {
        "jp": "祖父は七十歳にして、初めて海外旅行に出かけた。",
        "vi": "Mãi đến tuổi 70, ông tôi mới lần đầu đi du lịch nước ngoài."
      },
      {
        "jp": "熟練の技術者にして初めて可能となるほど、精密な加工だ。",
        "vi": "Đó là công đoạn gia công chính xác đến mức chỉ người kỹ thuật viên lành nghề mới làm được."
      },
      {
        "jp": "入社五年目にして、ようやく一人で全工程を担当できるようになった。",
        "vi": "Đến năm thứ năm vào công ty, cuối cùng tôi mới có thể tự phụ trách toàn bộ công đoạn."
      }
    ]
  },
  {
    "id": "107c2642-609f-571a-9de1-df35fdac18d7",
    "number": 88,
    "pattern": "N ～をおいて他にはない",
    "meaning": "Ngoài N thì không có lựa chọn phù hợp hơn",
    "title": "Người dẫn đường cho khách tham quan",
    "titleJp": "案内役の選定",
    "vocab": [
      "案内役（あんないやく）: người hướng dẫn",
      "適任（てきにん）: phù hợp nhiệm vụ",
      "地形（ちけい）: địa hình"
    ],
    "pairs": [
      {
        "jp": "地域の歴史と地形の両方に詳しい山田さんをおいて、今回の案内役に適任の人はいない。",
        "vi": "Ngoài ông Yamada am hiểu cả lịch sử và địa hình địa phương, không ai phù hợp hơn để hướng dẫn lần này."
      },
      {
        "jp": "この古い写真の撮影場所を突き止められるのは、祖父をおいてほかにいないと思う。",
        "vi": "Tôi nghĩ ngoài ông tôi ra thì không ai có thể xác định nơi chụp bức ảnh cũ này."
      },
      {
        "jp": "機械の設計から保守まで経験した彼女をおいて、責任者にふさわしい人は見当たらない。",
        "vi": "Ngoài cô ấy đã trải qua từ thiết kế tới bảo trì máy móc, chưa thấy ai phù hợp làm người phụ trách."
      },
      {
        "jp": "徒歩で町の変遷をたどるなら、この道をおいてほかにない。",
        "vi": "Nếu muốn đi bộ tìm hiểu biến đổi của thị trấn thì không có tuyến đường nào phù hợp hơn đường này."
      }
    ]
  },
  {
    "id": "2091bd5e-cc2b-54e2-9424-d1702f4cf7e6",
    "number": 89,
    "pattern": "N1 ～めく",
    "meaning": "Mang vẻ, sắc thái N",
    "title": "Phố cổ vào đầu xuân",
    "titleJp": "春めく町並み",
    "vocab": [
      "日差し（ひざし）: ánh nắng",
      "冗談（じょうだん）: lời đùa",
      "謎（なぞ）: điều bí ẩn"
    ],
    "pairs": [
      {
        "jp": "まだ風は冷たいものの、日差しは少しずつ春めいてきた。",
        "vi": "Dù gió vẫn lạnh nhưng ánh nắng dần mang sắc xuân."
      },
      {
        "jp": "友人は冗談めいた口調で言ったが、その言葉には本音も混じっていた。",
        "vi": "Bạn tôi nói bằng giọng có vẻ đùa cợt, nhưng trong lời nói ấy cũng có suy nghĩ thật."
      },
      {
        "jp": "古い日記に残された謎めいた記述が、調査のきっかけとなった。",
        "vi": "Ghi chép đầy bí ẩn trong nhật ký cũ đã trở thành cơ duyên cho cuộc khảo sát."
      },
      {
        "jp": "説明に皮肉めいた表現があると、聞き手が内容より態度に反応してしまうことがある。",
        "vi": "Nếu giải thích có cách diễn đạt mang vẻ mỉa mai, người nghe đôi khi chú ý thái độ hơn nội dung."
      }
    ]
  },
  {
    "id": "4c9d9a15-40fa-5cd0-bd2b-6cc00bd4a76c",
    "number": 90,
    "pattern": "N ～でなくてなんだろう",
    "meaning": "Nếu không gọi là N thì còn gọi là gì; khẳng định mạnh",
    "title": "Giá trị của sự giúp đỡ thầm lặng",
    "titleJp": "支え合いの意味",
    "vocab": [
      "無償（むしょう）: không thù lao",
      "思いやり（おもいやり）: sự quan tâm",
      "信頼（しんらい）: tin cậy"
    ],
    "pairs": [
      {
        "jp": "見返りを求めず、困っている人のために時間を割く。これが思いやりでなくてなんだろう。",
        "vi": "Không đòi đáp lại mà dành thời gian giúp người gặp khó khăn. Nếu đó không phải sự quan tâm thì là gì?"
      },
      {
        "jp": "何十年も町の記憶を記録し続ける姿勢は、地域への愛情でなくてなんだろう。",
        "vi": "Việc kiên trì ghi lại ký ức thị trấn hàng chục năm, nếu không phải tình yêu quê hương thì là gì?"
      },
      {
        "jp": "失敗を隠さずに共有し、仲間の再発防止に役立てる。これが誠実さでなくてなんだろう。",
        "vi": "Không giấu thất bại, chia sẻ để đồng nghiệp ngăn tái diễn. Đó không phải sự chân thành thì là gì?"
      },
      {
        "jp": "互いの違いを認めながら共同作業を続けられることは、信頼の証でなくてなんだろう。",
        "vi": "Có thể tiếp tục hợp tác trong khi thừa nhận khác biệt của nhau, nếu không phải bằng chứng của niềm tin thì là gì?"
      }
    ]
  },
  {
    "id": "3ef7bb5a-a197-59d0-99ab-ee77cbe2b118",
    "number": 91,
    "pattern": "N ～のごとく／N ～ごとき（に）",
    "meaning": "Như N; ごとき có thể mang sắc thái tự hạ hoặc coi thường",
    "title": "Miêu tả cảnh quan và văn phong",
    "titleJp": "比喩と文体",
    "vocab": [
      "鏡（かがみ）: gương",
      "水面（みなも）: mặt nước",
      "比喩（ひゆ）: ẩn dụ, ví von"
    ],
    "pairs": [
      {
        "jp": "風がやみ、湖は鏡のごとく周囲の山々を映し出した。",
        "vi": "Gió ngừng, hồ phản chiếu núi non xung quanh như một tấm gương."
      },
      {
        "jp": "雪のごとき白さをたたえた花が、庭の隅に咲いていた。",
        "vi": "Những bông hoa trắng như tuyết nở ở góc vườn."
      },
      {
        "jp": "私ごときにこのような大役が務まるか、不安でなりません。",
        "vi": "Một người như tôi có đảm đương được trọng trách này không, tôi hết sức lo lắng."
      },
      {
        "jp": "彼は反対意見を取るに足らぬもののごとく扱い、議論を打ち切った。",
        "vi": "Anh ta coi ý kiến phản đối như thứ không đáng bận tâm rồi kết thúc cuộc thảo luận."
      }
    ]
  },
  {
    "id": "9df19c97-2b2f-5065-bcb9-6a0980483af9",
    "number": 92,
    "pattern": "N／Vる ～にはあたらない",
    "meaning": "Không đáng hoặc không cần đến mức V",
    "title": "Đánh giá bản thảo",
    "titleJp": "原稿の評価",
    "vocab": [
      "誤植（ごしょく）: lỗi in",
      "修正（しゅうせい）: chỉnh sửa",
      "妥当（だとう）: hợp lý"
    ],
    "pairs": [
      {
        "jp": "初稿に誤植が残っていたからといって、驚くにはあたらない。",
        "vi": "Không có gì đáng ngạc nhiên chỉ vì bản thảo đầu còn lỗi in."
      },
      {
        "jp": "この変更は意味を損なっていないので、訂正を求めるにはあたらない。",
        "vi": "Thay đổi này không làm sai nghĩa, nên không đến mức phải yêu cầu đính chính."
      },
      {
        "jp": "わざとではないと分かった以上、非難するにはあたらないと思う。",
        "vi": "Khi đã biết đó không phải cố ý, tôi nghĩ không đáng bị chỉ trích."
      },
      {
        "jp": "測定値のわずかな差は許容範囲内であり、特に問題視するにはあたらない。",
        "vi": "Chênh lệch nhỏ của số đo nằm trong phạm vi cho phép, không đáng coi là vấn đề đặc biệt."
      }
    ]
  },
  {
    "id": "4d460149-5cfe-5f5a-90df-d8b6cda69bf3",
    "number": 93,
    "pattern": "V1てはV2（VてはV）",
    "meaning": "Cứ V1 rồi lại V2, lặp đi lặp lại",
    "title": "Quá trình phục chế",
    "titleJp": "修復の繰り返し",
    "vocab": [
      "修復（しゅうふく）: phục chế",
      "下書き（したがき）: bản nháp",
      "試作（しさく）: chế thử"
    ],
    "pairs": [
      {
        "jp": "修復担当者は色を塗っては乾かし、元の色に近づけていった。",
        "vi": "Người phục chế cứ tô màu rồi để khô, dần đưa về gần màu gốc."
      },
      {
        "jp": "子どもは絵を描いては消し、ようやく納得のいく一枚を仕上げた。",
        "vi": "Đứa trẻ cứ vẽ rồi xóa, cuối cùng hoàn thành một bức vừa ý."
      },
      {
        "jp": "担当者は試作品を組み立てては測定し、設計の問題点を絞り込んだ。",
        "vi": "Người phụ trách cứ lắp sản phẩm thử rồi đo, thu hẹp những điểm có vấn đề trong thiết kế."
      },
      {
        "jp": "文章を書いては読み返す作業を通じて、筆者の意図を明確にできた。",
        "vi": "Thông qua việc cứ viết rồi đọc lại, ý đồ của người viết được làm rõ."
      }
    ]
  },
  {
    "id": "cf9f833c-87e1-5ce8-be06-66450ac5dda6",
    "number": 94,
    "pattern": "Vない形語幹 ～んがため（に）（する→せん）",
    "meaning": "Nhằm đạt mục tiêu mạnh mẽ; văn viết",
    "title": "Cuộc thi nghiên cứu",
    "titleJp": "研究発表への挑戦",
    "vocab": [
      "成果（せいか）: thành quả",
      "実証（じっしょう）: kiểm chứng thực tế",
      "受賞（じゅしょう）: đoạt giải"
    ],
    "pairs": [
      {
        "jp": "研究者は仮説を実証せんがために、条件を変えながら実験を重ねた。",
        "vi": "Nhằm kiểm chứng giả thuyết, nhà nghiên cứu lặp lại thí nghiệm với các điều kiện thay đổi."
      },
      {
        "jp": "賞を得んがために都合の悪いデータを除くことは許されない。",
        "vi": "Không được loại dữ liệu bất lợi chỉ nhằm đoạt giải."
      },
      {
        "jp": "失われつつある技術を後世に残さんがため、職人たちは作業の記録を始めた。",
        "vi": "Nhằm lưu lại kỹ thuật đang dần thất truyền cho hậu thế, các thợ thủ công bắt đầu ghi chép công việc."
      },
      {
        "jp": "目的を達成せんがための努力であっても、手段の妥当性は問われる。",
        "vi": "Ngay cả nỗ lực nhằm đạt mục tiêu, tính hợp lý của phương thức vẫn phải được xem xét."
      }
    ]
  },
  {
    "id": "dea4de5f-90ff-5db7-99d7-0e9162d1fb84",
    "number": 95,
    "pattern": "Vない形語幹 ～んばかりに（する→せん）",
    "meaning": "Như sắp V; đến mức gần như V",
    "title": "Khoảnh khắc công bố kết quả",
    "titleJp": "結果発表の瞬間",
    "vocab": [
      "歓声（かんせい）: tiếng reo",
      "抱きつく（だきつく）: ôm chầm",
      "表情（ひょうじょう）: nét mặt"
    ],
    "pairs": [
      {
        "jp": "結果が発表されると、会場は割れんばかりの歓声に包まれた。",
        "vi": "Khi kết quả công bố, hội trường vang tiếng reo tưởng như muốn vỡ tung."
      },
      {
        "jp": "子どもは泣き出さんばかりの表情で、壊れた玩具を見つめていた。",
        "vi": "Đứa trẻ nhìn món đồ chơi hỏng với vẻ mặt như sắp òa khóc."
      },
      {
        "jp": "彼女は飛び上がらんばかりに喜んだが、挨拶ではすぐに共同研究者の名を挙げた。",
        "vi": "Cô ấy vui như muốn nhảy cẫng, nhưng trong lời phát biểu đã lập tức nhắc tên cộng sự."
      },
      {
        "jp": "彼は床に額をこすりつけんばかりに頭を下げて謝った。",
        "vi": "Anh ấy cúi đầu xin lỗi sâu đến mức tưởng như trán chạm sàn."
      }
    ]
  },
  {
    "id": "598ee152-3721-5848-8013-c02bd8a7b357",
    "number": 96,
    "pattern": "Vば／Vたら／Aければ／N・Aなであれば ～それまでだ",
    "meaning": "Nếu điều kiện quan trọng không đạt thì mọi công sức coi như hết",
    "title": "Giữ nguyên tắc nghiên cứu",
    "titleJp": "研究の前提を守る",
    "vocab": [
      "再現性（さいげんせい）: khả năng tái lập",
      "根拠（こんきょ）: căn cứ",
      "信憑性（しんぴょうせい）: độ đáng tin"
    ],
    "pairs": [
      {
        "jp": "いくら見栄えのよい結果でも、再現できなければそれまでだ。",
        "vi": "Kết quả dù đẹp đến đâu, nếu không tái lập được thì coi như không còn ý nghĩa."
      },
      {
        "jp": "何時間かけて書いた資料でも、保存し忘れたらそれまでだ。",
        "vi": "Tài liệu dù mất nhiều giờ viết, nếu quên lưu thì coi như hết."
      },
      {
        "jp": "新しい制度がどれほど便利でも、利用者の信頼を失えばそれまでだ。",
        "vi": "Chế độ mới dù tiện đến đâu, nếu mất niềm tin người dùng thì coi như hết."
      },
      {
        "jp": "判断の根拠が不明確であればそれまでだ。結論だけを立派に見せても意味がない。",
        "vi": "Nếu căn cứ phán đoán không rõ thì coi như hết. Chỉ làm cho kết luận trông thuyết phục cũng vô nghĩa."
      }
    ]
  },
  {
    "id": "b64f8b34-51ae-5272-ae28-7b15773bbfc2",
    "number": 97,
    "pattern": "Vます ～つ Vます ～つ",
    "meaning": "Hai hành động hoặc trạng thái luân phiên",
    "title": "Đường đua và sự hợp tác",
    "titleJp": "競争と協力",
    "vocab": [
      "接戦（せっせん）: cuộc đua sít sao",
      "互角（ごかく）: ngang sức",
      "行き来（いきき）: đi đi lại lại"
    ],
    "pairs": [
      {
        "jp": "二人の選手は抜きつ抜かれつ、最後まで互角の勝負を繰り広げた。",
        "vi": "Hai vận động viên vượt qua vượt lại, tranh tài ngang sức đến cuối."
      },
      {
        "jp": "彼は部屋の中を行きつ戻りつしながら、返事を待っていた。",
        "vi": "Anh ấy đi qua đi lại trong phòng trong lúc chờ hồi âm."
      },
      {
        "jp": "二つの部署は持ちつ持たれつの関係にあり、一方だけでは仕事が成り立たない。",
        "vi": "Hai bộ phận nương tựa nhau, chỉ một bên thì công việc không vận hành được."
      },
      {
        "jp": "波に揺られる小舟は、浮きつ沈みつしながら岸に近づいた。",
        "vi": "Con thuyền nhỏ bị sóng đưa đẩy, lúc nổi lúc chìm, tiến gần bờ."
      }
    ]
  },
  {
    "id": "c070c296-de34-5182-a963-323d1960dbb4",
    "number": 98,
    "pattern": "Vます bỏ ます ＋ ようによって（は）",
    "meaning": "Tùy cách thực hiện mà kết quả khác nhau",
    "title": "Khai thác số liệu",
    "titleJp": "数字の生かし方",
    "vocab": [
      "指標（しひょう）: chỉ số",
      "集計（しゅうけい）: tổng hợp số liệu",
      "比較（ひかく）: so sánh"
    ],
    "pairs": [
      {
        "jp": "同じ統計でも、見ようによっては従来とは異なる課題が浮かび上がる。",
        "vi": "Ngay cả cùng số liệu thống kê, tùy cách nhìn có thể nổi lên vấn đề khác trước."
      },
      {
        "jp": "この端材も、使いようによっては便利な道具になるよ。",
        "vi": "Miếng vật liệu thừa này tùy cách dùng cũng có thể thành dụng cụ tiện lợi."
      },
      {
        "jp": "言いようによっては、相手に責任を押し付けているように聞こえる。",
        "vi": "Tùy cách nói, người nghe có thể cảm thấy đang bị đổ trách nhiệm."
      },
      {
        "jp": "集計の仕方を統一しなければ、まとめようによっては実態と異なる印象を与えかねない。",
        "vi": "Nếu không thống nhất phương pháp thống kê, tùy cách tổng hợp có nguy cơ tạo ấn tượng khác thực tế."
      }
    ]
  },
  {
    "id": "41404f10-953c-53dc-8287-03af3af8e633",
    "number": 99,
    "pattern": "V意向形 ～が／～と",
    "meaning": "Dù có V đi nữa thì kết quả hay quyết tâm không đổi",
    "title": "Quyết định trong điều kiện khó khăn",
    "titleJp": "困難の中での決断",
    "vocab": [
      "反対（はんたい）: phản đối",
      "方針（ほうしん）: phương hướng",
      "貫く（つらぬく）: kiên định"
    ],
    "pairs": [
      {
        "jp": "どれほど反対されようが、根拠のある提案は取り下げないつもりだ。",
        "vi": "Dù bị phản đối tới đâu, tôi vẫn định không rút đề xuất có căn cứ."
      },
      {
        "jp": "何度失敗しようと、原因が分かるまでは検証を続けたい。",
        "vi": "Dù thất bại bao lần, tôi vẫn muốn kiểm chứng đến khi hiểu nguyên nhân."
      },
      {
        "jp": "予定がどんなに変わろうが、利用者への説明は省略しない。",
        "vi": "Dù lịch thay đổi thế nào, chúng tôi không lược bỏ việc giải thích cho người dùng."
      },
      {
        "jp": "周囲が何と言おうと、自分で確認した事実を伝えるべきだ。",
        "vi": "Dù người xung quanh nói gì, nên truyền đạt sự thật mình đã xác nhận."
      }
    ]
  },
  {
    "id": "d46be024-a58d-5515-85d2-252f4ff1f169",
    "number": 100,
    "pattern": "Vる ～べからず",
    "meaning": "Tuyệt đối không được V; quy định văn viết",
    "title": "Quy tắc tại xưởng",
    "titleJp": "工房の規則",
    "vocab": [
      "掲示（けいじ）: thông báo treo",
      "心得（こころえ）: điều cần ghi nhớ",
      "油断（ゆだん）: chủ quan"
    ],
    "pairs": [
      {
        "jp": "古い工房の壁には「火気を持ち込むべからず」と書かれた札が掛かっている。",
        "vi": "Trên tường xưởng cũ treo biển ghi tuyệt đối không được mang nguồn lửa vào."
      },
      {
        "jp": "試験会場の掲示に「許可なく入室すべからず」とある。",
        "vi": "Biển ở phòng thi ghi không được vào khi chưa có phép."
      },
      {
        "jp": "熟練者であっても基本をおろそかにすべからず、というのが師匠の教えだ。",
        "vi": "Lời dạy của thầy là dù thành thạo cũng không được coi nhẹ điều cơ bản."
      },
      {
        "jp": "「関係者以外立ち入るべからず」という古い看板を、分かりやすい現代語に改めた。",
        "vi": "Biển cũ ghi người không phận sự tuyệt đối không vào đã được đổi sang tiếng Nhật hiện đại dễ hiểu."
      }
    ]
  },
  {
    "id": "51aaf401-f869-5b99-8f53-dc1c421ab6f1",
    "number": 101,
    "pattern": "Vる ～べく",
    "meaning": "Nhằm V, với mục đích rõ ràng; văn trang trọng",
    "title": "Khôi phục kho tài liệu",
    "titleJp": "資料庫の再整備",
    "vocab": [
      "保管（ほかん）: bảo quản",
      "湿度（しつど）: độ ẩm",
      "改修（かいしゅう）: cải tạo"
    ],
    "pairs": [
      {
        "jp": "貴重な資料を長期にわたって保存すべく、施設は温湿度の管理方法を見直した。",
        "vi": "Nhằm bảo quản lâu dài tài liệu quý, cơ sở xem lại cách quản lý nhiệt độ và độ ẩm."
      },
      {
        "jp": "地域の声を直接聞くべく、担当者は住民説明会を開いた。",
        "vi": "Nhằm nghe trực tiếp tiếng nói địa phương, người phụ trách tổ chức buổi giải thích cho cư dân."
      },
      {
        "jp": "再発を防ぐべく、作業の記録を定期的に確認する仕組みを導入した。",
        "vi": "Nhằm ngăn tái diễn, đã áp dụng cơ chế kiểm tra định kỳ hồ sơ công việc."
      },
      {
        "jp": "新たな展示を実現すべく、学芸員と技術者が準備を進めている。",
        "vi": "Nhằm thực hiện triển lãm mới, giám tuyển và kỹ thuật viên đang chuẩn bị."
      }
    ]
  },
  {
    "id": "03f120e1-7b03-55b8-97e0-a6e1fe15555e",
    "number": 102,
    "pattern": "Vる ～べくして",
    "meaning": "Kết quả xảy ra là tất yếu xét từ điều kiện trước đó",
    "title": "Từ nguyên nhân đến kết quả",
    "titleJp": "必然と偶然",
    "vocab": [
      "兆候（ちょうこう）: dấu hiệu",
      "蓄積（ちくせき）: tích lũy",
      "必然（ひつぜん）: tất yếu"
    ],
    "pairs": [
      {
        "jp": "異常を示す記録を何度も見過ごしていたのだから、その故障は起こるべくして起こったと言える。",
        "vi": "Vì nhiều lần bỏ qua dữ liệu bất thường, có thể nói sự cố xảy ra là điều tất yếu."
      },
      {
        "jp": "毎日練習を重ねた彼は、勝つべくして勝ったのだ。",
        "vi": "Anh ấy đã luyện tập mỗi ngày, nên chiến thắng ấy là kết quả tất yếu."
      },
      {
        "jp": "十分な調査もないまま計画を進めたのだから、失敗するべくして失敗したのだろう。",
        "vi": "Vì tiến hành kế hoạch mà không khảo sát đầy đủ, có lẽ thất bại là điều khó tránh."
      },
      {
        "jp": "両社が何年も準備を重ねてきたのだから、今回の提携は実現すべくして実現したと言える。",
        "vi": "Vì hai công ty đã chuẩn bị nhiều năm, có thể nói việc hợp tác lần này là kết quả tất yếu."
      }
    ]
  },
  {
    "id": "93b74e4e-74e1-5126-8711-3c1009f4cf2c",
    "number": 103,
    "pattern": "V意向形 ～が／と Vまい ～が／と",
    "meaning": "Dù có V hay không thì kết quả không thay đổi",
    "title": "Quy tắc công bằng",
    "titleJp": "公平な手続き",
    "vocab": [
      "同意（どうい）: đồng ý",
      "扱い（あつかい）: cách xử lý",
      "例外（れいがい）: ngoại lệ"
    ],
    "pairs": [
      {
        "jp": "本人が同意しようがしまいが、法令で義務づけられた点検は行わなければならない。",
        "vi": "Dù đương sự đồng ý hay không, phải thực hiện kiểm tra bắt buộc theo quy định pháp luật."
      },
      {
        "jp": "雨が降ろうと降るまいと、受付は午前九時に始まる。",
        "vi": "Dù mưa hay không, tiếp nhận bắt đầu lúc 9 giờ sáng."
      },
      {
        "jp": "担当者が変わろうが変わるまいが、同じ基準で審査する必要がある。",
        "vi": "Dù người phụ trách thay đổi hay không, cần xét duyệt theo cùng tiêu chuẩn."
      },
      {
        "jp": "苦情が寄せられようが寄せられまいが、定期的な見直しは欠かせない。",
        "vi": "Dù có khiếu nại gửi đến hay không, việc xem xét định kỳ không thể thiếu."
      }
    ]
  },
  {
    "id": "f0326638-7bab-50ae-ab7a-23013b03191c",
    "number": 104,
    "pattern": "V意向形 ～にも V可能形否定",
    "meaning": "Muốn V cũng không thể V vì trở ngại",
    "title": "Khó khăn trong việc tham gia",
    "titleJp": "参加を阻む事情",
    "vocab": [
      "制約（せいやく）: hạn chế",
      "事情（じじょう）: hoàn cảnh",
      "代替（だいたい）: thay thế"
    ],
    "pairs": [
      {
        "jp": "説明会に参加しようにも、勤務時間と重なっていて参加できない人がいる。",
        "vi": "Có người muốn tham gia buổi giải thích cũng không thể vì trùng giờ làm."
      },
      {
        "jp": "帰ろうにも、終電が出た後で帰れなかった。",
        "vi": "Muốn về cũng không thể vì chuyến tàu cuối đã đi."
      },
      {
        "jp": "記録が残っていないため、当時の判断を検証しようにも検証できない。",
        "vi": "Vì không còn hồ sơ, muốn kiểm chứng quyết định khi đó cũng không thể."
      },
      {
        "jp": "連絡先が分からず、事情を説明しようにも説明できなかった。",
        "vi": "Không biết địa chỉ liên lạc nên muốn giải thích tình hình cũng không được."
      }
    ]
  },
  {
    "id": "9f4e746b-c4e0-5727-91c2-e5c4bc2e64e8",
    "number": 105,
    "pattern": "V意向形 ～ものなら",
    "meaning": "Nếu lỡ làm V thì hậu quả nghiêm trọng",
    "title": "Trách nhiệm giữ bí mật",
    "titleJp": "情報管理の責任",
    "vocab": [
      "機密（きみつ）: bí mật",
      "漏えい（ろうえい）: rò rỉ",
      "信用（しんよう）: tín nhiệm"
    ],
    "pairs": [
      {
        "jp": "未公開の資料を外部に漏らそうものなら、会社の信用は大きく損なわれる。",
        "vi": "Nếu lỡ làm lộ tài liệu chưa công bố ra ngoài, tín nhiệm công ty sẽ bị tổn hại lớn."
      },
      {
        "jp": "この壊れやすい模型を落とそうものなら、元に戻せないだろう。",
        "vi": "Nếu lỡ đánh rơi mô hình dễ vỡ này thì e rằng không thể phục hồi."
      },
      {
        "jp": "確認もせずに誤った数字を公表しようものなら、関係者に大きな混乱を招く。",
        "vi": "Nếu lỡ công bố số liệu sai mà chưa kiểm tra thì sẽ gây hỗn loạn lớn cho các bên liên quan."
      },
      {
        "jp": "この時期に予約の記録を消そうものなら、問い合わせへの対応が難しくなる。",
        "vi": "Nếu lỡ xóa hồ sơ đặt chỗ vào thời điểm này, xử lý yêu cầu sẽ khó khăn."
      }
    ]
  },
  {
    "id": "5a9c007e-f030-5b1a-b9db-4db61f800edd",
    "number": 106,
    "pattern": "普通形 ～ならまだしも",
    "meaning": "Nếu chỉ A thì còn chấp nhận được, nhưng B thì khó",
    "title": "Phân biệt lỗi nhỏ và lỗi nghiêm trọng",
    "titleJp": "誤りの重さを見極める",
    "vocab": [
      "軽微（けいび）: nhỏ, nhẹ",
      "重大（じゅうだい）: nghiêm trọng",
      "誤解（ごかい）: hiểu nhầm"
    ],
    "pairs": [
      {
        "jp": "表記の違いならまだしも、金額そのものが違うのは見過ごせない。",
        "vi": "Nếu chỉ khác cách viết thì còn được, nhưng sai chính số tiền thì không thể bỏ qua."
      },
      {
        "jp": "一度遅れるならまだしも、毎回連絡もなく遅れるのは困る。",
        "vi": "Nếu chỉ trễ một lần thì còn đỡ, nhưng lần nào cũng trễ không báo thì khó xử."
      },
      {
        "jp": "社内の下書きならまだしも、公表資料に根拠のない数字を載せるのは問題だ。",
        "vi": "Nếu là bản nháp nội bộ thì còn đỡ, nhưng đưa số liệu không căn cứ vào tài liệu công bố là vấn đề."
      },
      {
        "jp": "単なる聞き違いならまだしも、相手の説明を意図的に変えて伝えるのは許されない。",
        "vi": "Nếu chỉ nghe nhầm thì còn đỡ, nhưng cố ý thay đổi lời giải thích của người khác khi truyền đạt là không thể chấp nhận."
      }
    ]
  },
  {
    "id": "11ce874a-d942-52d3-a5c2-5ee3e83dac6c",
    "number": 107,
    "pattern": "普通形 ～のをいいことに",
    "meaning": "Lợi dụng tình trạng có lợi để hành động không đúng",
    "title": "Quy trình không được lợi dụng",
    "titleJp": "制度の抜け道",
    "vocab": [
      "抜け道（ぬけみち）: kẽ hở",
      "黙認（もくにん）: ngầm chấp nhận",
      "権限（けんげん）: quyền hạn"
    ],
    "pairs": [
      {
        "jp": "担当者が不在なのをいいことに、承認を得ずに手続きを進めた。",
        "vi": "Lợi dụng việc người phụ trách vắng mặt, họ tiến hành thủ tục không có phê duyệt."
      },
      {
        "jp": "親が留守なのをいいことに、弟は夜遅くまでゲームをしていた。",
        "vi": "Lợi dụng lúc bố mẹ vắng nhà, em trai chơi game đến khuya."
      },
      {
        "jp": "利用者が制度に詳しくないのをいいことに、不必要な手数料を請求してはならない。",
        "vi": "Không được lợi dụng việc người dùng không am hiểu chế độ để thu phí không cần thiết."
      },
      {
        "jp": "確認が簡略化されたのをいいことに、必要な記録まで省く人が出てきた。",
        "vi": "Lợi dụng việc kiểm tra được đơn giản hóa, có người bỏ cả hồ sơ cần thiết."
      }
    ]
  },
  {
    "id": "952bc7dc-b568-5825-b3f0-0cec5e0744f7",
    "number": 108,
    "pattern": "普通形 ～ものを",
    "meaning": "Giá mà…; tiếc hoặc trách vì sự việc đã khác mong muốn",
    "title": "Bài học sau sự cố",
    "titleJp": "失敗から学ぶ",
    "vocab": [
      "手遅れ（ておくれ）: quá muộn",
      "悔やむ（くやむ）: hối tiếc",
      "事前（じぜん）: trước khi xảy ra"
    ],
    "pairs": [
      {
        "jp": "早めに相談してくれれば、別の方法も考えられたものを。",
        "vi": "Giá mà anh hỏi ý kiến sớm thì đã có thể nghĩ cách khác."
      },
      {
        "jp": "もう少し待てば雨がやんだものを、慌てて出たためにびしょぬれになった。",
        "vi": "Giá mà chờ thêm chút thì mưa đã tạnh, thế mà vì vội đi ra nên ướt sũng."
      },
      {
        "jp": "変更点を事前に知らせていれば、混乱を防げたものを、と担当者は悔やんだ。",
        "vi": "Người phụ trách hối tiếc rằng giá như báo trước thay đổi thì đã ngăn được hỗn loạn."
      },
      {
        "jp": "記録を残しておけば原因を調べられたものを、削除してしまったため検証が難しくなった。",
        "vi": "Giá mà lưu hồ sơ thì đã điều tra được nguyên nhân, thế mà vì xóa đi nên khó kiểm chứng."
      }
    ]
  }
]);

n1Conversations.push(...[
  {
    "id": "6dce1e67-5f7f-55f2-a64e-4f2b407055dc",
    "number": 4,
    "turns": [
      {
        "jp": "仕入先から連絡がありました。来週分の部品は予定どおりには届かないそうです。",
        "vi": "Nhà cung cấp vừa liên hệ. Có vẻ linh kiện cho tuần sau sẽ không đến đúng kế hoạch."
      },
      {
        "jp": "それなら、すぐに別の会社へ発注したほうがいいでしょうか。",
        "vi": "Vậy có nên đặt ngay ở công ty khác không ạ?"
      },
      {
        "jp": "まずは在庫を確認しましょう。正確な数量の把握なくしては、必要な発注数も決められません。",
        "vi": "Trước hết hãy kiểm tra tồn kho. Không nắm chính xác số lượng thì cũng không thể quyết định cần đặt bao nhiêu."
      },
      {
        "jp": "分かりました。各ラインに今週と来週の使用予定を聞きます。",
        "vi": "Tôi hiểu rồi. Tôi sẽ hỏi từng dây chuyền về số lượng dự kiến dùng tuần này và tuần sau."
      },
      {
        "jp": "通常の生産分と緊急の注文分は分けて報告してください。",
        "vi": "Hãy báo cáo riêng phần sản xuất thường lệ và phần đơn khẩn cấp."
      },
      {
        "jp": "承知しました。今日中に集計して共有します。",
        "vi": "Tôi rõ rồi. Tôi sẽ tổng hợp và chia sẻ trong hôm nay."
      }
    ]
  },
  {
    "id": "930648ee-0e8b-5c39-87f8-f0c27c40934f",
    "number": 5,
    "turns": [
      {
        "jp": "同じ寸法の部品が見つかりました。すぐに使ってもよさそうです。",
        "vi": "Tôi đã tìm được linh kiện có cùng kích thước. Có vẻ dùng ngay được."
      },
      {
        "jp": "寸法だけでは判断できません。材質は確認しましたか。",
        "vi": "Không thể quyết định chỉ dựa vào kích thước. Anh đã kiểm tra vật liệu chưa?"
      },
      {
        "jp": "資料は届きましたが、実際の耐久試験はまだです。",
        "vi": "Tài liệu đã đến, nhưng chưa thử độ bền thực tế."
      },
      {
        "jp": "では、試験結果を踏まえて採用するかどうか決めましょう。",
        "vi": "Vậy hãy dựa vào kết quả thử nghiệm để quyết định có sử dụng hay không."
      },
      {
        "jp": "試験に時間がかかる場合は、納期の調整も必要ですね。",
        "vi": "Nếu thử nghiệm mất thời gian thì cũng cần điều chỉnh hạn giao nhỉ."
      },
      {
        "jp": "そうですね。取引先には、その可能性を早めに伝えておきます。",
        "vi": "Đúng vậy. Tôi sẽ báo sớm khả năng đó cho khách hàng."
      }
    ]
  },
  {
    "id": "947933e1-88f4-5a67-96a9-ec2ed6f58a28",
    "number": 6,
    "turns": [
      {
        "jp": "耐久試験の結果はいかがでしたか。",
        "vi": "Kết quả thử độ bền thế nào ạ?"
      },
      {
        "jp": "低負荷の製品には使えますが、高負荷の製品には適していません。",
        "vi": "Dùng được cho sản phẩm tải thấp, nhưng không phù hợp với sản phẩm tải cao."
      },
      {
        "jp": "ということは、一部の注文は間に合わないということですか。",
        "vi": "Vậy nghĩa là một số đơn không kịp đúng hạn ạ?"
      },
      {
        "jp": "残念ながら、該当する製品は出荷の延期を余儀なくされます。",
        "vi": "Đáng tiếc, với các sản phẩm liên quan, chúng tôi buộc phải hoãn xuất hàng."
      },
      {
        "jp": "では、お客様には理由と次の納入予定をお伝えします。",
        "vi": "Vậy tôi sẽ báo lý do và lịch giao dự kiến mới cho khách."
      },
      {
        "jp": "お願いします。品質基準は緩めない方針だという点も説明してください。",
        "vi": "Nhờ anh. Hãy giải thích cả việc chúng tôi không nới lỏng tiêu chuẩn chất lượng."
      }
    ]
  },
  {
    "id": "c92dc12f-e096-50fd-9c49-9e4fb72d4075",
    "number": 7,
    "turns": [
      {
        "jp": "案内サイトの利用者は観光客が中心だと思っていました。",
        "vi": "Tôi tưởng người dùng trang hướng dẫn chủ yếu là khách du lịch."
      },
      {
        "jp": "調査したところ、住民からの閲覧もかなり多かったんです。",
        "vi": "Sau khi khảo sát, chúng tôi thấy lượt xem từ cư dân cũng khá nhiều."
      },
      {
        "jp": "具体的には、どんな情報を探しているのでしょうか。",
        "vi": "Cụ thể họ tìm những thông tin nào ạ?"
      },
      {
        "jp": "需要は観光情報にとどまらず、医療や行政手続きにも及んでいます。",
        "vi": "Nhu cầu không chỉ ở thông tin du lịch mà còn đến cả y tế và thủ tục hành chính."
      },
      {
        "jp": "それなら、更新するページの優先順位も変える必要がありますね。",
        "vi": "Nếu vậy thì cũng cần thay đổi thứ tự ưu tiên cập nhật các trang."
      },
      {
        "jp": "はい。まずは生活への影響が大きい項目から見直します。",
        "vi": "Vâng. Trước tiên chúng tôi sẽ xem lại những mục ảnh hưởng lớn đến đời sống."
      }
    ]
  },
  {
    "id": "15351c04-bba6-59a5-ae4d-8db17807a6d8",
    "number": 8,
    "turns": [
      {
        "jp": "この案内文、文法的には問題ありませんが、初めて申請する人には難しそうです。",
        "vi": "Bản hướng dẫn này không có vấn đề về ngữ pháp, nhưng có vẻ khó với người lần đầu nộp hồ sơ."
      },
      {
        "jp": "確かに、窓口でも同じ箇所についてよく質問されます。",
        "vi": "Đúng là ở quầy người ta cũng hay hỏi về chính chỗ đó."
      },
      {
        "jp": "では、利用者の実情に即して、手続きの流れに沿った説明に変えませんか。",
        "vi": "Vậy hãy đổi sang cách giải thích theo trình tự thủ tục, sát thực tế người dùng, được không?"
      },
      {
        "jp": "賛成です。ただし、提出期限の部分は勝手に簡略化できませんね。",
        "vi": "Tôi đồng ý. Tuy nhiên phần thời hạn nộp không thể tùy tiện giản lược."
      },
      {
        "jp": "そこは規則に則して正確に書き、具体例を別に添えましょう。",
        "vi": "Phần đó hãy viết chính xác theo quy định rồi thêm ví dụ cụ thể ở bên cạnh."
      },
      {
        "jp": "分かりました。改訂案を作って、窓口の担当者にも確認してもらいます。",
        "vi": "Tôi hiểu rồi. Tôi sẽ soạn bản sửa đổi và nhờ người phụ trách quầy kiểm tra."
      }
    ]
  },
  {
    "id": "362d1381-afcc-508a-a2a8-73f77a069a62",
    "number": 9,
    "turns": [
      {
        "jp": "来月から紙の案内がなくなると聞いたのですが、本当ですか。",
        "vi": "Tôi nghe nói từ tháng sau sẽ không còn hướng dẫn giấy, có thật không ạ?"
      },
      {
        "jp": "いいえ、今月を限りに配布をやめるのは旧版の冊子だけです。",
        "vi": "Không ạ, chỉ bản hướng dẫn cũ sẽ ngừng phát sau tháng này."
      },
      {
        "jp": "スマートフォンを使えない人でも、新しい冊子をもらえますか。",
        "vi": "Người không dùng được điện thoại thông minh vẫn nhận bản mới chứ ạ?"
      },
      {
        "jp": "もちろんです。来月から窓口で新しい版をお渡しします。",
        "vi": "Tất nhiên. Từ tháng sau quầy sẽ phát bản mới."
      },
      {
        "jp": "制度が途中で変わった場合は、どうすればいいですか。",
        "vi": "Nếu quy định thay đổi giữa chừng thì phải làm sao ạ?"
      },
      {
        "jp": "変更点はウェブだけでなく、窓口でもお知らせします。",
        "vi": "Điểm thay đổi sẽ được thông báo không chỉ trên web mà cả tại quầy."
      }
    ]
  },
  {
    "id": "33c53613-362b-5830-bb1d-72b47827095b",
    "number": 10,
    "turns": [
      {
        "jp": "来月の展覧会は駅前だけで開くんですか。",
        "vi": "Triển lãm tháng tới chỉ tổ chức trước ga thôi ạ?"
      },
      {
        "jp": "いいえ、駅前での展示を皮切りに、各地区を回ります。",
        "vi": "Không, bắt đầu từ triển lãm trước ga, chúng tôi sẽ lần lượt đến các khu vực."
      },
      {
        "jp": "うちにも昔の写真があるんですが、持っていってもいいですか。",
        "vi": "Nhà tôi cũng có ảnh cũ, tôi mang đến được không?"
      },
      {
        "jp": "もちろんです。いつ、どこで撮ったものか分かれば教えてください。",
        "vi": "Tất nhiên. Nếu biết chụp khi nào, ở đâu thì xin cho chúng tôi biết."
      },
      {
        "jp": "祖父から聞いた話も覚えているので、一緒に伝えますね。",
        "vi": "Tôi còn nhớ chuyện ông tôi kể, tôi sẽ kể cùng nhé."
      },
      {
        "jp": "ありがとうございます。写真だけでは分からないことも記録できます。",
        "vi": "Cảm ơn anh. Nhờ vậy chúng tôi có thể ghi lại cả những điều không thể biết chỉ qua ảnh."
      }
    ]
  },
  {
    "id": "09b79eca-61ab-57cb-8157-bdb40012e63f",
    "number": 11,
    "turns": [
      {
        "jp": "この案内板、少し低くしたほうが見やすそうですね。",
        "vi": "Bảng hướng dẫn này có vẻ dễ nhìn hơn nếu đặt thấp xuống một chút nhỉ."
      },
      {
        "jp": "そうですね。今回は展示台の高さから文字の大きさに至るまで見直すことにしました。",
        "vi": "Đúng vậy. Lần này chúng tôi quyết định xem xét lại từ độ cao bục trưng bày đến cả cỡ chữ."
      },
      {
        "jp": "入口の通路も、もう少し広いと助かります。",
        "vi": "Nếu lối đi ở cửa vào rộng thêm một chút thì tốt quá."
      },
      {
        "jp": "では、こちらの台を壁側に移してみます。",
        "vi": "Vậy chúng tôi thử chuyển bục này về phía tường."
      },
      {
        "jp": "これなら車椅子でも曲がりやすいです。",
        "vi": "Thế này thì xe lăn cũng dễ rẽ hơn."
      },
      {
        "jp": "本番前に気づけてよかったです。",
        "vi": "May mà chúng tôi nhận ra trước khi triển lãm chính thức."
      }
    ]
  },
  {
    "id": "5116520e-db39-562b-922c-507c05982ee4",
    "number": 12,
    "turns": [
      {
        "jp": "この建物、昔は何のお店だったんですか。",
        "vi": "Tòa nhà này ngày xưa là cửa hàng gì ạ?"
      },
      {
        "jp": "私が子どもの頃は本屋でしたよ。放課後によく寄ったものです。",
        "vi": "Hồi tôi còn nhỏ đó là hiệu sách. Tôi thường ghé sau giờ học."
      },
      {
        "jp": "写真を見ただけでは、そんなことは分かりませんね。",
        "vi": "Chỉ nhìn ảnh thì không biết được những chuyện như vậy nhỉ."
      },
      {
        "jp": "実際にここで暮らした人ならではの話ですね。",
        "vi": "Đó là câu chuyện chỉ người từng sống ở đây mới kể được nhỉ."
      },
      {
        "jp": "でも、店の名前はちょっと自信がないんです。",
        "vi": "Nhưng tôi không chắc lắm về tên cửa hàng."
      },
      {
        "jp": "では、当時の地図も一緒に調べてみましょう。",
        "vi": "Vậy chúng ta thử tra cả bản đồ thời đó nhé."
      }
    ]
  },
  {
    "id": "2eef5756-93e1-59f2-8006-879616b9577b",
    "number": 13,
    "turns": [
      {
        "jp": "スマートフォンの電池が切れたという人が増えています。",
        "vi": "Ngày càng có nhiều người báo điện thoại đã hết pin."
      },
      {
        "jp": "このような状況にあっては、掲示板も重要な情報源になりますね。",
        "vi": "Trong tình cảnh như thế này, bảng thông báo cũng trở thành nguồn tin quan trọng nhỉ."
      },
      {
        "jp": "給水場所はどこに掲示しましょうか。",
        "vi": "Chúng ta niêm yết địa điểm cấp nước ở đâu?"
      },
      {
        "jp": "集会所の入口なら、通りからでも見えます。",
        "vi": "Nếu đặt ở cửa nhà sinh hoạt thì có thể nhìn từ ngoài đường."
      },
      {
        "jp": "更新時刻も大きく書いておきます。",
        "vi": "Tôi sẽ ghi rõ thời điểm cập nhật bằng chữ lớn."
      },
      {
        "jp": "お願いします。情報が変わったら古い紙は外しましょう。",
        "vi": "Nhờ anh. Nếu thông tin thay đổi thì gỡ giấy cũ nhé."
      }
    ]
  },
  {
    "id": "7dddc497-ade8-5d4d-8127-6667ae15ede7",
    "number": 14,
    "turns": [
      {
        "jp": "道路の規制で、配送の予定がまた変わったそうです。",
        "vi": "Nghe nói lịch giao hàng lại thay đổi vì hạn chế giao thông."
      },
      {
        "jp": "ええ。でも担当の皆さんは相次ぐ変更をものともせず、調整を続けています。",
        "vi": "Vâng. Nhưng những người phụ trách vẫn tiếp tục điều phối, không nản trước những thay đổi liên tiếp."
      },
      {
        "jp": "こちらから取りに行ったほうが早いでしょうか。",
        "vi": "Hay chúng ta đi lấy thì nhanh hơn ạ?"
      },
      {
        "jp": "規制があるので、勝手に移動せず連絡を待ちましょう。",
        "vi": "Vì đang có hạn chế, đừng tự ý di chuyển mà hãy chờ liên lạc."
      },
      {
        "jp": "分かりました。配布場所の準備だけしておきます。",
        "vi": "Tôi hiểu rồi. Tôi sẽ chỉ chuẩn bị nơi phân phát trước."
      },
      {
        "jp": "助かります。到着時刻が分かり次第、お知らせします。",
        "vi": "Cảm ơn anh. Ngay khi biết giờ đến, tôi sẽ thông báo."
      }
    ]
  },
  {
    "id": "cfc9e878-e193-5636-a7c8-2569108abd91",
    "number": 15,
    "turns": [
      {
        "jp": "今回は近所の人との連絡が本当に助かりました。",
        "vi": "Lần này việc liên lạc với hàng xóm thực sự rất hữu ích."
      },
      {
        "jp": "そうですね。以前にもまして、普段から顔を合わせることの大切さを感じました。",
        "vi": "Đúng vậy. Tôi càng cảm nhận hơn trước tầm quan trọng của việc thường xuyên gặp mặt nhau."
      },
      {
        "jp": "次の訓練では、物資の配布も練習するんですか。",
        "vi": "Buổi diễn tập tới cũng thực hành phân phát vật tư à?"
      },
      {
        "jp": "はい。受け取りに来られない人への対応も確認します。",
        "vi": "Vâng. Chúng tôi cũng sẽ kiểm tra cách hỗ trợ người không thể đến nhận."
      },
      {
        "jp": "私もできることがあれば手伝います。",
        "vi": "Nếu có việc gì làm được, tôi cũng sẽ giúp."
      },
      {
        "jp": "ありがとうございます。準備の段階から意見を聞かせてください。",
        "vi": "Cảm ơn anh. Xin cho chúng tôi ý kiến ngay từ giai đoạn chuẩn bị."
      }
    ]
  },
  {
    "id": "83c50983-b261-517a-aa28-7f7f7809afc9",
    "number": 16,
    "turns": [
      {
        "jp": "こちらの教室は毎週開いているんですか。",
        "vi": "Lớp học ở đây mở hằng tuần ạ?"
      },
      {
        "jp": "ええ。普段の仕事のかたわら、土曜日に教えています。",
        "vi": "Vâng. Song song với công việc thường ngày, tôi dạy vào thứ Bảy."
      },
      {
        "jp": "初めてでも参加できますか。",
        "vi": "Người mới lần đầu cũng tham gia được chứ ạ?"
      },
      {
        "jp": "もちろんです。最初は小さな作品から作りましょう。",
        "vi": "Tất nhiên. Trước tiên hãy làm một sản phẩm nhỏ."
      },
      {
        "jp": "続けられそうなら、道具の使い方も覚えたいです。",
        "vi": "Nếu có thể theo học lâu dài, tôi cũng muốn học cách dùng dụng cụ."
      },
      {
        "jp": "焦らなくていいですよ。少しずつ慣れていきましょう。",
        "vi": "Không cần vội. Hãy làm quen dần nhé."
      }
    ]
  },
  {
    "id": "ec045d02-a871-56d8-830e-b4909976939e",
    "number": 17,
    "turns": [
      {
        "jp": "午後、買い物に行くんだけど、一緒に出かけない？",
        "vi": "Chiều tôi đi mua đồ, đi cùng không?"
      },
      {
        "jp": "いいね。買い物がてら、木工の展示にも寄ってみない？",
        "vi": "Hay đấy. Nhân tiện đi mua đồ, ghé xem triển lãm đồ gỗ nhé?"
      },
      {
        "jp": "あそこ、入場無料だったよね。",
        "vi": "Chỗ ấy miễn phí vào cửa nhỉ."
      },
      {
        "jp": "うん。今日は職人さんが作品の説明をしてくれるらしいよ。",
        "vi": "Ừ. Nghe nói hôm nay có người thợ giải thích về tác phẩm."
      },
      {
        "jp": "それなら、道具の手入れについても聞きたいな。",
        "vi": "Nếu vậy tôi muốn hỏi cả cách bảo dưỡng dụng cụ."
      },
      {
        "jp": "時間に余裕を持って出かけよう。",
        "vi": "Vậy đi sớm để có thời gian thong thả nhé."
      }
    ]
  },
  {
    "id": "42ea7ba7-bb4a-5c95-814b-6ea1ea2fadd3",
    "number": 18,
    "turns": [
      {
        "jp": "この形に削るだけでも、ずいぶん時間がかかりました。",
        "vi": "Chỉ gọt thành hình này thôi mà đã mất khá nhiều thời gian."
      },
      {
        "jp": "木目の向きによって削りやすさが違うんですね。",
        "vi": "Tùy hướng thớ gỗ mà mức độ dễ gọt khác nhau nhỉ."
      },
      {
        "jp": "ええ。今日の体験から、技術の習得に何年もかかることは想像にかたくありませんね。",
        "vi": "Vâng. Từ trải nghiệm hôm nay, không khó hình dung việc thành thạo kỹ thuật mất nhiều năm."
      },
      {
        "jp": "先生も最初は失敗ばかりだったんでしょうか。",
        "vi": "Có phải ban đầu thầy cũng toàn thất bại không ạ?"
      },
      {
        "jp": "もちろんです。そのたびに原因を考えて、少しずつ覚えました。",
        "vi": "Tất nhiên. Mỗi lần tôi đều nghĩ về nguyên nhân và học dần."
      },
      {
        "jp": "私も次は今日の失敗を生かしたいです。",
        "vi": "Lần tới tôi cũng muốn tận dụng những gì học được từ thất bại hôm nay."
      }
    ]
  },
  {
    "id": "d03bb5ee-5444-57c8-be6b-89f26449f765",
    "number": 19,
    "turns": [
      {
        "jp": "旧市街の資料はもう検索できるんですね。",
        "vi": "Tư liệu ở khu phố cũ đã tra cứu được rồi nhỉ."
      },
      {
        "jp": "はい。それにひきかえ、山間部の資料は箱のまま保管されているものが多いんです。",
        "vi": "Vâng. Trái lại, ở vùng núi nhiều tư liệu vẫn được giữ nguyên trong thùng."
      },
      {
        "jp": "古い写真もあると聞きましたが、閲覧できますか。",
        "vi": "Tôi nghe nói có cả ảnh cũ, có xem được không ạ?"
      },
      {
        "jp": "劣化が進んでいるものは、先に保存処置をする必要があります。",
        "vi": "Những tài liệu đã xuống cấp cần xử lý bảo quản trước."
      },
      {
        "jp": "利用希望が少なくても、優先してもらえるんですか。",
        "vi": "Dù ít người muốn sử dụng, vẫn được ưu tiên chứ ạ?"
      },
      {
        "jp": "はい。失われれば二度と手に入らない資料ですから。",
        "vi": "Vâng. Vì đó là tư liệu nếu mất sẽ không thể có lại."
      }
    ]
  },
  {
    "id": "c9a80da8-9dfe-50bc-81ce-543e037ecd49",
    "number": 20,
    "turns": [
      {
        "jp": "この写真、駅前に見えますが、いつのものですか。",
        "vi": "Bức ảnh này trông như khu trước ga, chụp khi nào vậy?"
      },
      {
        "jp": "年代はまだ確認できていません。",
        "vi": "Chúng tôi vẫn chưa xác minh được niên đại."
      },
      {
        "jp": "隣の箱も同じ時期のものでしょうか。",
        "vi": "Thùng bên cạnh cũng cùng thời kỳ chăng?"
      },
      {
        "jp": "そちらの資料に至っては、寄贈者すら分からないんです。",
        "vi": "Riêng tư liệu bên đó thì ngay cả người hiến tặng cũng không rõ."
      },
      {
        "jp": "町の古い地図と比べてみたらどうでしょう。",
        "vi": "Hay thử so sánh với bản đồ cũ của khu phố?"
      },
      {
        "jp": "そうですね。分かったことから順に記録していきましょう。",
        "vi": "Đúng vậy. Ta hãy ghi lần lượt những điều đã xác minh."
      }
    ]
  },
  {
    "id": "4a125ebe-1edb-5343-bab8-24a00c3eaa03",
    "number": 21,
    "turns": [
      {
        "jp": "家から資料を調べられるようになりましたか。",
        "vi": "Giờ có thể tra cứu tư liệu từ nhà chưa ạ?"
      },
      {
        "jp": "残念ながら、今は画像の閲覧はおろか、目録の検索もできません。",
        "vi": "Tiếc là hiện giờ đừng nói đến xem ảnh, ngay cả tìm danh mục cũng chưa được."
      },
      {
        "jp": "何があるかだけでも分かると助かるんですが。",
        "vi": "Chỉ cần biết có những gì thôi cũng giúp ích nhiều rồi."
      },
      {
        "jp": "そこで、目録の公開を先に進める予定です。",
        "vi": "Vì vậy chúng tôi dự kiến ưu tiên công khai danh mục."
      },
      {
        "jp": "原本を見るには予約が必要ですか。",
        "vi": "Muốn xem bản gốc có cần đặt trước không?"
      },
      {
        "jp": "資料によりますので、公開時に問い合わせ先も載せます。",
        "vi": "Tùy tư liệu, nên khi công khai chúng tôi cũng sẽ đăng địa chỉ liên hệ."
      }
    ]
  },
  {
    "id": "03690c75-19ad-5675-9740-0ba4f3a2703a",
    "number": 22,
    "turns": [
      {
        "jp": "工事の日程がもう発表されましたね。",
        "vi": "Lịch thi công đã được công bố rồi nhỉ."
      },
      {
        "jp": "ええ、店の人たちの不安をよそに、決まってしまったようです。",
        "vi": "Vâng, có vẻ đã được quyết định bất chấp nỗi lo của các chủ cửa hàng."
      },
      {
        "jp": "改修自体には反対していないんですけどね。",
        "vi": "Bản thân việc cải tạo thì chúng tôi không phản đối."
      },
      {
        "jp": "問題は工事中も店に入れるかどうかですよね。",
        "vi": "Vấn đề là trong lúc thi công có vào cửa hàng được không nhỉ."
      },
      {
        "jp": "着工前に通路の確保について話し合いたいです。",
        "vi": "Tôi muốn bàn về việc bảo đảm lối đi trước khi khởi công."
      },
      {
        "jp": "商店会を通じて要望を伝えましょう。",
        "vi": "Hãy gửi yêu cầu thông qua hiệp hội tiểu thương."
      }
    ]
  },
  {
    "id": "ada29293-5ed3-5029-9553-4ed0584c6ef2",
    "number": 23,
    "turns": [
      {
        "jp": "この設備は本当に安全対策に必要なんでしょうか。",
        "vi": "Thiết bị này thật sự cần cho biện pháp an toàn sao?"
      },
      {
        "jp": "安全対策にかこつけて別の工事を増やしているのでは、と心配する人もいます。",
        "vi": "Có người lo rằng họ lấy cớ an toàn để tăng thêm công việc khác."
      },
      {
        "jp": "でも、私たちだけでは必要性を判断できませんね。",
        "vi": "Nhưng chỉ chúng ta thì không đánh giá được tính cần thiết nhỉ."
      },
      {
        "jp": "そうです。まず専門家に確認してもらいましょう。",
        "vi": "Đúng vậy. Trước hết hãy nhờ chuyên gia kiểm tra."
      },
      {
        "jp": "費用の内訳も出してもらえますか。",
        "vi": "Có thể yêu cầu cung cấp cả chi tiết chi phí không?"
      },
      {
        "jp": "ええ、正式な文書で依頼します。",
        "vi": "Vâng, tôi sẽ yêu cầu bằng văn bản chính thức."
      }
    ]
  },
  {
    "id": "9e6732e9-21e5-58c4-83e6-f9815df0f1b7",
    "number": 24,
    "turns": [
      {
        "jp": "追加の設備について説明を聞かせてください。",
        "vi": "Xin hãy giải thích về thiết bị bổ sung."
      },
      {
        "jp": "当初の計画に含まれていなかったのは事実です。",
        "vi": "Đúng là chúng không nằm trong kế hoạch ban đầu."
      },
      {
        "jp": "説明がないまま進められたことには、不信感を禁じ得ません。",
        "vi": "Việc tiến hành mà không giải thích khiến chúng tôi không thể không cảm thấy thiếu tin tưởng."
      },
      {
        "jp": "申し訳ありません。追加分はいったん取り下げます。",
        "vi": "Xin lỗi. Chúng tôi sẽ tạm rút lại phần bổ sung."
      },
      {
        "jp": "必要性が確認できたら、改めて協議できますね。",
        "vi": "Nếu xác nhận được tính cần thiết, chúng ta có thể thảo luận lại nhỉ."
      },
      {
        "jp": "はい。評価の結果と費用を事前にお示しします。",
        "vi": "Vâng. Chúng tôi sẽ trình trước kết quả đánh giá và chi phí."
      }
    ]
  },
  {
    "id": "0d772888-1b1a-5c7b-a147-0ae7f22f6d5f",
    "number": 25,
    "turns": [
      {
        "jp": "この報告書、所長が書いたものなので、再確認は不要でしょうか。",
        "vi": "Báo cáo này do viện trưởng viết, vậy có cần kiểm tra lại không ạ?"
      },
      {
        "jp": "所長といえども例外ではありません。出典と計算は必ず確認してください。",
        "vi": "Ngay cả viện trưởng cũng không phải ngoại lệ. Hãy kiểm tra cả nguồn và phép tính."
      },
      {
        "jp": "原資料が見つからない箇所はどうしましょう。",
        "vi": "Những chỗ không tìm thấy tài liệu gốc thì xử lý thế nào ạ?"
      },
      {
        "jp": "その箇所に印を付けて、著者に根拠を尋ねましょう。",
        "vi": "Hãy đánh dấu chỗ đó và hỏi tác giả về căn cứ."
      },
      {
        "jp": "判断できないまま承認するのは避けたほうがいいですね。",
        "vi": "Nên tránh phê duyệt khi vẫn chưa thể đánh giá nhỉ."
      },
      {
        "jp": "ええ。根拠が確認できた段階で承認しましょう。",
        "vi": "Đúng vậy. Hãy phê duyệt khi đã xác minh được căn cứ."
      }
    ]
  },
  {
    "id": "11f122bb-2e95-5643-90f2-4e3b8f0f8693",
    "number": 26,
    "turns": [
      {
        "jp": "公開日を変更すると、関係機関にも連絡が必要になります。",
        "vi": "Nếu đổi ngày công bố, sẽ phải liên hệ cả các cơ quan liên quan."
      },
      {
        "jp": "それでも、責任者たるもの、確認を省いて公開するわけにはいきません。",
        "vi": "Dù vậy, với cương vị người phụ trách, tôi không thể bỏ kiểm tra để công bố."
      },
      {
        "jp": "集計表をもう一度照合します。",
        "vi": "Tôi sẽ đối chiếu lại bảng tổng hợp."
      },
      {
        "jp": "お願いします。疑問が解消したかどうかも記録してください。",
        "vi": "Nhờ anh. Hãy ghi lại cả việc nghi vấn đã được giải quyết hay chưa."
      },
      {
        "jp": "公開日については広報担当に相談します。",
        "vi": "Về ngày công bố, tôi sẽ trao đổi với bộ phận truyền thông."
      },
      {
        "jp": "私からも延期の理由を説明します。",
        "vi": "Tôi cũng sẽ giải thích lý do hoãn công bố."
      }
    ]
  },
  {
    "id": "eeff2677-cc3d-5074-859c-0034d3ae0cfe",
    "number": 27,
    "turns": [
      {
        "jp": "ウェブ上の報告書は差し替えました。これで対応は終わりですか。",
        "vi": "Tôi đã thay báo cáo trên web. Vậy xử lý xong chưa ạ?"
      },
      {
        "jp": "いいえ。旧版を配布した以上、配布先にも知らせないではすみません。",
        "vi": "Chưa. Vì đã phân phát bản cũ, chúng ta không thể không thông báo cho các nơi nhận."
      },
      {
        "jp": "訂正内容だけ送ればいいでしょうか。",
        "vi": "Chỉ gửi nội dung đính chính là đủ chứ ạ?"
      },
      {
        "jp": "どの版のどの箇所が変わったのか、分かるようにしてください。",
        "vi": "Hãy trình bày rõ chỗ nào của phiên bản nào đã thay đổi."
      },
      {
        "jp": "分かりました。受領の確認も取ります。",
        "vi": "Tôi hiểu rồi. Tôi cũng sẽ xác nhận họ đã nhận thông báo."
      },
      {
        "jp": "次回から配布履歴を残す手順にしましょう。",
        "vi": "Từ lần sau, hãy đặt quy trình lưu lịch sử phân phát."
      }
    ]
  },
  {
    "id": "78a54e9a-d377-5942-a427-b739a3f4d5f0",
    "number": 28,
    "turns": [
      {
        "jp": "朝の便が増えるそうですが、昼間の便は減るんでしょうか。",
        "vi": "Nghe nói sẽ tăng chuyến buổi sáng, vậy chuyến ban ngày có giảm không ạ?"
      },
      {
        "jp": "まだ決まっていません。通勤者であれ高齢者であれ、利用しやすい路線にしたいと思っています。",
        "vi": "Vẫn chưa quyết định. Chúng tôi muốn tuyến xe thuận tiện dù là người đi làm hay người cao tuổi."
      },
      {
        "jp": "昼間は病院へ行く人も多いんですよ。",
        "vi": "Ban ngày cũng có nhiều người đi bệnh viện đấy."
      },
      {
        "jp": "そうした移動も調査対象にしています。",
        "vi": "Chúng tôi cũng đưa những nhu cầu đó vào khảo sát."
      },
      {
        "jp": "乗り換えの時間も考えてもらえると助かります。",
        "vi": "Nếu xem xét cả thời gian chuyển tuyến thì tốt quá."
      },
      {
        "jp": "はい。便数だけで判断しないようにします。",
        "vi": "Vâng. Chúng tôi sẽ không đánh giá chỉ dựa vào số chuyến."
      }
    ]
  },
  {
    "id": "5a30d8b8-87be-5de7-9858-5d7391e1c2ca",
    "number": 29,
    "turns": [
      {
        "jp": "インターネットが使えないんですが、意見は出せますか。",
        "vi": "Tôi không dùng được internet, có thể góp ý không ạ?"
      },
      {
        "jp": "もちろんです。電話するなり窓口に来るなり、都合のよい方法をお選びください。",
        "vi": "Tất nhiên. Hãy chọn cách thuận tiện như gọi điện hoặc đến quầy."
      },
      {
        "jp": "書類を書くのも少し苦手でして。",
        "vi": "Tôi cũng hơi kém việc điền giấy tờ."
      },
      {
        "jp": "お話を伺って、職員が代筆することもできます。",
        "vi": "Nhân viên cũng có thể nghe anh trình bày rồi viết thay."
      },
      {
        "jp": "書いた内容は確認できますか。",
        "vi": "Tôi có thể kiểm tra nội dung đã viết không?"
      },
      {
        "jp": "はい。読み上げた内容を確認してから受け付けます。",
        "vi": "Vâng. Chúng tôi sẽ đọc lại để anh xác nhận rồi mới tiếp nhận."
      }
    ]
  },
  {
    "id": "16587132-2e7a-52e2-9b67-2c51c47ea4a6",
    "number": 30,
    "turns": [
      {
        "jp": "この便は赤字なので、廃止になるんでしょうか。",
        "vi": "Chuyến này thua lỗ, vậy sẽ bị bỏ sao ạ?"
      },
      {
        "jp": "利用者あっての路線ですから、いきなり廃止するつもりはありません。",
        "vi": "Tuyến xe tồn tại nhờ người dùng, nên chúng tôi không định bỏ ngay."
      },
      {
        "jp": "でも、今の大型バスを毎日走らせるのは大変ですよね。",
        "vi": "Nhưng chạy xe buýt lớn như hiện nay mỗi ngày cũng khó nhỉ."
      },
      {
        "jp": "ええ。小型車に変更する案も検討しています。",
        "vi": "Vâng. Chúng tôi đang xem xét cả phương án đổi sang xe nhỏ."
      },
      {
        "jp": "車椅子でも乗れる車両にしてほしいです。",
        "vi": "Tôi mong xe vẫn có thể cho người dùng xe lăn lên xuống."
      },
      {
        "jp": "その条件を含めて試験運行を評価します。",
        "vi": "Chúng tôi sẽ đánh giá việc chạy thử bao gồm cả điều kiện đó."
      }
    ]
  },
  {
    "id": "70ef3bdc-070d-5878-a2d6-34f35156c026",
    "number": 31,
    "turns": [
      {
        "jp": "休憩中、何か気になったことがあったんですか。",
        "vi": "Trong giờ nghỉ có chuyện gì khiến anh bận tâm à?"
      },
      {
        "jp": "隣の会話を聞くともなく聞いていたら、説明が難しいという声が聞こえたんです。",
        "vi": "Khi tình cờ nghe cuộc nói chuyện bên cạnh, tôi nghe thấy ý kiến rằng phần giải thích khó hiểu."
      },
      {
        "jp": "誰が言っていたか確認しますか。",
        "vi": "Có cần xác định ai nói không ạ?"
      },
      {
        "jp": "いいえ。名前ではなく、どこが分かりにくいかを知りたいんです。",
        "vi": "Không. Tôi muốn biết chỗ nào khó hiểu, chứ không phải tên người nói."
      },
      {
        "jp": "では、匿名の質問用紙を用意しましょう。",
        "vi": "Vậy hãy chuẩn bị phiếu câu hỏi ẩn danh."
      },
      {
        "jp": "お願いします。次の説明に生かしたいと思います。",
        "vi": "Nhờ anh. Tôi muốn tận dụng ý kiến đó cho phần giải thích tiếp theo."
      }
    ]
  },
  {
    "id": "f246b26c-7d30-5fa6-bfff-36f6ead57570",
    "number": 32,
    "turns": [
      {
        "jp": "質問は専門用語ばかりだと思っていました。",
        "vi": "Tôi cứ nghĩ câu hỏi toàn về thuật ngữ chuyên môn."
      },
      {
        "jp": "私もそう思いました。用語の質問が中心かと思いきや、手順の意味に関する質問が多かったですね。",
        "vi": "Tôi cũng nghĩ vậy. Cứ tưởng câu hỏi chủ yếu về thuật ngữ, ai ngờ lại có nhiều câu hỏi về ý nghĩa trình tự."
      },
      {
        "jp": "手順を覚えているだけでは、応用が難しいんですね。",
        "vi": "Chỉ thuộc trình tự thì khó ứng dụng nhỉ."
      },
      {
        "jp": "そうです。まず作業の目的を説明しましょう。",
        "vi": "Đúng vậy. Trước hết hãy giải thích mục đích công việc."
      },
      {
        "jp": "その後、理由を自分の言葉で話してもらうのはどうでしょう。",
        "vi": "Sau đó cho họ giải thích lý do bằng lời của mình thì sao?"
      },
      {
        "jp": "いいですね。理解度を把握しやすくなります。",
        "vi": "Được đấy. Như vậy sẽ dễ nắm mức độ hiểu hơn."
      }
    ]
  },
  {
    "id": "20753881-b779-56e8-ab75-156340a51a08",
    "number": 33,
    "turns": [
      {
        "jp": "私は文章を読むより、図にして覚えるほうが得意なんです。",
        "vi": "Tôi giỏi ghi nhớ bằng sơ đồ hơn đọc văn bản."
      },
      {
        "jp": "それなら、自分なりに手順を図にまとめてみてください。",
        "vi": "Vậy hãy thử tổng hợp trình tự thành sơ đồ theo cách của mình."
      },
      {
        "jp": "他の人とは違う方法でも大丈夫ですか。",
        "vi": "Cách khác với mọi người cũng được chứ ạ?"
      },
      {
        "jp": "はい。ただし、作業の目的を理解し、基準どおりにできることが必要です。",
        "vi": "Vâng. Tuy nhiên, cần hiểu mục đích công việc và làm đúng tiêu chuẩn."
      },
      {
        "jp": "では、練習の後に先輩に説明してみます。",
        "vi": "Vậy sau khi luyện tập tôi sẽ thử giải thích cho đàn anh."
      },
      {
        "jp": "分からないところがあれば一緒に確認しましょう。",
        "vi": "Nếu có chỗ chưa hiểu, chúng ta cùng kiểm tra nhé."
      }
    ]
  },
  {
    "id": "c32c4da6-eea7-5165-9b57-588340ca0d99",
    "number": 34,
    "turns": [
      {
        "jp": "この写真は昭和の初めごろのものですか。",
        "vi": "Ảnh này có từ khoảng đầu thời Shōwa phải không ạ?"
      },
      {
        "jp": "はい、古い地図や新聞との照合を経て、その時期のものと判断しました。",
        "vi": "Vâng, qua đối chiếu bản đồ và báo cũ, chúng tôi nhận định ảnh thuộc giai đoạn ấy."
      },
      {
        "jp": "でも、正確な年までは分からないんですね。",
        "vi": "Nhưng chưa biết được năm chính xác nhỉ."
      },
      {
        "jp": "そうなんです。ですから、目録には推定と記載しています。",
        "vi": "Đúng vậy. Vì thế chúng tôi ghi là ước đoán trong danh mục."
      },
      {
        "jp": "家に当時の日記があるので、確認してみます。",
        "vi": "Ở nhà tôi có nhật ký thời đó, tôi sẽ xem lại."
      },
      {
        "jp": "もし手掛かりがあれば、ぜひ教えてください。",
        "vi": "Nếu có manh mối, xin hãy cho chúng tôi biết."
      }
    ]
  },
  {
    "id": "32416740-e17e-5819-a57a-29177fd547b0",
    "number": 35,
    "turns": [
      {
        "jp": "聞き取りの内容をそのまま公開してもいいですか。",
        "vi": "Có thể công bố nguyên nội dung phỏng vấn không ạ?"
      },
      {
        "jp": "信頼に足る資料にするには、誰の証言なのかも確認する必要があります。",
        "vi": "Để thành tư liệu đáng tin, cần xác minh đó là lời chứng của ai."
      },
      {
        "jp": "本人が匿名を希望している場合はどうしますか。",
        "vi": "Nếu người đó muốn ẩn danh thì sao ạ?"
      },
      {
        "jp": "公開用には匿名とし、本人の同意を得た範囲で記録を管理します。",
        "vi": "Bản công khai sẽ ẩn danh; chúng tôi quản lý hồ sơ trong phạm vi người đó đồng ý."
      },
      {
        "jp": "証言がほかの資料と矛盾していたら、削除しますか。",
        "vi": "Nếu lời chứng mâu thuẫn với tư liệu khác thì xóa đi ạ?"
      },
      {
        "jp": "いいえ、違いを明記して、今後の調査に役立てましょう。",
        "vi": "Không, hãy ghi rõ sự khác biệt để phục vụ nghiên cứu sau này."
      }
    ]
  },
  {
    "id": "5d17c37e-2b66-5f85-bed5-484e2730094e",
    "number": 36,
    "turns": [
      {
        "jp": "紙の申請書は来月も使えますか。",
        "vi": "Tháng sau còn dùng được đơn giấy không ạ?"
      },
      {
        "jp": "今月末をもって旧方式の受付を終了する予定です。",
        "vi": "Dự kiến kết thúc tiếp nhận theo cách cũ vào cuối tháng này."
      },
      {
        "jp": "パソコンを持っていないのですが、どうすればいいでしょうか。",
        "vi": "Tôi không có máy tính, vậy phải làm sao ạ?"
      },
      {
        "jp": "窓口で職員がお手伝いしますので、ご安心ください。",
        "vi": "Nhân viên tại quầy sẽ hỗ trợ, xin bác cứ yên tâm."
      },
      {
        "jp": "今まで予約した資料はそのまま受け取れますか。",
        "vi": "Tư liệu đã đặt trước đây vẫn nhận được chứ ạ?"
      },
      {
        "jp": "はい、予約は引き継がれます。再申請は必要ありません。",
        "vi": "Vâng, các đặt chỗ sẽ được chuyển sang hệ thống mới. Không cần đăng ký lại."
      }
    ]
  },
  {
    "id": "8ecb706c-8bee-5984-a0d8-3ee3c0d41932",
    "number": 37,
    "turns": [
      {
        "jp": "当日はバスで行く予定ですが、ほかの経路も調べますか。",
        "vi": "Hôm đó dự định đi xe buýt, có cần tìm thêm đường khác không ạ?"
      },
      {
        "jp": "ええ、代替手段を確認しておくに越したことはありませんね。",
        "vi": "Vâng, tốt nhất nên kiểm tra trước phương án thay thế."
      },
      {
        "jp": "では、タクシー会社の連絡先も控えておきます。",
        "vi": "Vậy tôi sẽ ghi lại số liên lạc của hãng taxi."
      },
      {
        "jp": "運休の場合は無理に現地へ向かわず、先方に連絡してください。",
        "vi": "Nếu ngừng chạy, đừng cố đến nơi mà hãy liên lạc với bên kia."
      },
      {
        "jp": "調査の予定を変更する可能性も伝えておきます。",
        "vi": "Tôi cũng sẽ báo trước khả năng đổi lịch khảo sát."
      },
      {
        "jp": "それなら先方も対応しやすいと思います。",
        "vi": "Như vậy bên kia cũng dễ ứng phó hơn."
      }
    ]
  },
  {
    "id": "94bf7c05-e681-5efc-af1a-c8aacc6a54a4",
    "number": 38,
    "turns": [
      {
        "jp": "道路の状況を直接見に行ったほうがいいですか。",
        "vi": "Có nên đến xem trực tiếp tình trạng đường không ạ?"
      },
      {
        "jp": "通行止めの連絡が来ていますから、見に行くまでもありません。",
        "vi": "Đã có thông báo cấm đường nên không cần đi xem tận nơi."
      },
      {
        "jp": "では、今日の訪問は延期ですね。",
        "vi": "Vậy hoãn chuyến đi hôm nay nhỉ."
      },
      {
        "jp": "はい。先方にも事情を説明して、日程を相談しましょう。",
        "vi": "Vâng. Hãy giải thích tình hình với bên kia rồi bàn lại lịch."
      },
      {
        "jp": "資料の確認だけならオンラインでもできます。",
        "vi": "Nếu chỉ kiểm tra tài liệu thì có thể làm trực tuyến."
      },
      {
        "jp": "そうですね。できる作業から進めましょう。",
        "vi": "Đúng vậy. Hãy tiến hành những việc có thể làm trước."
      }
    ]
  },
  {
    "id": "3cc86d62-ad79-5860-a122-c0f01ee56526",
    "number": 39,
    "turns": [
      {
        "jp": "延期したら、報告書の締め切りに間に合わなくなりませんか。",
        "vi": "Nếu hoãn, liệu có kịp hạn báo cáo không ạ?"
      },
      {
        "jp": "聞き取りができなければ、先に資料を分析するまでのことです。",
        "vi": "Nếu chưa phỏng vấn được thì cùng lắm cứ phân tích tư liệu trước thôi."
      },
      {
        "jp": "そうすれば、訪問のときに聞く内容も整理できますね。",
        "vi": "Làm vậy cũng có thể sắp xếp nội dung cần hỏi khi đến thăm nhỉ."
      },
      {
        "jp": "ええ、むしろ調査の質が上がるかもしれません。",
        "vi": "Đúng vậy, thậm chí chất lượng khảo sát có thể tăng lên."
      },
      {
        "jp": "では、今日中に分析の進捗をまとめておきます。",
        "vi": "Vậy trong hôm nay tôi sẽ tổng hợp tiến độ phân tích."
      },
      {
        "jp": "お願いします。次の訪問日も一緒に調整しましょう。",
        "vi": "Nhờ anh nhé. Cùng thống nhất ngày đến tiếp theo."
      }
    ]
  },
  {
    "id": "8b0e42a1-921d-5c5b-8c0c-5a9d08763e2c",
    "number": 40,
    "turns": [
      {
        "jp": "先方には金曜日に納入すると伝えたんですか。",
        "vi": "Anh đã báo với bên khách là giao thứ Sáu à?"
      },
      {
        "jp": "はい。必ず間に合わせると言った手前、変更をお願いしづらくて。",
        "vi": "Vâng. Vì đã nói chắc chắn kịp nên giờ tôi khó xin thay đổi."
      },
      {
        "jp": "でも、検査はまだ終わっていませんよね。",
        "vi": "Nhưng kiểm tra vẫn chưa xong, đúng không?"
      },
      {
        "jp": "そうなんです。あと二日はかかる見込みです。",
        "vi": "Đúng vậy. Dự kiến còn mất hai ngày nữa."
      },
      {
        "jp": "それなら、まず事情を説明しましょう。",
        "vi": "Vậy thì trước tiên hãy giải thích tình hình."
      },
      {
        "jp": "分かりました。今日中に連絡します。",
        "vi": "Tôi hiểu rồi. Tôi sẽ liên hệ trong hôm nay."
      }
    ]
  },
  {
    "id": "6c1320fc-0ec4-5a6f-a02c-87f35c01ab4a",
    "number": 41,
    "turns": [
      {
        "jp": "今日の搬入、なくなったんですか。",
        "vi": "Việc chuyển hàng vào hôm nay bị hủy rồi à?"
      },
      {
        "jp": "はい。変更の連絡が一部にしか届いていなくて。",
        "vi": "Vâng. Thông báo thay đổi chỉ đến một số người."
      },
      {
        "jp": "受付の人も何も知らないと言っていましたよ。",
        "vi": "Người ở quầy tiếp nhận cũng nói không biết gì."
      },
      {
        "jp": "ええ、客先の質問にも答えられなくなる始末です。",
        "vi": "Vâng, đến mức không trả lời được câu hỏi của khách."
      },
      {
        "jp": "まず共通の予定表を直したほうがいいですね。",
        "vi": "Trước tiên nên sửa lịch chung nhỉ."
      },
      {
        "jp": "そうします。更新したら全員に知らせます。",
        "vi": "Tôi sẽ làm vậy. Cập nhật xong sẽ báo mọi người."
      }
    ]
  },
  {
    "id": "bd5b06bb-ad14-5ecc-b28f-efd6e2f467fb",
    "number": 42,
    "turns": [
      {
        "jp": "原因が分かってから報告しようと思っていました。",
        "vi": "Tôi định đợi rõ nguyên nhân mới báo cáo."
      },
      {
        "jp": "三日も待ったんですか。遅いにもほどがありますよ。",
        "vi": "Anh đợi tận ba ngày à? Chậm quá mức rồi đấy."
      },
      {
        "jp": "すみません。曖昧な情報を出すのが怖かったんです。",
        "vi": "Xin lỗi. Tôi sợ đưa thông tin chưa rõ ràng."
      },
      {
        "jp": "分からないことは未確認と書けばいいんです。",
        "vi": "Điều chưa rõ thì ghi là chưa xác minh là được."
      },
      {
        "jp": "次から速報を先に出します。",
        "vi": "Từ lần sau tôi sẽ gửi báo cáo sơ bộ trước."
      },
      {
        "jp": "お願いします。確定したら追記してください。",
        "vi": "Nhờ anh. Khi xác định xong hãy bổ sung."
      }
    ]
  },
  {
    "id": "3cefec2c-7500-513b-8633-ee568b079a64",
    "number": 43,
    "turns": [
      {
        "jp": "この箱、番号が付いていませんね。",
        "vi": "Thùng này chưa được đánh số nhỉ."
      },
      {
        "jp": "本当ですね。後で付けるつもりでした。",
        "vi": "Đúng thật. Tôi định lát nữa dán."
      },
      {
        "jp": "一箱たりとも行き先が分からなくなってはいけません。",
        "vi": "Không được để dù chỉ một kiện không rõ nơi đến."
      },
      {
        "jp": "今すぐ台帳と照合して番号を付けます。",
        "vi": "Tôi sẽ đối chiếu sổ và dán số ngay."
      },
      {
        "jp": "ありがとうございます。搬出はその後でお願いします。",
        "vi": "Cảm ơn. Nhờ anh chuyển hàng ra sau khi làm xong."
      },
      {
        "jp": "了解です。",
        "vi": "Tôi hiểu rồi."
      }
    ]
  },
  {
    "id": "037da7a5-2846-5cf7-86c0-ebc6af311d8a",
    "number": 44,
    "turns": [
      {
        "jp": "新しい管理表、かなり便利になりましたね。",
        "vi": "Bảng quản lý mới tiện hơn nhiều nhỉ."
      },
      {
        "jp": "そうですね。でも、いいことずくめとは言えません。",
        "vi": "Đúng vậy. Nhưng không thể nói toàn chuyện tốt."
      },
      {
        "jp": "何か困っていることがありますか。",
        "vi": "Có vấn đề gì không?"
      },
      {
        "jp": "記録係が休む時間を取れなくなったんです。",
        "vi": "Người ghi sổ không còn thời gian nghỉ."
      },
      {
        "jp": "では、交代で入力するようにしましょうか。",
        "vi": "Vậy ta thay phiên nhập liệu nhé?"
      },
      {
        "jp": "助かります。項目も少し減らせそうです。",
        "vi": "Tốt quá. Có lẽ cũng giảm được một ít mục nhập."
      }
    ]
  },
  {
    "id": "a0bda4ed-dfd3-544f-8634-5abc8f82f3b5",
    "number": 45,
    "turns": [
      {
        "jp": "奥の棚も使えば、もっと荷物が置けますね。",
        "vi": "Nếu dùng cả kệ phía trong thì đặt được nhiều hàng hơn nhỉ."
      },
      {
        "jp": "でも、ほこりまみれですよ。",
        "vi": "Nhưng kệ phủ đầy bụi đấy."
      },
      {
        "jp": "本当だ。このまま食品を置くのは無理ですね。",
        "vi": "Đúng thật. Không thể đặt thực phẩm như thế được."
      },
      {
        "jp": "清掃用具を持ってきましょうか。",
        "vi": "Tôi mang dụng cụ vệ sinh đến nhé?"
      },
      {
        "jp": "お願いします。私は棚の状態を確認します。",
        "vi": "Nhờ anh. Tôi sẽ kiểm tra tình trạng kệ."
      },
      {
        "jp": "終わったら、使える棚に印を付けましょう。",
        "vi": "Xong rồi ta đánh dấu kệ có thể dùng nhé."
      }
    ]
  },
  {
    "id": "3ce88923-de45-5bf5-99bf-7237aa21ff00",
    "number": 46,
    "turns": [
      {
        "jp": "今朝の予約開始、かなり混んだそうですね。",
        "vi": "Nghe nói lúc mở đặt vé sáng nay đông lắm nhỉ."
      },
      {
        "jp": "ええ。受付が始まるや否や、アクセスが集中しました。",
        "vi": "Vâng. Vừa mở tiếp nhận là truy cập dồn vào ngay."
      },
      {
        "jp": "途中で画面が止まったという問い合わせもありました。",
        "vi": "Cũng có người hỏi vì màn hình bị đứng giữa chừng."
      },
      {
        "jp": "待機画面に目安の時間を出しました。",
        "vi": "Chúng tôi đã hiển thị thời gian dự kiến trên màn hình chờ."
      },
      {
        "jp": "何度も申し込まないよう伝えましょう。",
        "vi": "Hãy nhắc người dùng đừng đăng ký nhiều lần."
      },
      {
        "jp": "はい。案内文を更新します。",
        "vi": "Vâng. Tôi sẽ cập nhật hướng dẫn."
      }
    ]
  },
  {
    "id": "64f8fa86-53be-5198-bfaa-e68cf6e2c7df",
    "number": 47,
    "turns": [
      {
        "jp": "朝、受付に応援が来たんですか。",
        "vi": "Sáng nay có người đến hỗ trợ quầy à?"
      },
      {
        "jp": "ええ。田中さんは来るなり列の整理を始めました。",
        "vi": "Vâng. Anh Tanaka vừa đến đã bắt đầu sắp xếp hàng."
      },
      {
        "jp": "相談だけの人も同じ列に並んでいたんですね。",
        "vi": "Cả người chỉ cần tư vấn cũng xếp cùng hàng nhỉ."
      },
      {
        "jp": "そうです。別の窓口に案内しました。",
        "vi": "Đúng vậy. Chúng tôi đã hướng họ đến quầy khác."
      },
      {
        "jp": "待ち時間は短くなりましたか。",
        "vi": "Thời gian chờ đã giảm chưa?"
      },
      {
        "jp": "はい。だいぶ流れがよくなりました。",
        "vi": "Vâng. Luồng tiếp nhận đã tốt hơn nhiều."
      }
    ]
  },
  {
    "id": "9614f88f-3c3a-5e9a-939d-f1e1d1728da3",
    "number": 48,
    "turns": [
      {
        "jp": "昨日、空席の通知が来たんですよ。",
        "vi": "Hôm qua tôi nhận được thông báo có ghế trống."
      },
      {
        "jp": "それで予約できたんですか。",
        "vi": "Thế anh đặt được không?"
      },
      {
        "jp": "通知を受け取るが早いか画面を開いたんですが、もう埋まっていました。",
        "vi": "Vừa nhận thông báo tôi đã mở màn hình ngay, nhưng đã kín chỗ rồi."
      },
      {
        "jp": "通知だけだと、どうしても競争になりますね。",
        "vi": "Nếu chỉ thông báo thì khó tránh cạnh tranh nhỉ."
      },
      {
        "jp": "順番に案内してくれるとありがたいです。",
        "vi": "Nếu họ hướng dẫn theo thứ tự thì tốt quá."
      },
      {
        "jp": "今後の改善案として伝えてみましょう。",
        "vi": "Ta thử góp ý làm phương án cải tiến sau này nhé."
      }
    ]
  },
  {
    "id": "0f930441-bb4a-5508-83f0-df0de1016a51",
    "number": 49,
    "turns": [
      {
        "jp": "会議での言い方がどうしても気になって。",
        "vi": "Tôi cứ băn khoăn về cách nói trong cuộc họp."
      },
      {
        "jp": "具体的にどの発言ですか。",
        "vi": "Cụ thể là phát ngôn nào ạ?"
      },
      {
        "jp": "人格まで否定するなんて、無礼極まりないと感じました。",
        "vi": "Phủ nhận cả nhân cách thì tôi thấy cực kỳ vô lễ."
      },
      {
        "jp": "分かりました。当時の状況も教えてください。",
        "vi": "Tôi hiểu rồi. Xin cho biết cả hoàn cảnh lúc ấy."
      },
      {
        "jp": "議事録に残っている部分があります。",
        "vi": "Có phần được ghi lại trong biên bản."
      },
      {
        "jp": "確認しながら整理しましょう。",
        "vi": "Chúng ta vừa kiểm tra vừa sắp xếp thông tin nhé."
      }
    ]
  },
  {
    "id": "7e25473a-26f1-54c2-a1fd-aa5318463226",
    "number": 50,
    "turns": [
      {
        "jp": "相談内容が別の部署にも伝わったようです。",
        "vi": "Có vẻ nội dung tư vấn đã đến cả bộ phận khác."
      },
      {
        "jp": "それが事実なら、管理職としてあるまじき行為です。",
        "vi": "Nếu đúng sự thật thì đó là hành vi không xứng với cương vị quản lý."
      },
      {
        "jp": "誰から伝わったかはまだ分かりません。",
        "vi": "Tôi vẫn chưa biết thông tin truyền từ ai."
      },
      {
        "jp": "では、推測で名前を挙げるのはやめましょう。",
        "vi": "Vậy đừng nêu tên dựa trên suy đoán."
      },
      {
        "jp": "記録を確認してから報告します。",
        "vi": "Tôi sẽ kiểm tra hồ sơ rồi báo cáo."
      },
      {
        "jp": "お願いします。必要な人だけに共有してください。",
        "vi": "Nhờ anh. Chỉ chia sẻ cho người cần biết thôi."
      }
    ]
  },
  {
    "id": "a49e86ed-e34d-5e82-9d1d-f632d28fbeed",
    "number": 51,
    "turns": [
      {
        "jp": "外部の点検には反対意見もあったそうですね。",
        "vi": "Nghe nói cũng có ý kiến phản đối việc kiểm tra bên ngoài nhỉ."
      },
      {
        "jp": "ええ。責任者は反対を押して実施しました。",
        "vi": "Vâng. Người phụ trách đã thực hiện bất chấp phản đối."
      },
      {
        "jp": "相談者の名前まで外に出したんですか。",
        "vi": "Có tiết lộ cả tên người gửi phản ánh ra bên ngoài không?"
      },
      {
        "jp": "いいえ。個人が特定されない形で手順を確認しました。",
        "vi": "Không. Họ kiểm tra quy trình dưới dạng không xác định cá nhân."
      },
      {
        "jp": "改善すべき点は見つかりましたか。",
        "vi": "Có phát hiện điểm cần cải thiện không?"
      },
      {
        "jp": "はい。情報共有の範囲を見直すことになりました。",
        "vi": "Vâng. Họ quyết định xem lại phạm vi chia sẻ thông tin."
      }
    ]
  },
  {
    "id": "2f941648-5596-5142-9290-cf50ed3c45b3",
    "number": 52,
    "turns": [
      {
        "jp": "入口で立ち止まる人が多いですね。",
        "vi": "Có nhiều người dừng ở lối vào nhỉ."
      },
      {
        "jp": "ええ、矢印が見えにくいようです。",
        "vi": "Vâng, có vẻ mũi tên khó nhìn."
      },
      {
        "jp": "さっきも職員が「奥へ進んでください」とばかりに手を振っていました。",
        "vi": "Vừa rồi nhân viên cũng vẫy tay như muốn nói xin hãy đi vào trong."
      },
      {
        "jp": "毎回、人が案内しなくても分かる表示にしたいですね。",
        "vi": "Tôi muốn có biển chỉ dẫn mà không phải lần nào cũng có người hướng dẫn."
      },
      {
        "jp": "床にも色の違う線を引いたらどうでしょう。",
        "vi": "Hay là kẻ thêm các đường màu khác nhau trên sàn?"
      },
      {
        "jp": "まず混雑する時間帯に試してみましょう。",
        "vi": "Trước tiên hãy thử vào giờ đông khách."
      }
    ]
  },
  {
    "id": "300de6b9-d8b3-5ac9-a579-a3383dd30c28",
    "number": 53,
    "turns": [
      {
        "jp": "説明の練習、どうでしたか。",
        "vi": "Buổi tập thuyết minh thế nào?"
      },
      {
        "jp": "内容は正確でしたが、少し難しかったです。",
        "vi": "Nội dung chính xác nhưng hơi khó."
      },
      {
        "jp": "私、詳しく話そうとして専門用語を使いすぎるきらいがあるんです。",
        "vi": "Tôi có xu hướng dùng quá nhiều thuật ngữ khi cố giải thích kỹ."
      },
      {
        "jp": "最初に一番伝えたいことを話してみてはどうですか。",
        "vi": "Bạn thử nói điều quan trọng nhất trước xem sao?"
      },
      {
        "jp": "それから質問があれば補足するわけですね。",
        "vi": "Sau đó nếu có câu hỏi thì bổ sung đúng không?"
      },
      {
        "jp": "はい、聞く人に合わせれば、同じ内容でも伝わり方が変わります。",
        "vi": "Vâng, nếu điều chỉnh theo người nghe thì cùng nội dung cũng sẽ được tiếp nhận khác."
      }
    ]
  },
  {
    "id": "49bb634e-eabf-5d37-95c2-2b1e2cd0ed00",
    "number": 54,
    "turns": [
      {
        "jp": "この模型、昔の写真そのままですね。",
        "vi": "Mô hình này giống hệt ảnh xưa nhỉ."
      },
      {
        "jp": "記録に残っていない部分もあるそうですよ。",
        "vi": "Nghe nói cũng có phần không còn lưu lại trong tư liệu."
      },
      {
        "jp": "説明文に「当時に戻ったかのごとく」とありますが、事実と推測を分けたほうがよくないですか。",
        "vi": "Lời giới thiệu ghi “như thể quay về thời ấy”, nhưng chẳng phải nên tách sự thật và suy đoán sao?"
      },
      {
        "jp": "確かに、見た目のリアルさだけで判断してしまいそうです。",
        "vi": "Đúng là dễ đánh giá chỉ dựa vào vẻ chân thực."
      },
      {
        "jp": "根拠のある部分には写真の番号も付けましょう。",
        "vi": "Hãy ghi cả số ảnh cho những phần có căn cứ."
      },
      {
        "jp": "そうすれば、来館者も自分で確かめられますね。",
        "vi": "Như vậy khách cũng có thể tự xác minh."
      }
    ]
  },
  {
    "id": "48eecddd-210e-5146-8832-5019c72450ab",
    "number": 55,
    "turns": [
      {
        "jp": "来週の訓練では、受付を二か所設ける予定です。",
        "vi": "Buổi diễn tập tuần sau dự kiến có hai quầy tiếp nhận."
      },
      {
        "jp": "初めて参加する人への案内はどうしますか。",
        "vi": "Hướng dẫn người tham gia lần đầu thế nào?"
      },
      {
        "jp": "担当者向けの説明文に「不慣れなこととて」と書きました。",
        "vi": "Tôi viết “vì chưa quen việc” trong phần hướng dẫn cho người phụ trách."
      },
      {
        "jp": "少し改まった表現ですね。住民向けには、もっと分かりやすい言葉にしましょう。",
        "vi": "Cách nói hơi trang trọng nhỉ. Với cư dân, hãy dùng lời dễ hiểu hơn."
      },
      {
        "jp": "では、「初めての訓練なので」に変えます。",
        "vi": "Vậy tôi đổi thành “vì đây là lần đầu diễn tập”."
      },
      {
        "jp": "はい。緊急時にも読み間違えない文にしましょう。",
        "vi": "Vâng, hãy viết sao cho lúc khẩn cấp cũng không đọc nhầm."
      }
    ]
  },
  {
    "id": "ca7359c4-d1c3-5354-a426-7aac04713e18",
    "number": 56,
    "turns": [
      {
        "jp": "紙の地図も配布する必要がありますか。",
        "vi": "Có cần phát cả bản đồ giấy không?"
      },
      {
        "jp": "停電時にはスマートフォンを充電することすらできなくなるかもしれません。",
        "vi": "Khi mất điện, có thể ngay cả sạc điện thoại cũng không được."
      },
      {
        "jp": "確かに、ネットだけに頼るのは危険ですね。",
        "vi": "Đúng là chỉ dựa vào mạng thì nguy hiểm."
      },
      {
        "jp": "避難所の住所と連絡先は、紙でも渡しましょう。",
        "vi": "Hãy phát cả địa chỉ và liên hệ nơi sơ tán bằng giấy."
      },
      {
        "jp": "字が小さすぎないか、高齢の方にも確認してもらいます。",
        "vi": "Tôi sẽ nhờ người cao tuổi kiểm tra xem chữ có quá nhỏ không."
      },
      {
        "jp": "その意見をもとに修正してから印刷します。",
        "vi": "Sau khi chỉnh theo ý kiến đó, chúng ta sẽ in."
      }
    ]
  },
  {
    "id": "32236fc2-746e-5b26-af34-a5f62eb30c7e",
    "number": 57,
    "turns": [
      {
        "jp": "地図を見ると、橋を渡らないと避難所へ行けない地区があります。",
        "vi": "Nhìn bản đồ thì có khu phải qua cầu mới đến nơi sơ tán."
      },
      {
        "jp": "橋が通れなくなった時のことは考えていますか。",
        "vi": "Đã tính đến trường hợp không qua cầu được chưa?"
      },
      {
        "jp": "以前は想像だにしませんでした。",
        "vi": "Trước đây tôi thậm chí chưa tưởng tượng đến."
      },
      {
        "jp": "不安をあおるためではなく、代わりの経路を探すために確認しましょう。",
        "vi": "Hãy kiểm tra để tìm lối thay thế, không phải để kích động nỗi lo."
      },
      {
        "jp": "自治体の担当者にも相談したいです。",
        "vi": "Tôi muốn trao đổi cả với người phụ trách của chính quyền."
      },
      {
        "jp": "はい。通行できる道を確認してから、地図に載せます。",
        "vi": "Vâng. Sau khi xác nhận đường có thể đi, chúng ta sẽ đưa lên bản đồ."
      }
    ]
  },
  {
    "id": "ec10d821-9b70-575f-be25-7cca85d1961a",
    "number": 58,
    "turns": [
      {
        "jp": "準備が終わらなくて、今日も遅くまで残るつもりです。",
        "vi": "Chuẩn bị chưa xong nên hôm nay tôi định ở lại muộn."
      },
      {
        "jp": "一人で責任を負うわけではあるまいし、仕事を分けましょう。",
        "vi": "Đâu phải một mình bạn chịu trách nhiệm, hãy chia việc đi."
      },
      {
        "jp": "でも、みんな忙しそうで頼みにくいんです。",
        "vi": "Nhưng mọi người có vẻ bận nên khó nhờ."
      },
      {
        "jp": "短時間でできることだけでも頼んでみては。",
        "vi": "Hay thử nhờ cả những việc làm được trong thời gian ngắn?"
      },
      {
        "jp": "では、ポスターの確認をお願いしてみます。",
        "vi": "Vậy tôi sẽ thử nhờ kiểm tra áp phích."
      },
      {
        "jp": "その分、あなたは当日の案内を仕上げてください。",
        "vi": "Nhờ vậy bạn hãy hoàn tất phần hướng dẫn ngày diễn ra."
      }
    ]
  },
  {
    "id": "7ab80967-f1c0-5b60-8610-b9f2d56db21d",
    "number": 59,
    "turns": [
      {
        "jp": "今年は午後の体験教室が満員ですね。",
        "vi": "Năm nay lớp trải nghiệm buổi chiều kín chỗ nhỉ."
      },
      {
        "jp": "卒業生も申し込めるとあって、予想より応募が多かったです。",
        "vi": "Vì cả cựu học sinh cũng đăng ký được nên số người đăng ký vượt dự kiến."
      },
      {
        "jp": "追加の回を設けられませんか。",
        "vi": "Có thể mở thêm một buổi không?"
      },
      {
        "jp": "材料はありますが、担当者が足りません。",
        "vi": "Có vật liệu nhưng thiếu người phụ trách."
      },
      {
        "jp": "では、次の開催日を早めに知らせましょう。",
        "vi": "Vậy hãy thông báo sớm ngày tổ chức lần tới."
      },
      {
        "jp": "今回入れなかった人にも、同じ機会を用意したいですね。",
        "vi": "Tôi muốn tạo cơ hội tương tự cho người không vào được lần này."
      }
    ]
  },
  {
    "id": "5f2ceda6-44cd-51b6-b845-5b51a8b999cb",
    "number": 60,
    "turns": [
      {
        "jp": "予定外の発表を急に入れたのは、どう評価しますか。",
        "vi": "Bạn đánh giá thế nào việc đột ngột thêm tiết mục ngoài kế hoạch?"
      },
      {
        "jp": "柔軟といおうか無計画といおうか、判断が難しいですね。",
        "vi": "Không biết gọi là linh hoạt hay thiếu kế hoạch; khó đánh giá nhỉ."
      },
      {
        "jp": "見ていた人には好評だったようです。",
        "vi": "Có vẻ người xem đánh giá cao."
      },
      {
        "jp": "一方で、音響担当は大変だったと言っていました。",
        "vi": "Mặt khác người phụ trách âm thanh nói rất vất vả."
      },
      {
        "jp": "結果がよかっただけで、次も同じ方法でいいとは限りませんね。",
        "vi": "Chỉ vì kết quả tốt chưa chắc lần sau cũng nên làm vậy."
      },
      {
        "jp": "次回は変更を受け付ける期限を決めましょう。",
        "vi": "Lần tới hãy quy định hạn cuối tiếp nhận thay đổi."
      }
    ]
  },
  {
    "id": "66aa2239-ac63-507b-a420-7414a3a08337",
    "number": 61,
    "turns": [
      {
        "jp": "申し込みは現時点で六十五人です。",
        "vi": "Hiện có sáu mươi lăm người đăng ký."
      },
      {
        "jp": "当日参加も含めると、多くても八十人といったところでしょうか。",
        "vi": "Tính cả người tham gia tại chỗ thì cùng lắm khoảng tám mươi nhỉ?"
      },
      {
        "jp": "そうですね。ただ、椅子は予備を用意しましょう。",
        "vi": "Đúng vậy. Tuy nhiên hãy chuẩn bị ghế dự phòng."
      },
      {
        "jp": "会場の収容人数は確認済みですか。",
        "vi": "Đã xác nhận sức chứa địa điểm chưa?"
      },
      {
        "jp": "百人まで入れますが、通路は確保しなければなりません。",
        "vi": "Có thể chứa đến một trăm người, nhưng phải bảo đảm lối đi."
      },
      {
        "jp": "人数だけで判断せず、配置も考えます。",
        "vi": "Tôi sẽ không chỉ dựa vào số người mà còn tính bố trí."
      }
    ]
  },
  {
    "id": "76f4a2af-a881-5f4a-a3eb-b554ccecd9fa",
    "number": 62,
    "turns": [
      {
        "jp": "お疲れさまでした。今日は大成功でしたね。",
        "vi": "Bạn vất vả rồi. Hôm nay thành công lớn nhỉ."
      },
      {
        "jp": "朝は準備が間に合わないかと思いました。",
        "vi": "Sáng nay tôi tưởng chuẩn bị không kịp."
      },
      {
        "jp": "開会できた時の安堵感といったらなかったですね。",
        "vi": "Lúc khai mạc được, cảm giác nhẹ nhõm không tả nổi nhỉ."
      },
      {
        "jp": "ええ。でも、受付では少しお待たせしてしまいました。",
        "vi": "Vâng. Nhưng ở quầy tiếp nhận đã để khách chờ một chút."
      },
      {
        "jp": "次は案内係を増やしたいです。",
        "vi": "Lần tới tôi muốn tăng người hướng dẫn."
      },
      {
        "jp": "成功した点と改善する点を両方記録しておきましょう。",
        "vi": "Hãy ghi lại cả điểm thành công và điểm cần cải thiện."
      }
    ]
  },
  {
    "id": "a49e7255-ac01-50e4-b1b6-2f939d69b0ef",
    "number": 63,
    "turns": [
      {
        "jp": "アンケートでは九割の人が満足したそうです。",
        "vi": "Nghe nói chín phần mười người khảo sát hài lòng."
      },
      {
        "jp": "いい結果ですね。",
        "vi": "Kết quả tốt nhỉ."
      },
      {
        "jp": "とはいえ、回答しなかった人も多いです。",
        "vi": "Tuy vậy, cũng nhiều người không trả lời."
      },
      {
        "jp": "来られなかった人の理由も知りたいですね。",
        "vi": "Tôi cũng muốn biết lý do của người không đến được."
      },
      {
        "jp": "時間帯や交通手段について、別の方法で意見を聞いてみましょう。",
        "vi": "Hãy thử hỏi ý kiến bằng cách khác về giờ tổ chức và phương tiện đi lại."
      },
      {
        "jp": "それをもとに、次の開催方法を考えます。",
        "vi": "Dựa vào đó chúng ta sẽ cân nhắc cách tổ chức lần tới."
      }
    ]
  },
  {
    "id": "62f0f593-a0ce-5215-b314-4cf2fa69f3ab",
    "number": 64,
    "turns": [
      {
        "jp": "予約画面が全然開かないんですが。",
        "vi": "Màn hình đặt chỗ hoàn toàn không mở được ạ."
      },
      {
        "jp": "申し訳ありません。現在、システムに障害が発生しています。",
        "vi": "Rất xin lỗi. Hệ thống hiện đang gặp sự cố."
      },
      {
        "jp": "アプリを入れ直せば使えますか。",
        "vi": "Cài lại ứng dụng thì dùng được không ạ?"
      },
      {
        "jp": "今は入れ直したところで復旧しないと思います。",
        "vi": "Hiện giờ dù cài lại thì có lẽ cũng chưa khôi phục được."
      },
      {
        "jp": "今日中に予約したいんです。",
        "vi": "Tôi muốn đặt chỗ trong hôm nay."
      },
      {
        "jp": "でしたら、お電話でお受けいたします。",
        "vi": "Vậy chúng tôi xin tiếp nhận qua điện thoại."
      }
    ]
  },
  {
    "id": "b8aa88e9-25fd-5ff5-81e0-c62ff0f649ce",
    "number": 65,
    "turns": [
      {
        "jp": "また同じ障害通知が来たよ。",
        "vi": "Lại có thông báo lỗi y hệt rồi."
      },
      {
        "jp": "私にも来た。これで今日五回目だね。",
        "vi": "Tôi cũng nhận được. Hôm nay lần thứ năm rồi nhỉ."
      },
      {
        "jp": "こんなに頻繁に鳴ってはかなわないな。",
        "vi": "Reo thường xuyên thế này thì chịu không nổi."
      },
      {
        "jp": "復旧するまで通知を止める設定はないのかな。",
        "vi": "Không biết có cài tắt thông báo đến lúc khôi phục được không."
      },
      {
        "jp": "設定画面を見ても見つからなかったよ。",
        "vi": "Tôi tìm trong màn hình cài đặt mà không thấy."
      },
      {
        "jp": "じゃあ、改善要望を送ってみよう。",
        "vi": "Vậy thử gửi yêu cầu cải thiện xem."
      }
    ]
  },
  {
    "id": "5de670bd-7b04-5577-9426-a65f0a33580f",
    "number": 66,
    "turns": [
      {
        "jp": "昨日は電話が集中して、受付が追いつきませんでした。",
        "vi": "Hôm qua cuộc gọi dồn dập nên không tiếp nhận kịp."
      },
      {
        "jp": "もう少し負担を分散できないものか。",
        "vi": "Liệu có cách nào phân tán gánh nặng thêm không?"
      },
      {
        "jp": "番号だけ先に発行して、折り返す方法はどうですか。",
        "vi": "Hay cấp số trước rồi gọi lại?"
      },
      {
        "jp": "予約の重複を防ぐ仕組みも必要ですね。",
        "vi": "Cũng cần cơ chế ngăn đặt trùng nhỉ."
      },
      {
        "jp": "では、仮受付の手順を作って試しましょう。",
        "vi": "Vậy lập và thử quy trình tiếp nhận tạm."
      },
      {
        "jp": "利用者にも待ち時間の目安を伝えましょう。",
        "vi": "Hãy báo cho người dùng cả thời gian chờ dự kiến."
      }
    ]
  },
  {
    "id": "88a0b606-1832-52a0-a031-772621cd4792",
    "number": 67,
    "turns": [
      {
        "jp": "また床に木くずが落ちてる。",
        "vi": "Lại có mùn gỗ rơi trên sàn."
      },
      {
        "jp": "弟さんが昨日使っていたね。",
        "vi": "Hôm qua em cậu dùng nhỉ."
      },
      {
        "jp": "あいつときたら、後片付けだけ忘れるんだ。",
        "vi": "Cậu ấy thật là, cứ quên mỗi việc dọn dẹp."
      },
      {
        "jp": "片付ける場所を決めておけばいいんじゃない？",
        "vi": "Quy định chỗ cất đồ thì sao?"
      },
      {
        "jp": "そうだね。写真付きの表を貼ってみるよ。",
        "vi": "Ừ nhỉ. Tôi sẽ dán bảng có ảnh thử xem."
      },
      {
        "jp": "責めるより、その方が続けやすいかもね。",
        "vi": "Có lẽ như thế dễ duy trì hơn trách móc."
      }
    ]
  },
  {
    "id": "1875362c-6458-56b8-bd2f-1072e51ba685",
    "number": 68,
    "turns": [
      {
        "jp": "最近、注文の確認に時間がかからなくなったね。",
        "vi": "Gần đây xác nhận đơn hàng không còn tốn thời gian nhỉ."
      },
      {
        "jp": "姉が帳簿を電子化してからというもの、ずいぶん楽になったよ。",
        "vi": "Từ khi chị tôi số hóa sổ sách, mọi việc nhẹ nhàng hơn hẳn."
      },
      {
        "jp": "前は電話の内容を探すだけでも大変だった。",
        "vi": "Trước đây chỉ tìm nội dung cuộc gọi thôi cũng vất vả."
      },
      {
        "jp": "ただ、古いお客さんは電話注文が多いからね。",
        "vi": "Tuy nhiên khách lâu năm thường đặt qua điện thoại."
      },
      {
        "jp": "電話の内容も同じ帳簿に入力すればいいよ。",
        "vi": "Nhập cả nội dung điện thoại vào cùng sổ là được."
      },
      {
        "jp": "うん、注文方法は変えずに記録だけ統一しよう。",
        "vi": "Ừ, giữ cách đặt hàng và chỉ thống nhất hồ sơ."
      }
    ]
  },
  {
    "id": "927b0d80-89c8-5bdd-ae7f-3827cbdc6450",
    "number": 69,
    "turns": [
      {
        "jp": "来月で師匠が引退されるそうですね。",
        "vi": "Nghe nói tháng sau thầy nghỉ hưu nhỉ."
      },
      {
        "jp": "ええ、お別れの会で挨拶をすることになりました。",
        "vi": "Vâng, tôi sẽ phát biểu ở buổi chia tay."
      },
      {
        "jp": "どんな言葉を伝えるつもりですか。",
        "vi": "Anh định nói điều gì?"
      },
      {
        "jp": "教えていただいた技術を次の世代につなぎたいです。",
        "vi": "Tôi muốn truyền lại kỹ thuật được thầy dạy cho thế hệ sau."
      },
      {
        "jp": "その気持ちを素直に伝えればいいと思いますよ。",
        "vi": "Tôi nghĩ cứ thành thật bày tỏ tình cảm đó là được."
      },
      {
        "jp": "最後に、師匠のご健康を願ってやみません、と結ぶつもりです。",
        "vi": "Cuối cùng tôi định kết lời bằng câu chân thành cầu chúc thầy luôn khỏe mạnh."
      }
    ]
  },
  {
    "id": "d6ef6494-c1d2-57e3-8da4-c3a44c64c044",
    "number": 70,
    "turns": [
      {
        "jp": "報告書は明日公表する予定でしたね。",
        "vi": "Báo cáo dự kiến công bố ngày mai nhỉ."
      },
      {
        "jp": "はい。ただ、一部の数値を再確認しています。",
        "vi": "Vâng. Tuy nhiên chúng tôi đang xác nhận lại một phần số liệu."
      },
      {
        "jp": "確認の結果いかんでは、公表を延期するということですか。",
        "vi": "Tùy kết quả xác nhận thì có thể hoãn công bố phải không ạ?"
      },
      {
        "jp": "そうです。日程を優先して誤った情報を出すわけにはいきません。",
        "vi": "Đúng vậy. Không thể ưu tiên lịch trình mà đưa thông tin sai."
      },
      {
        "jp": "各部署にも同じ基準を適用しますか。",
        "vi": "Cũng áp dụng cùng tiêu chuẩn cho các bộ phận phải không?"
      },
      {
        "jp": "もちろんです。部署のいかんを問わず確認します。",
        "vi": "Tất nhiên. Chúng tôi kiểm tra bất kể thuộc bộ phận nào."
      }
    ]
  },
  {
    "id": "e31b89ba-8e05-51d7-8c79-d0066bfbe63c",
    "number": 71,
    "turns": [
      {
        "jp": "先ほどの発表、少し気になりました。",
        "vi": "Tôi hơi băn khoăn về phần trình bày vừa rồi."
      },
      {
        "jp": "どの部分ですか。",
        "vi": "Phần nào vậy?"
      },
      {
        "jp": "十分な調査もしていないのに、問題は一切ないと言ってはばからないんです。",
        "vi": "Chưa điều tra đầy đủ mà anh ấy vẫn ngang nhiên tuyên bố không có vấn đề gì."
      },
      {
        "jp": "確かに、断言できる段階ではありませんね。",
        "vi": "Đúng là chưa đến giai đoạn có thể khẳng định chắc chắn."
      },
      {
        "jp": "確認済みの範囲と未確認の範囲を分けて伝えましょう。",
        "vi": "Hãy thông báo riêng phạm vi đã kiểm và chưa kiểm."
      },
      {
        "jp": "その方が信頼を損なわずに済みますね。",
        "vi": "Như vậy sẽ tránh làm mất lòng tin nhỉ."
      }
    ]
  },
  {
    "id": "e783da1a-ec26-5bdb-afa5-045d6a75a1db",
    "number": 72,
    "turns": [
      {
        "jp": "資料のすべてを今日確認するのは難しいです。",
        "vi": "Hôm nay khó kiểm tra toàn bộ tài liệu."
      },
      {
        "jp": "そうですね。全件を照合しないまでも、重要な数値は確認しましょう。",
        "vi": "Ừ. Dù không đối chiếu toàn bộ, hãy kiểm tra các số liệu quan trọng."
      },
      {
        "jp": "確認できなかった部分はどうしますか。",
        "vi": "Phần không xác nhận được thì làm sao?"
      },
      {
        "jp": "未確認として残し、公表する範囲を限定します。",
        "vi": "Giữ trạng thái chưa xác nhận và giới hạn phạm vi công bố."
      },
      {
        "jp": "チェックした箇所も記録しておきます。",
        "vi": "Tôi sẽ lưu cả những chỗ đã kiểm."
      },
      {
        "jp": "お願いします。あとで検証できるようにしましょう。",
        "vi": "Nhờ anh. Hãy để có thể kiểm chứng lại về sau."
      }
    ]
  },
  {
    "id": "ab1d6a99-7d57-593b-bb46-3ccbb398156b",
    "number": 73,
    "turns": [
      {
        "jp": "新しい機械の見積もりが届きました。",
        "vi": "Báo giá máy mới đã đến rồi."
      },
      {
        "jp": "百万円からするんですね。",
        "vi": "Giá tới một triệu yên cơ à."
      },
      {
        "jp": "ええ、輸送費は別料金だそうです。",
        "vi": "Vâng, nghe nói phí vận chuyển tính riêng."
      },
      {
        "jp": "五百キロからある機械なら、搬入方法も確認が必要ですね。",
        "vi": "Máy nặng tới 500 kg thì cũng cần xác nhận cách đưa vào nhỉ."
      },
      {
        "jp": "設置場所の床についても業者に相談します。",
        "vi": "Tôi sẽ trao đổi với đơn vị thi công cả về sàn chỗ lắp đặt."
      },
      {
        "jp": "本体価格だけで判断しないようにしましょう。",
        "vi": "Hãy tránh quyết định chỉ dựa vào giá máy."
      }
    ]
  },
  {
    "id": "4daedcf0-53fc-58ae-813d-9b60fae51d1c",
    "number": 74,
    "turns": [
      {
        "jp": "来月から作業班を任されるそうですね。",
        "vi": "Nghe nói từ tháng sau anh phụ trách tổ làm việc nhỉ."
      },
      {
        "jp": "はい。正直、少し不安です。",
        "vi": "Vâng. Thật lòng tôi hơi lo."
      },
      {
        "jp": "班長ともなると、全員の状況を把握しないといけませんからね。",
        "vi": "Một khi là tổ trưởng thì phải nắm tình hình của mọi người mà."
      },
      {
        "jp": "自分で全部やろうとすると時間が足りなくなりそうです。",
        "vi": "Nếu cố tự làm hết thì có lẽ sẽ không đủ thời gian."
      },
      {
        "jp": "仕事を任せて、途中で相談できる仕組みを作るといいですよ。",
        "vi": "Nên giao việc và tạo cơ chế để có thể trao đổi giữa chừng."
      },
      {
        "jp": "まず役割分担から見直してみます。",
        "vi": "Trước tiên tôi sẽ thử xem lại việc phân công."
      }
    ]
  },
  {
    "id": "76aa46f5-0956-54cf-b002-e1a3f62099ba",
    "number": 75,
    "turns": [
      {
        "jp": "最近、不良品が減ってきましたね。",
        "vi": "Gần đây sản phẩm lỗi đã giảm nhỉ."
      },
      {
        "jp": "測定器を新しくしたことも大きいと思います。",
        "vi": "Tôi nghĩ việc đổi máy đo cũng đóng góp lớn."
      },
      {
        "jp": "ただ、機械だけではここまで改善しなかったでしょう。",
        "vi": "Tuy nhiên chỉ có máy thì hẳn chưa cải thiện được đến mức này."
      },
      {
        "jp": "先輩の指導と新しい設備が相まって、効果が出たんですね。",
        "vi": "Sự hướng dẫn của người đi trước cộng hưởng với thiết bị mới nên đã có hiệu quả nhỉ."
      },
      {
        "jp": "今後は教え方も記録に残しておきましょう。",
        "vi": "Sau này hãy lưu lại cả cách hướng dẫn."
      },
      {
        "jp": "他の班でも同じ取り組みができるようにします。",
        "vi": "Tôi sẽ tạo điều kiện để các tổ khác cũng làm được như vậy."
      }
    ]
  },
  {
    "id": "57216948-1e18-5334-9664-be9163ea3cf2",
    "number": 76,
    "turns": [
      {
        "jp": "昨日のデザイン展、どうだった？",
        "vi": "Triển lãm thiết kế hôm qua thế nào?"
      },
      {
        "jp": "色使いといい照明といい、すごく統一感があったよ。",
        "vi": "Cả cách dùng màu lẫn ánh sáng đều rất đồng nhất."
      },
      {
        "jp": "説明は分かりやすかった？",
        "vi": "Thuyết minh có dễ hiểu không?"
      },
      {
        "jp": "うん。専門用語には短い解説が付いていた。",
        "vi": "Ừ. Thuật ngữ chuyên ngành có kèm chú giải ngắn."
      },
      {
        "jp": "次の展示会で参考にできそうだね。",
        "vi": "Có vẻ tham khảo được cho triển lãm lần tới nhỉ."
      },
      {
        "jp": "見た目だけでなく、来場者の動きも考えたいね。",
        "vi": "Không chỉ hình thức, tôi muốn tính đến cả sự di chuyển của khách."
      }
    ]
  },
  {
    "id": "9c049c96-0296-5172-a50c-9d0932aafa66",
    "number": 77,
    "turns": [
      {
        "jp": "昨日の雨で会場が大変だったそうですね。",
        "vi": "Nghe nói mưa hôm qua khiến hội trường gặp nhiều khó khăn nhỉ."
      },
      {
        "jp": "ええ。床といわず窓際といわず、水でぬれてしまって。",
        "vi": "Vâng. Cả sàn lẫn khu vực cạnh cửa sổ đều ướt sũng."
      },
      {
        "jp": "作品には被害がありませんでしたか。",
        "vi": "Tác phẩm có bị thiệt hại không ạ?"
      },
      {
        "jp": "幸い、展示品はすぐに安全な場所へ移せました。",
        "vi": "May là đã nhanh chóng chuyển đồ trưng bày đến chỗ an toàn."
      },
      {
        "jp": "今後は雨が吹き込む箇所を先に確認しましょう。",
        "vi": "Sau này hãy kiểm tra trước chỗ mưa có thể tạt vào."
      },
      {
        "jp": "清掃だけでなく、再発防止も必要ですね。",
        "vi": "Không chỉ lau dọn mà còn cần ngăn tái diễn nhỉ."
      }
    ]
  },
  {
    "id": "40783c44-1e5a-5020-96b7-e33ee4f3a4ba",
    "number": 78,
    "turns": [
      {
        "jp": "この作品、昔ながらの模様なんですか。",
        "vi": "Tác phẩm này có họa tiết truyền thống phải không ạ?"
      },
      {
        "jp": "はい。染め方も先代から受け継いでいます。",
        "vi": "Vâng. Cả cách nhuộm cũng được truyền lại từ thế hệ trước."
      },
      {
        "jp": "作る様子を見学できますか。",
        "vi": "Có thể tham quan lúc làm không ạ?"
      },
      {
        "jp": "映像なら家にいながらにしてご覧いただけます。",
        "vi": "Nếu là video thì ngay tại nhà cũng có thể xem ạ."
      },
      {
        "jp": "実際に触れられる機会もあるといいですね。",
        "vi": "Nếu có cơ hội chạm tận tay thì tốt nhỉ."
      },
      {
        "jp": "来月から体験会を始める予定です。",
        "vi": "Chúng tôi dự định bắt đầu buổi trải nghiệm từ tháng sau."
      }
    ]
  },
  {
    "id": "72591c17-d210-5cd2-a65b-16040a9c7714",
    "number": 79,
    "turns": [
      {
        "jp": "本日はどのようなご用件でしょうか。",
        "vi": "Hôm nay quý khách có việc gì ạ?"
      },
      {
        "jp": "先日の御礼かたがた、活動の報告書をお持ちしました。",
        "vi": "Nhân dịp cảm ơn hôm trước, tôi mang báo cáo hoạt động đến."
      },
      {
        "jp": "わざわざありがとうございます。",
        "vi": "Cảm ơn anh đã cất công đến."
      },
      {
        "jp": "皆様のお力添えで無事に終了いたしました。",
        "vi": "Nhờ sự giúp đỡ của mọi người, hoạt động đã kết thúc tốt đẹp."
      },
      {
        "jp": "次回の予定も決まりましたらお知らせください。",
        "vi": "Khi có lịch lần tới, xin hãy báo cho chúng tôi."
      },
      {
        "jp": "承知しました。改めてご連絡いたします。",
        "vi": "Tôi hiểu rồi. Tôi sẽ liên lạc lại ạ."
      }
    ]
  },
  {
    "id": "d573060e-6141-5983-8022-84669341f0b5",
    "number": 80,
    "turns": [
      {
        "jp": "お忙しいところ、恐れ入ります。",
        "vi": "Xin lỗi làm phiền lúc anh đang bận."
      },
      {
        "jp": "はい、どうされましたか。",
        "vi": "Vâng, có chuyện gì vậy ạ?"
      },
      {
        "jp": "報告書の数字について一点だけ確認をお願いしたいのですが。",
        "vi": "Tôi muốn nhờ xác nhận một điểm về số liệu báo cáo."
      },
      {
        "jp": "今日の午後でしたら時間が取れます。",
        "vi": "Nếu chiều nay thì tôi có thời gian."
      },
      {
        "jp": "では、該当箇所を先にお送りいたします。",
        "vi": "Vậy tôi sẽ gửi trước phần liên quan."
      },
      {
        "jp": "分かりました。確認して折り返しますね。",
        "vi": "Tôi hiểu rồi. Tôi sẽ xác nhận rồi phản hồi."
      }
    ]
  },
  {
    "id": "93cc8199-7685-5f47-b39d-bb7d86872a4b",
    "number": 81,
    "turns": [
      {
        "jp": "今回の修正、承認を待たずに公開してもいいでしょうか。",
        "vi": "Sửa lần này có thể công bố mà không đợi phê duyệt không ạ?"
      },
      {
        "jp": "どうして急いでいるのですか。",
        "vi": "Vì sao lại vội vậy?"
      },
      {
        "jp": "早めに利用者へ知らせたいと思いまして。",
        "vi": "Vì tôi muốn thông báo sớm cho người dùng."
      },
      {
        "jp": "緊急時ならいざ知らず、今回は通常の変更ですよね。",
        "vi": "Nếu khẩn cấp thì còn khác, lần này là thay đổi thông thường nhỉ."
      },
      {
        "jp": "はい。では、先に承認を取ります。",
        "vi": "Vâng. Vậy tôi sẽ xin phê duyệt trước."
      },
      {
        "jp": "お願いします。その間に案内文を準備しましょう。",
        "vi": "Nhờ anh. Trong lúc đó hãy chuẩn bị nội dung thông báo."
      }
    ]
  },
  {
    "id": "a4d4ce03-530c-577b-9f34-ba8fca7c17de",
    "number": 82,
    "turns": [
      {
        "jp": "昨日の会議の録音を聞きましたか。",
        "vi": "Anh đã nghe bản ghi âm cuộc họp hôm qua chưa?"
      },
      {
        "jp": "はい。途中から個人への非難になっていましたね。",
        "vi": "Vâng. Từ giữa chừng đã chuyển sang chỉ trích cá nhân nhỉ."
      },
      {
        "jp": "あんな侮辱は聞くにたえません。",
        "vi": "Những lời xúc phạm như vậy thật không thể chịu nổi."
      },
      {
        "jp": "問題点を整理して、発言の内容と事実を分けましょう。",
        "vi": "Hãy sắp xếp các vấn đề, phân biệt nội dung phát ngôn và sự thật."
      },
      {
        "jp": "本人の意見を確認する機会も必要ですね。",
        "vi": "Cũng cần cơ hội để xác nhận ý kiến của người đó."
      },
      {
        "jp": "次の会議では進行方法を改めます。",
        "vi": "Trong cuộc họp sau tôi sẽ thay đổi cách điều hành."
      }
    ]
  },
  {
    "id": "f3e35087-118e-5ec5-8eaa-f3228eca84c0",
    "number": 83,
    "turns": [
      {
        "jp": "協力してくださった皆さんに、報告会でお礼を伝えたいです。",
        "vi": "Tôi muốn gửi lời cảm ơn đến tất cả những người đã hợp tác tại buổi báo cáo."
      },
      {
        "jp": "どのような挨拶にしますか。",
        "vi": "Anh sẽ phát biểu như thế nào?"
      },
      {
        "jp": "長期間のご支援に感謝にたえません、と伝えたいです。",
        "vi": "Tôi muốn nói rằng vô cùng biết ơn sự hỗ trợ lâu dài của quý vị."
      },
      {
        "jp": "具体的に何を助けていただいたかも話すといいですね。",
        "vi": "Nên nói cụ thể đã được giúp việc gì nữa nhỉ."
      },
      {
        "jp": "はい。資料整理や問い合わせ対応について触れます。",
        "vi": "Vâng. Tôi sẽ đề cập việc sắp xếp tài liệu và giải đáp thắc mắc."
      },
      {
        "jp": "その方が気持ちが伝わると思います。",
        "vi": "Tôi nghĩ như vậy sẽ truyền tải được tình cảm hơn."
      }
    ]
  },
  {
    "id": "1f3748fd-a699-5eb0-bda5-476732f83c34",
    "number": 84,
    "turns": [
      {
        "jp": "受賞おめでとうございます。",
        "vi": "Xin chúc mừng anh nhận giải."
      },
      {
        "jp": "ありがとうございます。このような評価をいただき、光栄の至りです。",
        "vi": "Xin cảm ơn. Được đánh giá như vậy là vinh dự tột bậc của tôi."
      },
      {
        "jp": "今後の目標を教えていただけますか。",
        "vi": "Anh có thể chia sẻ mục tiêu sau này không?"
      },
      {
        "jp": "今回の結果に満足せず、後輩の育成にも取り組みたいと思います。",
        "vi": "Tôi không muốn tự mãn với kết quả lần này mà còn muốn chú trọng đào tạo đàn em."
      },
      {
        "jp": "現場の皆さんにも喜ばれそうですね。",
        "vi": "Có vẻ mọi người ở hiện trường cũng sẽ vui nhỉ."
      },
      {
        "jp": "皆さんのおかげです。感謝の気持ちを忘れずに続けます。",
        "vi": "Đó là nhờ tất cả mọi người. Tôi sẽ tiếp tục và không quên lòng biết ơn."
      }
    ]
  },
  {
    "id": "26ed6605-b02a-5088-a8f2-17dd5c564dd9",
    "number": 85,
    "turns": [
      {
        "jp": "来週の作業を今週に前倒しできませんか。",
        "vi": "Có thể chuyển công việc tuần sau lên tuần này không ạ?"
      },
      {
        "jp": "今のままでは難しいですね。",
        "vi": "Giữ nguyên như hiện tại thì khó nhỉ."
      },
      {
        "jp": "補助の担当者を一人増やせるとしたらどうでしょう。",
        "vi": "Nếu có thể tăng một người hỗ trợ thì sao ạ?"
      },
      {
        "jp": "それなら、引き受けないでもないですが、日程を確認させてください。",
        "vi": "Nếu vậy tôi cũng có thể cân nhắc nhận, nhưng xin cho kiểm tra lịch trước."
      },
      {
        "jp": "分かりました。人員の調整をします。",
        "vi": "Tôi hiểu rồi. Tôi sẽ điều chỉnh nhân sự."
      },
      {
        "jp": "確認が取れてから最終的に決めましょう。",
        "vi": "Hãy quyết định cuối cùng sau khi đã xác nhận được."
      }
    ]
  },
  {
    "id": "6115b156-c190-568c-a16a-137287195778",
    "number": 86,
    "turns": [
      {
        "jp": "会場の予約、まだ確定していないんですね。",
        "vi": "Việc đặt hội trường vẫn chưa xác định nhỉ."
      },
      {
        "jp": "はい。来週にならないと返事が来ないそうです。",
        "vi": "Vâng. Nghe nói phải đến tuần sau mới có trả lời."
      },
      {
        "jp": "取れないなら取れないで、別の方法を考えましょう。",
        "vi": "Nếu không đặt được thì tính cách khác."
      },
      {
        "jp": "オンラインなら参加できる人も増えそうです。",
        "vi": "Nếu trực tuyến thì có vẻ nhiều người tham dự được hơn."
      },
      {
        "jp": "取れたら取れたで、当日の案内係が必要ですね。",
        "vi": "Nếu đặt được thì lại cần người hướng dẫn hôm đó nhỉ."
      },
      {
        "jp": "両方の場合の準備を進めておきましょう。",
        "vi": "Hãy chuẩn bị trước cho cả hai trường hợp."
      }
    ]
  },
  {
    "id": "718e9dcd-2c40-5227-9901-4eead9ba5645",
    "number": 87,
    "turns": [
      {
        "jp": "今回の試作品、かなり改善されましたね。",
        "vi": "Mẫu thử lần này được cải thiện đáng kể nhỉ."
      },
      {
        "jp": "ええ。十回目の試作にして、やっと基準を満たしました。",
        "vi": "Vâng. Đến lần làm thử thứ mười mới đạt tiêu chuẩn."
      },
      {
        "jp": "どの変更が大きかったのですか。",
        "vi": "Thay đổi nào có ảnh hưởng lớn ạ?"
      },
      {
        "jp": "材料の選定と加工条件の両方を見直しました。",
        "vi": "Chúng tôi xem xét lại cả lựa chọn vật liệu lẫn điều kiện gia công."
      },
      {
        "jp": "同じ結果が再現できるか確認しましょう。",
        "vi": "Hãy xác nhận xem có thể tái tạo kết quả tương tự không."
      },
      {
        "jp": "はい。次は条件を記録して、複数回試験します。",
        "vi": "Vâng. Tiếp theo tôi sẽ ghi lại điều kiện và thử nhiều lần."
      }
    ]
  },
  {
    "id": "107c2642-609f-571a-9de1-df35fdac18d7",
    "number": 88,
    "turns": [
      {
        "jp": "来月、町歩きの企画をするんだけど、誰に案内を頼もうか。",
        "vi": "Tháng tới chúng ta tổ chức đi bộ tham quan phố, nhờ ai hướng dẫn nhỉ?"
      },
      {
        "jp": "山田さんはどう？昔の地図にも詳しいよ。",
        "vi": "Ông Yamada thì sao? Ông ấy còn rất am hiểu bản đồ xưa."
      },
      {
        "jp": "確かに、地元で長く聞き取り調査もしていたね。",
        "vi": "Đúng là ông từng khảo sát phỏng vấn ở địa phương lâu năm."
      },
      {
        "jp": "今回の案内役は山田さんをおいてほかにいないと思う。",
        "vi": "Tôi nghĩ không ai phù hợp hướng dẫn lần này hơn ông Yamada."
      },
      {
        "jp": "まず日程を聞いてみようか。",
        "vi": "Trước tiên hỏi lịch ông ấy nhé?"
      },
      {
        "jp": "うん、参加者の人数も伝えておこう。",
        "vi": "Ừ, báo cả số người tham gia nữa."
      }
    ]
  },
  {
    "id": "2091bd5e-cc2b-54e2-9424-d1702f4cf7e6",
    "number": 89,
    "turns": [
      {
        "jp": "今日はずいぶん春めいてきたね。",
        "vi": "Hôm nay trời có vẻ xuân hẳn lên nhỉ."
      },
      {
        "jp": "うん、商店街の花壇も明るくなってきた。",
        "vi": "Ừ, bồn hoa ở phố mua sắm cũng sáng sủa hơn rồi."
      },
      {
        "jp": "ところで、この古い看板に何て書いてあるの？",
        "vi": "À mà biển cũ này viết gì vậy?"
      },
      {
        "jp": "ちょっと謎めいた名前だね。昔の店名かもしれない。",
        "vi": "Tên có vẻ bí ẩn nhỉ. Có thể là tên cửa hàng xưa."
      },
      {
        "jp": "案内のときに山田さんに聞いてみよう。",
        "vi": "Lúc được hướng dẫn thử hỏi ông Yamada nhé."
      },
      {
        "jp": "写真を撮って、場所も控えておこう。",
        "vi": "Chụp ảnh và ghi lại vị trí luôn đi."
      }
    ]
  },
  {
    "id": "4c9d9a15-40fa-5cd0-bd2b-6cc00bd4a76c",
    "number": 90,
    "turns": [
      {
        "jp": "山田さん、案内だけじゃなくて資料まで作ってくれたんだ。",
        "vi": "Ông Yamada không chỉ hướng dẫn mà còn chuẩn bị tài liệu giúp chúng ta."
      },
      {
        "jp": "しかも、費用は要らないって。",
        "vi": "Hơn nữa ông ấy nói không cần tiền công."
      },
      {
        "jp": "町のことを知ってほしいんだろうね。",
        "vi": "Có lẽ ông muốn mọi người hiểu về thị trấn."
      },
      {
        "jp": "これが郷土愛でなくてなんだろう。",
        "vi": "Nếu đó không phải tình yêu quê hương thì còn là gì nữa."
      },
      {
        "jp": "次は私たちも記録の整理を手伝おう。",
        "vi": "Lần tới chúng ta cũng giúp sắp xếp hồ sơ nhé."
      },
      {
        "jp": "そうだね。任せきりにしないようにしよう。",
        "vi": "Đúng rồi. Đừng phó mặc hết cho ông ấy."
      }
    ]
  },
  {
    "id": "3ef7bb5a-a197-59d0-99ab-ee77cbe2b118",
    "number": 91,
    "turns": [
      {
        "jp": "この文章、観光案内というより小説みたいだね。",
        "vi": "Đoạn này giống tiểu thuyết hơn là hướng dẫn du lịch nhỉ."
      },
      {
        "jp": "「水面は鏡のごとく静かだった」って書いてある。",
        "vi": "Nó viết “mặt nước tĩnh lặng như gương”."
      },
      {
        "jp": "日常会話だと「鏡みたいに」のほうが普通かな。",
        "vi": "Trong hội thoại hằng ngày thì 鏡みたいに thông dụng hơn nhỉ."
      },
      {
        "jp": "そうだね。ごとくは文章の雰囲気に合わせて使っているんだと思う。",
        "vi": "Ừ, tôi nghĩ ごとく được dùng cho hợp sắc thái văn viết."
      },
      {
        "jp": "じゃあ、案内板にはもう少し平易な表現を選ぼう。",
        "vi": "Vậy biển hướng dẫn nên chọn cách diễn đạt dễ hiểu hơn."
      },
      {
        "jp": "写真展の解説なら、この表現も生かせそうだね。",
        "vi": "Nếu là lời giới thiệu triển lãm ảnh thì có thể tận dụng cách nói này."
      }
    ]
  },
  {
    "id": "9df19c97-2b2f-5065-bcb9-6a0980483af9",
    "number": 92,
    "turns": [
      {
        "jp": "地図の説明に小さな誤植が見つかりました。",
        "vi": "Tìm thấy một lỗi in nhỏ trong phần giải thích bản đồ ạ."
      },
      {
        "jp": "どの箇所ですか。",
        "vi": "Ở đoạn nào vậy?"
      },
      {
        "jp": "日付の後ろに余分な空白があります。",
        "vi": "Sau ngày tháng có một khoảng trắng thừa."
      },
      {
        "jp": "内容を誤解させるものではないので、大きく問題視するにはあたりませんね。",
        "vi": "Nó không gây hiểu sai nội dung nên không đến mức coi là vấn đề lớn nhỉ."
      },
      {
        "jp": "次回の印刷時に直しておきます。",
        "vi": "Tôi sẽ sửa khi in lần tới."
      },
      {
        "jp": "はい。ただし地名や日付の誤りは別に確認しましょう。",
        "vi": "Vâng. Tuy nhiên phải kiểm tra riêng lỗi địa danh và ngày tháng."
      }
    ]
  },
  {
    "id": "4d460149-5cfe-5f5a-90df-d8b6cda69bf3",
    "number": 93,
    "turns": [
      {
        "jp": "修復、ずいぶん時間がかかっていますね。",
        "vi": "Phục chế mất khá nhiều thời gian nhỉ."
      },
      {
        "jp": "色が乾くと見え方が変わるんです。",
        "vi": "Khi màu khô thì trông sẽ khác."
      },
      {
        "jp": "一度塗れば終わりではないんですね。",
        "vi": "Không phải tô một lần là xong nhỉ."
      },
      {
        "jp": "ええ、少し塗っては乾かし、そのたびに色を確認します。",
        "vi": "Vâng, cứ tô một ít rồi để khô, lần nào cũng kiểm màu."
      },
      {
        "jp": "それで元の色に近づけるわけですね。",
        "vi": "Nhờ vậy mới gần màu ban đầu nhỉ."
      },
      {
        "jp": "はい、急ぐとかえって傷めてしまいます。",
        "vi": "Vâng, vội vàng lại có thể làm hư hại."
      }
    ]
  },
  {
    "id": "cf9f833c-87e1-5ce8-be06-66450ac5dda6",
    "number": 94,
    "turns": [
      {
        "jp": "発表まであと一週間ですね。",
        "vi": "Còn một tuần nữa là thuyết trình nhỉ."
      },
      {
        "jp": "はい。結果が予想と違って、困っています。",
        "vi": "Vâng. Kết quả khác dự kiến nên tôi đang gặp khó khăn."
      },
      {
        "jp": "無理に仮説に合わせようとしてはいけませんよ。",
        "vi": "Không được cố ép cho khớp giả thuyết nhé."
      },
      {
        "jp": "受賞せんがために事実を曲げるようなことはしたくありません。",
        "vi": "Tôi không muốn bóp méo sự thật chỉ để đoạt giải."
      },
      {
        "jp": "では、予想と違った理由も含めて発表しましょう。",
        "vi": "Vậy hãy trình bày cả nguyên nhân khác dự đoán."
      },
      {
        "jp": "そうします。追加実験の条件も整理します。",
        "vi": "Tôi sẽ làm vậy. Tôi cũng sẽ sắp xếp điều kiện thí nghiệm bổ sung."
      }
    ]
  },
  {
    "id": "dea4de5f-90ff-5db7-99d7-0e9162d1fb84",
    "number": 95,
    "turns": [
      {
        "jp": "発表、よくできていたね。",
        "vi": "Bài thuyết trình làm tốt lắm nhỉ."
      },
      {
        "jp": "ありがとう。結果を待つ間は緊張したよ。",
        "vi": "Cảm ơn. Trong lúc chờ kết quả tôi hồi hộp lắm."
      },
      {
        "jp": "名前を呼ばれたとき、飛び上がらんばかりだったね。",
        "vi": "Khi được gọi tên, cậu như muốn nhảy cẫng lên nhỉ."
      },
      {
        "jp": "うん。でも一人でできた研究じゃないから。",
        "vi": "Ừ. Nhưng nghiên cứu đâu phải mình tôi làm được."
      },
      {
        "jp": "ちゃんと協力者にお礼を言っていたね。",
        "vi": "Cậu đã cảm ơn những người hỗ trợ đàng hoàng nhỉ."
      },
      {
        "jp": "次の研究にも参加してもらえたらうれしいな。",
        "vi": "Tôi sẽ rất vui nếu họ tham gia cả nghiên cứu tiếp theo."
      }
    ]
  },
  {
    "id": "598ee152-3721-5848-8013-c02bd8a7b357",
    "number": 96,
    "turns": [
      {
        "jp": "このグラフ、きれいな傾向が出ていますね。",
        "vi": "Biểu đồ này thể hiện xu hướng rất rõ nhỉ."
      },
      {
        "jp": "ただ、同じ条件で再現できるか確認していません。",
        "vi": "Tuy nhiên chưa xác nhận tái lập được trong cùng điều kiện."
      },
      {
        "jp": "再現できなければそれまでだよ。",
        "vi": "Nếu không tái lập được thì coi như hết."
      },
      {
        "jp": "そうですね。発表を急ぎすぎていました。",
        "vi": "Đúng vậy. Tôi đã quá vội thuyết trình."
      },
      {
        "jp": "明日、別の担当者にも測ってもらいましょう。",
        "vi": "Ngày mai nhờ người phụ trách khác đo thử nhé."
      },
      {
        "jp": "はい。手順も残しておきます。",
        "vi": "Vâng. Tôi sẽ lưu cả quy trình."
      }
    ]
  },
  {
    "id": "b64f8b34-51ae-5272-ae28-7b15773bbfc2",
    "number": 97,
    "turns": [
      {
        "jp": "昨日の駅伝、最後まで接戦だったね。",
        "vi": "Cuộc chạy tiếp sức hôm qua sít sao đến cuối nhỉ."
      },
      {
        "jp": "うん。二人がずっと抜きつ抜かれつで、目が離せなかった。",
        "vi": "Ừ. Hai người liên tục vượt qua vượt lại nên không thể rời mắt."
      },
      {
        "jp": "練習では同じチームなんだって。",
        "vi": "Nghe nói lúc luyện tập họ cùng đội."
      },
      {
        "jp": "競い合うことで、お互いに成長できるんだろうね。",
        "vi": "Có lẽ nhờ cạnh tranh mà cả hai tiến bộ."
      },
      {
        "jp": "仕事でもそういう関係が理想だな。",
        "vi": "Trong công việc, quan hệ như vậy cũng lý tưởng nhỉ."
      },
      {
        "jp": "うん。困ったときは助け合えるといいね。",
        "vi": "Ừ. Khi gặp khó khăn có thể giúp nhau thì tốt."
      }
    ]
  },
  {
    "id": "c070c296-de34-5182-a963-323d1960dbb4",
    "number": 98,
    "turns": [
      {
        "jp": "この集計だと、全体の作業時間は減っていますね。",
        "vi": "Theo bảng tổng hợp này, tổng thời gian làm việc đã giảm nhỉ."
      },
      {
        "jp": "はい。ただ、一部の担当者に負担が集中しています。",
        "vi": "Vâng. Nhưng gánh nặng đang dồn vào một số người phụ trách."
      },
      {
        "jp": "見ようによっては、まだ改善の余地があるわけですね。",
        "vi": "Tùy cách nhìn, vẫn còn dư địa cải thiện nhỉ."
      },
      {
        "jp": "そうです。平均だけでは分からない部分があります。",
        "vi": "Đúng vậy. Có phần không thể hiểu chỉ từ trung bình."
      },
      {
        "jp": "部署別の数字も出してみましょう。",
        "vi": "Thử đưa ra số liệu theo từng bộ phận nhé."
      },
      {
        "jp": "分布も確認して、次の対策を考えます。",
        "vi": "Tôi sẽ kiểm tra cả phân bố rồi nghĩ biện pháp tiếp theo."
      }
    ]
  },
  {
    "id": "41404f10-953c-53dc-8287-03af3af8e633",
    "number": 99,
    "turns": [
      {
        "jp": "説明会で厳しい意見が出るかもしれません。",
        "vi": "Buổi giải thích có thể có ý kiến gay gắt."
      },
      {
        "jp": "それでも計画の根拠はきちんと示したいです。",
        "vi": "Dù vậy tôi muốn trình bày căn cứ của kế hoạch đầy đủ."
      },
      {
        "jp": "批判されても方針は変えませんか。",
        "vi": "Dù bị chỉ trích anh không đổi phương hướng sao?"
      },
      {
        "jp": "どれほど批判されようと、事実は隠しません。ただし新しい根拠があれば見直します。",
        "vi": "Dù bị chỉ trích đến đâu, tôi không giấu sự thật. Tuy nhiên có căn cứ mới thì tôi sẽ xem lại."
      },
      {
        "jp": "それなら質疑の時間を十分取りましょう。",
        "vi": "Vậy hãy dành đủ thời gian hỏi đáp."
      },
      {
        "jp": "はい、反対意見も記録します。",
        "vi": "Vâng, tôi sẽ ghi cả ý kiến phản đối."
      }
    ]
  },
  {
    "id": "d46be024-a58d-5515-85d2-252f4ff1f169",
    "number": 100,
    "turns": [
      {
        "jp": "入口の札、昔の言葉で書いてありますね。",
        "vi": "Biển ở lối vào viết bằng cách nói xưa nhỉ."
      },
      {
        "jp": "「関係者以外立ち入るべからず」だね。",
        "vi": "Là “người không phận sự tuyệt đối không vào”."
      },
      {
        "jp": "意味は立入禁止ですか。",
        "vi": "Nghĩa là cấm vào phải không?"
      },
      {
        "jp": "そう。今なら「関係者以外立入禁止」と書くことが多いよ。",
        "vi": "Đúng. Ngày nay thường ghi 関係者以外立入禁止."
      },
      {
        "jp": "来館者にも伝わるように案内を更新しましょうか。",
        "vi": "Đổi hướng dẫn để khách tham quan cũng hiểu nhé?"
      },
      {
        "jp": "うん、古い札は資料として保存しよう。",
        "vi": "Ừ, giữ biển cũ làm tư liệu."
      }
    ]
  },
  {
    "id": "51aaf401-f869-5b99-8f53-dc1c421ab6f1",
    "number": 101,
    "turns": [
      {
        "jp": "資料庫の改修はどこまで進んでいますか。",
        "vi": "Cải tạo kho tài liệu tiến đến đâu rồi?"
      },
      {
        "jp": "保存環境を改善すべく、まず温湿度計を増やしました。",
        "vi": "Nhằm cải thiện môi trường bảo quản, trước tiên chúng tôi tăng số máy đo nhiệt độ và độ ẩm."
      },
      {
        "jp": "これで湿度の変化が把握できますね。",
        "vi": "Như vậy nắm được biến đổi độ ẩm nhỉ."
      },
      {
        "jp": "はい。数週間の記録を見てから設備を調整します。",
        "vi": "Vâng. Chúng tôi xem dữ liệu vài tuần rồi điều chỉnh thiết bị."
      },
      {
        "jp": "資料を移動する必要はありますか。",
        "vi": "Có cần chuyển tài liệu đi không?"
      },
      {
        "jp": "その判断も記録を踏まえて行います。",
        "vi": "Việc đó cũng sẽ quyết định dựa vào dữ liệu."
      }
    ]
  },
  {
    "id": "03f120e1-7b03-55b8-97e0-a6e1fe15555e",
    "number": 102,
    "turns": [
      {
        "jp": "先週、資料庫で漏水が見つかったそうですね。",
        "vi": "Nghe nói tuần trước phát hiện nước rò trong kho tài liệu nhỉ."
      },
      {
        "jp": "はい。以前から小さな染みがあったそうです。",
        "vi": "Vâng. Nghe nói đã có vết ố nhỏ từ trước."
      },
      {
        "jp": "その時点で調べていればよかったのに。",
        "vi": "Giá như điều tra ngay lúc đó."
      },
      {
        "jp": "兆候を放置した結果です。起こるべくして起こったとも言えますね。",
        "vi": "Đó là hậu quả của việc bỏ mặc dấu hiệu. Có thể nói xảy ra là điều tất yếu."
      },
      {
        "jp": "今度は異常の報告先を明確にしましょう。",
        "vi": "Lần này hãy làm rõ nơi tiếp nhận báo cáo bất thường."
      },
      {
        "jp": "ええ。記録も確認する担当者を決めます。",
        "vi": "Vâng. Tôi cũng sẽ chỉ định người kiểm tra hồ sơ."
      }
    ]
  },
  {
    "id": "93b74e4e-74e1-5126-8711-3c1009f4cf2c",
    "number": 103,
    "turns": [
      {
        "jp": "アンケートに反対意見がなかったら、見直しは不要ですか。",
        "vi": "Nếu khảo sát không có ý kiến phản đối thì không cần xem lại sao?"
      },
      {
        "jp": "回答しなかった人の事情もありますからね。",
        "vi": "Cũng còn hoàn cảnh của người không trả lời nữa."
      },
      {
        "jp": "確かに、声がないことと満足していることは別ですね。",
        "vi": "Đúng là không có ý kiến và hài lòng là hai chuyện khác nhau."
      },
      {
        "jp": "苦情があろうがあるまいが、定期的に利用状況を確認しましょう。",
        "vi": "Dù có khiếu nại hay không, hãy kiểm tra tình hình sử dụng định kỳ."
      },
      {
        "jp": "利用できなかった人の意見も集めますか。",
        "vi": "Có thu cả ý kiến người không sử dụng được không?"
      },
      {
        "jp": "はい、別の方法で回答できるようにします。",
        "vi": "Vâng, sẽ tạo cách trả lời khác."
      }
    ]
  },
  {
    "id": "f0326638-7bab-50ae-ab7a-23013b03191c",
    "number": 104,
    "turns": [
      {
        "jp": "昨日の説明会に来られなかったんですか。",
        "vi": "Hôm qua anh không đến buổi giải thích được à?"
      },
      {
        "jp": "ええ、残業になってしまって。",
        "vi": "Vâng, tôi phải tăng ca."
      },
      {
        "jp": "資料はウェブで読めますよ。",
        "vi": "Có thể đọc tài liệu trên web đấy."
      },
      {
        "jp": "実は質問したかったんですが、参加しようにも参加できなくて。",
        "vi": "Thật ra tôi muốn hỏi, nhưng muốn tham gia cũng không được."
      },
      {
        "jp": "質問フォームもあるので、よければ使ってください。",
        "vi": "Có cả biểu mẫu gửi câu hỏi, nếu muốn anh dùng nhé."
      },
      {
        "jp": "助かります。帰ったら確認します。",
        "vi": "Cảm ơn, về nhà tôi sẽ xem."
      }
    ]
  },
  {
    "id": "9f4e746b-c4e0-5727-91c2-e5c4bc2e64e8",
    "number": 105,
    "turns": [
      {
        "jp": "この資料、取引先に送ってもいいですか。",
        "vi": "Tài liệu này gửi đối tác được không ạ?"
      },
      {
        "jp": "まだ公表前なので、承認が必要です。",
        "vi": "Vẫn trước khi công bố nên cần phê duyệt."
      },
      {
        "jp": "添付するところでした。",
        "vi": "Tôi suýt đính kèm rồi."
      },
      {
        "jp": "未公開の内容を漏らそうものなら、信用を失いかねませんよ。",
        "vi": "Nếu lỡ làm lộ nội dung chưa công bố thì có thể mất tín nhiệm đấy."
      },
      {
        "jp": "先に公開範囲を確認します。",
        "vi": "Tôi sẽ kiểm tra phạm vi được công bố trước."
      },
      {
        "jp": "お願いします。承認後の版を送ってください。",
        "vi": "Nhờ anh. Hãy gửi bản đã được duyệt."
      }
    ]
  },
  {
    "id": "5a9c007e-f030-5b1a-b9db-4db61f800edd",
    "number": 106,
    "turns": [
      {
        "jp": "資料の誤り、修正しておきました。",
        "vi": "Tôi đã sửa lỗi trong tài liệu."
      },
      {
        "jp": "どんな誤りだったんですか。",
        "vi": "Lỗi gì vậy?"
      },
      {
        "jp": "商品名の表記と見積金額に誤りがありました。",
        "vi": "Có lỗi trong cách ghi tên sản phẩm và số tiền báo giá."
      },
      {
        "jp": "商品名の表記の違いならまだしも、金額の誤りは先方にも影響します。",
        "vi": "Nếu chỉ khác cách ghi tên thì còn đỡ, nhưng sai số tiền ảnh hưởng cả đối tác."
      },
      {
        "jp": "すでに送った分も確認して連絡します。",
        "vi": "Tôi sẽ kiểm tra và liên lạc cả với nơi đã gửi."
      },
      {
        "jp": "はい。訂正版と変更箇所を明記してください。",
        "vi": "Vâng. Hãy ghi rõ bản sửa và chỗ thay đổi."
      }
    ]
  },
  {
    "id": "11ce874a-d942-52d3-a5c2-5ee3e83dac6c",
    "number": 107,
    "turns": [
      {
        "jp": "最近、承認なしで処理された申請が増えています。",
        "vi": "Gần đây đơn được xử lý không phê duyệt đang tăng."
      },
      {
        "jp": "手順が変わったんですか。",
        "vi": "Quy trình đã thay đổi à?"
      },
      {
        "jp": "確認項目を減らしただけです。",
        "vi": "Chỉ giảm các mục cần kiểm tra thôi."
      },
      {
        "jp": "簡略化されたのをいいことに、承認まで省いている可能性がありますね。",
        "vi": "Có khả năng họ lợi dụng việc đơn giản hóa để bỏ cả phê duyệt nhỉ."
      },
      {
        "jp": "まず記録を調べて、実態を確認します。",
        "vi": "Trước hết tôi kiểm tra hồ sơ để xác minh thực tế."
      },
      {
        "jp": "はい、理由が分かってから対策を決めましょう。",
        "vi": "Vâng, hiểu nguyên nhân rồi hãy quyết định biện pháp."
      }
    ]
  },
  {
    "id": "952bc7dc-b568-5825-b3f0-0cec5e0744f7",
    "number": 108,
    "turns": [
      {
        "jp": "昨日の資料、古い版を送ってしまいました。",
        "vi": "Hôm qua tôi lỡ gửi bản tài liệu cũ."
      },
      {
        "jp": "先方にはもう連絡しましたか。",
        "vi": "Anh đã liên lạc bên kia chưa?"
      },
      {
        "jp": "はい。訂正版を送り直しました。",
        "vi": "Vâng. Tôi đã gửi lại bản sửa."
      },
      {
        "jp": "送る前に版番号を確認すれば防げたものを。",
        "vi": "Giá mà kiểm số phiên bản trước khi gửi thì đã tránh được."
      },
      {
        "jp": "すみません。次から確認欄を使います。",
        "vi": "Xin lỗi. Từ lần sau tôi sẽ dùng ô kiểm tra."
      },
      {
        "jp": "責めるためではなく、同じことを防ぐために手順を見直しましょう。",
        "vi": "Hãy xem lại quy trình không phải để trách ai mà để tránh tái diễn."
      }
    ]
  }
]);

n1ReadingReviews.push(...[
  {
    "start": 4,
    "title": "Khi giao hàng đúng hạn không còn khả thi",
    "titleJp": "納期と安全性の間で",
    "passage": "主要な仕入先の工場が大雨で浸水したとの連絡を受け、ある製造会社では、翌週の生産計画を急いで見直すことになった。調達担当者の中には、すぐに代替品を発注すべきだと主張する者もいた。しかし、現場の在庫の把握なくしては、どの製品を優先するべきか決められない。会社はまず、各製造ラインから使用予定数と在庫数を集めた。\n\nその結果、今週の生産は続けられることが分かった。問題は翌週以降である。代替部品が見つかったものの、寸法が同じだからといって耐久性まで同じとは限らない。品質管理部は試験結果を踏まえて採用の可否を判断するとした。試験では低負荷の製品には適合したが、高負荷の製品には適合しなかった。\n\nそこで会社は、適合する製品から出荷する一方、残りについては出荷の延期を余儀なくされた。顧客には延期の理由と新たな見通しを説明した。短期的には損失が生じるが、品質を犠牲にして出荷すれば、その後の事故や信頼の低下につながりかねない。今回の判断は、単に納期を守ることではなく、納期と安全性を両立できる範囲を明確にするためのものだった。",
    "translationVi": "Khi nhận thông báo nhà máy của nhà cung cấp chính bị ngập do mưa lớn, một công ty sản xuất phải khẩn trương xem lại kế hoạch sản xuất tuần sau. Trong bộ phận thu mua, có người chủ trương đặt ngay linh kiện thay thế. Tuy nhiên, không nắm tồn kho hiện trường thì không thể quyết định ưu tiên sản phẩm nào. Công ty trước tiên thu thập số lượng dự kiến sử dụng và tồn kho từ từng dây chuyền.\n\nKết quả cho thấy vẫn tiếp tục sản xuất được trong tuần này. Vấn đề là từ tuần sau. Dù đã tìm được linh kiện thay thế, kích thước giống nhau không có nghĩa độ bền cũng giống nhau. Bộ phận quản lý chất lượng quyết định dựa vào kết quả thử nghiệm để xác định có sử dụng hay không. Thử nghiệm cho thấy linh kiện phù hợp với sản phẩm tải thấp nhưng không phù hợp với sản phẩm tải cao.\n\nVì thế, công ty xuất hàng trước đối với sản phẩm phù hợp, đồng thời buộc phải hoãn xuất những sản phẩm còn lại. Họ giải thích lý do hoãn và dự kiến mới cho khách. Trong ngắn hạn sẽ phát sinh tổn thất, nhưng nếu hy sinh chất lượng để xuất hàng thì có thể dẫn đến sự cố và suy giảm niềm tin sau đó. Quyết định lần này nhằm làm rõ phạm vi có thể cân bằng giữa thời hạn giao hàng và độ an toàn, chứ không chỉ nhằm giao đúng hạn.",
    "questions": [
      {
        "q": "会社が最初に在庫を確認したのはなぜか。",
        "questionVi": "Vì sao công ty kiểm tra tồn kho trước?",
        "evidenceJp": "現場の在庫の把握なくしては、どの製品を優先するべきか決められない。",
        "a": "生産を優先する製品を判断するため。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "代替部品を発注する時期を決めるため。",
            "vi": "Để quyết định thời điểm đặt linh kiện thay thế.",
            "explanationVi": "Thời điểm đặt hàng có thể là vấn đề liên quan, nhưng bài nêu trực tiếp mục đích kiểm kho là xác định sản phẩm ưu tiên."
          },
          {
            "jp": "生産を優先する製品を判断するため。",
            "vi": "Để xác định sản phẩm cần ưu tiên sản xuất.",
            "explanationVi": "Đây là điều kiện được nêu trực tiếp trong đoạn đầu."
          },
          {
            "jp": "今週の生産を全面的に中止するため。",
            "vi": "Để dừng toàn bộ sản xuất tuần này.",
            "explanationVi": "Kết quả cho thấy tuần này vẫn sản xuất được."
          },
          {
            "jp": "仕入先の被害の程度を調べるため。",
            "vi": "Để khảo sát mức thiệt hại của nhà cung cấp.",
            "explanationVi": "Việc kiểm kho thực hiện tại các dây chuyền của công ty."
          }
        ]
      },
      {
        "q": "代替部品について、試験から何が分かったか。",
        "questionVi": "Thử nghiệm cho biết điều gì về linh kiện thay thế?",
        "evidenceJp": "試験では低負荷の製品には適合したが、高負荷の製品には適合しなかった。",
        "a": "使用できる製品が限られていること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "高負荷の製品についても、寸法が合えば耐久性の不足を補えること。",
            "vi": "Đối với sản phẩm tải cao, kích thước phù hợp có thể bù cho độ bền còn thiếu.",
            "explanationVi": "Thử nghiệm xác định linh kiện không phù hợp với sản phẩm tải cao dù kích thước giống nhau."
          },
          {
            "jp": "寸法が従来の部品と異なること。",
            "vi": "Kích thước khác linh kiện cũ.",
            "explanationVi": "Kích thước giống nhau; vấn đề ở độ bền."
          },
          {
            "jp": "使用できる製品が限られていること。",
            "vi": "Chỉ dùng được cho một số loại sản phẩm.",
            "explanationVi": "Phù hợp với tải thấp nhưng không phù hợp tải cao."
          },
          {
            "jp": "耐久性の試験が不要なこと。",
            "vi": "Không cần thử độ bền.",
            "explanationVi": "Bài nhấn mạnh cần thử trước quyết định."
          }
        ]
      },
      {
        "q": "筆者が伝えたい会社の判断の意義は何か。",
        "questionVi": "Ý nghĩa quyết định của công ty mà tác giả muốn truyền đạt là gì?",
        "evidenceJp": "今回の判断は、単に納期を守ることではなく、納期と安全性を両立できる範囲を明確にするためのものだった。",
        "a": "安全性を保てる範囲で出荷し、難しい場合は延期すること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "一時的な損失を完全になくすこと。",
            "vi": "Loại bỏ hoàn toàn tổn thất tạm thời.",
            "explanationVi": "Bài thừa nhận tổn thất ngắn hạn."
          },
          {
            "jp": "安全性に問題があっても納期を優先すること。",
            "vi": "Ưu tiên hạn giao dù độ an toàn có vấn đề.",
            "explanationVi": "Trái với việc hoãn những sản phẩm không phù hợp."
          },
          {
            "jp": "代替部品の採用を次回以降に見送り、従来の部品による生産を優先すること。",
            "vi": "Hoãn áp dụng linh kiện thay thế đến lần sau và ưu tiên sản xuất bằng linh kiện cũ.",
            "explanationVi": "Công ty đã quyết định xuất trước sản phẩm sử dụng được linh kiện thay thế."
          },
          {
            "jp": "安全性を保てる範囲で出荷し、難しい場合は延期すること。",
            "vi": "Xuất hàng trong phạm vi bảo đảm an toàn, hoãn khi không đáp ứng được.",
            "explanationVi": "Phù hợp với lập luận cân bằng hạn giao và an toàn."
          }
        ]
      }
    ]
  },
  {
    "start": 7,
    "title": "Thông tin mới phải đến được với người cần",
    "titleJp": "必要な人に届く案内とは",
    "passage": "ある市は、外国人観光客向けの多言語案内サイトを運営してきた。閲覧状況と窓口への問い合わせを調べると、情報の需要は観光にとどまらず、医療や行政手続きにも及んでいた。長く住んでいる人でも、制度の変更を知らずに窓口を訪れる場合があることも分かった。\n\nそこで市は、利用者の実情に即して案内文を見直すことにした。例えば、提出書類を列挙するだけでなく、申請の手順に沿って説明を並べ替えた。ただし、期限や提出書類などの要件については、現行の規則に則して正確に示す方針だ。説明を簡単にすることは、必要な情報を省くこととは違う。\n\n改訂に伴い、市は今月を限りに旧版の冊子の配布を終了する。ウェブの情報は迅速に更新できるが、スマートフォンを利用しない住民もいるため、来月から新しい冊子を配布する。情報の更新方法を変える目的は紙をなくすことではない。媒体の違いにかかわらず、利用者が最新の情報を得られるようにすることが目的なのである。",
    "translationVi": "Một thành phố đã vận hành trang hướng dẫn đa ngôn ngữ dành cho khách du lịch nước ngoài. Khi khảo sát lượt xem và câu hỏi tại quầy, họ thấy nhu cầu thông tin không chỉ giới hạn ở du lịch mà còn bao gồm y tế và thủ tục hành chính. Họ cũng biết rằng ngay cả người sống lâu năm đôi khi đến quầy mà chưa biết quy định đã thay đổi.\n\nVì vậy, thành phố quyết định xem lại nội dung hướng dẫn sát với thực tế người dùng. Chẳng hạn, thay vì chỉ liệt kê giấy tờ cần nộp, họ sắp xếp phần giải thích theo trình tự làm hồ sơ. Tuy nhiên, về các yêu cầu như thời hạn và giấy tờ cần nộp, chính sách là trình bày chính xác theo quy định hiện hành. Giải thích đơn giản không có nghĩa bỏ thông tin cần thiết.\n\nCùng với việc sửa đổi, thành phố sẽ chấm dứt phát bản hướng dẫn cũ sau tháng này. Thông tin trên web có thể cập nhật nhanh, nhưng vì có cư dân không dùng điện thoại thông minh, từ tháng sau họ sẽ phát bản hướng dẫn mới. Mục đích thay đổi phương thức cập nhật không phải là bỏ giấy. Mục đích là để người dùng có được thông tin mới nhất bất kể phương tiện tiếp nhận.",
    "questions": [
      {
        "q": "調査によって明らかになったことは何か。",
        "questionVi": "Khảo sát làm rõ điều gì?",
        "evidenceJp": "情報の需要は観光にとどまらず、医療や行政手続きにも及んでいた。",
        "a": "観光以外の生活情報にも需要があること。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "観光以外の生活情報にも需要があること。",
            "vi": "Có nhu cầu về cả thông tin đời sống ngoài du lịch.",
            "explanationVi": "Đoạn đầu nêu rõ y tế và thủ tục hành chính."
          },
          {
            "jp": "外国人観光客の数が急に減ったこと。",
            "vi": "Số khách nước ngoài giảm đột ngột.",
            "explanationVi": "Bài không nói số khách giảm."
          },
          {
            "jp": "長期在住者からの問い合わせが観光客からの問い合わせより多いこと。",
            "vi": "Số lượt hỏi từ người cư trú lâu năm nhiều hơn từ khách du lịch.",
            "explanationVi": "Bài xác nhận nhu cầu thông tin đời sống nhưng không so sánh số lượt hỏi giữa hai nhóm."
          },
          {
            "jp": "ウェブでは医療情報を提供できないこと。",
            "vi": "Không thể cung cấp thông tin y tế qua web.",
            "explanationVi": "Không có hạn chế như vậy trong bài."
          }
        ]
      },
      {
        "q": "市は案内文の見直しで何を重視しているか。",
        "questionVi": "Thành phố chú trọng điều gì khi sửa hướng dẫn?",
        "evidenceJp": "説明を簡単にすることは、必要な情報を省くこととは違う。",
        "a": "分かりやすさと情報の正確さを両立すること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "すべての要件をできるだけ省略すること。",
            "vi": "Lược bỏ càng nhiều điều kiện càng tốt.",
            "explanationVi": "Trái với nguyên tắc giữ thông tin cần thiết."
          },
          {
            "jp": "規則に沿った表現を優先し、説明の順序は従来どおりにすること。",
            "vi": "Ưu tiên diễn đạt theo quy định và giữ nguyên thứ tự giải thích cũ.",
            "explanationVi": "Bài giữ chính xác các yêu cầu nhưng chủ động sắp xếp lại trình tự giải thích."
          },
          {
            "jp": "分かりやすさと情報の正確さを両立すること。",
            "vi": "Kết hợp dễ hiểu và chính xác.",
            "explanationVi": "Cách sắp xếp dựa thực tế, yêu cầu vẫn chính xác theo quy định."
          },
          {
            "jp": "質問の多い手続きだけを案内すること。",
            "vi": "Chỉ hướng dẫn những thủ tục hay được hỏi.",
            "explanationVi": "Bài không giới hạn như vậy."
          }
        ]
      },
      {
        "q": "冊子の配布について、本文の内容と合うものはどれか。",
        "questionVi": "Về việc phát sách hướng dẫn, điều nào khớp với bài?",
        "evidenceJp": "ウェブの情報は迅速に更新できるが、スマートフォンを利用しない住民もいるため、来月から新しい冊子を配布する。",
        "a": "旧版の配布を終了し、必要な人に新版を提供する。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "来月から紙の案内はすべて廃止される。",
            "vi": "Từ tháng sau bỏ mọi hướng dẫn giấy.",
            "explanationVi": "Chỉ ngừng phát bản cũ."
          },
          {
            "jp": "旧版の配布を終了し、必要な人に新版を提供する。",
            "vi": "Ngừng phát bản cũ và cung cấp bản mới cho người cần.",
            "explanationVi": "Đây chính là kế hoạch được nêu."
          },
          {
            "jp": "ウェブの情報が更新されるまで、旧版の冊子を引き続き配布する。",
            "vi": "Tiếp tục phát bản hướng dẫn cũ đến khi thông tin trên web được cập nhật.",
            "explanationVi": "Bài xác định ngừng bản cũ vào cuối tháng và phát bản mới từ tháng sau, không phụ thuộc thời điểm cập nhật web."
          },
          {
            "jp": "スマートフォン利用者だけが新版を受け取れる。",
            "vi": "Chỉ người dùng điện thoại mới nhận bản mới.",
            "explanationVi": "Mục tiêu là tiếp cận cả người không dùng điện thoại."
          }
        ]
      }
    ]
  },
  {
    "start": 10,
    "title": "Không chỉ là những bức ảnh cũ",
    "titleJp": "写真を展示するだけでは見えないもの",
    "passage": "市立博物館では、住民から寄贈された写真をデジタル化し、インターネットで公開してきた。遠方に住む人も資料を見られるようになった一方で、撮影場所や写真に写った建物の用途が不明なものが少なくなかった。\n\nそこで、駅前会場での展示を皮切りに、市内各地区で巡回展を開くことにした。地域の住民が会場で写真を見れば、博物館の職員だけでは得られない情報が寄せられるかもしれないと考えたからだ。会場の準備に際しては、展示台の高さから説明文の文字の大きさに至るまで、さまざまな来場者の意見を取り入れた。\n\n実際に展示を始めると、かつてその地域で働いた人々から、店の名前や通りの変化について多くの話が集まった。当時を知る人ならではの証言は貴重だが、記憶が常に正確であるとは限らない。博物館では、証言をそのまま事実として公開するのではなく、地図や新聞などと照合したうえで、確認できた情報と未確認の情報を区別して記録することにした。\n\n展示は資料を伝える場であると同時に、新たな資料を集める場にもなり得る。ただし、参加者の話を尊重することと、内容の正確さを検証することは両立させなければならない。",
    "translationVi": "Bảo tàng thành phố đã số hóa những bức ảnh do người dân hiến tặng và công bố trên mạng. Nhờ đó, người sống ở xa cũng có thể xem tư liệu; tuy nhiên, không ít bức ảnh chưa xác định được địa điểm chụp hoặc công dụng của các tòa nhà xuất hiện trong ảnh.\n\nVì vậy, bảo tàng quyết định bắt đầu bằng triển lãm trước ga rồi tổ chức triển lãm lưu động tại các khu vực trong thành phố. Họ cho rằng nếu người dân địa phương xem ảnh tại triển lãm thì có thể cung cấp những thông tin mà chỉ nhân viên bảo tàng không thể thu thập được. Khi chuẩn bị địa điểm, họ tiếp thu ý kiến từ nhiều đối tượng khách tham quan về mọi thứ, từ độ cao bục trưng bày đến cả cỡ chữ trong phần giải thích.\n\nKhi triển lãm bắt đầu, nhiều câu chuyện về tên cửa hàng và sự thay đổi của đường phố được thu thập từ những người từng làm việc tại khu vực. Lời kể riêng có của người am hiểu thời đó rất quý, nhưng ký ức không phải lúc nào cũng chính xác. Bảo tàng quyết định không công bố nguyên lời kể như sự thật mà đối chiếu với bản đồ, báo chí và phân biệt thông tin đã xác nhận với thông tin chưa xác nhận khi ghi chép.\n\nTriển lãm vừa là nơi truyền đạt tư liệu, vừa có thể là nơi thu thập tư liệu mới. Tuy nhiên, cần đồng thời tôn trọng lời kể của người tham gia và kiểm chứng tính chính xác của nội dung.",
    "questions": [
      {
        "q": "博物館が巡回展を計画した主な理由は何か。",
        "questionVi": "Lý do chính bảo tàng lên kế hoạch triển lãm lưu động là gì?",
        "evidenceJp": "地域の住民が会場で写真を見れば、博物館の職員だけでは得られない情報が寄せられるかもしれないと考えたからだ。",
        "a": "地域の住民から写真に関する新たな情報を得るため。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "インターネット上の資料をすべて非公開にするため。",
            "vi": "Để ngừng công bố toàn bộ tư liệu trên mạng.",
            "explanationVi": "Bài không nói dừng công bố trực tuyến."
          },
          {
            "jp": "公開済みの写真をより多くの住民に見てもらうこと自体を主な目的とするため。",
            "vi": "Vì mục đích chính là để nhiều cư dân xem những ảnh đã công bố.",
            "explanationVi": "Việc nhiều người xem ảnh có ích, nhưng mục đích trực tiếp nêu trong bài là thu thập thông tin mới từ cư dân."
          },
          {
            "jp": "地域の住民から写真に関する新たな情報を得るため。",
            "vi": "Để thu thập thông tin mới về ảnh từ người dân địa phương.",
            "explanationVi": "Đúng: thông tin của người dân bổ sung phần nhân viên bảo tàng chưa biết."
          },
          {
            "jp": "各地区で同じ建物を新たに建設するため。",
            "vi": "Để xây cùng một loại tòa nhà mới ở từng khu vực.",
            "explanationVi": "Việc xây dựng không phải mục đích của triển lãm."
          }
        ]
      },
      {
        "q": "筆者が最後に重視していることは何か。",
        "questionVi": "Điều tác giả nhấn mạnh ở cuối bài là gì?",
        "evidenceJp": "参加者の話を尊重することと、内容の正確さを検証することは両立させなければならない。",
        "a": "住民の話を尊重しながら、事実かどうかも確認すること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "住民の証言が一致した場合は、他の資料との照合を省いてもよいこと。",
            "vi": "Nếu lời kể của cư dân thống nhất thì có thể bỏ qua đối chiếu tài liệu khác.",
            "explanationVi": "Sự thống nhất của lời kể chưa bảo đảm độ chính xác; bài yêu cầu đối chiếu với bản đồ và báo chí."
          },
          {
            "jp": "住民の話を尊重しながら、事実かどうかも確認すること。",
            "vi": "Tôn trọng lời kể đồng thời xác minh sự thật.",
            "explanationVi": "Đúng: kết luận yêu cầu kết hợp hai việc."
          },
          {
            "jp": "未確認の情報は存在しなかったことにすること。",
            "vi": "Coi thông tin chưa xác nhận như chưa từng tồn tại.",
            "explanationVi": "Bảo tàng phân loại, không xóa bỏ thông tin."
          },
          {
            "jp": "新聞や地図だけを展示し、写真を使わないこと。",
            "vi": "Chỉ trưng bày báo và bản đồ, không dùng ảnh.",
            "explanationVi": "Báo và bản đồ là nguồn đối chiếu, không thay ảnh."
          }
        ]
      }
    ]
  },
  {
    "start": 13,
    "title": "Thông tin phải đến được người cần",
    "titleJp": "情報を届ける仕組みを考える",
    "passage": "台風による停電が長引いた際、ある自治会ではスマートフォンで復旧情報を配信していた。しかし、電池が切れた住民や、普段からインターネットを利用しない住民には、情報が届かないことが分かった。\n\n通信手段が限られる状況にあって、自治会は集会所の掲示板を再び活用することにした。給水場所などを掲示するとともに、情報がいつ更新されたかを明記した。古い紙を残したままにすれば、情報が増えてもかえって混乱を招くからだ。\n\nまた、支援物資の配送を担当する団体は、相次ぐ予定変更をものともせず調整を続けた。ただし、通行規制を無視するのではなく、道路管理者から情報を得て安全な経路を選んだ。各地区の担当者と到着時刻を共有し、物資を取りに来られない人への支援も検討した。\n\n今回の経験を経て、自治会は以前にもまして日頃の連絡体制を重視するようになった。情報を発信した回数や用意した物資の量は、活動の規模を示す一つの指標にすぎない。必要な人に実際に届いたかどうかを確かめてこそ、支援の改善につながるのである。",
    "translationVi": "Khi mất điện kéo dài do bão, một hội dân cư đã gửi thông tin khôi phục qua điện thoại thông minh. Tuy nhiên, họ nhận ra thông tin không đến được với người dân đã hết pin hoặc vốn không sử dụng Internet.\n\nTrong tình cảnh phương tiện liên lạc bị hạn chế, hội quyết định sử dụng lại bảng thông báo ở nhà sinh hoạt cộng đồng. Họ niêm yết địa điểm cấp nước và các thông tin khác, đồng thời ghi rõ thời điểm cập nhật. Bởi nếu để nguyên những tờ giấy cũ, dù thông tin nhiều hơn cũng có thể gây thêm nhầm lẫn.\n\nNgoài ra, nhóm phụ trách vận chuyển hàng hỗ trợ vẫn tiếp tục điều phối bất chấp lịch trình thay đổi liên tiếp. Tuy nhiên, họ không phớt lờ hạn chế lưu thông mà thu thập thông tin từ đơn vị quản lý đường và chọn tuyến an toàn. Họ chia sẻ giờ đến với người phụ trách từng khu vực và cân nhắc hỗ trợ cả những người không thể đến lấy vật tư.\n\nQua trải nghiệm lần này, hội dân cư coi trọng hệ thống liên lạc thường ngày hơn trước. Số lần phát thông tin và lượng vật tư chuẩn bị chỉ là một chỉ số thể hiện quy mô hoạt động. Chỉ khi xác minh xem hỗ trợ có thực sự đến được người cần hay không mới có thể cải thiện hoạt động hỗ trợ.",
    "questions": [
      {
        "q": "掲示板に更新時刻を明記したのはなぜか。",
        "questionVi": "Tại sao họ ghi rõ thời điểm cập nhật trên bảng?",
        "evidenceJp": "古い紙を残したままにすれば、情報が増えてもかえって混乱を招くからだ。",
        "a": "新旧の情報を混同するのを防ぐため。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "新旧の情報を混同するのを防ぐため。",
            "vi": "Để tránh nhầm thông tin mới với cũ.",
            "explanationVi": "Đúng: thời điểm cập nhật giúp phân biệt thông tin."
          },
          {
            "jp": "掲示した情報の利用頻度を時間帯別に把握するため。",
            "vi": "Để nắm tần suất sử dụng thông tin niêm yết theo khung giờ.",
            "explanationVi": "Thời điểm ghi trên bảng là lúc thông tin được cập nhật, không phải lúc người dân sử dụng."
          },
          {
            "jp": "スマートフォンを持つ人を優先するため。",
            "vi": "Để ưu tiên người có điện thoại thông minh.",
            "explanationVi": "Bảng được dùng để bổ sung cho người không thể nhận tin qua điện thoại."
          },
          {
            "jp": "道路の通行規制を解除するため。",
            "vi": "Để dỡ bỏ hạn chế giao thông.",
            "explanationVi": "Bảng thông báo không quyết định việc dỡ hạn chế."
          }
        ]
      },
      {
        "q": "本文の主張に最も合うものはどれか。",
        "questionVi": "Điều nào phù hợp nhất với quan điểm bài đọc?",
        "evidenceJp": "必要な人に実際に届いたかどうかを確かめてこそ、支援の改善につながるのである。",
        "a": "活動の量だけでなく、支援が必要な人に届いたかも確認すべきだ。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "支援物資の量を増やせば、配布方法を検討する必要はない。",
            "vi": "Chỉ cần tăng vật tư thì không cần xem xét cách phân phát.",
            "explanationVi": "Bài nhấn mạnh cả việc đưa vật tư đến người cần."
          },
          {
            "jp": "予定を守るためには、道路の規制を無視してもよい。",
            "vi": "Để giữ đúng lịch có thể bỏ qua hạn chế giao thông.",
            "explanationVi": "Trái với hành động chọn tuyến an toàn trong bài."
          },
          {
            "jp": "支援の規模を示す指標を増やせば、情報や物資の到達状況も把握できる。",
            "vi": "Nếu tăng các chỉ số về quy mô hỗ trợ thì cũng nắm được tình hình thông tin và vật tư đến nơi.",
            "explanationVi": "Chỉ số quy mô không đủ để biết hỗ trợ thực sự đến người cần; phải kiểm tra trực tiếp kết quả tiếp cận."
          },
          {
            "jp": "活動の量だけでなく、支援が必要な人に届いたかも確認すべきだ。",
            "vi": "Cần kiểm tra cả khối lượng hoạt động lẫn hỗ trợ có đến người cần không.",
            "explanationVi": "Đúng: đây là trọng tâm câu kết."
          }
        ]
      }
    ]
  },
  {
    "start": 16,
    "title": "Truyền nghề không chỉ là tạo ra sản phẩm",
    "titleJp": "完成品の向こうにある学び",
    "passage": "ある山間の町では、木工の職人が製品を作るかたわら、週末に体験教室を開いている。教室を始めた当初は、参加者をすぐに後継者として育てることは考えていなかった。まず、技術を身近に感じてもらうことが目的だったからである。\n\n近くの展示施設には、買い物や散歩がてら立ち寄る住民も多い。端材を使った作品に興味を持ち、教室に申し込む人が少しずつ増えた。そこで職人は、初めて参加する人でも取り組める小さな作品を用意した。\n\nところが、同じ手順を教えても、木材の性質によって仕上がりは異なる。参加者は削る方向を変えたり、道具の扱いを工夫したりしなければならない。この過程を見れば、職人が長い年月をかけて技術を習得してきたことは想像にかたくない。\n\n職人は、参加者が失敗した際にすぐ正解を教えるのではなく、なぜうまくいかなかったのかを一緒に考えるようにしている。完成品を持ち帰れることは参加者にとって楽しみの一つだが、教室の価値はそれだけではない。自分で状況を観察し、次に何を変えるべきか判断する経験こそ、技術の継承につながると考えているのだ。",
    "translationVi": "Tại một thị trấn miền núi, người thợ chế tác gỗ vừa duy trì công việc làm sản phẩm, vừa mở lớp trải nghiệm vào cuối tuần. Khi mới bắt đầu mở lớp, ông không nghĩ đến việc lập tức đào tạo người tham gia thành người kế nghiệp. Bởi mục đích trước hết là để họ cảm thấy kỹ thuật gần gũi hơn.\n\nTại cơ sở trưng bày gần đó, nhiều người dân nhân tiện mua sắm hay đi dạo ghé qua. Số người quan tâm đến tác phẩm từ gỗ thừa rồi đăng ký học tăng dần. Vì vậy, người thợ chuẩn bị những sản phẩm nhỏ mà ngay cả người lần đầu tham gia cũng có thể thực hiện.\n\nTuy nhiên, ngay cả khi dạy cùng một quy trình, kết quả hoàn thiện khác nhau tùy đặc tính của gỗ. Người tham gia phải thay đổi hướng gọt hoặc tìm cách sử dụng dụng cụ thích hợp. Nhìn quá trình ấy, không khó hình dung người thợ đã mất nhiều năm mới học thành thạo kỹ thuật.\n\nKhi người tham gia thất bại, người thợ không lập tức đưa đáp án đúng mà cùng họ suy nghĩ tại sao chưa thành công. Mang sản phẩm hoàn thiện về là một niềm vui của học viên, nhưng giá trị lớp học không chỉ có thế. Ông cho rằng chính trải nghiệm tự quan sát tình hình và phán đoán lần sau nên thay đổi gì mới dẫn tới việc kế thừa kỹ thuật.",
    "questions": [
      {
        "q": "職人が最初に教室を開いた目的は何か。",
        "questionVi": "Mục đích ban đầu khi người thợ mở lớp là gì?",
        "evidenceJp": "まず、技術を身近に感じてもらうことが目的だったからである。",
        "a": "住民が木工技術を身近に感じる機会を作ること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "木材ごとの加工方法を習得させ、製品を作れる人材を育成すること。",
            "vi": "Đào tạo người có thể làm sản phẩm bằng cách học gia công từng loại gỗ.",
            "explanationVi": "Mục tiêu ban đầu là giúp người tham gia thấy kỹ thuật gần gũi, không phải đào tạo nhân lực sản xuất ngay."
          },
          {
            "jp": "端材をすべて販売すること。",
            "vi": "Bán toàn bộ gỗ thừa.",
            "explanationVi": "Không có mục tiêu bán gỗ thừa."
          },
          {
            "jp": "住民が木工技術を身近に感じる機会を作ること。",
            "vi": "Tạo cơ hội để người dân cảm thấy kỹ thuật chế tác gỗ gần gũi hơn.",
            "explanationVi": "Đúng: mục đích trước hết được nêu trực tiếp."
          },
          {
            "jp": "週末だけ製品を作ること。",
            "vi": "Chỉ sản xuất sản phẩm vào cuối tuần.",
            "explanationVi": "Người thợ vẫn duy trì sản xuất song song với mở lớp."
          }
        ]
      },
      {
        "q": "職人が失敗の原因を参加者と一緒に考えるのはなぜか。",
        "questionVi": "Tại sao người thợ cùng người tham gia suy nghĩ nguyên nhân thất bại?",
        "evidenceJp": "自分で状況を観察し、次に何を変えるべきか判断する経験こそ、技術の継承につながると考えているのだ。",
        "a": "参加者自身が状況を見て判断する力を身につけるため。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "完成品を持ち帰らせないため。",
            "vi": "Để không cho họ mang sản phẩm về.",
            "explanationVi": "Mang sản phẩm về được coi là một niềm vui, không bị cấm."
          },
          {
            "jp": "参加者自身が状況を見て判断する力を身につけるため。",
            "vi": "Để học viên rèn khả năng tự quan sát và phán đoán.",
            "explanationVi": "Đúng: kinh nghiệm tự phán đoán là trọng tâm của truyền nghề."
          },
          {
            "jp": "参加者が木材の性質に左右されずに作業できるよう、手順を統一するため。",
            "vi": "Để thống nhất quy trình, giúp học viên làm việc không bị chi phối bởi đặc tính gỗ.",
            "explanationVi": "Bài nhấn mạnh điều chỉnh thao tác theo đặc tính gỗ, không loại bỏ sự khác biệt bằng một quy trình cố định."
          },
          {
            "jp": "正しい手順を教える必要がないと考えているため。",
            "vi": "Vì cho rằng không cần dạy quy trình đúng.",
            "explanationVi": "Ông vẫn dạy quy trình; chỉ không lập tức cung cấp đáp án khi có lỗi."
          }
        ]
      }
    ]
  },
  {
    "start": 19,
    "title": "Bảo tồn trước, công khai sau",
    "titleJp": "資料を残すことと公開すること",
    "passage": "合併後の市は、旧市街と山間部から大量の資料を引き継いだ。旧市街では目録が整備されているのにひきかえ、山間部には箱に入ったままの資料が多く、紙の劣化も進んでいる。寄贈者の名前が残っていない写真に至っては、撮影場所を特定できないものもあった。利用者数だけで予算を配分すれば、利用の少ない山間部の資料は後回しにされ、保存できるうちに手を打つ機会を失いかねない。\n\n一方、遠方に住む人からは、資料の閲覧はおろか、何が所蔵されているのかさえ確認できないという声が上がった。すべての資料を撮影して画像を公開する案も出たが、劣化した原本を扱うには慎重な作業が必要だ。撮影を急ぐことが保存にとって最善とは限らない。\n\nそこで市は、劣化の程度を基に保存処置の優先順位を決め、公開可能な資料の目録を順次掲載することにした。年代や撮影場所について確証がない場合は、不明であることを明記する。利用者は目録から問い合わせができ、市はその情報を今後の調査にも役立てられる。保存と公開を対立する目標と捉えるのではなく、それぞれの段階で可能なことを進めていくという考え方である。",
    "translationVi": "Sau khi sáp nhập, thành phố tiếp nhận rất nhiều tư liệu từ khu phố cũ và vùng núi. Trái với khu phố cũ đã có danh mục hoàn chỉnh, vùng núi còn nhiều tư liệu nằm nguyên trong thùng, giấy cũng đang xuống cấp. Riêng những ảnh không còn tên người hiến tặng thì có những bức không xác định được địa điểm chụp. Nếu chỉ căn cứ vào số người sử dụng để phân bổ ngân sách, tư liệu vùng núi ít người dùng sẽ bị xếp lại sau và có nguy cơ mất cơ hội xử lý khi còn có thể bảo tồn.\n\nMặt khác, người ở xa phản ánh rằng đừng nói tới xem tư liệu, ngay cả xác nhận có những tư liệu nào cũng không thể. Có đề xuất chụp tất cả tài liệu và công khai hình ảnh, nhưng xử lý bản gốc xuống cấp đòi hỏi thao tác thận trọng. Vội chụp ảnh chưa chắc tốt nhất cho việc bảo tồn.\n\nVì vậy, thành phố quyết định xác định thứ tự ưu tiên xử lý bảo quản dựa vào mức độ xuống cấp, đồng thời đăng dần danh mục các tư liệu có thể công khai. Khi chưa có bằng chứng chắc chắn về niên đại hoặc địa điểm chụp, sẽ ghi rõ là chưa xác định. Người dùng có thể liên hệ từ danh mục và thành phố có thể dùng thông tin đó cho việc khảo sát tiếp theo. Quan điểm là không coi bảo tồn và công khai như hai mục tiêu đối lập, mà thực hiện những việc có thể làm ở từng giai đoạn.",
    "questions": [
      {
        "q": "筆者が利用者数だけで予算を配分することを問題視するのはなぜか。",
        "questionVi": "Vì sao tác giả xem việc phân bổ ngân sách chỉ theo số người sử dụng là có vấn đề?",
        "evidenceJp": "利用者数だけで予算を配分すれば、利用の少ない山間部の資料は後回しにされ、保存できるうちに手を打つ機会を失いかねない。",
        "a": "利用が少なくても早急な保存処置が必要な資料があるから。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "旧市街の目録の精度が低いから。",
            "vi": "Vì danh mục khu phố cũ thiếu chính xác.",
            "explanationVi": "Bài không nhận định danh mục thiếu chính xác."
          },
          {
            "jp": "利用者数が少ない地域では、公開する資料の種類も限られているから。",
            "vi": "Vì ở vùng có ít người sử dụng, các loại tư liệu công khai cũng bị hạn chế.",
            "explanationVi": "Bài lo ngại nguy cơ mất tư liệu do xuống cấp, không kết luận rằng số loại tư liệu công khai ít."
          },
          {
            "jp": "利用が少なくても早急な保存処置が必要な資料があるから。",
            "vi": "Vì có tư liệu cần bảo quản gấp dù ít người sử dụng.",
            "explanationVi": "Đúng: tình trạng xuống cấp chứ không chỉ nhu cầu sử dụng quyết định mức độ khẩn cấp."
          },
          {
            "jp": "資料の公開には予算が全く要らないから。",
            "vi": "Vì công khai tư liệu hoàn toàn không cần ngân sách.",
            "explanationVi": "Bài không nói công khai miễn chi phí."
          }
        ]
      },
      {
        "q": "市の方針として最も適切なものはどれか。",
        "questionVi": "Phương án nào mô tả đúng nhất chủ trương của thành phố?",
        "evidenceJp": "劣化の程度を基に保存処置の優先順位を決め、公開可能な資料の目録を順次掲載することにした。",
        "a": "保存の優先順位を定めつつ、公開できる目録を段階的に提供する。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "すべての画像を公開してから保存処置を始める。",
            "vi": "Công khai toàn bộ hình ảnh rồi mới bảo quản.",
            "explanationVi": "Bài bác bỏ việc vội chụp tất cả trước."
          },
          {
            "jp": "保存の優先順位を定めつつ、公開できる目録を段階的に提供する。",
            "vi": "Xác định ưu tiên bảo tồn đồng thời cung cấp dần danh mục có thể công khai.",
            "explanationVi": "Đúng: cả hai mục tiêu được tiến hành theo từng giai đoạn phù hợp."
          },
          {
            "jp": "目録を充実させて利用者の要望を集め、その多さに応じて保存処置の順番を決める。",
            "vi": "Hoàn thiện danh mục, thu thập nhu cầu rồi quyết định thứ tự bảo quản theo số lượng yêu cầu.",
            "explanationVi": "Thành phố quyết định ưu tiên bảo quản căn cứ mức độ xuống cấp chứ không dựa vào số yêu cầu."
          },
          {
            "jp": "遠方の利用者からの問い合わせは調査に使わない。",
            "vi": "Không dùng liên hệ từ người ở xa cho khảo sát.",
            "explanationVi": "Ngược lại, thông tin đó có thể phục vụ khảo sát."
          }
        ]
      }
    ]
  },
  {
    "start": 22,
    "title": "Đổi kế hoạch cần có căn cứ",
    "titleJp": "計画変更と説明の責任",
    "passage": "老朽化した商店街の改修をめぐり、住民からは工事中の通行や営業への影響を心配する声が上がっていた。しかし事業者はそうした懸念をよそに着工日を発表した。商店会は改修の必要性を否定していたわけではない。工事の進め方について、着工前に協議する機会を求めていたのである。\n\nさらに、費用明細を調べると、当初の計画にない設備が追加されていた。安全対策にかこつけて別の工事を増やそうとしているのではないかという疑いも出た。ただし、設備の必要性は資料を見ただけでは判断できない。商店会は疑いを事実として公表するのではなく、専門家による評価と追加費用の根拠を求めた。\n\n説明がないまま計画が変更されていたことに、代表は不信感を禁じ得ないと述べた。事業者は追加分の承認をいったん撤回し、今後は変更理由や費用を事前に共有することにした。必要な改修を進めるためにも、住民が検討できるだけの情報を適切な時期に示すことが重要なのである。",
    "translationVi": "Liên quan tới việc cải tạo phố mua sắm xuống cấp, cư dân bày tỏ lo lắng về ảnh hưởng của thi công tới giao thông và kinh doanh. Tuy nhiên, chủ dự án công bố ngày khởi công bất chấp những lo ngại đó. Hiệp hội tiểu thương không phủ nhận sự cần thiết của cải tạo. Họ yêu cầu cơ hội thảo luận cách tiến hành thi công trước khi khởi công.\n\nHơn nữa, khi kiểm tra bảng chi tiết chi phí, họ thấy có thiết bị bổ sung ngoài kế hoạch ban đầu. Xuất hiện nghi vấn rằng chủ dự án đang lấy cớ an toàn để tăng công việc khác. Tuy nhiên, chỉ xem tài liệu chưa thể đánh giá tính cần thiết của thiết bị. Thay vì công bố nghi vấn như sự thật, hiệp hội yêu cầu đánh giá của chuyên gia và căn cứ chi phí phát sinh.\n\nĐại diện hiệp hội cho biết không thể không cảm thấy mất lòng tin vì kế hoạch đã thay đổi mà không giải thích. Chủ dự án tạm rút lại phê duyệt phần bổ sung, quyết định từ nay chia sẻ trước lý do thay đổi và chi phí. Chính để tiến hành việc cải tạo cần thiết, việc cung cấp đúng lúc đủ thông tin cho cư dân xem xét là quan trọng.",
    "questions": [
      {
        "q": "商店会が専門家による評価を求めた理由は何か。",
        "questionVi": "Vì sao hiệp hội yêu cầu chuyên gia đánh giá?",
        "evidenceJp": "ただし、設備の必要性は資料を見ただけでは判断できない。",
        "a": "追加設備の必要性を根拠に基づいて判断するため。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "改修工事そのものを中止させるため。",
            "vi": "Để buộc dừng toàn bộ công trình cải tạo.",
            "explanationVi": "Hiệp hội không phủ nhận sự cần thiết của cải tạo."
          },
          {
            "jp": "追加設備が計画外であることを示せば、費用の妥当性も判断できると考えたため。",
            "vi": "Vì cho rằng chỉ cần chỉ ra thiết bị ngoài kế hoạch là có thể đánh giá chi phí hợp lý hay không.",
            "explanationVi": "Hiệp hội chưa thể xác định tính cần thiết chỉ từ tài liệu; họ yêu cầu đánh giá chuyên môn và căn cứ chi phí."
          },
          {
            "jp": "費用をすべて住民が負担すると決まったため。",
            "vi": "Vì đã quyết định cư dân chịu toàn bộ chi phí.",
            "explanationVi": "Bài không nói điều này."
          },
          {
            "jp": "追加設備の必要性を根拠に基づいて判断するため。",
            "vi": "Để đánh giá tính cần thiết của thiết bị bổ sung dựa trên căn cứ.",
            "explanationVi": "Đúng: không kết luận chỉ dựa vào nghi vấn hay tài liệu hiện có."
          }
        ]
      },
      {
        "q": "文章全体の主張に最も合うものはどれか。",
        "questionVi": "Nhận định nào phù hợp nhất với lập luận toàn bài?",
        "evidenceJp": "必要な改修を進めるためにも、住民が検討できるだけの情報を適切な時期に示すことが重要なのである。",
        "a": "工事を進めるには、変更の根拠を事前に示し、関係者が検討できるようにする必要がある。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "工事を進めるには、変更の根拠を事前に示し、関係者が検討できるようにする必要がある。",
            "vi": "Để tiến hành công trình, cần trình căn cứ thay đổi trước và tạo điều kiện cho các bên xem xét.",
            "explanationVi": "Đúng: thông tin và cơ hội thảo luận giúp tiến hành cải tạo cần thiết."
          },
          {
            "jp": "住民の不安がある限り、必要な工事も一切行うべきではない。",
            "vi": "Chừng nào cư dân còn lo, không nên thực hiện bất kỳ công trình cần thiết nào.",
            "explanationVi": "Bài không yêu cầu dừng mọi công trình."
          },
          {
            "jp": "専門家の評価があれば住民への説明は不要である。",
            "vi": "Có đánh giá chuyên gia thì không cần giải thích với cư dân.",
            "explanationVi": "Đánh giá không thay thế chia sẻ thông tin với cư dân."
          },
          {
            "jp": "追加工事の必要性が専門家によって確認されれば、変更の説明は着工後でも構わない。",
            "vi": "Nếu chuyên gia xác nhận cần thi công bổ sung thì có thể giải thích thay đổi sau khi khởi công.",
            "explanationVi": "Bài nhấn mạnh thông tin phải được cung cấp đúng lúc để cư dân xem xét trước khi thực hiện."
          }
        ]
      }
    ]
  },
  {
    "start": 25,
    "title": "Kiểm chứng không có ngoại lệ",
    "titleJp": "確認に例外を設けない理由",
    "passage": "ある研究所では、報告書を公開する前に、著者とは別の職員が計算と出典を確認する。長年の実績を持つ研究者といえども、この手順を免れることはできない。研究内容に精通している人ほど、自分にとって当然の前提を読者も共有していると思い込み、説明を省くことがあるからだ。確認の目的は、著者の能力を評価することではなく、読者が示された根拠をたどれるようにすることにある。\n\nある報告書の公開直前、若手職員が集計方法について疑問を呈した。日程を守ることを優先すべきだという意見も出たが、所長は、責任者たるもの、指摘の内容を確かめずに退けてはならないと判断した。公開を延期し、集計の過程を調べたところ、対象とする期間の異なる二つの数値が比較されていることが判明した。\n\n問題は報告書を訂正すれば解消すると思われた。しかし、同じ数値を含む資料がすでに関係機関に配布されていた。研究所は配布先に経緯を説明せずにはすまなかった。ウェブ上の資料の差し替えに加え、訂正前後の数値と訂正理由を一覧にして送付し、受領を確認した。今後は配布履歴も記録することにした。研究の信頼性は、誤りを一切起こさないという約束ではなく、誤りを発見し、影響の及ぶ範囲を把握して訂正できる仕組みによって支えられるのである。",
    "translationVi": "Tại một viện nghiên cứu, trước khi công bố báo cáo, nhân viên khác với tác giả sẽ kiểm tra phép tính và nguồn trích dẫn. Ngay cả nhà nghiên cứu có nhiều năm thành tích cũng không được miễn quy trình này. Vì người càng am hiểu nội dung nghiên cứu càng có thể mặc nhiên cho rằng độc giả cũng biết những tiền đề hiển nhiên đối với mình, rồi lược bỏ giải thích. Mục đích kiểm tra không phải đánh giá năng lực tác giả mà giúp độc giả lần theo các căn cứ đã nêu.\n\nNgay trước khi công bố một báo cáo, một nhân viên trẻ nêu nghi vấn về cách tổng hợp. Cũng có ý kiến nên ưu tiên giữ đúng lịch, nhưng viện trưởng nhận định với tư cách người chịu trách nhiệm, không được bác bỏ ý kiến khi chưa xác minh nội dung. Sau khi hoãn công bố và kiểm tra quá trình tổng hợp, họ phát hiện hai số liệu thuộc các khoảng thời gian khác nhau đã được đem so sánh.\n\nTưởng rằng đính chính báo cáo là giải quyết xong vấn đề. Tuy nhiên, tài liệu chứa cùng số liệu đã được phân phát cho các cơ quan liên quan. Viện không thể không giải thích quá trình sự việc với nơi nhận. Ngoài thay tài liệu trên web, họ gửi danh sách số liệu trước và sau đính chính cùng lý do, rồi xác nhận nơi nhận đã nhận được. Từ nay viện cũng quyết định lưu lịch sử phân phát. Độ tin cậy của nghiên cứu không được bảo đảm bằng lời hứa không bao giờ sai, mà bằng cơ chế phát hiện sai sót, xác định phạm vi ảnh hưởng và có thể đính chính.",
    "questions": [
      {
        "q": "研究者の実績にかかわらず確認を行う理由は何か。",
        "questionVi": "Vì sao phải kiểm tra bất kể thành tích của nhà nghiên cứu?",
        "evidenceJp": "研究内容に精通している人ほど、自分にとって当然の前提を読者も共有していると思い込み、説明を省くことがあるからだ。",
        "a": "専門家にも説明の前提を省く可能性があり、読者が根拠を確認できるようにする必要があるから。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "経験豊富な研究者の報告書ほど、計算の誤りが発見されにくいから。",
            "vi": "Vì báo cáo của nhà nghiên cứu nhiều kinh nghiệm càng khó phát hiện lỗi tính toán.",
            "explanationVi": "Bài nêu nguy cơ lược bỏ tiền đề hiển nhiên đối với chuyên gia, không so sánh mức khó phát hiện lỗi tính toán theo kinh nghiệm."
          },
          {
            "jp": "専門家にも説明の前提を省く可能性があり、読者が根拠を確認できるようにする必要があるから。",
            "vi": "Vì chuyên gia cũng có thể lược bỏ tiền đề, và cần bảo đảm độc giả có thể kiểm tra căn cứ.",
            "explanationVi": "Đúng: kiểm tra nhằm bảo đảm căn cứ có thể truy vết, không đánh giá chức danh."
          },
          {
            "jp": "若手職員の計算能力を評価するため。",
            "vi": "Để đánh giá năng lực tính toán của nhân viên trẻ.",
            "explanationVi": "Mục đích được nêu rõ không phải đánh giá năng lực."
          },
          {
            "jp": "すべての報告書を同じ日に公開するため。",
            "vi": "Để mọi báo cáo được công bố cùng ngày.",
            "explanationVi": "Không liên quan mục đích kiểm chứng."
          }
        ]
      },
      {
        "q": "筆者が研究の信頼性を支えるものとして重視しているのは何か。",
        "questionVi": "Tác giả coi điều gì là nền tảng bảo đảm độ tin cậy của nghiên cứu?",
        "evidenceJp": "研究の信頼性は、誤りを一切起こさないという約束ではなく、誤りを発見し、影響の及ぶ範囲を把握して訂正できる仕組みによって支えられるのである。",
        "a": "誤りを発見し、影響を受けた人にも訂正を伝えられる体制を整えること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "誤りがある場合でも公開日を守ること。",
            "vi": "Giữ ngày công bố dù có sai sót.",
            "explanationVi": "Viện đã hoãn công bố để kiểm tra."
          },
          {
            "jp": "公開前の確認を徹底し、誤りが見つかった場合は公開資料を最新版に統一すること。",
            "vi": "Kiểm tra kỹ trước công bố và thống nhất tài liệu công khai về bản mới nhất khi phát hiện sai sót.",
            "explanationVi": "Chỉ cập nhật tài liệu công khai chưa đủ; cần xác định phạm vi ảnh hưởng và báo đính chính cho nơi đã nhận."
          },
          {
            "jp": "経験豊富な研究者だけに判断を任せること。",
            "vi": "Chỉ giao phán đoán cho nhà nghiên cứu giàu kinh nghiệm.",
            "explanationVi": "Trái với nguyên tắc kiểm tra độc lập."
          },
          {
            "jp": "誤りを発見し、影響を受けた人にも訂正を伝えられる体制を整えること。",
            "vi": "Xây dựng cơ chế phát hiện sai sót và truyền đạt đính chính tới những người bị ảnh hưởng.",
            "explanationVi": "Đúng: phù hợp cả việc kiểm tra trước công bố và xử lý tài liệu đã phát."
          }
        ]
      }
    ]
  },
  {
    "start": 28,
    "title": "Dịch vụ vận tải và cơ hội tiếp cận",
    "titleJp": "便数だけでは測れない移動の機会",
    "passage": "市のバス路線では、朝の便に乗客が集中する一方、昼間には乗客が数人しかいない便もあった。効率を考えれば朝の便を増やし、昼間の便を減らす案は合理的に見える。しかし、通勤者であれ高齢者であれ、必要な時間に目的地へ行けることが生活の基盤となる。昼間の少ない乗客の中には、ほかの交通手段を持たない通院者もいた。\n\n市は路線変更案への意見をウェブで募集した。当初は回答件数を地域ごとに集計する予定だったが、インターネットを利用できない人の声が反映されにくいという指摘が出た。そこで、電話なり窓口なり、本人が使いやすい方法で意見を受け付けることにした。回答の多さだけで需要を比較せず、利用できなくなった場合の代替手段も尋ねた。\n\n運行会社は利用者あっての路線であることを認めつつ、従来の大型車を全便で維持することには難色を示した。市は乗降のしやすさを損なわないことを条件に、昼間の一部を小型車で運行する試行を提案した。評価には費用や乗客数だけでなく、通院に必要な移動が確保できたかという観点も加える。サービスの形を維持することと、そのサービスが果たしてきた役割を維持することは、必ずしも同じではないのである。",
    "translationVi": "Trên các tuyến xe buýt thành phố, hành khách tập trung vào chuyến sáng, còn ban ngày có chuyến chỉ vài người. Xét hiệu quả, phương án tăng chuyến sáng và giảm chuyến ban ngày có vẻ hợp lý. Tuy nhiên, dù là người đi làm hay người cao tuổi, tới được điểm đến vào thời gian cần thiết là nền tảng của cuộc sống. Trong số ít hành khách ban ngày có cả người đi khám không có phương tiện khác.\n\nThành phố thu thập ý kiến về phương án đổi tuyến trên web. Ban đầu dự định tổng hợp số phản hồi theo khu vực, nhưng có ý kiến rằng tiếng nói của người không dùng internet khó được phản ánh. Vì vậy thành phố quyết định tiếp nhận ý kiến bằng phương thức thuận tiện cho từng người như điện thoại hoặc quầy tiếp nhận. Không chỉ so nhu cầu bằng số phản hồi, họ còn hỏi về phương tiện thay thế nếu không thể sử dụng tuyến xe.\n\nCông ty vận hành thừa nhận có người sử dụng mới có tuyến xe, đồng thời tỏ ra khó chấp nhận việc duy trì xe lớn như trước cho tất cả chuyến. Thành phố đề xuất thử dùng xe nhỏ cho một số chuyến ban ngày với điều kiện không làm giảm sự thuận tiện khi lên xuống xe. Đánh giá sẽ bổ sung góc nhìn liệu đã bảo đảm việc di chuyển cần thiết để đi khám hay chưa, chứ không chỉ chi phí và số khách. Duy trì hình thức dịch vụ không nhất thiết giống với duy trì vai trò mà dịch vụ ấy đã đảm nhiệm.",
    "questions": [
      {
        "q": "市が代替手段についても尋ねたのはなぜか。",
        "questionVi": "Vì sao thành phố còn hỏi về phương tiện thay thế?",
        "evidenceJp": "回答の多さだけで需要を比較せず、利用できなくなった場合の代替手段も尋ねた。",
        "a": "少数の利用者でも、その便を失うと生活への影響が大きい場合があるから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "少数の利用者でも、その便を失うと生活への影響が大きい場合があるから。",
            "vi": "Vì dù ít người sử dụng, mất chuyến đó có thể ảnh hưởng lớn tới cuộc sống.",
            "explanationVi": "Đúng: người không có phương tiện khác vẫn có nhu cầu thiết yếu."
          },
          {
            "jp": "昼間の便の利用者は全員自家用車を持っているから。",
            "vi": "Vì toàn bộ hành khách ban ngày đều có xe riêng.",
            "explanationVi": "Bài nêu trường hợp không có phương tiện khác."
          },
          {
            "jp": "ウェブの回答件数を減らすため。",
            "vi": "Để giảm số phản hồi trên web.",
            "explanationVi": "Mục tiêu là thu nhận nhu cầu, không giảm phản hồi."
          },
          {
            "jp": "代替手段を持つ人と持たない人で、利用希望の件数を別々に集計するため。",
            "vi": "Để thống kê riêng số nguyện vọng sử dụng giữa người có và không có phương tiện thay thế.",
            "explanationVi": "Việc phân nhóm có thể hữu ích, nhưng mục đích được nêu là đánh giá tác động thực tế khi mất chuyến xe, không phải cách phân loại số phản hồi."
          }
        ]
      },
      {
        "q": "最後の一文が表している考え方として適切なのはどれか。",
        "questionVi": "Cách hiểu nào đúng với câu cuối bài?",
        "evidenceJp": "サービスの形を維持することと、そのサービスが果たしてきた役割を維持することは、必ずしも同じではないのである。",
        "a": "運行の方法を変更しても、必要な移動の機会を確保できる可能性がある。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "従来の運行方法を維持することが、通院に必要な移動の機会を守る上で欠かせない。",
            "vi": "Giữ cách vận hành cũ là điều không thể thiếu để bảo đảm cơ hội đi khám.",
            "explanationVi": "Bài phân biệt hình thức dịch vụ với chức năng và cho phép thay cách vận hành nếu chức năng được giữ."
          },
          {
            "jp": "費用が下がれば通院への影響を考える必要はない。",
            "vi": "Nếu chi phí giảm thì không cần xét ảnh hưởng tới việc đi khám.",
            "explanationVi": "Trái với tiêu chí đánh giá bổ sung."
          },
          {
            "jp": "運行の方法を変更しても、必要な移動の機会を確保できる可能性がある。",
            "vi": "Dù đổi cách vận hành, vẫn có khả năng bảo đảm cơ hội di chuyển cần thiết.",
            "explanationVi": "Đúng: hình thức có thể đổi nếu chức năng thiết yếu vẫn được duy trì."
          },
          {
            "jp": "乗客数が少ない便はサービスとしての役割を持たない。",
            "vi": "Chuyến ít khách không có vai trò dịch vụ.",
            "explanationVi": "Bài bác bỏ cách đánh giá chỉ dựa trên số khách."
          }
        ]
      }
    ]
  },
  {
    "start": 31,
    "title": "Thuộc quy trình chưa chắc đã hiểu",
    "titleJp": "手順を覚えることと理解すること",
    "passage": "ある会社の新人研修では、実技の前に手順書を配り、その内容を確認する試験を行っていた。試験の成績は良好だったため、担当者は実習も順調に進むと思っていた。ところが、休憩中に参加者の会話を聞くともなく聞いていたところ、手順は覚えたものの、途中で条件が変わったときにどう判断すればよいか分からないという声が聞こえた。\n\n担当者は匿名の質問用紙を配った。専門用語の意味を尋ねる質問が中心かと思いきや、なぜこの順番で作業するのか、どの条件なら作業を中止すべきなのか、といった質問が多かった。従来の試験は手順を再現できるかを測っていたが、判断の根拠を理解しているかまでは十分に測れていなかったのである。\n\nそこで担当者は、各手順の目的と注意点を説明し、作業を実演して、参加者がそれを自分なりの方法で整理する時間を設けた。図を描く人も、先輩に説明して確認する人もいた。ただし、方法を自由にすることは、到達すべき基準を人によって変えることではない。最後の実技では、全員に同じ判断基準が適用された。学習過程の多様性を認めることと、仕事の質を保証する共通基準を維持することは両立し得る。担当者が改めたのは、基準そのものではなく、そこに至るまでの支援の仕方だった。",
    "translationVi": "Trong chương trình đào tạo nhân viên mới của một công ty, trước khi thực hành, họ phát tài liệu quy trình và kiểm tra nội dung ấy. Vì điểm kiểm tra tốt, người phụ trách nghĩ thực hành cũng sẽ thuận lợi. Tuy nhiên, lúc nghỉ, khi tình cờ nghe loáng thoáng cuộc trò chuyện của người tham gia, anh nghe có ý kiến rằng tuy đã thuộc quy trình nhưng không biết phải phán đoán thế nào khi điều kiện thay đổi giữa chừng.\n\nNgười phụ trách phát phiếu câu hỏi ẩn danh. Cứ tưởng câu hỏi chủ yếu về nghĩa thuật ngữ chuyên môn, ai ngờ nhiều câu hỏi về lý do phải làm theo thứ tự này và điều kiện nào thì phải dừng công việc. Bài kiểm tra trước đây đo khả năng tái hiện quy trình, nhưng chưa đo đầy đủ việc người học có hiểu căn cứ phán đoán không.\n\nVì vậy người phụ trách giải thích mục đích và điểm cần chú ý ở từng bước rồi làm mẫu thao tác, bố trí thời gian cho người tham gia tổng hợp theo cách riêng. Có người vẽ sơ đồ, có người giải thích cho đàn anh để xác nhận. Tuy nhiên, cho tự chọn phương pháp không có nghĩa thay đổi tiêu chuẩn cần đạt theo từng người. Trong phần thực hành cuối, mọi người được áp dụng cùng tiêu chí phán đoán. Chấp nhận sự đa dạng của quá trình học và duy trì tiêu chuẩn chung bảo đảm chất lượng công việc có thể cùng tồn tại. Điều người phụ trách thay đổi không phải bản thân tiêu chuẩn, mà là cách hỗ trợ để đạt tới đó.",
    "questions": [
      {
        "q": "従来の試験では十分に把握できなかったことは何か。",
        "questionVi": "Bài kiểm tra trước đây chưa nắm bắt đầy đủ điều gì?",
        "evidenceJp": "従来の試験は手順を再現できるかを測っていたが、判断の根拠を理解しているかまでは十分に測れていなかったのである。",
        "a": "参加者が条件の変化に応じて判断する根拠を理解しているかどうか。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "参加者が手順書を受け取ったかどうか。",
            "vi": "Người tham gia đã nhận tài liệu quy trình hay chưa.",
            "explanationVi": "Bài không đặt vấn đề phát tài liệu."
          },
          {
            "jp": "参加者が手順書の内容を正しい順番で再現できるかどうか。",
            "vi": "Người tham gia có thể tái hiện nội dung quy trình đúng thứ tự hay không.",
            "explanationVi": "Bài kiểm tra cũ đã đo khả năng tái hiện quy trình; điều chưa đo được là căn cứ phán đoán khi điều kiện thay đổi."
          },
          {
            "jp": "参加者が条件の変化に応じて判断する根拠を理解しているかどうか。",
            "vi": "Người tham gia có hiểu căn cứ để phán đoán khi điều kiện thay đổi không.",
            "explanationVi": "Đúng: sự khác biệt giữa nhớ quy trình và hiểu cơ sở quyết định."
          },
          {
            "jp": "参加者が休憩時間に誰と話しているか。",
            "vi": "Người tham gia nói chuyện với ai lúc nghỉ.",
            "explanationVi": "Không phải mục tiêu đánh giá đào tạo."
          }
        ]
      },
      {
        "q": "担当者が変更した研修の方針として最も適切なのはどれか。",
        "questionVi": "Phương án nào mô tả đúng nhất thay đổi trong đào tạo?",
        "evidenceJp": "担当者が改めたのは、基準そのものではなく、そこに至るまでの支援の仕方だった。",
        "a": "共通の到達基準を維持しながら、理解に至る学習方法を選べるようにする。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "学習方法は統一した上で、参加者の理解度に応じて実技の評価方法を変える。",
            "vi": "Thống nhất cách học rồi đổi phương pháp đánh giá thực hành tùy mức độ hiểu của học viên.",
            "explanationVi": "Bài làm ngược lại: đa dạng cách học, giữ tiêu chí đánh giá chung."
          },
          {
            "jp": "共通の到達基準を維持しながら、理解に至る学習方法を選べるようにする。",
            "vi": "Giữ tiêu chuẩn cần đạt chung đồng thời cho chọn cách học để hiểu.",
            "explanationVi": "Đúng: đa dạng cách hỗ trợ nhưng cùng mục tiêu và đánh giá."
          },
          {
            "jp": "質問を禁止し、手順の暗記に時間をかける。",
            "vi": "Cấm câu hỏi và dành thời gian học thuộc quy trình.",
            "explanationVi": "Trái với việc mở cơ hội đặt câu hỏi."
          },
          {
            "jp": "実技を廃止し、匿名の質問用紙だけで評価する。",
            "vi": "Bỏ thực hành, chỉ đánh giá bằng phiếu câu hỏi ẩn danh.",
            "explanationVi": "Bài vẫn có đánh giá thực hành cuối."
          }
        ]
      }
    ]
  },
  {
    "start": 34,
    "title": "Từ hồ sơ đến tư liệu có thể kiểm chứng",
    "titleJp": "資料を公開するまで",
    "passage": "ある資料館は、市民から寄贈された写真をデジタル化している。写真には撮影年が分からないものが少なくない。職員は地図や新聞との照合を経て、判明した年代を目録に記載した。しかし、確証がない場合には推定と明記し、後から修正できるようにした。\n\n写真からは読み取れない出来事について、当時を知る住民にも話を聞いた。同じ出来事について異なる証言が得られることもあった。信頼に足る資料とするには、証言が一致しないという事実も記録する必要がある。都合のよい証言だけを残せば、後の研究者は別の可能性を検討できなくなるからだ。\n\n資料館は今月末をもって旧式の閲覧申請の受付を終了する。新しい仕組みでは、写真の画像だけでなく、年代の根拠や情報の更新履歴も確認できる。ただし、デジタル化は利用者全員が端末を持つことを前提としてはならない。従来の窓口でも職員が新しい目録の閲覧を手伝うという。情報を公開することと、情報を検証できる形で届けることは、必ずしも同じではないのである。",
    "translationVi": "Một nhà tư liệu đang số hóa các bức ảnh do người dân hiến tặng. Không ít ảnh không rõ năm chụp. Sau khi đối chiếu bản đồ và báo chí, nhân viên ghi những niên đại đã xác định được vào danh mục. Tuy nhiên, nếu chưa có bằng chứng xác thực, họ ghi rõ là ước đoán để có thể sửa về sau.\n\nVề các sự kiện không thể đọc ra từ ảnh, họ cũng hỏi những cư dân biết thời kỳ đó. Có khi thu được lời chứng khác nhau về cùng một sự kiện. Để trở thành tư liệu đáng tin, cần ghi lại cả sự thật rằng các lời chứng không thống nhất. Bởi nếu chỉ giữ những lời chứng thuận tiện cho mình, các nhà nghiên cứu sau này sẽ không thể xem xét khả năng khác.\n\nNhà tư liệu kết thúc tiếp nhận đăng ký tra cứu theo hệ thống cũ vào cuối tháng này. Với hệ thống mới, người dùng có thể kiểm tra không chỉ ảnh mà cả căn cứ xác định niên đại và lịch sử cập nhật thông tin. Tuy nhiên, số hóa không được lấy việc mọi người dùng đều có thiết bị làm tiền đề. Tại quầy truyền thống, nhân viên vẫn sẽ hỗ trợ xem danh mục mới. Công khai thông tin và đưa thông tin đến người dùng dưới dạng có thể kiểm chứng không nhất thiết là cùng một việc.",
    "questions": [
      {
        "q": "証言が一致しない場合も記録する理由は何か。",
        "questionVi": "Vì sao vẫn ghi lại trường hợp lời chứng không thống nhất?",
        "evidenceJp": "都合のよい証言だけを残せば、後の研究者は別の可能性を検討できなくなるからだ。",
        "a": "後の研究者が別の解釈や可能性を検討できるようにするため。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "証言の一致する部分を先に確定し、年代が不明な資料を公開するため。",
            "vi": "Để xác định trước phần lời kể thống nhất và công khai tư liệu chưa rõ niên đại.",
            "explanationVi": "Lý do giữ lời kể khác nhau là giúp người nghiên cứu sau xem xét các khả năng khác, không phải thúc đẩy công khai."
          },
          {
            "jp": "写真の撮影者を必ず特定できるから。",
            "vi": "Vì chắc chắn xác định được người chụp ảnh.",
            "explanationVi": "Không phải mục đích được nêu."
          },
          {
            "jp": "後の研究者が別の解釈や可能性を検討できるようにするため。",
            "vi": "Để nhà nghiên cứu sau này có thể xem xét cách giải thích hoặc khả năng khác.",
            "explanationVi": "Đúng, giữ chứng cứ khác biệt để kiểm chứng."
          },
          {
            "jp": "証言を使わずに歴史をまとめるため。",
            "vi": "Để tổng hợp lịch sử mà không dùng lời chứng.",
            "explanationVi": "Bài vẫn thu thập và sử dụng lời chứng."
          }
        ]
      },
      {
        "q": "新しい仕組みについて筆者が重視している点は何か。",
        "questionVi": "Tác giả coi trọng điểm nào ở hệ thống mới?",
        "evidenceJp": "情報を公開することと、情報を検証できる形で届けることは、必ずしも同じではないのである。",
        "a": "根拠や更新履歴を確認でき、端末のない利用者にも情報が届くようにすること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "窓口をなくしてすべての申請をオンラインにすること。",
            "vi": "Bỏ quầy và đưa mọi đăng ký lên mạng.",
            "explanationVi": "Trái với việc duy trì hỗ trợ tại quầy."
          },
          {
            "jp": "根拠や更新履歴を確認でき、端末のない利用者にも情報が届くようにすること。",
            "vi": "Bảo đảm có thể xem căn cứ, lịch sử cập nhật và thông tin đến cả người không có thiết bị.",
            "explanationVi": "Đúng, kết hợp khả năng kiểm chứng và tiếp cận."
          },
          {
            "jp": "画像と年代を一元的に公開し、情報の修正は職員だけが確認できるようにすること。",
            "vi": "Công bố tập trung ảnh và niên đại, nhưng chỉ để nhân viên xem các chỉnh sửa thông tin.",
            "explanationVi": "Hệ thống mới cho người dùng kiểm tra cả căn cứ và lịch sử cập nhật; không giới hạn việc xem chỉnh sửa cho nhân viên."
          },
          {
            "jp": "不確かな年代をすべて確定情報に変えること。",
            "vi": "Biến tất cả niên đại chưa chắc chắn thành thông tin xác định.",
            "explanationVi": "Bài yêu cầu ghi rõ ước đoán."
          }
        ]
      }
    ]
  },
  {
    "start": 37,
    "title": "Thay đổi lịch mà không đánh mất mục tiêu",
    "titleJp": "予定の変更と調査の目的",
    "passage": "ある調査チームが山間部の集落を訪れることになった。天候によって交通機関が運休する可能性もあるため、代替手段を調べておくに越したことはない。とはいえ、どのような状況でも予定どおりに現地へ向かうことを目標にしてしまえば、安全を損なうおそれがある。\n\n訪問当日、大雨警報が出たうえ、現地から道路の通行止めについて連絡があった。道路が通行できるか、わざわざ見に行くまでもないと担当者は判断し、訪問を延期した。住民に説明して次の日程を相談するとともに、手元の資料の分析を進めることにした。\n\n若手職員は、計画を守れなかったことを気にしていた。しかし担当者は、今週中に聞き取りができなければ、資料の分析を先に進めるまでのことだと答えた。分析を進めた結果、聞き取りの際に確認すべき疑問が新たに見つかった。予定は目的を達成するための手段であって、予定そのものが目的なのではない。状況に応じて手段を変えることは、むしろ目的に近づくために必要な場合がある。",
    "translationVi": "Một nhóm khảo sát dự định đến một khu dân cư miền núi. Do phương tiện giao thông có thể ngừng hoạt động tùy thời tiết, tốt nhất nên tìm trước phương án thay thế. Tuy vậy, nếu biến việc đến địa phương đúng lịch trong mọi hoàn cảnh thành mục tiêu, có nguy cơ ảnh hưởng đến an toàn.\n\nNgày đến thăm, ngoài cảnh báo mưa lớn, địa phương còn thông báo đường bị cấm lưu thông. Người phụ trách nhận định không cần cất công đến xem đường có đi được hay không và hoãn chuyến đi. Họ giải thích với cư dân, bàn ngày khác, đồng thời tiến hành phân tích tư liệu sẵn có.\n\nNhân viên trẻ bận tâm vì không giữ được kế hoạch. Tuy nhiên, người phụ trách đáp rằng nếu không phỏng vấn được trong tuần này thì cùng lắm cứ phân tích tư liệu trước. Qua phân tích, họ phát hiện thêm những nghi vấn cần xác nhận khi phỏng vấn. Kế hoạch là phương tiện đạt mục tiêu chứ bản thân kế hoạch không phải mục tiêu. Tùy tình hình, thay đổi phương tiện đôi khi lại cần thiết để tiến gần mục tiêu hơn.",
    "questions": [
      {
        "q": "担当者が現地への訪問を延期した理由として最も適切なのはどれか。",
        "questionVi": "Lý do hợp lý nhất khiến người phụ trách hoãn chuyến đi là gì?",
        "evidenceJp": "訪問当日、大雨警報が出たうえ、現地から道路の通行止めについて連絡があった。",
        "a": "安全に訪問する条件が整っていないことを、警報と現地からの連絡で確認できたから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "安全に訪問する条件が整っていないことを、警報と現地からの連絡で確認できたから。",
            "vi": "Vì cảnh báo và thông báo từ địa phương cho thấy chưa có điều kiện đến thăm an toàn.",
            "explanationVi": "Đúng, không cần trực tiếp đi kiểm tra thêm."
          },
          {
            "jp": "住民が調査そのものを拒否したから。",
            "vi": "Vì cư dân từ chối cuộc khảo sát.",
            "explanationVi": "Bài không nói cư dân từ chối."
          },
          {
            "jp": "資料の分析がすでに終わっていたから。",
            "vi": "Vì phân tích tư liệu đã xong.",
            "explanationVi": "Họ mới chuyển sang phân tích."
          },
          {
            "jp": "代替手段を調べても、予定した時刻に到着できる見通しが立たなかったから。",
            "vi": "Vì dù tìm phương án thay thế vẫn chưa có triển vọng đến đúng giờ dự kiến.",
            "explanationVi": "Bài không lấy khả năng đến đúng giờ làm căn cứ hoãn; cảnh báo và đường bị cấm cho thấy điều kiện an toàn không bảo đảm."
          }
        ]
      },
      {
        "q": "筆者の主張に最も近いものはどれか。",
        "questionVi": "Phương án nào gần nhất với quan điểm tác giả?",
        "evidenceJp": "状況に応じて手段を変えることは、むしろ目的に近づくために必要な場合がある。",
        "a": "目的を保ちながら状況に合った進め方に変えることが重要だ。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "予定を変えるたびに調査の目的も変えるべきだ。",
            "vi": "Mỗi lần đổi lịch nên đổi cả mục đích khảo sát.",
            "explanationVi": "Trái với việc giữ mục tiêu."
          },
          {
            "jp": "予定を立てる際に代替手段を十分に用意し、計画の変更をできるだけ避けることが重要だ。",
            "vi": "Khi lập kế hoạch cần chuẩn bị đủ phương án thay thế để hạn chế tối đa thay đổi kế hoạch.",
            "explanationVi": "Bài coi thay đổi cách tiến hành là cần thiết khi hoàn cảnh đòi hỏi, không lấy giữ lịch làm đích."
          },
          {
            "jp": "調査の質よりも予定どおりの実施を優先するべきだ。",
            "vi": "Nên ưu tiên làm đúng lịch hơn chất lượng khảo sát.",
            "explanationVi": "Trái với lập luận của bài."
          },
          {
            "jp": "目的を保ちながら状況に合った進め方に変えることが重要だ。",
            "vi": "Quan trọng là giữ mục tiêu và thay đổi cách tiến hành phù hợp tình hình.",
            "explanationVi": "Đúng, kế hoạch là phương tiện chứ không phải đích đến."
          }
        ]
      }
    ]
  },
  {
    "start": 40,
    "title": "Khi lời hứa cản trở việc báo cáo",
    "titleJp": "約束と報告の間で",
    "passage": "ある会社では、試作品の検査が終わらないうちに、営業担当者が客先に納入日を約束した。その後、追加検査が必要だと判明したが、必ず間に合わせると言った手前、担当者は変更を申し出にくくなった。そこで、検査が予定より早く終わる可能性に期待し、報告を後回しにした。\n\nしかし、その間に別の部署は旧予定に基づいて人員を手配した。客先からの問い合わせにも答えられなくなる始末だった。上司は「慎重になるのは分かるが、報告が遅いにもほどがある」と注意した。原因が判明していない段階でも、納期が変わる可能性を伝えることはできたはずだという。\n\n会社は速報と確定報告を分ける方式に変更した。速報では判明している事実、未確認の事項、次に情報を更新する予定時刻を明示する。確定報告では原因と対策をまとめる。正確な情報を伝えることは大切だが、正確さを理由に何も伝えなければ、相手は判断する機会を失う。約束を守ろうとする姿勢が、かえって信用を損ねる場合もあるのである。",
    "translationVi": "Tại một công ty, nhân viên kinh doanh đã hứa với khách ngày giao hàng khi chưa kiểm tra xong mẫu thử. Sau đó phát hiện cần kiểm tra bổ sung, nhưng vì đã nói chắc chắn kịp hạn, nhân viên khó xin thay đổi. Vì thế anh trông chờ khả năng kiểm tra xong sớm hơn dự kiến và trì hoãn báo cáo.\n\nTuy nhiên, trong thời gian ấy bộ phận khác đã bố trí nhân lực theo lịch cũ. Rốt cuộc anh không thể trả lời cả câu hỏi của khách. Cấp trên nhắc: Tôi hiểu sự thận trọng, nhưng báo cáo chậm cũng phải có giới hạn. Theo ông, ngay cả khi chưa rõ nguyên nhân vẫn có thể báo khả năng thay đổi hạn giao.\n\nCông ty chuyển sang tách báo cáo sơ bộ và báo cáo chính thức. Báo cáo sơ bộ nêu rõ sự thật đã biết, điều chưa xác minh và thời điểm dự kiến cập nhật thông tin tiếp theo. Báo cáo chính thức tổng hợp nguyên nhân và biện pháp. Truyền đạt thông tin chính xác rất quan trọng, nhưng nếu lấy lý do chính xác để không báo gì thì đối phương mất cơ hội quyết định. Ý muốn giữ lời hứa đôi khi lại làm tổn hại uy tín.",
    "questions": [
      {
        "q": "担当者が報告を遅らせた理由は何か。",
        "questionVi": "Vì sao nhân viên trì hoãn báo cáo?",
        "evidenceJp": "必ず間に合わせると言った手前、担当者は変更を申し出にくくなった。",
        "a": "約束を撤回しにくく、検査が早く終わることに期待したから。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "客先が追加検査の実施を禁止したから。",
            "vi": "Vì khách cấm kiểm tra bổ sung.",
            "explanationVi": "Sai: khách không cấm kiểm tra."
          },
          {
            "jp": "約束を撤回しにくく、検査が早く終わることに期待したから。",
            "vi": "Vì khó rút lại lời hứa và trông chờ kiểm tra kết thúc sớm.",
            "explanationVi": "Đúng: hai nguyên nhân được nêu ở đoạn đầu."
          },
          {
            "jp": "別の部署が報告内容をすでに訂正したから。",
            "vi": "Vì bộ phận khác đã đính chính báo cáo.",
            "explanationVi": "Sai: họ vẫn dùng lịch cũ."
          },
          {
            "jp": "追加検査の必要性を確認するまで、納入日を変更する根拠がないと考えたから。",
            "vi": "Vì cho rằng chưa có căn cứ đổi ngày giao cho đến khi xác nhận cần kiểm tra bổ sung.",
            "explanationVi": "Nhu cầu kiểm tra bổ sung đã được xác định; anh trì hoãn vì khó đổi lời hứa và kỳ vọng kiểm tra xong sớm."
          }
        ]
      },
      {
        "q": "筆者が最も伝えたいことは何か。",
        "questionVi": "Điều tác giả muốn truyền đạt nhất là gì?",
        "evidenceJp": "正確な情報を伝えることは大切だが、正確さを理由に何も伝えなければ、相手は判断する機会を失う。",
        "a": "未確認事項を明示しつつ、判断に必要な情報を適時伝えるべきだ。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "納期を約束する際は、検査をすべて省略するべきだ。",
            "vi": "Khi hứa hạn giao nên bỏ toàn bộ kiểm tra.",
            "explanationVi": "Sai: bài không đề nghị bỏ kiểm tra."
          },
          {
            "jp": "速報の内容は、後から訂正してはならない。",
            "vi": "Không được đính chính nội dung báo cáo sơ bộ về sau.",
            "explanationVi": "Sai: báo cáo sơ bộ cần được cập nhật."
          },
          {
            "jp": "確定していない情報は関係部署だけに伝え、客先には確定後に知らせるべきだ。",
            "vi": "Chỉ báo thông tin chưa xác định cho bộ phận liên quan và thông báo khách sau khi xác định.",
            "explanationVi": "Bài nhấn mạnh khách cũng cần được biết kịp thời khả năng thay đổi để có thể quyết định."
          },
          {
            "jp": "未確認事項を明示しつつ、判断に必要な情報を適時伝えるべきだ。",
            "vi": "Nên nêu rõ điều chưa xác minh và truyền đạt kịp thời thông tin cần cho quyết định.",
            "explanationVi": "Đúng: kết hợp tính chính xác và kịp thời."
          }
        ]
      }
    ]
  },
  {
    "start": 43,
    "title": "Tốc độ và khả năng truy vết",
    "titleJp": "速さと追跡可能性",
    "passage": "地域の倉庫には、多くの支援物資が届いた。当初は箱の外に品名を書くだけで仕分けていたため、搬出後にどこへ届けたか分からなくなることがあった。責任者は、一箱たりとも行き先が不明にならないよう、箱ごとに番号を付けて台帳に記録する方式を導入した。\n\n新方式によって問い合わせへの対応が早くなった。一見いいことずくめに思えるが、記録係には作業が集中し、休憩を取りにくくなった。そこで入力項目を減らし、担当者を交代制にした。また、ほこりまみれの棚をそのまま使うことはせず、清掃を済ませてから物資を置いた。\n\n物資の支援では搬出数だけが成果ではない。必要な物が必要な場所へ届き、その経過を確認できることも重要だ。ただし、管理の仕組みが複雑すぎれば、かえって現場の作業を妨げる。記録のために作業するのではなく、作業を確実にするために記録するという目的を忘れてはならない。",
    "translationVi": "Nhiều vật tư hỗ trợ đã đến kho địa phương. Ban đầu họ chỉ ghi tên hàng bên ngoài thùng để phân loại nên có khi chuyển đi xong không biết đã giao đâu. Người phụ trách đưa vào cách đánh số từng thùng và ghi sổ để không có dù chỉ một thùng không rõ nơi đến.\n\nNhờ cách mới, việc trả lời thắc mắc nhanh hơn. Thoạt nhìn toàn chuyện tốt, nhưng công việc dồn vào người ghi sổ, họ khó nghỉ giải lao. Vì thế các mục nhập được giảm và người phụ trách thay phiên nhau. Ngoài ra họ không dùng ngay kệ đầy bụi mà vệ sinh trước rồi mới đặt vật tư lên.\n\nTrong hỗ trợ vật tư, số lượng chuyển đi không phải thành quả duy nhất. Đồ cần thiết đến đúng nơi cần và có thể kiểm tra quá trình đó cũng quan trọng. Tuy nhiên, nếu hệ thống quản lý quá phức tạp thì ngược lại sẽ cản trở công việc tại hiện trường. Không được quên rằng ghi chép nhằm bảo đảm công việc được thực hiện chắc chắn, chứ không phải làm việc chỉ để ghi chép.",
    "questions": [
      {
        "q": "新方式の導入後にどんな問題が起きたか。",
        "questionVi": "Sau khi áp dụng cách mới, vấn đề nào xảy ra?",
        "evidenceJp": "一見いいことずくめに思えるが、記録係には作業が集中し、休憩を取りにくくなった。",
        "a": "記録係の作業が増え、休憩が取りにくくなった。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "記録係の作業が増え、休憩が取りにくくなった。",
            "vi": "Công việc của người ghi sổ tăng, họ khó nghỉ.",
            "explanationVi": "Đúng: bài nói công việc tập trung vào họ."
          },
          {
            "jp": "箱の番号を台帳に記録する際、届け先の情報を確認するのに以前より時間がかかるようになった。",
            "vi": "Khi ghi số thùng vào sổ, việc xác minh nơi nhận tốn thời gian hơn trước.",
            "explanationVi": "Bài chỉ nêu công việc dồn vào người ghi sổ và khó nghỉ; không cho thấy việc xác minh nơi nhận chậm hơn."
          },
          {
            "jp": "物資が不足し、すべての搬出が中止された。",
            "vi": "Thiếu vật tư nên dừng toàn bộ việc chuyển đi.",
            "explanationVi": "Sai: không có thông tin này."
          },
          {
            "jp": "清掃によって台帳が紛失した。",
            "vi": "Vệ sinh làm mất sổ quản lý.",
            "explanationVi": "Sai: không được đề cập."
          }
        ]
      },
      {
        "q": "筆者の考えに最も近いものはどれか。",
        "questionVi": "Ý nào gần nhất với quan điểm tác giả?",
        "evidenceJp": "記録のために作業するのではなく、作業を確実にするために記録するという目的を忘れてはならない。",
        "a": "物資の行き先を追跡でき、現場の負担も抑えられる方法が望ましい。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "搬出数が多ければ、行き先を記録する必要はない。",
            "vi": "Nếu chuyển đi nhiều thì không cần ghi nơi đến.",
            "explanationVi": "Sai: khả năng truy vết rất quan trọng."
          },
          {
            "jp": "追跡の精度を高めるため、記録係を固定し、作業の効率はその後に検討する。",
            "vi": "Để nâng độ chính xác truy vết, cố định người ghi sổ rồi xem xét hiệu quả công việc sau.",
            "explanationVi": "Bài giảm mục nhập và luân phiên nhân viên nhằm cân bằng truy vết với gánh nặng."
          },
          {
            "jp": "物資の行き先を追跡でき、現場の負担も抑えられる方法が望ましい。",
            "vi": "Nên có phương thức vừa truy vết được vật tư vừa hạn chế gánh nặng tại hiện trường.",
            "explanationVi": "Đúng: phù hợp mục tiêu của hệ thống."
          },
          {
            "jp": "衛生管理より記録を優先するべきだ。",
            "vi": "Nên ưu tiên ghi sổ hơn vệ sinh.",
            "explanationVi": "Sai: bài nêu việc vệ sinh trước khi đặt vật tư."
          }
        ]
      }
    ]
  },
  {
    "start": 46,
    "title": "Cơ hội đặt vé công bằng",
    "titleJp": "予約の機会をどう配分するか",
    "passage": "市民ホールの人気公演では、予約が始まるや否や、サイトにアクセスが集中した。オンライン操作が苦手な利用者のために設けた窓口にも長い列ができた。連絡を受けた担当者は現場に来るなり列の整理を始め、相談だけの人と予約する人を別々に案内した。\n\n予約開始時の混雑は改善されたものの、取り消しで空席が出た場合の問題は残った。空席通知を受け取るが早いか予約画面を開いても、通信環境によっては間に合わないことがある。通知の受け取りや操作の速さが、予約の機会を左右していた。\n\n主催者はそこで、空席待ちの登録順に一定時間だけ予約の機会を提供する方式を検討した。オンラインでの手続きが難しい人には、窓口での登録方法も用意するという。混雑を減らすことと公平な機会を保障することは別の課題である。便利な仕組みを作る際には、誰がその便利さを享受できるのかも確かめる必要がある。",
    "translationVi": "Với buổi biểu diễn nổi tiếng tại nhà văn hóa thành phố, vừa mở đặt vé là lượt truy cập dồn vào trang web. Quầy dành cho người không thạo thao tác trực tuyến cũng có hàng dài. Nhân viên nhận tin, vừa tới hiện trường đã bắt đầu sắp xếp hàng, hướng dẫn riêng người chỉ cần tư vấn và người đặt vé.\n\nDù ùn tắc lúc mở đặt vé đã được cải thiện, vấn đề khi có ghế trống do hủy vé vẫn còn. Ngay cả khi vừa nhận thông báo ghế trống đã mở màn hình đặt vé, tùy môi trường kết nối có thể vẫn không kịp. Tốc độ nhận thông báo và thao tác đang chi phối cơ hội đặt vé.\n\nVì thế ban tổ chức xem xét phương thức cho cơ hội đặt vé trong thời gian nhất định theo thứ tự đăng ký chờ. Người khó làm thủ tục trực tuyến cũng sẽ có cách đăng ký tại quầy. Giảm ùn tắc và bảo đảm cơ hội công bằng là hai vấn đề khác nhau. Khi xây dựng cơ chế tiện lợi, cần xác minh ai có thể hưởng được sự tiện lợi ấy.",
    "questions": [
      {
        "q": "空席通知の方式にはどんな課題が残っていたか。",
        "questionVi": "Cách thông báo ghế trống còn vấn đề gì?",
        "evidenceJp": "通知の受け取りや操作の速さが、予約の機会を左右していた。",
        "a": "通信や操作の速さによって予約の機会に差が出ること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "取り消した人が再び申し込むことが禁止されていた。",
            "vi": "Người đã hủy bị cấm đăng ký lại.",
            "explanationVi": "Sai: bài không nói có lệnh cấm."
          },
          {
            "jp": "通信や操作の速さによって予約の機会に差が出ること。",
            "vi": "Cơ hội đặt vé khác nhau do tốc độ kết nối và thao tác.",
            "explanationVi": "Đúng: đoạn hai nêu trực tiếp vấn đề này."
          },
          {
            "jp": "空席の発生を知る時刻は同じでも、窓口で手続きする人には予約の機会が与えられないこと。",
            "vi": "Dù biết ghế trống cùng lúc, người làm thủ tục tại quầy không được trao cơ hội đặt vé.",
            "explanationVi": "Bài không xác định người dùng quầy bị loại hoàn toàn; vấn đề là sự chênh lệch do tốc độ nhận tin và thao tác."
          },
          {
            "jp": "予約開始時にすべての公演が取り消されたこと。",
            "vi": "Mọi buổi biểu diễn bị hủy lúc mở đặt vé.",
            "explanationVi": "Sai: không có sự kiện đó."
          }
        ]
      },
      {
        "q": "検討中の新方式が目指すものは何か。",
        "questionVi": "Phương thức mới đang xem xét nhằm mục tiêu gì?",
        "evidenceJp": "空席待ちの登録順に一定時間だけ予約の機会を提供する方式を検討した。",
        "a": "通信速度への依存を減らし、登録順に予約機会を与えること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "操作の速い利用者を優先して空席を埋めること。",
            "vi": "Ưu tiên người thao tác nhanh để lấp ghế trống.",
            "explanationVi": "Sai: đó chính là vấn đề của cách cũ."
          },
          {
            "jp": "窓口での予約を廃止して運営費を減らすこと。",
            "vi": "Bỏ đặt tại quầy để giảm chi phí.",
            "explanationVi": "Sai: vẫn chuẩn bị cách đăng ký tại quầy."
          },
          {
            "jp": "空席待ちの登録者に同時に通知し、操作に必要な時間を長くすること。",
            "vi": "Thông báo đồng thời cho người đăng ký chờ và kéo dài thời gian thao tác.",
            "explanationVi": "Phương án mới cấp cơ hội đặt vé theo thứ tự đăng ký, không phải thông báo đồng thời rồi cạnh tranh."
          },
          {
            "jp": "通信速度への依存を減らし、登録順に予約機会を与えること。",
            "vi": "Giảm lệ thuộc tốc độ kết nối và cho cơ hội đặt vé theo thứ tự đăng ký.",
            "explanationVi": "Đúng: đây là mục đích của phương thức mới."
          }
        ]
      }
    ]
  },
  {
    "start": 49,
    "title": "Xử lý phản ánh một cách độc lập",
    "titleJp": "相談窓口の独立性",
    "passage": "ある組織の相談窓口に、会議での発言に関する匿名の相談が寄せられた。相談者は、その発言を無礼極まりないと感じたと訴えた。窓口の担当者は発言の内容と状況を記録し、関係者から個別に話を聞くことにした。\n\nところが、相談内容が関係のない部署にも伝わった可能性が浮上した。相談者の氏名を不用意に明かすのは、管理職としてあるまじき行為である。ただし、誰が情報を伝えたのかはまだ分からない。組織は推測で責任者を決めつけず、まず情報の共有経路を確認した。\n\n窓口の運用を点検する外部専門家の起用には、費用を理由に反対する管理職もいた。責任者は反対を押して点検を実施し、個人を特定できる情報をむやみに共有せず、手順と権限を確認してもらった。相談者を守ることと、公平に事実を確認することは両立する。信頼される窓口とは、相談を受けるだけでなく、調査そのものが公正に行われる仕組みを持つ窓口なのである。",
    "translationVi": "Một quầy tư vấn trong tổ chức nhận được phản ánh ẩn danh liên quan đến phát ngôn trong cuộc họp. Người phản ánh cho biết cảm thấy phát ngôn ấy cực kỳ vô lễ. Nhân viên quầy ghi lại nội dung và tình huống phát ngôn rồi quyết định hỏi riêng từng người liên quan.\n\nThế nhưng xuất hiện khả năng nội dung tư vấn đã truyền đến bộ phận không liên quan. Tùy tiện tiết lộ tên người phản ánh là hành vi không thể chấp nhận ở cương vị quản lý. Tuy vậy, chưa biết ai truyền thông tin. Tổ chức không quy trách nhiệm bằng suy đoán mà trước tiên xác minh đường chia sẻ thông tin.\n\nCó quản lý phản đối thuê chuyên gia bên ngoài kiểm tra quầy tư vấn vì chi phí. Người phụ trách vẫn tiến hành kiểm tra bất chấp phản đối, không tùy tiện chia sẻ thông tin có thể xác định cá nhân và nhờ chuyên gia xác minh quy trình, quyền hạn. Bảo vệ người phản ánh và xác minh sự thật một cách công bằng có thể cùng thực hiện. Quầy tư vấn đáng tin là nơi không chỉ tiếp nhận phản ánh mà còn có cơ chế điều tra công bằng.",
    "questions": [
      {
        "q": "情報漏えいの可能性が浮上した際、組織はどうしたか。",
        "questionVi": "Khi xuất hiện khả năng rò rỉ thông tin, tổ chức làm gì?",
        "evidenceJp": "組織は推測で責任者を決めつけず、まず情報の共有経路を確認した。",
        "a": "情報がどの経路で共有されたかを確認した。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "直ちにすべての管理職を処分した。",
            "vi": "Lập tức xử lý kỷ luật tất cả quản lý.",
            "explanationVi": "Sai: chưa xác định người chịu trách nhiệm."
          },
          {
            "jp": "相談者の氏名を全社員に公表した。",
            "vi": "Công khai tên người phản ánh cho toàn bộ nhân viên.",
            "explanationVi": "Sai: trái yêu cầu bảo mật."
          },
          {
            "jp": "情報がどの経路で共有されたかを確認した。",
            "vi": "Xác minh thông tin được chia sẻ theo đường nào.",
            "explanationVi": "Đúng: câu dẫn nêu trực tiếp."
          },
          {
            "jp": "外部専門家による点検を先に行い、その結果から情報の共有経路を調べた。",
            "vi": "Tiến hành kiểm tra bên ngoài trước, rồi dựa vào kết quả để điều tra đường chia sẻ thông tin.",
            "explanationVi": "Bài nói tổ chức trước tiên kiểm tra đường chia sẻ; điểm kiểm tra chuyên gia được mô tả sau đó."
          }
        ]
      },
      {
        "q": "筆者が重視する相談窓口の条件は何か。",
        "questionVi": "Tác giả coi trọng điều kiện nào của quầy tư vấn?",
        "evidenceJp": "相談者を守ることと、公平に事実を確認することは両立する。",
        "a": "相談者を保護しながら、公正な調査ができる仕組みがあること。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "相談者を保護しながら、公正な調査ができる仕組みがあること。",
            "vi": "Có cơ chế điều tra công bằng đồng thời bảo vệ người phản ánh.",
            "explanationVi": "Đúng: khớp luận điểm cuối."
          },
          {
            "jp": "相談件数を減らすために、受付条件を厳しくすること。",
            "vi": "Siết điều kiện tiếp nhận để giảm lượt phản ánh.",
            "explanationVi": "Sai: số lượng phản ánh không phải vấn đề bài nêu."
          },
          {
            "jp": "外部専門家にすべての個人情報を提供すること。",
            "vi": "Cung cấp toàn bộ thông tin cá nhân cho chuyên gia bên ngoài.",
            "explanationVi": "Sai: bài yêu cầu hạn chế chia sẻ thông tin định danh."
          },
          {
            "jp": "相談者の保護を優先し、発言の内容に関する調査は情報漏えいの調査が終わるまで控えること。",
            "vi": "Ưu tiên bảo vệ người phản ánh và hoãn điều tra nội dung phát ngôn đến khi điều tra rò rỉ xong.",
            "explanationVi": "Bài chủ trương bảo vệ người phản ánh đồng thời xác minh công bằng, không quy định hoãn một việc đến khi xong việc kia."
          }
        ]
      }
    ]
  },
  {
    "start": 52,
    "title": "Bảo tàng không chỉ trưng bày hiện vật",
    "titleJp": "展示を見る力を育てる博物館",
    "passage": "ある博物館では、案内係が入り口の奥を指さし、「こちらへどうぞ」とばかりに来館者を誘導していた。展示室の構成は複雑で、初めて訪れる人はどこから見ればよいか分かりにくかった。館長は案内係を増やす案を検討したが、職員がいない時間にも利用できる案内表示を整えることにした。\n\n説明文にも問題があった。専門家は、来館者も自分と同じ知識を持っていると思い込むきらいがある。そこで、最初に作品の見どころを短く示し、詳しい背景は別の資料で確認できるようにした。\n\n古い町並みの模型は、当時に戻ったかのごとく精巧に作られている。しかし、資料が残っていない部分は製作者が推測したものである。館は、再現の根拠となった写真と、推測に基づく箇所を区別して表示することにした。訪れる人に答えを与えるだけでなく、自ら確かめる機会を提供するためである。",
    "translationVi": "Tại một bảo tàng, nhân viên hướng dẫn chỉ vào phía trong lối vào, dẫn khách như muốn nói “Xin mời đi lối này”. Cấu trúc phòng trưng bày phức tạp, người đến lần đầu khó biết nên xem từ đâu. Giám đốc cân nhắc tăng nhân viên nhưng quyết định hoàn thiện biển chỉ dẫn có thể sử dụng ngay cả lúc không có nhân viên.\n\nPhần thuyết minh cũng có vấn đề. Chuyên gia có xu hướng mặc định khách có kiến thức giống mình. Vì vậy, trước tiên bảo tàng nêu ngắn gọn điểm đáng xem của tác phẩm, còn bối cảnh chi tiết có thể tra cứu trong tài liệu riêng.\n\nMô hình phố cổ được chế tác tinh xảo như thể quay về thời ấy. Tuy nhiên, phần không còn tư liệu là suy đoán của người chế tác. Bảo tàng quyết định phân biệt ảnh làm căn cứ tái hiện và các vị trí dựa vào suy đoán. Mục đích không chỉ đưa ra câu trả lời cho khách mà còn tạo cơ hội để họ tự xác minh.",
    "questions": [
      {
        "q": "館長が案内表示を整えることにした理由は何か。",
        "questionVi": "Vì sao giám đốc quyết định hoàn thiện biển chỉ dẫn?",
        "evidenceJp": "職員がいない時間にも利用できる案内表示を整えることにした。",
        "a": "職員の有無にかかわらず、来館者が自分で進めるようにするため。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "案内係による説明の内容を統一し、展示の見どころを効率よく伝えるため。",
            "vi": "Để thống nhất nội dung nhân viên hướng dẫn và truyền đạt hiệu quả điểm đáng xem.",
            "explanationVi": "Mục đích trực tiếp của biển chỉ dẫn là giúp khách tự tìm đường khi không có nhân viên."
          },
          {
            "jp": "職員の有無にかかわらず、来館者が自分で進めるようにするため。",
            "vi": "Để khách tự đi được bất kể có nhân viên hay không.",
            "explanationVi": "Phù hợp trực tiếp với mục đích biển dùng được cả lúc không có nhân viên."
          },
          {
            "jp": "展示室を狭くするため。",
            "vi": "Để thu hẹp phòng trưng bày.",
            "explanationVi": "Không có kế hoạch thu hẹp phòng."
          },
          {
            "jp": "専門家だけが展示を見られるようにするため。",
            "vi": "Để chỉ chuyên gia xem được trưng bày.",
            "explanationVi": "Trái mục tiêu hỗ trợ khách lần đầu."
          }
        ]
      },
      {
        "q": "模型の表示を変えることには、どのような意味があるか。",
        "questionVi": "Việc đổi cách ghi thông tin mô hình có ý nghĩa gì?",
        "evidenceJp": "訪れる人に答えを与えるだけでなく、自ら確かめる機会を提供するためである。",
        "a": "見た目の精巧さに頼らず、根拠を確認できるようにする。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "推測した部分を事実として覚えさせる。",
            "vi": "Để khách ghi nhớ phần suy đoán như sự thật.",
            "explanationVi": "Trái yêu cầu phân biệt căn cứ và suy đoán."
          },
          {
            "jp": "模型の再現度を高めるために、根拠のない部分を写真に合わせて作り直す。",
            "vi": "Làm lại các phần không có căn cứ theo ảnh để tăng mức độ tái hiện của mô hình.",
            "explanationVi": "Biện pháp được nêu là phân biệt căn cứ và suy đoán trên phần hiển thị, không làm lại mô hình."
          },
          {
            "jp": "見た目の精巧さに頼らず、根拠を確認できるようにする。",
            "vi": "Để khách kiểm chứng căn cứ thay vì chỉ dựa vào độ tinh xảo.",
            "explanationVi": "Đúng: phân biệt ảnh nguồn và phần suy đoán giúp tự xác minh."
          },
          {
            "jp": "模型の説明を完全に省く。",
            "vi": "Bỏ toàn bộ thuyết minh mô hình.",
            "explanationVi": "Bảo tàng sửa và phân biệt thông tin, không bỏ."
          }
        ]
      }
    ]
  },
  {
    "start": 55,
    "title": "Thông tin sơ tán đến được với ai?",
    "titleJp": "避難情報は誰に届くのか",
    "passage": "ある地区では初めて住民全体を対象とする避難訓練を行うことになった。主催者は「初めてのこととて、不手際があればお知らせください」と通知したが、住民からは文章が分かりにくいという意見が出た。緊急時の案内では、丁寧さだけを追求するのではなく、短時間で意味が伝わることが重要である。\n\nこれまで避難所の所在地はウェブサイトに掲載していた。しかし停電時には、携帯電話を充電することすら難しくなる可能性がある。そこで、地図と連絡先を紙でも配布することにした。ただし、配布しただけで安心してはならない。文字の大きさや経路が実際に利用できるかも確認する必要がある。\n\nある地域の住民は、橋が通行できなくなることなど想像だにしていなかった。担当者は代わりの経路を調べた上で地図を作り直した。大切なのは、不安を強めることではなく、想定外の状況でも選択肢を確保することだ。",
    "translationVi": "Một khu phố quyết định lần đầu tổ chức diễn tập sơ tán cho toàn thể cư dân. Ban tổ chức thông báo “Vì đây là lần đầu, nếu có sơ suất xin góp ý”, nhưng cư dân nhận xét văn bản khó hiểu. Hướng dẫn khẩn cấp không chỉ cần lịch sự mà còn phải truyền đạt ý nghĩa trong thời gian ngắn.\n\nTrước đây địa chỉ nơi sơ tán được đăng trên website. Tuy nhiên lúc mất điện ngay cả sạc điện thoại cũng có thể khó. Vì vậy họ quyết định phát cả bản đồ và liên hệ trên giấy. Tuy nhiên không thể yên tâm chỉ vì đã phát tài liệu. Cần kiểm tra kích thước chữ và đường đi có thực sự dùng được hay không.\n\nCư dân một khu vực thậm chí chưa từng tưởng tượng cây cầu sẽ không thể qua được. Người phụ trách khảo sát lộ trình thay thế rồi làm lại bản đồ. Điều quan trọng không phải làm tăng lo lắng mà bảo đảm có lựa chọn ngay cả trong tình huống bất ngờ.",
    "questions": [
      {
        "q": "通知の文章を見直す必要があるのはなぜか。",
        "questionVi": "Vì sao cần xem lại nội dung thông báo?",
        "evidenceJp": "緊急時の案内では、丁寧さだけを追求するのではなく、短時間で意味が伝わることが重要である。",
        "a": "緊急時には読み手がすぐ理解できることが重要だから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "緊急時には読み手がすぐ理解できることが重要だから。",
            "vi": "Vì trong lúc khẩn cấp người đọc cần hiểu ngay.",
            "explanationVi": "Đúng, bài nêu rõ ưu tiên truyền đạt nhanh."
          },
          {
            "jp": "訓練の案内に用いる表現を統一し、主催者の丁寧な姿勢を住民に伝えるため。",
            "vi": "Để thống nhất cách diễn đạt trong hướng dẫn diễn tập và truyền đạt thái độ lịch sự của ban tổ chức.",
            "explanationVi": "Bài ưu tiên khả năng hiểu nhanh trong tình huống khẩn cấp, không phải thể hiện sự lịch sự."
          },
          {
            "jp": "住民が訓練に参加しなくてもよいから。",
            "vi": "Vì cư dân không cần tham gia diễn tập.",
            "explanationVi": "Không phải lý do sửa văn bản."
          },
          {
            "jp": "主催者が謝罪する必要がないから。",
            "vi": "Vì ban tổ chức không cần xin lỗi.",
            "explanationVi": "Bài không đặt vấn đề có cần xin lỗi hay không."
          }
        ]
      },
      {
        "q": "筆者が避難情報について最も重視していることは何か。",
        "questionVi": "Tác giả coi trọng nhất điều gì về thông tin sơ tán?",
        "evidenceJp": "大切なのは、不安を強めることではなく、想定外の状況でも選択肢を確保することだ。",
        "a": "伝達手段と経路を実際に使える形にし、代替手段も確保すること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "ウェブサイトを廃止し、紙だけを使うこと。",
            "vi": "Bỏ website và chỉ dùng giấy.",
            "explanationVi": "Bài đề nghị bổ sung giấy, không bỏ website."
          },
          {
            "jp": "住民の理解を早めるため、避難経路を少数の分かりやすい経路に絞ること。",
            "vi": "Để cư dân hiểu nhanh hơn, giới hạn đường sơ tán vào một số ít tuyến dễ hiểu.",
            "explanationVi": "Bài yêu cầu kiểm tra tuyến thực sự dùng được và chuẩn bị phương án thay thế, không đề xuất giảm số lựa chọn."
          },
          {
            "jp": "危険性を強調して住民を不安にさせること。",
            "vi": "Nhấn mạnh nguy hiểm để cư dân lo lắng.",
            "explanationVi": "Bài nói rõ không nhằm tăng lo lắng."
          },
          {
            "jp": "伝達手段と経路を実際に使える形にし、代替手段も確保すること。",
            "vi": "Bảo đảm phương tiện truyền tin và đường đi thực sự dùng được, có phương án thay thế.",
            "explanationVi": "Tổng hợp đúng cả đoạn hai và ba."
          }
        ]
      }
    ]
  },
  {
    "start": 58,
    "title": "Thành công lễ hội và việc tổ chức",
    "titleJp": "学校祭の成功と運営の課題",
    "passage": "数年ぶりに卒業生も参加できる学校祭とあって、申し込みは予想を大きく上回った。実行委員の一人は、来場者を喜ばせようと仕事を抱え込んでいた。仲間は「一人で責任を負うわけではあるまいし」と声をかけ、短時間でできる仕事を分担した。その結果、当日の案内を予定どおり準備できた。\n\n当日、予定外の演奏を加える提案が出された。演奏は好評だったものの、音響担当者には大きな負担がかかった。実行委員長は振り返りの会で、「柔軟といおうか無計画といおうか、結果だけでは判断できない」と述べた。\n\n来場者の満足度は重要な指標である。しかし、それだけで運営の良し悪しを評価すると、準備に携わった人の負担が見えなくなる。次回は変更の受付期限を設け、その後の変更は影響を確認してから判断することになった。",
    "translationVi": "Vì lễ hội trường lần đầu sau vài năm cho cả cựu học sinh tham gia, số đăng ký vượt xa dự kiến. Một thành viên ban tổ chức ôm đồm công việc với mong muốn làm khách vui. Bạn bè nhắc “Đâu phải một mình bạn chịu trách nhiệm” và chia các việc làm được trong thời gian ngắn. Kết quả là hướng dẫn ngày tổ chức được chuẩn bị đúng kế hoạch.\n\nHôm diễn ra, có đề nghị thêm tiết mục biểu diễn ngoài kế hoạch. Tiết mục được đánh giá cao nhưng gây gánh nặng lớn cho người phụ trách âm thanh. Trưởng ban nói trong buổi tổng kết rằng “Không biết gọi là linh hoạt hay thiếu kế hoạch, không thể chỉ dựa vào kết quả mà phán định”.\n\nMức hài lòng của khách là chỉ số quan trọng. Tuy nhiên chỉ dùng nó đánh giá chất lượng tổ chức thì sẽ không thấy gánh nặng của người chuẩn bị. Lần tới, ban tổ chức quyết định đặt hạn tiếp nhận thay đổi và sau hạn chỉ quyết định sau khi kiểm tra tác động.",
    "questions": [
      {
        "q": "仕事を分担したことで何が改善されたか。",
        "questionVi": "Điều gì cải thiện nhờ phân chia công việc?",
        "evidenceJp": "その結果、当日の案内を予定どおり準備できた。",
        "a": "案内の準備が予定どおり進んだ。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "実行委員の負担が減ったことで、予定外の演奏も問題なく準備できた。",
            "vi": "Nhờ giảm gánh nặng của ban tổ chức, tiết mục ngoài kế hoạch cũng được chuẩn bị không vấn đề.",
            "explanationVi": "Kết quả trực tiếp là chuẩn bị hướng dẫn đúng lịch; tiết mục ngoài kế hoạch sau đó gây gánh nặng cho người phụ trách âm thanh."
          },
          {
            "jp": "卒業生の参加を取り消せた。",
            "vi": "Hủy được việc tham gia của cựu học sinh.",
            "explanationVi": "Trái với bối cảnh lễ hội."
          },
          {
            "jp": "案内の準備が予定どおり進んだ。",
            "vi": "Chuẩn bị hướng dẫn đúng kế hoạch.",
            "explanationVi": "Đúng kết quả được nêu trực tiếp."
          },
          {
            "jp": "音響設備が不要になった。",
            "vi": "Không cần thiết bị âm thanh nữa.",
            "explanationVi": "Không liên quan việc chia công việc chuẩn bị."
          }
        ]
      },
      {
        "q": "次回の変更受付期限は何を改善するためのものか。",
        "questionVi": "Hạn tiếp nhận thay đổi lần tới nhằm cải thiện điều gì?",
        "evidenceJp": "次回は変更の受付期限を設け、その後の変更は影響を確認してから判断することになった。",
        "a": "変更の利点だけでなく、準備担当者への影響も考慮して判断すること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "来場者の意見を一切受け付けないこと。",
            "vi": "Không tiếp nhận bất cứ ý kiến nào của khách.",
            "explanationVi": "Không phải cấm mọi ý kiến."
          },
          {
            "jp": "変更の利点だけでなく、準備担当者への影響も考慮して判断すること。",
            "vi": "Quyết định dựa cả vào lợi ích và tác động với người chuẩn bị.",
            "explanationVi": "Đúng với bài, tránh đánh giá chỉ dựa vào kết quả tích cực."
          },
          {
            "jp": "予定外の変更を受け付ける時間を短くして、当日の演奏の質を高めること。",
            "vi": "Rút ngắn thời gian tiếp nhận thay đổi ngoài kế hoạch để nâng chất lượng tiết mục biểu diễn hôm đó.",
            "explanationVi": "Hạn tiếp nhận nhằm kiểm soát tác động lên người chuẩn bị, không trực tiếp nâng chất lượng biểu diễn."
          },
          {
            "jp": "音響担当者だけに判断を任せること。",
            "vi": "Giao toàn bộ quyết định cho người phụ trách âm thanh.",
            "explanationVi": "Bài không chỉ định riêng một người quyết định."
          }
        ]
      }
    ]
  },
  {
    "start": 61,
    "title": "Sau một buổi giao lưu thành công",
    "titleJp": "成功した交流会のその先",
    "passage": "地域交流会の担当者は、事前の申し込みから、参加者は多くても八十人といったところだろうと見込んだ。会場には余分な椅子を用意したが、通路を確保するために並べ方も工夫した。準備が遅れた時は心配したものの、無事に始められた時の安堵感といったらなかった。\n\n終了後、アンケートに回答した人の九割が満足したと答えた。担当者は結果を喜んだ。とはいえ、回答しなかった人や、そもそも会場に来られなかった人の意見は反映されていない。実際、地域の高齢者からは、夕方の時間帯では参加しにくいという声もあった。\n\n次回は満足度の数字を目標にするだけでなく、参加を妨げる要因を調べることにした。開催時間の変更や移動手段の案内など、できる範囲の改善を試す。参加者が増えることと、地域の多様な人に参加の機会が届くことは、必ずしも同じではないからである。",
    "translationVi": "Người phụ trách buổi giao lưu khu phố dự tính từ số đăng ký trước rằng khách cùng lắm khoảng tám mươi. Họ chuẩn bị ghế dự phòng và sắp xếp để bảo đảm lối đi. Khi chuẩn bị chậm họ rất lo; cảm giác nhẹ nhõm lúc khai mạc suôn sẻ thật không tả nổi.\n\nSau khi kết thúc, chín phần mười người trả lời khảo sát cho biết hài lòng. Người phụ trách vui mừng về kết quả. Tuy nhiên ý kiến của người không trả lời hoặc ngay từ đầu không đến được chưa được phản ánh. Thực tế, có ý kiến người cao tuổi rằng giờ chiều tối khó tham gia.\n\nLần tới họ quyết định không chỉ lấy số liệu hài lòng làm mục tiêu mà khảo sát các yếu tố cản trở tham gia. Họ thử cải thiện trong phạm vi có thể, như đổi giờ tổ chức và hướng dẫn phương tiện đi lại. Vì tăng số khách và tạo cơ hội tham gia đến nhiều nhóm người khác nhau trong khu phố không nhất thiết là một.",
    "questions": [
      {
        "q": "九割が満足したという結果をどう捉えるべきか。",
        "questionVi": "Nên hiểu thế nào về kết quả 90% hài lòng?",
        "evidenceJp": "終了後、アンケートに回答した人の九割が満足したと答えた。",
        "a": "回答者の満足度は高いが、地域全体の意見を表すとは限らない。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "回答者の満足度は高いが、地域全体の意見を表すとは限らない。",
            "vi": "Mức hài lòng của người trả lời cao, nhưng chưa chắc đại diện cả khu phố.",
            "explanationVi": "Đúng: mẫu khảo sát chỉ gồm người đã trả lời."
          },
          {
            "jp": "地域住民の九割が参加したことを示す。",
            "vi": "Cho thấy 90% cư dân đã tham gia.",
            "explanationVi": "Nhầm tỉ lệ hài lòng với tỉ lệ tham gia."
          },
          {
            "jp": "参加できなかった人も全員満足している。",
            "vi": "Mọi người không tham gia cũng hài lòng.",
            "explanationVi": "Không có dữ liệu về nhóm đó."
          },
          {
            "jp": "回答者の満足度が高いため、参加できた人については開催時間に問題がなかったと判断できる。",
            "vi": "Vì mức hài lòng của người trả lời cao, có thể kết luận giờ tổ chức không có vấn đề với những người đã tham dự.",
            "explanationVi": "Hài lòng chung không chứng minh riêng khung giờ phù hợp với mọi người đã tham dự; còn thiếu ý kiến của người không trả lời."
          }
        ]
      },
      {
        "q": "筆者が次回の交流会に求めていることは何か。",
        "questionVi": "Tác giả mong muốn điều gì ở buổi giao lưu lần tới?",
        "evidenceJp": "参加者が増えることと、地域の多様な人に参加の機会が届くことは、必ずしも同じではないからである。",
        "a": "参加しにくい理由を調べ、より多様な住民が参加できる方法を試す。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "満足度の高い企画を維持しながら、回答者を増やして調査の精度を上げる。",
            "vi": "Giữ chương trình được đánh giá cao và tăng người trả lời để nâng độ chính xác khảo sát.",
            "explanationVi": "Bài hướng tới giảm trở ngại tham gia, gồm cả người không đến được, chứ không chỉ tăng phản hồi."
          },
          {
            "jp": "回答者の満足度が百パーセントになるまで同じ方法を続ける。",
            "vi": "Giữ nguyên cách làm đến khi 100% người trả lời hài lòng.",
            "explanationVi": "Trái kế hoạch xem xét yếu tố cản trở."
          },
          {
            "jp": "高齢者以外の参加を制限する。",
            "vi": "Hạn chế người không phải cao tuổi tham gia.",
            "explanationVi": "Mục tiêu là cơ hội đa dạng, không loại trừ nhóm khác."
          },
          {
            "jp": "参加しにくい理由を調べ、より多様な住民が参加できる方法を試す。",
            "vi": "Tìm lý do khó tham gia và thử phương pháp để nhiều nhóm cư dân hơn có thể đến.",
            "explanationVi": "Đúng trọng tâm đoạn cuối."
          }
        ]
      }
    ]
  },
  {
    "start": 64,
    "title": "Khi hệ thống dự phòng cũng cần được thiết kế",
    "titleJp": "代替手段も設計する必要がある",
    "passage": "ある市の公共施設では、予約をオンラインに一本化したところ、利用者の待ち時間が大幅に減った。しかし、サーバーが停止した日には、端末を再起動したところで予約はできず、問い合わせが電話に集中した。職員は申し込みの内容を紙に記録したが、復旧後、すでにオンラインで受け付けた予約と重複しているものを見つけるのに時間がかかった。\n\n障害中には、同じ内容の通知が何度も送られた。「数分おきに通知が届いてはかなわない」という声もあった。運営側は、通知の回数を増やせば安心してもらえると考えていたが、利用者が知りたかったのは障害が続いているという事実そのものより、いつ、どのような方法で申し込めるかという情報だった。\n\nそこで職員は、電話による仮受付をオンラインの記録と一元化できないものかと検討した。予約番号を先に発行し、復旧後に同じ番号で照合する仕組みを試すことにした。また、通知には代替の申し込み方法を明記し、変更がない限り同じ通知を繰り返さない方針を決めた。オンライン化の利便性を維持するためにも、それが使えなくなった場合を想定しておく必要がある。",
    "translationVi": "Một cơ sở công cộng của thành phố đã thống nhất việc đặt chỗ qua mạng, nhờ đó thời gian chờ của người dùng giảm đáng kể. Tuy nhiên, vào ngày máy chủ ngừng hoạt động, dù khởi động lại thiết bị cũng không thể đặt chỗ, và các cuộc hỏi đáp dồn về điện thoại. Nhân viên ghi nội dung đăng ký trên giấy nhưng sau khi khôi phục, mất thời gian tìm các trường hợp trùng với đơn đã được tiếp nhận qua mạng.\n\nTrong thời gian sự cố, các thông báo cùng nội dung được gửi nhiều lần. Có người nói không chịu nổi việc cứ vài phút lại có thông báo. Bên vận hành tưởng rằng tăng số lần báo sẽ giúp người dùng yên tâm, nhưng điều họ cần biết không phải bản thân sự thật rằng sự cố vẫn tiếp diễn, mà là khi nào và bằng cách nào họ có thể đăng ký.\n\nVì vậy nhân viên cân nhắc liệu có thể tập trung hồ sơ tiếp nhận tạm qua điện thoại và hồ sơ trực tuyến vào một nơi hay không. Họ quyết định thử cấp số đặt chỗ trước và đối chiếu bằng cùng số đó sau khi khôi phục. Họ cũng quyết định ghi rõ cách đăng ký thay thế trong thông báo và không lặp thông báo khi không có thay đổi. Ngay cả để duy trì sự tiện lợi của việc trực tuyến hóa, cần dự liệu trường hợp hệ thống không còn sử dụng được.",
    "questions": [
      {
        "q": "障害中に紙で受け付けたことの問題点は何か。",
        "questionVi": "Vấn đề của việc tiếp nhận trên giấy lúc hệ thống lỗi là gì?",
        "evidenceJp": "復旧後、すでにオンラインで受け付けた予約と重複しているものを見つけるのに時間がかかった。",
        "a": "オンラインの記録との重複を確認する作業が増えたこと。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "紙での受付内容をオンラインに移す際、予約の受付順が分からなくなったこと。",
            "vi": "Khi chuyển nội dung tiếp nhận trên giấy sang trực tuyến, không còn biết thứ tự nhận đặt chỗ.",
            "explanationVi": "Vấn đề được nêu là mất thời gian tìm những đơn trùng, không phải mất thứ tự tiếp nhận."
          },
          {
            "jp": "オンラインの記録との重複を確認する作業が増えたこと。",
            "vi": "Phát sinh thêm công việc kiểm tra trùng với hồ sơ trực tuyến.",
            "explanationVi": "Đúng: việc phát hiện các đơn trùng tốn thời gian sau khi khôi phục."
          },
          {
            "jp": "電話での申し込みが禁止されていたこと。",
            "vi": "Việc đăng ký qua điện thoại bị cấm.",
            "explanationVi": "Trái với việc nhân viên đã tiếp nhận qua điện thoại."
          },
          {
            "jp": "予約番号がオンラインでは使えなくなったこと。",
            "vi": "Số đặt chỗ không dùng được trên mạng.",
            "explanationVi": "Cấp số trước là phương án mới đề xuất, không phải vấn đề được mô tả."
          }
        ]
      },
      {
        "q": "利用者と運営側の認識の違いとして最も適切なものはどれか。",
        "questionVi": "Điều nào mô tả đúng nhất khác biệt nhận thức giữa người dùng và bên vận hành?",
        "evidenceJp": "利用者が知りたかったのは障害が続いているという事実そのものより、いつ、どのような方法で申し込めるかという情報だった。",
        "a": "運営側は通知の頻度を重視し、利用者は実際に取れる行動を知りたかった。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "利用者は障害について一切知らせてほしくないと思っていた。",
            "vi": "Người dùng hoàn toàn không muốn được báo về lỗi.",
            "explanationVi": "Bài không phủ nhận nhu cầu nhận thông báo; chỉ phản đối lặp nội dung và thiếu chỉ dẫn."
          },
          {
            "jp": "運営側は電話予約をなくしたかったが、利用者は電話だけを望んだ。",
            "vi": "Bên vận hành muốn bỏ điện thoại, người dùng chỉ muốn điện thoại.",
            "explanationVi": "Không có căn cứ rằng người dùng chỉ muốn điện thoại."
          },
          {
            "jp": "運営側は通知の頻度を重視し、利用者は実際に取れる行動を知りたかった。",
            "vi": "Bên vận hành coi trọng tần suất báo, người dùng muốn biết hành động thực tế có thể làm.",
            "explanationVi": "Đúng: nêu cả hai góc nhìn và phù hợp với thông tin người dùng cần."
          },
          {
            "jp": "運営側は復旧状況を知らせようとし、利用者は復旧の正確な時刻だけを求めていた。",
            "vi": "Bên vận hành muốn báo tình hình khôi phục, còn người dùng chỉ muốn biết giờ khôi phục chính xác.",
            "explanationVi": "Người dùng muốn biết cả khi nào và bằng phương thức nào có thể đăng ký, không chỉ giờ khôi phục."
          }
        ]
      },
      {
        "q": "筆者の考えに最も合う取り組みはどれか。",
        "questionVi": "Giải pháp nào phù hợp nhất với quan điểm tác giả?",
        "evidenceJp": "オンライン化の利便性を維持するためにも、それが使えなくなった場合を想定しておく必要がある。",
        "a": "通常の仕組みと代替受付の整合性を事前に確かめる。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "障害が起きる可能性があるため、オンライン化を取りやめる。",
            "vi": "Bỏ trực tuyến hóa vì có thể xảy ra lỗi.",
            "explanationVi": "Tác giả muốn duy trì tiện lợi của trực tuyến hóa, không phải hủy bỏ."
          },
          {
            "jp": "障害時の受付方法を増やし、復旧後のデータ管理はそれぞれの担当者に任せる。",
            "vi": "Tăng phương thức tiếp nhận khi có sự cố và giao quản lý dữ liệu sau khôi phục cho từng người phụ trách.",
            "explanationVi": "Bài yêu cầu liên kết hồ sơ thay thế với hệ thống chính, không để quản lý tách rời."
          },
          {
            "jp": "利用者が不安にならないよう、同じ通知をさらに頻繁に出す。",
            "vi": "Gửi thông báo giống nhau thường xuyên hơn để người dùng không lo.",
            "explanationVi": "Là cách làm đã gây bất tiện, không đáp ứng thông tin cần thiết."
          },
          {
            "jp": "通常の仕組みと代替受付の整合性を事前に確かめる。",
            "vi": "Xác minh trước khả năng đồng bộ giữa cơ chế thông thường và tiếp nhận thay thế.",
            "explanationVi": "Đúng: thiết kế cả quy trình khi hệ thống chính không hoạt động, tránh trùng dữ liệu."
          }
        ]
      }
    ]
  },
  {
    "start": 67,
    "title": "Kế thừa không đồng nghĩa với giữ nguyên mọi thứ",
    "titleJp": "受け継ぐことと変えないこと",
    "passage": "家族で営む木工の工房では、道具の置き場所が人によって違い、作業のたびに探すことがあった。兄は「弟ときたら、また道具を出しっぱなしにしている」と不満を口にした。ところが弟に理由を尋ねると、作業が途中で変わったときにどこへ戻せばよいのか分かりにくいという答えが返ってきた。そこで道具の写真を棚に貼り、誰でも置き場所を確認できるようにした。\n\n姉が注文の帳簿を電子化してからというもの、受注内容を確認する時間が短くなった。ただし、電話で注文する昔からの顧客までオンライン注文に変える必要はないと考え、電話の内容も同じ帳簿に入力することにした。変えるべきなのは顧客との関係ではなく、工房の内部で情報を扱う方法だったのである。\n\n先代は引退の挨拶で、この工房が地域の人々に長く愛されることを願ってやまないと語った。技術の継承というと、従来のやり方をそのまま残すことが重要だと思われがちだ。しかし、作り手が無理なく仕事を続け、顧客の信頼を保てるようにすることも、技術を次の世代に伝える条件の一つではないだろうか。",
    "translationVi": "Ở một xưởng mộc do gia đình điều hành, vị trí dụng cụ mỗi người một khác nên có lúc phải tìm mỗi khi làm việc. Người anh than rằng cậu em lại để dụng cụ bừa ra. Tuy nhiên khi hỏi lý do, em nói rằng lúc công việc thay đổi giữa chừng thì khó biết nên trả dụng cụ về đâu. Vì vậy họ dán ảnh dụng cụ lên kệ để ai cũng có thể xác nhận chỗ cất.\n\nKể từ khi chị số hóa sổ đơn hàng, thời gian xác nhận nội dung đơn giảm xuống. Tuy nhiên chị cho rằng không cần bắt khách lâu năm vốn đặt qua điện thoại chuyển sang đặt trực tuyến, nên nhập cả nội dung cuộc gọi vào cùng sổ. Thứ cần thay đổi không phải mối quan hệ với khách mà là cách xử lý thông tin trong nội bộ xưởng.\n\nNgười tiền nhiệm nói trong lời phát biểu nghỉ hưu rằng ông tha thiết mong xưởng được người dân địa phương yêu mến lâu dài. Nói đến kế thừa kỹ thuật, người ta thường cho rằng điều quan trọng là giữ nguyên phương pháp trước đây. Nhưng liệu tạo điều kiện cho người thợ tiếp tục công việc mà không quá sức và giữ lòng tin của khách chẳng phải cũng là một điều kiện để truyền kỹ thuật cho thế hệ sau hay sao?",
    "questions": [
      {
        "q": "道具の片付け方を改善したのはなぜか。",
        "questionVi": "Vì sao họ cải thiện cách cất dụng cụ?",
        "evidenceJp": "作業が途中で変わったときにどこへ戻せばよいのか分かりにくいという答えが返ってきた。",
        "a": "片付けを忘れる人を責めるだけでは、仕組み上の問題が解決しないと分かったから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "片付けを忘れる人を責めるだけでは、仕組み上の問題が解決しないと分かったから。",
            "vi": "Vì nhận ra chỉ trách người quên dọn không giải quyết được vấn đề của cơ chế.",
            "explanationVi": "Đúng: hỏi lý do cho thấy không rõ vị trí cất, nên cải thiện thông tin trực quan."
          },
          {
            "jp": "弟が道具を使う仕事を辞めることになったから。",
            "vi": "Vì em trai quyết định bỏ công việc dùng dụng cụ.",
            "explanationVi": "Bài không nói em bỏ việc."
          },
          {
            "jp": "道具を棚に戻す手順を家族全員で統一すれば、途中で作業を変える必要がなくなると考えたから。",
            "vi": "Vì cho rằng thống nhất cách cất dụng cụ cho cả nhà sẽ không cần đổi công việc giữa chừng.",
            "explanationVi": "Họ cải thiện thông tin về chỗ cất để xử lý cả khi công việc thay đổi, không nhằm ngăn thay đổi công việc."
          },
          {
            "jp": "作業の途中で道具を片付けることを禁止したかったから。",
            "vi": "Vì muốn cấm cất dụng cụ giữa chừng.",
            "explanationVi": "Trái mục đích làm rõ vị trí trả dụng cụ."
          }
        ]
      },
      {
        "q": "姉が電子化に際して守ろうとしたことは何か。",
        "questionVi": "Chị muốn giữ điều gì khi số hóa?",
        "evidenceJp": "変えるべきなのは顧客との関係ではなく、工房の内部で情報を扱う方法だったのである。",
        "a": "顧客との関係を保ちながら、工房内の記録方法を統一すること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "顧客の注文方法に関係なく、すべて紙の帳簿に戻すこと。",
            "vi": "Bất kể cách đặt, quay lại toàn bộ sổ giấy.",
            "explanationVi": "Chị đã số hóa hồ sơ, không quay lại giấy."
          },
          {
            "jp": "電話注文を残しつつ、オンライン注文とは別の帳簿で管理すること。",
            "vi": "Giữ đặt hàng qua điện thoại, đồng thời quản lý bằng sổ riêng với đặt hàng trực tuyến.",
            "explanationVi": "Chị nhập cả nội dung điện thoại vào cùng sổ, mục tiêu là thống nhất ghi chép nội bộ."
          },
          {
            "jp": "顧客との関係を保ちながら、工房内の記録方法を統一すること。",
            "vi": "Giữ quan hệ khách hàng đồng thời thống nhất cách lưu hồ sơ trong xưởng.",
            "explanationVi": "Đúng: số hóa phía nội bộ và giữ lựa chọn đặt hàng của khách."
          },
          {
            "jp": "昔からの顧客の注文を優先し、新規顧客を制限すること。",
            "vi": "Ưu tiên khách cũ và hạn chế khách mới.",
            "explanationVi": "Không có thông tin giới hạn khách mới."
          }
        ]
      },
      {
        "q": "筆者が考える技術の継承とは何か。",
        "questionVi": "Tác giả hiểu việc kế thừa kỹ thuật là gì?",
        "evidenceJp": "作り手が無理なく仕事を続け、顧客の信頼を保てるようにすることも、技術を次の世代に伝える条件の一つではないだろうか。",
        "a": "大切な技術や関係を保ちつつ、継続を妨げる仕事の進め方は改善する。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "技術を守るためには、道具の管理も含めて一切変えてはならない。",
            "vi": "Để giữ kỹ thuật, không được thay đổi gì kể cả quản lý dụng cụ.",
            "explanationVi": "Bài phản biện việc giữ nguyên toàn bộ cách làm."
          },
          {
            "jp": "大切な技術や関係を保ちつつ、継続を妨げる仕事の進め方は改善する。",
            "vi": "Giữ kỹ thuật và mối quan hệ quan trọng, đồng thời cải thiện cách làm cản trở sự tiếp tục.",
            "explanationVi": "Đúng: tổng hợp ví dụ về dụng cụ và sổ sách với kết luận."
          },
          {
            "jp": "従来の技術を記録した上で、新しい設備に置き換えることが継承の中心になる。",
            "vi": "Ghi chép kỹ thuật cũ rồi thay bằng thiết bị mới là trọng tâm kế thừa.",
            "explanationVi": "Bài nhấn mạnh giữ kỹ thuật cốt lõi, cải thiện cách quản lý để tiếp tục công việc."
          },
          {
            "jp": "先代の希望に応えるため、利益が出なくても仕事量を増やす。",
            "vi": "Để đáp ứng nguyện vọng người tiền nhiệm, tăng việc dù không có lãi.",
            "explanationVi": "Không có căn cứ; còn trái ý người thợ làm việc không quá sức."
          }
        ]
      }
    ]
  },
  {
    "start": 70,
    "title": "Độ tin cậy đến từ phạm vi xác minh rõ ràng",
    "titleJp": "確認範囲を示すことの意味",
    "passage": "ある団体が利用者の満足度調査を公表することになった。担当者は、回答者の一部について同じ人の回答が二重に数えられている可能性に気づいた。結果いかんでは平均値が変わるおそれがあり、担当者は公表を延期したいと申し出た。一方、責任者の中には「十分な回答数があるから結論は変わらない」と言ってはばからない人もいた。\n\n実際に全件を調べ直すには時間がかかる。だが、すべての回答を再確認しないまでも、重複が疑われる記録と、結論に直接関わる項目は確認できる。そこで集計の方法を点検し、確認できた数字だけを先にまとめた。確認が終わっていない数字については、理由と今後の予定を別に示すことにした。\n\n調査の価値は、見栄えのよい結果を示すことだけにあるのではない。何をどこまで確かめたかを読者が理解できれば、結果をどの範囲で利用できるか判断できる。提出者の所属や公表予定日のいかんを問わず、同じ確認基準を適用することが、調査への信頼を支える。",
    "translationVi": "Một tổ chức chuẩn bị công bố khảo sát mức độ hài lòng của người dùng. Người phụ trách nhận ra có khả năng một phần câu trả lời của cùng một người bị tính hai lần. Tùy kết quả, giá trị trung bình có thể thay đổi nên người phụ trách đề nghị hoãn công bố. Mặt khác, trong số người chịu trách nhiệm có người không ngần ngại khẳng định rằng vì số lượng câu trả lời đủ nhiều nên kết luận không thay đổi.\n\nTrên thực tế, điều tra lại toàn bộ cần thời gian. Tuy nhiên, dù không xác nhận lại mọi câu trả lời, vẫn có thể kiểm tra hồ sơ nghi trùng và các mục liên quan trực tiếp tới kết luận. Vì vậy họ kiểm tra cách tổng hợp và trước tiên tập hợp những số liệu đã xác nhận. Đối với số liệu chưa xác nhận xong, họ quyết định trình bày riêng lý do và lịch tiếp theo.\n\nGiá trị khảo sát không chỉ nằm ở việc trình bày kết quả đẹp mắt. Nếu người đọc hiểu đã xác minh điều gì và đến đâu, họ có thể quyết định sử dụng kết quả trong phạm vi nào. Việc áp dụng cùng tiêu chuẩn xác nhận, bất kể đơn vị người nộp hay ngày dự kiến công bố, là nền tảng của lòng tin vào khảo sát.",
    "questions": [
      {
        "q": "担当者が公表の延期を申し出た理由は何か。",
        "questionVi": "Vì sao người phụ trách đề nghị hoãn công bố?",
        "evidenceJp": "結果いかんでは平均値が変わるおそれがあり、担当者は公表を延期したいと申し出た。",
        "a": "回答の重複によって、集計結果が変わる可能性があったから。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "重複回答を除くと必要な回答数を下回ることが確認されたから。",
            "vi": "Vì đã xác nhận nếu loại câu trả lời trùng thì số lượng còn lại dưới mức cần thiết.",
            "explanationVi": "Chưa xác nhận trùng hay thiếu số lượng; chỉ có khả năng giá trị trung bình thay đổi."
          },
          {
            "jp": "責任者の発言を取り消してほしかったから。",
            "vi": "Vì muốn người chịu trách nhiệm rút phát ngôn.",
            "explanationVi": "Lý do chính là nghi ngờ trùng làm thay đổi kết quả, không phải mâu thuẫn cá nhân."
          },
          {
            "jp": "回答の重複によって、集計結果が変わる可能性があったから。",
            "vi": "Vì việc trùng câu trả lời có khả năng làm thay đổi kết quả tổng hợp.",
            "explanationVi": "Đúng: người phụ trách chưa khẳng định sai số, chỉ nhận ra rủi ro cần kiểm chứng."
          },
          {
            "jp": "公表する数字をすべて新しい項目に置き換えたかったから。",
            "vi": "Vì muốn thay toàn bộ số liệu công bố bằng mục mới.",
            "explanationVi": "Không có kế hoạch thay câu hỏi khảo sát."
          }
        ]
      },
      {
        "q": "団体が取った対応の特徴は何か。",
        "questionVi": "Đặc điểm của cách xử lý mà tổ chức thực hiện là gì?",
        "evidenceJp": "確認が終わっていない数字については、理由と今後の予定を別に示すことにした。",
        "a": "重要な箇所を優先して確認し、未確認の範囲を明確に区別する。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "重要な箇所を優先して確認し、未確認の範囲を明確に区別する。",
            "vi": "Ưu tiên xác nhận điểm quan trọng và phân biệt rõ phần chưa kiểm.",
            "explanationVi": "Đúng: giải pháp cân bằng thời gian và tính minh bạch."
          },
          {
            "jp": "確認に時間がかかる項目を、説明なしで調査対象から外す。",
            "vi": "Loại khỏi khảo sát các mục mất thời gian mà không giải thích.",
            "explanationVi": "Trái yêu cầu trình bày lý do và lịch tiếp theo."
          },
          {
            "jp": "回答数が十分なら、重複を無視して公表する。",
            "vi": "Nếu đủ số lượng, bỏ qua trùng lặp rồi công bố.",
            "explanationVi": "Là ý kiến chưa được chứng minh của một người chịu trách nhiệm."
          },
          {
            "jp": "重複の疑いがある回答を先に除外し、それ以外の数値だけを確定する。",
            "vi": "Loại trước các câu trả lời nghi trùng và chỉ xác định những số liệu còn lại.",
            "explanationVi": "Bài nói kiểm tra các bản ghi nghi trùng chứ không loại bỏ chúng khi chưa xác minh."
          }
        ]
      },
      {
        "q": "筆者が読者の立場から重視していることは何か。",
        "questionVi": "Từ góc nhìn người đọc, tác giả coi trọng điều gì?",
        "evidenceJp": "何をどこまで確かめたかを読者が理解できれば、結果をどの範囲で利用できるか判断できる。",
        "a": "結果の根拠と確認の限界が分かり、利用の可否を判断できること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "結果の数字が当初の予想と一致していること。",
            "vi": "Số liệu khớp dự đoán ban đầu.",
            "explanationVi": "Tính tin cậy không phụ thuộc việc khớp dự đoán."
          },
          {
            "jp": "調査を担当した部署の評判が高いこと。",
            "vi": "Uy tín bộ phận khảo sát cao.",
            "explanationVi": "Bài nhấn mạnh cùng tiêu chuẩn bất kể đơn vị."
          },
          {
            "jp": "読者が確認の済んだ結果を利用できるよう、公表日までにすべての数値を確定すること。",
            "vi": "Xác định tất cả số liệu trước ngày công bố để độc giả dùng kết quả đã kiểm tra.",
            "explanationVi": "Bài cho phép phân biệt phần đã kiểm với chưa kiểm và áp dụng tiêu chuẩn bất kể ngày công bố."
          },
          {
            "jp": "結果の根拠と確認の限界が分かり、利用の可否を判断できること。",
            "vi": "Hiểu căn cứ và giới hạn xác minh để quyết định có thể sử dụng kết quả hay không.",
            "explanationVi": "Đúng: đây là mục tiêu minh bạch nêu trong kết luận."
          }
        ]
      }
    ]
  },
  {
    "start": 73,
    "title": "Đầu tư thiết bị và phát triển con người",
    "titleJp": "設備への投資と人材育成",
    "passage": "ある工房は、加工の精度を高めるために百万円からする工作機械を導入した。ところが、担当者によって測定方法が異なるため、機械を入れ替えただけでは製品のばらつきは減らなかった。新任の班長は、自分が測定を担当すればすぐに解決できると考えたが、それでは自分の不在時に対応できない。\n\n班長ともなると、自分の作業を正確に行うだけでなく、班全体が同じ水準で仕事をできるようにする必要がある。そこで、熟練者に測定時の注意点を説明してもらい、その内容を写真付きの手順書にまとめた。ただし、手順書を配っただけで教育が終わったとは考えず、新人が測定する様子を確認し、疑問点があれば手順書自体を修正した。\n\n数か月後、熟練者の指導と新しい設備が相まって、不良の発生が減った。班長はこの結果を機械の性能だけによるものとして報告しなかった。どの作業を標準化したかも記録したのである。ほかの工房が同じ機械を購入しても、測定方法が統一されていなければ、同様の成果が得られるとは限らないからだ。",
    "translationVi": "Một xưởng đưa vào máy công cụ giá tới một triệu yên để nâng cao độ chính xác gia công. Tuy nhiên cách đo mỗi người phụ trách một khác nên chỉ đổi máy không làm giảm độ sai lệch sản phẩm. Tổ trưởng mới nghĩ nếu tự phụ trách đo sẽ giải quyết ngay được, nhưng như thế khi vắng mặt sẽ không xử lý được.\n\nMột khi là tổ trưởng, không chỉ cần làm chính xác việc mình mà phải giúp cả tổ làm việc ở cùng một trình độ. Vì vậy ông nhờ người lành nghề giải thích điểm cần lưu ý lúc đo và tổng hợp nội dung thành quy trình có ảnh. Tuy nhiên không coi phát tài liệu là kết thúc đào tạo; ông quan sát người mới đo và nếu có thắc mắc thì sửa chính tài liệu.\n\nVài tháng sau, sự hướng dẫn của người lành nghề kết hợp thiết bị mới giúp giảm sản phẩm lỗi. Tổ trưởng không báo cáo kết quả như thể chỉ do tính năng máy. Ông ghi cả công việc nào đã được chuẩn hóa. Bởi ngay cả xưởng khác mua cùng máy, nếu cách đo không thống nhất, chưa chắc thu được thành quả tương tự.",
    "questions": [
      {
        "q": "新任の班長が自分で測定を担当する案を採用しなかったのはなぜか。",
        "questionVi": "Vì sao tổ trưởng mới không chọn phương án tự đo?",
        "evidenceJp": "それでは自分の不在時に対応できない。",
        "a": "班全体で安定した品質を維持するという目的を達成できないから。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "班長が測定に専念すると、熟練者の指導を受ける時間が確保できなくなるから。",
            "vi": "Vì nếu tổ trưởng chuyên đo thì không còn thời gian được thợ lành nghề hướng dẫn.",
            "explanationVi": "Lý do trực tiếp là khi tổ trưởng vắng mặt, tổ không thể tự xử lý; bài không nêu thiếu thời gian học."
          },
          {
            "jp": "班全体で安定した品質を維持するという目的を達成できないから。",
            "vi": "Vì không thể đạt mục tiêu duy trì chất lượng ổn định cho toàn tổ.",
            "explanationVi": "Đúng: phụ thuộc một người sẽ gây khó khi người đó vắng mặt."
          },
          {
            "jp": "測定を行うことが班長の職務として禁止されていたから。",
            "vi": "Vì đo đạc bị cấm đối với tổ trưởng.",
            "explanationVi": "Không có quy định cấm nào được nêu."
          },
          {
            "jp": "新しい測定機械の価格が予算を超えていたから。",
            "vi": "Vì giá máy mới vượt ngân sách.",
            "explanationVi": "Máy đã được đưa vào, không phải lý do."
          }
        ]
      },
      {
        "q": "手順書の活用方法として適切なものはどれか。",
        "questionVi": "Cách sử dụng tài liệu quy trình nào được thực hiện?",
        "evidenceJp": "疑問点があれば手順書自体を修正した。",
        "a": "実際の作業を確認し、手順書の分かりにくい点も改善した。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "熟練者の説明をそのまま保存し、新人には自由に解釈させた。",
            "vi": "Lưu nguyên giải thích của thợ lành nghề và để người mới tự diễn giải.",
            "explanationVi": "Bài mô tả theo dõi cách người mới đo và giải quyết thắc mắc."
          },
          {
            "jp": "測定結果が悪い新人に限り、手順書を渡した。",
            "vi": "Chỉ phát tài liệu cho người mới có kết quả đo kém.",
            "explanationVi": "Không có giới hạn như vậy."
          },
          {
            "jp": "手順書の内容を変えずに、疑問が出た箇所だけ熟練者が個別に説明するようにした。",
            "vi": "Giữ nguyên tài liệu và để thợ lành nghề giải thích riêng chỗ phát sinh thắc mắc.",
            "explanationVi": "Bài nói sửa chính tài liệu khi có thắc mắc, không giữ nguyên nội dung."
          },
          {
            "jp": "実際の作業を確認し、手順書の分かりにくい点も改善した。",
            "vi": "Xác nhận thao tác thực tế và cải thiện cả chỗ khó hiểu của tài liệu.",
            "explanationVi": "Đúng: dùng phản hồi từ thực hành để hoàn thiện tài liệu."
          }
        ]
      },
      {
        "q": "他の工房がこの事例を参考にする際、筆者が最も重視することは何か。",
        "questionVi": "Khi xưởng khác tham khảo trường hợp này, điều tác giả coi trọng nhất là gì?",
        "evidenceJp": "測定方法が統一されていなければ、同様の成果が得られるとは限らないからだ。",
        "a": "設備と教育の両面で成果が出た条件を把握すること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "同じ機械を購入し、熟練者が使っていた測定条件だけを再現すること。",
            "vi": "Mua cùng máy và chỉ tái hiện các điều kiện đo mà người lành nghề đã dùng.",
            "explanationVi": "Bài nhấn mạnh cả chuẩn hóa thao tác và giáo dục để cả tổ duy trì chất lượng, không chỉ điều kiện đo của một người."
          },
          {
            "jp": "熟練者だけがすべての測定を担当すること。",
            "vi": "Chỉ người lành nghề thực hiện toàn bộ đo đạc.",
            "explanationVi": "Trái mục tiêu đào tạo cả tổ."
          },
          {
            "jp": "設備と教育の両面で成果が出た条件を把握すること。",
            "vi": "Nắm điều kiện tạo thành quả ở cả thiết bị lẫn đào tạo.",
            "explanationVi": "Đúng: bài giải thích sự cộng hưởng và lý do lưu cả chuẩn hóa thao tác."
          },
          {
            "jp": "不良の数が減るまで、他の工房との情報交換を避けること。",
            "vi": "Tránh trao đổi thông tin với xưởng khác đến khi lỗi giảm.",
            "explanationVi": "Không có khuyến nghị này."
          }
        ]
      }
    ]
  },
  {
    "start": 76,
    "title": "Bảo tồn giá trị và cải tiến cách tiếp cận",
    "titleJp": "価値を守りながら見せ方を変える",
    "passage": "ある工芸展では、来場者から「配色といい照明といい、作品の魅力がよく伝わる」という感想が寄せられた。一方、作品の作り方について質問する人は少なかった。主催者は展示の評価が高いことに満足していたが、来場者が製作の背景まで理解しているかどうかは、感想だけでは分からないと考えた。\n\n会期中、強い雨が吹き込み、窓際といわず床といわず水でぬれた。幸い作品は無事だったが、雨天時には通路の一部を閉鎖しなければならなかった。そこで主催者は展示場所を変更するだけでなく、会場に来られない人にも製作過程を知ってもらうため、短い映像を公開した。\n\n映像では昔ながらの製法を紹介するとともに、実際には安全上の理由から道具の一部を改良していることも説明した。従来の製法を大切にすることは、あらゆる道具を昔のまま残すこととは違う。来場者が作品を見て得る印象に加え、なぜその方法が選ばれているのかを知る機会を作ることが、伝統への理解を深めるのではないだろうか。",
    "translationVi": "Tại một triển lãm thủ công, khách gửi nhận xét rằng cả phối màu lẫn ánh sáng đều truyền tải tốt sức hấp dẫn của tác phẩm. Mặt khác, ít người hỏi về cách làm tác phẩm. Bên tổ chức hài lòng với đánh giá cao về trưng bày nhưng cho rằng chỉ dựa vào nhận xét không biết được khách có hiểu bối cảnh chế tác hay không.\n\nTrong thời gian triển lãm, mưa tạt mạnh làm cả khu cạnh cửa sổ lẫn sàn đều ướt. May mắn tác phẩm không sao, nhưng lúc mưa phải đóng một phần lối đi. Vì vậy bên tổ chức không chỉ đổi chỗ trưng bày mà còn công bố video ngắn để những người không thể đến cũng biết quá trình chế tác.\n\nTrong video, họ giới thiệu phương pháp chế tác truyền thống đồng thời giải thích rằng thực tế một phần dụng cụ được cải tiến vì lý do an toàn. Trân trọng cách chế tác trước đây khác với giữ nguyên mọi dụng cụ như xưa. Ngoài ấn tượng khi xem tác phẩm, liệu tạo cơ hội để khách hiểu tại sao phương pháp đó được chọn chẳng phải giúp hiểu sâu hơn về truyền thống hay sao?",
    "questions": [
      {
        "q": "主催者が来場者の感想だけでは十分でないと考えた理由は何か。",
        "questionVi": "Vì sao bên tổ chức cho rằng chỉ nhận xét khách là chưa đủ?",
        "evidenceJp": "来場者が製作の背景まで理解しているかどうかは、感想だけでは分からないと考えた。",
        "a": "見た目への評価が高くても、製作の背景への理解が深まったとは限らないから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "見た目への評価が高くても、製作の背景への理解が深まったとは限らないから。",
            "vi": "Vì đánh giá cao hình thức không đồng nghĩa đã hiểu sâu bối cảnh chế tác.",
            "explanationVi": "Đúng: phân biệt ấn tượng thẩm mỹ với hiểu quá trình và lý do."
          },
          {
            "jp": "来場者の感想の大半が照明への苦情だったから。",
            "vi": "Vì đa số nhận xét phàn nàn ánh sáng.",
            "explanationVi": "Bài nêu nhận xét tích cực về ánh sáng."
          },
          {
            "jp": "製作方法についての質問が少なかったため、来場者の関心が作品の外見に限られていると判断したから。",
            "vi": "Vì ít câu hỏi về cách chế tác nên kết luận khách chỉ quan tâm hình thức tác phẩm.",
            "explanationVi": "Bài không khẳng định mối quan tâm chỉ giới hạn ở hình thức; vấn đề là chưa đủ căn cứ đánh giá mức hiểu bối cảnh."
          },
          {
            "jp": "展示品が雨で破損し、感想が信用できなくなったから。",
            "vi": "Vì đồ bị mưa làm hỏng nên nhận xét không đáng tin.",
            "explanationVi": "Tác phẩm may mắn không hư hại."
          }
        ]
      },
      {
        "q": "映像を公開した目的として最も適切なものはどれか。",
        "questionVi": "Mục đích công bố video nào phù hợp nhất?",
        "evidenceJp": "会場に来られない人にも製作過程を知ってもらうため、短い映像を公開した。",
        "a": "会場へ来られなくても、作品が作られる過程を学べるようにするため。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "雨天時の展示場所の変更を知らせ、来場者が作品を見逃さないようにするため。",
            "vi": "Để thông báo việc đổi chỗ trưng bày khi mưa, giúp khách không bỏ lỡ tác phẩm.",
            "explanationVi": "Video nhằm giúp người không thể đến tìm hiểu quá trình chế tác, không chỉ chỉ dẫn chỗ trưng bày."
          },
          {
            "jp": "展示の照明や配色への評価を集め直すため。",
            "vi": "Để thu thập lại đánh giá về ánh sáng và phối màu.",
            "explanationVi": "Không phải mục đích nêu trong bài."
          },
          {
            "jp": "会場へ来られなくても、作品が作られる過程を学べるようにするため。",
            "vi": "Để dù không đến hội trường cũng học được quá trình làm tác phẩm.",
            "explanationVi": "Đúng: mở rộng cơ hội tiếp cận cho người không đến được."
          },
          {
            "jp": "伝統工芸の体験をすべて映像に置き換えるため。",
            "vi": "Để thay toàn bộ trải nghiệm thủ công bằng video.",
            "explanationVi": "Bài chỉ bổ sung hình thức tiếp cận, không bỏ toàn bộ trải nghiệm."
          }
        ]
      },
      {
        "q": "筆者が伝統への理解を深めるために必要だと考えていることは何か。",
        "questionVi": "Tác giả cho rằng điều gì cần thiết để hiểu sâu truyền thống?",
        "evidenceJp": "なぜその方法が選ばれているのかを知る機会を作ることが、伝統への理解を深めるのではないだろうか。",
        "a": "製法の背景や、守る部分と改良する部分の理由を伝えること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "従来の製法と改良した道具を紹介し、来場者にどちらの方法が優れているか判断してもらうこと。",
            "vi": "Giới thiệu cách chế tác cũ và dụng cụ cải tiến để khách đánh giá cách nào ưu việt hơn.",
            "explanationVi": "Bài muốn giải thích lý do lựa chọn phương pháp và cải tiến, không yêu cầu xếp hạng ưu việt."
          },
          {
            "jp": "製法の背景や、守る部分と改良する部分の理由を伝えること。",
            "vi": "Truyền đạt bối cảnh chế tác và lý do phần giữ nguyên, phần cải tiến.",
            "explanationVi": "Đúng: phù hợp cả ví dụ cải tiến an toàn lẫn kết luận."
          },
          {
            "jp": "現代の製法を採用していることを来場者に知らせないこと。",
            "vi": "Không cho khách biết có sử dụng phương pháp hiện đại.",
            "explanationVi": "Bài nhấn mạnh giải thích việc cải tiến dụng cụ."
          },
          {
            "jp": "作品を評価する際に、見た目を一切考慮しないこと。",
            "vi": "Không xét hình thức khi đánh giá tác phẩm.",
            "explanationVi": "Tác giả nói ngoài ấn tượng thẩm mỹ còn cần hiểu lý do, không phủ nhận thẩm mỹ."
          }
        ]
      }
    ]
  },
  {
    "start": 79,
    "title": "Lịch sự không thay thế cho quy trình",
    "titleJp": "丁寧さと手続きの両立",
    "passage": "ある地域の団体では、催しの後、協力企業への御礼かたがた活動報告書を届けていた。代表は訪問の際、「お忙しいところお時間をいただき、ありがとうございます」と挨拶し、協力への感謝を伝えていた。こうしたやり取りは、相手との信頼関係を維持する上で大切な機会になっていた。\n\nところが、次回の催しの準備中、ある担当者が協力企業から口頭で了承を得たことを理由に、団体内の承認を省いて案内文を公表しようとした。代表は、緊急時ならいざ知らず、通常の変更で承認を省くべきではないと伝えた。協力企業が了承した内容と、団体が正式に決定する内容は必ずしも同じではないからだ。\n\nその後、団体は協力企業への説明と内部承認を並行して進められるよう、確認する項目を整理した。従来は一つの手続きが終わるまで次に進めなかったが、内容の確認を先に行うことで時間を短縮できた。ただし、正式な公表は双方の確認が取れた後とした。丁寧な言葉遣いは関係を築く助けになるが、決定の根拠を明確にする手続きに代わるものではない。",
    "translationVi": "Một tổ chức địa phương sau sự kiện thường nhân dịp cảm ơn mà mang báo cáo hoạt động đến doanh nghiệp hợp tác. Khi đến thăm, người đại diện chào rằng cảm ơn vì đã dành thời gian dù đang bận và bày tỏ lòng biết ơn vì sự hợp tác. Việc trao đổi như vậy trở thành cơ hội quan trọng để duy trì quan hệ tin cậy với đối tác.\n\nTuy nhiên khi chuẩn bị sự kiện tiếp theo, một người phụ trách lấy lý do đã được doanh nghiệp hợp tác đồng ý bằng lời để định bỏ phê duyệt nội bộ và công bố thông báo. Người đại diện nói nếu khẩn cấp thì còn khác, nhưng không nên bỏ phê duyệt với thay đổi thông thường. Bởi nội dung doanh nghiệp đồng ý và nội dung tổ chức chính thức quyết định không nhất thiết giống nhau.\n\nSau đó tổ chức sắp xếp các mục cần xác nhận để có thể đồng thời giải thích cho doanh nghiệp và phê duyệt nội bộ. Trước đây không thể tiến bước tiếp đến khi hoàn tất một thủ tục, nhưng nhờ xác nhận nội dung trước đã rút ngắn thời gian. Tuy nhiên, công bố chính thức chỉ sau khi cả hai bên đã xác nhận. Lời lẽ lịch sự giúp xây dựng quan hệ nhưng không thay thế cho thủ tục làm rõ căn cứ quyết định.",
    "questions": [
      {
        "q": "代表が案内文の公表を止めようとしたのはなぜか。",
        "questionVi": "Vì sao người đại diện muốn ngăn việc công bố thông báo?",
        "evidenceJp": "協力企業が了承した内容と、団体が正式に決定する内容は必ずしも同じではないからだ。",
        "a": "外部の了承だけでは団体としての正式な決定にならないから。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "協力企業の了承内容が、団体内で検討されている変更案と一致しないと判明したから。",
            "vi": "Vì đã phát hiện nội dung doanh nghiệp đồng ý không khớp phương án đang được xem xét trong tổ chức.",
            "explanationVi": "Bài chỉ nói hai nội dung không nhất thiết giống nhau, chưa xác định có bất đồng thực tế."
          },
          {
            "jp": "担当者が協力企業に丁寧な挨拶をしなかったから。",
            "vi": "Vì người phụ trách không chào hỏi lịch sự.",
            "explanationVi": "Không có lỗi chào hỏi nào được nêu."
          },
          {
            "jp": "次回の催しがすでに中止になっていたから。",
            "vi": "Vì sự kiện lần tới đã bị hủy.",
            "explanationVi": "Bài nói đang chuẩn bị, không nói hủy."
          },
          {
            "jp": "外部の了承だけでは団体としての正式な決定にならないから。",
            "vi": "Vì chỉ có đồng ý từ bên ngoài chưa trở thành quyết định chính thức của tổ chức.",
            "explanationVi": "Đúng: phân biệt phạm vi và chủ thể xác nhận."
          }
        ]
      },
      {
        "q": "団体が手続きを見直した後、何が変わったか。",
        "questionVi": "Sau khi tổ chức xem xét lại thủ tục, điều gì thay đổi?",
        "evidenceJp": "協力企業への説明と内部承認を並行して進められるよう、確認する項目を整理した。",
        "a": "必要な確認を並行して進めつつ、公表前には双方の確認をそろえることになった。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "協力企業との確認を先に済ませ、団体内の承認では変更点だけを確認することになった。",
            "vi": "Hoàn tất xác nhận với doanh nghiệp trước, rồi chỉ kiểm tra phần thay đổi khi duyệt nội bộ.",
            "explanationVi": "Quy trình mới tiến hành song song, không quy định ưu tiên xác nhận bên ngoài hoặc thu hẹp nội dung duyệt."
          },
          {
            "jp": "必要な確認を並行して進めつつ、公表前には双方の確認をそろえることになった。",
            "vi": "Tiến hành song song các xác nhận cần thiết nhưng vẫn có đủ xác nhận hai bên trước công bố.",
            "explanationVi": "Đúng: cải tiến thứ tự làm việc, không bỏ điều kiện công bố."
          },
          {
            "jp": "案内文の公表後に、協力企業と内部の了承を取るようになった。",
            "vi": "Sau khi công bố mới lấy đồng ý hai bên.",
            "explanationVi": "Bài nói công bố sau khi xác nhận cả hai."
          },
          {
            "jp": "緊急時のみに案内文を公表することになった。",
            "vi": "Chỉ công bố thông báo khi khẩn cấp.",
            "explanationVi": "Không có giới hạn đó."
          }
        ]
      },
      {
        "q": "本文の主張に最も近いものはどれか。",
        "questionVi": "Điều nào gần nhất với luận điểm bài?",
        "evidenceJp": "丁寧な言葉遣いは関係を築く助けになるが、決定の根拠を明確にする手続きに代わるものではない。",
        "a": "相手への配慮と必要な確認を両立させる工夫が重要だ。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "信頼関係があれば、形式的な承認は不要になる。",
            "vi": "Nếu đã tin nhau thì phê duyệt hình thức là không cần.",
            "explanationVi": "Trái luận điểm: tin cậy không thay thế phê duyệt."
          },
          {
            "jp": "手続きが正しければ、相手への感謝を伝える必要はない。",
            "vi": "Nếu thủ tục đúng thì không cần bày tỏ biết ơn.",
            "explanationVi": "Bài thừa nhận giá trị của giao tiếp lịch sự."
          },
          {
            "jp": "相手への配慮と必要な確認を両立させる工夫が重要だ。",
            "vi": "Quan trọng là có cách vừa quan tâm đối tác vừa xác nhận những điều cần thiết.",
            "explanationVi": "Đúng: giải pháp tổ chức quy trình song song minh họa sự cân bằng đó."
          },
          {
            "jp": "相手との信頼関係が十分に築けていない場合に限り、正式な確認手続きを徹底すべきだ。",
            "vi": "Chỉ khi chưa xây dựng đủ lòng tin với đối tác mới cần thực hiện kỹ thủ tục xác nhận chính thức.",
            "explanationVi": "Bài khẳng định sự lịch sự và lòng tin không thay thế thủ tục, không đặt điều kiện về mức độ tin cậy."
          }
        ]
      }
    ]
  },
  {
    "start": 82,
    "title": "Khi lời phê bình không còn giúp cải thiện",
    "titleJp": "批判が改善につながらなくなるとき",
    "passage": "ある団体の活動報告会で、担当者の説明に不備があるという指摘が出た。資料の数値に矛盾があるという指摘自体は妥当だったが、発言は次第に担当者の人格を否定するものになり、聞くにたえない言葉も飛び交った。司会者は発言を止め、数値の矛盾については別途調査すると伝えた。発言を止めたことで、問題そのものを隠そうとしていると受け取った参加者もいた。\n\n後日、団体は確認の結果を報告した。数値の訂正が必要だったことを認め、誤りが生じた経緯を説明した。報告の冒頭では、問題の発見に協力した人々に対し、感謝にたえないという言葉で謝意を示した。同時に、問題の指摘と個人への侮辱を区別する方針も明らかにした。\n\n報告を担当した新人は、その後の活動で評価され、表彰を受けた際に「光栄の至りです」と述べた。しかし団体は、表彰をもって以前の不備がなかったことにはしなかった。個人の努力を認めることと、組織として誤りを検証し続けることは両立する。批判を受け入れる仕組みを守るためには、どの発言も無条件に許すのではなく、事実を検討する機会が失われないようにすることが重要である。",
    "translationVi": "Tại buổi báo cáo hoạt động của một tổ chức, có ý kiến chỉ ra rằng lời giải thích của người phụ trách có thiếu sót. Bản thân việc chỉ ra mâu thuẫn số liệu là hợp lý, nhưng phát ngôn dần chuyển thành phủ nhận nhân cách người phụ trách, thậm chí có những lời khó nghe. Người điều hành ngắt lời người đang phát biểu và thông báo sẽ điều tra riêng mâu thuẫn số liệu. Một số người tham dự hiểu việc ngắt lời là muốn che giấu chính vấn đề.\n\nSau đó, tổ chức báo cáo kết quả xác nhận. Họ thừa nhận cần đính chính số liệu và giải thích quá trình phát sinh lỗi. Mở đầu báo cáo, họ bày tỏ lòng biết ơn sâu sắc với những người đã giúp phát hiện vấn đề. Đồng thời họ làm rõ phương châm phân biệt việc chỉ ra vấn đề với xúc phạm cá nhân.\n\nNgười mới phụ trách báo cáo được đánh giá cao trong các hoạt động sau đó và khi được tuyên dương đã nói rằng mình vô cùng vinh dự. Tuy nhiên tổ chức không lấy việc tuyên dương để coi như những thiếu sót trước đây chưa từng xảy ra. Việc công nhận nỗ lực cá nhân và tiếp tục kiểm chứng lỗi với tư cách tổ chức có thể cùng tồn tại. Để bảo vệ cơ chế tiếp nhận phê bình, điều quan trọng không phải cho phép vô điều kiện mọi phát ngôn mà là bảo đảm không mất cơ hội xem xét sự thật.",
    "questions": [
      {
        "q": "司会者が発言を止めた理由として最も適切なものはどれか。",
        "questionVi": "Lý do thích hợp nhất khiến người điều hành ngắt lời người đang phát biểu là gì?",
        "evidenceJp": "発言は次第に担当者の人格を否定するものになり、聞くにたえない言葉も飛び交った。",
        "a": "問題点の検討が個人への攻撃に変わっていたため。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "指摘された数値の矛盾がすでに解消されていたため。",
            "vi": "Vì mâu thuẫn số liệu đã được giải quyết.",
            "explanationVi": "Bài nói sẽ điều tra riêng, chưa giải quyết lúc đó."
          },
          {
            "jp": "問題点の検討が個人への攻撃に変わっていたため。",
            "vi": "Vì việc xem xét vấn đề đã chuyển thành công kích cá nhân.",
            "explanationVi": "Đúng: người điều hành dừng phần công kích nhưng vẫn cam kết điều tra."
          },
          {
            "jp": "新人の説明には一切問題がないと判断したため。",
            "vi": "Vì nhận định lời giải thích của người mới hoàn toàn không có vấn đề.",
            "explanationVi": "Trái chi tiết thừa nhận cần đính chính sau điều tra."
          },
          {
            "jp": "担当者の人格に関する発言から離れ、数値の矛盾をその場で確定しようとしたため。",
            "vi": "Vì muốn rời chủ đề nhân cách và xác định ngay mâu thuẫn số liệu tại buổi họp.",
            "explanationVi": "Người điều hành dừng công kích và thông báo sẽ điều tra riêng, không xác định ngay tại chỗ."
          }
        ]
      },
      {
        "q": "後日の報告で団体が示した姿勢はどれか。",
        "questionVi": "Tổ chức thể hiện thái độ nào trong báo cáo sau đó?",
        "evidenceJp": "数値の訂正が必要だったことを認め、誤りが生じた経緯を説明した。",
        "a": "数値の誤りを認める一方で、個人への侮辱は容認しないことを示した。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "数値の訂正を行ったため、発言の仕方については今後検討することにした。",
            "vi": "Vì đã đính chính số liệu nên quyết định để sau mới xem xét cách phát ngôn.",
            "explanationVi": "Báo cáo đồng thời thừa nhận lỗi và nêu rõ phương châm phân biệt chỉ ra vấn đề với xúc phạm."
          },
          {
            "jp": "批判の内容が正しければ、発言の仕方は問題にしないことにした。",
            "vi": "Nếu phê bình đúng thì không quan tâm cách phát ngôn.",
            "explanationVi": "Trái phương châm phân biệt chỉ ra vấn đề với xúc phạm."
          },
          {
            "jp": "数値の誤りを認める一方で、個人への侮辱は容認しないことを示した。",
            "vi": "Thừa nhận lỗi số liệu, đồng thời không dung túng xúc phạm cá nhân.",
            "explanationVi": "Đúng: hai việc được xử lý tách biệt."
          },
          {
            "jp": "今後は内部で発見した問題だけを調査することにした。",
            "vi": "Sau này chỉ điều tra vấn đề do nội bộ phát hiện.",
            "explanationVi": "Bài cảm ơn người giúp phát hiện vấn đề, không hạn chế nguồn chỉ ra lỗi."
          }
        ]
      },
      {
        "q": "新人の表彰についての記述は、何を示すために用いられているか。",
        "questionVi": "Chi tiết tuyên dương người mới được dùng để thể hiện điều gì?",
        "evidenceJp": "個人の努力を認めることと、組織として誤りを検証し続けることは両立する。",
        "a": "個人の評価と過去の問題の検証は別々に行うことができる。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "個人の評価と過去の問題の検証は別々に行うことができる。",
            "vi": "Có thể đánh giá cá nhân và kiểm chứng vấn đề cũ một cách riêng biệt.",
            "explanationVi": "Đúng: công nhận nỗ lực sau đó không xóa bỏ lỗi trước kia."
          },
          {
            "jp": "表彰によって担当者の能力が認められれば、以前の不備の検証は終了できる。",
            "vi": "Nếu năng lực được công nhận qua tuyên dương thì có thể kết thúc kiểm chứng thiếu sót trước đó.",
            "explanationVi": "Bài nói rõ tuyên dương không xóa bỏ việc kiểm chứng lỗi cũ."
          },
          {
            "jp": "新人への批判を全面的に禁止する必要がある。",
            "vi": "Cần cấm toàn bộ phê bình người mới.",
            "explanationVi": "Bài vẫn bảo vệ cơ hội xem xét sự thật."
          },
          {
            "jp": "組織よりも個人の努力を評価することが最優先である。",
            "vi": "Ưu tiên tuyệt đối đánh giá nỗ lực cá nhân hơn tổ chức.",
            "explanationVi": "Không có quan hệ ưu tiên tuyệt đối; tác giả nhấn mạnh sự song hành."
          }
        ]
      }
    ]
  },
  {
    "start": 85,
    "title": "Không phải mọi bất định đều phải được loại bỏ",
    "titleJp": "不確実さを前提にした計画",
    "passage": "ある研修の主催者は、参加希望者が当初の予想を上回ったため、追加の開催日を設けたいと考えた。講師に相談すると、「補助の担当者を確保できるなら引き受けないでもないが、今すぐ約束することはできない」という返事だった。主催者はこの発言を承諾と受け取りかけたが、必要な条件がそろっていないことに気づき、まず担当者の確保を進めた。\n\n会場についても返事が遅れていた。取れないなら取れないでオンライン研修を検討し、取れたら取れたで移動や機材の準備が必要になる。どちらの場合にも共通する教材の作成を先に進める一方、会場費など選択によって変わる費用はまだ確定させなかった。\n\n教材は初めて参加する人にも使いやすいように試作を繰り返した。五回目の試作にして、ようやく説明の順序と実習の内容がかみ合った。主催者は、研修の日程や形式を最初に完全に決めておくことが計画の精度を高めると考えていた。しかし今回の経験から、確定できることを先に進め、条件が変わったときに修正できる余地を残すことも、計画の重要な役割だと学んだ。",
    "translationVi": "Người tổ chức một khóa đào tạo muốn mở thêm ngày tổ chức vì số người muốn tham gia vượt dự đoán. Khi trao đổi với giảng viên, ông nhận được câu trả lời rằng nếu bảo đảm được người hỗ trợ thì cũng có thể cân nhắc nhận, nhưng chưa thể cam kết ngay. Người tổ chức suýt coi đó là lời đồng ý, nhưng nhận ra các điều kiện cần thiết chưa đủ nên trước tiên tiến hành bố trí người hỗ trợ.\n\nVề hội trường cũng đang chậm phản hồi. Nếu không đặt được thì cân nhắc đào tạo trực tuyến, còn nếu đặt được thì lại cần chuẩn bị việc di chuyển và thiết bị. Họ tiến hành trước việc soạn tài liệu dùng chung cho cả hai trường hợp, đồng thời chưa xác định những chi phí thay đổi theo lựa chọn, như phí hội trường.\n\nHọ thử làm tài liệu nhiều lần để cả người tham gia lần đầu cũng dễ sử dụng. Đến lần thử thứ năm mới khiến thứ tự giải thích và nội dung thực hành ăn khớp. Người tổ chức từng cho rằng quyết định hoàn toàn lịch và hình thức đào tạo ngay từ đầu giúp tăng độ chính xác kế hoạch. Tuy nhiên qua kinh nghiệm lần này ông học được rằng tiến hành trước những điều có thể xác định, đồng thời chừa khả năng sửa đổi khi điều kiện thay đổi, cũng là vai trò quan trọng của kế hoạch.",
    "questions": [
      {
        "q": "講師の返事をどのように理解するのが適切か。",
        "questionVi": "Hiểu câu trả lời của giảng viên thế nào là phù hợp?",
        "evidenceJp": "補助の担当者を確保できるなら引き受けないでもないが、今すぐ約束することはできない",
        "a": "条件が満たされれば引き受ける可能性はあるが、承諾はまだ確定していない。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "補助の担当者さえ確保すれば、追加開催は確定したと考えてよい。",
            "vi": "Chỉ cần bố trí được người hỗ trợ là có thể coi việc tổ chức thêm đã được chốt.",
            "explanationVi": "Giảng viên chỉ bày tỏ khả năng nhận có điều kiện và nói chưa thể cam kết ngay."
          },
          {
            "jp": "追加開催を完全に拒否している。",
            "vi": "Hoàn toàn từ chối tổ chức thêm.",
            "explanationVi": "引き受けないでもない thể hiện khả năng cân nhắc chứ không từ chối hoàn toàn."
          },
          {
            "jp": "条件が満たされれば引き受ける可能性はあるが、承諾はまだ確定していない。",
            "vi": "Có khả năng nhận nếu đủ điều kiện, nhưng chưa xác nhận đồng ý.",
            "explanationVi": "Đúng: phân biệt sự sẵn lòng có điều kiện với cam kết chính thức."
          },
          {
            "jp": "開催形式をオンラインに限定すれば必ず引き受ける。",
            "vi": "Nhất định nhận nếu giới hạn hình thức online.",
            "explanationVi": "Giảng viên nói về người hỗ trợ, không nêu điều kiện trực tuyến."
          }
        ]
      },
      {
        "q": "会場が決まる前に主催者が教材作成を進めたのはなぜか。",
        "questionVi": "Vì sao người tổ chức làm tài liệu trước khi hội trường được xác định?",
        "evidenceJp": "どちらの場合にも共通する教材の作成を先に進める一方、会場費など選択によって変わる費用はまだ確定させなかった。",
        "a": "開催形式に左右されない作業を先に進めることができたから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "開催形式に左右されない作業を先に進めることができたから。",
            "vi": "Vì có thể làm trước công việc không phụ thuộc hình thức tổ chức.",
            "explanationVi": "Đúng: tài liệu dùng chung cho cả hai phương án."
          },
          {
            "jp": "会場の返事が遅れたため、オンライン用の教材だけなら先に完成させられると考えたから。",
            "vi": "Vì hội trường phản hồi chậm nên cho rằng có thể hoàn thành trước tài liệu riêng cho đào tạo trực tuyến.",
            "explanationVi": "Tài liệu được làm trước vì dùng chung cho cả hai hình thức, không chỉ online."
          },
          {
            "jp": "教材作成にかかる費用がすべて無料だったから。",
            "vi": "Vì toàn bộ chi phí làm tài liệu miễn phí.",
            "explanationVi": "Không có thông tin chi phí tài liệu bằng không."
          },
          {
            "jp": "講師から教材を作り直さないように指示されていたから。",
            "vi": "Vì giảng viên yêu cầu không làm lại tài liệu.",
            "explanationVi": "Bài nói thử làm tài liệu nhiều lần."
          }
        ]
      },
      {
        "q": "今回の経験から主催者が学んだことは何か。",
        "questionVi": "Người tổ chức học được gì từ kinh nghiệm lần này?",
        "evidenceJp": "確定できることを先に進め、条件が変わったときに修正できる余地を残すことも、計画の重要な役割だと学んだ。",
        "a": "状況に応じて調整できる余地を残しながら、共通して必要な作業を進めるべきだ。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "不確かな条件が残る場合は、費用を先に確定させて変更できる範囲を狭めるべきだ。",
            "vi": "Khi còn điều kiện chưa chắc chắn, nên chốt chi phí trước để thu hẹp phạm vi thay đổi.",
            "explanationVi": "Bài làm ngược lại: chưa chốt chi phí phụ thuộc lựa chọn và chừa khả năng điều chỉnh."
          },
          {
            "jp": "不確実な条件があるときは、すべての準備を止めるべきだ。",
            "vi": "Khi có điều kiện chưa chắc chắn, nên dừng toàn bộ chuẩn bị.",
            "explanationVi": "Trái việc tiến hành trước công việc dùng chung."
          },
          {
            "jp": "試作を繰り返せば、開催形式を決める必要がなくなる。",
            "vi": "Nếu làm thử nhiều lần thì không cần quyết định hình thức tổ chức nữa.",
            "explanationVi": "Thử tài liệu không xóa nhu cầu quyết định hình thức."
          },
          {
            "jp": "状況に応じて調整できる余地を残しながら、共通して必要な作業を進めるべきだ。",
            "vi": "Nên tiến hành công việc cần chung đồng thời chừa khả năng điều chỉnh theo tình hình.",
            "explanationVi": "Đúng: tổng hợp cả cách xử lý hội trường lẫn kết luận về lập kế hoạch."
          }
        ]
      }
    ]
  },
  {
    "start": 88,
    "title": "Tư liệu sống của khu phố",
    "titleJp": "町の記憶を受け継ぐ",
    "passage": "ある商店街では、空き店舗が増えるにつれて、かつての町並みを覚えている人も少なくなった。そこで住民が企画したのが、古い写真を手に町を歩く催しだった。昔の店の位置を知るだけなら地図で十分だが、店の前に人が集まった理由や、看板に込められた意味までは地図から読み取れない。企画者は、長年聞き取り調査を続けてきた山田さんをおいて、案内役にふさわしい人はいないと考えた。\n\n春めいた日差しの下、山田さんは写真の撮影場所を説明した。しかし、すべての問いに答えたわけではない。ある参加者が謎めいた看板について尋ねると、「私にも分かりません。昔の店主の家族に聞いてみましょう」と答えた。この一言をきっかけに、参加者は教わるだけでなく、情報を集める側にも回ることになった。\n\n山田さんは謝礼を受け取らなかった。これが郷土愛でなくてなんだろう、と企画者は感心したが、善意に頼り続けるだけでは、山田さんが活動できなくなったときに記録も途絶えてしまう。そこで参加者が調査結果を共有し、誰でも確認できるように出典や不明点を残す仕組みを作った。町の記憶を守るとは、詳しい人を見つけることにとどまらず、次の人が問いを引き継げるようにすることでもある。",
    "translationVi": "Ở một phố mua sắm, khi cửa hàng bỏ trống ngày càng nhiều, những người nhớ cảnh phố xưa cũng ít dần. Vì vậy cư dân tổ chức buổi đi bộ quanh phố mang theo ảnh cũ. Nếu chỉ muốn biết vị trí cửa hàng xưa thì bản đồ là đủ, nhưng không thể đọc ra từ bản đồ lý do mọi người tụ tập trước cửa hàng hay ý nghĩa gửi gắm trong biển hiệu. Người tổ chức nghĩ không ai phù hợp làm hướng dẫn hơn ông Yamada, người đã khảo sát phỏng vấn nhiều năm.\n\nDưới ánh nắng mang sắc xuân, ông Yamada giải thích nơi chụp ảnh. Tuy nhiên ông không trả lời được mọi câu hỏi. Khi một người tham gia hỏi về biển hiệu bí ẩn, ông đáp rằng mình cũng không biết, hãy thử hỏi gia đình chủ cửa hàng xưa. Nhờ câu nói ấy, người tham gia không chỉ tiếp nhận kiến thức mà còn trở thành người thu thập thông tin.\n\nÔng Yamada không nhận thù lao. Người tổ chức thán phục: nếu đó không phải tình yêu quê hương thì là gì? Nhưng nếu chỉ tiếp tục dựa vào thiện chí, khi ông không còn hoạt động được thì việc ghi chép cũng gián đoạn. Vì vậy họ xây dựng cơ chế chia sẻ kết quả khảo sát, lưu nguồn và điểm chưa rõ để ai cũng kiểm tra được. Bảo vệ ký ức thị trấn không chỉ là tìm người am hiểu, mà còn là giúp người sau tiếp nối những câu hỏi.",
    "questions": [
      {
        "q": "山田さんの「私にも分かりません」という発言はどのような変化をもたらしたか。",
        "questionVi": "Câu nói “Tôi cũng không biết” của ông Yamada tạo ra thay đổi gì?",
        "evidenceJp": "参加者は教わるだけでなく、情報を集める側にも回ることになった。",
        "a": "参加者が自ら疑問を調べる活動にも関わるようになった。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "参加者が案内役の交代を求めるようになった。",
            "vi": "Người tham gia yêu cầu đổi hướng dẫn viên.",
            "explanationVi": "Không có sự bất mãn hay yêu cầu thay người."
          },
          {
            "jp": "参加者が自ら疑問を調べる活動にも関わるようになった。",
            "vi": "Người tham gia cũng tham gia tìm hiểu thắc mắc của mình.",
            "explanationVi": "Đúng: họ chuyển từ chỉ nghe sang cùng thu thập thông tin."
          },
          {
            "jp": "参加者が古い写真の正確さを疑い、利用をやめた。",
            "vi": "Họ nghi ngờ độ chính xác của ảnh cũ rồi ngừng sử dụng.",
            "explanationVi": "Bài không nói ảnh bị bỏ."
          },
          {
            "jp": "参加者が山田さんの説明に頼らず、今後の調査をすべて自分たちだけで行うようになった。",
            "vi": "Người tham gia không dựa vào ông Yamada nữa và tự tiến hành toàn bộ khảo sát sau này.",
            "explanationVi": "Họ bắt đầu cùng thu thập thông tin, không có việc loại bỏ sự hướng dẫn hay tự làm toàn bộ."
          }
        ]
      },
      {
        "q": "企画者が記録の仕組みを作った主な理由は何か。",
        "questionVi": "Lý do chính người tổ chức xây dựng cơ chế lưu hồ sơ là gì?",
        "evidenceJp": "善意に頼り続けるだけでは、山田さんが活動できなくなったときに記録も途絶えてしまう。",
        "a": "特定の人に依存せず、調査を継続できるようにするため。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "山田さんへの謝礼を節約するため。",
            "vi": "Để tiết kiệm tiền công cho ông Yamada.",
            "explanationVi": "Ông vốn không nhận thù lao; vấn đề là tính liên tục."
          },
          {
            "jp": "山田さんの知識を整理し、未確認の情報は調査が終わってから共有するため。",
            "vi": "Để hệ thống kiến thức ông Yamada và chỉ chia sẻ thông tin chưa xác minh sau khi khảo sát xong.",
            "explanationVi": "Bài chủ trương lưu cả nguồn và điểm chưa rõ để người sau tiếp tục, không trì hoãn chia sẻ đến khi mọi việc được giải quyết."
          },
          {
            "jp": "特定の人に依存せず、調査を継続できるようにするため。",
            "vi": "Để tiếp tục khảo sát mà không phụ thuộc một người.",
            "explanationVi": "Đúng: lưu nguồn và thông tin chưa rõ giúp người sau tiếp nối."
          },
          {
            "jp": "参加者が案内を聞かなくても済むようにするため。",
            "vi": "Để người tham gia khỏi nghe hướng dẫn.",
            "explanationVi": "Bài không đặt mục tiêu loại bỏ hướng dẫn trực tiếp."
          }
        ]
      },
      {
        "q": "筆者の考えに合うのはどれか。",
        "questionVi": "Điều nào phù hợp với quan điểm tác giả?",
        "evidenceJp": "町の記憶を守るとは、詳しい人を見つけることにとどまらず、次の人が問いを引き継げるようにすることでもある。",
        "a": "知識だけでなく、調べ方や未解決の問いも引き継ぐ必要がある。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "未確認の問いは専門家が解決した後で記録し、確かな知識を次の世代に伝えるべきだ。",
            "vi": "Chỉ ghi câu hỏi chưa rõ sau khi chuyên gia giải quyết và truyền kiến thức chắc chắn cho thế hệ sau.",
            "explanationVi": "Bài lưu cả điểm chưa rõ để người sau tiếp tục tìm hiểu, không đợi giải quyết xong."
          },
          {
            "jp": "専門家の説明があれば住民の参加は不要だ。",
            "vi": "Có giải thích của chuyên gia thì không cần cư dân tham gia.",
            "explanationVi": "Bài đề cao sự tham gia tiếp nối."
          },
          {
            "jp": "昔の町並みを再現することだけが記録の目的だ。",
            "vi": "Mục đích duy nhất của hồ sơ là tái hiện phố xưa.",
            "explanationVi": "Bài còn muốn tìm hiểu ý nghĩa và tiếp nối câu hỏi."
          },
          {
            "jp": "知識だけでなく、調べ方や未解決の問いも引き継ぐ必要がある。",
            "vi": "Cần truyền lại cả kiến thức, cách khảo sát và câu hỏi chưa giải quyết.",
            "explanationVi": "Đúng: tổng hợp tinh thần lưu nguồn và điểm chưa rõ để tiếp tục nghiên cứu."
          }
        ]
      }
    ]
  },
  {
    "start": 91,
    "title": "Phục chế và mức độ can thiệp",
    "titleJp": "修復における判断",
    "passage": "町の資料館に、色あせた風景画が寄贈された。絵には、湖が鏡のごとく山々を映す様子が描かれている。展示を担当する職員の一人は、来館者に当初の鮮やかさを伝えるため、全体を塗り直したいと提案した。しかし修復担当者は、今残っている色も作品の歴史の一部であり、元の色を完全に知ることはできないと指摘した。\n\n担当者は、見えにくい箇所だけを対象に、少し色を塗っては乾かし、光の当たり方による違いを記録した。職員が細かな色の差を心配すると、担当者は「作品の理解を妨げない差まで問題視するにはあたりません」と説明した。逆に、絵の人物の輪郭が消えている箇所では、残された資料を慎重に比較したうえで処置を行った。\n\nこの判断は、古いものを一切変えないという方針でも、新品同様に仕上げるという方針でもない。どの部分に手を加え、その結果何が分かるようになるのかを明らかにし、判断の理由を記録することが大切だ。後の担当者が別の資料を発見した場合、以前の判断を検討できるからである。",
    "translationVi": "Một bảo tàng địa phương nhận tặng một bức tranh phong cảnh đã phai màu. Tranh vẽ cảnh hồ phản chiếu núi non như gương. Một nhân viên phụ trách triển lãm đề xuất sơn lại toàn bộ để khách thấy màu sắc rực rỡ ban đầu. Tuy nhiên người phục chế chỉ ra rằng màu còn lại cũng là một phần lịch sử tác phẩm và không thể biết hoàn toàn màu ban đầu.\n\nNgười phụ trách chỉ xử lý chỗ khó nhìn, tô một ít rồi để khô, ghi lại khác biệt theo cách ánh sáng chiếu vào. Khi nhân viên lo chênh lệch màu nhỏ, người phục chế giải thích rằng chênh lệch không cản trở việc hiểu tác phẩm thì không đáng coi là vấn đề. Ngược lại, ở nơi đường nét nhân vật đã mất, họ xử lý sau khi cẩn thận so sánh tư liệu còn lại.\n\nPhán đoán này không phải chủ trương hoàn toàn không thay đổi đồ cũ, cũng không phải làm cho giống đồ mới. Điều quan trọng là làm rõ phần nào được can thiệp, kết quả giúp hiểu được điều gì và lưu lý do quyết định. Bởi nếu người phụ trách sau phát hiện tư liệu khác, họ có thể xem xét lại quyết định trước.",
    "questions": [
      {
        "q": "修復担当者が全面的な塗り直しに反対した理由は何か。",
        "questionVi": "Vì sao người phục chế phản đối tô lại toàn bộ?",
        "evidenceJp": "今残っている色も作品の歴史の一部であり、元の色を完全に知ることはできない",
        "a": "現存する色に意味があり、当初の状態にも不確かな点があるから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "現存する色に意味があり、当初の状態にも不確かな点があるから。",
            "vi": "Màu hiện còn có ý nghĩa và trạng thái ban đầu có điểm chưa chắc chắn.",
            "explanationVi": "Đúng: nêu đủ hai lý do."
          },
          {
            "jp": "来館者が鮮やかな色を好まないと分かったから。",
            "vi": "Vì biết khách không thích màu rực rỡ.",
            "explanationVi": "Không có khảo sát sở thích khách."
          },
          {
            "jp": "残っている色を保つことで、当初の色を正確に再現できると考えたから。",
            "vi": "Vì cho rằng giữ màu hiện còn sẽ giúp tái hiện chính xác màu ban đầu.",
            "explanationVi": "Người phục chế nói không thể biết đầy đủ màu ban đầu; màu còn lại tự nó là một phần lịch sử."
          },
          {
            "jp": "寄贈者が一切の処置を禁じたから。",
            "vi": "Vì người tặng cấm mọi xử lý.",
            "explanationVi": "Không có lệnh cấm từ người tặng."
          }
        ]
      },
      {
        "q": "担当者が色の差と人物の輪郭の消失を区別したことから何が分かるか。",
        "questionVi": "Từ việc phân biệt chênh lệch màu và mất đường nét nhân vật có thể hiểu điều gì?",
        "evidenceJp": "作品の理解を妨げない差まで問題視するにはあたりません",
        "a": "作品を理解するうえでの影響を基準に処置の必要性を判断するということ。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "色が変化している部分は例外なく塗り直すということ。",
            "vi": "Mọi chỗ biến đổi màu đều được tô lại.",
            "explanationVi": "Trái với việc không coi chênh lệch nhỏ là vấn đề."
          },
          {
            "jp": "人物が描かれている箇所は資料がなくても処置するということ。",
            "vi": "Chỗ vẽ người sẽ xử lý dù không có tư liệu.",
            "explanationVi": "Bài nói phải so sánh tư liệu cẩn thận."
          },
          {
            "jp": "作品を理解するうえでの影響を基準に処置の必要性を判断するということ。",
            "vi": "Đánh giá nhu cầu xử lý dựa vào ảnh hưởng đến việc hiểu tác phẩm.",
            "explanationVi": "Đúng: hai trường hợp khác nhau về mức ảnh hưởng đến hiểu tác phẩm."
          },
          {
            "jp": "修復によって色の差を解消することを基本とし、資料が少ない場合だけ処置を控えるということ。",
            "vi": "Về cơ bản phục chế để xóa chênh lệch màu, chỉ hạn chế can thiệp khi ít tư liệu.",
            "explanationVi": "Bài phân biệt dựa trên ảnh hưởng đến khả năng hiểu tác phẩm, không lấy xóa chênh lệch màu làm nguyên tắc."
          }
        ]
      },
      {
        "q": "判断理由を記録する意義として最も適切なものはどれか。",
        "questionVi": "Ý nghĩa phù hợp nhất của việc lưu lý do quyết định là gì?",
        "evidenceJp": "後の担当者が別の資料を発見した場合、以前の判断を検討できるからである。",
        "a": "新しい根拠が得られたとき、以前の判断を再評価できるようにすること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "新たな資料が見つかっても、同じ処置を再現できるようにするため。",
            "vi": "Để có thể tái hiện cùng cách xử lý ngay cả khi có tư liệu mới.",
            "explanationVi": "Mục đích là cho phép xem xét lại phán đoán cũ khi có căn cứ mới, không nhất thiết lặp lại cách xử lý."
          },
          {
            "jp": "新しい根拠が得られたとき、以前の判断を再評価できるようにすること。",
            "vi": "Để có thể đánh giá lại quyết định trước đây khi có căn cứ mới.",
            "explanationVi": "Đúng: lý do lưu hồ sơ được nêu ở câu cuối."
          },
          {
            "jp": "修復にかかった費用の計算だけに使うこと。",
            "vi": "Chỉ dùng tính chi phí phục chế.",
            "explanationVi": "Chi phí không phải trọng tâm."
          },
          {
            "jp": "担当者の技術が優れていたことを証明すること。",
            "vi": "Để chứng minh kỹ thuật người phụ trách vượt trội.",
            "explanationVi": "Bài đề cao tính có thể xem lại, không phải chứng minh cá nhân."
          }
        ]
      }
    ]
  },
  {
    "start": 94,
    "title": "Giá trị của kết quả không như dự kiến",
    "titleJp": "予想外の結果の価値",
    "passage": "高校の研究発表会で、ある班が植物の成長に関する実験を行った。仮説を実証せんがために条件をそろえ、何週間も測定したが、一部の植物は予想と逆の変化を示した。班員の一人は、測定方法に問題があった可能性を理由に、その数値を発表資料から外そうと提案した。別の班員は、誤差だと確認できていない以上、除外する根拠がないと反対した。\n\n班は追加実験を行い、照明の位置が結果に影響していた可能性を見いだした。ただし実験期間が短く、原因は断定できなかった。発表では予想に合った結果と合わなかった結果を区別し、追加検証の計画まで説明した。審査員から評価され、班員たちは飛び上がらんばかりに喜んだ。\n\n受賞後、顧問はこう話した。「いくら説明が上手でも、結果を再現できなければそれまでだ。今回評価されたのは、仮説が正しかったことではなく、予想外の結果を次の問いにつなげたことだろう」。研究の価値は、期待した結論を出せるかどうかだけでは測れない。分からないことを明確にするのも、重要な成果なのである。",
    "translationVi": "Tại buổi thuyết trình nghiên cứu của trường phổ thông, một nhóm tiến hành thí nghiệm về sự sinh trưởng thực vật. Nhằm kiểm chứng giả thuyết, họ đồng nhất điều kiện và đo suốt nhiều tuần, nhưng một số cây biến đổi ngược dự kiến. Một thành viên đề xuất loại số liệu ấy khỏi tài liệu vì có khả năng phương pháp đo gặp vấn đề. Thành viên khác phản đối vì khi chưa xác nhận là sai số thì chưa có căn cứ loại bỏ.\n\nNhóm thí nghiệm bổ sung và tìm thấy khả năng vị trí chiếu sáng ảnh hưởng kết quả. Tuy nhiên thời gian thí nghiệm ngắn nên không thể kết luận nguyên nhân. Khi thuyết trình, họ phân biệt kết quả phù hợp và không phù hợp dự đoán, giải thích cả kế hoạch kiểm chứng thêm. Được giám khảo đánh giá cao, các thành viên vui như muốn nhảy cẫng.\n\nSau khi nhận giải, giáo viên hướng dẫn nói: dù giải thích hay đến đâu, nếu không tái lập được kết quả thì coi như hết. Điều được đánh giá lần này có lẽ không phải giả thuyết đúng, mà là việc nối kết quả bất ngờ với câu hỏi tiếp theo. Không thể đo giá trị nghiên cứu chỉ bằng khả năng đưa ra kết luận mong đợi. Làm rõ điều chưa biết cũng là thành quả quan trọng.",
    "questions": [
      {
        "q": "数値の除外に反対した班員は何を問題にしたか。",
        "questionVi": "Thành viên phản đối loại số liệu thấy điều gì có vấn đề?",
        "evidenceJp": "誤差だと確認できていない以上、除外する根拠がない",
        "a": "測定値が誤りであると確かめないまま除こうとすること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "測定方法に問題がある可能性を示すだけでは、追加実験の条件を決められないこと。",
            "vi": "Chỉ nêu khả năng có vấn đề trong cách đo thì chưa thể quyết định điều kiện thí nghiệm bổ sung.",
            "explanationVi": "Điểm phản đối trực tiếp là chưa xác nhận số đo sai mà đã muốn loại bỏ, không phải chọn điều kiện thí nghiệm bổ sung."
          },
          {
            "jp": "仮説と合う数値が一つもないこと。",
            "vi": "Không có số liệu nào khớp giả thuyết.",
            "explanationVi": "Chỉ một phần cây ngược dự đoán."
          },
          {
            "jp": "測定値が誤りであると確かめないまま除こうとすること。",
            "vi": "Định loại số đo khi chưa xác nhận nó sai.",
            "explanationVi": "Đúng: chưa có căn cứ xác định sai số."
          },
          {
            "jp": "植物の種類を変えなかったこと。",
            "vi": "Không đổi loại thực vật.",
            "explanationVi": "Không phải trọng tâm tranh luận."
          }
        ]
      },
      {
        "q": "発表で照明の位置について班はどのように扱ったか。",
        "questionVi": "Nhóm xử lý vấn đề vị trí chiếu sáng thế nào khi thuyết trình?",
        "evidenceJp": "ただし実験期間が短く、原因は断定できなかった。発表では予想に合った結果と合わなかった結果を区別し、追加検証の計画まで説明した。",
        "a": "影響の可能性を示しつつ、原因の確定には追加検証が必要だとした。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "影響の可能性を示しつつ、原因の確定には追加検証が必要だとした。",
            "vi": "Nêu khả năng ảnh hưởng nhưng cho rằng cần kiểm chứng thêm để xác định nguyên nhân.",
            "explanationVi": "Đúng: chưa kết luận, có kế hoạch kiểm chứng."
          },
          {
            "jp": "照明の位置が結果を左右したと説明し、その影響の大きさだけを今後調べることにした。",
            "vi": "Giải thích vị trí chiếu sáng đã chi phối kết quả và chỉ còn khảo sát mức độ ảnh hưởng.",
            "explanationVi": "Nhóm mới tìm thấy khả năng ảnh hưởng, chưa xác định quan hệ nhân quả."
          },
          {
            "jp": "照明の影響は完全に否定されたと説明した。",
            "vi": "Giải thích rằng đã phủ nhận hoàn toàn ảnh hưởng ánh sáng.",
            "explanationVi": "Bài nêu khả năng ảnh hưởng."
          },
          {
            "jp": "実験をやり直すまで発表自体を中止した。",
            "vi": "Hủy buổi thuyết trình đến khi làm lại thí nghiệm.",
            "explanationVi": "Nhóm đã thuyết trình và nhận giải."
          }
        ]
      },
      {
        "q": "顧問の発言と筆者の主張に共通する考えはどれか。",
        "questionVi": "Điểm chung giữa lời giáo viên và quan điểm tác giả là gì?",
        "evidenceJp": "分からないことを明確にするのも、重要な成果なのである。",
        "a": "不確かな点を示し、検証可能な次の課題につなげることに価値がある。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "仮説に反する結果は失敗として扱うべきだ。",
            "vi": "Kết quả ngược giả thuyết nên coi là thất bại.",
            "explanationVi": "Bài coi đó là cơ hội tạo câu hỏi mới."
          },
          {
            "jp": "発表の技術が再現性より重要である。",
            "vi": "Kỹ năng thuyết trình quan trọng hơn tính tái lập.",
            "explanationVi": "Giáo viên khẳng định ngược lại."
          },
          {
            "jp": "仮説に合わない結果を次の実験で説明できれば、今回の結果の再現性は問わなくてよい。",
            "vi": "Nếu giải thích được kết quả trái giả thuyết ở thí nghiệm sau thì không cần xét tính tái lập lần này.",
            "explanationVi": "Giáo viên khẳng định tính tái lập vẫn thiết yếu; bài coi trọng vấn đề chưa rõ có thể kiểm chứng."
          },
          {
            "jp": "不確かな点を示し、検証可能な次の課題につなげることに価値がある。",
            "vi": "Có giá trị trong việc chỉ ra điểm chưa chắc chắn và nối sang vấn đề có thể kiểm chứng.",
            "explanationVi": "Đúng: vừa phản ánh lời giáo viên vừa khái quát kết luận."
          }
        ]
      }
    ]
  },
  {
    "start": 97,
    "title": "Thành tích và cách đánh giá",
    "titleJp": "競争の成果をどう測るか",
    "passage": "地域の陸上クラブでは、二人の選手が大会で抜きつ抜かれつの接戦を繰り広げた。結果は一秒差だったが、監督は順位だけで二人の練習を評価しなかった。一人は序盤に速いペースで走り、終盤に失速した。もう一人は序盤を抑え、後半に追い上げた。記録の見ようによっては、負けた選手にも十分な成長が見られるという。\n\nそこで監督は、各区間のタイムに加えて、選手自身が考えていた目標や判断の理由も記録させた。最初は選手から「勝敗がはっきりしているのに、そこまで調べる必要があるのか」という声が出た。監督は、どれほど批判されようと、順位以外の情報も大切にすると答えた。ただし、順位を無意味だと言ったわけではない。\n\n半年後、ある選手は目標にしていた後半のペース維持ができるようになったが、順位は上がらなかった。参加者全体の水準が上がったためだ。監督は、この選手が成長していないと判断してしまえば、次に何を改善すべきかも見誤ると説明した。順位は競争の結果を表すが、成長の過程を明らかにするには別の視点が欠かせない。",
    "translationVi": "Tại một câu lạc bộ điền kinh địa phương, hai vận động viên vượt qua vượt lại trong cuộc đua sít sao. Kết quả chỉ chênh một giây, nhưng huấn luyện viên không đánh giá việc tập luyện của hai người chỉ bằng thứ hạng. Một người chạy nhanh đầu chặng rồi giảm tốc cuối chặng. Người kia tiết chế đầu chặng và tăng tốc thu hẹp khoảng cách ở nửa sau. Ông nói tùy cách nhìn thành tích, người thua cũng có sự tiến bộ đáng kể.\n\nVì vậy ngoài thời gian từng chặng, ông yêu cầu họ ghi cả mục tiêu tự đặt và lý do phán đoán. Ban đầu có vận động viên hỏi rằng khi thắng thua đã rõ, có cần điều tra tới mức ấy không. Huấn luyện viên đáp dù bị chỉ trích thế nào, ông vẫn coi trọng thông tin ngoài thứ hạng. Tuy nhiên ông không nói thứ hạng vô nghĩa.\n\nNửa năm sau, một vận động viên đã duy trì được tốc độ nửa sau như mục tiêu nhưng thứ hạng không tăng. Vì trình độ toàn bộ người tham gia đã tăng. Huấn luyện viên giải thích nếu đánh giá người này không tiến bộ thì cũng sẽ nhận định sai điều cần cải thiện tiếp theo. Thứ hạng phản ánh kết quả thi đấu, nhưng cần góc nhìn khác để làm rõ quá trình tiến bộ.",
    "questions": [
      {
        "q": "監督はなぜ順位以外の情報を集めたのか。",
        "questionVi": "Vì sao huấn luyện viên thu thập thông tin ngoài thứ hạng?",
        "evidenceJp": "記録の見ようによっては、負けた選手にも十分な成長が見られるという。",
        "a": "競争の結果だけでは分からない選手の変化を把握するため。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "勝敗を記録しない大会を開くため。",
            "vi": "Để tổ chức giải không ghi thắng thua.",
            "explanationVi": "Ông vẫn coi thứ hạng là một chỉ số."
          },
          {
            "jp": "競争の結果だけでは分からない選手の変化を把握するため。",
            "vi": "Để nắm thay đổi của vận động viên mà kết quả thi đấu không thể hiện.",
            "explanationVi": "Đúng: thời gian từng chặng và mục tiêu cá nhân phản ánh quá trình."
          },
          {
            "jp": "選手の判断を記録することで、順位を決める際の評価基準を見直すため。",
            "vi": "Để xem xét lại tiêu chuẩn xếp hạng bằng việc ghi nhận phán đoán của vận động viên.",
            "explanationVi": "Huấn luyện viên muốn đánh giá quá trình tiến bộ, không thay tiêu chuẩn xếp hạng thi đấu."
          },
          {
            "jp": "順位を決めた審判の判断を覆すため。",
            "vi": "Để lật lại phán quyết của trọng tài.",
            "explanationVi": "Không có tranh chấp kết quả."
          }
        ]
      },
      {
        "q": "半年後の選手の例から読み取れることは何か。",
        "questionVi": "Có thể rút ra gì từ ví dụ vận động viên sau nửa năm?",
        "evidenceJp": "参加者全体の水準が上がったためだ。",
        "a": "個人の成長が相対的な順位の上昇に直結するとは限らない。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "後半のペースを維持できたため、他の選手との差が必ず縮まったということ。",
            "vi": "Vì đã duy trì được tốc độ nửa sau nên khoảng cách với các vận động viên khác chắc chắn đã thu hẹp.",
            "explanationVi": "Bài chỉ xác nhận đạt mục tiêu cá nhân, không cho biết chênh lệch thời gian với người khác có giảm hay không."
          },
          {
            "jp": "他の選手が成長しなかったため、順位が変わらなかった。",
            "vi": "Vì người khác không tiến bộ nên thứ hạng không đổi.",
            "explanationVi": "Bài nói trình độ chung tăng."
          },
          {
            "jp": "順位が変わらなければ練習の方法は必ず誤っている。",
            "vi": "Thứ hạng không đổi thì phương pháp tập chắc chắn sai.",
            "explanationVi": "Không thể suy ra như vậy."
          },
          {
            "jp": "個人の成長が相対的な順位の上昇に直結するとは限らない。",
            "vi": "Tiến bộ cá nhân không nhất thiết dẫn thẳng đến tăng thứ hạng tương đối.",
            "explanationVi": "Đúng: đối thủ cũng tiến bộ nên thứ hạng không tăng."
          }
        ]
      },
      {
        "q": "筆者が最も重視している評価方法はどれか。",
        "questionVi": "Phương pháp đánh giá tác giả coi trọng nhất là gì?",
        "evidenceJp": "順位は競争の結果を表すが、成長の過程を明らかにするには別の視点が欠かせない。",
        "a": "順位を一つの指標とし、過程の変化も分析する方法。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "順位を一つの指標とし、過程の変化も分析する方法。",
            "vi": "Coi thứ hạng là một chỉ số và phân tích cả biến đổi trong quá trình.",
            "explanationVi": "Đúng: không phủ nhận thứ hạng, bổ sung góc nhìn khác."
          },
          {
            "jp": "選手の満足度だけで評価する方法。",
            "vi": "Chỉ đánh giá theo độ hài lòng của vận động viên.",
            "explanationVi": "Bài sử dụng cả số liệu từng chặng."
          },
          {
            "jp": "順位の変化を中心に評価し、個人の目標は順位が上がらなかった場合にだけ確認する方法。",
            "vi": "Đánh giá chủ yếu theo thay đổi thứ hạng và chỉ kiểm tra mục tiêu cá nhân khi thứ hạng không tăng.",
            "explanationVi": "Bài chủ trương xem cả quá trình và thứ hạng ngay từ đầu, không giới hạn theo kết quả."
          },
          {
            "jp": "すべての選手の練習内容を同じにする方法。",
            "vi": "Đồng nhất nội dung luyện tập mọi người.",
            "explanationVi": "Không phải phương pháp đánh giá được đề xuất."
          }
        ]
      }
    ]
  },
  {
    "start": 100,
    "title": "Từ biển cấm đến cơ chế phòng ngừa",
    "titleJp": "規則を実効性のあるものにする",
    "passage": "古い資料庫には「関係者以外立ち入るべからず」と書かれた札があった。しかし入口を管理する職員は、資料の移動を手伝う業者に毎回口頭で説明していた。誰がどこまで入ってよいかが明確でなかったからだ。施設は安全に資料を保存すべく、許可を受けた人が入れる範囲を図で示すことにした。\n\n同じ時期、資料庫で漏水が見つかった。点検の記録には以前から天井の染みについての記述があったが、その記録を読んで対処する担当者は決まっていなかった。専門家は、兆候が見過ごされた結果であり、起こるべくして起こった問題だと指摘した。点検回数を増やすだけでは、同じことが起きる可能性がある。\n\n施設は点検表に、異常を発見した場合の連絡先と対応期限を加えた。また、対応が完了したかどうかを別の職員が確認することにした。入口の規則も同様に、禁止事項を掲げるだけでは守られるとは限らない。誰が、何を、いつ行うかという具体的な行動につながって初めて、規則は目的を果たすのである。",
    "translationVi": "Kho tài liệu cũ có biển ghi người không phận sự tuyệt đối không vào. Tuy nhiên nhân viên quản lý cửa vào mỗi lần đều phải giải thích miệng cho nhà thầu hỗ trợ chuyển tài liệu. Vì không rõ ai được vào đến đâu. Nhằm bảo quản tài liệu an toàn, cơ sở quyết định dùng sơ đồ chỉ phạm vi người có phép được vào.\n\nCùng thời điểm, phát hiện rò nước trong kho tài liệu. Hồ sơ kiểm tra từ trước đã ghi về vết ố trên trần, nhưng chưa chỉ định người đọc hồ sơ và xử lý. Chuyên gia chỉ ra đây là hậu quả của dấu hiệu bị bỏ qua, là vấn đề xảy ra có tính tất yếu. Chỉ tăng số lần kiểm tra thì vẫn có khả năng tái diễn.\n\nCơ sở thêm nơi liên lạc và hạn xử lý khi phát hiện bất thường vào bảng kiểm tra. Họ cũng quyết định để nhân viên khác xác nhận việc xử lý đã hoàn thành hay chưa. Quy định ở lối vào cũng vậy: chỉ treo điều cấm chưa chắc được tuân thủ. Chỉ khi dẫn tới hành động cụ thể ai làm gì lúc nào, quy định mới đạt mục đích.",
    "questions": [
      {
        "q": "入口の札だけでは不十分だったのはなぜか。",
        "questionVi": "Vì sao chỉ có biển ở lối vào chưa đủ?",
        "evidenceJp": "誰がどこまで入ってよいかが明確でなかったからだ。",
        "a": "許可を受けた人の立入範囲が具体的に示されていなかったから。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "札が日本語で書かれていなかったから。",
            "vi": "Vì biển không viết tiếng Nhật.",
            "explanationVi": "Biển được viết bằng tiếng Nhật văn cổ."
          },
          {
            "jp": "業者への口頭説明が職員ごとに異なり、許可の基準が変更されていたから。",
            "vi": "Vì giải thích miệng khác nhau giữa nhân viên và tiêu chí cấp phép đã thay đổi.",
            "explanationVi": "Bài chỉ nói phạm vi được vào không rõ, không xác nhận giải thích khác nhau hay thay đổi tiêu chí."
          },
          {
            "jp": "許可を受けた人の立入範囲が具体的に示されていなかったから。",
            "vi": "Vì phạm vi người có phép được vào chưa nêu cụ thể.",
            "explanationVi": "Đúng: nhân viên phải giải thích từng lần."
          },
          {
            "jp": "施設が資料の移動を全面的に禁止していたから。",
            "vi": "Vì cơ sở cấm hoàn toàn chuyển tài liệu.",
            "explanationVi": "Bài nói nhà thầu hỗ trợ chuyển tài liệu."
          }
        ]
      },
      {
        "q": "専門家の「起こるべくして起こった」という指摘が示す問題は何か。",
        "questionVi": "Nhận định “xảy ra là tất yếu” chỉ ra vấn đề gì?",
        "evidenceJp": "その記録を読んで対処する担当者は決まっていなかった。",
        "a": "異常を記録しても対応につなげる仕組みがなかったこと。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "点検表に異常の記録はあったが、異常の程度を数値で示す項目が不足していたこと。",
            "vi": "Bảng kiểm đã ghi bất thường nhưng thiếu mục thể hiện mức độ bất thường bằng số liệu.",
            "explanationVi": "Bài xác định vấn đề là chưa chỉ định người đọc và xử lý ghi chép, không nêu thiếu chỉ số định lượng."
          },
          {
            "jp": "異常を記録しても対応につなげる仕組みがなかったこと。",
            "vi": "Dù ghi bất thường nhưng thiếu cơ chế dẫn tới xử lý.",
            "explanationVi": "Đúng: chưa có người chịu trách nhiệm đọc và xử lý."
          },
          {
            "jp": "漏水を発見した職員が専門家ではなかったこと。",
            "vi": "Nhân viên phát hiện rò nước không phải chuyên gia.",
            "explanationVi": "Không phải nguyên nhân được nêu."
          },
          {
            "jp": "点検に使う機器が壊れていたこと。",
            "vi": "Thiết bị kiểm tra hỏng.",
            "explanationVi": "Không có dữ liệu về hỏng thiết bị."
          }
        ]
      },
      {
        "q": "筆者の主張に最も合う改善はどれか。",
        "questionVi": "Cải thiện nào phù hợp nhất quan điểm tác giả?",
        "evidenceJp": "誰が、何を、いつ行うかという具体的な行動につながって初めて、規則は目的を果たすのである。",
        "a": "対応担当者と期限を決め、実施結果も確認する。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "規則の数を増やすだけでなく文字を大きくする。",
            "vi": "Không chỉ tăng số quy định mà còn phóng to chữ.",
            "explanationVi": "Chưa giải quyết cơ chế hành động."
          },
          {
            "jp": "異常が見つからない限り点検をやめる。",
            "vi": "Ngừng kiểm tra nếu chưa phát hiện bất thường.",
            "explanationVi": "Ngược mục đích phòng ngừa."
          },
          {
            "jp": "点検の担当者を増やし、異常の内容を記録した時点で対応が完了したとみなす。",
            "vi": "Tăng số người kiểm tra và coi xử lý hoàn tất ngay khi ghi nhận bất thường.",
            "explanationVi": "Bài yêu cầu chỉ định người xử lý, thời hạn và xác nhận thực tế đã hoàn tất."
          },
          {
            "jp": "対応担当者と期限を決め、実施結果も確認する。",
            "vi": "Quy định người xử lý và thời hạn, kiểm tra cả kết quả thực hiện.",
            "explanationVi": "Đúng: biến quy định thành hành động cụ thể."
          }
        ]
      }
    ]
  },
  {
    "start": 103,
    "title": "Tiếng nói của người không thể tham dự",
    "titleJp": "参加できない人の声",
    "passage": "公共施設の利用時間を見直すにあたり、市は平日の夕方に住民説明会を開いた。会場では、短縮案に反対する意見がほとんど出なかった。しかし担当者は、反対意見があろうがあるまいが、ほかの方法で意見を集めるべきだと考えた。勤務時間と重なっていて参加しようにも参加できない人がいるからである。\n\nウェブで質問を募集すると、家族の介護で外出しにくい人や、仕事のため夜しか施設を使えない人から意見が届いた。説明会での反応だけを見ていたら把握できなかった事情だった。一方、質問には個人の勤務先や家族の状況が含まれる場合もあった。こうした情報をそのまま公開しようものなら、意見を出した人が特定されてしまうおそれがある。\n\n市は、回答を公開する際には個人を特定できる内容を取り除き、意見の趣旨を変えずに要約する方針を採った。情報を集める方法を増やすことと、安心して意見を出せる環境を整えることは、別々の課題のように見えて実は深く関わっている。意見を求める側には、声を上げにくい事情を想像し、その障壁を減らす責任がある。",
    "translationVi": "Khi xem xét lại giờ sử dụng cơ sở công cộng, thành phố tổ chức buổi giải thích cho cư dân vào chiều ngày thường. Tại hội trường hầu như không có ý kiến phản đối phương án rút ngắn giờ. Tuy nhiên người phụ trách cho rằng dù có ý kiến phản đối hay không, nên thu thập ý kiến bằng cách khác. Vì có người muốn tham gia cũng không thể do trùng giờ làm.\n\nKhi tiếp nhận câu hỏi trên web, thành phố nhận ý kiến của người khó ra ngoài vì chăm sóc gia đình và người chỉ có thể sử dụng cơ sở vào buổi tối vì công việc. Nếu chỉ nhìn phản ứng tại buổi giải thích thì không thể nắm được những hoàn cảnh ấy. Mặt khác, câu hỏi đôi khi chứa nơi làm việc hoặc tình hình gia đình cá nhân. Nếu lỡ công bố nguyên những thông tin này, có nguy cơ xác định được người góp ý.\n\nThành phố chọn chủ trương khi công bố câu trả lời sẽ loại nội dung nhận diện cá nhân và tóm tắt mà không đổi ý chính. Việc tăng cách thu thập thông tin và xây dựng môi trường yên tâm góp ý tưởng như hai vấn đề riêng nhưng thực ra liên quan sâu sắc. Bên xin ý kiến có trách nhiệm hình dung hoàn cảnh khó lên tiếng và giảm rào cản ấy.",
    "questions": [
      {
        "q": "担当者が説明会以外の方法も必要と考えたのはなぜか。",
        "questionVi": "Vì sao người phụ trách thấy cần phương thức ngoài buổi giải thích?",
        "evidenceJp": "勤務時間と重なっていて参加しようにも参加できない人がいるからである。",
        "a": "参加者の反応だけでは、参加できなかった人の意見を把握できないから。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "参加者の反応だけでは、参加できなかった人の意見を把握できないから。",
            "vi": "Chỉ phản ứng của người tham gia không thể nắm ý kiến người không đến được.",
            "explanationVi": "Đúng: vắng mặt có thể do điều kiện chứ không phải không quan tâm."
          },
          {
            "jp": "説明会の参加者から、短縮案への反対以外の意見が多く寄せられたから。",
            "vi": "Vì người tham dự buổi giải thích gửi nhiều ý kiến khác ngoài phản đối phương án rút ngắn.",
            "explanationVi": "Bài không cho biết nhiều ý kiến khác; lý do là có người không thể tham dự nên phản ứng tại hội trường chưa đủ."
          },
          {
            "jp": "担当者が対面で説明することを禁止されたから。",
            "vi": "Vì người phụ trách bị cấm giải thích trực tiếp.",
            "explanationVi": "Không có lệnh cấm."
          },
          {
            "jp": "勤務時間を変更する権限が市にあるから。",
            "vi": "Vì thành phố có quyền đổi giờ làm.",
            "explanationVi": "Bài không nói có quyền như vậy."
          }
        ]
      },
      {
        "q": "市が回答の公開方法を工夫した目的は何か。",
        "questionVi": "Mục đích thành phố điều chỉnh cách công bố câu trả lời là gì?",
        "evidenceJp": "こうした情報をそのまま公開しようものなら、意見を出した人が特定されてしまうおそれがある。",
        "a": "意見の内容を伝えながら、発言者のプライバシーを守ること。",
        "correctIndex": 2,
        "choices": [
          {
            "jp": "質問の要約を統一することで、個別の事情を検討する必要を減らすこと。",
            "vi": "Thống nhất cách tóm tắt câu hỏi để giảm nhu cầu xem xét hoàn cảnh riêng.",
            "explanationVi": "Mục đích là bảo vệ danh tính mà vẫn giữ ý kiến, không nhằm giảm việc xem xét hoàn cảnh."
          },
          {
            "jp": "介護に関する質問だけを公開すること。",
            "vi": "Chỉ công bố câu hỏi về chăm sóc.",
            "explanationVi": "Không có giới hạn chủ đề như vậy."
          },
          {
            "jp": "意見の内容を伝えながら、発言者のプライバシーを守ること。",
            "vi": "Truyền tải nội dung ý kiến đồng thời bảo vệ riêng tư người góp ý.",
            "explanationVi": "Đúng: bỏ thông tin nhận diện nhưng giữ ý chính."
          },
          {
            "jp": "すべての質問を匿名のまま回答せずに保管すること。",
            "vi": "Lưu mọi câu hỏi ẩn danh mà không trả lời.",
            "explanationVi": "Bài nói công bố câu trả lời, không phải ngừng trả lời."
          }
        ]
      },
      {
        "q": "筆者が考える意見募集のあり方として適切なのはどれか。",
        "questionVi": "Cách lấy ý kiến nào phù hợp quan điểm tác giả?",
        "evidenceJp": "意見を求める側には、声を上げにくい事情を想像し、その障壁を減らす責任がある。",
        "a": "多様な参加手段と安心して発言できる条件を両方整える。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "参加方法を増やした上で、集まった意見の数に応じて個人情報の公開範囲を決める。",
            "vi": "Tăng cách tham gia rồi quyết định phạm vi công bố thông tin cá nhân theo số lượng ý kiến.",
            "explanationVi": "Bài yêu cầu môi trường an toàn và loại thông tin nhận diện khi công bố, không phụ thuộc số ý kiến."
          },
          {
            "jp": "多様な参加手段と安心して発言できる条件を両方整える。",
            "vi": "Xây dựng cả phương thức tham gia đa dạng và điều kiện yên tâm lên tiếng.",
            "explanationVi": "Đúng: kết hợp tiếp cận và riêng tư."
          },
          {
            "jp": "個人情報をすべて公開して意見の正確さを示す。",
            "vi": "Công bố mọi thông tin cá nhân để chứng minh ý kiến chính xác.",
            "explanationVi": "Trái chủ trương bảo vệ riêng tư."
          },
          {
            "jp": "意見がない場合は必ず現行案に賛成と判断する。",
            "vi": "Nếu không ý kiến thì luôn coi là đồng ý phương án hiện tại.",
            "explanationVi": "Chính sai lầm mà bài muốn tránh."
          }
        ]
      }
    ]
  },
  {
    "start": 106,
    "title": "Đơn giản hóa không phải bỏ trách nhiệm",
    "titleJp": "簡略化と責任の違い",
    "passage": "ある会社は、見積書を送るまでに必要な承認の回数を減らした。少額の取引については、上司二人の確認を一人にまとめることで処理を早めるのが目的だった。導入後、書類の送付は速くなったが、承認の記録そのものが残っていない案件も見つかった。表記の違いならまだしも、見積金額を誤ったまま取引先に送る例があったため、問題を放置できなかった。\n\n調査の結果、承認手順が簡略化されたのをいいことに、急ぎの案件で確認を省いた社員がいた。一方、変更後の手順がどこに示されているか分からず、以前の方法をそのまま使った社員もいた。違反をすべて同じ理由によるものとみなせば、改善策を誤ることになる。\n\n担当者は「変更時に確認すべき項目をもっと明確にしていれば、混乱を防げたものを」と反省した。今後は承認の要否が分かる一覧を作り、承認済みの版であることを送信時に確認できるようにするという。簡略化の目的は、必要な判断を省くことではなく、同じ判断を無駄に繰り返さないことである。省いてよい作業と残すべき責任を区別することが、効率化の前提となる。",
    "translationVi": "Một công ty giảm số lần phê duyệt cần thiết trước khi gửi báo giá. Mục đích là đẩy nhanh xử lý giao dịch giá trị nhỏ bằng cách gom kiểm tra của hai cấp trên thành một người. Sau triển khai, gửi giấy tờ nhanh hơn, nhưng phát hiện cả vụ việc không còn hồ sơ phê duyệt. Nếu chỉ khác cách ghi thì còn đỡ, nhưng có trường hợp gửi sai số tiền báo giá cho đối tác nên không thể bỏ qua.\n\nĐiều tra cho thấy có nhân viên lợi dụng thủ tục phê duyệt đơn giản hóa để bỏ kiểm tra ở vụ gấp. Mặt khác cũng có người không biết quy trình sau thay đổi được công bố ở đâu nên giữ nguyên cách trước đây. Nếu coi mọi vi phạm đều cùng nguyên nhân thì sẽ chọn sai biện pháp cải thiện.\n\nNgười phụ trách tự rút kinh nghiệm rằng giá mà làm rõ hơn các mục cần kiểm tra lúc thay đổi thì đã ngăn được hỗn loạn. Từ nay sẽ làm bảng cho biết có cần phê duyệt hay không và tạo cách xác nhận bản đã duyệt lúc gửi. Mục đích đơn giản hóa không phải bỏ phán đoán cần thiết mà là không lặp vô ích cùng phán đoán. Phân biệt công việc được lược và trách nhiệm phải giữ là tiền đề tăng hiệu quả.",
    "questions": [
      {
        "q": "承認回数を減らした当初の目的は何か。",
        "questionVi": "Mục đích ban đầu của việc giảm số lần phê duyệt là gì?",
        "evidenceJp": "少額の取引については、上司二人の確認を一人にまとめることで処理を早めるのが目的だった。",
        "a": "少額の取引で重複する確認を減らして処理を速めること。",
        "correctIndex": 3,
        "choices": [
          {
            "jp": "すべての取引で承認を不要にすること。",
            "vi": "Bỏ yêu cầu phê duyệt mọi giao dịch.",
            "explanationVi": "Chỉ giảm số người kiểm tra ở giao dịch nhỏ."
          },
          {
            "jp": "見積金額の決定を取引先に任せること。",
            "vi": "Giao đối tác quyết định số tiền báo giá.",
            "explanationVi": "Không có đề xuất này."
          },
          {
            "jp": "少額取引の承認基準を変更して、担当者自身が金額の妥当性を判断できるようにすること。",
            "vi": "Thay tiêu chí duyệt giao dịch nhỏ để người phụ trách tự quyết tính hợp lý của số tiền.",
            "explanationVi": "Bài chỉ giảm số cấp trên kiểm tra từ hai còn một, không giao quyền quyết định mới cho nhân viên."
          },
          {
            "jp": "少額の取引で重複する確認を減らして処理を速めること。",
            "vi": "Giảm kiểm tra trùng lặp ở giao dịch nhỏ để xử lý nhanh.",
            "explanationVi": "Đúng: mục tiêu được nêu rõ trong đoạn đầu."
          }
        ]
      },
      {
        "q": "調査結果を踏まえ、改善策を考える際に注意すべき点は何か。",
        "questionVi": "Từ kết quả điều tra, cần lưu ý gì khi nghĩ biện pháp cải thiện?",
        "evidenceJp": "違反をすべて同じ理由によるものとみなせば、改善策を誤ることになる。",
        "a": "意図的な省略と手順が十分に伝わらなかった場合を区別すること。",
        "correctIndex": 1,
        "choices": [
          {
            "jp": "違反した社員の人数だけで対策を決めること。",
            "vi": "Chỉ dựa số người vi phạm để quyết định đối sách.",
            "explanationVi": "Không phân biệt nguyên nhân."
          },
          {
            "jp": "意図的な省略と手順が十分に伝わらなかった場合を区別すること。",
            "vi": "Phân biệt cố ý lược bỏ và trường hợp quy trình chưa truyền đạt đủ.",
            "explanationVi": "Đúng: hai nguyên nhân cần biện pháp khác nhau."
          },
          {
            "jp": "確認を省いた社員と旧手順を使った社員で、承認記録の欠落件数を比較すること。",
            "vi": "So sánh số hồ sơ phê duyệt bị thiếu giữa nhân viên bỏ kiểm tra và nhân viên dùng quy trình cũ.",
            "explanationVi": "Bài nhấn mạnh phân biệt nguyên nhân và chọn biện pháp phù hợp; không xác định rằng so sánh số hồ sơ thiếu là tiêu chí chính."
          },
          {
            "jp": "旧手順を使った社員を調査から外すこと。",
            "vi": "Loại nhân viên dùng quy trình cũ khỏi điều tra.",
            "explanationVi": "Bài nhấn mạnh phải hiểu cả nhóm này."
          }
        ]
      },
      {
        "q": "筆者が考える効率化の前提はどれか。",
        "questionVi": "Tiền đề tăng hiệu quả theo tác giả là gì?",
        "evidenceJp": "省いてよい作業と残すべき責任を区別することが、効率化の前提となる。",
        "a": "必要な判断を維持しながら、重複する作業を減らすこと。",
        "correctIndex": 0,
        "choices": [
          {
            "jp": "必要な判断を維持しながら、重複する作業を減らすこと。",
            "vi": "Giữ phán đoán cần thiết trong khi giảm thao tác trùng lặp.",
            "explanationVi": "Đúng: chính là phân biệt mục đích và giới hạn đơn giản hóa."
          },
          {
            "jp": "急ぐ案件では確認の記録を一切残さないこと。",
            "vi": "Vụ gấp thì không lưu hồ sơ kiểm tra.",
            "explanationVi": "Đây là một nguyên nhân phát sinh lỗi."
          },
          {
            "jp": "問題が一件でも起きたら必ず元の手順に戻すこと。",
            "vi": "Chỉ cần một vấn đề là phải trở lại quy trình cũ.",
            "explanationVi": "Bài đề xuất sửa quy trình, không mặc định quay lại."
          },
          {
            "jp": "重複する承認手順を減らし、必要な判断についても処理時間を基準に省略の可否を決めること。",
            "vi": "Giảm thủ tục duyệt trùng lặp và dùng thời gian xử lý để quyết định có bỏ phán đoán cần thiết không.",
            "explanationVi": "Bài phân biệt thao tác trùng lặp có thể bỏ với phán đoán cần giữ, không lấy tốc độ làm căn cứ bỏ phán đoán."
          }
        ]
      }
    ]
  }
]);

