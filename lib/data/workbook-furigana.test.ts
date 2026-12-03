import { describe, expect, it } from "vitest";
import { auditFuriganaCoverage, durationOverrides, reviewedCompoundOverrides, reviewedN2Overrides, reviewedCounterOverrides, reviewedDurationGroups, reviewedN3Overrides, reviewedN3BoundaryGroups, makeWorkbookFurigana, reviewedN4Overrides, reviewedN5Overrides, readingAt } from "./workbook-furigana";

describe("workbook furigana audit", () => {
  it("adds reviewed compounds with longest match first", () => {
    expect(reviewedCompoundOverrides("試着室で試着する。二択だ。")).toEqual([
      {surface:"試着室",reading:"しちゃくしつ",start:0},
      {surface:"試着",reading:"しちゃく",start:4},
      {surface:"二択",reading:"にたく",start:9},
    ]);
  });
  it("detects a missing kanji even when the token list is not empty", () => {
    const r = auditFuriganaCoverage("東京駅", [{surface:"東京",reading:"とうきょう",start:0}]);
    expect(r.total).toBe(3);
    expect(r.missing.map(m=>m.char)).toEqual(["駅"]);
  });
  it("does not count misaligned or invalid readings as covered", () => {
    const r = auditFuriganaCoverage("東京", [{surface:"東京",reading:"とうきょう",start:1},{surface:"東京",reading:"*",start:0}]);
    expect(r.invalid).toBe(2);
    expect(r.missing).toHaveLength(2);
  });
  it("distinguishes ten minutes from sufficiency in the reviewed contexts", () => {
    const text = "毎日十分だけ勉強する。十分な時間がある。二十分前に出る。";
    expect(durationOverrides(text)).toEqual([{surface:"十分",reading:"じゅっぷん",start:2}]);
    expect(durationOverrides("十分に理解した。")).toEqual([]);
  });
  it("recognizes reviewed bare ten-minute expressions without changing sufficiency", () => {
    for (const s of ["あと十分です。","十時十分ですが、","十分は日本語の本を読みます。","十分は読むよ。","たった十分だって","朝十分だけ文章を読む","会議の十分前"]) {
      expect(durationOverrides(s)).toEqual([{surface:"十分",reading:"じゅっぷん",start:s.indexOf("十分")}]);
    }
    for (const s of ["普段使うには十分です。","不十分だけど","十分な水分","二十分前","三十分ぐらい","十分準備した","十分休んで"]) {
      expect(durationOverrides(s)).toEqual([]);
    }
  });
  it("uses the weekend-market reading only in the reviewed expression", () => {
    expect(reviewedN2Overrides("週末の市場に出店する。")).toEqual([{surface:"市場",reading:"いちば",start:3}]);
    expect(reviewedN2Overrides("金融市場を調べる。")).toEqual([]);
  });
  it("detects overlapping tokens and does not falsely cover their trailing characters", () => {
    const r = auditFuriganaCoverage("東京駅", [
      {surface:"東京",reading:"とうきょう",start:0},
      {surface:"京駅",reading:"きょうえき",start:1},
    ]);
    expect(r.overlaps).toBe(1);
    expect(r.missing.map(m=>m.char)).toEqual(["駅"]);
  });
  it("checks exact token boundaries and combines contiguous readings", () => {
    expect(readingAt([{surface:"一人",reading:"ひとり",start:0},{surface:"一人",reading:"ひとり",start:2}],0,"一人一人")).toBe("ひとりひとり");
    expect(readingAt([{surface:"二十分",reading:"にじゅっぷん",start:0}],1,"十分")).toBeUndefined();
  });
  it("uses natural readings for reviewed person counters and all-day expressions", () => {
    const s = "一人で二人を待つ。一人一人。一人暮らし。一日中。十一人。一人前。一人称。";
    expect(reviewedCounterOverrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["一人","ひとり"],["二人","ふたり"],["一人一人","ひとりひとり"],["一人暮らし","ひとりぐらし"],["一日中","いちにちじゅう"],
    ]);
    expect(reviewedCounterOverrides("一日には行けません。")).toEqual([]);
  });
  it("checks the complete 十分間 word rather than a partial token", () => {
    expect(durationOverrides("朝の十分間を使う。")).toEqual([{surface:"十分間",reading:"じゅっぷんかん",start:2}]);
  });
  it("preserves the kana particle and exact word offsets in the reviewed duration group", () => {
    expect(reviewedDurationGroups("毎日十分の時間さえあれば")).toEqual([{start:0,end:7,tokens:[
      {surface:"毎日",reading:"まいにち",start:0},
      {surface:"十分",reading:"じゅっぷん",start:2},
      {surface:"時間",reading:"じかん",start:5},
    ]}]);
  });
  it("checks the N3 local market, duration and counter readings", () => {
    const s="朝の魚市場。祖母と市場に行く。朝市。一日おき。最中。四月。七月。二十分。二分間。一分。十五分。";
    expect(reviewedN3Overrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["魚市場","うおいちば"],["市場","いちば"],["朝市","あさいち"],["一日","いちにち"],
      ["最中","さいちゅう"],["四月","しがつ"],["七月","しちがつ"],["二十分","にじゅっぷん"],
      ["二分間","にふんかん"],["一分","いっぷん"],["十五分","じゅうごふん"],
    ]);
    for (const s of ["金融市場","四月一日","十一日","十一分","一日中"]) {
      expect(reviewedN3Overrides(s).some(t=>["市場","一日","一分"].includes(t.surface))).toBe(false);
    }
  });
  it("checks N4 counters without forcing a reading on calendar dates or financial markets", () => {
    const s="一箱のお茶。二日間。何分。お土産。町の市場を思い出す。一日に十分な水分を取る。";
    expect(reviewedN4Overrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["一箱","ひとはこ"],["二日間","ふつかかん"],["何分","なんぷん"],["お土産","おみやげ"],["市場","いちば"],["一日","いちにち"],
    ]);
    expect(reviewedN4Overrides("金融市場。五月一日。十一箱。")).toEqual([]);
  });
  it("checks N5 dates and counters with context and longest matches", () => {
    const s="今日は五月十日。六月五日。楽しい一日。四時。九時。二十五分。三本。六個。三階。魚市場。";
    expect(reviewedN5Overrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["今日","きょう"],["五月","ごがつ"],["十日","とおか"],["六月","ろくがつ"],["五日","いつか"],["一日","いちにち"],["四時","よじ"],["九時","くじ"],["二十五分","にじゅうごふん"],["三本","さんぼん"],["六個","ろっこ"],["三階","さんがい"],["魚市場","うおいちば"],
    ]);
    expect(reviewedN5Overrides("四月一日。十一回。金融市場。五日間。")).toEqual([]);
  });
  it("checks complete N5 half-hour and school-year compounds", () => {
    expect(reviewedN5Overrides("一年生。八時半。七時半。四時半。九時半。").map(t=>[t.surface,t.reading])).toEqual([
      ["一年生","いちねんせい"],["八時半","はちじはん"],["七時半","しちじはん"],["四時半","よじはん"],["九時半","くじはん"],
    ]);
  });
  it("splits a one-day deadline error into the counter and verb instead of a duration suffix",()=>{
    const text="一日間違える。";
    const expected=[{surface:"一日",reading:"いちにち",start:0},{surface:"間違える",reading:"まちがえる",start:2}];
    expect(reviewedN3BoundaryGroups(text)).toEqual([{start:0,end:6,tokens:expected}]);
    expect(reviewedN3BoundaryGroups("十一日間違える。")).toEqual([]);
    expect(reviewedN3BoundaryGroups("一日間休む。")).toEqual([]);
    const tokenizer={tokenize:()=>[{surface_form:"一日間",reading:"イチニチカン"},{surface_form:"違える",reading:"チガエル"},{surface_form:"。",reading:"*"}]};
    expect(makeWorkbookFurigana(tokenizer as never,[text],"N3")[text].map(({lessonMeaning,lessonLevel,contextMeaning,...t})=>t)).toEqual(expected);
  });
});

