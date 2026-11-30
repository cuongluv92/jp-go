import { createElement } from "react";
import { createRequire } from "node:module";
import { describe, it, expect, vi } from "vitest";
import type { VocabWord } from "@/lib/types";
import { JapaneseSentence } from "./japanese-sentence";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
const fixture=vi.hoisted(()=>({words:[] as VocabWord[],favorite:vi.fn()}));
vi.mock("@/lib/data/vocabulary-context",()=>({useVocabulary:()=>({words:fixture.words,toggleFavorite:fixture.favorite})}));
vi.mock("next/link",()=>({default:({children,href}:{children:unknown;href:string})=>createElement("a",{href},children as never)}));
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const entry=(id:string,reading:string,meaningVi:string)=>({id,word:"一日",dictionaryForm:"一日",reading,meaningVi,partOfSpeech:"noun",progress:{isFavorite:false}} as VocabWord);
describe("workbook JapaneseSentence interactions",()=>{
  it("shows the meaning linked to the positioned reading, toggles ruby and closes the panel",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[entry("date","ついたち","Ngày mùng một"),entry("duration","いちにち","Một ngày")];
    let view:ReturnType<typeof create>;
    try {
      await act(async()=>{view=create(createElement(JapaneseSentence,{text:"一日休みます。",furiganaTokens:[{surface:"一日",reading:"いちにち",start:0}]}));});
      const button=(text:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===text);
      const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
      expect(view.root.findAllByType("rt").map((n:Node)=>label(n))).toEqual(["いちにち"]);
      await click(button("一日いちにち")!);
      expect(JSON.stringify(view.toJSON())).toContain("Một ngày");
      expect(JSON.stringify(view.toJSON())).not.toContain("Ngày mùng một");
      expect(view.root.findByType("a").props.href).toBe("/vocabulary/duration");
      await click(button("☆ Lưu từ")!);
      expect(fixture.favorite).toHaveBeenCalledWith("duration");
      await click(button("ふりがな")!);
      expect(view.root.findAllByType("rt")).toHaveLength(0);
      await click(button("✕")!);
      expect(view.root.findAllByType("a")).toHaveLength(0);
      await act(async()=>view.unmount());
    } finally {vi.unstubAllGlobals();}
  });
});
