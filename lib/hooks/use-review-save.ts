import { useRef, useState } from "react";

import { useVocabulary } from "@/lib/data/vocabulary-context";
import type { FlashcardGrade } from "@/lib/types";

export function useReviewSave() {
  const { saveReviewGrade } = useVocabulary();
  const pending = useRef(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  async function save(id: string, grade: FlashcardGrade) {
    if (pending.current) return false;
    pending.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      await saveReviewGrade(id, grade);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return { save, saving, saveError };
}
