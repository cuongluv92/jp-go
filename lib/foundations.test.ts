import {describe,it,expect} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {FoundationPrint} from "@/app/foundations/page";
import {foundationGroups,foundationLessons,foundationDiagnostic,diagnosticResults} from "@/lib/foundations";
describe("foundation curriculum",()=>{
 it("has unique lessons, usable examples and one unambiguous answer per question",()=>{
  expect(new Set(foundationLessons.map(l=>l.id)).size).toBe(foundationLessons.length);
  for(const g of foundationGroups)expect(foundationLessons.some(l=>l.group===g.id)).toBe(true);
  for(const l of foundationLessons){expect(l.rules.length).toBeGreaterThan(1);expect(l.examples.length).toBeGreaterThan(2);expect(l.questions.length).toBe(4);for(const x of l.examples)expect([x.jp,x.kana,x.vi,x.note].every(s=>s.trim())).toBe(true);for(const q of l.questions){expect(new Set(q.choices).size).toBe(q.choices.length);expect(q.choices[q.answer]).toBeTruthy();expect(q.why).toBeTruthy();}}
 });
 it("separates unanswered from wrong and recommends only missed topics",()=>{
  const items=foundationDiagnostic();const first=items[0];const second=items[1];const results=diagnosticResults({[first.lesson.id]:first.question.answer,[second.lesson.id]:(second.question.answer+1)%second.question.choices.length});
  expect(results.flatMap(r=>r.review.map(l=>l.id))).toEqual([second.lesson.id]);expect(results.reduce((a,r)=>a+r.answered,0)).toBe(2);expect(results.flatMap(r=>r.unanswered)).toHaveLength(items.length-2);
 });
 it("keeps nasal assimilation distinct from kana and the two Japan readings",()=>{
  const nasal=foundationLessons.find(l=>l.id==="nasal")!;expect(nasal.examples.find(e=>e.jp==="新聞")?.kana).toBe("しんぶん");
  expect(foundationLessons.find(l=>l.id==="rendaku")?.examples.find(e=>e.jp==="日本")?.kana).toBe("にほん／にっぽん");
 });
});

describe("foundation print and diagnostic coverage",()=>{
 it("prints all lesson questions, hides the key by default, and includes the key only when requested",()=>{for(const lesson of foundationLessons){const sheet=renderToStaticMarkup(createElement(FoundationPrint,{lesson}));const answerSheet=renderToStaticMarkup(createElement(FoundationPrint,{lesson,answers:true}));expect(sheet.match(/class="fp-question"/g)).toHaveLength(4);expect(sheet).not.toContain("<strong>Đáp án:");expect(answerSheet.match(/<strong>Đáp án:/g)).toHaveLength(4);}});
 it("has thirty-six diagnostic items, four questions per lesson and no missing topic",()=>{expect(foundationLessons).toHaveLength(36);expect(foundationDiagnostic()).toHaveLength(36);expect(foundationLessons.flatMap(l=>l.questions)).toHaveLength(144);const items=foundationDiagnostic();const all=Object.fromEntries(items.map(x=>[x.lesson.id,x.question.answer]));expect(diagnosticResults(all).flatMap(r=>r.review)).toHaveLength(0);expect(diagnosticResults(all).flatMap(r=>r.unanswered)).toHaveLength(0);});
});
