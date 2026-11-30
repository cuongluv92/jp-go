export type JapaneseSpeechRate = 0.7 | 1 | 1.2;

export interface JapaneseSpeechOptions {
  rate?: JapaneseSpeechRate;
  onBoundary?: (charIndex: number, charLength: number) => void;
  onEnd?: () => void;
}

/** Phát âm bằng Web Speech API; trả về hàm dừng để component dọn dẹp an toàn. */
export function speakJapanese(text: string, options: JapaneseSpeechOptions = {}): () => void {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
    options.onEnd?.();
    return () => undefined;
  }
  let active = true;
  const finish = () => { if(active) { active=false; options.onEnd?.(); } };
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = options.rate ?? 1;
    utterance.onboundary = event => { if(active) options.onBoundary?.(event.charIndex,event.charLength || 1); };
    utterance.onend = finish;
    utterance.onerror = finish;
    synth.cancel();
    synth.speak(utterance);
  } catch {
    finish();
  }
  return () => { if(active) { active=false; synth.cancel(); } };
}
