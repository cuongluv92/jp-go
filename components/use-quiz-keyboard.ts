"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";

export function useQuizKeyboard(index: number, revealed: boolean) {
  const prompt = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const composing = useRef(false);

  useEffect(() => {
    if (revealed) feedback.current?.focus();
    else if (index > 0) prompt.current?.focus();
  }, [index, revealed]);

  return {
    prompt,
    feedback,
    composing,
    inputEvents: {
      onCompositionStart: () => { composing.current = true; },
      onCompositionEnd: () => { composing.current = false; },
      onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" && event.nativeEvent.isComposing) event.preventDefault();
      },
    },
  };
}
