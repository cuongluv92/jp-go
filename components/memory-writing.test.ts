import {createElement} from "react";
import {createRequire} from "node:module";
import {it,expect,vi} from "vitest";
import {MemoryWriting} from "./memory-writing";
import {InkPad} from "./ink-pad";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
it("hides answers until reveal, freezes ink, self grades, skips, and retries only wrong items",async()=>{vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);let view:ReturnType<typeof create>|undefined;try{
 await act(async()=>{view=create(createElement(MemoryWriting,{items:[{id:"a",answer:"猫",prompt:"mèo"},{id:"b",answer:"犬",prompt:"chó"}],onBack:vi.fn()}));});
 const btn=(s:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===s)!;
 const click=async(s:string)=>act(async()=>{(btn(s).props.onClick as ()=>void)();});
 const json=()=>JSON.stringify(view!.toJSON());
 await click("Theo thứ tự bài");expect(json()).not.toContain("猫");expect(btn("Đối chiếu đáp án").props.disabled).toBe(true);
 await act(async()=>{view!.root.findByType(InkPad).props.onStrokeCountChange(3);});expect(btn("Đối chiếu đáp án").props.disabled).toBe(false);
 await click("Đối chiếu đáp án");expect(json()).toContain("猫");expect(view!.root.findByType(InkPad).props.disabled).toBe(true);await click("Tôi viết đúng");await click("Câu tiếp theo →");expect(json()).not.toContain("犬");await click("Không nhớ / Xem mẫu");expect(json()).toContain("犬");await click("Xem kết quả");expect(label(view!.root.findByType("h3"))).toContain("1/2 đúng");expect(json()).toContain("犬 · cần ôn lại");await click("Luyện lại mục sai");expect(json()).toContain("chó");expect(json()).not.toContain("犬");expect(btn("Đối chiếu đáp án").props.disabled).toBe(true);
 }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
});
