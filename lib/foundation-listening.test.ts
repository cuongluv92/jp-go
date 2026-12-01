import {describe,it,expect} from "vitest";
import {listeningPairs,makeListeningRound} from "@/lib/foundation-listening";
describe("foundation listening",()=>{
 it("has thirty distinct kana pairs with Vietnamese meaning and explanation",()=>{expect(listeningPairs).toHaveLength(30);expect(new Set(listeningPairs.map(p=>p.a+"|"+p.b)).size).toBe(30);for(const p of listeningPairs){expect(p.a).not.toBe(p.b);expect([p.a,p.b,p.aVi,p.bVi,p.tip].every(Boolean)).toBe(true);}});
 it("preserves all pairs and independently selects either target",()=>{const a=makeListeningRound(()=>0);const b=makeListeningRound(()=>0.9);expect(a.map(r=>r.pair)).toEqual(listeningPairs);expect(a.every(r=>r.target===0)).toBe(true);expect(b.every(r=>r.target===1)).toBe(true);});
});
