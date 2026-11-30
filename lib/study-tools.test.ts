import { describe,it,expect } from "vitest";
import { studyWords } from "./study-tools";
import type { VocabWord } from "@/lib/types";
const word=(id:string,correct:number,wrong:number,favorite=false,extra:Partial<VocabWord>={})=>({id,word:id,reading:"かな",meaningVi:"Nghĩa "+id,jlpt:"N5",progress:{timesCorrect:correct,timesWrong:wrong,isFavorite:favorite},...extra} as VocabWord);
describe("study tools reuse existing progress",()=>{
  it("filters saved and weak words by level and excludes hidden/unreviewed items",()=>{
    const words=[word("a",1,2,true),word("b",4,3,false),word("c",0,0,true),word("d",0,10,true,{isHidden:true}),word("e",0,10,true,{needsReview:true}),word("f",0,10,true,{jlpt:"N4"})];
    expect(studyWords(words,"N5","favorite").map(w=>w.id)).toEqual(["a","c"]);
    expect(studyWords(words,"N5","weak").map(w=>w.id)).toEqual(["b","a"]);
    expect(studyWords(words,"N5","favorite","nghĩa C").map(w=>w.id)).toEqual(["c"]);
    expect(studyWords(words,"N4","weak").map(w=>w.id)).toEqual(["f"]);
    expect(words.map(w=>w.id)).toEqual(["a","b","c","d","e","f"]);
  });
});
