"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { foundationEntries } from "@/lib/foundation-entry";
import { SentenceNotebook } from "@/components/sentence-notebook";
import { Suspense,useMemo,useRef,useState } from "react";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { studyLevels,studyWords,type StudyLevel } from "@/lib/study-tools";
import { ReviewFlashcardExercise } from "@/components/review-flashcard-exercise";
import { listWrongGrammarForUser,type GrammarRow } from "@/lib/data/grammar-service";
import { listWrongKanjiForUser,type KanjiRow } from "@/lib/data/kanji-service";
import { GrammarReviewSession } from "@/components/grammar-review-session";
import { KanjiReviewSession } from "@/components/kanji-review-session";
import { createClient } from "@/lib/supabase/client";
import type { VocabWord } from "@/lib/types";

const control="rounded-lg border border-border bg-surface px-3 py-2 text-sm disabled:opacity-40";
const batchSize=20;
// Match the page to the session cap so every listed word can be reviewed.
const pageSize=batchSize;
export default function StudyToolsPage(){
  return <Suspense fallback={<p role="status">Đang mở công cụ học…</p>}><StudyToolsEntry /></Suspense>;
}
function StudyToolsEntry() {
  const weak = useSearchParams().get("tab") === "weak";
  return <StudyToolsContent key={String(weak)} startWithMistakes={weak} />;
}
function StudyToolsContent({startWithMistakes}:{startWithMistakes:boolean}){
  const {words,toggleFavorite,catalogState,retryCatalog}=useVocabulary();
  const [level,setLevel]=useState<StudyLevel>("N5");
  const [tab,setTab]=useState<"favorite"|"weak">(startWithMistakes ? "weak" : "favorite");
  const [query,setQuery]=useState("");
  const [page,setPage]=useState(0);
  const [session,setSession]=useState<VocabWord[]|null>(null);
  const [otherSession,setOtherSession]=useState<{type:"kanji"|"grammar";ids:string[];userId:string;level:VocabWord["jlpt"]}|null>(null);
  const [other,setOther]=useState<{level:StudyLevel;userId:string;kanji:KanjiRow[];grammar:GrammarRow[]}|null>(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const req=useRef(0);
  const filtered=useMemo(()=>studyWords(words,level,tab,query),[words,level,tab,query]);
  const favoriteCount=useMemo(()=>studyWords(words,level,"favorite").length,[words,level]);
  const weakCount=useMemo(()=>studyWords(words,level,"weak").length,[words,level]);
  const lastPage=Math.max(0,Math.ceil(filtered.length/pageSize)-1);
  const activePage=Math.min(page,lastPage);
  function changeLevel(value:StudyLevel){req.current++;setLevel(value);setPage(0);setOther(null);setLoading(false);setError("");}
  async function loadOther(){
    const id=++req.current;setLoading(true);setError("");setOther(null);
    try{
      const supabase=createClient();
      const {data:{user},error:authError}=await supabase.auth.getUser();
      if(id!==req.current)return;
      if(authError||!user){setError("Cần đăng nhập để xem điểm yếu Kanji và ngữ pháp.");return;}
      const [kanji,grammar]=await Promise.all([listWrongKanjiForUser(supabase,user.id,level),listWrongGrammarForUser(supabase,user.id,level)]);
      if(id===req.current)setOther({level,userId:user.id,kanji,grammar});
    }catch{if(id===req.current)setError("Không tải được lịch sử. Hãy thử lại.");}
    finally{if(id===req.current)setLoading(false);}
  }
  const workbook=level==="N5"?"/grammar/translation":"/grammar/translation/"+level.toLowerCase();
  const shown=other?.level===level?other:null;
  return <div className="space-y-4">
    <div><h1 className="text-xl font-bold">{startWithMistakes ? "Luyện lại lỗi sai" : "Học nâng cao"}</h1><p className="text-sm text-muted">Ôn từ đã lưu, luyện lại mục hay sai hoặc mở bài tập theo cấp độ.</p></div>
    {!session && !otherSession && <>
    <div className="flex flex-wrap gap-2">{studyLevels.map(l=><button key={l} type="button" className={control+(level===l?" border-accent text-accent font-semibold":"")} aria-pressed={level===l} onClick={()=>changeLevel(l)} disabled={!!session||!!otherSession}>{l}</button>)}</div>
    {!startWithMistakes && <><div className="grid grid-cols-2 gap-2 @min-[40rem]:grid-cols-3">
      <Link href={workbook+"?mode=conversation"} className="rounded-xl border border-accent bg-accent-soft p-3 text-sm"><strong>Shadowing & đóng vai</strong><p className="mt-1">Vào bài hội thoại {level}.</p></Link>
      <Link href={workbook+"?mode=timed"} className="rounded-xl border border-border bg-surface p-3 text-sm"><strong>Đọc hiểu tính giờ</strong><p className="mt-1">Mở bài đọc tổng hợp {level}.</p></Link>
      <Link href={foundationEntries.listening} className="rounded-xl border border-border bg-surface p-3 text-sm">
        <strong>Luyện nghe phân biệt âm</strong><p className="mt-1">Nghe và phân biệt các cặp âm tiếng Nhật dễ nhầm.</p>
      </Link>
    </div>
    <SentenceNotebook /></>}
    </>}
    {session?<section className="space-y-2"><button type="button" className={control} onClick={()=>setSession(null)}>Thoát phiên ôn</button><ReviewFlashcardExercise words={session} onComplete={()=>setSession(null)}/></section>:otherSession?<section className="space-y-2"><button type="button" className={control} onClick={()=>{setOtherSession(null);setOther(null);}}>Thoát phiên ôn</button>{otherSession.type==="kanji"?<KanjiReviewSession userId={otherSession.userId} kanjiIds={otherSession.ids} n1Ids={otherSession.level==="N1"?otherSession.ids:[]} onComplete={()=>{setOtherSession(null);setOther(null);}}/>:<GrammarReviewSession userId={otherSession.userId} grammarIds={otherSession.ids} n1Ids={otherSession.level==="N1"?otherSession.ids:[]} onComplete={()=>{setOtherSession(null);setOther(null);}}/>}</section>:<>
      <div className="flex gap-2 flex-wrap"><button type="button" className={control} aria-pressed={tab==="favorite"} onClick={()=>{setTab("favorite");setPage(0);}}>Sổ từ ({favoriteCount})</button><button type="button" className={control} aria-pressed={tab==="weak"} onClick={()=>{setTab("weak");setPage(0);}}>Điểm yếu ({weakCount})</button></div>
      <section className="space-y-3 rounded-xl border border-border p-3">
        <h2 className="font-semibold">{tab==="favorite"?"Từ đã lưu":"Từ từng trả lời sai"}</h2>
        <p className="text-xs text-muted">{tab==="favorite"?"Dùng chung dấu ☆ Lưu từ ở các câu ví dụ, không tạo kho từ trùng.":"Xếp theo số lần sai đã ghi nhận; không phải đánh giá trình độ toàn diện. Từ chưa làm bài không bị coi là yếu."}</p>
        <input className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm" value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}} placeholder="Tìm chữ, cách đọc hoặc nghĩa" aria-label="Tìm từ"/>
        <div className="flex items-center justify-between gap-2"><span className="text-xs text-muted">{filtered.length} từ phù hợp</span><button type="button" className={control} disabled={!filtered.length} onClick={()=>setSession(filtered.slice(activePage*pageSize,activePage*pageSize+batchSize))}>Ôn toàn bộ từ trang này (tối đa 20)</button></div>
        {catalogState==="loading" ? <p role="status" className="text-sm text-muted">Đang tải từ vựng…</p>
          : catalogState==="error" ? <p role="alert" className="text-sm">Chưa tải đủ từ vựng. <button className="min-h-11 font-semibold text-accent underline" onClick={retryCatalog}>Thử lại</button></p>
          : !filtered.length && <p className="text-sm text-muted">{query.trim() ? "Không tìm thấy từ phù hợp." : tab==="weak" ? `Chưa ghi nhận từ sai ở ${level}.` : `Chưa có từ đã lưu ở ${level}.`}</p>}
        {filtered.slice(activePage*pageSize,(activePage+1)*pageSize).map(w=><div key={w.id} className="flex items-center justify-between gap-2 border-t border-border pt-2"><Link href={"/vocabulary/"+encodeURIComponent(w.id)} className="min-w-0 flex-1"><p lang="ja" className="font-jp font-semibold">{w.word} · {w.reading}</p><p className="text-sm">{w.meaningVi}</p>{tab==="weak"&&<p className="text-xs text-muted">Sai {w.progress.timesWrong} · Đúng {w.progress.timesCorrect}</p>}</Link><button type="button" className={control} aria-label={w.progress.isFavorite?"Bỏ lưu "+w.word:"Lưu "+w.word} aria-pressed={w.progress.isFavorite} onClick={()=>toggleFavorite(w.id)}>{w.progress.isFavorite?"★":"☆"}</button></div>)}
        {lastPage>0&&<div className="flex items-center justify-between gap-2"><button type="button" className={control} disabled={!activePage} onClick={()=>setPage(activePage-1)}>Trước</button><span className="text-xs">{activePage+1}/{lastPage+1}</span><button type="button" className={control} disabled={activePage>=lastPage} onClick={()=>setPage(activePage+1)}>Sau</button></div>}
      </section>
      {tab==="weak"&&<section className="space-y-3 rounded-xl border border-border p-3"><h2 className="font-semibold">Kanji & ngữ pháp hay sai</h2><p className="text-xs text-muted">Dùng trạng thái hay sai đã lưu trong lịch ôn. Chỉ tải theo cấp độ khi bạn yêu cầu, không truy vấn định kỳ.</p><button type="button" className={control} disabled={loading} onClick={()=>void loadOther()}>{loading?"Đang tải…":shown?"Cập nhật từ lịch ôn":"Xem điểm yếu "+level}</button>{error&&<p role="alert" className="text-sm text-rose-600">{error}</p>}
        {shown&&<><p className="text-sm">Kanji: {shown.kanji.length} · Ngữ pháp: {shown.grammar.length}</p>
          {shown.kanji.length>0&&<><button type="button" className={control} onClick={()=>setOtherSession({type:"kanji",userId:shown.userId,level:shown.level,ids:shown.kanji.slice(0,batchSize).map(x=>x.id)})}>Ôn tối đa 20 Kanji</button>{shown.kanji.slice(0,batchSize).map(x=><Link key={x.id} className="block text-sm border-t border-border pt-2" href={"/kanji/"+encodeURIComponent(x.id)}><span lang="ja" className="font-jp font-semibold">{x.kanji_character}</span> · {x.han_viet}</Link>)}</>}
          {shown.grammar.length>0&&<><button type="button" className={control} onClick={()=>setOtherSession({type:"grammar",userId:shown.userId,level:shown.level,ids:shown.grammar.slice(0,batchSize).map(x=>x.id)})}>Ôn tối đa 20 mẫu ngữ pháp</button>{shown.grammar.slice(0,batchSize).map(x=><Link key={x.id} className="block text-sm border-t border-border pt-2" href={"/grammar/"+encodeURIComponent(x.id)}><span lang="ja" className="font-jp font-semibold">{x.grammar_pattern}</span> · {x.meaning_vi}</Link>)}</>}
        </>}
      </section>}
    </>}
  </div>;
}
