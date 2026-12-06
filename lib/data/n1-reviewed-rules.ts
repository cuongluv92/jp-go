// N1 fixed workbook only. Not universal rules for arbitrary Japanese text.
import type { FuriganaToken } from "@/lib/japanese-text";
import { reviewedN1CompoundTokens, reviewedN1CompoundMeaning } from "./n1-related-lookup";

const workbookCompoundReadings: Readonly<Record<string, string>> = {
  二日: "ふつか",
  三日: "みっか",
  三日間: "みっかかん",
  十回: "じゅっかい",
  一週間: "いっしゅうかん",
  一本化: "いっぽんか",
  温湿度計: "おんしつどけい",
  温湿度: "おんしつど",
  原資料: "げんしりょう",
  仕入先: "しいれさき",
  作り手: "つくりて",
  調べ物: "しらべもの",
  相談者: "そうだんしゃ",
  立入: "たちいり",
  方: "かた",
  店: "みせ",
  紙: "かみ",
};

export function reviewedN1Readings(text: string): FuriganaToken[] {
  const out: FuriganaToken[] = [
    /(?<![一二三四五六七八九十百千万億〇零0-9０-９])(?:二日(?!間)|三日間?|十回|一週間)/gu,
    /一本化|温湿度計?|原資料|仕入先|作り手|調べ物|相談者|立入(?=範囲)/gu,
    /(?<=高齢の)方(?=にも確認)|(?<=料理といい)店(?=の雰囲気)|紙(?=の帳簿)/gu,
  ].flatMap(pattern => Array.from(text.matchAll(pattern), ({ 0: surface, index }) => ({
    surface, reading: workbookCompoundReadings[surface], start: index,
  })));
  for (const m of text.matchAll(/行[ういっ]|開[くいか]|十分|一日(?=では身につかない)|御礼|得[るたん]/gu)) {
    const surface=m[0], start=m.index!, before=text.slice(0,start), after=text.slice(start+surface.length);
    let reading: string | undefined;
    if (surface === "行っ") {
      if (/(?:現地に|取りに|見に)$/.test(before)) reading="いっ";
      else if (/(?:受付|試験|処置|実験|訂正)を$/.test(before)) reading="おこなっ";
    } else if(surface==="行う") reading="おこなう";
    else if(surface==="行い") reading="おこない";
    else if(surface.startsWith("開")) {
      if (/引き出しが$/.test(before)) reading="あ"+surface[1];
      else if (/(?:巡回展|教室|説明会|会議|画面|大会)を$/.test(before)||/展覧会は駅前だけで$/.test(before)) reading="ひら"+surface[1];
    } else if(surface==="十分" && !/[一二三四五六七八九十百千万億〇零0-9０-９不]$/.test(before) && /^(?:な|に|取り|なら|でない|だが)/.test(after)) reading="じゅうぶん";
    else if(surface==="一日") reading="いちにち";
    else if(surface==="御礼") reading="おれい";
    else if(surface.startsWith("得") && (/(?:協力|情報|印象|同意|了承|賞)を$/.test(before)||/見て$/.test(before))) reading="え"+surface[1];
    if(reading)out.push({surface,reading,start});
  }
  return [...out,...reviewedN1CompoundTokens(text)];
}

const N1_GLOSS: Record<string,readonly [string,string]> = {
  "監督":["かんとく","Huấn luyện viên (điền kinh)."],
  "工夫":["くふう","Tìm cách làm tốt hơn, nghĩ ra cách cải tiến."],
  "窓口":["まどぐち","Quầy hoặc đầu mối tiếp nhận, giải quyết yêu cầu."],
  "余裕":["よゆう","Khoảng thời gian dự phòng, dư dả."],
  "復旧":["ふっきゅう","Khôi phục hoạt động hoặc dịch vụ sau sự cố."],
  "強度":["きょうど","Độ bền cơ học, khả năng chịu lực."],
  "見通し":["みとおし","Triển vọng, dự kiến diễn biến sắp tới."],
  "相談者":["そうだんしゃ","Người gửi phản ánh tới bộ phận tư vấn."],
  "追い上げ":["おいあげ","Tăng tốc thu hẹp khoảng cách với người dẫn trước."],
  "温湿度計":["おんしつどけい","Thiết bị đo nhiệt độ và độ ẩm."],
  "温湿度":["おんしつど","Nhiệt độ và độ ẩm trong khu vực bảo quản."],
  "原資料":["げんしりょう","Tài liệu gốc dùng để đối chiếu."],
  "仕入先":["しいれさき","Nhà cung cấp linh kiện."],
  "作り手":["つくりて","Người làm ra sản phẩm."],
  "調べ物":["しらべもの","Việc tra cứu thông tin."],
};
export function reviewedN1Meaning(text:string,t:FuriganaToken): string | undefined {
  if(t.start===undefined||text.slice(t.start,t.start+t.surface.length)!==t.surface)return undefined;
  const compound=reviewedN1CompoundMeaning(text,t.surface,t.start,t.reading);
  if(compound)return compound;
  if (t.surface === "把握" && t.reading === "はあく" && text.slice(0, t.start).endsWith("利用実態を")) {
    return "Nắm được tình hình sử dụng thư viện trên thực tế.";
  }
  if (t.surface === "受付" && t.reading === "うけつけ") {
    const before = text.slice(0, t.start);
    const after = text.slice(t.start + t.surface.length);
    if (/^(?:の人|に応援が来|を二か所設け|では少しお待たせ)/u.test(after)) return "Quầy tiếp nhận.";
    if (/(?:方式の|予約|仮|代替|電話|オンライン|システムの|変更(?:の)?|紙での|旧式の閲覧申請の|障害時の)$/u.test(before) ||
        /^(?:が始ま|を(?:終了|止め|行)|が追いつ|の(?:手順|内容)|条件|順|方法|は午前九時に始ま)/u.test(after)) {
      return "Việc tiếp nhận đơn hoặc đăng ký.";
    }
    return undefined;
  }
  const entry=N1_GLOSS[t.surface];
  return entry&&entry[0]===t.reading?entry[1]:undefined;
}
