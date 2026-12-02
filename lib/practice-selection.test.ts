import {describe,it,expect} from "vitest";
import {practiceCount,selectPracticeItems,seededPracticeRandom} from "./practice-selection";
import {radicals} from "./radicals";
import {makeRadicalRound} from "./radical-practice";
import {radicalPrintSelection} from "./radical-print";
import {makeVerbRound,verbs} from "./foundation-verbs";
import {makePairRound,verbPairs} from "./foundation-pairs";
describe("practice selection",()=>{
  it("preserves ordered and short rounds without repeating or mutating",()=>{
    const items=[1,2,3,4,5,6]; expect(selectPracticeItems(items,5,"ordered")).toEqual([1,2,3,4,5]);
    expect(selectPracticeItems(items,10,"ordered")).toEqual(items);
    expect(practiceCount("all",0)).toBe(0);expect(selectPracticeItems([],5,"random")).toEqual([]);
    expect(items).toEqual([1,2,3,4,5,6]);
  });
  it("shuffles once with stable seed and keeps each item exactly once",()=>{
    const items=Array.from({length:214},(_,i)=>i);
    const a=selectPracticeItems(items,"all","random",seededPracticeRandom(7));
    expect(a).toEqual(selectPracticeItems(items,"all","random",seededPracticeRandom(7)));
    expect(new Set(a).size).toBe(214);expect(a).not.toEqual(items);
  });
  it("honors stroke filters and 5/10 limits",()=>{
    const one=radicals.filter(r=>r.strokes===1),two=radicals.filter(r=>r.strokes===2);
    expect(makeRadicalRound(one,()=>0.3,5,false).map(q=>q.radical.id)).toEqual(one.slice(0,5).map(r=>r.id));
    expect(makeRadicalRound(one,()=>0.3,10,false)).toHaveLength(6);
    const round=makeRadicalRound(two,()=>0.3,10,true);expect(round).toHaveLength(10);
    expect(round.every(q=>q.radical.strokes===2&&q.choices.length===4)).toBe(true);
  });
  it("prints the correct visible page with variable page size",()=>{
    expect(radicalPrintSelection(radicals,1,"visible",20,5).map(r=>r.id)).toEqual([6,7,8,9,10]);
    expect(radicalPrintSelection(radicals,42,"visible",10,5).map(r=>r.id)).toEqual([211,212,213,214]);
  });
  it("keeps ordered verb and pair rounds while randomizing answer choices",()=>{
    expect(makeVerbRound(verbs,["te"],()=>0.3,5,false).map(r=>r.verb.jp)).toEqual(verbs.slice(0,5).map(v=>v.jp));
    expect(makePairRound(verbPairs,()=>0.3,20,false).map(r=>r.pair.id)).toEqual(verbPairs.slice(0,20).map(p=>p.id));
  });
});