import { reviewedOpeningOverrides, reviewedPolysemyOverrides, workbookContextMeaning } from "./workbook-context";
describe("reviewed context readings and kana lookup",()=>{
  it("distinguishes opening a door, organizing an event and a vacant seat",()=>{
    expect(reviewedOpeningOverrides("ドアが開くか開かないか。会議を開く。空いている席。").map(t=>[t.surface,t.reading])).toEqual([["開く","あく"],["開か","あか"],["開く","ひらく"],["空い","あい"]]);
    expect(reviewedOpeningOverrides("市場を調べる。空き地。")).toEqual([]);
  });
  it("distinguishes grammar senses that share a reading",()=>{
    for(const [s,w,r,expected] of [
      ["確認が取れ次第回答する。","次第","しだい","Ngay sau khi"],
      ["天候次第だ。","次第","しだい","Tùy thuộc"],
      ["次第に慣れる。","次第","しだい","Dần dần"],
      ["引き受けた以上、責任がある。","以上","いじょう","Một khi"],
      ["予想以上に増えた。","以上","いじょう","Vượt quá"],
    ])expect(workbookContextMeaning(s,w,s.indexOf(w),r)).toContain(expected);
    expect(workbookContextMeaning("条件を調べる。","条件",0,"じょうけん")).toBeUndefined();
  });
  it("adds kana lexical positions without adding print ruby or linking auxiliaries",()=>{
    const text="ゆっくり書いた。";
    const tokenizer={tokenize:()=>[
      {surface_form:"ゆっくり",reading:"ユックリ",pos:"副詞",basic_form:"ゆっくり"},
      {surface_form:"書い",reading:"カイ",pos:"動詞"},
      {surface_form:"た",reading:"タ",pos:"助動詞"},
      {surface_form:"。",reading:"*",pos:"記号"},
    ]};
    const tokens=makeWorkbookFurigana(tokenizer as never,[text],"N5")[text];
    expect(tokens).toEqual([{surface:"ゆっくり",reading:"ゆっくり",start:0,lookupOnly:true,baseForm:"ゆっくり",lessonMeaning:"Thong thả, chậm rãi."},{surface:"書い",reading:"かい",start:4,lessonMeaning:"Viết."}]);
    expect(auditFuriganaCoverage(text,tokens).missing).toEqual([]);
  });
});

describe("corpus polysemy and question counters",()=>{
  it("checks physical holding versus abstract emotion, solving problems, table and sky",()=>{
    const s="胸に抱いて歩いた。不安を抱く。兄を抱きしめた。問題を解く。以前に解いた問題。空を見る。表にまとめる。お待ちの間に。別の便もない。";
    expect(reviewedPolysemyOverrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["抱い","だい"],["抱く","いだく"],["抱きしめ","だきしめ"],["解く","とく"],["解い","とい"],["空","そら"],["表","ひょう"],["間","あいだ"],["便","びん"],
    ]);
    expect(reviewedPolysemyOverrides("紐を解く。空箱。表面。時間。便利。")).toEqual([]);
  });
  it("recognizes actual interrogative contexts without consuming unrelated particles or larger compounds",()=>{
    const s="何か月。何度も。何回。何年。何軒。何枠。何かある。何から始める。何でも。何もない。何ですか。何をする。何のため。何より大切。";
    expect(reviewedPolysemyOverrides(s).map(t=>[t.surface,t.reading])).toEqual([
      ["何か月","なんかげつ"],["何度","なんど"],["何回","なんかい"],["何年","なんねん"],["何軒","なんげん"],["何枠","なんわく"],["何か","なにか"],["何","なに"],["何でも","なんでも"],["何も","なにも"],["何","なん"],["何","なに"],["何","なん"],["何より","なにより"],
    ]);
    expect(reviewedPolysemyOverrides("何もかも。何で食べる。何時。")).toEqual([]);
  });
  it("does not label a guessed calendar reading as verified without a date context",()=>{
    expect(workbookContextMeaning("楽しい一日","一日",3,"ついたち")).toBeUndefined();
    expect(workbookContextMeaning("五月一日","一日",2,"ついたち")).toContain("mùng một");
    expect(workbookContextMeaning("理由は何か。","何か",3,"なにか")).toContain("câu hỏi");
    expect(workbookContextMeaning("何か買う。","何か",0,"なにか")).toContain("gì đó");
  });
  it("covers the previously omitted N5 and N4 day titles",()=>{
    expect(reviewedN5Overrides("いつもと違う一日")).toEqual([{surface:"一日",reading:"いちにち",start:6}]);
    expect(reviewedN4Overrides("携帯を見ない一日")).toEqual([{surface:"一日",reading:"いちにち",start:6}]);
  });
});

import { reviewedN5Gloss } from "./n5-context-gloss";
import { reviewedN5AdditionalOverrides, reviewedN5KanaGroups } from "./workbook-furigana";
describe("N5 exact lexical and contextual annotation",()=>{
  const gloss=(s:string,w:string,r:string)=>reviewedN5Gloss(s,w,s.indexOf(w),r);
  it("distinguishes hearing news from asking a station employee",()=>{
    expect(gloss("ニュースを聞きます。","聞き","きき")).toMatchObject({kind:"context",meaning:expect.stringContaining("Nghe")});
    expect(gloss("駅員に聞いて、正しい電車に乗り換えた。","聞い","きい")).toMatchObject({kind:"context",meaning:expect.stringContaining("Hỏi")});
    expect(gloss("聞く。","聞く","きく")).toMatchObject({kind:"lexical"});
  });
  it("distinguishes a book from a counter and time from cost",()=>{
    const sentence="日本料理の本があります。";
    expect(reviewedN5Gloss(sentence,"本",sentence.indexOf("本"),"ほん")).toBeUndefined();
    expect(reviewedN5Gloss(sentence,"本",sentence.lastIndexOf("本"),"ほん")).toMatchObject({kind:"context",meaning:"Sách, quyển sách."});
    expect(gloss("牛乳を二本買いました。","本","ほん")).toMatchObject({kind:"context",meaning:expect.stringContaining("Đơn vị đếm")});
    expect(gloss("電車代もかかりません。","かかり","かかり")).toMatchObject({kind:"context",meaning:expect.stringContaining("Tốn tiền")});
    expect(gloss("三十分ぐらいかかります。","かかり","かかり")).toMatchObject({kind:"context",meaning:expect.stringContaining("thời gian")});
  });
  it("distinguishes N5 uses of tea, cooking, elephant trunk, and parcels",()=>{
    for(const [s,w,r,m] of [
      ["お茶を入れます。","入れ","いれ","Pha trà"],
      ["洗剤を入れてください。","入れ","いれ","bỏ vào"],
      ["娘と料理をします。","料理","りょうり","Nấu ăn"],
      ["料理の写真はきれいです。","料理","りょうり","Món ăn"],
      ["象は鼻が長いです。","鼻","はな","Vòi voi"],
      ["荷物は今日送れますか。","荷物","にもつ","Bưu kiện"],
      ["荷物が重いですね。","荷物","にもつ","Hành lý"],
    ])expect(gloss(s,w,r)?.meaning).toContain(m);
  });
  it("matches exact reading and position, and distinguishes lexical evidence",()=>{
    expect(gloss("東京へ行きます。","東京","とうきょう")).toEqual({kind:"lexical",meaning:"Tokyo."});
    expect(gloss("東京へ行きます。","東京","ひがしきょう")).toBeUndefined();
    expect(reviewedN5Gloss("東京へ行きます。","東京",1,"とうきょう")).toBeUndefined();
    expect(gloss("金属","金","きん")).toBeUndefined();
    expect(gloss("昨日は寝坊しました。","寝坊","ねぼう")).toMatchObject({kind:"lexical"});
  });
  it("preserves N5 annotation and labels N4 reuse of basic lexical evidence without altering ruby",()=>{
    const text="東京へ行く。";
    const tokenizer={tokenize:()=>[{surface_form:"東京",reading:"トウキョウ"},{surface_form:"へ",reading:"ヘ",pos:"助詞"},{surface_form:"行く",reading:"イク"},{surface_form:"。",reading:"*"}]};
    const n5=makeWorkbookFurigana(tokenizer as never,[text],"N5")[text], n4=makeWorkbookFurigana(tokenizer as never,[text],"N4")[text];
    expect(n5.map(t=>t.lessonMeaning)).toEqual(["Tokyo.","Đi."]);
    expect(n4.every(t=>t.lessonLevel==="N5"&&!!t.lessonMeaning&&!t.contextMeaning)).toBe(true);
    expect(n5.map(({lessonMeaning,...t})=>t)).toEqual(n4.map(({lessonMeaning,lessonLevel,...t})=>t));
    expect(auditFuriganaCoverage(text,[{surface:"東京",reading:"とうきょう",start:0,lessonMeaning:"",contextMeaning:"Tokyo."}]).invalid).toBe(1);
  });
});

