import { describe, expect, it } from "vitest";
import { n5TranslationLessons } from "./n5-translation-lessons";
import { n4TranslationLessons } from "./n4-translation-lessons";
import { n5Conversations } from "./n5-conversations";
import { n4Conversations } from "./n4-conversations";
describe("grammar conversation coverage", () => {
  for (const [level, lessons, conversations] of [
    ["N5", n5TranslationLessons, n5Conversations],
    ["N4", n4TranslationLessons, n4Conversations],
  ] as const) {
    it(level+" matches every grammar lesson by ID and number", () => {
      expect(conversations.map(c=>[c.id,c.number])).toEqual(lessons.map(l=>[l.id,l.number]));
      expect(new Set(conversations.map(c=>c.id)).size).toBe(lessons.length);
      for (const c of conversations) {
        expect(c.turns.length).toBe(level==="N4" && c.number>=70 ? 6 : 4);
        expect(c.turns.every(t=>t.jp.trim() && t.vi.trim())).toBe(true);
      }
    });
  }
});
