import {describe,it,expect} from "vitest";
import {reviewPages,shuffledReview,reviewGroupOrder} from "./review-print";
describe("review print",()=>{
 it("produces diverse random orders without changing the original pairs",()=>{
  const source=Array.from({length:12},(_,i)=>i);
  const orders=new Set(Array.from({length:100},(_,i)=>shuffledReview(source,Math.imul(i+1,2654435761)).join(",")));
  expect(orders.size).toBeGreaterThan(90);
 });
 it("randomizes the entire scope across groups only in all mode",()=>{
  const groups=[[1,2,3],[4,5,6],[],[7,8,9]];
  expect(reviewGroupOrder(groups,5,"page")).toEqual([undefined,undefined,undefined,undefined]);
  const all=reviewGroupOrder(groups,5,"all");
  expect(all.map(g=>g?.length)).toEqual([3,3,0,3]);
  expect(all.flat().sort((a,b)=>a!-b!)).toEqual(groups.flat());
  expect(all[0]?.some(n=>n>3)).toBe(true);
  expect(reviewGroupOrder(groups,5,"all")).toEqual(all);
 });
 it("keeps every paired item once and does not mutate the original",()=>{
  for(let n=0;n<100;n++){
   const source=Array.from({length:n},(_,i)=>({id:i,jp:String(i),vi:"meaning "+i}));
   for(let seed=1;seed<10;seed++){
    const shuffled=shuffledReview(source,seed);
    expect(shuffled).toHaveLength(n);
    expect(shuffled.slice().sort((a,b)=>a.id-b.id)).toEqual(source);
    expect(shuffledReview(source,seed)).toEqual(shuffled);
    if(n>1)expect(shuffled).not.toEqual(source);
   }
   expect(reviewPages(source,12).flat()).toEqual(source);
  }
 });
});

