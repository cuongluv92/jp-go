import {describe,it,expect} from "vitest";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {sentenceExercises,sentenceText,shuffledChunks,correctOrder,sentenceOptions} from "@/lib/foundation-sentences";
import {pitchWords,pitchPoints,pitchKind} from "@/lib/foundation-pitch";
import {FoundationBookPrint,bookSections} from "@/components/foundation-book";
import {applyReview,type ReviewItem} from "@/lib/foundation-review";
import {reviewDrills,scoreReviewDrill} from "@/lib/foundation-review-drill";
describe("sentence construction",()=>{
 it("has twelve original tasks per level, valid complete permutations and no prefilled answer",()=>{expect(sentenceExercises).toHaveLength(48);expect(new Set(sentenceExercises.map(e=>e.id)).size).toBe(48);for(const level of ["N5","N4","N3","N2"])expect(sentenceExercises.filter(e=>e.level===level)).toHaveLength(12);for(const e of sentenceExercises){for(const order of e.orders){expect([...order].sort((a,b)=>a-b)).toEqual(e.chunks.map((_,i)=>i));expect(correctOrder(e,order)).toBe(true);}expect(correctOrder(e,shuffledChunks(e,()=>.9))).toBe(false);expect(sentenceText(e)).toBe(e.chunks.join("")+"。");expect(sentenceOptions(e)).toHaveLength(e.orders.length);}});
});
describe("standard Tokyo pitch",()=>{
 it("shows the difference between nose and flower with particle, not without it",()=>{const nose=pitchWords.find(w=>w.id==="nose")!,flower=pitchWords.find(w=>w.id==="flower")!,chop=pitchWords.find(w=>w.id==="chopsticks")!;expect(pitchPoints(nose,false).map(p=>p.high)).toEqual([false,true]);expect(pitchPoints(flower,false).map(p=>p.high)).toEqual([false,true]);expect(pitchPoints(nose).map(p=>p.high)).toEqual([false,true,true]);expect(pitchPoints(flower).map(p=>p.high)).toEqual([false,true,false]);expect(pitchPoints(chop).map(p=>p.high)).toEqual([true,false,false]);expect(pitchKind(flower)).toBe("尾高型");expect(pitchKind(nose)).toBe("平板型");expect(pitchKind(chop)).toBe("頭高型");expect(pitchKind(pitchWords.find(w=>w.id==="lake")!)).toBe("中高型");});
});
describe("aggregate print",()=>{
 it("selects only requested chapters and hides exercise answers by default",()=>{const plain=renderToStaticMarkup(createElement(FoundationBookPrint,{selected:["sentences"]}));expect(plain).toContain("Luyện tạo câu");expect(plain).not.toContain("Đáp án mẫu:");expect(plain).not.toContain("100 cặp tự/tha");const key=renderToStaticMarkup(createElement(FoundationBookPrint,{selected:["sentences"],answers:true}));expect(key.match(/Đáp án mẫu:/g)).toHaveLength(48);});
 it("renders all nine sections with actual current data",()=>{const html=renderToStaticMarkup(createElement(FoundationBookPrint,{selected:bookSections.map(s=>s.id),answers:true}));expect(html.match(/class="fb-section"/g)).toHaveLength(9);expect(html).toContain("100. 重なる");expect(html).toContain("勉強できる");expect(html).toContain("住民票");expect(html).toContain("Đáp án:");});
});
it("reconstructs sentence and pitch mistakes for targeted review",()=>{const base={title:"ôn",prompt:"",answer:"",route:"sentences",correct:false,answered:true};const st=applyReview({},[{...base,id:"sentence:daily:order"},{...base,id:"pitch:flower:kind",route:"pitch"}]);const d=reviewDrills(st);expect(d).toHaveLength(2);expect(scoreReviewDrill(d.find(x=>x.id.startsWith("sentence"))!,"毎朝コーヒーを飲みます").correct).toBe(true);expect(scoreReviewDrill(d.find(x=>x.id.startsWith("pitch"))!,"尾高型").correct).toBe(true);});

it("retains the original pitch IDs and all eleven source-checked additions",()=>{expect(pitchWords).toHaveLength(17);expect(new Set(pitchWords.map(w=>w.id)).size).toBe(17);expect(pitchWords.filter(w=>w.source==="kanjium")).toHaveLength(11);for(const w of pitchWords){expect(w.drop).toBeGreaterThanOrEqual(0);expect(w.drop).toBeLessThanOrEqual(w.mora.length);}const rain=pitchWords.find(w=>w.id==="rain")!,candy=pitchWords.find(w=>w.id==="candy")!;expect(pitchPoints(rain).map(p=>p.high)).toEqual([true,false,false]);expect(pitchPoints(candy).map(p=>p.high)).toEqual([false,true,true]);});
