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
};
export function workbookContextMeaning(text: string, surface: string, start: number, reading: string): string | undefined {
  const before=text.slice(0,start), after=text.slice(start+surface.length);
  const exact=fixed[surface+":"+reading];
  if(exact) return exact;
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
    if (/(?:時間を|数か月)$/u.test(before)) return "Dành, bỏ ra thời gian.";
    if (before.endsWith("道案内に") && (after.startsWith("ては")||surface.endsWith("て")&&after.startsWith("は"))) return "Xét riêng về khả năng chỉ đường (～にかけては).";
    if (/(?:携帯電話に|電話を)$/u.test(before)) return "Gọi điện thoại.";
  }
  return undefined;
}
