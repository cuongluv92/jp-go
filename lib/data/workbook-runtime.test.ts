import { describe, expect, it, vi } from "vitest";
import { validateWorkbookFurigana, workbookRenderMatches, makeWorkbookFurigana } from "./workbook-furigana";
import { rubyParts } from "./n5-reading-text";
import { speakJapanese } from "@/lib/speech";
describe("workbook runtime safeguards",()=>{
  it("rejects missing answer keys, partial coverage, wrong offsets and overlaps",()=>{
    const valid={東京:[{surface:"東京",reading:"とうきょう",start:0}]};
    expect(validateWorkbookFurigana(valid,["東京"])).toBe(true);
    expect(validateWorkbookFurigana(valid,["東京","回答"])).toBe(false);
    expect(validateWorkbookFurigana({東京:[]},["東京"])).toBe(false);
    expect(validateWorkbookFurigana({東京:[{surface:"東京",reading:"*",start:0}]},["東京"])).toBe(false);
    expect(validateWorkbookFurigana({東京:[...valid.東京,...valid.東京]},["東京"])).toBe(false);
  });
  it("print ruby preserves text and rejects invalid tokens",()=>{
    const parts=rubyParts("東京駅。",[{surface:"東京",reading:"とうきょう",start:0},{surface:"京駅",reading:"きょうえき",start:1},{surface:"駅",reading:"*",start:2}]);
    expect(parts.map(p=>p.text).join("")).toBe("東京駅。");
    expect(parts.filter(p=>p.reading)).toEqual([{text:"東京",reading:"とうきょう",start:0}]);
  });
  it("ends the audio UI when speech synthesis is unsupported",()=>{
    const onEnd=vi.fn();
    speakJapanese("こんにちは",{onEnd});
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
  it("sets Japanese voice language and rate; ignores late events after stop",()=>{
    const onEnd=vi.fn(),onBoundary=vi.fn(),cancel=vi.fn();
    let utterance: {lang:string;rate:number;onend?:()=>void;onboundary?:(e:{charIndex:number;charLength:number})=>void}|undefined;
    const speak=vi.fn((u:typeof utterance)=>{utterance=u;});
    vi.stubGlobal("window",{speechSynthesis:{speak,cancel}});
    vi.stubGlobal("SpeechSynthesisUtterance",class {lang="";rate=1;constructor(public text:string){}});
    try {
      const stop=speakJapanese("日本語",{rate:0.7,onEnd,onBoundary});
      expect(utterance).toMatchObject({lang:"ja-JP",rate:0.7});
      utterance?.onboundary?.({charIndex:0,charLength:2});
      expect(onBoundary).toHaveBeenCalledWith(0,2);
      stop(); utterance?.onend?.();
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(cancel).toHaveBeenCalledTimes(1);
    } finally {vi.unstubAllGlobals();}
  });
  it("finishes the previous player and prevents a stale stop from cancelling the current player",()=>{
    const firstEnd=vi.fn(),secondEnd=vi.fn(),cancel=vi.fn(),speak=vi.fn();
    vi.stubGlobal("window",{speechSynthesis:{speak,cancel}});
    vi.stubGlobal("SpeechSynthesisUtterance",class {lang="";rate=1;constructor(public text:string){}});
    try {
      const stopFirst=speakJapanese("一人",{onEnd:firstEnd});
      const stopSecond=speakJapanese("二人",{onEnd:secondEnd});
      expect(firstEnd).toHaveBeenCalledTimes(1);
      expect(speak).toHaveBeenCalledTimes(2);
      expect(cancel).toHaveBeenCalledTimes(1);
      stopFirst();
      expect(cancel).toHaveBeenCalledTimes(1);
      expect(secondEnd).not.toHaveBeenCalled();
      stopSecond();
      expect(secondEnd).toHaveBeenCalledTimes(1);
      expect(cancel).toHaveBeenCalledTimes(2);
    } finally {vi.unstubAllGlobals();}
  });
  it("compares screen and print ruby at consecutive kanji boundaries",()=>{
    const tokens=[{surface:"東京",reading:"とうきょう",start:0},{surface:"駅",reading:"えき",start:2}];
    expect(workbookRenderMatches("東京駅。",tokens)).toBe(true);
    expect(workbookRenderMatches("東京駅。",[{...tokens[0],start:1}])).toBe(false);
  });
  it("fails the static release gate rather than serving missing kanji readings",()=>{
    expect(()=>makeWorkbookFurigana({tokenize:()=>[]} as never,["東京"],"N5")).toThrow("release gate failed");
  });
  it("renders the ideographic zero in room numbers consistently with print",()=>{
    expect(workbookRenderMatches("三〇五号室",[
      {surface:"三",reading:"さん",start:0},{surface:"〇",reading:"れい",start:1},{surface:"五",reading:"ご",start:2},{surface:"号室",reading:"ごうしつ",start:3},
    ])).toBe(true);
  });
});
