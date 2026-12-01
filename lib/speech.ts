export type JapaneseSpeechRate = 0.7 | 1 | 1.2;

export interface JapaneseSpeechOptions {
  rate?: JapaneseSpeechRate;
  onBoundary?: (charIndex: number, charLength: number) => void;
  repeat?: 1 | 3;
  onError?: () => void;
  onEnd?: () => void;
}

// Only one utterance can own the browser speech queue at a time.
let currentStop: (() => void) | undefined;

/** Phát âm bằng Web Speech API; trả về hàm dừng để component dọn dẹp an toàn. */
export function speakJapanese(text: string, options: JapaneseSpeechOptions = {}): () => void {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
    options.onError?.();
    options.onEnd?.();
    return () => undefined;
  }
  // Finish the previous UI synchronously; cancel events are not guaranteed.
  currentStop?.();
  let active = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let remaining = options.repeat ?? 1;
  const finish = () => {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    if (currentStop === stop) currentStop = undefined;
    options.onEnd?.();
  };
  const stop = () => {
    if (!active) return;
    finish();
    synth.cancel();
  };
  currentStop = stop;
  function play() {
    if (!active || !synth) return;
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ja-JP";
      utterance.rate = options.rate ?? 1;
      utterance.onboundary = event => { if(active) options.onBoundary?.(event.charIndex,event.charLength || 1); };
      utterance.onend = () => {
        if (!active) return;
        remaining--;
        if (remaining > 0) timer = setTimeout(play, 650);
        else finish();
      };
      utterance.onerror = () => { if (active) options.onError?.(); finish(); };
      synth.speak(utterance);
    } catch {
      options.onError?.();
      finish();
    }
  }
  play();
  return stop;
}
