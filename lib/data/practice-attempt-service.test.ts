import { createClient } from "@supabase/supabase-js";
import { expect, it } from "vitest";

import { savePracticeAttempt, type PracticeAttempt } from "./practice-attempt-service";

it("retries the same completed attempt without adding a duplicate after a lost response", async () => {
  const attempt: PracticeAttempt = {
    id: "91c27e62-30c3-4a56-a5c4-ba8b5be2ea40",
    takenAt: "2026-12-08T00:00:00.000Z",
    userId: "71f94268-230a-402e-ac7f-90625d052baf",
    testType: "auto_jlpt",
    level: "N5",
    sections: [{ kind: "vocab", title: "Từ vựng", correct: 3, total: 5 }],
  };
  const requests: unknown[] = [];
  const savedIds = new Set<string>();
  const client = createClient("https://supabase.example.test", "test-key", {
    auth: { persistSession: false },
    global: {
      fetch: async (input, init) => {
        const url = new URL(String(input));
        expect(url.pathname).toBe("/rest/v1/jp_practice_attempts");
        expect(url.searchParams.get("on_conflict")).toBe("id");
        expect(new Headers(init?.headers).get("prefer")).toContain("resolution=ignore-duplicates");
        const row = JSON.parse(String(init?.body));
        requests.push(row);
        if (!savedIds.has(row.id)) {
          savedIds.add(row.id);
          return Response.json({ message: "Lost acknowledgement" }, { status: 503 });
        }
        return new Response(null, { status: 201 });
      },
    },
  });

  await expect(savePracticeAttempt(client, attempt)).rejects.toMatchObject({ message: "Lost acknowledgement" });
  await expect(savePracticeAttempt(client, attempt)).resolves.toBeUndefined();
  expect(requests).toHaveLength(2);
  expect(requests[0]).toEqual(requests[1]);
  expect(requests[0]).toMatchObject({
    id: attempt.id,
    taken_at: attempt.takenAt,
    user_id: attempt.userId,
    jlpt_level: "N5",
    score_total: 3,
    total_questions: 5,
  });
  expect(savedIds.size).toBe(1);
});
