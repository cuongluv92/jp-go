import { readMediaCatalog, signMediaObject } from "@/lib/media/s3";
import { createClient } from "@/lib/supabase/server";

const noCache = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };

export async function GET(_request: Request, { params }: RouteContext<"/api/media/[id]">) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return Response.json({ error: "Bạn cần đăng nhập." }, { status: 401, headers: noCache });
  }

  try {
    const { id } = await params;
    const catalog = readMediaCatalog(process.env.MEDIA_CATALOG);
    if (!Object.hasOwn(catalog, id)) {
      return Response.json({ error: "Không tìm thấy tài nguyên." }, { status: 404, headers: noCache });
    }

    const asset = catalog[id];
    const expiresIn = asset.type === "audio" || asset.type === "video" ? 4_500 : 300;
    const location = await signMediaObject(asset.key, expiresIn);
    return new Response(null, { status: 302, headers: { ...noCache, Location: location } });
  } catch {
    return Response.json({ error: "Tài nguyên hiện chưa thể tải." }, { status: 503, headers: noCache });
  }
}