describe("N5 compound and movement reading regression",()=>{
  it("distinguishes N5 movement from conducting an investigation",()=>{
    const s="北海道へ行ったことがありますか。先に店へ行って。調査を行った。";
    expect(reviewedN5AdditionalOverrides(s)).toEqual([
      {surface:"行っ",reading:"いっ",start:s.indexOf("行っ")},
      {surface:"行っ",reading:"いっ",start:s.indexOf("行っ",s.indexOf("行っ")+2)},
    ]);
  });
  it("merges birthday, language school and meeting room without splitting suffixes",()=>{
    expect(reviewedN5AdditionalOverrides("誕生日会。日本語学校。会議室。").map(t=>[t.surface,t.reading])).toEqual([["誕生日会","たんじょうびかい"],["日本語学校","にほんごがっこう"],["会議室","かいぎしつ"]]);
    const text="誕生日。";
    const tokenizer={tokenize:()=>[{surface_form:"誕生",reading:"タンジョウ"},{surface_form:"日",reading:"ビ"},{surface_form:"。",reading:"*"}]};
    expect(makeWorkbookFurigana(tokenizer as never,[text],"N5")[text]).toEqual([{surface:"誕生日",reading:"たんじょうび",start:0,contextMeaning:"Sinh nhật."}]);
  });
  it("separates obligation, change, permission, weather and existence",()=>{
    for(const [s,w,r,m] of [
      ["早く起きなければなりません。","なり","なり","bắt buộc"],
      ["安全になったね。","なっ","なっ","Trở nên"],
      ["窓を開けてもいいですか。","いい","いい","Được"],
      ["天気がいいですね。","いい","いい","Đẹp"],
      ["時間があったら。","あっ","あっ","Có"],
    ])expect(reviewedN5Gloss(s,w,s.indexOf(w),r)?.meaning).toContain(m);
  });
});

describe("N5 residual reading and kana boundaries",()=>{
  it("corrects confirmed road, food and location readings without rewriting other senses",()=>{
    const s="最初の角を右に曲がります。カレー、辛いですか。カレーはあまり辛くないです。ソファの下です。絵を描く。";
    expect(reviewedN5AdditionalOverrides(s).map(t=>[t.surface,t.reading])).toEqual([["角","かど"],["辛い","からい"],["辛く","からく"],["下","した"],["描く","かく"]]);
    expect(reviewedN5AdditionalOverrides("辛い経験。直角。指導者の下。夢を描く。")).toEqual([]);
  });
  it("repairs exact kana word boundaries without adding ruby",()=>{
    const s="あまりにぎやかではありません。はい、もうしました。ちょうちん祭り。いりぐち、と読みます。";
    const groups=reviewedN5KanaGroups(s);
    expect(groups.map(g=>g.tokens.map(t=>t.surface))).toEqual([["あまり","にぎやか"],["もう","し"],["ちょうちん"],["いりぐち"]]);
    expect(groups.every(g=>g.tokens.every(t=>t.lookupOnly&&s.slice(t.start!,t.start!+t.surface.length)===t.surface))).toBe(true);
    expect(reviewedN5KanaGroups("申し込みます。もうしばらく待つ。あまりに大きい。")).toEqual([]);
  });
  it("merges the split kana tokenizer output in the real generator",()=>{
    const text="あまりにぎやか";
    const tokenizer={tokenize:()=>[{surface_form:"あまりに",reading:"アマリニ",pos:"副詞"},{surface_form:"ぎやか",reading:"ギヤカ",pos:"名詞"}]};
    expect(makeWorkbookFurigana(tokenizer as never,[text],"N5")[text].map(t=>[t.surface,t.start,t.lookupOnly])).toEqual([["あまり",0,true],["にぎやか",3,true]]);
  });
});

describe("N5 final residual glosses and readings",()=>{
  it("reads snowfall, the shop, and a ten-minute study title in their actual contexts",()=>{
    expect(reviewedN5AdditionalOverrides("雪がたくさん降りましたから。四時半ごろ店に着く。").map(t=>[t.surface,t.reading])).toEqual([["降り","ふり"],["店","みせ"]]);
    expect(reviewedN5AdditionalOverrides("階段を降りる。店長。")).toEqual([]);
    expect(reviewedDurationGroups("毎日十分の勉強")[0].tokens.map(t=>[t.surface,t.reading])).toEqual([["毎日","まいにち"],["十分","じゅっぷん"],["勉強","べんきょう"]]);
  });
  it("does not mislabel indirect when as someday, or the conjunction as quotation",()=>{
    expect(reviewedN5Gloss("誕生日がいつか分かりません。","いつか","誕生日がいつか分かりません。".indexOf("いつか"),"いつか")?.meaning).toContain("Khi nào");
    expect(reviewedN5Gloss("何と何を送りますか。","何と",0,"なんと")?.meaning).toContain("và");
    expect(reviewedN5Gloss("まだ行ったことがない場所","ない","まだ行ったことがない場所".indexOf("ない"),"ない")?.meaning).toContain("Chưa từng");
  });
});

import { reviewedN4Gloss } from "./n4-context-gloss";
describe("N4 separate lexical evidence and contextual honorifics",()=>{
  const g=(s:string,w:string,r:string)=>reviewedN4Gloss(s,w,s.indexOf(w),r);
  it("distinguishes humble visiting from asking",()=>{
    expect(g("明日御社へ伺います。","伺い","うかがい")).toMatchObject({kind:"context",meaning:expect.stringContaining("Đến thăm")});
    expect(g("ご意見も伺いたいです。","伺い","うかがい")).toMatchObject({kind:"context",meaning:expect.stringContaining("Hỏi")});
    expect(g("伺う。","伺う","うかがう")).toMatchObject({kind:"lexical",sourceLevel:"N4"});
  });
  it("distinguishes the same verb in different N4 contexts",()=>{
    for(const [s,w,r,m] of [
      ["電源が入っています。","入っ","はいっ","Nguồn điện"],
      ["急な仕事が入ったんです。","入っ","はいっ","Phát sinh"],
      ["試験に落ちても諦めない。","落ち","おち","Thi trượt"],
      ["薄い味がいいです。","薄い","うすい","Nhạt"],
      ["野菜を薄く切る。","薄く","うすく","Thái mỏng"],
      ["電話がかかってきた。","かかっ","かかっ","cuộc gọi"],
      ["手紙をいただきました。","いただき","いただき","Nhận"],
      ["教えていただけませんか。","いただけ","いただけ","làm giúp"],
    ])expect(g(s,w,r)?.meaning).toContain(m);
  });
  it("matches normalized mixed-script readings and marks basic evidence separately",()=>{
    expect(g("段ボールを運ぶ。","段ボール","だんぼーる")).toMatchObject({kind:"lexical",sourceLevel:"N4"});
    expect(g("東京に行きます。","東京","とうきょう")).toMatchObject({kind:"lexical",sourceLevel:"N5"});
    expect(g("ゆきが降る。","ゆき","ゆき")).toBeUndefined();
    expect(g("段ボールを運ぶ。","段ボール","だんぼーろ")).toBeUndefined();
  });
});

