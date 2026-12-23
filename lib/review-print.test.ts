import {describe,it,expect} from "vitest";
import {reviewPages,shuffledReview} from "./review-print";
describe("review print",()=>{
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
