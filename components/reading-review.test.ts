import { createElement,useState } from "react";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import { describe,it,expect,vi } from "vitest";
import { ReadingReview, PrintReview } from "./n5-translation-practice";
import { JapaneseSentence } from "./japanese-sentence";
import { n5ReadingReviews } from "@/lib/data/n5-reading-reviews";
import { n4ReadingReviews } from "@/lib/data/n4-reading-reviews";
import { n3ReadingReviews } from "@/lib/data/n3-reading-reviews";
import { n2ReadingReviews } from "@/lib/data/n2-reading-reviews";
import { isChoiceQuestion, type ReadingFormat, type ReadingReview as ReadingReviewData } from "@/lib/data/reading-review-types";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
vi.mock("@/lib/data/vocabulary-context",()=>({useVocabulary:()=>({words:[],toggleFavorite:vi.fn()})}));
vi.mock("next/link",()=>({default:({children,href}:{children:unknown;href:string})=>createElement("a",{href},children as never)}));
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const review=n5ReadingReviews[0];
function Fixture(){
  const [format,setFormat]=useState<ReadingFormat>("choice");
  return createElement(ReadingReview,{review,tokens:{},level:"N5",format,onFormatChange:setFormat});
}
describe("reading review interaction and print",()=>{
  it("hides solutions, submits two answers, scores, explains all options and resets",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(Fixture));});
      const button=(text:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===text)!;
      const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
      const radios=()=>view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      const select=async(n:number)=>act(async()=>{(radios()[n].props.onChange as ()=>void)();});
      expect(radios()).toHaveLength(8);
      expect(button("Kiểm tra đáp án").props.disabled).toBe(true);
      expect(JSON.stringify(view.toJSON())).not.toContain(review.questions[0].choices[0].explanationVi);
      await click(button("Hiện bản dịch đoạn văn"));
      expect(JSON.stringify(view.toJSON())).toContain(review.translationVi.slice(0,25));
      await select(review.questions[0].correctIndex);
      await select(4+(review.questions[1].correctIndex+1)%4);
      expect(button("Kiểm tra đáp án").props.disabled).toBe(false);
      await click(button("Kiểm tra đáp án"));
      expect(label(view.root.findByProps({role:"status"}))).toBe("Kết quả: 1/2 câu đúng");
      for(const q of review.questions) for(const c of q.choices) expect(JSON.stringify(view.toJSON())).toContain(c.explanationVi);
      await click(button("Làm lại"));
      expect(radios().every((n:Node)=>!n.props.checked)).toBe(true);
      expect(button("Kiểm tra đáp án").props.disabled).toBe(true);
      await click(button("Tự luận"));
      expect(view.root.findAllByType("textarea")).toHaveLength(2);
      await click(button("Hiện đáp án đọc hiểu"));
      expect(JSON.stringify(view.toJSON())).toContain(review.questions[0].choices[review.questions[0].correctIndex].explanationVi);
      await act(async()=>view.unmount());
    } finally{vi.unstubAllGlobals();}
  });
  it("prints questions without answer hints and answer sheets with all explanations",()=>{
    const props={review,tokens:{},level:"N5" as const,furigana:false,format:"choice" as const};
    const questions=renderToStaticMarkup(createElement(PrintReview,{...props,answers:false}));
    const answers=renderToStaticMarkup(createElement(PrintReview,{...props,answers:true}));
    for(const q of review.questions) for(const c of q.choices){
      expect(questions).toContain(c.jp);
      expect(questions).not.toContain(c.explanationVi);
      expect(answers).toContain(c.explanationVi);
    }
    expect(questions).not.toContain("Bản dịch tiếng Việt");
    expect(answers).toContain("Bản dịch tiếng Việt");
    expect(questions).not.toContain("✓");
    expect(answers).toContain("✓");
    const written=renderToStaticMarkup(createElement(PrintReview,{...props,format:"written",answers:false}));
    expect(written).toContain("n5-line");
    expect(written).not.toContain("n5-review-choice");
    const legacyReview: ReadingReviewData={...n2ReadingReviews[0],translationVi:undefined,questions:n2ReadingReviews[0].questions.map(({q,a})=>({q,a}))};
    const legacy=renderToStaticMarkup(createElement(PrintReview,{...props,review:legacyReview,level:"N2",answers:false}));
    expect(legacy).toContain("n5-line");
    expect(legacy).not.toContain("n5-review-choice");
  });
});

describe("N4 four-question review",()=>{
  it("scores all four answers and prints sixteen independent explanations",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    let view:ReturnType<typeof create>;
    const r=n4ReadingReviews[9];
    try{
      await act(async()=>{view=create(createElement(ReadingReview,{review:r,tokens:{},level:"N4",format:"choice",onFormatChange:vi.fn()}));});
      const radios=()=>view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      const button=(str:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===str)!;
      expect(radios()).toHaveLength(16);
      for(const [i,q] of r.questions.entries()){
        await act(async()=>{(radios()[i*4+q.correctIndex].props.onChange as ()=>void)();});
      }
      await act(async()=>{(button("Kiểm tra đáp án").props.onClick as ()=>void)();});
      expect(label(view.root.findByProps({role:"status"}))).toBe("Kết quả: 4/4 câu đúng");
      await act(async()=>view.unmount());
      const props={review:r,tokens:{},level:"N4" as const,furigana:false,format:"choice" as const};
      const exam=renderToStaticMarkup(createElement(PrintReview,{...props,answers:false}));
      const key=renderToStaticMarkup(createElement(PrintReview,{...props,answers:true}));
      for(const q of r.questions)for(const c of q.choices){
        expect(exam).toContain(c.jp);
        expect(exam).not.toContain(c.explanationVi);
        expect(key).toContain(c.explanationVi);
      }
    }finally{vi.unstubAllGlobals();}
  });
});

