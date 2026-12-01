import { NextResponse } from "next/server";
import { makeWorkbookFurigana } from "@/lib/data/workbook-furigana";
import { getKuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import { n1Conversations, n1ReadingReviews, n1TranslationLessons } from "@/lib/data/n1-workbook";
import { passageText, readingReviewTexts } from "@/lib/data/n5-reading-text";

// Only the fixed, public N1 curriculum is tokenized, once per build.
export const dynamic = "force-static";

export async function GET() {
  const tokenizer = await getKuromojiTokenizer();
  const texts = new Set([
    ...n1Conversations.flatMap(c => c.turns.map(t => t.jp)),
    ...n1TranslationLessons.flatMap(l => [l.titleJp, passageText(l, true), ...l.pairs.map(p => p.jp)]),
    ...n1ReadingReviews.flatMap(readingReviewTexts),
  ]);
  return NextResponse.json(makeWorkbookFurigana(tokenizer, texts, "N1"));
}
