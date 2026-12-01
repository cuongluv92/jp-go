import {createElement} from "react";
import {createRequire} from "node:module";
import {describe,it,expect,vi} from "vitest";
import {SentenceWorkshop} from "./foundation-sentence-workshop";
import {AnswerInk,InkPad} from "./ink-pad";
import {PitchWorkshop} from "./foundation-pitch";
import {FoundationBook} from "./foundation-book";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
describe("final foundation tools UI",()=>{
 it("orders chunks, allows removing a choice, accepts alternate order, and handles unmatched free writing without auto-penalty",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;const result=vi.fn();
  try{await act(async()=>{view=create(createElement(SentenceWorkshop,{onBack:vi.fn(),onResult:result}));});const btn=(s:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===s)!;
   expect(btn("Kiểm tra câu").props.disabled).toBe(true);await click(btn("毎朝"));await click(btn("毎朝"));await click(btn("コーヒーを"));await click(btn("毎朝"));await click(btn("飲みます"));await click(btn("Kiểm tra câu"));expect(result.mock.calls[0][0][0]).toMatchObject({id:"sentence:daily:order",correct:true});
   await click(btn("Tự tạo câu"));await act(async()=>view!.root.findByType("textarea").props.onChange({target:{value:"毎朝コーヒーを飲んでいます。"}}));await click(btn("Kiểm tra câu"));expect(result).toHaveBeenCalledTimes(1);await click(btn("Tự đánh giá: đúng"));expect(result).toHaveBeenCalledTimes(2);
   await act(async()=>view!.root.findByType("select").props.onChange({target:{value:"N2"}}));expect(JSON.stringify(view!.toJSON())).toContain("Ngay khi có kết quả");expect(JSON.stringify(view!.toJSON())).not.toContain("毎朝コーヒーを飲みます");
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
 it("toggles particle visibility and records only answered accent questions",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;const result=vi.fn();
  try{await act(async()=>{view=create(createElement(PitchWorkshop,{onBack:vi.fn(),onResult:result}));});const btn=(s:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===s)!;const nose=()=>view!.root.findAllByType("svg")[0].props["aria-label"];
   expect(nose()).toContain("が:cao");await act(async()=>view!.root.findByType("input").props.onChange({target:{checked:false}}));expect(nose()).not.toContain("が:");await click(btn("Luyện nhận dạng"));expect(nose()).toContain("が:cao");expect(btn("Chấm nhận dạng").props.disabled).toBe(true);await click(btn("平板型"));await click(btn("Chấm nhận dạng"));const items=result.mock.calls[0][0];expect(items.filter((x:{answered:boolean})=>x.answered)).toHaveLength(1);expect(items[0]).toMatchObject({id:"pitch:nose:kind",correct:true,answered:true});
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
 it("disables empty print selection and creates print command only after preparing a selection",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;const print=vi.fn();vi.stubGlobal("window",{print});
  try{await act(async()=>{view=create(createElement(FoundationBook,{onBack:vi.fn()}));});const btn=(s:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===s)!;await click(btn("Bỏ chọn"));expect(btn("Tạo bản in").props.disabled).toBe(true);await click(btn("Chọn tất cả"));expect(btn("Tạo bản in").props.disabled).toBe(false);await click(btn("Tạo bản in"));await click(btn("In A4 / Lưu PDF"));expect(print).toHaveBeenCalledTimes(1);await click(btn("Bỏ chọn"));expect(btn("In A4 / Lưu PDF")).toBeUndefined();
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
});

it("allows handwritten sentence self-review without typed text, then clears ink on retry",async()=>{vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;const result=vi.fn();try{await act(async()=>{view=create(createElement(SentenceWorkshop,{onBack:vi.fn(),onResult:result}));});const btn=(s:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===s)!;await click(btn("Tự tạo câu"));await click(btn("✎ Bảng viết tay"));expect(btn("Kiểm tra câu").props.disabled).toBe(true);await act(async()=>{view!.root.findByType(InkPad).props.onStrokeCountChange(5);});expect(btn("Kiểm tra câu").props.disabled).toBe(false);await click(btn("Kiểm tra câu"));expect(result).not.toHaveBeenCalled();expect(JSON.stringify(view!.toJSON())).toContain("Đối chiếu câu viết tay");await click(btn("Tự đánh giá: đúng"));expect(result).toHaveBeenCalledTimes(1);await click(btn("Làm lại"));expect(btn("Kiểm tra câu").props.disabled).toBe(true);expect(view!.root.findByType(AnswerInk)).toBeDefined();}finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}});
