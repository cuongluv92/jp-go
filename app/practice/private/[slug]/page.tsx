import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PrivateRunner, type Part } from "./runner";

export default async function PaperPage({ params, searchParams }: PageProps<"/practice/private/[slug]">) {
  const db = await createClient();
  const { slug } = await params;
  const query = await searchParams;
  const mainPart = query.part === "listening" ? "listening" : "theory";
  const mock = query.mode === "mock";
  const paper = await db.rpc("jp_private_paper_review_view", { p_slug: slug });
  if (paper.error) throw new Error("Chưa tải được đề.");
  if (!paper.data) notFound();
  const split = ["N3","N4","N5"].includes(paper.data.level);
  const part: Part = !mock ? mainPart : mainPart==="listening"?"mock_listening":split?(query.stage==="grammar_reading"?"mock_grammar_reading":"mock_vocab"):"mock_theory";
  const questions = paper.data.questions as { section: string }[];
  const hasPart = Array.isArray(questions) && questions.some(q => part==="mock_vocab" ? q.section==="文字・語彙" : part==="mock_grammar_reading" ? q.section!=="文字・語彙" && q.section!=="聴解" : (q.section==="聴解")===(mainPart==="listening"));
  if (!hasPart) notFound();
  const minutes = Number(paper.data.exam_minutes?.[part] ?? 0);
  const audioQuery = mainPart === "listening"
    ? db.from("jp_private_paper_assets").select("id").eq("paper_id",paper.data.id).or("object_key.like.%.m4a,object_key.like.%.mp3,object_key.like.%.ogg").maybeSingle()
    : null;
  let audio;
  let history;
  let serverNow: string | undefined;
  if (mock && minutes > 0) {
    const [result, asset] = await Promise.all([db.rpc("jp_private_paper_sync",{p_paper:paper.data.id,p_part:part}), audioQuery]);
    audio = asset;
    if (result.error) throw new Error("Chưa đồng bộ được thời gian thi.");
    history = result.data.runs;
    serverNow = result.data.server_now;
  } else {
    const [runs, asset] = await Promise.all([db.from("jp_private_paper_runs").select("id,created_at,completed_at,deadline_at,jp_private_paper_responses(question_index,choice)")
      .eq("paper_id", paper.data.id).eq("part",part).order("created_at", { ascending: false }), audioQuery]);
    audio = asset;
    if (runs.error) throw new Error("Chưa tải được tiến độ.");
    history = runs.data;
  }
  if (audio?.error) throw new Error("Chưa tải được thông tin bài nghe.");
  if (mainPart==="listening" && !audio?.data?.id) notFound();
  return <PrivateRunner key={slug + part} paper={paper.data} runs={history} slug={slug} part={part} audioId={audio?.data?.id} serverNow={serverNow} />;
}
