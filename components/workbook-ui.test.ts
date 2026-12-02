import { createElement } from "react";
import { createRequire } from "node:module";
import { describe, it, expect, vi } from "vitest";
import type { VocabWord } from "@/lib/types";
import { JapaneseSentence } from "./japanese-sentence";
import { QuizRunner } from "./quiz-runner";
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

describe("workbook strict lookup panel",()=>{
  it("opens a checked meaning even without matching DB word and clears when sentence changes",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[entry("date","ついたち","Ngày mùng một")];
    let view:ReturnType<typeof create>;
    try{
      const props={text:"一日休みます。",workbookLookup:true,furiganaTokens:[{surface:"一日",reading:"いちにち",start:0}]};
      await act(async()=>{view=create(createElement(JapaneseSentence,props));});
      const btn=view.root.findAllByType("button").find((n:Node)=>label(n)==="一日いちにち")!;
      await act(async()=>{(btn.props.onClick as ()=>void)();});
      expect(JSON.stringify(view.toJSON())).toContain("Một ngày (không phải ngày mùng một)");
      expect(view.root.findAllByType("a")).toHaveLength(0);
      await act(async()=>{view.update(createElement(JapaneseSentence,{...props,text:"一日です。",furiganaTokens:[{surface:"一日",reading:"ついたち",start:0}]}));});
      expect(JSON.stringify(view.toJSON())).not.toContain("Nghĩa trong ngữ cảnh đã rà");
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
  it("shows same-reading alternatives as dictionary references, not a selected contextual sense",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[
      {...entry("a","する","làm"),word:"する",dictionaryForm:"する"},
      {...entry("b","する","có âm thanh"),word:"する",dictionaryForm:"する"},
    ];
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(JapaneseSentence,{text:"する。",workbookLookup:true,furiganaTokens:[{surface:"する",reading:"する",start:0,lookupOnly:true}]}));});
      const btn=view.root.findAllByType("button").find((n:Node)=>label(n)==="する")!;
      await act(async()=>{(btn.props.onClick as ()=>void)();});
      const json=JSON.stringify(view.toJSON());
      expect(json).toContain("Chưa xác minh nghĩa theo ngữ cảnh này");
      expect(json).toContain("làm");expect(json).toContain("có âm thanh");
      expect(view.root.findAllByType("a").map((n:Node)=>n.props.href)).toEqual(["/vocabulary/a","/vocabulary/b"]);
      expect(view.root.findAllByType("rt")).toHaveLength(0);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
});

describe("N5 lexical evidence panel",()=>{
  it("shows a checked lexical meaning without claiming occurrence-specific verification or a DB link",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[];
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(JapaneseSentence,{text:"東京",workbookLookup:true,furiganaTokens:[{surface:"東京",reading:"とうきょう",start:0,lessonMeaning:"Tokyo."}]}));});
      const btn=view.root.findAllByType("button").find((n:Node)=>label(n)==="東京とうきょう")!;
      await act(async()=>{(btn.props.onClick as ()=>void)();});
      const json=JSON.stringify(view.toJSON());
      expect(json).toContain("Nghĩa từ vựng N5 đã đối chiếu");
      expect(json).toContain("Tokyo.");
      expect(json).toContain("Chưa xác minh riêng nghĩa của lần xuất hiện này");
      expect(json).not.toContain("Nghĩa trong ngữ cảnh đã rà");
      expect(view.root.findAllByType("a")).toHaveLength(0);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
});

