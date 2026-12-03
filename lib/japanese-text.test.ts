import { describe, expect, it } from "vitest";

import { segmentJapaneseText, segmentWorkbookJapaneseText, segmentStudyJapaneseText } from "@/lib/japanese-text";
import type { PartOfSpeech, VocabWord, VerbClass } from "@/lib/types";

const word = (id: string, surface: string): VocabWord => ({ id, word: surface, progress: {} }) as VocabWord;

const readableWord = (
  id: string,
  surface: string,
  reading: string,
  partOfSpeech: PartOfSpeech,
  verbClass: VerbClass = null,
): VocabWord =>
  ({
    ...word(id, surface),
    dictionaryForm: surface,
    reading,
    partOfSpeech,
    verbClass,
  }) as VocabWord;

describe("segmentJapaneseText", () => {
  it("ưu tiên từ dài nhất và giữ nguyên phần không khớp", () => {
    const result = segmentJapaneseText("明日の会議に参加します。", [word("1", "会議"), word("2", "参加する"), word("3", "明日")]);
    expect(result.map((part) => [part.text, part.word?.id ?? null])).toEqual([
      ["明日", "3"],
      ["の", null],
      ["会議", "1"],
      ["に参加します。", null],
    ]);
  });

  it("không biến trợ từ một kana thành từ có thể bấm", () => {
    expect(segmentJapaneseText("学校に行く", [word("1", "に")]).map((part) => part.word)).toEqual([null]);
  });

  it("nhận diện dạng từ điển trong câu khi từ hiển thị có nhãn nghĩa", () => {
    const marked = {
      ...word("1", "伺う①"),
      dictionaryForm: "伺う",
      reading: "うかがう",
    };
    const result = segmentJapaneseText("明日、先生に伺う。", [marked]);
    expect(result.find((part) => part.word)?.text).toBe("伺う");
    expect(result.find((part) => part.word)?.word?.id).toBe("1");
  });

  it("ưu tiên phiên âm đã kiểm tra tay và vẫn giữ liên kết từ khi tìm được", () => {
    const target = { ...word("1", "資料"), dictionaryForm: "資料", reading: "しりょう", partOfSpeech: "noun" as const, verbClass: null } as VocabWord;
    const result = segmentJapaneseText("資料を確認します。", [target], [{ surface: "資料", reading: "しりょう" }]);
    expect(result[0]).toMatchObject({ text: "資料", reading: "しりょう", word: { id: "1" } });
  });

  it("gắn furigana an toàn cho 五段動詞 dù N5 chưa có verb_class", () => {
    const target = readableWord("1", "書く", "かく", "verb");
    const result = segmentJapaneseText("名前を書いてください。", [target]);
    expect(result.find((part) => part.word?.id === "1")).toMatchObject({ text: "書", reading: "か" });
  });

  it("gắn furigana an toàn cho 一段動詞 dù chưa có verb_class", () => {
    const target = readableWord("1", "食べる", "たべる", "verb");
    const result = segmentJapaneseText("朝ご飯を食べました。", [target]);
    expect(result.find((part) => part.word?.id === "1")).toMatchObject({ text: "食べ", reading: "たべ" });
  });

  it("gắn furigana phần gốc của từ ghép + する", () => {
    const target = readableWord("1", "確認する", "かくにんする", "verb");
    const result = segmentJapaneseText("資料を確認しました。", [target]);
    expect(result.find((part) => part.word?.id === "1")).toMatchObject({ text: "確認", reading: "かくにん" });
  });

  it("xử lý 来る bất quy tắc mà không sinh cách đọc くます", () => {
    const target = readableWord("1", "来る", "くる", "verb");
    const polite = segmentJapaneseText("先生が来ます。", [target]);
    const negative = segmentJapaneseText("先生は来ないです。", [target]);
    expect(polite.find((part) => part.word?.id === "1")).toMatchObject({ text: "来ます", reading: "きます" });
    expect(negative.find((part) => part.word?.id === "1")).toMatchObject({ text: "来ない", reading: "こない" });
  });

  it("dùng reading đầy đủ cho dạng chia khi verb_class đã được xác định", () => {
    const target = readableWord("1", "書く", "かく", "verb", "godan");
    const result = segmentJapaneseText("報告書を書きます。", [target]);
    const linked = result.filter((part) => part.word?.id === "1");
    expect(linked).toHaveLength(1);
    expect(linked[0]).toMatchObject({ text: "書きます", reading: "かきます" });
    expect(result[0]).toMatchObject({ text: "報告書を", word: null });
  });

  it("không lấy reading của dạng đang hiển thị để gắn sai sang dạng từ điển", () => {
    const base = readableWord("base", "歩く", "あるく", "verb", "godan");
    const inflected = {
      ...word("inflected", "歩いて"),
      dictionaryForm: "歩く",
      reading: "あるいて",
      partOfSpeech: "verb" as const,
      verbClass: "godan" as const,
    } as VocabWord;
    const result = segmentJapaneseText("歩く。歩いて帰ります。", [inflected, base]);
    expect(result.find((part) => part.text === "歩く")).toMatchObject({ reading: "あるく", word: { id: "base" } });
    expect(result.find((part) => part.text === "歩いて")).toMatchObject({ reading: "あるいて" });
  });

  it("không hiển thị chuỗi nhiều cách đọc như một furigana duy nhất", () => {
    const ambiguous = readableWord("1", "何", "なに／なん", "noun");
    const automatic = segmentJapaneseText("何ですか。", [ambiguous]);
    expect(automatic.find((part) => part.text === "何")?.reading).toBeUndefined();
    const reviewed = segmentJapaneseText("何ですか。", [ambiguous], [{ surface: "何", reading: "なん" }]);
    expect(reviewed.find((part) => part.text === "何")).toMatchObject({ reading: "なん" });
  });

  it("không gắn 一日=ついたち vào tiền tố của 一日中", () => {
    const date = readableWord("1", "一日", "ついたち", "noun");
    const automatic = segmentJapaneseText("一日中勉強しました。", [date]);
    expect(automatic.some((part) => part.text === "一日" && part.reading === "ついたち")).toBe(false);
    const reviewed = segmentJapaneseText("一日中勉強しました。", [date], [{ surface: "一日中", reading: "いちにちじゅう" }]);
    expect(reviewed.find((part) => part.text === "一日中")).toMatchObject({ reading: "いちにちじゅう" });
  });

  it("không để dictionary_form thuần kana của từ khác chiếm nhầm 1 phần của từ chia dạng không liên quan", () => {
    // Lỗi thật gặp trong DB: な形容詞 "ましな" có dictionary_form bị nhập
    // nhầm thành "まし" (thuần kana, không có Kanji). Chuỗi "まし" đó không
    // được phép khớp bừa vào giữa "出しました" (biến của "出す") của 1 từ
    // hoàn toàn khác.
    const mashi = { ...word("mashi", "ましな"), dictionaryForm: "まし", reading: "ましな", partOfSpeech: "na_adjective" as const } as VocabWord;
    const dasu = readableWord("dasu", "出す", "だす", "verb", "godan");
    const result = segmentJapaneseText("財布から千円を出しました。", [mashi, dasu]);
    expect(result.some((part) => part.word?.id === "mashi")).toBe(false);
    expect(result.find((part) => part.word?.id === "dasu")).toMatchObject({ text: "出しました", reading: "だしました" });
  });

  it("gắn furigana đầy đủ cho dạng lịch sự quá khứ (ました) thay vì chỉ 1 chữ gốc", () => {
    const target = readableWord("1", "書く", "かく", "verb", "godan");
    const result = segmentJapaneseText("報告書を書きました。", [target]);
    const linked = result.filter((part) => part.word?.id === "1");
    expect(linked).toHaveLength(1);
    expect(linked[0]).toMatchObject({ text: "書きました", reading: "かきました" });
  });

  it("coi 々 là phần của cụm Kanji khi kiểm ranh giới", () => {
    const person = readableWord("1", "人", "ひと", "noun");
    const result = segmentJapaneseText("人々が集まりました。", [person]);
    expect(result.some((part) => part.word?.id === "1")).toBe(false);
  });

  it("khóa furigana theo đúng occurrence bằng start", () => {
    const sentence = "一日はついたちです。一日休みます。";
    const first = sentence.indexOf("一日");
    const second = sentence.lastIndexOf("一日");
    const result = segmentJapaneseText(sentence, [], [
      { surface: "一日", reading: "ついたち", start: first },
      { surface: "一日", reading: "いちにち", start: second },
    ]);
    const readings = result.filter((part) => part.text === "一日").map((part) => part.reading);
    expect(readings).toEqual(["ついたち", "いちにち"]);
  });

  it("bỏ token có start không khớp bề mặt thay vì gắn nhầm", () => {
    const sentence = "大人数で作業します。";
    const result = segmentJapaneseText(sentence, [], [{ surface: "大人", reading: "おとな", start: 1 }]);
    expect(result.some((part) => part.text === "大人" && part.reading === "おとな")).toBe(false);
  });

  it("không để token vị trí của 一時 trượt sang occurrence khác", () => {
    const sentence = "一時間だけ一時停止します。";
    const pauseStart = sentence.indexOf("一時停止");
    const result = segmentJapaneseText(sentence, [], [{ surface: "一時", reading: "いちじ", start: pauseStart }]);
    const linked = result.filter((part) => part.text === "一時" && part.reading === "いちじ");
    expect(linked).toHaveLength(1);
    expect(linked[0]?.start).toBe(pauseStart);
  });
  it("không tự chọn reading khi cùng surface có nhiều cách đọc trong kho từ", () => {
    const date = readableWord("date", "一日", "ついたち", "noun");
    const duration = readableWord("duration", "一日", "いちにち", "noun");
    const automatic = segmentJapaneseText("一日休みます。", [date, duration]);
    expect(automatic.find((part) => part.text === "一日")?.reading).toBeUndefined();

    const reviewed = segmentJapaneseText(
      "一日休みます。",
      [date, duration],
      [{ surface: "一日", reading: "いちにち", start: 0 }],
    );
    expect(reviewed.find((part) => part.text === "一日")).toMatchObject({ reading: "いちにち", start: 0 });
  });

  it("links the reading-matched homograph instead of the first dictionary entry", () => {
    const date=readableWord("date","一日","ついたち","noun"), duration=readableWord("duration","一日","いちにち","noun");
    const text="一日休みます。";
    expect(segmentJapaneseText(text,[date,duration],[{surface:"一日",reading:"いちにち",start:0}])[0]).toMatchObject({reading:"いちにち",word:{id:"duration"}});
    expect(segmentJapaneseText(text,[date],[{surface:"一日",reading:"いちにち",start:0}])[0].word).toBeNull();
  });
  it("keeps positioned single-kanji tokens and blocks longer conflicting words", () => {
    const words=[readableWord("long","東京駅","とうきょうえき","noun")];
    const parts=segmentJapaneseText("東京駅",words,[{surface:"東京",reading:"とうきょう",start:0},{surface:"駅",reading:"えき",start:2}]);
    expect(parts.map(p=>[p.text,p.reading])).toEqual([["東京","とうきょう"],["駅","えき"]]);
    expect(parts.map(p=>p.text).join("")).toBe("東京駅");
  });
  it("keeps a compatible inflected word link on its positioned stem", () => {
    const words=[readableWord("verb","書く","かく","verb","godan")];
    const parts=segmentJapaneseText("書きます。",words,[{surface:"書き",reading:"かき",start:0}]);
    expect(parts[0]).toMatchObject({text:"書き",reading:"かき",word:{id:"verb"}});
  });
});

