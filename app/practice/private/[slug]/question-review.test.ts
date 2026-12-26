import { scopeRestoredListening, type IndexedListeningQuestion, type ListeningOrderQuestion } from "./restored-listening-order";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PaperFuriganaTokens } from "./paper-furigana";
import { QuestionReview, canRevealReview, availableReviewFields, dialogueRows, FuriganaText, N5Dialogue, FullDialogue, VocabularyNotes, isN4StudyPilot, n4ReviewSample, reviewOptionText } from "./question-review";
vi.mock("@/lib/supabase/client",()=>({createClient:()=>{throw new Error("Must not fetch on initial render");}}));
const props={paperId:"paper",index:4,part:"theory",submitted:false,listening:false,answer:1,options:["one","secret-answer"],available:{explanation:true,script:true,translation:true}};
describe("private question review",()=>{
 it("blocks all review controls in every unsubmitted mock part",()=>{
  for(const part of ["mock_vocab","mock_grammar_reading","mock_theory","mock_listening"]){
   expect(canRevealReview(part,false)).toBe(false);
   expect(renderToStaticMarkup(createElement(QuestionReview,{...props,part}))).toBe("");
   expect(canRevealReview(part,true)).toBe(true);
  }
 });
 it("renders collapsed controls without answer or requesting detail",()=>{
  const html=renderToStaticMarkup(createElement(QuestionReview,props));
  expect(html).toContain("Xem đáp án");expect(html).toContain("Xem giải thích");
  expect(html).not.toContain("secret-answer");expect(html).not.toContain("Xem lời thoại");
  expect(html).toContain('aria-expanded="false"');
 });
 it("only offers sourced detail, and script only for listening",()=>{
  expect(availableReviewFields(undefined,true)).toEqual([]);
  expect(availableReviewFields(props.available,true)).toEqual(["explanation","script","translation"]);
  expect(availableReviewFields(props.available,false)).toEqual(["explanation","translation"]);
 });
});

describe("N5 dialogue study",()=>{
 it("pairs only source lines whose speaker labels and line counts agree",()=>{
  expect(dialogueRows("女：こんにちは。\n男：はい。","Nữ: Xin chào.\nNam: Vâng.")).toEqual([
   {japanese:"女：こんにちは。",vietnamese:"Nữ: Xin chào."},{japanese:"男：はい。",vietnamese:"Nam: Vâng."}
  ]);
  expect(dialogueRows("女：こんにちは。\\n男：はい。","Nữ: Xin chào.\\nNam: Vâng.")).toHaveLength(2);
  expect(dialogueRows("女：こんにちは。\n男：はい。","Nam: Xin chào.\nNữ: Vâng.").every(row=>row.vietnamese===undefined)).toBe(true);
  expect(dialogueRows("女：こんにちは。\n男：はい。","Nữ: Xin chào.").every(row=>row.vietnamese===undefined)).toBe(true);
  expect(dialogueRows("こんにちは。","Xin chào.")).toEqual([{japanese:"こんにちは。"}]);
 });
 it("pairs short listening question options only when normalized option numbers match",()=>{
  expect(dialogueRows("この雑誌、誰のですか。\\n１．日本語のです。\\n２．五冊です。\\n３．わたしのです。","Tạp chí này của ai?\\n1. Bằng tiếng Nhật.\\n2. Năm cuốn.\\n3. Của tôi.")).toEqual([
   {japanese:"この雑誌、誰のですか。",vietnamese:"Tạp chí này của ai?"},
   {japanese:"１．日本語のです。",vietnamese:"1. Bằng tiếng Nhật."},
   {japanese:"２．五冊です。",vietnamese:"2. Năm cuốn."},
   {japanese:"３．わたしのです。",vietnamese:"3. Của tôi."}
  ]);
  expect(dialogueRows("この雑誌、誰のですか。\\n１．日本語のです。","Tạp chí này của ai?\\n2. Bằng tiếng Nhật.").every(row=>row.vietnamese===undefined)).toBe(true);
 });
 it("pairs a speaker-labelled listening question with numbered answer options",()=>{
  expect(dialogueRows("Ｆ：今日は何日ですか。\\nＭ：１．三日です。\\n２．３週間です。\\n３．３時です。","Nữ: Hôm nay ngày mấy?\\nNam: 1. Ngày mùng 3.\\n2. Ba tuần.\\n3. Ba giờ.")).toEqual([
   {japanese:"Ｆ：今日は何日ですか。",vietnamese:"Nữ: Hôm nay ngày mấy?"},
   {japanese:"Ｍ：１．三日です。",vietnamese:"Nam: 1. Ngày mùng 3."},
   {japanese:"２．３週間です。",vietnamese:"2. Ba tuần."},
   {japanese:"３．３時です。",vietnamese:"3. Ba giờ."}
  ]);
 });
 it("pairs Japanese full-width M/F speaker labels with Vietnamese Nam/Nữ",()=>{
  expect(dialogueRows("Ｍ：はい。\\nＦ：いいえ。","Nam: Vâng.\\nNữ: Không.")).toEqual([
   {japanese:"Ｍ：はい。",vietnamese:"Nam: Vâng."},
   {japanese:"Ｆ：いいえ。",vietnamese:"Nữ: Không."}
  ]);
 });
 it("keeps enhanced listening answers and scripts collapsed and mock locked",()=>{
  const listening={...props,listening:true,part:"listening",enhanced:true};
  const html=renderToStaticMarkup(createElement(QuestionReview,listening));
  expect(html).toContain("Xem lời thoại");
  expect(html).not.toContain("secret-answer");
  expect(html).not.toContain("Hiện tất cả");
  expect(renderToStaticMarkup(createElement(QuestionReview,{...listening,part:"mock_listening"}))).toBe("");
 });
});

