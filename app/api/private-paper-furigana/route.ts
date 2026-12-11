import { generatedTokens } from "@/lib/exam/server-furigana";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.paperId !== "string" || !Array.isArray(body.texts) ||
      body.texts.length > 40 || !body.texts.every((text: unknown) => typeof text === "string" && text.length <= 16000)) {
    return Response.json({ error: "Invalid furigana request" }, { status: 400 });
  }
  const db = await createClient();
  const { data } = await db.from("jp_private_papers").select("id").eq("id", body.paperId).maybeSingle();
  if (!data) return new Response(null, { status: 404 });
  return Response.json(await Promise.all(body.texts.map((text: string) => generatedTokens(text))), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