describe("workbook positioned lookup",()=>{
  const entry=(id:string,surface:string,reading:string,meaningVi:string)=>({...readableWord(id,surface,reading,"noun"),meaningVi});
  it("keeps context reading and gloss without linking a conflicting dictionary entry",()=>{
    const r=segmentWorkbookJapaneseText("一日休みます。",[entry("date","一日","ついたち","mùng 1")],[{surface:"一日",reading:"いちにち",start:0}]);
    expect(r[0]).toMatchObject({text:"一日",reading:"いちにち",word:null,lookupWords:[],contextMeaning:"Một ngày (không phải ngày mùng một)."});
  });
  it("retains all same-reading senses independently of database order",()=>{
    const a=entry("a","する","する","làm"),b=entry("b","する","する","có âm thanh");
    const t=[{surface:"する",reading:"する",start:2,lookupOnly:true as const,baseForm:"する"}];
    for(const words of [[a,b],[b,a]]){
      const r=segmentWorkbookJapaneseText("何をする。",words,t);
      expect(r[1].lookupWords?.map(w=>w.id)).toEqual(["a","b"]);
      expect(r[1].word).toBeNull();
      expect(r[1].reading).toBeUndefined();
    }
  });
  it("does not link substrings or add guessed ruby when tokenizer data is missing",()=>{
    const words=[entry("mashi","まし","まし","tốt hơn")];
    expect(segmentWorkbookJapaneseText("出しました。",words,[{surface:"出し",reading:"だし",start:0}]).map(p=>p.lookupWords?.length??0)).toEqual([0,0]);
    expect(segmentWorkbookJapaneseText("一日",words,[])).toEqual([{text:"一日",start:0,word:null}]);
  });
  it("preserves exact kana word position and uses base-form candidates",()=>{
    const w={...entry("phone","「電話を～」かける","かける","gọi điện thoại"),dictionaryForm:"かける"};
    const r=segmentWorkbookJapaneseText("時間をかけて準備した。",[w],[{surface:"かけ",reading:"かけ",start:3,lookupOnly:true,baseForm:"かける"}]);
    expect(r[1]).toMatchObject({text:"かけ",contextMeaning:"Dành, bỏ ra thời gian.",lookupWords:[{id:"phone"}]});
    expect(r.map(p=>p.text).join("")).toBe("時間をかけて準備した。");
  });
  it("does not expose hidden or needs-review entries",()=>{
    const w=entry("wrong","一日","いちにち","mùng một");
    const t=[{surface:"一日",reading:"いちにち",start:0}];
    expect(segmentWorkbookJapaneseText("一日",[{...w,isHidden:true},{...w,needsReview:true}],t)[0].lookupWords).toEqual([]);
  });
});

