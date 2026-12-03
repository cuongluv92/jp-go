import type { KuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { rubyParts, type N5FuriganaMap } from "./n5-reading-text";
import { segmentWorkbookJapaneseText, type FuriganaToken } from "@/lib/japanese-text";
import { reviewedOpeningOverrides, reviewedPolysemyOverrides, workbookContextMeaning } from "./workbook-context";
import { reviewedN5Gloss } from "./n5-context-gloss";
import { reviewedN4Gloss } from "./n4-context-gloss";
import { reviewedN3Gloss } from "./n3-context-gloss";
import { reviewedN2Gloss } from "./n2-context-gloss";
import { reviewedN1Readings, reviewedN1Meaning } from "./n1-reviewed-rules";

const KANJI = /[\p{Script=Han}々〆]/u;
const NUM = /[一二三四五六七八九十百千万億〇零0-9０-９]/u;

// The fixed workbook contains both 十分 (じゅうぶん) and 十分 (じゅっぷん).
// Only use the duration reading in explicitly reviewed contexts.
export function durationOverrides(text: string): FuriganaToken[] {
  const tokens: FuriganaToken[] = [];
  for (const match of text.matchAll(/十分/gu)) {
    const start = match.index!;
    const before = text.slice(0, start);
    const after = text.slice(start + 2);
    // Do not split 二十分, 三十分, or 不十分.
    if (start > 0 && (NUM.test(text[start - 1]) || text[start - 1] === "不")) continue;
    const duration =
      (before.endsWith("毎日") && after.startsWith("の勉強")) ||
      /^(ぐらい|くらい|ほど前|前|間|の時間)/u.test(after) ||
      (/(毎日|朝|昼休みが)$/u.test(before) && /^(だけ|やって)/u.test(after)) ||
      (/たった$/u.test(before) && after.startsWith("だって")) ||
      (/(あと|時)$/u.test(before) && after.startsWith("です")) ||
      /^は(?:日本語の本を読みます|読むよ)/u.test(after);
    if (duration) tokens.push(after.startsWith("間")
      ? {surface:"十分間",reading:"じゅっぷんかん",start}
      : {surface:"十分",reading:"じゅっぷん",start});
  }
  return tokens;
}

// Reviewed person-count contexts in N5–N2. Do not split larger numbers,
// 一人前 / 一人称, or other lexical compounds with a different reading.
export function reviewedCounterOverrides(text: string): FuriganaToken[] {
  const readings: Record<string,string> = {
    "一人暮らし":"ひとりぐらし","一人一人":"ひとりひとり","一日中":"いちにちじゅう",
    "一人":"ひとり","二人":"ふたり",
  };
  return Array.from(text.matchAll(/一人暮らし|一人一人|一日中|一人(?!前|称)|二人/gu))
    .filter(m => m.index === 0 || !NUM.test(text[m.index!-1]))
    .map(m => ({surface:m[0],reading:readings[m[0]],start:m.index!}));
}

// N3 reviewed expression: rebuild its three word tokens if the dictionary
// fused a boundary. Keep the kana particle の outside the ruby token.
export function reviewedDurationGroups(text: string): {start:number;end:number;tokens:FuriganaToken[]}[] {
  return Array.from(text.matchAll(/毎日十分の(?:時間|勉強)/gu), m => ({
    start:m.index!,end:m.index!+m[0].length,tokens:[
      {surface:"毎日",reading:"まいにち",start:m.index!},
      {surface:"十分",reading:"じゅっぷん",start:m.index!+2},
      {surface:m[0].slice(5),reading:m[0].endsWith("時間")?"じかん":"べんきょう",start:m.index!+5},
    ],
  }));
}

// Reviewed N3 option: 一日 + 間違える, not 一日間 + 違える.
// Rebuild both words together if the tokenizer crosses their boundary.
export function reviewedN3BoundaryGroups(text: string): {start:number;end:number;tokens:FuriganaToken[]}[] {
  return Array.from(text.matchAll(/一日間違える/gu))
    .filter(m=>m.index===0 || !NUM.test(text[m.index!-1]))
    .map(m=>({start:m.index!,end:m.index!+m[0].length,tokens:[
      {surface:"一日",reading:"いちにち",start:m.index!},
      {surface:"間違える",reading:"まちがえる",start:m.index!+2},
    ]}));
}

// N2: both occurrences refer to a weekend market, not a financial market.
export function reviewedN2Overrides(text: string): FuriganaToken[] {
  return Array.from(text.matchAll(/週末の市場/gu), m => ({
    surface: "市場", reading: "いちば", start: m.index! + 3,
  }));
}

// N2 actual corpus: do not transfer N3 readings to unrelated homographs.
export function reviewedN2AdditionalOverrides(text:string):FuriganaToken[]{
  const out:FuriganaToken[]=[];
  for(const m of text.matchAll(/来ら(?=れ)|降りる(?=人)|行っ(?=[たて])|得る|方(?=に限)|雨(?=が降る)|降る(?=としても)|道(?=に沿って水)|大勢|土(?=に水がたまり)|上(?=で)|方(?=はもとより|にも|には)|土(?=の状態)|値(?=を確認)|語(?=のたび)|正しく(?=行動|評価)|気づけ(?=ない)/gu)){
    const surface=m[0],start=m.index!,before=text.slice(0,start),after=text.slice(start+surface.length);
    let reading:string|undefined;
    if(surface==="来ら")reading="こら";
    if(surface==="降りる")reading="おりる";
    if(surface==="行っ"){
      if(/(?:訓練|運用|支援|変更|アンケート|調査|説明|指導)を$/u.test(before)||before.endsWith("支援も"))reading="おこなっ";
      else if(/(?:聴きに|展覧会に|子どもと|週末に)$/u.test(before))reading="いっ";
    }
    if(surface==="得る"&&/(?:起こり|影響し|発生し|あり|両立し|つながり)$/u.test(before))reading="うる";
    if(surface==="方"&&/(?:初回登録の|困難のある|不慣れな|携帯を使わない|買い物に困っていた)$/u.test(before))reading="かた";
    if(surface==="道"&&before.endsWith("以前"))reading="みち";
    if(surface==="大勢"&&(/(?:人も|人が)$/u.test(before)||after.startsWith("の前")))reading="おおぜい";
    if(surface==="土"&&(before.endsWith("むしろ")||after.startsWith("の状態")))reading="つち";
    if(surface==="値"&&before.endsWith("正しい"))reading="あたい";
    if(surface==="語"&&before.endsWith("知らない"))reading="ご";
    if(surface==="正しく")reading="ただしく";
    if(surface==="気づけ")reading="きづけ";
    if(surface==="上"&&/(?:選ぶ|考える|決める|得た|集めた|報告した|共有した|整理した|確認した|その)$/u.test(before))reading="うえ";
    if(surface==="雨")reading="あめ";
    if(surface==="降る"&&before.endsWith("雨が"))reading="ふる";
    if(reading)out.push({surface,reading,start});
  }
  return out;
}

// Full N2 lexical compounds identified in the actual residual report.
export function reviewedN2LexicalCompounds(text:string):FuriganaToken[]{
  const readings:Record<string,string>={
    "仕入先":"しいれさき","申込み":"もうしこみ","聴き手":"ききて","学芸員":"がくげいいん",
    "電子化":"でんしか","二重入力":"にじゅうにゅうりょく","難易度":"なんいど","見積書":"みつもりしょ",
    "住宅地":"じゅうたくち","交代制":"こうたいせい","年齢層":"ねんれいそう","本格導入":"ほんかくどうにゅう",
    "後継者":"こうけいしゃ","付属品":"ふぞくひん","所要時間":"しょようじかん","利用率":"りようりつ",
    "説明板":"せつめいばん","利便性":"りべんせい","高低差":"こうていさ","雇用形態":"こようけいたい",
    "専門家":"せんもんか","演奏家":"えんそうか","初期費用":"しょきひよう","人口構成":"じんこうこうせい",
    "合意形成":"ごういけいせい","到達目標":"とうたつもくひょう","再発防止":"さいはつぼうし",
    "維持費":"いじひ","処理能力":"しょりのうりょく","人件費":"じんけんひ","費用対効果":"ひようたいこうか",
    "内見":"ないけん","当日用":"とうじつよう","多目的":"たもくてき","登山道":"とざんどう","山道":"やまみち","出口":"でぐち","弾き方":"ひきかた","古地図":"こちず","作り手":"つくりて","診療所":"しんりょうじょ",
  };
  return Array.from(text.matchAll(new RegExp(Object.keys(readings).sort((a,b)=>b.length-a.length).join("|"),"gu")),m=>({surface:m[0],reading:readings[m[0]],start:m.index!}));
}

// Complete known N2 spans where a tokenizer token crosses a particle boundary.
export function reviewedN2BoundaryGroups(text:string):{start:number;end:number;tokens:FuriganaToken[]}[]{
  const rules:Record<string,{surface:string;reading:string;offset:number;lookupOnly?:true}[]>={
    "混雑状況や":[{surface:"混雑状況",reading:"こんざつじょうきょう",offset:0}],
    "いついただけますか":[{surface:"いつ",reading:"いつ",offset:0,lookupOnly:true},{surface:"いただけ",reading:"いただけ",offset:2,lookupOnly:true}],
  };
  return Array.from(text.matchAll(/混雑状況や|いついただけますか/gu),m=>({
    start:m.index!,end:m.index!+m[0].length,tokens:rules[m[0]].map(({offset,...t})=>({...t,start:m.index!+offset}))
  }));
}

// Reviewed N3 corpus readings. The markets here are local food markets;
// 一日 refers to a duration, not the first day of a month.
// Japanese National Dictionary: 魚市場 (うおいちば), https://kotobank.jp/word/魚市場-34092
const N3_READINGS: Record<string,string> = {
  "魚市場":"うおいちば","朝市":"あさいち","市場":"いちば",
  "一日":"いちにち","最中":"さいちゅう","日帰り":"ひがえり",
  "一時的":"いちじてき","人気":"にんき","大人":"おとな","上手":"じょうず",
  "四月":"しがつ","七月":"しちがつ","何時":"なんじ","何人":"なんにん","何日":"なんにち",
  "十人":"じゅうにん","一時間":"いちじかん","二時間":"にじかん",
  "一週間":"いっしゅうかん","二週間":"にしゅうかん",
  "一分":"いっぷん","二分":"にふん","二分間":"にふんかん","五分":"ごふん",
  "十五分":"じゅうごふん","二十分":"にじゅっぷん","三十分":"さんじゅっぷん","四十分":"よんじゅっぷん",
};
export function reviewedN3Overrides(text: string): FuriganaToken[] {
  return Array.from(text.matchAll(/魚市場|朝市|市場|一日(?!中)|最中|日帰り|一時的|人気|大人|上手|四月|七月|何時|何人|何日|十人|一時間|二時間|一週間|二週間|二分間|十五分|二十分|三十分|四十分|一分|二分|五分/gu))
    .filter(m => {
      const start = m.index!, surface = m[0];
      if (start > 0 && NUM.test(text[start-1])) return false;
      // Only the reviewed shopping context for the standalone 市場.
      if (surface === "市場" && !text.slice(0,start).endsWith("祖母と")) return false;
      // In this fixed corpus 一日 means a duration. Avoid forcing this
      // pronunciation on a calendar date if one is later added.
      if (surface === "一日" && (/(月|日付は|誕生日は)$/u.test(text.slice(0,start)) || /^に生まれ/u.test(text.slice(start+2)))) return false;
      return true;
    })
    .map(m=>({surface:m[0],reading:N3_READINGS[m[0]],start:m.index!}));
}

// N3 fixed workbook, distinguish actual occurrences rather than globally
// substituting readings for homographs.
export function reviewedN3AdditionalOverrides(text:string):FuriganaToken[]{
  const out:FuriganaToken[]=[];
  for(const m of text.matchAll(/降りる|降[りっるら]|来ら(?=れ)|行っ(?=[たて])|生(?=の玉ねぎ)|辛く|開く(?=という知らせ)|開い(?=たからね)|気づける|間(?=眺めて)|市(?=を(?:開|見に行))|木の下(?=に座)|訳(?=を見ず)|正しく(?=守れる)|方(?=にも気をつけ|向け)|今(?=確認しましょう)|夜中(?=まで勉強)|雨(?=が多いんですか)/gu)){
    const start=m.index!,surface=m[0],before=text.slice(0,start),after=text.slice(start+surface.length);
    let reading:string|undefined;
    if(surface.startsWith("降")){
      if(before.endsWith("雨が"))reading="ふ"+surface[1];
      else if(surface==="降り"&&(/(?:慌てて|閉まって、)$/u.test(before)))reading="おり";
      else if(surface==="降りる"&&before.endsWith("今すぐ"))reading="おりる";
    }
    if(surface==="気づける")reading="きづける";
    if(surface==="間"&&before.endsWith("長い"))reading="あいだ";
    if(surface==="市"&&before.endsWith("小さな"))reading="いち";
    if(surface==="木の下")reading="きのした";
    if(surface==="訳")reading="やく";
    if(surface==="正しく")reading="ただしく";
    if(surface==="方"&&/(?:周りの|来たばかりの)$/u.test(before))reading="かた";
    if(surface==="今")reading="いま";
    if(surface==="夜中")reading="よなか";
    if(surface==="雨")reading="あめ";
    if(surface==="来ら")reading="こら";
    if(surface==="行っ"){
      if(/(?:手続きは私が|調査を|アンケートを)$/u.test(before))reading="おこなっ";
      else if(/(?:持って|連れて|へ|日帰りで|村に|見に|場所に|町に|旅行に|散歩に|聞いてから)$/u.test(before)||start===0&&after.startsWith("てよかった"))reading="いっ";
    }
    if(surface==="生"&&after.startsWith("の玉ねぎ"))reading="なま";
    if(surface==="辛く"&&/^(?:ないですか|ありませんよ)/u.test(after))reading="からく";
    if(surface==="開く"&&before.endsWith("技術講座を"))reading="ひらく";
    if(surface==="開い"&&before.endsWith("新しい店が何軒か"))reading="あい";
    if(reading)out.push({surface,reading,start});
  }
  return out;
}

// N3 whole compounds verified in the workbook. Keep lexical compounds intact.
export function reviewedN3LexicalCompounds(text:string):FuriganaToken[]{
  const map:Record<string,string>={
    "商店街":"しょうてんがい","議事録":"ぎじろく","文化祭":"ぶんかさい","未処理":"みしょり","最新版":"さいしんばん","最終版":"さいしゅうばん","在宅勤務":"ざいたくきんむ","自習室":"じしゅうしつ","情報源":"じょうほうげん","優先順位":"ゆうせんじゅんい","読解力":"どっかいりょく","時間帯":"じかんたい","共通点":"きょうつうてん","写真展":"しゃしんてん","登山道":"とざんどう","登場人物":"とうじょうじんぶつ","気分転換":"きぶんてんかん","高齢者":"こうれいしゃ","保護者会":"ほごしゃかい","技術講座":"ぎじゅつこうざ","公衆電話":"こうしゅうでんわ","宅配ボックス":"たくはいぼっくす","夜更かし":"よふかし","学習法":"がくしゅうほう","耐久性":"たいきゅうせい","反対方向":"はんたいほうこう","通学路":"つうがくろ"
  };
  return Array.from(text.matchAll(new RegExp(Object.keys(map).sort((a,b)=>b.length-a.length).join("|"),"gu")),m=>({surface:m[0],reading:map[m[0]],start:m.index!}));
}

// Repair kana-only fragments found by N3's real-corpus diagnostic.
export function reviewedN3KanaGroups(text:string):{start:number;end:number;tokens:FuriganaToken[]}[]{
  const rules:Record<string,{surface:string;offset:number}[]>={
    "たって":[{surface:"たって",offset:0}],
    "がちなんだ":[{surface:"がち",offset:0}],
    "とかしている":[{surface:"とか",offset:0}],
    "もうこの":[{surface:"もう",offset:0},{surface:"この",offset:2}],
    "できっこない":[{surface:"できっこない",offset:0}],
    "もしかしたら":[{surface:"もしかしたら",offset:0}],
    "はやりません":[{surface:"やり",offset:1}],
    "たんだ":[{surface:"たんだ",offset:0}],
  };
  return Array.from(text.matchAll(/たって|がちなんだ|とかしている|もうこの(?=店で買うものか)|できっこない|もしかしたら|はやりません|たんだ/gu))
    .filter(m=>{const before=text.slice(0,m.index!);return m[0]==="たって"?/(?:なく|忙しく|あっ)$/u.test(before):m[0]==="はやりません"?before.endsWith("無理に"):m[0]==="たんだ"?before.endsWith("待って"):true;})
    .map(m=>({start:m.index!,end:m.index!+m[0].length,tokens:rules[m[0]].map(({surface,offset})=>({surface,reading:surface,start:m.index!+offset,lookupOnly:true}))}));
}

// Readings checked against the N4 workbook contexts, not a universal dictionary.
const N4_READINGS: Record<string,string> = {
  "一時間":"いちじかん","二時間":"にじかん","一週間":"いっしゅうかん",
  "二日間":"ふつかかん","一日":"いちにち","三十分":"さんじゅっぷん","十五分":"じゅうごふん",
  "何分":"なんぷん","何時":"なんじ","何日":"なんにち","何人":"なんにん",
  "一足":"いっそく","一箱":"ひとはこ","一食":"いっしょく","一軒":"いっけん","二泊":"にはく",
  "お土産":"おみやげ","市場":"いちば","人気":"にんき","大人":"おとな","上手":"じょうず","一時的":"いちじてき",
};
export function reviewedN4Overrides(text: string): FuriganaToken[] {
  return Array.from(text.matchAll(/一時間|二時間|一週間|二日間|一日(?!中)|三十分|十五分|何分|何時|何日|何人|一足|一箱|一食|一軒|二泊|お土産|市場|人気|大人|上手|一時的/gu))
    .filter(m=>{
      const start=m.index!, before=text.slice(0,start), after=text.slice(start+m[0].length);
      if(start>0 && NUM.test(text[start-1])) return false;
      if(m[0]==="市場") return before.endsWith("特に") && after.startsWith("の絵") || before.endsWith("町の") && after.startsWith("を思い出");
      if(m[0]==="一日") return /^(に十分な水分|にしたい|一ページ)/u.test(after) || /(?:携帯を見ない|ついていない|展覧会での)$/u.test(before);
      if(m[0]==="何日") return after.startsWith("から");
      if(m[0]==="何時") return /^(から|に)/u.test(after);
      return true;
    }).map(m=>({surface:m[0],reading:N4_READINGS[m[0]],start:m.index!}));
}

// Fixed N4 corpus: preserve compounds and correct confirmed readings.
export function reviewedN4AdditionalOverrides(text:string):FuriganaToken[]{
  const readings:Record<string,string>={
    "応募書類":"おうぼしょるい","説明書":"せつめいしょ","契約書":"けいやくしょ","申込書":"もうしこみしょ","担当者":"たんとうしゃ","管理人":"かんりにん","取引先":"とりひきさき",
    "調味料":"ちょうみりょう","授業料":"じゅぎょうりょう","交通費":"こうつうひ","宿泊費":"しゅくはくひ","定期券":"ていきけん","航空券":"こうくうけん","不在票":"ふざいひょう","受験票":"じゅけんひょう",
    "自己紹介":"じこしょうかい","展覧会":"てんらんかい","再発行":"さいはっこう","再起動":"さいきどう","誕生日会":"たんじょうびかい","誕生日":"たんじょうび","会議室":"かいぎしつ","午前中":"ごぜんちゅう",
    "読み聞かせ":"よみきかせ","行き方":"いきかた","書き方":"かきかた","読み方":"よみかた","歩き方":"あるきかた","使い方":"つかいかた","作り方":"つくりかた","進め方":"すすめかた",
    "入り口":"いりぐち","お客様":"おきゃくさま","日本語教室":"にほんごきょうしつ","晩ご飯":"ばんごはん","朝ご飯":"あさごはん","昼ご飯":"ひるごはん","何番":"なんばん","何本":"なんぼん",
    "段ボール":"だんぼーる","会員カード":"かいいんかーど","試験会場":"しけんかいじょう","朝食会場":"ちょうしょくかいじょう",
    "気に入る":"きにいる","気に入り":"きにいり","気に入っ":"きにいっ","間に合う":"まにあう","間に合い":"まにあい","間に合っ":"まにあっ","間に合わ":"まにあわ",
    "一回目":"いっかいめ","二回目":"にかいめ","一回":"いっかい","二回":"にかい","三回":"さんかい","一年間":"いちねんかん","三十人":"さんじゅうにん","十人":"じゅうにん","四万円":"よんまんえん","七万円":"ななまんえん","一万円":"いちまんえん","八千円":"はっせんえん",
    "退館":"たいかん","一番上":"いちばんうえ","三〇五号室":"さんまるごごうしつ","五〇二号室":"ごまるにごうしつ","専門用語":"せんもんようご","コピー機":"こぴーき","新入社員":"しんにゅうしゃいん","注意書き":"ちゅういがき","運動不足":"うんどうぶそく","懐中電灯":"かいちゅうでんとう","飲み水":"のみみず","お召し":"おめし",
  };
  const pattern=new RegExp(Object.keys(readings).sort((a,b)=>b.length-a.length).join("|"),"gu");
  const out=Array.from(text.matchAll(pattern)).filter(m=>(!NUM.test(text[m.index!-1]??"")||!NUM.test(m[0][0])) && !(m[0].startsWith("間に合")&&text.slice(0,m.index!).endsWith("時"))).map(m=>({surface:m[0],reading:readings[m[0]],start:m.index!}));
  for(const m of text.matchAll(/来ら(?=れ)|降[りっるら]|方|行っ(?=[たて])|来る(?=人の数)|家(?=にいる)|今(?=精算|準備して)/gu)){
    const surface=m[0],start=m.index!,before=text.slice(0,start),after=text.slice(start+surface.length);
    let reading:string|undefined;
    if(surface==="来ら")reading="こら";
    if(surface==="来る")reading="くる";
    if(surface==="家"&&before.endsWith("結局"))reading="いえ";
    if(surface==="今")reading="いま";
    if(surface.startsWith("降")&&(/(?:雨が(?:強く|まだ)?|今にも雨が|まだ|雨も)$/u.test(before)||surface==="降り"&&after.startsWith("そう")))reading="ふ"+surface[1];
    if(surface==="方"&&!after.startsWith("法")&&/(?:隣の|受付の|取引先の|その|担当の|お使いになる|来られる)$/u.test(before))reading="かた";
    if(surface==="行っ"){
      if(before.endsWith("会議で")&&after.startsWith("たこと"))reading="おこなっ";
      else if(/(?:へ|買いに|歩いて|休日に|休みの日に|どう)$/u.test(before))reading="いっ";
    }
    if(reading&&!out.some(t=>t.start<start+surface.length&&t.start+t.surface.length>start))out.push({surface,reading,start});
  }
  return out.sort((a,b)=>a.start-b.start);
}

// Rebuild entire reviewed spans where the tokenizer crosses a real word boundary.
export function reviewedN4BoundaryGroups(text:string):{start:number;end:number;tokens:FuriganaToken[]}[]{
  const rules:Record<string,{surface:string;reading:string;offset:number;lookupOnly?:true}[]>={
    "着たい服":[{surface:"着たい",reading:"きたい",offset:0},{surface:"服",reading:"ふく",offset:3}],
    "どうやって来":[{surface:"どうやって",reading:"どうやって",offset:0,lookupOnly:true},{surface:"来",reading:"き",offset:5}],
    "くらいならいい":[{surface:"くらい",reading:"くらい",offset:0,lookupOnly:true},{surface:"いい",reading:"いい",offset:5,lookupOnly:true}],
    "くださり":[{surface:"くださり",reading:"くださり",offset:0,lookupOnly:true}],
    "ホワイトボード":[{surface:"ホワイトボード",reading:"ほわいとぼーど",offset:0,lookupOnly:true}],
    "イヤホン":[{surface:"イヤホン",reading:"いやほん",offset:0,lookupOnly:true}],
    "ただいま":[{surface:"ただいま",reading:"ただいま",offset:0,lookupOnly:true}],
  };
  return Array.from(text.matchAll(/着たい服|どうやって来(?=た)|くらいならいい|くださり|ホワイトボード|イヤホン|ただいま(?=外出)/gu),m=>({
    start:m.index!,end:m.index!+m[0].length,tokens:rules[m[0]].map(({offset,...t})=>({...t,start:m.index!+offset}))
  }));
}

// N5 fixed corpus: elementary date, time and counter readings.
const N5_READINGS: Record<string,string> = {
  "今日":"きょう","明日":"あした","昨日":"きのう","今年":"ことし","来年":"らいねん",
  "一週間":"いっしゅうかん","一か月":"いっかげつ","一年生":"いちねんせい","一年":"いちねん","三年":"さんねん",
  "八時半":"はちじはん","七時半":"しちじはん","四時半":"よじはん","九時半":"くじはん",
  "何月":"なんがつ","何日":"なんにち","何時":"なんじ","何曜日":"なんようび",
  "五月":"ごがつ","六月":"ろくがつ","五日":"いつか","十日":"とおか","十二日":"じゅうににち","十五日":"じゅうごにち",
  "一日":"いちにち","二時":"にじ","三時":"さんじ","四時":"よじ","五時":"ごじ","六時":"ろくじ","七時":"しちじ","八時":"はちじ","九時":"くじ","十時":"じゅうじ","十二時":"じゅうにじ",
  "五分":"ごふん","十五分":"じゅうごふん","二十分":"にじゅっぷん","二十五分":"にじゅうごふん","三十分":"さんじゅっぷん",
  "三人":"さんにん","二本":"にほん","三本":"さんぼん","何本":"なんぼん",
  "二個":"にこ","六個":"ろっこ","十個":"じゅっこ","一回":"いっかい","二回":"にかい","三回":"さんかい","二枚":"にまい",
  "二階":"にかい","三階":"さんがい","何階":"なんがい","上手":"じょうず","魚市場":"うおいちば","市場":"いちば",
};
export function reviewedN5Overrides(text: string): FuriganaToken[] {
  return Array.from(text.matchAll(/魚市場|市場|今日|明日|昨日|今年|来年|一週間|一か月|一年生|一年|三年|何月|何日|何時|何曜日|五月|六月|十二日|十五日|五日|十日|一日(?!中)|八時半|七時半|四時半|九時半|十二時|二時|三時|四時|五時|六時|七時|八時|九時|十時|二十五分|十五分|二十分|三十分|五分|三人|二本|三本|何本|二個|六個|十個|一回|二回|三回|二枚|二階|三階|何階|上手/gu))
    .filter(m=>{
      const start=m.index!, before=text.slice(0,start), after=text.slice(start+m[0].length);
      if(start>0 && NUM.test(text[start-1])) return false;
      if(m[0]==="市場") return before.endsWith("ぜひ") && after.startsWith("を案内");
      if(m[0]==="一日") return /(?:楽しい|いつもと違う)$/u.test(before);
      if(["五日","十日","十二日","十五日"].includes(m[0])) return before.endsWith("月");
      if(m[0]==="何日") return before.endsWith("何月");
      if(m[0]==="明日" && after.startsWith("日")) return false;
      return true;
    }).map(m=>({surface:m[0],reading:N5_READINGS[m[0]],start:m.index!}));
}

// Compare the final token map to reviewed readings. A boundary crossing is
// unresolved, not evidence that the pronunciation is wrong.
export function readingAt(tokens: FuriganaToken[], start: number, surface: string): string | undefined {
  const end = start + surface.length;
  const selected = tokens.filter(t => !t.lookupOnly && t.start !== undefined && t.start < end && t.start + t.surface.length > start)
    .sort((a,b) => a.start! - b.start!);
  let cursor = start, reading = "";
  for (const t of selected) {
    if (t.start !== cursor || t.start + t.surface.length > end) return undefined;
    cursor += t.surface.length;
    reading += t.reading;
  }
  return cursor === end ? reading : undefined;
}

// N5 corpus review: compounds need one clickable token, not isolated suffixes.
export function reviewedN5AdditionalOverrides(text:string):FuriganaToken[]{
  const readings:Record<string,string>={
    "誕生日会":"たんじょうびかい","誕生日":"たんじょうび","会議室":"かいぎしつ","休憩室":"きゅうけいしつ",
    "洗濯機":"せんたくき","目覚まし時計":"めざましどけい","日本語学校":"にほんごがっこう","日本語教室":"にほんごきょうしつ",
    "日本語":"にほんご","日本人":"にほんじん","ベトナム人":"べとなむじん","ベトナム語":"べとなむご",
    "東京駅":"とうきょうえき","新宿駅":"しんじゅくえき","朝ご飯":"あさごはん","昼ご飯":"ひるごはん","晩ご飯":"ばんごはん",
    "お客さん":"おきゃくさん","通路側":"つうろがわ","窓側":"まどがわ",
    "初めまして":"はじめまして","中央線":"ちゅうおうせん","携帯電話":"けいたいでんわ","天気予報":"てんきよほう","郵便局":"ゆうびんきょく","ビデオ電話":"びでおでんわ","電車代":"でんしゃだい","動物園":"どうぶつえん","映画館":"えいがかん","水族館":"すいぞくかん","美術館":"びじゅつかん","図書館":"としょかん","会社員":"かいしゃいん","パン屋":"ぱんや","買い物袋":"かいものぶくろ","今週末":"こんしゅうまつ","お兄さん":"おにいさん","一杯":"いっぱい",
    "午前中":"ごぜんちゅう","交流会":"こうりゅうかい","通勤路":"つうきんろ","行き方":"いきかた","入り口":"いりぐち",
  };
  const result=Array.from(text.matchAll(/誕生日会|誕生日|会議室|休憩室|洗濯機|目覚まし時計|日本語学校|日本語教室|日本語|日本人|ベトナム人|ベトナム語|東京駅|新宿駅|朝ご飯|昼ご飯|晩ご飯|お客さん|通路側|窓側|初めまして|中央線|携帯電話|天気予報|郵便局|ビデオ電話|電車代|動物園|映画館|水族館|美術館|図書館|会社員|パン屋|買い物袋|今週末|お兄さん|一杯|午前中|交流会|通勤路|行き方|入り口/gu),m=>({surface:m[0],reading:readings[m[0]],start:m.index!}));
  // All reviewed occurrences are movement (行く), not conducting (行う).
  // Do not rewrite a generic 行った, e.g. 調査を行った.
  for(const m of text.matchAll(/行っ(?=[たて])/gu)){
    const before=text.slice(0,m.index!),after=text.slice(m.index!+2);
    if(/(?:旅行に|二回|北海道へ|店[へに]|家族と|一度)$/u.test(before)||
       before.endsWith("まだ")&&after.startsWith("たことが"))result.push({surface:"行っ",reading:"いっ",start:m.index!});
  }
  for(const m of text.matchAll(/角|辛[いく]|下|描く|降り|店/gu)){
    const surface=m[0],start=m.index!,before=text.slice(0,start),after=text.slice(start+surface.length);
    let reading:string|undefined;
    if(surface==="角"&&before.endsWith("最初の")&&after.startsWith("を右に曲が"))reading="かど";
    if(surface.startsWith("辛")&&/(?:カレーはあまり|カレー、|少し)$/u.test(before))reading="から"+surface[1];
    if(surface==="下"&&before.endsWith("ソファの"))reading="した";
    if(surface==="描く"&&before.endsWith("絵を"))reading="かく";
    if(surface==="降り"&&before.endsWith("雪がたくさん"))reading="ふり";
    if(surface==="店"&&before.endsWith("四時半ごろ")&&after.startsWith("に着く"))reading="みせ";
    if(reading)result.push({surface,reading,start});
  }
  return result.sort((a,b)=>a.start-b.start);
}

/** Narrow fixed phrases where Kuromoji split a kana word across its actual boundary. */
export function reviewedN5KanaGroups(text:string):{start:number;end:number;tokens:FuriganaToken[]}[]{
  const groups:{start:number;end:number;tokens:FuriganaToken[]}[]=[];
  for(const m of text.matchAll(/あまりにぎやか|もうし(?=ました)|ちょうちん(?=祭り)|いりぐち(?=、と読みます)/gu)){
    const start=m.index!;
    if(m[0]==="もうし"&&!text.slice(0,start).endsWith("はい、"))continue;
    const forms=m[0]==="あまりにぎやか"?["あまり","にぎやか"]:m[0]==="もうし"?["もう","し"]:[m[0]];
    let cursor=start;
    const tokens:FuriganaToken[]=forms.map(surface=>{
      const t:FuriganaToken={surface,reading:surface,start:cursor,lookupOnly:true};
      cursor+=surface.length;
      return t;
    });
    groups.push({start,end:cursor,tokens});
  }
  return groups;
}

function reviewedReadingChecks(text: string, level: string): FuriganaToken[] {
  const checks = [...durationOverrides(text), ...reviewedCounterOverrides(text), ...reviewedOpeningOverrides(text), ...reviewedPolysemyOverrides(text), ...reviewedCompoundOverrides(text)];
  for (const m of text.matchAll(/十分/gu)) {
    const start = m.index!;
    if (start > 0 && (NUM.test(text[start-1]) || text[start-1] === "不")) continue;
    if (checks.some(t => t.start === start)) continue;
    const before = text.slice(0,start), after = text.slice(start+2);
    if (/^(な|に|準備|理解|調べ|明確|休ん|ではない|でない|だと|だよ|かな)/u.test(after) ||
        (/(には|だけで|ば)$/u.test(before) && /^(です|だ)/u.test(after))) {
      checks.push({surface:"十分",reading:"じゅうぶん",start});
    }
  }
  if (level === "N5") checks.push(...reviewedN5Overrides(text),...reviewedN5AdditionalOverrides(text));
  if (level === "N4") checks.push(...reviewedN4Overrides(text),...reviewedN4AdditionalOverrides(text),...reviewedN4BoundaryGroups(text).flatMap(g=>g.tokens.filter(t=>!t.lookupOnly)));
  if (level === "N3") checks.push(...reviewedN3Overrides(text),...reviewedN3AdditionalOverrides(text),...reviewedN3LexicalCompounds(text));
  if (level === "N2") {
    const readings: Record<string,string> = {"一日":"いちにち","土星":"どせい","水車":"すいしゃ","大人":"おとな","上手":"じょうず"};
    for (const m of text.matchAll(/一日(?!中)|土星|水車|大人|上手/gu)) {
      const start = m.index!;
      if (start > 0 && NUM.test(text[start-1])) continue;
      checks.push({surface:m[0],reading:readings[m[0]],start});
    }
    checks.push(...reviewedN2Overrides(text),...reviewedN2AdditionalOverrides(text),...reviewedN2LexicalCompounds(text),...reviewedN2BoundaryGroups(text).flatMap(g=>g.tokens.filter(t=>!t.lookupOnly)));
  }
  return checks;
}

// Reviewed compounds omitted by the tokenizer in N4/N2/N1.
// 耐荷重 (たいかじゅう): https://ibicon.co.jp/glossary/
export function reviewedCompoundOverrides(text: string): FuriganaToken[] {
  const readings: Record<string,string> = { "試着室": "しちゃくしつ", "試着": "しちゃく", "二択": "にたく", "耐荷重": "たいかじゅう" };
  return Array.from(text.matchAll(/試着室|試着|二択|耐荷重/gu), m => ({surface:m[0],reading:readings[m[0]],start:m.index!}));
}

export function auditFuriganaCoverage(text: string, tokens: FuriganaToken[]) {
  const covered = new Uint8Array(text.length);
  let invalid = 0, overlaps = 0;
  for (const t of [...tokens].sort((a,b) => (a.start ?? -1) - (b.start ?? -1))) {
    if (t.start === undefined || !Number.isInteger(t.start) || t.start < 0 ||
        !t.surface || !t.reading || !/^[ぁ-ゖー]+$/u.test(t.reading) ||
        (t.lookupOnly !== undefined && (t.lookupOnly !== true || !/^[ぁ-ゖァ-ヶー]+$/u.test(t.surface))) ||
        (t.contextMeaning !== undefined && (typeof t.contextMeaning !== "string" || !t.contextMeaning.trim() || t.contextMeaning.length>400)) ||
        (t.lessonMeaning !== undefined && (typeof t.lessonMeaning !== "string" || !t.lessonMeaning.trim() || t.lessonMeaning.length>400)) ||
        (t.contextMeaning !== undefined && t.lessonMeaning !== undefined) ||
        (t.lessonLevel !== undefined && ((!t.lessonMeaning) || !["N5","N4","N3","N2"].includes(t.lessonLevel))) ||
        (t.workbookLevel !== undefined && t.workbookLevel !== "N1") ||
        (t.baseForm !== undefined && (typeof t.baseForm !== "string" || !t.lookupOnly || !/^[ぁ-ゖァ-ヶー]+$/u.test(t.baseForm))) ||
        text.slice(t.start, t.start + t.surface.length) !== t.surface) {
      invalid++;
      continue;
    }
    // Reject overlapping tokens just as the rendering layer does.
    if (covered.subarray(t.start, t.start + t.surface.length).some(v => v !== 0)) {
      overlaps++;
      continue;
    }
    for (let i = t.start; i < t.start + t.surface.length; i++) covered[i] = 1;
  }
  let total = 0;
  const missing: {char:string; index:number; context:string}[] = [];
  for (let i = 0; i < text.length;) {
    const ch = String.fromCodePoint(text.codePointAt(i)!);
    if (KANJI.test(ch)) {
      total++;
      if (!covered[i]) missing.push({char:ch,index:i,context:text.slice(Math.max(0,i-6),i+8)});
    }
    i += ch.length;
  }
  return { total, missing, invalid, overlaps };
}

/** Compare exact ruby output from the screen and print paths without a browser. */
export function workbookRenderMatches(text: string, tokens: FuriganaToken[]): boolean {
  const expected = tokens.filter(t=>!t.lookupOnly).map(t=>[t.start,t.surface,t.reading]);
  for (const parts of [rubyParts(text,tokens), segmentWorkbookJapaneseText(text,[],tokens)]) {
    if (parts.map(p=>p.text).join("")!==text) return false;
    const rendered=parts.filter(p=>p.reading).map(p=>[p.start,p.text,p.reading]);
    if (JSON.stringify(rendered)!==JSON.stringify(expected)) return false;
  }
  return true;
}

export function makeWorkbookFurigana(tokenizer: KuromojiTokenizer, texts: Iterable<string>, level: string, requireGlossCoverage = false): N5FuriganaMap {
  const result: N5FuriganaMap = {};
  let kanji = 0, missingCount = 0, incompleteTexts = 0, invalid = 0, overrides = 0, renderMismatch = 0, kanaLookupTokens = 0, lookupPositions = 0, contextGlossPositions = 0, lessonGlossPositions = 0;
  const lessonGlossForms = new Set<string>();
  let n5GoChecks=0,n5GoWrongBefore=0,n5GoBoundaryBefore=0;
  const unresolvedGlosses = new Map<string,{count:number;example:string}>();
  const examples = new Set<string>();
  const renderExamples = new Set<string>();
  let n1BoundarySkipped=0, n1Applied=0;
  let overlaps = 0, reviewedChecks = 0, reviewedMatch = 0, reviewedMismatch = 0, reviewedUnresolved = 0, overrideSkipped = 0;
  const readingExamples = new Set<string>();
  const durationExamples = new Set<string>();
  const mismatchBySurface: Record<string,number> = {};
  const unresolvedBySurface: Record<string,number> = {};
  for (const text of texts) {
    let cursor = 0;
    let tokens: FuriganaToken[] = [];
    let kanaTokens: FuriganaToken[] = [];
    for (const token of tokenizer.tokenize(text)) {
      const surface = token.surface_form;
      if (!surface) continue;
      const start = text.indexOf(surface, cursor);
      if (start < 0) continue;
      cursor = start + surface.length;
      if (!token.reading || token.reading === "*") continue;
      const reading = token.reading.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-0x60)).trim();
      if (!/^[ぁ-ゖー]+$/u.test(reading)) continue;
      if(KANJI.test(surface)) tokens.push({surface, reading, start});
      else if(surface.length>=2 && /^[ぁ-ゖァ-ヶー]+$/u.test(surface) &&
        /^(名詞|動詞|形容詞|副詞|接続詞|連体詞|感動詞)$/u.test(token.pos??"") &&
        !/^(非自立|接尾|数|特殊)$/u.test(token.pos_detail_1??"")) {
        const baseForm=token.basic_form && /^[ぁ-ゖァ-ヶー]+$/u.test(token.basic_form)?token.basic_form:undefined;
        kanaTokens.push({surface,reading,start,lookupOnly:true,...(baseForm?{baseForm}:{})});
      }
    }
    const checks = reviewedReadingChecks(text, level);
    const original = tokens.slice();
    for (const group of [...reviewedDurationGroups(text), ...(level === "N3" ? reviewedN3BoundaryGroups(text) : [])]) {
      if (tokens.some(t=>t.start!<group.end && t.start!+t.surface.length>group.start &&
        (t.start!<group.start || t.start!+t.surface.length>group.end))) {
        overrideSkipped++;
        continue;
      }
      tokens = tokens.filter(t=>t.start!>=group.end || t.start!+t.surface.length<=group.start);
      tokens.push(...group.tokens);
      overrides++;
    }
    for (const override of [...durationOverrides(text), ...reviewedCounterOverrides(text), ...reviewedCompoundOverrides(text), ...reviewedOpeningOverrides(text), ...reviewedPolysemyOverrides(text), ...(level === "N2" ? [...reviewedN2Overrides(text),...reviewedN2AdditionalOverrides(text),...reviewedN2LexicalCompounds(text)] : []), ...(level === "N3" ? [...reviewedN3Overrides(text),...reviewedN3AdditionalOverrides(text),...reviewedN3LexicalCompounds(text)] : []), ...(level === "N4" ? [...reviewedN4Overrides(text),...reviewedN4AdditionalOverrides(text)] : []), ...(level === "N5" ? [...reviewedN5Overrides(text),...reviewedN5AdditionalOverrides(text)] : [])]) {
      const start = override.start!;
      const end = start + override.surface.length;
      // Replace only tokens wholly contained in the reviewed expression.
      if (tokens.some(t => t.start! < end && t.start! + t.surface.length > start &&
          (t.start! < start || t.start! + t.surface.length > end))) {
        overrideSkipped++;
        continue;
      }
      tokens = tokens.filter(t => t.start! >= end || t.start!+t.surface.length <= start);
      tokens.push(override);
      overrides++;
    }
    // N1 only: never split a tokenizer token crossing a reviewed span.
    // Count unresolved boundaries separately; do not label them verified.
    if(level==="N1")for(const t of reviewedN1Readings(text)){
      const start=t.start!,end=start+t.surface.length;
      if([...tokens,...kanaTokens].some(k=>k.start!<end&&k.start!+k.surface.length>start&&(k.start!<start||k.start!+k.surface.length>end))){
        n1BoundarySkipped++;
        continue;
      }
      tokens=tokens.filter(k=>k.start!>=end||k.start!+k.surface.length<=start);
      kanaTokens=kanaTokens.filter(k=>k.start!>=end||k.start!+k.surface.length<=start);
      tokens.push(t);
      const i=checks.findIndex(c=>c.start===t.start&&c.surface===t.surface);
      if(i>=0)checks[i]=t;else checks.push(t);
      n1Applied++;
    }
    if(level==="N2")for(const group of reviewedN2BoundaryGroups(text)){
      const crosses=(t:FuriganaToken)=>t.start!<group.end&&t.start!+t.surface.length>group.start&&(t.start!<group.start||t.start!+t.surface.length>group.end);
      if([...tokens,...kanaTokens].some(crosses))throw new Error("N2 boundary crosses reviewed group: "+text.slice(group.start,group.end));
      const outside=(t:FuriganaToken)=>t.start!>=group.end||t.start!+t.surface.length<=group.start;
      tokens=tokens.filter(outside);kanaTokens=kanaTokens.filter(outside);
      tokens.push(...group.tokens.filter(t=>!t.lookupOnly));kanaTokens.push(...group.tokens.filter(t=>t.lookupOnly));
    }
    if(level==="N3")for(const group of reviewedN3KanaGroups(text)){
      const crosses=(t:FuriganaToken)=>t.start!<group.end&&t.start!+t.surface.length>group.start&&(t.start!<group.start||t.start!+t.surface.length>group.end);
      if([...tokens,...kanaTokens].some(crosses))throw new Error("N3 kana boundary crosses reviewed group: "+text.slice(group.start,group.end));
      kanaTokens=kanaTokens.filter(t=>t.start!>=group.end||t.start!+t.surface.length<=group.start);
      kanaTokens.push(...group.tokens);
    }
    if(level==="N4")for(const group of reviewedN4BoundaryGroups(text)){
      const crosses=(t:FuriganaToken)=>t.start!<group.end&&t.start!+t.surface.length>group.start&&(t.start!<group.start||t.start!+t.surface.length>group.end);
      if([...tokens,...kanaTokens].some(crosses))throw new Error("N4 word boundary crosses reviewed group: "+text.slice(group.start,group.end));
      const outside=(t:FuriganaToken)=>t.start!>=group.end||t.start!+t.surface.length<=group.start;
      tokens=tokens.filter(outside);
      kanaTokens=kanaTokens.filter(outside);
      tokens.push(...group.tokens.filter(t=>!t.lookupOnly));
      kanaTokens.push(...group.tokens.filter(t=>t.lookupOnly));
    }
    if(level==="N5")for(const group of reviewedN5KanaGroups(text)){
      if(kanaTokens.some(t=>t.start!<group.end&&t.start!+t.surface.length>group.start&&(t.start!<group.start||t.start!+t.surface.length>group.end))){
        throw new Error("N5 kana boundary crosses reviewed group: "+text.slice(group.start,group.end));
      }
      kanaTokens=kanaTokens.filter(t=>t.start!>=group.end||t.start!+t.surface.length<=group.start);
      kanaTokens.push(...group.tokens);
    }
    for(const t of kanaTokens){
      if(!tokens.some(k=>k.start!<t.start!+t.surface.length&&k.start!+k.surface.length>t.start!)) {tokens.push(t);kanaLookupTokens++;}
    }
    tokens.sort((a,b)=>a.start!-b.start!);
    if(level==="N5"||level==="N4"||level==="N3"||level==="N2") {
      tokens=tokens.map(t=>{
        const gloss=level==="N5"?reviewedN5Gloss(text,t.surface,t.start!,t.reading):level==="N4"?reviewedN4Gloss(text,t.surface,t.start!,t.reading):level==="N3"?reviewedN3Gloss(text,t.surface,t.start!,t.reading):reviewedN2Gloss(text,t.surface,t.start!,t.reading);
        if(gloss?.kind==="context") return {...t,contextMeaning:gloss.meaning};
        if(workbookContextMeaning(text,t.surface,t.start!,t.reading))return t;
        if(gloss?.kind==="lexical")return {...t,lessonMeaning:gloss.meaning,...(level!=="N5"?{lessonLevel:(gloss as ReturnType<typeof reviewedN2Gloss>)?.sourceLevel??level as "N4"|"N3"|"N2"}:{})};
        const key=t.surface+":"+t.reading;
        const previous=unresolvedGlosses.get(key);
        unresolvedGlosses.set(key,{count:(previous?.count??0)+1,example:previous?.example??text.slice(Math.max(0,t.start!-12),t.start!+t.surface.length+12)});
        return t;
      });
    }
    if(level==="N1")tokens=tokens.map(t=>{
      const meaning=reviewedN1Meaning(text,t);
      return {...t,workbookLevel:"N1" as const,...(meaning?{contextMeaning:meaning}:{})};
    });
    result[text] = tokens;
    lookupPositions+=tokens.length;
    contextGlossPositions+=tokens.filter(t=>t.contextMeaning??workbookContextMeaning(text,t.surface,t.start!,t.reading)).length;
    lessonGlossPositions+=tokens.filter(t=>t.lessonMeaning).length;
    for(const t of tokens)if(t.lessonMeaning)lessonGlossForms.add(t.surface+":"+t.reading);
    const audit = auditFuriganaCoverage(text,tokens);
    kanji += audit.total;
    missingCount += audit.missing.length;
    invalid += audit.invalid;
    overlaps += audit.overlaps;
    if (!workbookRenderMatches(text,tokens)) { renderMismatch++; if(renderExamples.size<8) renderExamples.add(text.slice(0,180)); }
    for (const check of checks) {
      reviewedChecks++;
      const actual = readingAt(tokens,check.start!,check.surface);
      const before = readingAt(original,check.start!,check.surface);
      if(level==="N5"&&check.surface==="行っ") {n5GoChecks++;if(before===undefined)n5GoBoundaryBefore++;else if(before!==check.reading)n5GoWrongBefore++;}
      const context = text.slice(Math.max(0,check.start!-10),check.start!+check.surface.length+12);
      if (actual === check.reading) reviewedMatch++;
      else {
        if (actual === undefined) {
          reviewedUnresolved++;
          unresolvedBySurface[check.surface] = (unresolvedBySurface[check.surface] ?? 0)+1;
        } else {
          reviewedMismatch++;
          mismatchBySurface[check.surface] = (mismatchBySurface[check.surface] ?? 0)+1;
        }
        if (readingExamples.size < 24) readingExamples.add(context + " expected=" + check.reading + " actual=" + (actual ?? "boundary"));
      }
      if ((check.surface === "十分" && check.reading === "じゅっぷん" || check.surface === "十分間") && durationExamples.size < 24) {
        durationExamples.add(context + " before=" + (before ?? "boundary") + " after=" + (actual ?? "boundary"));
      }
    }
    if (audit.missing.length) incompleteTexts++;
    for (const m of audit.missing) {
      if (examples.size < 40) examples.add(m.context);
    }
  }
  console.info("[WORKBOOK_FURIGANA_AUDIT] "+JSON.stringify({level,n1Applied,n1BoundarySkipped,texts:Object.keys(result).length,kanji,kanaLookupTokens,lookupPositions,contextGlossPositions,lessonGlossPositions,lessonGlossForms:lessonGlossForms.size,unresolvedGlossForms:unresolvedGlosses.size,n5GoChecks,n5GoWrongBefore,n5GoBoundaryBefore,missingCount,incompleteTexts,invalid,overlaps,renderMismatch,renderExamples:[...renderExamples],overrides,overrideSkipped,reviewedChecks,reviewedMatch,reviewedMismatch,reviewedUnresolved,mismatchBySurface,unresolvedBySurface,readingExamples:[...readingExamples],durationExamples:[...durationExamples],examples:[...examples]}));
  if(level==="N5"||level==="N4"||level==="N3"||level==="N2"){
    const ranked=[...unresolvedGlosses].sort((a,b)=>b[1].count-a[1].count);
    for(let i=0;i<(level==="N2"?ranked.length:ranked.length);i+=10) console.info("["+level+"_GLOSS_UNRESOLVED] "+JSON.stringify(ranked.slice(i,i+10)));
  }
  if (requireGlossCoverage && (unresolvedGlosses.size || contextGlossPositions + lessonGlossPositions !== lookupPositions)) {
    throw new Error("Workbook gloss coverage release gate failed: "+level);
  }
  if (missingCount || invalid || overlaps || renderMismatch || reviewedMismatch || reviewedUnresolved) {
    throw new Error("Workbook furigana release gate failed: "+level);
  }
  return result;
}

/** Check all required response keys and token coverage before enabling print. */
export function validateWorkbookFurigana(data: unknown, texts: Iterable<string>): data is N5FuriganaMap {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const map = data as N5FuriganaMap;
  for (const text of new Set(texts)) {
    const tokens = map[text];
    if (!Array.isArray(tokens) || tokens.some(t=>!t || typeof t.surface!=="string" || typeof t.reading!=="string")) return false;
    const audit = auditFuriganaCoverage(text,tokens);
    if (audit.invalid || audit.overlaps || audit.missing.length) return false;
  }
  return true;
}
