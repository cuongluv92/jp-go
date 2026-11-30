import { NextResponse } from "next/server";
import { makeWorkbookFurigana } from "@/lib/data/workbook-furigana";
import { getKuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { n3TranslationLessons } from "@/lib/data/n3-translation-lessons";
import { n3ReadingReviews } from "@/lib/data/n3-reading-reviews";
import { n3Conversations } from "@/lib/data/n3-conversations";
import { passageText, reviewText } from "@/lib/data/n5-reading-text";

// Only the fixed, public N3 curriculum is tokenized, once per build.
export const dynamic = "force-static";

export async function GET() {
  const tokenizer = await getKuromojiTokenizer();
  const texts = new Set([
    ...n3Conversations.flatMap(c => c.turns.map(t => t.jp)),
    ...n3TranslationLessons.flatMap(l => [l.titleJp, passageText(l, true), ...l.pairs.map(p => p.jp)]),
    ...n3ReadingReviews.flatMap(r => [r.titleJp, reviewText(r.passage), ...r.questions.flatMap(q => [q.q, q.a])]),
  ]);
  return NextResponse.json(makeWorkbookFurigana(tokenizer, texts, "N3"));
}
