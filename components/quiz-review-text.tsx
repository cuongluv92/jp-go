"use client";
import { JapaneseSentence } from "@/components/japanese-sentence";

/** Before grading preserve the original prompt, without reading or lookup hints. */
export function QuizReviewText({text,revealed,className=""}:{text:string;revealed:boolean;className?:string}){
  if(!revealed||!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text))
    return <p className={className}>{text}</p>;
  return <JapaneseSentence text={text} compact className={className}/>;
}
