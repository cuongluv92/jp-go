import { describe, expect, it } from "vitest";
import { auditFuriganaCoverage, durationOverrides, reviewedCompoundOverrides } from "./workbook-furigana";

describe("workbook furigana audit", () => {
  it("adds reviewed compounds with longest match first", () => {
    expect(reviewedCompoundOverrides("試着室で試着する。二択だ。")).toEqual([
      {surface:"試着室",reading:"しちゃくしつ",start:0},
      {surface:"試着",reading:"しちゃく",start:4},
      {surface:"二択",reading:"にたく",start:9},
    ]);
  });
  it("detects a missing kanji even when the token list is not empty", () => {
    const r = auditFuriganaCoverage("東京駅", [{surface:"東京",reading:"とうきょう",start:0}]);
    expect(r.total).toBe(3);
    expect(r.missing.map(m=>m.char)).toEqual(["駅"]);
  });
  it("does not count misaligned or invalid readings as covered", () => {
    const r = auditFuriganaCoverage("東京", [{surface:"東京",reading:"とうきょう",start:1},{surface:"東京",reading:"*",start:0}]);
    expect(r.invalid).toBe(2);
    expect(r.missing).toHaveLength(2);
  });
  it("distinguishes ten minutes from sufficiency in the reviewed contexts", () => {
    const text = "毎日十分だけ勉強する。十分な時間がある。二十分前に出る。";
    expect(durationOverrides(text)).toEqual([{surface:"十分",reading:"じゅっぷん",start:2}]);
    expect(durationOverrides("十分に理解した。")).toEqual([]);
  });
});
