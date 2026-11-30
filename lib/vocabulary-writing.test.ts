import {describe,it,expect} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {checkWritingAnswer,kanaAnswer,writingPageOrientation,writingPrompts} from "@/lib/vocabulary-writing";
import {VocabularyWritingSheet} from "@/components/vocabulary-writing-practice";
const word={id:"1",word:"先生",reading:"せんせい",meaningVi:"giáo viên"};
describe("N5 vocabulary writing",()=>{
 it("requires correct spelling rather than kana in spelling mode",()=>{
  expect(checkWritingAnswer(word,"word","先生")).toBe(true);
  expect(checkWritingAnswer(word,"word","せんせい")).toBe(false);
  expect(checkWritingAnswer(word,"word","先 生")).toBe(true);
  expect(checkWritingAnswer({...word,word:"先生①"},"word","先生")).toBe(true);
 });
 it("accepts explicit variants and normalizes kana only for reading",()=>{
  expect(checkWritingAnswer({...word,word:"あの人（あの方）"},"word","あの方")).toBe(true);
  expect(checkWritingAnswer(word,"reading","センセイ")).toBe(true);
  expect(kanaAnswer("ｶﾞｯｺｳ")).toBe("がっこう");
  expect(checkWritingAnswer(word,"reading","せんせ")).toBe(false);
 });
 it("uses self assessment for Vietnamese and doesn't hide the distinction between tasks",()=>{
  expect(checkWritingAnswer(word,"meaningVi","thầy giáo")).toBeNull();
  expect(checkWritingAnswer(word,"meaningVi","")).toBe(false);
  expect(writingPrompts(word,"reading").map(p=>p.value)).not.toContain(word.reading);
  expect(writingPrompts(word,"word").map(p=>p.value)).not.toContain(word.word);
 });
 it("prints only selected columns and the requested blank cells",()=>{
  const props={words:[word,{...word,id:"2",word:"学生"}],lesson:1,visible:{word:false,reading:false,meaningVi:true},count:5};
  const html=renderToStaticMarkup(createElement(VocabularyWritingSheet,props));
  expect(html).toContain("giáo viên");expect(html).not.toContain("先生");expect(html).not.toContain("せんせい");
  expect(html.match(/class="vw-blank"/g)).toHaveLength(10);
  expect(html).toContain("Lần 5");expect(writingPageOrientation(5)).toBe("landscape");
  const empty=renderToStaticMarkup(createElement(VocabularyWritingSheet,{...props,visible:{word:false,reading:false,meaningVi:false},count:2}));
  expect(empty).not.toContain("giáo viên");expect(empty.match(/class="vw-blank"/g)).toHaveLength(4);
  expect(writingPageOrientation(3)).toBe("portrait");
 });
});
