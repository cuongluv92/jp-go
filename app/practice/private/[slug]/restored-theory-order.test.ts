import { describe, expect, it } from "vitest";
import { scopeRestoredTheory } from "./restored-theory-order";
const cutoff="2026-12-13T00:00:00.000Z";
const missing=[5,12,17,31,59,66,67];
const original=Array.from({length:67},(_,i)=>i+1).filter(p=>!missing.includes(p)).map((p,index)=>({question:{sourcePosition:p},index}));
const additions=missing.map((p,i)=>({question:{sourcePosition:p,introducedAt:cutoff},index:60+i}));
const entries=[...original,...additions];
describe("history-safe restored theory",()=>{
  it("retains all old positions and indexes for historical runs",()=>expect(scopeRestoredTheory(entries,"2026-12-12T23:59:59.999Z")).toEqual(original));
  it("orders new attempts by original source without changing saved indexes",()=>{const out=scopeRestoredTheory(entries,cutoff);expect(out.map(x=>x.question.sourcePosition)).toEqual(Array.from({length:67},(_,i)=>i+1));expect(out.find(x=>x.question.sourcePosition===5)?.index).toBe(60);expect(out.find(x=>x.question.sourcePosition===6)?.index).toBe(4);});
  it("includes the additions when no attempt exists",()=>expect(scopeRestoredTheory(entries)).toHaveLength(67));
  it("excludes additions for invalid timestamps",()=>expect(scopeRestoredTheory(entries,"invalid")).toEqual(original));
  it("keeps mock vocabulary subset isolated",()=>{const vocab=entries.filter(x=>x.question.sourcePosition<=35);expect(scopeRestoredTheory(vocab,cutoff)).toHaveLength(35);expect(scopeRestoredTheory(vocab,"2026-12-12T23:59:59.999Z")).toHaveLength(31);});
  it("preserves denominator and answer indexes of an old attempt",()=>{const responses=new Map([[4,1],[16,2]]);const old=scopeRestoredTheory(entries,"2026-12-12T23:59:59.999Z");expect(old.length).toBe(60);expect(old.filter(x=>responses.has(x.index)).map(x=>x.index)).toEqual([4,16]);});
  it("does not mutate its input",()=>{const before=JSON.stringify(entries);scopeRestoredTheory(entries,cutoff);expect(JSON.stringify(entries)).toBe(before);});
});
