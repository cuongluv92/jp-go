import { verifyMediaStorage } from "@/lib/media/s3";
import { createClient } from "@/lib/supabase/server";

const noCache = { "Cache-Control": "private, no-store" };

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return Response.json({ available: false }, { status: 401, headers: noCache });
  }

  try {
    await verifyMediaStorage();
    return Response.json({ available: true }, { headers: noCache });
  } catch {
    return Response.json({ available: false }, { status: 503, headers: noCache });
  }
}