import { reviewedN4AdditionalOverrides, reviewedN4BoundaryGroups } from "./workbook-furigana";
describe("N4 residual reading and lexical meaning",()=>{
  it("corrects 来ら, rain, polite 方 and preserves conducting a meeting action",()=>{
    expect(reviewedN4AdditionalOverrides("先生は学校に来られます。雨が降りそうです。隣の方が来ました。病院へ行って。会議で行ったこと。").map(t=>[t.surface,t.reading])).toEqual([["来ら","こら"],["降り","ふり"],["方","かた"],["行っ","いっ"],["行っ","おこなっ"]]);
    expect(reviewedN4AdditionalOverrides("階段を降りる。東の方。調査を行う。")).toEqual([]);
  });
  it("keeps complete lexical compounds and correct offsets",()=>{
    const s="応募書類と契約書を担当者に提出。間に合わなかった。";
    const tokens=reviewedN4AdditionalOverrides(s);
    expect(tokens.map(t=>[t.surface,t.reading])).toEqual([["応募書類","おうぼしょるい"],["契約書","けいやくしょ"],["担当者","たんとうしゃ"],["間に合わ","まにあわ"]]);
    expect(tokens.every(t=>s.slice(t.start!,t.start!+t.surface.length)===t.surface)).toBe(true);
  });
  it("does not confuse grammar fragments, reported news, and fever",()=>{
    for(const [s,w,r,m] of [
      ["かもしれない。","しれ","しれ","Có thể"],
      ["お読みになる。","なる","なる","kính ngữ"],
      ["合格したと聞いて安心した。","聞い","きい","tiếp nhận"],
      ["熱を出した。","出し","だし","Bị sốt"],
      ["引き継ぎを受けました。","受け","うけ","bàn giao"],
    ])expect(reviewedN4Gloss(s,w,s.indexOf(w),r)?.meaning).toContain(m);
  });
});

describe("N4 review gate residual corrections",()=>{
  it("does not mistake 時間に合う or その方法 for another word",()=>{
    expect(reviewedN4AdditionalOverrides("仕事の時間に合う教室。その方法を試す。")).toEqual([]);
  });
  it("reconstructs real lexical boundaries in mixed kana and Kanji",()=>{
    const s="着たい服。どうやって来た？くらいならいい。くださり。";
    const groups=reviewedN4BoundaryGroups(s);
    expect(groups.map(g=>g.tokens.map(t=>[t.surface,t.reading]))).toEqual([[["着たい","きたい"],["服","ふく"]],[["どうやって","どうやって"],["来","き"]],[["くらい","くらい"],["いい","いい"]],[["くださり","くださり"]]]);
    expect(groups.every(g=>g.tokens.every(t=>s.slice(t.start!,t.start!+t.surface.length)===t.surface))).toBe(true);
  });
  it("fixes confirmed reading errors without adding a wrong lexical reading",()=>{
    expect(reviewedN4AdditionalOverrides("来る人の数。結局家にいる。今精算。退館。").map(t=>[t.surface,t.reading])).toEqual([["来る","くる"],["家","いえ"],["今","いま"],["退館","たいかん"]]);
    expect(reviewedN4Gloss("今精算。","今",0,"こん")).toBeUndefined();
    expect(reviewedN4AdditionalOverrides("先生に質問できるように、今準備しています。").map(t=>[t.surface,t.reading])).toEqual([["今","いま"]]);
    expect(reviewedN4AdditionalOverrides("今後の準備。今回の発表。")).toEqual([]);
  });
});

import { reviewedN3Gloss } from "./n3-context-gloss";
import { reviewedN3AdditionalOverrides } from "./workbook-furigana";
describe("N3 context-specific glossary and readings",()=>{
  it("separates grammatical meaning from a literal gloss",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN3Gloss(s,w,s.indexOf(w),r);
    expect(g("正しいとは限らない。","限ら","かぎら")?.meaning).toContain("Không nhất thiết");
    expect(g("全員に合うとも限らない。","限ら","かぎら")?.meaning).toContain("Không nhất thiết");
    expect(g("時間を限らない。","限ら","かぎら")?.kind).toBe("lexical");
    expect(g("席が限られている。","限ら","かぎら")?.meaning).toContain("giới hạn");
    expect(g("意見に過ぎない。","過ぎ","すぎ")?.meaning).toContain("Chỉ là");
    expect(g("過ぎた時間。","過ぎ","すぎ")?.meaning).toContain("trôi qua");
    expect(g("感謝せずにはいられない。","せず","せず")?.meaning).toContain("Không thể không");
    expect(g("確認せずに送る。","せず","せず")?.meaning).toContain("Không làm");
    expect(g("分かったふりをする。","ふり","ふり")?.meaning).toContain("Giả vờ");
  });
  it("marks lower-level lexical evidence without applying a lower-level context rule",()=>{
    expect(reviewedN3Gloss("商店街へ行く。","商店街",0,"しょうてんがい")).toMatchObject({kind:"lexical",sourceLevel:"N3"});
    expect(reviewedN3Gloss("班長に相談。","班長",0,"はんちょう")).toMatchObject({kind:"lexical",sourceLevel:"N4"});
    expect(reviewedN3Gloss("ゆきが降る。","ゆき",0,"ゆき")).toBeUndefined();
    expect(reviewedN3Gloss("商店街へ行く。","商店街",0,"しょうてんかい")).toBeUndefined();
  });
  it("distinguishes going, performing and rain from getting off",()=>{
    const s="雨が降りそう。慌てて降りた。神社へ行った。調査を行った。来られる。生の玉ねぎ。";
    expect(reviewedN3AdditionalOverrides(s).map(t=>[t.surface,t.reading])).toEqual([["降り","ふり"],["降り","おり"],["行っ","いっ"],["行っ","おこなっ"],["来ら","こら"],["生","なま"]]);
    expect(reviewedN3AdditionalOverrides("人生の話。辛くつらい経験。")).toEqual([]);
    expect(reviewedN3AdditionalOverrides("えっ、本当？今すぐ降りるね。ありがとう。").map(t=>[t.surface,t.reading])).toEqual([["降りる","おりる"]]);
    expect(reviewedN3AdditionalOverrides("長い間眺めていた。自分で気づけるように。").map(t=>[t.surface,t.reading])).toEqual([["間","あいだ"],["気づける","きづける"]]);
  });
  it("passes the new provenance through the generator without changing the displayed surface",()=>{
    const s="商店街";
    const tokenizer={tokenize:()=>[{surface_form:s,reading:"ショウテンガイ"}]};
    const tokens=makeWorkbookFurigana(tokenizer as never,[s],"N3")[s];
    expect(tokens).toEqual([{surface:s,reading:"しょうてんがい",start:0,lessonMeaning:expect.any(String),lessonLevel:"N3"}]);
    expect(auditFuriganaCoverage(s,tokens).invalid).toBe(0);
  });
});

