import {describe,it,expect} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {FoundationPrint} from "@/components/foundation-print";
import {FoundationBookPrint} from "@/components/foundation-book";
import {hasRealVisual} from "./foundation-real-visual";
import {hasGrammarVisual} from "./foundation-grammar-visual";
import {foundationGroups,foundationLessons,foundationDiagnostic,diagnosticResults} from "@/lib/foundations";
describe("foundation curriculum",()=>{
 it("has unique lessons, usable examples and one unambiguous answer per question",()=>{
  expect(new Set(foundationLessons.map(l=>l.id)).size).toBe(foundationLessons.length);
  for(const g of foundationGroups)expect(foundationLessons.some(l=>l.group===g.id)).toBe(true);
  for(const l of foundationLessons){expect(l.rules.length).toBeGreaterThan(1);expect(l.examples.length).toBeGreaterThan(2);expect(l.questions.length).toBe(l.group==="sound"||hasGrammarVisual(l)||hasRealVisual(l)?8:l.group==="kanji"?10:4);for(const x of l.examples)expect([x.jp,x.kana,x.vi,x.note].every(s=>s.trim())).toBe(true);for(const q of l.questions){expect(new Set(q.choices).size).toBe(q.choices.length);expect(q.choices[q.answer]).toBeTruthy();expect(q.why).toBeTruthy();}}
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
 it("prints all lesson questions, hides the key by default, and includes the key only when requested",()=>{for(const lesson of foundationLessons){const sheet=renderToStaticMarkup(createElement(FoundationPrint,{lesson}));const answerSheet=renderToStaticMarkup(createElement(FoundationPrint,{lesson,answers:true}));expect(sheet.match(/class="fp-question"/g)).toHaveLength(lesson.questions.length);expect(sheet).not.toContain("<strong>Đáp án:");expect(answerSheet.match(/<strong>Đáp án:/g)).toHaveLength(lesson.questions.length);}});
 it("has all diagnostic items, eight questions for sound and upgraded grammar, ten for Kanji and four for other lessons and no missing topic",()=>{expect(foundationLessons).toHaveLength(76);expect(foundationDiagnostic()).toHaveLength(76);expect(foundationLessons.flatMap(l=>l.questions)).toHaveLength(616);const items=foundationDiagnostic();const all=Object.fromEntries(items.map(x=>[x.lesson.id,x.question.answer]));expect(diagnosticResults(all).flatMap(r=>r.review)).toHaveLength(0);expect(diagnosticResults(all).flatMap(r=>r.unanswered)).toHaveLength(0);});
});

import {comparisonLessons} from "@/lib/foundation-comparison-lessons";
it("keeps comparison questions balanced without a repeated fixed answer pattern",()=>{const qs=comparisonLessons.flatMap(l=>l.questions);expect(qs).toHaveLength(128);const counts=[0,0,0];for(const q of qs){counts[q.answer]++;expect(q.choices).toHaveLength(3);}expect(Math.max(...counts)-Math.min(...counts)).toBeLessThanOrEqual(1);expect(new Set(comparisonLessons.map(l=>l.questions.map(q=>q.answer).join(","))).size).toBeGreaterThan(8);for(const l of comparisonLessons)expect(new Set(l.questions.map(q=>q.answer)).size).toBeGreaterThan(1);});

it("includes each new contrast lesson exactly once in the combined grammar and sound book",()=>{const html=renderToStaticMarkup(createElement(FoundationBookPrint,{selected:["grammar","sound"],answers:false}));for(const l of comparisonLessons){const marker=renderToStaticMarkup(createElement("h3",null,l.title," · ",l.term));expect(html.split(marker).length,"Missing or repeated printed comparison lesson "+l.id).toBe(2);}expect(html).not.toContain("<strong>Đáp án:");});

import {soundDetailIds} from "./foundation-sound-detail";
it("expands exactly thirteen pronunciation lessons with guided practice and complete printable content",()=>{const lessons=foundationLessons.filter(l=>l.group==="sound");expect(lessons).toHaveLength(13);expect(new Set(lessons.map(l=>l.id))).toEqual(new Set(soundDetailIds));for(const l of lessons){expect(l.rules.length).toBeGreaterThanOrEqual(6);expect(l.examples.length).toBeGreaterThanOrEqual(10);expect(l.questions).toHaveLength(8);expect(l.soundContrasts!.length).toBeGreaterThanOrEqual(2);expect(l.practiceSteps).toHaveLength(3);const html=renderToStaticMarkup(createElement(FoundationPrint,{lesson:l}));expect(html).toContain("Tự luyện");expect(html).toContain("Đối chiếu");}expect(lessons.flatMap(l=>l.questions)).toHaveLength(104);});
