import {describe,it,expect,vi} from "vitest";
import {createRequire} from "node:module";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {checkWritingAnswer,kanaAnswer,writingPageOrientation,writingPrompts,sourceWritingGroups,writingPrintLayout,vocabularyWritingOptions,defaultWritingGroup,isWritingLevel,writingPrintBatch,resolveWritingDensity,writingPrintGroups,writingColumnWidths,writingBatchSizes} from "@/lib/vocabulary-writing";
import {VocabularyWritingSheet,VocabularyWritingPractice,writingSheetCss} from "@/components/vocabulary-writing-practice";
const {create,act}=createRequire(import.meta.url)("react-test-renderer");
type Node={children:unknown[];props:Record<string,unknown>};
const label=(n:Node):string=>n.children.map(c=>typeof c==="string"?c:label(c as Node)).join("");
const word={id:"1",word:"先生",reading:"せんせい",meaningVi:"giáo viên"};
describe("N5 vocabulary writing",()=>{
 it("requires correct spelling rather than kana in spelling mode",()=>{
  expect(checkWritingAnswer(word,"word","先生")).toBe(true);
  expect(checkWritingAnswer(word,"word","せんせい")).toBe(false);
  expect(checkWritingAnswer(word,"word","先 生")).toBe(true);
  expect(checkWritingAnswer({...word,word:"先生①"},"word","先生")).toBe(true);
 });
 it("accepts explicit variants and normalizes kana only for reading",()=>{
  expect(checkWritingAnswer({...word,word:"あの人（あの方）"},"word","あの方")).toBe(true);
  expect(checkWritingAnswer(word,"reading","センセイ")).toBe(true);
  expect(kanaAnswer("ｶﾞｯｺｳ")).toBe("がっこう");
  expect(checkWritingAnswer(word,"reading","せんせ")).toBe(false);
 });
 it("uses self assessment for Vietnamese and doesn't hide the distinction between tasks",()=>{
  expect(checkWritingAnswer(word,"meaningVi","thầy giáo")).toBeNull();
  expect(checkWritingAnswer(word,"meaningVi","")).toBe(false);
  expect(writingPrompts(word,"reading").map(p=>p.value)).not.toContain(word.reading);
  expect(writingPrompts(word,"word").map(p=>p.value)).not.toContain(word.word);
 });
 it("prints only selected columns and the requested blank cells",()=>{
  const props={words:[word,{...word,id:"2",word:"学生"}],lesson:1,visible:{word:false,reading:false,meaningVi:true},count:5};
  const html=renderToStaticMarkup(createElement(VocabularyWritingSheet,props));
  const plain=renderToStaticMarkup(createElement(VocabularyWritingSheet,{...props,showHeader:false,showNumber:false}));
  expect(plain).not.toContain("Họ tên");
  expect(plain).not.toContain("STT");
  expect(html).toContain("giáo viên");expect(html).not.toContain("先生");expect(html).not.toContain("せんせい");
  expect(html.match(/class="vw-blank"/g)).toHaveLength(10);
  expect(html).toContain("Lần 5");expect(writingPageOrientation(5)).toBe("landscape");
  const empty=renderToStaticMarkup(createElement(VocabularyWritingSheet,{...props,visible:{word:false,reading:false,meaningVi:false},count:2}));
  expect(empty).not.toContain("giáo viên");expect(empty.match(/class="vw-blank"/g)).toHaveLength(4);
  expect(writingPageOrientation(3)).toBe("portrait");
 });
});

