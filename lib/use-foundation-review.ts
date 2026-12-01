"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {createClient} from "@/lib/supabase/client";
import {applyReview,parseReview,reviewStorageKey,type ReviewItem,type ReviewState} from "@/lib/foundation-review";
export function useFoundationReview(){
 const [state,setState]=useState<ReviewState>({});const [scope,setScope]=useState<"session"|"device">("session");const [scopeKey,setScopeKey]=useState("session");
 const owner=useRef<string|null>(null);const records=useRef<ReviewState>({});
 useEffect(()=>{
  if(typeof window==="undefined")return;
  let live=true;
  const change=(id:string|null)=>{if(!live||owner.current===id)return;owner.current=id;let next:ReviewState={};let persistent=!!id;if(id){try{next=parseReview(window.localStorage.getItem(reviewStorageKey(id)));}catch{persistent=false;}}records.current=next;setState(next);setScope(persistent?"device":"session");setScopeKey(id?"account:"+id:"session");};
  try{const client=createClient();const {data:{subscription}}=client.auth.onAuthStateChange((_event,session)=>change(session?.user.id??null));return()=>{live=false;subscription.unsubscribe();};}catch{return()=>{live=false;};}
 },[]);
 const record=useCallback((items:readonly ReviewItem[])=>{const next=applyReview(records.current,items);records.current=next;setState(next);if(owner.current){try{window.localStorage.setItem(reviewStorageKey(owner.current),JSON.stringify(next));}catch{setScope("session");}}},[]);
 return {state,record,scope,scopeKey};
}