import { reviewedN3LexicalCompounds } from "./workbook-furigana";
describe("N3 residual lexical boundaries and market reading",()=>{
  it("distinguishes a market from a municipality, and preserves compounds",()=>{
    expect(reviewedN3AdditionalOverrides("小さな市を見に行かない？").map(t=>[t.surface,t.reading])).toEqual([["市","いち"]]);
    expect(reviewedN3AdditionalOverrides("横浜市を見に行く。")).toEqual([]);
    expect(reviewedN3LexicalCompounds("商店街の文化祭。最新版の議事録。").map(t=>[t.surface,t.reading])).toEqual([["商店街","しょうてんがい"],["文化祭","ぶんかさい"],["最新版","さいしんばん"],["議事録","ぎじろく"]]);
  });
  it("recognizes remaining contextual uses and does not teach the incorrect market reading",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN3Gloss(s,w,s.indexOf(w),r);
    expect(g("小さな市を見に行く。","市","いち")?.meaning).toContain("chợ");
    expect(g("小さな市を見に行く。","市","し")).toBeUndefined();
    expect(g("電池が切れて。","切れ","きれ")?.meaning).toContain("Hết pin");
    expect(g("本日中の提出はいたしかねます。","いたし","いたし")?.meaning).toContain("từ chối");
    expect(reviewedN3AdditionalOverrides("早く気づけるように。").map(t=>[t.surface,t.reading])).toEqual([["気づける","きづける"]]);
  });
});

import { reviewedN3KanaGroups } from "./workbook-furigana";
describe("N3 second residual readings and grammatical boundaries",()=>{
  it("corrects confirmed contextual readings, without treating all readings as incorrect",()=>{
    expect(reviewedN3AdditionalOverrides("木の下に座る。訳を見ずに読む。正しく守れる。周りの方にも気をつけます。").map(t=>[t.surface,t.reading])).toEqual([["木の下","きのした"],["訳","やく"],["正しく","ただしく"],["方","かた"]]);
    expect(reviewedN3AdditionalOverrides("言い訳をする。方法を調べる。")).toEqual([]);
  });
  it("keeps grammatical fragments together, without adding kana ruby",()=>{
    const s="時間がなくたって。抜きがちなんだ。寄るとかしている。もうこの店で買うものか。";
    const groups=reviewedN3KanaGroups(s);
    expect(groups.map(g=>g.tokens.map(t=>t.surface))).toEqual([["たって"],["がち"],["とか"],["もう","この"]]);
    expect(groups.every(g=>g.tokens.every(t=>t.lookupOnly&&s.slice(t.start!,t.start!+t.surface.length)===t.surface))).toBe(true);
    expect(reviewedN3KanaGroups("半年間にわたって。何年もたって。")).toEqual([]);
  });
});

describe("N3 final residual contextual readings and colloquial grammar",()=>{
  it("reads the four actual residual homographs and preserves compounds",()=>{
    expect(reviewedN3AdditionalOverrides("日本に来たばかりの方向けです。今確認しましょう。夜中まで勉強する。この辺はいつ雨が多いんですか。").map(t=>[t.surface,t.reading])).toEqual([["方","かた"],["今","いま"],["夜中","よなか"],["雨","あめ"]]);
    expect(reviewedN3AdditionalOverrides("今後の方法。雨天。方向。")).toEqual([]);
  });
  it("does not split colloquial grammar or a particle from its following verb",()=>{
    expect(reviewedN3KanaGroups("できっこないと思う。もしかしたら。無理にはやりません。昨日ずっと待ってたんだよ。").map(g=>g.tokens.map(t=>t.surface))).toEqual([["できっこない"],["もしかしたら"],["やり"],["たんだ"]]);
    expect(reviewedN3KanaGroups("流行り。食べたんだ。")).toEqual([]);
    const g=(s:string,w:string,r:string)=>reviewedN3Gloss(s,w,s.indexOf(w),r);
    expect(g("市の図書館。","市","し")?.meaning).toContain("Thành phố");
    expect(g("小さな市を開く。","市","し")).toBeUndefined();
    expect(g("どうすればいいかも紹介する。","かも","かも")?.meaning).toContain("câu hỏi gián tiếp");
    expect(g("来るかもしれない。","かも","かも")?.meaning).toContain("Có thể");
  });
});

import { reviewedN2Gloss } from "./n2-context-gloss";
import { reviewedN2AdditionalOverrides } from "./workbook-furigana";
describe("N2 lexical provenance and contextual grammar",()=>{
  it("distinguishes advanced grammar from literal meanings",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
    expect(g("延期せざるを得ない。","得","え")?.meaning).toContain("Buộc phải");
    expect(g("起こり得る問題。","得る","うる")?.meaning).toContain("Có khả năng");
    expect(g("心強い限りです。","限り","かぎり")?.meaning).toContain("Vô cùng");
    expect(g("条件が変わらない限り。","限り","かぎり")?.meaning).toContain("Chừng nào");
    expect(g("確認が取れ次第。","次第","しだい")?.meaning).toContain("Ngay khi");
    expect(g("使い方次第で。","次第","しだい")?.meaning).toContain("Tùy thuộc");
    expect(g("休暇どころではない。","どころ","どころ")?.meaning).toContain("Không phải lúc");
    expect(g("問題が起こりかねない。","かね","かね")?.meaning).toContain("Có nguy cơ");
    expect(g("本日中の提出はいたしかねます。","かね","かね")?.meaning).toContain("từ chối");
  });
  it("reads N2 movement, performance, and ability in the actual corpus contexts",()=>{
    const s="演奏会を聴きに行った。訓練を行った。降りる人。来られない人。起こり得る問題。";
    expect(reviewedN2AdditionalOverrides(s).map(t=>[t.surface,t.reading])).toEqual([["行っ","いっ"],["行っ","おこなっ"],["降りる","おりる"],["来ら","こら"],["得る","うる"]]);
    expect(reviewedN2AdditionalOverrides("方法を調べる。利益を得る。")).toEqual([]);
  });
  it("uses exact reading and labels source level; excludes names and inappropriate lower-level evidence",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
    expect(g("配慮が必要。","配慮","はいりょ")).toMatchObject({kind:"lexical",sourceLevel:"N2"});
    expect(g("商店街を歩く。","商店街","しょうてんがい")).toMatchObject({kind:"lexical",sourceLevel:"N3"});
    expect(g("班長に相談。","班長","はんちょう")).toMatchObject({kind:"lexical",sourceLevel:"N4"});
    expect(g("配慮が必要。","配慮","はいりょう")).toBeUndefined();
    expect(g("ゆきが降る。","ゆき","ゆき")).toBeUndefined();
  });
  it("preserves the ruby and adds N2 provenance on generated tokens",()=>{
    const s="配慮";
    const tokenizer={tokenize:()=>[{surface_form:s,reading:"ハイリョ"}]};
    const tokens=makeWorkbookFurigana(tokenizer as never,[s],"N2")[s];
    expect(tokens).toEqual([{surface:s,reading:"はいりょ",start:0,lessonMeaning:expect.any(String),lessonLevel:"N2"}]);
    expect(auditFuriganaCoverage(s,tokens).invalid).toBe(0);
  });
});

