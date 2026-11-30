import { describe, expect, it, vi } from "vitest";
import { validateWorkbookFurigana } from "./workbook-furigana";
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
      expect(onEnd).not.toHaveBeenCalled();
      expect(cancel).toHaveBeenCalledTimes(2);
    } finally {vi.unstubAllGlobals();}
  });
});