describe("N5 structured study material",()=>{
 it("only exposes fields explicitly present in the private review projection",()=>{
  const available={explanation:true,script:true,translation:true,furigana:true,optionAnalysis:true,grammar:true,vocabulary:true};
  expect(availableReviewFields(available,false,true)).toEqual(["explanation","translation","optionAnalysis","grammar","vocabulary"]);
  expect(availableReviewFields(available,true,true)).toEqual(["explanation","script","translation","optionAnalysis","grammar","vocabulary"]);
  expect(availableReviewFields(undefined,false)).toEqual([]);
  expect(availableReviewFields(available,false)).toEqual(["explanation","translation"]);
  expect(availableReviewFields(available,true)).toEqual(["explanation","script","translation"]);
 });
 it("renders explicit furigana markers as ruby only when enabled",()=>{
  const marked="⟦学校|がっこう⟧へ行きます";
  const withKana=renderToStaticMarkup(createElement(FuriganaText,{value:marked,show:true}));
  const withoutKana=renderToStaticMarkup(createElement(FuriganaText,{value:marked,show:false}));
  expect(withKana).toContain("<ruby>学校<rt");
  expect(withKana).toContain("がっこう");
  expect(withoutKana).toContain("学校");
  expect(withoutKana).not.toContain("がっこう");
 });
 it("renders shared readings for plain question text when enabled", () => {
  const render = (show: boolean) => renderToStaticMarkup(createElement(PaperFuriganaTokens.Provider, {
   value: { "学校へ行く": [{ surface: "学校", reading: "がっこう", start: 0 }] },
  }, createElement(FuriganaText, { value: "学校へ行く", show })));
  expect(render(true)).toContain("<ruby>学校<rt");
  expect(render(false)).toBe("学校へ行く");
 });
 it("uses the same setting for reviewed dialogue without another furigana control", () => {
  const script = "女：⟦学校|がっこう⟧へ行きます。";
  const render = (showKana: boolean) => renderToStaticMarkup(createElement(FullDialogue, { script, showKana }));
  expect(render(true)).toContain("<ruby>学校<rt");
  expect(render(false)).not.toContain("がっこう");
  expect(render(true)).not.toContain("furigana");
 });
 it("keeps N5 transcript lines hidden and only offers line audio with verified timings and player",()=>{
  const transcript=[{japanese:"女：⟦学校|がっこう⟧へ行きます。",translation:"Nữ: Tôi đi đến trường.",furiganaText:"女：⟦学校|がっこう⟧へ行きます。",startMs:1000,endMs:2200}];
  const hidden=renderToStaticMarkup(createElement(N5Dialogue,{script:"",transcript}));
  expect(hidden).toContain("Dòng 1");
  expect(hidden).toContain("Hiện dịch");
  expect(hidden).not.toContain("Hiện furigana");
  expect(hidden).not.toContain("学校");
  expect(hidden).not.toContain("Nghe dòng");
  const playable=renderToStaticMarkup(createElement(N5Dialogue,{script:"",transcript,playSegment:()=>{}}));
  expect(playable).toContain("Nghe dòng");
  expect(playable).not.toContain("学校");
 });
});

describe("N4 July 2013 study pilot",()=>{
 it("limits enhanced review to precisely 15 source indices on this paper",()=>{
  expect(Array.from({length:98},(_,i)=>i).filter(i=>isN4StudyPilot("n4-2013-07",i))).toEqual([0,9,15,25,30,35,50,55,60,64,68,70,78,85,90]);
  expect(isN4StudyPilot("n4-2013-12",0)).toBe(false);
 });
 it("shows a collapsed pilot panel and preserves the mock lock",()=>{
  const p={...props,pilot:true,enhanced:true,available:{...props.available,optionAnalysis:true,vocabulary:true}};
  const html=renderToStaticMarkup(createElement(QuestionReview,p));
  expect(html).toContain("Bản mẫu học sâu");
  expect(html).toContain("Phân tích từng lựa chọn");
  expect(html).not.toContain("secret-answer");
  expect(renderToStaticMarkup(createElement(QuestionReview,{...p,part:"mock_theory"}))).toBe("");
 });
});

