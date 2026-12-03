// N1 fixed workbook only. Not universal rules for arbitrary Japanese text.
import type { FuriganaToken } from "@/lib/japanese-text";

export function reviewedN1Readings(text: string): FuriganaToken[] {
  const out: FuriganaToken[] = [];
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
  return out;
}

const N1_GLOSS: Record<string,readonly [string,string]> = {
  "監督":["かんとく","Huấn luyện viên (điền kinh)."],
  "工夫":["くふう","Tìm cách làm tốt hơn, nghĩ ra cách cải tiến."],
  "受付":["うけつけ","Việc tiếp nhận, đăng ký; tùy câu có thể là quầy tiếp nhận."],
  "窓口":["まどぐち","Quầy hoặc đầu mối tiếp nhận, giải quyết yêu cầu."],
  "余裕":["よゆう","Khoảng thời gian dự phòng, dư dả."],
  "復旧":["ふっきゅう","Khôi phục hoạt động hoặc dịch vụ sau sự cố."],
  "強度":["きょうど","Độ bền cơ học, khả năng chịu lực."],
  "見通し":["みとおし","Triển vọng, dự kiến diễn biến sắp tới."],
  "相談者":["そうだんしゃ","Người gửi phản ánh hoặc tìm đến để được tư vấn."],
  "追い上げ":["おいあげ","Tăng tốc thu hẹp khoảng cách với người dẫn trước."],
};
export function reviewedN1Meaning(text:string,t:FuriganaToken): string | undefined {
  if(t.start===undefined||text.slice(t.start,t.start+t.surface.length)!==t.surface)return undefined;
  const entry=N1_GLOSS[t.surface];
  return entry&&entry[0]===t.reading?entry[1]:undefined;
}