import { reviewedN2LexicalCompounds } from "./workbook-furigana";
describe("N2 residual compounds and contextual readings",()=>{
  it("keeps actual whole lexical units rather than glossing wrong split readings",()=>{
    const s="仕入先に連絡し、申込み方法と見積書を確認。聴き手と学芸員。";
    const tokens=reviewedN2LexicalCompounds(s);
    expect(tokens.map(t=>[t.surface,t.reading])).toEqual([["仕入先","しいれさき"],["申込み","もうしこみ"],["見積書","みつもりしょ"],["聴き手","ききて"],["学芸員","がくげいいん"]]);
    expect(tokens.every(t=>s.slice(t.start!,t.start!+t.surface.length)===t.surface)).toBe(true);
  });
  it("distinguishes literal soil, road, many people, polite person, and 上で",()=>{
    expect(reviewedN2AdditionalOverrides("以前道に沿って水が流れた。人も大勢いた。むしろ土に水がたまりすぎた。仕事を選ぶ上で。不慣れな方にも。").map(t=>[t.surface,t.reading])).toEqual([["道","みち"],["大勢","おおぜい"],["土","つち"],["上","うえ"],["方","かた"]]);
    expect(reviewedN2AdditionalOverrides("システム上で確認。大勢を占める。土曜日。方法。")).toEqual([]);
  });
  it("labels the grammar in the observed contexts",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
    expect(g("雇用形態にかかわらず。","かかわら","かかわら")?.meaning).toContain("Bất kể");
    expect(g("対面にせよオンラインにせよ。","せよ","せよ")?.meaning).toContain("Dù là");
    expect(g("資料の一部にすぎない。","すぎ","すぎ")?.meaning).toContain("Chỉ là");
    expect(g("目的を共有した上で。","上","うえ")?.meaning).toContain("Sau khi");
    expect(g("耳を傾ける。","耳","みみ")?.meaning).toContain("Lắng nghe");
  });
});

import { reviewedN2BoundaryGroups } from "./workbook-furigana";
describe("N2 low-frequency reading and boundary regressions",()=>{
  it("reads the actual soil, numeric value, word, and correct-action contexts",()=>{
    const s="土の状態も見ておきましょう。正しい値を確認する。知らない語のたびに。正しく行動する。気づけない。";
    expect(reviewedN2AdditionalOverrides(s).map(t=>[t.surface,t.reading])).toEqual([["土","つち"],["値","あたい"],["語","ご"],["正しく","ただしく"],["気づけ","きづけ"]]);
    expect(reviewedN2AdditionalOverrides("価値を確認する。土曜日。日本語の先生。")).toEqual([]);
  });
  it("preserves full compounds and particle boundaries",()=>{
    const s="内見の日。古地図と登山道。山道。弾き方。";
    expect(reviewedN2LexicalCompounds(s).map(t=>[t.surface,t.reading])).toEqual([["内見","ないけん"],["古地図","こちず"],["登山道","とざんどう"],["山道","やまみち"],["弾き方","ひきかた"]]);
    const text="混雑状況や異なる立場。資料はいついただけますか。";
    const groups=reviewedN2BoundaryGroups(text);
    expect(groups.map(g=>g.tokens.map(t=>t.surface))).toEqual([["混雑状況"],["いつ","いただけ"]]);
    expect(groups.every(g=>g.tokens.every(t=>text.slice(t.start!,t.start!+t.surface.length)===t.surface))).toBe(true);
  });
});

describe("N2 final residual vocabulary",()=>{
  it("separates preparatory おける, negative おらず and moving 越してきた",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
    expect(g("対応できるようにしておける。","おける","おける")?.meaning).toContain("chuẩn bị");
    expect(g("知り合いもおらず。","おら","おら")?.meaning).toContain("Không có người quen");
    expect(g("新しい家族が越してきた。","越し","こし")?.meaning).toContain("Chuyển đến");
    expect(g("適用範囲を見極める。","見極める","みきわめる")).toMatchObject({kind:"lexical",sourceLevel:"N2"});
  });
});

describe("Independent contextual audit: same reading, different meaning",()=>{
  const g=(fn:typeof reviewedN2Gloss,s:string,w:string,r:string)=>fn(s,w,s.indexOf(w),r)?.meaning;
  it("N4 distinguishes permission, honorific copula, and ordinary receiving help",()=>{
    expect(g(reviewedN4Gloss,"三時に早退させていただけませんか。","いただけ","いただけ")).toContain("Xin phép");
    expect(g(reviewedN4Gloss,"この部分を見ていただけませんか。","いただけ","いただけ")).toContain("làm giúp");
    expect(g(reviewedN4Gloss,"ご予約のお客様でいらっしゃいますか。","いらっしゃい","いらっしゃい")).toContain("Là");
    expect(g(reviewedN4Gloss,"田中さんはいらっしゃいますか。","いらっしゃい","いらっしゃい")).toContain("Có mặt");
    expect(g(reviewedN4Gloss,"受付の方が教えてくださいました。","方","かた")).toContain("người");
    expect(g(reviewedN4Gloss,"書き方が分からない。","方","かた")).toContain("Cách thức");
  });
  it("N3 and N2 distinguish aspectual ていれば from existential いれば",()=>{
    for(const fn of [reviewedN3Gloss,reviewedN2Gloss]){
      expect(g(fn,"修正の件数が増えていれば。","いれ","いれ")).toContain("trạng thái");
      expect(g(fn,"参加したい人もいれば。","いれ","いれ")).toContain("có người");
    }
  });
  it("N2 distinguishes restriction and recommendation, plus polite negative uncertainty",()=>{
    expect(g(reviewedN2Gloss,"平日の指定時間帯に限る。","限る","かぎる")).toContain("Chỉ giới hạn");
    expect(g(reviewedN2Gloss,"現状維持か廃止かという二択に限る必要はない。","限る","かぎる")).toContain("Chỉ giới hạn");
    expect(g(reviewedN2Gloss,"正式な窓口に直接確認するに限る。","限る","かぎる")).toContain("Tốt nhất");
    expect(g(reviewedN2Gloss,"製品が悪いとは限りませんね。","限り","かぎり")).toContain("Không nhất thiết");
    expect(g(reviewedN2Gloss,"一緒に働けなくなるのは寂しい限りです。","限り","かぎり")).toContain("Vô cùng");
  });
});

describe("N2 corpus contrasts for 限り・限って",()=>{
  const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
  it("separates formal applicability restrictions from the ～に限る recommendation",()=>{
    expect(g("実施月に初めて登録する人に限り割引が適用される。","限り","かぎり")).toMatchObject({kind:"context",meaning:expect.stringContaining("Chỉ áp dụng")});
    expect(g("平日の指定時間帯に限る。","限る","かぎる")?.meaning).toContain("Chỉ giới hạn");
    expect(g("正式な窓口に直接確認するに限る。","限る","かぎる")?.meaning).toContain("Tốt nhất");
    expect(g("安定している限り大きな問題はない。","限り","かぎり")?.meaning).toContain("Chừng nào");
  });
  it("separates unlucky coincidences from restricted opening hours",()=>{
    expect(g("今日に限って目覚まし時計が鳴らなかったよ。","限っ","かぎっ")?.meaning).toContain("Trớ trêu");
    expect(g("顧客に資料を提出する日に限って、動かなくなってしまった。","限っ","かぎっ")?.meaning).toContain("Trớ trêu");
    expect(g("試験の日に限って通信に異常が生じた。","限っ","かぎっ")?.meaning).toContain("Trớ trêu");
    expect(g("需要の高い時間帯に限って別室を開ける。","限っ","かぎっ")?.meaning).toContain("Chỉ vào");
    const ambiguous="ほかの条件に限って検討する。";
    expect(g(ambiguous,"限っ","かぎっ")?.meaning).toContain("tùy câu");
    expect(reviewedN2Gloss("今日に限って目覚まし時計が鳴らなかったよ。","限っ",0,"かぎっ")).toBeUndefined();
  });
});

it("N5 distinguishes quoted polite questions without question marks from reported facts",()=>{
  const q="どちらですか」と聞きました。";
  expect(reviewedN5Gloss(q,"聞き",q.indexOf("聞き"),"きき")?.meaning).toContain("Hỏi");
  const r="明日は休みだと聞きました。";
  expect(reviewedN5Gloss(r,"聞き",r.indexOf("聞き"),"きき")?.kind).toBe("lexical");
});

