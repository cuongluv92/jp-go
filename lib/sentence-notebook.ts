import type { JapaneseTextSegment } from "@/lib/japanese-text";

export function sentenceRanges(text: string) {
  return Array.from(text.matchAll(/[^。！？!?\n]+[。！？!?]*[」』”）]*|[。！？!?]+/gu), match => {
    const sentence = match[0].trim();
    const start = match.index! + match[0].indexOf(sentence);
    return { text: sentence, start, end: start + sentence.length };
  }).filter(sentence => sentence.text.length > 0);
}

export interface SavedSentence {
  text: string;
  parts: { text: string; reading?: string }[];
  focus: string;
  savedAt: number;
}

export function snapshotSentence(range: ReturnType<typeof sentenceRanges>[number], segments: JapaneseTextSegment[], focus: string): SavedSentence {
  const parts = [];
  for (const segment of segments) {
    const start = Math.max(0, range.start - segment.start);
    const end = Math.min(segment.text.length, range.end - segment.start);
    if (end <= start) continue;
    parts.push({ text: segment.text.slice(start, end), reading: start === 0 && end === segment.text.length ? segment.reading : undefined });
  }
  return { text: range.text, parts, focus, savedAt: Date.now() };
}