describe("N4 July 2013 sample layout", () => {
  it("uses seven existing pilot questions for the new layout", () => {
    expect(Array.from({ length: 98 }, (_, i) => i).filter(i => n4ReviewSample("n4-2013-07", i)))
      .toEqual([0, 15, 25, 30, 50, 60, 70]);
    expect(n4ReviewSample("n4-2013-12", 70)).toBeUndefined();
  });

  it("leaves answers behind one collapsed control", () => {
    const html = renderToStaticMarkup(createElement(QuestionReview, { ...props, sample: true }));
    expect(html).toContain("Đáp án và giải thích");
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain("secret-answer");
  });

  it("puts the complete bilingual conversation inside one disclosure with no playback controls", () => {
    const transcript = [
      { japanese: "女：どこへ行きますか。", translation: "Nữ: Bạn sẽ đi đâu?", startMs: 0, endMs: 1000 },
      { japanese: "男：学校へ行きます。", translation: "Nam: Tôi đến trường." },
    ];
    const html = renderToStaticMarkup(createElement(FullDialogue, { transcript }));
    expect(html.match(/<details[ >]/g)).toHaveLength(1);
    expect(html).toContain("Xem toàn bộ đoạn thoại");
    expect(html).toContain("女：どこへ行きますか。\n男：学校へ行きます。");
    expect(html).toContain("Nữ: Bạn sẽ đi đâu?\nNam: Tôi đến trường.");
    expect(html).not.toMatch(/<details[^>]+\sopen(?:[ =>])/);
    expect(html).not.toMatch(/<(?:audio|button)[ >]/);
  });
});

it("lists vocabulary inline and emphasizes only important headwords", () => {
 const html = renderToStaticMarkup(createElement(VocabularyNotes, {
  items: [{ term: "味", meaning: "vị", important: true }, { term: "匂い", meaning: "mùi", note: "Dùng cho mùi." }],
  showKana: false,
 }));
 expect(html).toContain('<strong lang="ja" class="text-accent">味</strong> (vị)');
 expect(html).toContain(', <span lang="ja">匂い</span> (mùi)');
 expect(html).toContain("Ví dụ và ghi chú từ vựng");
});


describe("opt-in structured private review", () => {
 it("uses the single collapsed sample layout only for a structured question", () => {
  const p={...props,enhanced:true,available:{...props.available,studyV2:true}};
  const html=renderToStaticMarkup(createElement(QuestionReview,p));
  expect(html).toContain("Đáp án và giải thích");
  expect(html).not.toContain("Xem lời thoại");
  expect(html).not.toContain("secret-answer");
  expect(renderToStaticMarkup(createElement(QuestionReview,{...p,part:"mock_theory"}))).toBe("");
 });
 it("retains existing review controls for non-upgraded questions", () => {
  expect(renderToStaticMarkup(createElement(QuestionReview,{...props,enhanced:true}))).toContain("Xem giải thích");
 });
});


it("resolves sourced audio-only options without replacing existing question choices", () => {
 const notes = [{index: 0, japanese: "三日です。"}, {index: 1, japanese: "三週間です。"}];
 expect(reviewOptionText(["1", "2", "3"], 0, notes)).toBe("三日です。");
 expect(reviewOptionText(["1", "2", "3"], 2, notes)).toBe("3");
 expect(reviewOptionText(["みっか", "ふつか"], 0, notes)).toBe("みっか");
 expect(reviewOptionText(["1", "2"], 1, [{index: 1, japanese: "  "}])).toBe("2");
});


describe("restored listening order and old attempts", () => {
  const items: IndexedListeningQuestion<ListeningOrderQuestion>[] = [
    { index: 68, question: { label: "問題1 · Câu 4" } },
    { index: 69, question: { label: "問題3 · Câu 1" } },
    { index: 74, question: { label: "問題4 · Câu 1" } },
    { index: 80, question: { label: "問題1 · Câu 5", introducedAt: "2026-12-01T00:00:00Z" } },
    { index: 83, question: { label: "問題2 · Câu 1", introducedAt: "2026-12-01T00:00:00Z" } },
  ];
  it("does not change the IDs or scope of a historical attempt", () => {
    expect(scopeRestoredListening(items,"2026-11-30T23:59:59Z").map(x=>x.index)).toEqual([68,69,74]);
    expect(items.map(x=>x.index)).toEqual([68,69,74,80,83]);
  });
  it("displays new questions in source order while preserving storage indices", () => {
    expect(scopeRestoredListening(items,"2026-12-01T00:00:00Z").map(x=>x.index)).toEqual([68,80,83,69,74]);
    expect(scopeRestoredListening(items).map(x=>x.index)).toEqual([68,80,83,69,74]);
  });
  it("does not introduce restored items into a run with an invalid date", () => {
    expect(scopeRestoredListening(items,"invalid").map(x=>x.index)).toEqual([68,69,74]);
    expect(scopeRestoredListening([...items,{index:88,question:{label:"問題2 · Câu 6",introducedAt:"invalid"}}]).some(x=>x.index===88)).toBe(false);
  });
});
