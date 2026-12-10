import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { QuestionReview, canRevealReview, availableReviewFields, dialogueRows, FuriganaText, N5Dialogue } from "./question-review";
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
  expect(availableReviewFields(available,false,true)).toEqual(["explanation","translation","furigana","optionAnalysis","grammar","vocabulary"]);
  expect(availableReviewFields(available,true,true)).toEqual(["explanation","script","translation","furigana","optionAnalysis","grammar","vocabulary"]);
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
 it("keeps N5 transcript lines hidden and only offers line audio with verified timings and player",()=>{
  const transcript=[{japanese:"女：⟦学校|がっこう⟧へ行きます。",translation:"Nữ: Tôi đi đến trường.",furiganaText:"女：⟦学校|がっこう⟧へ行きます。",startMs:1000,endMs:2200}];
  const hidden=renderToStaticMarkup(createElement(N5Dialogue,{script:"",transcript}));
  expect(hidden).toContain("Dòng 1");
  expect(hidden).toContain("Hiện dịch");
  expect(hidden).toContain("Hiện furigana");
  expect(hidden).not.toContain("学校");
  expect(hidden).not.toContain("Nghe dòng");
  const playable=renderToStaticMarkup(createElement(N5Dialogue,{script:"",transcript,playSegment:()=>{}}));
  expect(playable).toContain("Nghe dòng");
  expect(playable).not.toContain("学校");
 });
});