describe("general study lookup UI",()=>{
  it("shows all alternatives without pretending the priority entry is the right sense",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[entry("date","ついたち","Ngày mùng một"),entry("duration","いちにち","Một ngày")];
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(JapaneseSentence,{text:"一日だけ休みます。",priorityWordId:"duration"}));});
      expect(view.root.findAllByType("rt")).toHaveLength(0);
      const btn=view.root.findAllByType("button").find((n:Node)=>label(n)==="一日")!;
      await act(async()=>{(btn.props.onClick as ()=>void)();});
      const json=JSON.stringify(view.toJSON());
      expect(json).toContain("Ngày mùng một");expect(json).toContain("Một ngày");
      expect(json).toContain("Chưa xác minh nghĩa theo ngữ cảnh này");
      expect(view.root.findAllByType("a").map((n:Node)=>n.props.href)).toEqual(["/vocabulary/duration","/vocabulary/date"]);
      await act(async()=>{view.update(createElement(JapaneseSentence,{text:"一日です。",priorityWordId:"duration"}));});
      expect(view.root.findAllByType("a")).toHaveLength(0);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
  it("locks word buttons and clears open panels without losing source ruby",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[entry("duration","いちにち","Một ngày")];
    let view:ReturnType<typeof create>;
    try{
      const props={text:"一日休みます。",furiganaTokens:[{surface:"一日",reading:"いちにち",start:0}]};
      await act(async()=>{view=create(createElement(JapaneseSentence,props));});
      const btn=view.root.findAllByType("button").find((n:Node)=>label(n)==="一日いちにち")!;
      await act(async()=>{(btn.props.onClick as ()=>void)();});
      expect(view.root.findAllByType("a")).toHaveLength(1);
      await act(async()=>{view.update(createElement(JapaneseSentence,{...props,lookupEnabled:false}));});
      expect(view.root.findAllByType("a")).toHaveLength(0);
      expect(view.root.findAllByType("rt").map((n:Node)=>label(n))).toEqual(["いちにち"]);
      expect(view.root.findAllByType("button").some((n:Node)=>label(n)==="一日いちにち")).toBe(false);
      await act(async()=>{view.update(createElement(JapaneseSentence,props));});
      expect(view.root.findAllByType("a")).toHaveLength(0);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
});

describe("quiz lookup after grading only",()=>{
  it("keeps questions plain before answering and never grades again when opening meanings",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    fixture.words=[entry("duration","いちにち","Một ngày")];
    const onAnswer=vi.fn(),onFinish=vi.fn();
    const items=[{prompt:"一日休みます。",options:["一日","二日"],correctIndex:0},{prompt:"一日です。",options:["一日","二日"],correctIndex:0}];
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(QuizRunner,{items,onAnswer,onFinish}));});
      expect(view.root.findAllByType(JapaneseSentence)).toHaveLength(0);
      const btn=(value:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===value)!;
      await act(async()=>{(btn("一日").props.onClick as ()=>void)();});
      expect(onAnswer).toHaveBeenCalledTimes(1);
      expect(view.root.findAllByType(JapaneseSentence).length).toBeGreaterThan(0);
      await act(async()=>{(btn("一日いちにち").props.onClick as ()=>void)();});
      expect(JSON.stringify(view.toJSON())).toContain("Một ngày");
      expect(onAnswer).toHaveBeenCalledTimes(1);
      await act(async()=>{(btn("Câu tiếp theo →").props.onClick as ()=>void)();});
      expect(view.root.findAllByType(JapaneseSentence)).toHaveLength(0);
      expect(JSON.stringify(view.toJSON())).not.toContain("Một ngày");
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
});

it("waits until Japanese IME composition finishes before grading typed answers",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  const onAnswer=vi.fn();
  let view:ReturnType<typeof create>;
  try {
    await act(async()=>{view=create(createElement(QuizRunner,{items:[{prompt:"答え",answer:"学校"}],onAnswer,onFinish:vi.fn()}));});
    const input=view.root.findByProps({"aria-label":"Đáp án tiếng Nhật"});
    const form=view.root.findByType("form");
    await act(async()=>{input.props.onCompositionStart();input.props.onChange({target:{value:"学校"}});});
    await act(async()=>{form.props.onSubmit({preventDefault:vi.fn()});});
    expect(onAnswer).not.toHaveBeenCalled();
    await act(async()=>{input.props.onCompositionEnd();});
    await act(async()=>{form.props.onSubmit({preventDefault:vi.fn()});});
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith({prompt:"答え",answer:"学校"},true);
    await act(async()=>view.unmount());
  } finally { vi.unstubAllGlobals(); }
});
