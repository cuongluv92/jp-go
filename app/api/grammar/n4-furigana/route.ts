import { NextResponse } from "next/server";
import { makeWorkbookFurigana } from "@/lib/data/workbook-furigana";
import { getKuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { n4TranslationLessons } from "@/lib/data/n4-translation-lessons";
import { n4ReadingReviews } from "@/lib/data/n4-reading-reviews";
import { n4Conversations } from "@/lib/data/n4-conversations";
import { passageText, reviewText } from "@/lib/data/n5-reading-text";

// Only the fixed, public N4 curriculum is tokenized, once per build.
export const dynamic = "force-static";

export async function GET() {
  const tokenizer = await getKuromojiTokenizer();
  const texts = new Set([
    ...n4Conversations.flatMap(c => c.turns.map(t => t.jp)),
    ...n4TranslationLessons.flatMap(l => [l.titleJp, passageText(l, true), ...l.pairs.map(p => p.jp)]),
    ...n4ReadingReviews.flatMap(r => [r.titleJp, reviewText(r.passage), ...r.questions.flatMap(q => [q.q, q.a])]),
  ]);
  return NextResponse.json(makeWorkbookFurigana(tokenizer, texts, "N4"));
}