describe("writing recall interaction",()=>{
 it("does not reveal kana-only answers even when hints are enabled",()=>{
   const kana={id:"2",word:"コーヒー",reading:"コーヒー",meaningVi:"cà phê"};
   expect(writingPrompts(kana,"word",true).map(p=>p.value)).toEqual(["cà phê"]);
   expect(writingPrompts(kana,"reading").map(p=>p.value)).toEqual(["cà phê"]);
   expect(writingPrompts(word,"word").map(p=>p.value)).toEqual(["giáo viên"]);
   expect(writingPrompts(word,"word",true).map(p=>p.value)).toContain("せんせい");
 });
 it("grades written recall and retries only the incorrect words",async()=>{
   vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT",true);
   let view:ReturnType<typeof create>|undefined;
   try{
     await act(async()=>{view=create(createElement(VocabularyWritingPractice,{words:[word,{id:"2",word:"学生",reading:"がくせい",meaningVi:"học sinh"}],lesson:1,onExit:vi.fn()}));});
     const button=(t:string)=>view!.root.findAllByType("button").find((n:Node)=>label(n)===t)!;
     const click=async(t:string)=>act(async()=>{(button(t).props.onClick as ()=>void)();});
     await click("Luyện nhập");
     expect(JSON.stringify(view!.toJSON())).not.toContain("先生");
     const enter=async(value:string)=>act(async()=>{(view!.root.findByProps({"aria-label":"Nhập đáp án"}).props.onChange as (e:unknown)=>void)({target:{value}});});
     const submit=async()=>act(async()=>{(view!.root.findByType("form").props.onSubmit as (e:unknown)=>void)({preventDefault:()=>{}});});
     await enter("先生");await submit();expect(label(view!.root.findByProps({role:"status"}))).toBe("Chính xác");
     await click("Từ tiếp theo →");await enter("がくせい");await submit();expect(label(view!.root.findByProps({role:"status"}))).toBe("Cần ôn lại");
     await click("Xem kết quả");expect(label(view!.root.findByProps({role:"status"}))).toBe("Kết quả: 1/2 đúng · 1 cần ôn");
     await click("Ôn lại từ sai");expect(JSON.stringify(view!.toJSON())).toContain("học sinh");expect(JSON.stringify(view!.toJSON())).not.toContain("giáo viên");
   }finally{if(view)await act(async()=>view!.unmount());vi.unstubAllGlobals();}
 });
});

describe("complete original lesson printing",()=>{
  it("preserves every word in an original lesson including words 21 and 38, and unassigned entries",()=>{
    const words=Array.from({length:38},(_,i)=>({...word,id:"one-"+i,word:"語"+(i+1),lessonNo:1}));
    const all=[...words,{...word,id:"two",lessonNo:2},{...word,id:"unassigned"}];
    const groups=sourceWritingGroups(all);
    expect(groups.map(g=>g.words.length)).toEqual([38,1,1]);
    expect(groups.flatMap(g=>g.words.map(w=>w.id))).toEqual(all.map(w=>w.id));
    const html=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words:groups[0].words,lesson:1,lessonLabel:groups[0].label,visible:{word:true,reading:true,meaningVi:true},count:3}));
    expect(html).toContain("Bài gốc 1");
    expect(html).toContain("38 từ");
    expect(html).toContain("語21");
    expect(html).toContain("語38");
    expect(html.match(/class="vw-blank"/g)).toHaveLength(38*3);
    expect(html.match(/<tr>/g)).toHaveLength(39);
    const twentyOne=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words:words.slice(0,21),lesson:1,visible:{word:true,reading:true,meaningVi:true},count:2}));
    expect(twentyOne.match(/<tr>/g)).toHaveLength(22);
    expect(twentyOne).toContain("語21");
  });
});

describe("compact A4 layout",()=>{
 it("uses portrait for long lessons and landscape for wider short ones, with manual override",()=>{
   expect(writingPrintLayout(3,21).orientation).toBe("portrait");
   expect(writingPrintLayout(5,21).orientation).toBe("landscape");
   expect(writingPrintLayout(5,38).orientation).toBe("portrait");
   expect(writingPrintLayout(3,38,"landscape").orientation).toBe("landscape");
 });
 it("fits the estimated printable height when possible and never shrinks below 6.2 mm",()=>{
   const normal=writingPrintLayout(3,21);
   const compact=writingPrintLayout(3,38);
   expect(normal.rowMm).toBe(9);
   expect(compact.rowMm*38+26).toBeLessThanOrEqual(281);
   expect(writingPrintLayout(5,21).rowMm*21+34).toBeLessThanOrEqual(194);
   expect(writingPrintLayout(3,80).rowMm).toBe(6.2);
   expect(writingPrintLayout(3,38,"auto","comfortable").rowMm).toBe(9);
   const css=writingSheetCss(3,38);
   expect(css).toContain("size:A4 portrait;margin:8mm");
   expect(css).toContain("display:table-header-group");
   expect(css).toContain("break-inside:avoid");
   expect(css).not.toContain("overflow:hidden");
 });
});