describe("general study lookup (not a workbook semantic audit)",()=>{
  const entry=(id:string,surface:string,reading:string)=>({...readableWord(id,surface,reading,"noun"),meaningVi:id});
  it("retains alternatives regardless of input order and suppresses ambiguous ruby",()=>{
    const a=entry("date","一日","ついたち"),b=entry("duration","一日","いちにち");
    for(const ws of [[a,b],[b,a]]){
      const p=segmentStudyJapaneseText("一日だけ休みます。",ws)[0];
      expect(p.lookupWords?.map(w=>w.id)).toEqual(["date","duration"]);
      expect(p.word).toBeNull();expect(p.reading).toBeUndefined();expect(p.contextMeaning).toBeUndefined();
    }
  });
  it("retains multiple senses with the same reading; positioned reading filters incompatible entries",()=>{
    const a=entry("a","一日","いちにち"),b=entry("b","一日","いちにち"),c=entry("c","一日","ついたち");
    const p=segmentStudyJapaneseText("一日休みます。",[c,b,a],[{surface:"一日",reading:"いちにち",start:0}])[0];
    expect(p.lookupWords?.map(w=>w.id)).toEqual(["a","b"]);
    expect(p.word).toBeNull();expect(p.reading).toBe("いちにち");expect(p.contextMeaning).toBeUndefined();
  });
  it("anchors unique legacy tokens but never reuses a positionless reading on repeated surfaces",()=>{
    const a=entry("date","一日","ついたち");
    expect(segmentStudyJapaneseText("一日だけ休む。",[],[{surface:"一日",reading:"いちにち"}])[0].reading).toBe("いちにち");
    const p=segmentStudyJapaneseText("一日。一日。",[a],[{surface:"一日",reading:"いちにち"}]);
    expect(p.filter(x=>x.text==="一日").map(x=>x.reading)).toEqual([undefined,undefined]);
  });
  it("rejects conflicting overlapping positions and keeps all original text",()=>{
    const s="東京駅";const a=entry("station",s,"とうきょうえき");
    const p=segmentStudyJapaneseText(s,[a],[{surface:"東京",reading:"とうきょう",start:0},{surface:s,reading:"とうきょうえき",start:0}]);
    expect(p.map(x=>x.text).join("")).toBe(s);expect(p.every(x=>!x.reading)).toBe(true);
  });
  it("keeps explicit source boundaries, excludes hidden/review items and does not guess kana substrings",()=>{
    const a=entry("long","東京駅","とうきょうえき"),b=entry("hidden","東京","とうきょう"),c=entry("review","東京","とうきょう"),d=entry("mashi","まし","まし");
    const s="東京駅。出しました。";
    const p=segmentStudyJapaneseText(s,[a,{...b,isHidden:true},{...c,needsReview:true},d],[{surface:"東京",reading:"とうきょう",start:0},{surface:"駅",reading:"えき",start:2}]);
    expect(p.map(x=>x.text).join("")).toBe(s);
    expect(p.slice(0,2).map(x=>[x.text,x.reading,x.lookupWords])).toEqual([["東京","とうきょう",[]],["駅","えき",[]]]);
    expect(p.some(x=>x.lookupWords?.some(w=>w.id==="mashi"))).toBe(false);
  });
  it("accepts compatible inflected candidates and preserves kana source tokens without ruby",()=>{
    const a={...readableWord("verb","書く","かく","verb","godan"),meaningVi:"viết"};
    const b=entry("kana","する","する");
    const p=segmentStudyJapaneseText("書きます。する。",[a,b],[{surface:"書き",reading:"かき",start:0},{surface:"する",reading:"する",start:5,lookupOnly:true}]);
    expect(p[0].lookupWords?.map(w=>w.id)).toEqual(["verb"]);
    expect(p.find(x=>x.text==="する")).toMatchObject({lookupReading:"する",lookupWords:[{id:"kana"}]});
    expect(p.find(x=>x.text==="する")?.reading).toBeUndefined();
  });
});

