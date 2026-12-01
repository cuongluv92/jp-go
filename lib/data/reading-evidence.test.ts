import { describe, expect, it } from "vitest";
import { n2ReadingReviews } from "./n2-reading-reviews";
import { reviewText } from "./n5-reading-text";
import { findReadingEvidence } from "./reading-evidence";

describe("N2 reading evidence", () => {
  it("locates each published citation in its passage", () => {
    for (const review of n2ReadingReviews) {
      const passage = reviewText(review.passage);
      for (const question of review.questions) {
        const range = findReadingEvidence(passage, question.evidenceJp);
        expect(range, `Bài ${review.start} · ${question.q}`).not.toBeNull();
      }
    }
  });

  it("preserves line breaks and refuses ambiguous or missing matches", () => {
    expect(findReadingEvidence("一。\n 二。", "一。二。")).toEqual([0, 6]);
    expect(findReadingEvidence("一。一。", "一。")).toBeNull();
    expect(findReadingEvidence("一。", "二。")).toBeNull();
    expect(findReadingEvidence("一。", " ")).toBeNull();
  });
});