describe("Independent contrast and production gloss gate",()=>{
  it("separates concession from irrelevance and domain expertise",()=>{
    const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r)?.meaning;
    expect(g("水をやっているにもかかわらず葉が黄色い。","かかわら","かかわら")).toContain("Mặc dù");
    expect(g("雇用形態にかかわらず応募できます。","かかわら","かかわら")).toContain("Bất kể");
    expect(g("地域の歴史にかけては誰にも負けない。","かけ","かけ")).toContain("lịch sử địa phương");
    expect(g("費用がかかります。","かかり","かかり")).toContain("chi phí");
    expect(g("時間がかかります。","かかり","かかり")).toContain("thời gian");
  });
  it("distinguishes a question from indefinite 何か and rejects wrong offsets",()=>{
    expect(workbookContextMeaning("理由は何か。","何か",3,"なにか")).toContain("câu hỏi");
    expect(workbookContextMeaning("何か食べましたか。","何か",0,"なにか")).toContain("phiếm chỉ");
    expect(workbookContextMeaning("何か。","何か",0,"なにか")).toContain("gì đó");
    expect(workbookContextMeaning("一日","一日",1,"いちにち")).toBeUndefined();
  });
  it("blocks production generation when a positioned word lacks any gloss",()=>{
    const tokenizer={tokenize:()=>[{surface_form:"鬱蒼",reading:"ウッソウ"}]};
    expect(()=>makeWorkbookFurigana(tokenizer as never,["鬱蒼"],"N5",true)).toThrow("Workbook gloss coverage release gate failed");
    const valid={tokenize:()=>[{surface_form:"誕生日",reading:"タンジョウビ"}]};
    expect(makeWorkbookFurigana(valid as never,["誕生日"],"N5",true)["誕生日"][0].contextMeaning).toBe("Sinh nhật.");
  });
});

describe("N2 corpus contrasts for につき and 際",()=>{
  const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
  it("distinguishes formal reasons from per-group, per-hour and per-person limits",()=>{
    expect(g("設備点検につき、来週水曜日は休館いたします。","つき","つき")?.meaning).toContain("Do, vì");
    expect(g("夜間の混雑につき、来週から別室も開放いたします。","つき","つき")?.meaning).toContain("Do, vì");
    expect(g("一団体につき一日二枠まで。","つき","つき")?.meaning).toContain("mỗi nhóm");
    expect(g("一団体につき何枠までですか。","つき","つき")?.meaning).toContain("mỗi nhóm");
    expect(g("一時間につき一定の金額がかかる。","つき","つき")?.meaning).toContain("mỗi giờ");
    expect(g("一人につき一席という条件。","つき","つき")?.meaning).toContain("mỗi người");
    expect(g("事情につき検討する。","つき","つき")?.kind).toBe("lexical");
  });
  it("distinguishes formal occasion, that occasion and the actual action",()=>{
    expect(g("初回登録に際して何が必要ですか。","際","さい")?.meaning).toContain("trang trọng");
    expect(g("その際は再発防止を約束していた。","際","さい")?.meaning).toContain("Vào lúc đó");
    for(const s of ["困った際に早く報告した。","機器を借りる際に職員と状態を確認する。","返却の際には申告する。","作品を預かる際には状態を確認する。","実物を扱う際の条件は何か。","最終回答を送った際には変更点も説明した。"]){
      expect(g(s,"際","さい")).toMatchObject({kind:"context",meaning:expect.stringContaining("Khi thực hiện")});
    }
    expect(g("窓際に座る。","際","さい")?.kind).toBe("lexical");
    expect(reviewedN2Gloss("際","際",-1,"さい")).toBeUndefined();
  });
});

describe("Batch 44: N2 potential vs lexical gain and parallel/progressive つつ",()=>{
  const g=(s:string,w:string,r:string)=>reviewedN2Gloss(s,w,s.indexOf(w),r);
  it("separates the actual Vます＋得る occurrences from 得る meaning acquire",()=>{
    for(const s of ["通学にも影響し得る。","発生し得る。","天気が急変することはあり得るよ。","両立し得ること。","誤った判断につながり得る。"]){
      expect(g(s,"得る","うる")).toMatchObject({kind:"context",meaning:expect.stringContaining("Có khả năng")});
    }
    for(const s of ["何を得るかわりに何を失うのか。","合意を得るには不十分だ。","上司の許可を得ること。","住民全体の意見を得るには。"]){
      expect(g(s,"得る","える")).toMatchObject({kind:"context",meaning:expect.stringContaining("Nhận được")});
    }
    expect(g("延期せざるを得ない。","得ない","えない")?.meaning).toContain("Buộc phải");
    expect(g("起こり得ない。","得ない","えない")?.meaning).toContain("Không thể");
  });
  it("handles polite progressive つつあります, concurrent actions and explicit concession",()=>{
    expect(g("連絡方法が変わりつつあります。","つつ","つつ")?.meaning).toContain("Đang dần");
    expect(g("利用状況は改善しつつある。","つつ","つつ")?.meaning).toContain("Đang dần");
    expect(g("日常の活動場所を残しつつ一部を催しにも使える。","つつ","つつ")?.meaning).toContain("Vừa thực hiện");
    expect(g("従来の作業を続けつつ新しい方法も試す。","つつ","つつ")?.meaning).toContain("Vừa thực hiện");
    expect(g("その懸念を理解しつつも、方法を変えた。","つつ","つつ")?.meaning).toContain("Dù biết");
    expect(g("説明を理解しつつメモを取る。","つつ","つつ")?.kind).toBe("lexical");
  });
});
it("N3 distinguishes following a plan from a light remaining on",()=>{
  const g=(s:string,w:string,r:string)=>reviewedN3Gloss(s,w,s.indexOf(w),r);
  expect(g("計画についていけなくなった。","ついて","ついて")?.meaning).toContain("Theo kịp");
  expect(g("計画についていけなくなった。","ついていけ","ついていけ")?.meaning).toContain("Theo kịp");
  expect(g("昨日、リビングの電気が朝までついてたよ。","ついて","ついて")?.meaning).toContain("Đèn vẫn bật");
  expect(g("駅までついてきた。","ついて","ついて")?.kind).toBe("lexical");
});

describe("Batch 45: choice, state change and grammar contrasts",()=>{
  const g=(fn:typeof reviewedN2Gloss,s:string,w:string,r:string)=>fn(s,w,s.indexOf(w),r);
  it("N4 separates choices from habit, decision and state maintenance",()=>{
    expect(g(reviewedN4Gloss,"別の店にします。","し","し")?.meaning).toContain("Chọn");
    expect(g(reviewedN4Gloss,"私は温かいうどんにする。","する","する")?.meaning).toContain("Chọn");
    expect(g(reviewedN4Gloss,"毎朝慌てないようにする。","する","する")?.meaning).toContain("thói quen");
    expect(g(reviewedN4Gloss,"資料を初めて作ることにした。","し","し")?.meaning).toContain("Quyết định");
    expect(g(reviewedN4Gloss,"残りは小分けにしよう。","しよ","しよ")?.meaning).toContain("trạng thái");
    expect(g(reviewedN4Gloss,"通知を気にしないで。","し","し")?.meaning).toContain("bận tâm");
  });
  it("N3 distinguishes substitution and tradeoffs, recent events and ongoing trends",()=>{
    expect(g(reviewedN3Gloss,"費用が安いかわりに、移動時間が長くなる。","かわり","かわり")?.meaning).toContain("Đổi lại");
    expect(g(reviewedN3Gloss,"高いレストランで食事をするかわりに、地元の店を選んだ。","かわり","かわり")?.meaning).toContain("Thay vì");
    expect(g(reviewedN3Gloss,"大きな目標のかわりに、一日一つの問題にした。","かわり","かわり")?.meaning).toContain("Thay vì");
    expect(g(reviewedN3Gloss,"先ほど作ったばかりのサンドイッチ。","ばかり","ばかり")?.meaning).toContain("Vừa mới");
    expect(g(reviewedN3Gloss,"負担が大きくなるばかりです。","ばかり","ばかり")?.meaning).toContain("một chiều");
    expect(g(reviewedN3Gloss,"描きかけの絵。","かけ","かけ")?.meaning).toContain("Đang làm dở");
  });
  it("N2 labels causal ばかりに only when a relevant occurrence matches",()=>{
    const s="一桁入力を間違えたばかりに、必要以上の数量を注文してしまった。";
    expect(g(reviewedN2Gloss,s,"ばかりに","ばかりに")?.meaning).toContain("hậu quả");
    expect(g(reviewedN2Gloss,s,"ばかり","ばかり")?.meaning).toContain("hậu quả");
    expect(g(reviewedN2Gloss,"一つの条件を見落としたばかりに、余分な作業をさせた。","ばかり","ばかり")?.meaning).toContain("Chỉ vì");
  });
});

