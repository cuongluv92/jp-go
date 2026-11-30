import { describe, expect, it } from "vitest";
import { auditFuriganaCoverage, durationOverrides, reviewedCompoundOverrides, reviewedN2Overrides, readingAt } from "./workbook-furigana";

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
  it("recognizes reviewed bare ten-minute expressions without changing sufficiency", () => {
    for (const s of ["あと十分です。","十時十分ですが、","十分は日本語の本を読みます。","十分は読むよ。","たった十分だって","朝十分だけ文章を読む","会議の十分前"]) {
      expect(durationOverrides(s)).toEqual([{surface:"十分",reading:"じゅっぷん",start:s.indexOf("十分")}]);
    }
    for (const s of ["普段使うには十分です。","不十分だけど","十分な水分","二十分前","三十分ぐらい","十分準備した","十分休んで"]) {
      expect(durationOverrides(s)).toEqual([]);
    }
  });
  it("uses the weekend-market reading only in the reviewed expression", () => {
    expect(reviewedN2Overrides("週末の市場に出店する。")).toEqual([{surface:"市場",reading:"いちば",start:3}]);
    expect(reviewedN2Overrides("金融市場を調べる。")).toEqual([]);
  });
  it("detects overlapping tokens and does not falsely cover their trailing characters", () => {
    const r = auditFuriganaCoverage("東京駅", [
      {surface:"東京",reading:"とうきょう",start:0},
      {surface:"京駅",reading:"きょうえき",start:1},
    ]);
    expect(r.overlaps).toBe(1);
    expect(r.missing.map(m=>m.char)).toEqual(["駅"]);
  });
  it("checks exact token boundaries and combines contiguous readings", () => {
    expect(readingAt([{surface:"一人",reading:"ひとり",start:0},{surface:"一人",reading:"ひとり",start:2}],0,"一人一人")).toBe("ひとりひとり");
    expect(readingAt([{surface:"二十分",reading:"にじゅっぷん",start:0}],1,"十分")).toBeUndefined();
  });
});
