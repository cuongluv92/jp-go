import { useRef, useState } from "react";

import { savePracticeAttempt, type PracticeAttempt } from "@/lib/data/practice-attempt-service";
import { createClient } from "@/lib/supabase/client";

type SaveStatus = "idle" | "saving" | "saved" | "error" | "signed_out";

export function usePracticeAttempt(userId: string | null) {
  const [status, setStatus] = useState<SaveStatus>("idle");
  const pending = useRef<PracticeAttempt | null>(null);
  const saving = useRef(false);

  async function retry() {
    const attempt = pending.current;
    if (!attempt || saving.current || attempt.userId !== userId) return;
    saving.current = true;
    setStatus("saving");
    try {
      await savePracticeAttempt(createClient(), attempt);
      setStatus("saved");
    } catch {
      setStatus("error");
    } finally {
      saving.current = false;
    }
  }

  function finish(testType: PracticeAttempt["testType"], level: PracticeAttempt["level"], sections: PracticeAttempt["sections"]) {
    if (pending.current) return;
    if (!userId) {
      setStatus("signed_out");
      return;
    }
    pending.current = {
      id: crypto.randomUUID(),
      takenAt: new Date().toISOString(),
      userId,
      testType,
      level,
      sections,
    };
    void retry();
  }

  function reset() {
    if (saving.current) return;
    pending.current = null;
    setStatus("idle");
  }

  return { status, finish, retry, reset };
}

export function PracticeSaveNotice({ status, onRetry }: { status: SaveStatus; onRetry: () => void }) {
  if (status === "idle") return null;
  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-2">
        <p role="alert" className="text-sm text-rose-700 dark:text-rose-400">Chưa xác nhận đã lưu kết quả.</p>
        <button type="button" onClick={onRetry} className="min-h-11 rounded-xl border border-accent px-4 text-sm font-semibold text-accent">
          Thử lưu lại
        </button>
      </div>
    );
  }

  const messages = {
    saving: "Đang lưu kết quả…",
    saved: "Đã lưu kết quả vào Tiến độ.",
    signed_out: "Bạn chưa đăng nhập nên kết quả chưa được lưu.",
  };
  return <p role="status" className="text-sm text-muted">{messages[status]}</p>;
}
