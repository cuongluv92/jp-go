import {createElement} from "react";
import {createRequire} from "node:module";
import {describe,it,expect,vi} from "vitest";
import {useFoundationReview} from "@/lib/use-foundation-review";
import {applyReview,reviewStorageKey,type ReviewItem} from "@/lib/foundation-review";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
const {auth}=vi.hoisted(()=>({auth:{onAuthStateChange:vi.fn()}}));
vi.mock("@/lib/supabase/client",()=>({createClient:()=>({auth})}));
const item:ReviewItem={id:"verb:書く:te",title:"Chia thể",prompt:"書く→て",answer:"書いて",route:"verb-workshop",correct:false,answered:true};
describe("foundation review browser account isolation",()=>{
 it("loads only current account, saves separately, clears screen scope on switch and logout",async()=>{
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
  const data=new Map<string,string>([[reviewStorageKey("A"),JSON.stringify(applyReview({},[item],1))]]);
  vi.stubGlobal("window",{localStorage:{getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}});
  let listener:((event:string,session:{user:{id:string}}|null)=>void)|undefined;
  const unsubscribe=vi.fn();auth.onAuthStateChange.mockImplementation(cb=>{listener=cb;return {data:{subscription:{unsubscribe}}};});
  let current:ReturnType<typeof useFoundationReview>|undefined;let view:ReturnType<typeof create>|undefined;
  function Harness(){current=useFoundationReview();return createElement("div");}
  try{
   await act(async()=>{view=create(createElement(Harness));});
   await act(async()=>listener!("INITIAL_SESSION",{user:{id:"A"}}));expect(current!.scopeKey).toBe("account:A");expect(current!.state[item.id].wrong).toBe(1);
   await act(async()=>listener!("SIGNED_IN",{user:{id:"B"}}));expect(current!.scopeKey).toBe("account:B");expect(current!.state).toEqual({});
   await act(async()=>current!.record([{...item,correct:true}]));expect(JSON.parse(data.get(reviewStorageKey("B"))!)[item.id].pending).toBe(false);expect(JSON.parse(data.get(reviewStorageKey("A"))!)[item.id].pending).toBe(true);
   await act(async()=>listener!("SIGNED_OUT",null));expect(current!.scopeKey).toBe("session");expect(current!.state).toEqual({});
   await act(async()=>current!.record([{...item,id:"anonymous"}]));expect(data.size).toBe(2);
   await act(async()=>listener!("SIGNED_IN",{user:{id:"A"}}));expect(current!.state[item.id].pending).toBe(true);expect(current!.state.anonymous).toBeUndefined();
  }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();auth.onAuthStateChange.mockReset();}
  expect(unsubscribe).toHaveBeenCalledTimes(1);
 });
});