describe("Batch 46: actual ところ, わけ, まい and きり contexts",()=>{
  const g=(fn:typeof reviewedN2Gloss,s:string,w:string,r:string)=>fn(s,w,s.indexOf(w),r);
  it("N3 distinguishes near misses, an ongoing action, timing, result and unclear points",()=>{
    expect(g(reviewedN3Gloss,"もう少しで階段で転ぶところだった。","ところ","ところ")?.meaning).toContain("Suýt nữa");
    expect(g(reviewedN3Gloss,"最後の数値を確認しているところです。","ところ","ところ")?.meaning).toContain("Đang thực hiện");
    expect(g(reviewedN3Gloss,"電話しようとしたところへ本人が来た。","ところ","ところ")?.meaning).toContain("Đúng vào lúc");
    expect(g(reviewedN3Gloss,"新しい作業方法を試したところ、時間が短くなった。","ところ","ところ")?.meaning).toContain("kết quả");
    expect(g(reviewedN3Gloss,"分からないところがあります。","ところ","ところ")?.meaning).toContain("chưa rõ");
    expect(g(reviewedN3Gloss,"それで夜の客が増えたわけだ。","わけ","わけ")?.meaning).toContain("Thảo nào");
  });
  it("N2 distinguishes negative intent from indecision, and a missing next step",()=>{
    expect(g(reviewedN2Gloss,"引き受けようか引き受けまいか、決められません。","まい","まい")?.meaning).toContain("phân vân");
    expect(g(reviewedN2Gloss,"二度と結論を出すまいと決意した。","まい","まい")?.meaning).toContain("Quyết không");
    expect(g(reviewedN2Gloss,"資料を送ったきりで必要な確認が済んだと思い込む。","きり","きり")?.meaning).toContain("Chỉ dừng lại");
    expect(g(reviewedN2Gloss,"卒業式で会ったきりなんだ。","きり","きり")?.meaning).toContain("không có lần tiếp theo");
  });
  it("N4 labels travel ability and duration in actual contexts",()=>{
    expect(g(reviewedN4Gloss,"時間どおりに着けるように。","着ける","つける")?.meaning).toContain("đúng giờ");
    expect(g(reviewedN4Gloss,"料理に一時間もかかるんです。","かかる","かかる")?.meaning).toContain("tốn thời gian");
  });
});


describe("N1 corpus release regressions", () => {
  it("keeps the lexical expression 何かと intact and restores the missing compound 耐荷重", () => {
    const text = "何かとご迷惑。耐荷重。";
    const tokenizer = { tokenize: () => [
      { surface_form: "何かと", reading: "ナニカト", pos: "副詞" },
      { surface_form: "ご", reading: "ゴ", pos: "接頭詞" },
      { surface_form: "迷惑", reading: "メイワク", pos: "名詞" },
      { surface_form: "。", reading: "*", pos: "記号" },
      { surface_form: "耐", reading: "*", pos: "名詞" },
      { surface_form: "荷重", reading: "カジュウ", pos: "名詞" },
      { surface_form: "。", reading: "*", pos: "記号" },
    ] };
    const tokens = makeWorkbookFurigana(tokenizer as never, [text], "N1")[text];
    expect(tokens.map(x => [x.surface, x.reading])).toEqual([["何かと","なにかと"],["迷惑","めいわく"],["耐荷重","たいかじゅう"]]);
    expect(auditFuriganaCoverage(text, tokens)).toMatchObject({ missing: [], invalid: 0, overlaps: 0 });
    expect(reviewedPolysemyOverrides("何か聞いた。").map(x => x.surface)).toEqual(["何か"]);
  });
});

describe("N1 scoped review rules",()=>{
  it("restores compound and counter readings without changing the N2 output", () => {
    const text = "二日で温湿度計を確認した。";
    const tokenizer = { tokenize: () => [
      { surface_form: "二", reading: "ニ" },
      { surface_form: "日", reading: "ニチ" },
      { surface_form: "温", reading: "アツシ" },
      { surface_form: "湿度", reading: "シツド" },
      { surface_form: "計", reading: "ケイ" },
      { surface_form: "確認", reading: "カクニン" },
    ] };
    const n1 = makeWorkbookFurigana(tokenizer, [text], "N1")[text];
    expect(n1).toMatchObject([
      { surface: "二日", reading: "ふつか", start: 0 },
      { surface: "温湿度計", reading: "おんしつどけい", start: 3, contextMeaning: "Thiết bị đo nhiệt độ và độ ẩm." },
      { surface: "確認", reading: "かくにん", start: 8 },
    ]);
    const n2 = makeWorkbookFurigana(tokenizer, [text], "N2")[text];
    expect(n2.map(x => x.surface)).toEqual(tokenizer.tokenize().map(x => x.surface_form));
  });
  it("distinguishes the counter from the registration process", () => {
    const phrases = ["受付を二か所設ける", "受付を止める", "受付"];
    const tokenizer = { tokenize: () => [
      { surface_form: "受付", reading: "ウケツケ" },
      { surface_form: "二", reading: "ニ" },
      { surface_form: "か所", reading: "カショ" },
      { surface_form: "設ける", reading: "モウケル" },
      { surface_form: "止める", reading: "トメル" },
    ] };
    const map = makeWorkbookFurigana(tokenizer, phrases, "N1");
    expect(phrases.map(text => map[text][0].contextMeaning)).toEqual([
      "Quầy tiếp nhận.",
      "Việc tiếp nhận đơn hoặc đăng ký.",
      undefined,
    ]);
  });
  it("corrects an aligned reading and marks N1 tokens only",()=>{
    const text="受付を行った。";
    const tokenizer={tokenize:()=>[
      {surface_form:"受付",reading:"ウケツケ",pos:"名詞"},
      {surface_form:"を",reading:"ヲ",pos:"助詞"},
      {surface_form:"行っ",reading:"イッ",pos:"動詞"},
      {surface_form:"た",reading:"タ",pos:"助動詞"},
      {surface_form:"。",reading:"*",pos:"記号"},
    ]};
    const t=makeWorkbookFurigana(tokenizer as never,[text],"N1")[text];
    expect(t.find(x=>x.surface==="行っ")).toMatchObject({reading:"おこなっ",workbookLevel:"N1"});
    expect(t.find(x=>x.surface==="受付")?.contextMeaning).toContain("tiếp nhận");
    const old=makeWorkbookFurigana(tokenizer as never,[text],"N5")[text];
    expect(old.every(x=>x.workbookLevel===undefined)).toBe(true);
  });
  it("keeps a crossing token intact rather than forcing an incomplete boundary",()=>{
    const text="御礼。";
    const tokenizer={tokenize:()=>[{surface_form:"御礼。",reading:"オレイ",pos:"名詞"}]};
    const t=makeWorkbookFurigana(tokenizer as never,[text],"N1")[text];
    expect(t).toMatchObject([{surface:"御礼。",reading:"おれい",start:0,workbookLevel:"N1"}]);
  });
});
