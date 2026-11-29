import { NextResponse } from "next/server";
import { getKuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { n4TranslationLessons } from "@/lib/data/n4-translation-lessons";
import { n4ReadingReviews } from "@/lib/data/n4-reading-reviews";
import { n4Conversations } from "@/lib/data/n4-conversations";
import { passageText, reviewText, type N5FuriganaMap } from "@/lib/data/n5-reading-text";

// Only the fixed, public N4 curriculum is tokenized, once per build.
export const dynamic = "force-static";

export async function GET() {
  const tokenizer = await getKuromojiTokenizer();
  const texts = new Set([
    ...n4Conversations.flatMap(c => c.turns.map(t => t.jp)),
    ...n4TranslationLessons.flatMap(l => [l.titleJp, passageText(l, true), ...l.pairs.map(p => p.jp)]),
    ...n4ReadingReviews.flatMap(r => [r.titleJp, reviewText(r.passage), ...r.questions.flatMap(q => [q.q, q.a])]),
  ]);
  const result: N5FuriganaMap = {};
  for (const text of texts) {
    let cursor = 0;
    result[text] = [];
    for (const token of tokenizer.tokenize(text)) {
      const surface = token.surface_form;
      if (!surface) continue;
      const start = text.indexOf(surface, cursor);
      if (start < 0) continue;
      cursor = start + surface.length;
      if (!/[一-鿿々〆ヵヶ]/u.test(surface) || !token.reading || token.reading === "*") continue;
      const reading = token.reading.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
      result[text].push({ surface, reading, start });
    }
  }
  return NextResponse.json(result);
}
