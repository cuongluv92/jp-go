import {createElement} from "react";
import {createRequire} from "node:module";
import {describe,it,expect,vi} from "vitest";
import {FoundationListening} from "./foundation-listening";
import FoundationsPage from "@/app/foundations/page";
import {foundationDiagnostic} from "@/lib/foundations";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
vi.mock("next/link",()=>({default:({children,href}:{children:unknown;href:string})=>createElement("a",{href},children as never)}));
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const click=async(n:Node)=>act(async()=>{(n.props.onClick as ()=>void)();});
type MockUtterance={text:string;lang:string;voice:unknown;rate:number;onend?:()=>void;onerror?:()=>void};
describe("foundations listening interactions",()=>{
 it("requires completed audio, allows retry after cancel or error, and reveals feedback only after selection",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  let current:MockUtterance|undefined;const japanese={lang:"ja-JP",localService:true};
  let voices:unknown[]=[];
  const synth={getVoices:()=>voices,speak:vi.fn((u:MockUtterance)=>{current=u;}),cancel:vi.fn(()=>current?.onerror?.())};
  vi.stubGlobal("window",{speechSynthesis:synth});
  vi.stubGlobal("SpeechSynthesisUtterance",class{constructor(public text:string){}});
  const random=vi.spyOn(Math,"random").mockReturnValue(0);
  let view:ReturnType<typeof create>|undefined;
  try{
   await act(async()=>{view=create(createElement(FoundationListening,{onBack:vi.fn()}));});
   const button=(t:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===t)!;
   await click(button("Bắt đầu luyện nghe"));
   expect(button("きて").props.disabled).toBe(true);expect(JSON.stringify(view!.toJSON())).not.toContain("Tem thư");
   await click(button("▶ Nghe"));expect(synth.speak).not.toHaveBeenCalled();expect(label(view!.root.findByProps({role:"status"}))).toContain("Chưa tìm thấy giọng Nhật");
   voices=[japanese];await click(button("▶ Nghe"));expect(current?.text).toBe("きて");expect(button("きて").props.disabled).toBe(true);
   const old=current;await click(button("Dừng"));expect(button("きて").props.disabled).toBe(true);
   await act(async()=>old?.onend?.());expect(button("きて").props.disabled).toBe(true);
   await click(button("Nghe chậm"));expect(current?.rate).toBe(0.7);await act(async()=>current?.onerror?.());expect(button("きて").props.disabled).toBe(true);expect(button("▶ Nghe").props.disabled).toBe(false);
   await click(button("▶ Nghe"));await act(async()=>current?.onend?.());expect(button("きて").props.disabled).toBe(false);
   await click(button("きて"));expect(JSON.stringify(view!.toJSON())).toContain("Tem thư");expect(button("きて").props.disabled).toBe(true);
   expect(view!.root.findAllByType("p").some((n:Node)=>label(n).includes("Đúng 1"))).toBe(true);
   await click(button("▶ Nghe lại âm đúng"));expect(current?.text).toBe("きて");
   await click(button("Câu tiếp →"));expect(button("おばさん").props.disabled).toBe(true);expect(JSON.stringify(view!.toJSON())).not.toContain("Tem thư");
   await click(button("▶ Nghe"));const before=synth.cancel.mock.calls.length;await act(async()=>view!.unmount());view=undefined;expect(synth.cancel.mock.calls.length).toBeGreaterThan(before);
  }finally{if(view)await act(async()=>view!.unmount());random.mockRestore();vi.unstubAllGlobals();}
 });
 it("keeps diagnostic results when opening a recommended lesson and returning",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;
  try{
   await act(async()=>{view=create(createElement(FoundationsPage));});
   const button=(t:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===t)!;
   await click(button("05 · Kiểm tra nhanh & gợi ý ôn"));
   const first=foundationDiagnostic()[0];const radio=view!.root.findAllByType("input").filter((n:Node)=>n.props.type==="radio")[(first.question.answer+1)%first.question.choices.length];
   await act(async()=>{(radio.props.onChange as ()=>void)();});
   await click(button("Xem gợi ý ôn (1/"+foundationDiagnostic().length+")"));
   const recommendation="Ôn: "+first.lesson.title+" →";
   expect(button(recommendation)).toBeDefined();await click(button(recommendation));await click(button("← Mục lục ôn tập"));
   expect(button(recommendation)).toBeDefined();expect(button("Làm lại bài kiểm tra")).toBeDefined();
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
});
