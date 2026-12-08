import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function PrivateLibrary() {
  const db = await createClient();
  const { data, error } = await db.from("jp_private_papers").select("slug,title").order("level", { ascending: false });
  return <main className="space-y-4"><h1 className="text-xl font-bold">Đề thi JLPT của tôi</h1>
    {error ? <p>Chưa tải được kho đề. Hãy đăng nhập và thử lại.</p> : data.length ? data.map(p =>
      <Link key={p.slug} className="block rounded-xl border p-4 font-semibold" href={`/practice/private/${p.slug}`}>{p.title}</Link>) : <p>Tài khoản hiện chưa có đề riêng.</p>}
  </main>;
}