describe("N5–N2 shared vocabulary worksheets",()=>{
 it("includes every app lesson without dropping the final partial lesson, with or without source metadata",()=>{
  const all=Array.from({length:45},(_,i)=>({...word,id:String(i),lessonNo:i<21?26:undefined}));
  const options=vocabularyWritingOptions(all);
  expect(options.map(g=>g.id)).toEqual(["source-26","app-1","app-2","app-3"]);
  expect(options[0].words).toHaveLength(21);
  expect(options.filter(g=>g.id.startsWith("app-")).flatMap(g=>g.words.map(w=>w.id))).toEqual(all.map(w=>w.id));
  expect(defaultWritingGroup(options,1)).toBe("source-26");
  expect(defaultWritingGroup(options,3)).toBe("app-3");
  const noSource=vocabularyWritingOptions(all.map(({lessonNo,...w})=>w));
  expect(noSource.map(g=>g.words.length)).toEqual([20,20,5]);
  expect(defaultWritingGroup(noSource,2)).toBe("app-2");
 });
 it("includes every JLPT level and renders the selected level rather than hard-coded N5",()=>{
  for(const level of ["N5","N4","N3","N2","N1"] as const){
   expect(isWritingLevel(level)).toBe(true);
   const html=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words:[word],level,lesson:1,visible:{word:true,reading:true,meaningVi:true},count:3}));
   expect(html).toContain(level+" · Bài 1");
  }
  expect(isWritingLevel("N0")).toBe(false);
 });
});

describe("large-text 20-word A4 printing",()=>{
 it("fills portrait A4 with larger type and writable rows by default for 20 words",()=>{
  const old=writingPrintLayout(3,20);
  const fill=writingPrintLayout(3,20,"auto","auto");
  expect(fill.density).toBe("fill");
  expect(fill.rowMm).toBeGreaterThan(12);
  expect(fill.fontPt).toBeGreaterThan(old.fontPt);
  expect(fill.japanesePt).toBeGreaterThan(fill.fontPt);
  expect(fill.rowMm*20+26).toBeLessThanOrEqual(281);
  expect(resolveWritingDensity(21,"auto")).toBe("compact");
  expect(writingPrintLayout(5,20,"auto","fill").rowMm*20+34).toBeLessThanOrEqual(194);
 });
 it("partitions all 52 words into 20, 20, 12, with no duplicate or missing ids",()=>{
  const words=Array.from({length:52},(_,i)=>({...word,id:String(i)}));
  const parts=[0,1,2].map(i=>writingPrintBatch(words,i));
  expect(parts.map(p=>p.words.length)).toEqual([20,20,12]);
  expect(parts.flatMap(p=>p.words.map(w=>w.id))).toEqual(words.map(w=>w.id));
  expect(writingPrintBatch(words,null).words).toEqual(words);
  for (const size of writingBatchSizes) {
    const total = writingPrintBatch(words,0,size).total;
    const batches = Array.from({length: total}, (_, index) => writingPrintBatch(words,index,size));
    expect(batches.flatMap(batch=>batch.words)).toEqual(words);
    expect(batches[1].start).toBe(size);
  }
  const html=renderToStaticMarkup(createElement(VocabularyWritingSheet,{words:parts[2].words,lesson:1,visible:{word:true,reading:true,meaningVi:true},count:3,startNumber:41}));
  expect(html).toContain("<td>41</td>");expect(html).toContain("<td>52</td>");
 });
});


describe("continuous compact A4 worksheets",()=>{
 it("combines app lessons without omissions and can keep lessons separate",()=>{
  const words=Array.from({length:65},(_,i)=>({...word,id:String(i)}));
  const lessons=[0,20,40,60].map((n,i)=>({id:String(i),label:"Bài "+(i+1),words:words.slice(n,n+20)}));
  const merged=writingPrintGroups(lessons,30,true);
  expect(merged.map(g=>g.words.length)).toEqual([30,30,5]);
  expect(merged.map(g=>g.startNumber)).toEqual([1,31,61]);
  expect(merged.flatMap(g=>g.words)).toEqual(words);
  expect(writingPrintGroups(lessons,40,true).map(g=>g.words.length)).toEqual([40,25]);
  expect(writingPrintGroups(lessons,40,false).map(g=>g.words.length)).toEqual([20,20,20,5]);
 });
 it("gives short prompts less width and distributes spare space to writing",()=>{
  const vis={word:true,reading:false,meaningVi:false};
  const width=(words:typeof word[],count=1)=>writingColumnWidths(words,vis,count,97,9.5,9.5,true,40);
  const short=width([word]),long=width([{...word,word:"気分がとても悪くなりました"}]);
  expect(short.fields.word!).toBeLessThan(long.fields.word!);
  expect(short.write).toBeGreaterThan(60);
  expect(short.number+short.fields.word!+short.write).toBeCloseTo(97);
  expect(width([word],2).write).toBeCloseTo(short.write/2);
  const dense=writingColumnWidths([{...word,meaningVi:"rất nhiều chữ ".repeat(30)}],{word:true,reading:true,meaningVi:true},5,97,9.5,9.5,true,3000);
  expect(dense.number+Object.values(dense.fields).reduce((a,b)=>a+b,0)+dense.write*5).toBeCloseTo(97);
  expect(dense.write).toBeGreaterThan(7);
 });
});
