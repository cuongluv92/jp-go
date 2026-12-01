import {describe,it,expect} from "vitest";
import {applyReview,pendingReview,parseReview,reviewStorageKey,type ReviewItem} from "@/lib/foundation-review";
import {foundationScenes} from "@/lib/foundation-scenes";
const sample:ReviewItem={id:"lesson:verbs:0",title:"Động từ",prompt:"Chia thể",answer:"書いて",route:"verbs",correct:false,answered:true};
describe("foundation review",()=>{
 it("does not count blanks, accumulates actual wrong answers, clears pending only after correct",()=>{const first=applyReview({},[sample,{...sample,id:"blank",answered:false}],1);expect(pendingReview(first)).toHaveLength(1);expect(first.blank).toBeUndefined();const second=applyReview(first,[sample],2);expect(second[sample.id].wrong).toBe(2);const third=applyReview(second,[{...sample,correct:true}],3);expect(pendingReview(third)).toHaveLength(0);expect(third[sample.id].attempts).toBe(3);expect(third[sample.id].wrong).toBe(2);});
 it("rejects corrupt storage and separates account keys",()=>{expect(parseReview("no")).toEqual({});expect(parseReview('{"bad":{"attempts":1}}')).toEqual({});const state=applyReview({},[sample],1);expect(parseReview(JSON.stringify(state))).toEqual(state);expect(reviewStorageKey("a")).not.toBe(reviewStorageKey("b"));});
});
describe("practical dialogue",()=>{it("has complete turns in five distinct situations",()=>{expect(foundationScenes).toHaveLength(5);expect(new Set(foundationScenes.map(s=>s.id)).size).toBe(5);for(const s of foundationScenes){expect(s.turns.length).toBeGreaterThanOrEqual(6);expect(new Set(s.turns.map(t=>t.role)).size).toBe(2);for(const t of s.turns)expect([t.jp,t.kana,t.vi,t.tip].every(v=>v.trim())).toBe(true);}});});
