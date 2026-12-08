import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PrivateRunner } from "./runner";

export default async function PaperPage({ params }: PageProps<"/practice/private/[slug]">) {
  const db = await createClient();
  const { slug } = await params;
  const paper = await db.from("jp_private_papers").select("id,title,questions").eq("slug", slug).maybeSingle();
  if (paper.error) throw new Error("Chưa tải được đề.");
  if (!paper.data) notFound();
  const runs = await db.from("jp_private_paper_runs").select("id,created_at,completed_at,jp_private_paper_responses(question_index,choice)")
    .eq("paper_id", paper.data.id).order("created_at", { ascending: false });
  if (runs.error) throw new Error("Chưa tải được tiến độ.");
  const audio = await db.from("jp_private_paper_assets").select("id").eq("paper_id",paper.data.id).like("object_key","%.m4a").maybeSingle();
  if (audio.error) throw new Error("Chưa tải được thông tin bài nghe.");
  return <div className="space-y-6">
    <PrivateRunner paper={paper.data} runs={runs.data} />
    {audio.data && <section className="mx-auto max-w-3xl"><h2 className="font-semibold">Bản nghe gốc toàn đề</h2>
      <audio className="mt-2 w-full" controls preload="none" src={`/api/private-paper-media/${audio.data.id}`} />
    </section>}
  </div>;
}