describe("N3 five-question review",()=>{
  it("scores five selections, displays all explanations and separates print exam from key",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    let view:ReturnType<typeof create>;
    const r=n3ReadingReviews[12];
    try{
      await act(async()=>{view=create(createElement(ReadingReview,{review:r,tokens:{},level:"N3",format:"choice",onFormatChange:vi.fn()}));});
      const radios=()=>view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      const button=(str:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===str)!;
      expect(radios()).toHaveLength(20);
      for(const [i,q] of r.questions.entries()){
        const option=i===0?(q.correctIndex+1)%4:q.correctIndex;
        await act(async()=>{(radios()[i*4+option].props.onChange as ()=>void)();});
      }
      await act(async()=>{(button("Kiểm tra đáp án").props.onClick as ()=>void)();});
      expect(label(view.root.findByProps({role:"status"}))).toBe("Kết quả: 4/5 câu đúng");
      for(const q of r.questions)for(const c of q.choices)expect(JSON.stringify(view.toJSON())).toContain(c.explanationVi);
      await act(async()=>view.unmount());
      const props={review:r,tokens:{},level:"N3" as const,furigana:false,format:"choice" as const};
      const exam=renderToStaticMarkup(createElement(PrintReview,{...props,answers:false}));
      const key=renderToStaticMarkup(createElement(PrintReview,{...props,answers:true}));
      for(const q of r.questions)for(const c of q.choices){
        expect(exam).toContain(c.jp);
        expect(exam).not.toContain(c.explanationVi);
        expect(key).toContain(c.explanationVi);
      }
    }finally{vi.unstubAllGlobals();}
  });
});

describe("N2 five-question review",()=>{
  it("scores five selections, displays all explanations and separates print exam from key",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    let view:ReturnType<typeof create>;
    const r: ReadingReviewData=n2ReadingReviews[0];
    const qs=r.questions.filter(isChoiceQuestion);
    expect(qs).toHaveLength(5);
    try{
      await act(async()=>{view=create(createElement(ReadingReview,{review:r,tokens:{},level:"N2",format:"choice",onFormatChange:vi.fn()}));});
      const radios=()=>view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      const button=(str:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===str)!;
      expect(radios()).toHaveLength(20);
      for(const [i,q] of qs.entries()){
        const option=i===0?(q.correctIndex+1)%4:q.correctIndex;
        await act(async()=>{(radios()[i*4+option].props.onChange as ()=>void)();});
      }
      await act(async()=>{(button("Kiểm tra đáp án").props.onClick as ()=>void)();});
      expect(label(view.root.findByProps({role:"status"}))).toBe("Kết quả: 4/5 câu đúng");
      for(const q of qs)for(const c of q.choices)expect(JSON.stringify(view.toJSON())).toContain(c.explanationVi);
      await act(async()=>view.unmount());
      const props={review:r,tokens:{},level:"N2" as const,furigana:false,format:"choice" as const};
      const exam=renderToStaticMarkup(createElement(PrintReview,{...props,answers:false}));
      const key=renderToStaticMarkup(createElement(PrintReview,{...props,answers:true}));
      for(const q of qs)for(const c of q.choices){
        expect(exam).toContain(c.jp);
        expect(exam).not.toContain(c.explanationVi);
        expect(key).toContain(c.explanationVi);
      }
    }finally{vi.unstubAllGlobals();}
  });
});

describe("assisted study and self-test lookup boundary",()=>{
  it("locks all question and passage lookup and translation until submission, then locks again on retry",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(Fixture));});
      const button=(text:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===text);
      const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
      const parts=()=>view.root.findAllByType(JapaneseSentence);
      await click(button("Hiện bản dịch đoạn văn")!);
      await click(button("Tự kiểm tra")!);
      expect(parts().length).toBeGreaterThan(0);
      expect(parts().every((n:Node)=>n.props.lookupEnabled===false)).toBe(true);
      expect(button("Hiện bản dịch đoạn văn")).toBeUndefined();
      expect(JSON.stringify(view.toJSON())).not.toContain(review.translationVi);
      const radios=view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      for(const [i,q] of review.questions.entries())await act(async()=>{(radios[i*4+q.correctIndex].props.onChange as ()=>void)();});
      await click(button("Kiểm tra đáp án")!);
      expect(parts().every((n:Node)=>n.props.lookupEnabled!==false)).toBe(true);
      expect(button("Hiện bản dịch đoạn văn")).toBeDefined();
      await click(button("Làm lại")!);
      expect(parts().every((n:Node)=>n.props.lookupEnabled===false)).toBe(true);
      await click(button("Tự luận")!);
      expect(parts().every((n:Node)=>n.props.lookupEnabled===false)).toBe(true);
      await click(button("Hiện đáp án đọc hiểu")!);
      expect(parts().every((n:Node)=>n.props.lookupEnabled!==false)).toBe(true);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
});
