import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";

const { getUser, signMediaObject } = vi.hoisted(() => ({ getUser: vi.fn(), signMediaObject: vi.fn() }));

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ auth: { getUser } }),
}));

vi.mock("@/lib/media/s3", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/media/s3")>(),
  signMediaObject,
}));

const request = new Request("https://example.com/api/media/approved");
const context = (id: string) => ({ params: Promise.resolve({ id }) });

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe("private media links", () => {
  it("requires a verified JP-GO user", async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: null });
    const result = await GET(request, context("approved"));
    expect(result.status).toBe(401);
    expect(signMediaObject).not.toHaveBeenCalled();
  });

  it("only signs an approved catalog ID", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "test-user" } }, error: null });
    vi.stubEnv("MEDIA_CATALOG", JSON.stringify({ approved: { key: "verification/test.m4a", type: "audio" } }));
    signMediaObject.mockResolvedValue("https://example.com/signed");

    expect((await GET(request, context("constructor"))).status).toBe(404);
    expect((await GET(request, context("verification/test.m4a"))).status).toBe(404);
    expect(signMediaObject).not.toHaveBeenCalled();

    const result = await GET(request, context("approved"));
    expect(result.status).toBe(302);
    expect(result.headers.get("Cache-Control")).toBe("private, no-store");
    expect(result.headers.get("Location")).toBe("https://example.com/signed");
    expect(signMediaObject).toHaveBeenCalledWith("verification/test.m4a", 4_500);
  });
});
