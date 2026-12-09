import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { QuestionReview, canRevealReview, availableReviewFields } from "./question-review";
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