describe("study lookup release safeguards",()=>{
  it("selects N1 dictionary entries in N1 examples and preserves verified ruby", () => {
    const verified = {...readableWord("n1", "利便性", "りべんせい", "noun"), jlpt: "N1" as const, meaningVi: "tính thuận tiện"};
    const incompatible = {...verified, id: "different-reading", reading: "りべんしょう"};
    const words = [verified, incompatible];
    const stored = [{ surface: "利便性", reading: "りべんせい", start: 0 }];
    expect(segmentStudyJapaneseText("利便性", words, stored, true)[0]).toMatchObject({
      reading: "りべんせい",
      lookupWords: [{ id: "n1" }],
    });
    expect(segmentStudyJapaneseText("利便性", words, stored)[0].lookupWords).toEqual([]);
    const pending = segmentStudyJapaneseText("利便性", [verified], [], true)[0];
    expect(pending.lookupWords).toEqual([verified]);
    expect(pending.reading).toBeUndefined();
    expect(pending.contextMeaning).toBeUndefined();
  });
  it("supports a complete kana answer without guessing kana substrings or adding ruby",()=>{
    const w={...readableWord("kana","する","する","verb"),meaningVi:"làm"};
    const p=segmentStudyJapaneseText("する",[w]);
    expect(p[0].lookupWords?.map(x=>x.id)).toEqual(["kana"]);
    expect(p[0].reading).toBeUndefined();
    expect(segmentStudyJapaneseText("何をする。",[w]).some(x=>x.lookupWords?.length)).toBe(false);
  });
  it("rejects non-kana stored reading and keeps dictionary meaning as reference",()=>{
    const w={...readableWord("invalid","東京","Tokyo","noun"),meaningVi:"Tokyo"};
    const p=segmentStudyJapaneseText("東京",[w]);
    expect(p[0].reading).toBeUndefined();
    expect(p[0].lookupWords?.map(x=>x.id)).toEqual(["invalid"]);
    expect(p[0].contextMeaning).toBeUndefined();
  });
});

