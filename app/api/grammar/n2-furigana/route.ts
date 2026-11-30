import { NextResponse } from "next/server";
import { makeWorkbookFurigana } from "@/lib/data/workbook-furigana";
import { getKuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { n2TranslationLessons } from "@/lib/data/n2-translation-lessons";
import { n2ReadingReviews } from "@/lib/data/n2-reading-reviews";
import { n2Conversations } from "@/lib/data/n2-conversations";
import { passageText, reviewText } from "@/lib/data/n5-reading-text";

// Only the fixed, public N2 curriculum is tokenized, once per build.
export const dynamic = "force-static";

export async function GET() {
  const tokenizer = await getKuromojiTokenizer();
  const texts = new Set([
    ...n2Conversations.flatMap(c => c.turns.map(t => t.jp)),
    ...n2TranslationLessons.flatMap(l => [l.titleJp, passageText(l, true), ...l.pairs.map(p => p.jp)]),
    ...n2ReadingReviews.flatMap(r => [r.titleJp, reviewText(r.passage), ...r.questions.flatMap(q => [q.q, q.a])]),
  ]);
  return NextResponse.json(makeWorkbookFurigana(tokenizer, texts, "N2"));
}
