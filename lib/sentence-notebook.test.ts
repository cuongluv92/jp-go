import { expect, it, vi } from "vitest";
import { sentenceRanges, snapshotSentence } from "./sentence-notebook";
import { speakJapanese } from "./speech";

it("keeps punctuation and rebases readings when saving a sentence from a paragraph", () => {
  const ranges = sentenceRanges("あ。\n  東京です！ 次です。");
  expect(ranges.map(r => r.text)).toEqual(["あ。", "東京です！", "次です。"]);
  const range = ranges[1];
  const saved = snapshotSentence(range, [
    { start: range.start, text: "東京", reading: "とうきょう", word: null },
    { start: range.start + 2, text: "です！ 次です。", word: null },
  ], "東京");
  expect(saved.parts.map(p => p.text).join("")).toBe(saved.text);
  expect(saved.parts[0].reading).toBe("とうきょう");
});

it("repeats exactly three times and cancels a pending replay on interruption", () => {
  vi.useFakeTimers();
  const speak = vi.fn(), cancel = vi.fn(), onEnd = vi.fn();
  vi.stubGlobal("window", { speechSynthesis: { speak, cancel } });
  vi.stubGlobal("SpeechSynthesisUtterance", class {});
  try {
    speakJapanese("朝です。", { repeat: 3, onEnd });
    for (let i = 0; i < 3; i++) {
      speak.mock.calls[i][0].onend();
      vi.runAllTimers();
    }
    expect(speak).toHaveBeenCalledTimes(3);
    expect(onEnd).toHaveBeenCalledOnce();
    const stop = speakJapanese("夜です。", { repeat: 3 });
    speak.mock.calls[3][0].onend();
    stop();
    vi.runAllTimers();
    expect(speak).toHaveBeenCalledTimes(4);
  } finally { vi.useRealTimers(); vi.unstubAllGlobals(); }
});
