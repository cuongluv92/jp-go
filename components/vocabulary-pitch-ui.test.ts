import {createElement} from "react";
import {createRequire} from "node:module";
import {describe,it,expect,vi} from "vitest";
import {VocabularyPitch,AccentDisplay} from "./vocabulary-pitch";
import {VocabularyWritingSheet} from "./vocabulary-writing-practice";
import {renderToStaticMarkup} from "react-dom/server";
import {accentKey,parseAccentShard,lookupAccent} from "@/lib/vocabulary-accent";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
describe("vocabulary pitch interaction",()=>{
 it("does not fetch before enabled, shows a real stair, toggles a following particle, and hides on request",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);const fetch=vi.fn(async()=>({ok:true,text:async()=>"箸\tはし\t1\n"}));vi.stubGlobal("fetch",fetch);let view:ReturnType<typeof create>|undefined;
  try{await act(async()=>{view=create(createElement(VocabularyPitch,{word:{word:"箸",reading:"はし"},defaultVisible:false}));});expect(fetch).not.toHaveBeenCalled();await act(async()=>view!.root.findByType("input").props.onChange({target:{checked:true}}));expect(fetch).toHaveBeenCalledTimes(1);expect(view!.root.findByType("svg").props["aria-label"]).toBe("は:cao し:thấp");await act(async()=>view!.root.findByType("select").props.onChange({target:{value:"が"}}));expect(view!.root.findByType("svg").props["aria-label"]).toContain("が:thấp");await act(async()=>view!.root.findByType("input").props.onChange({target:{checked:false}}));expect(view!.root.findAllByType("svg")).toHaveLength(0);
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
 it("does not expose accent in the writing sheet when reading is hidden",()=>{const w={id:"1",word:"橋",reading:"はし",meaningVi:"cầu"},match=lookupAccent(parseAccentShard("橋\tはし\t2"),w);const props={words:[w],lesson:1,count:3,accents:{[accentKey(w)]:match}};expect(renderToStaticMarkup(createElement(VocabularyWritingSheet,{...props,visible:{word:true,reading:true,meaningVi:true}}))).toContain("<svg");const hidden=renderToStaticMarkup(createElement(VocabularyWritingSheet,{...props,visible:{word:true,reading:false,meaningVi:true}}));expect(hidden).not.toContain("<svg");expect(hidden).not.toContain("はし");});
});
