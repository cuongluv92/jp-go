import { createClient } from "@/lib/supabase/server";
import { readPrivatePaperAsset } from "@/lib/media/s3";

export async function GET(request: Request, { params }: RouteContext<"/api/private-paper-media/[id]">) {
  const headers = new Headers({ "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" });
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return new Response(null, { status: 401, headers });
  const { id } = await params;
  const { data } = await db.from("jp_private_paper_assets").select("object_key").eq("id", id).maybeSingle();
  if (!data) return new Response(null, { status: 404, headers });
  const range = request.headers.get("range");
  if (range && !/^bytes=(?:\d+-\d*|-\d+)$/.test(range)) return new Response(null, { status: 416, headers });
  try {
    const file = await readPrivatePaperAsset(data.object_key, range, request.signal);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Content-Type", file.ContentType ?? "application/octet-stream");
    if (file.ContentLength != null) headers.set("Content-Length", String(file.ContentLength));
    if (file.ContentRange) headers.set("Content-Range", file.ContentRange);
    return new Response(file.Body?.transformToWebStream(), { status: file.ContentRange ? 206 : 200, headers });
  } catch (error) {
    const status = error instanceof Error && error.name === "InvalidRange" ? 416 : 503;
    return new Response(null, { status, headers });
  }
}
