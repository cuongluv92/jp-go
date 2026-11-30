import { createElement } from "react";
import { createRequire } from "node:module";
import { describe,it,expect,vi } from "vitest";
import { SpeakingWorkshop } from "./speaking-workshop";
import { N5TranslationPractice } from "./n5-translation-practice";
import { n5TranslationLessons } from "@/lib/data/n5-translation-lessons";
import { TimedReadingPractice,remainingSeconds } from "./timed-reading-practice";
import { n5ReadingReviews } from "@/lib/data/n5-reading-reviews";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
vi.mock("@/lib/data/vocabulary-context",()=>({useVocabulary:()=>({words:[],toggleFavorite:vi.fn()})}));
vi.mock("next/link",()=>({default:({children,href}:{children:unknown;href:string})=>createElement("a",{href},children as never)}));
vi.mock("react-dom",async importOriginal=>({...await importOriginal<typeof import("react-dom")>(),createPortal:(children:unknown)=>children}));
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
const conversation={id:"test",number:1,turns:[{jp:"おはようございます。",vi:"Chào buổi sáng."},{jp:"今日もよろしくお願いします。",vi:"Hôm nay cũng mong được giúp đỡ."}]};
describe("advanced learning modes",()=>{
  it("role play hides own Japanese response until requested and advances to partner",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(SpeakingWorkshop,{conversation,tokens:{}}));});
      const button=(t:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===t)!;
      expect(JSON.stringify(view.toJSON())).toContain(conversation.turns[0].jp);
      await click(button("Đóng vai A/B"));
      expect(JSON.stringify(view.toJSON())).not.toContain(conversation.turns[0].jp);
      expect(JSON.stringify(view.toJSON())).toContain(conversation.turns[0].vi);
      await click(button("Hiện câu mẫu"));
      expect(JSON.stringify(view.toJSON())).toContain(conversation.turns[0].jp);
      await click(button("Lượt tiếp →"));
      expect(JSON.stringify(view.toJSON())).toContain(conversation.turns[1].jp);
      await click(button("Hoàn thành"));
      expect(JSON.stringify(view.toJSON())).toContain("Đã hoàn thành");
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
  it("timed reading hides all hints, submits partial answers and unlocks explanations",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    vi.stubGlobal("document",{addEventListener:vi.fn(),removeEventListener:vi.fn()});
    const review=n5ReadingReviews[0];let view:ReturnType<typeof create>;
    try{
      await act(async()=>{view=create(createElement(TimedReadingPractice,{review,tokens:{},level:"N5"}));});
      const button=(t:string)=>view.root.findAllByType("button").find((n:Node)=>label(n)===t)!;
      await click(button("Bắt đầu tính giờ"));
      const radios=view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio");
      expect(radios).toHaveLength(8);
      expect(view.root.findAllByProps({lang:"vi"}).some((n:Node)=>label(n)===review.translationVi)).toBe(false);
      expect(JSON.stringify(view.toJSON())).not.toContain(review.questions[0].choices[0].explanationVi);
      await act(async()=>{(radios[review.questions[0].correctIndex].props.onChange as ()=>void)();});
      await click(button("Nộp bài (1/2)"));
      expect(label(view.root.findByProps({role:"status"}))).toContain("1/2 đúng");
      expect(view.root.findAllByProps({lang:"vi"}).some((n:Node)=>label(n)===review.translationVi)).toBe(true);
      expect(JSON.stringify(view.toJSON())).toContain(review.questions[0].choices[0].explanationVi);
      expect(view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio")).toHaveLength(0);
      await click(button("Làm lại"));
      expect(view.root.findAllByProps({lang:"vi"}).some((n:Node)=>label(n)===review.translationVi)).toBe(false);
      await act(async()=>view.unmount());
    }finally{vi.unstubAllGlobals();}
  });
  it("auto submits expired attempt using wall clock even if background ticks were throttled",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    vi.stubGlobal("document",{addEventListener:vi.fn(),removeEventListener:vi.fn()});
    vi.useFakeTimers();vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const review=n5ReadingReviews[0];let view:ReturnType<typeof create>;
    try{
      expect(remainingSeconds(2000,1001)).toBe(1);expect(remainingSeconds(2000,2001)).toBe(0);
      await act(async()=>{view=create(createElement(TimedReadingPractice,{review,tokens:{},level:"N5"}));});
      const button=view.root.findAllByType("button").find((n:Node)=>label(n)==="Bắt đầu tính giờ")!;
      await click(button);
      vi.setSystemTime(new Date("2026-01-01T00:05:01Z"));
      await act(async()=>{vi.advanceTimersByTime(250);});
      expect(label(view.root.findByProps({role:"status"}))).toContain("0/2 đúng");
      expect(view.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio")).toHaveLength(0);
      await act(async()=>view.unmount());
    }finally{vi.useRealTimers();vi.unstubAllGlobals();}
  });
});


describe("timed workbook isolation",()=>{
  it("removes the A4 answer portal and workbook hints until exiting the timed exercise",async()=>{
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
    vi.stubGlobal("document",{body:{},addEventListener:vi.fn(),removeEventListener:vi.fn()});
    vi.stubGlobal("fetch",vi.fn(()=>Promise.reject(new Error("offline fixture"))));
    let view:ReturnType<typeof create>|undefined;
    try{
      await act(async()=>{view=create(createElement(N5TranslationPractice,{lesson:n5TranslationLessons[4],level:"N5",workbook:true}));});
      const button=(t:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===t);
      expect(button("In A4 / Lưu PDF")).toBeDefined();
      expect(view!.root.findAllByProps({id:"n5-print-root"})).toHaveLength(1);
      await click(button("Thi thử tính giờ")!);
      expect(button("In A4 / Lưu PDF")).toBeUndefined();
      expect(button("Hiện đáp án tham khảo")).toBeUndefined();
      expect(view!.root.findAllByProps({id:"n5-print-root"})).toHaveLength(0);
      expect(button("Bắt đầu tính giờ")).toBeDefined();
      await click(button("Bắt đầu tính giờ")!);
      expect(view!.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio")).toHaveLength(8);
      await click(button("Đọc hiểu luyện tập")!);
      expect(button("In A4 / Lưu PDF")).toBeDefined();
      expect(view!.root.findAllByProps({id:"n5-print-root"})).toHaveLength(1);
    }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
  });
});
