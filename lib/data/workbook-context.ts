import type { FuriganaToken } from "@/lib/japanese-text";

// Reviewed fixed workbook contexts; not a universal pronunciation rule.
export function reviewedOpeningOverrides(text: string): FuriganaToken[] {
  const out: FuriganaToken[] = [];
  for (const m of text.matchAll(/開[くいかき]|空[くいかき]/gu)) {
    const start=m.index!, surface=m[0], before=text.slice(0,start), after=text.slice(start+2);
    let stem: string | undefined;
    if (surface.startsWith("空")) {
      if (surface==="空い" && (/^ている席/u.test(after) || /(?:席が|席は|通路側も|土曜日なら)$/u.test(before))) stem="あ";
      if (surface==="空き" && /^を確認いたします/u.test(after)) stem="あ";
    } else {
      if (/(?:ドアが|ドアが開くか|玄関が|店は五時まで|店は明日まで|店がまだ|まだお店は|喫茶店、まだ|いつも火曜日は|美術館は午後五時まで|郵便局は昼も|駅前のお店なら、お昼も|週末も)$/u.test(before)) stem="あ";
      if (/(?:ページを|カフェを|催しの|会議を|講座を|説明会を|小さな市を|常設店を|店を|催しを|コンテストを|機会を|会も)$/u.test(before)) stem="ひら";
      if (surface==="開か" && /^れ/u.test(after) && /(?:会が|会も|写真展が|美術館で|ホールで)$/u.test(before)) stem="ひら";
    }
    if(stem) out.push({surface,reading:stem+surface[1],start});
  }
  return out;
}


// Reviewed after comparing actual workbook occurrences with the polyphonic
// dictionary entries. Keep compounds intact; no global single-kanji reading.
// Daijisen: https://kotobank.jp/word/抱く-432913
// Daijisen: https://kotobank.jp/word/解く-582394
export function reviewedPolysemyOverrides(text:string): FuriganaToken[] {
  const out:FuriganaToken[]=[];
  for(const m of text.matchAll(/抱きしめ|抱[くい]|解[くいけ]|(?<![\p{Script=Han}])(?:空|表|間|便)(?![\p{Script=Han}])/gu)){
    const start=m.index!,surface=m[0],before=text.slice(0,start),after=text.slice(start+surface.length);
    let reading:string|undefined;
    if(surface==="抱きしめ"&&before.endsWith("兄を"))reading="だきしめ";
    else if(surface==="抱い"&&before.endsWith("胸に"))reading="だい";
    else if(/^抱[くい]$/u.test(surface)&&before.endsWith("不安を"))reading="いだ"+surface[1];
    else if(/^解[くいけ]$/u.test(surface)&&(/問題[をが]$/u.test(before)||/^た問題/u.test(after)||surface==="解け"&&before.endsWith("全部")))reading="と"+surface[1];
    else if(surface==="空"&&/^(を見る|の様子|の色|が(?:急に暗く|暗く|晴れ))/u.test(after))reading="そら";
    else if(surface==="表"&&/^(に(?:まとめ|記録)|だった|をどう使|は全て完了)/u.test(after))reading="ひょう";
    else if(surface==="間"&&!after.startsWith("に合")&&/(?:までの|お待ちの|ている|離れていた|不在の|昼休みの|休憩の|伝わる|帰省と帰省の|家族の|可能性の|ビルの)$/u.test(before))reading="あいだ";
    else if(surface==="便"&&/(?:全ての|別の)$/u.test(before))reading="びん";
    if(reading)out.push({surface,reading,start});
  }
  const counters:Record<string,string>={"何か月":"なんかげつ","何度":"なんど","何回":"なんかい","何年":"なんねん","何軒":"なんげん","何枠":"なんわく"};
  for(const m of text.matchAll(/何か月|何度|何回|何年|何軒|何枠|何でも|何より|何も|何かと(?=ご迷惑)|何か(?!ら)|何(?=を|が|に|から|の|です|でしょう)/gu)){
    const surface=m[0],start=m.index!,after=text.slice(start+surface.length);
    // Keep a longer compound, such as 何もかも, out of this narrow rule.
    if(surface==="何も"&&after.startsWith("かも"))continue;
    const reading=counters[surface]??({"何でも":"なんでも","何より":"なにより","何も":"なにも","何か":"なにか","何かと":"なにかと"} as Record<string,string>)[surface]??(/^(の|です|でしょう)/u.test(after)?"なん":"なに");
    out.push({surface,reading,start});
  }
  return out;
}