describe("unpositioned adjacent kanji boundary",()=>{
  it("does not assume a boundary inside an unknown Kanji run; a positioned token can prove it",()=>{
    const a={...readableWord("date","一日","ついたち","noun"),meaningVi:"mùng một"};
    const b={...readableWord("duration","一日","いちにち","noun"),meaningVi:"một ngày"};
    const words=[a,b];
    for(const text of ["一日中","一日休む。"]){
      const plain=segmentStudyJapaneseText(text,words,[{surface:"一日",reading:"いちにち"}]);
      expect(plain.map(p=>p.text).join("")).toBe(text);
      expect(plain.some(p=>p.lookupWords?.length||p.reading)).toBe(false);
    }
    const positioned=segmentStudyJapaneseText("一日休む。",words,[{surface:"一日",reading:"いちにち",start:0}]);
    expect(positioned[0]).toMatchObject({text:"一日",reading:"いちにち",lookupWords:[{id:"duration"}]});
  });
});

describe("N1 fixed workbook lookup isolation",()=>{
  it("includes N1 entries only with N1 workbook tokens and separates cached indices",()=>{
    const w={...readableWord("n1","利便性","りべんせい","noun"),jlpt:"N1" as const,meaningVi:"tính thuận tiện"};
    const words=[w];
    const plain=[{surface:"利便性",reading:"りべんせい",start:0}];
    const marked=plain.map(t=>({...t,workbookLevel:"N1" as const}));
    expect(segmentWorkbookJapaneseText("利便性",words,plain)[0].lookupWords).toEqual([]);
    expect(segmentWorkbookJapaneseText("利便性",words,marked)[0].lookupWords?.map(x=>x.id)).toEqual(["n1"]);
    expect(segmentWorkbookJapaneseText("利便性",words,plain)[0].lookupWords).toEqual([]);
    expect(segmentStudyJapaneseText("利便性",words,plain)[0].lookupWords).toEqual([]);
  });
});