const fixed: Record<string,string> = {
  "一日:ついたち":"Ngày mùng một.",
  "一日:いちにち":"Một ngày (không phải ngày mùng một).",
  "一日中:いちにちじゅう":"Suốt cả ngày.",
  "一人:ひとり":"Một người; một mình, tùy câu.",
  "二人:ふたり":"Hai người.",
  "一人一人:ひとりひとり":"Từng người một.",
  "一人暮らし:ひとりぐらし":"Sống một mình.",
  "十分:じゅっぷん":"Mười phút.",
  "十分:じっぷん":"Mười phút.",
  "十分:じゅうぶん":"Đủ, đầy đủ; một cách đầy đủ.",
  "十分間:じゅっぷんかん":"Trong mười phút.",
  "市場:いちば":"Chợ; nơi mua bán hàng hóa trực tiếp.",
  "魚市場:うおいちば":"Chợ cá.",
  "市場:しじょう":"Thị trường.",
  "人気:にんき":"Sự được yêu thích, mức độ nổi tiếng.",
  "上手:じょうず":"Giỏi, khéo.",
  "下手:へた":"Kém, không khéo.",
  "何度:なんど":"Bao nhiêu lần; nhiều lần khi đi với も.",
  "何回:なんかい":"Bao nhiêu lần.",
  "何年:なんねん":"Bao nhiêu năm; nhiều năm khi đi với も.",
  "何か月:なんかげつ":"Bao nhiêu tháng; nhiều tháng khi đi với も.",
  "何軒:なんげん":"Bao nhiêu căn/tiệm (đếm nhà, cửa hàng).",
  "何枠:なんわく":"Bao nhiêu suất hoặc khung thời gian.",
  "何でも:なんでも":"Bất cứ điều gì, cái gì cũng…",
  "何も:なにも":"Gì cả; đi cùng phủ định: không … gì.",
  "何より:なにより":"Hơn hết, trên hết.",
  "何かと:なにかと":"Về nhiều mặt, vì nhiều việc (trong lời xin lỗi hoặc nhờ giúp đỡ).",
  "耐荷重:たいかじゅう":"Tải trọng tối đa có thể chịu được.",
};
export function workbookContextMeaning(text: string, surface: string, start: number, reading: string): string | undefined {
  if(!Number.isInteger(start)||start<0||text.slice(start,start+surface.length)!==surface)return undefined;
  const before=text.slice(0,start), after=text.slice(start+surface.length);
  if(surface==="一日"&&reading==="ついたち"&&!/(?:月|日付は|誕生日は)$/u.test(before))return undefined;
  const exact=fixed[surface+":"+reading];
  if(exact) return exact;
  if(surface==="何か"&&reading==="なにか"){
    if(/(?:は|とは)$/u.test(before)&&(!after||/^[。！？?」]/u.test(after)))return "Điều gì? (何 + trợ từ nghi vấn か; câu hỏi).";
    if(/^(?:あります|ある|あった|ありました|食べ|飲み|買|入|持|言|お探し|急用|話|いい|目標|注意|必要|特別|甘|質問|知らない|手伝|事情|対策|工夫|予定|記録|困|活動|問題|イベント|聞)/u.test(after))return "Điều gì đó; một thứ gì đó (đại từ phiếm chỉ).";
    return "Điều gì đó; một thứ gì đó; trong câu hỏi có thể là điều gì.";
  }
  if(surface==="何"&&/^(なに|なん)$/u.test(reading)&&reviewedPolysemyOverrides(text).some(t=>t.start===start&&t.surface===surface&&t.reading===reading))return "Gì, điều gì.";
  if(reviewedPolysemyOverrides(text).some(t=>t.start===start&&t.surface===surface&&t.reading===reading)){
    if(surface==="抱きしめ")return "Ôm chặt vào lòng.";
    if(surface.startsWith("抱")&&reading.startsWith("いだ"))return "Mang, cảm thấy (nỗi bất an trong câu).";
    if(surface.startsWith("抱")&&reading.startsWith("だ"))return "Ôm, giữ sát vào ngực.";
    if(surface.startsWith("解"))return "Giải bài tập, tìm ra đáp án.";
    if(surface==="空")return "Bầu trời.";
    if(surface==="表")return "Bảng biểu, bảng tổng hợp dữ liệu.";
    if(surface==="間")return "Khoảng giữa; trong khoảng thời gian được nêu.";
    if(surface==="便")return "Chuyến xe/chuyến vận chuyển theo lịch.";
  }
  if(surface==="以上" && reading==="いじょう") {
    if (/(?:引き受けた|判断する|少ない|起きた)$/u.test(before)) return "Một khi đã… / vì đã… (nêu tiền đề và trách nhiệm/hệ quả).";
    if (/(?:予想|思った|予定|必要)$/u.test(before)) return "Vượt quá mức dự đoán, dự kiến hoặc cần thiết được nói ngay trước đó.";
    if (before.endsWith("それ") && after.startsWith("に")) return "Hơn thế nữa.";
    if (before.endsWith("これ")) return "Hơn nữa; vượt quá mức hiện tại.";
    if (/[年月日時分円人個回]$/u.test(before)) return "Từ mức vừa nêu trở lên.";
  }
  if(surface==="次第" && reading==="しだい") {
    if (after.startsWith("に")) return "Dần dần.";
    if (/(?:取れ|出|届き)$/u.test(before)) return "Ngay sau khi hành động trước đó hoàn tất.";
    if (/(?:天候|使い方|仕方|条件)$/u.test(before)) return "Tùy thuộc vào điều kiện vừa nêu.";
  }
  if(/^開[くいかき]/u.test(surface)) {
    const reviewed=reviewedOpeningOverrides(text).find(t=>t.start===start&&t.surface===surface&&t.reading===reading);
    if(reviewed&&reading.startsWith("あ")) return "Mở ra; mở cửa hoạt động (tự động từ).";
    if(reviewed&&reading.startsWith("ひら")) {
      if (/(?:会議|講座|説明会|催し|コンテスト|市|会|展覧会|写真展|演奏会|発表会|交流会)(?:を|が|も|の)$/u.test(before) || (surface==="開か"&&after.startsWith("れ"))) return "Tổ chức, mở một sự kiện.";
      if (/(?:店|カフェ)を$/u.test(before)) return "Mở cửa hàng, bắt đầu kinh doanh.";
      if (before.endsWith("ページを")) return "Mở trang.";
      if (before.endsWith("機会を")) return "Mở ra cơ hội.";
    }
  }
  if(/^空[くいかき]/u.test(surface) && reading.startsWith("あ") && reviewedOpeningOverrides(text).some(t=>t.start===start&&t.reading===reading)) return "Còn trống, còn chỗ hoặc rảnh.";
  if(/^かけ(?:る|た|て|ます)?$/u.test(surface)) {
    if (before.endsWith("声を")) return "Cất lời, bắt chuyện, gọi ai đó.";
    if (before.endsWith("迷惑を")) return "Gây phiền hà.";
    if (before.endsWith("負担を")) return "Gây thêm gánh nặng.";
    if (/(?:時間を|数か月|二時間)$/u.test(before)) return "Dành, bỏ ra thời gian.";
    if (before.endsWith("道案内に") && (after.startsWith("ては")||surface.endsWith("て")&&after.startsWith("は"))) return "Xét riêng về khả năng chỉ đường (～にかけては).";
    if (/(?:携帯電話に|電話を)$/u.test(before)) return "Gọi điện thoại.";
  }
  return undefined;
}
