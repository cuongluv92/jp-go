import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OfficialJlptResources } from "./official-jlpt-resources";

describe("official JLPT resources", () => {
  const markup = renderToStaticMarkup(createElement(OfficialJlptResources));
  it("contains exactly two official external resource links", () => {
    expect([...markup.matchAll(/href="([^"]+)"/g)].map(match => match[1])).toEqual([
      "https://www.jlpt.jp/e/samples/forlearners.html",
      "https://www.jlpt.jp/e/samples/sampleindex.html",
    ]);
    expect(markup.match(/target="_blank"/g)).toHaveLength(2);
    expect(markup.match(/rel="noopener noreferrer"/g)).toHaveLength(2);
  });
  it("is collapsed by default, with no external embed or preload", () => {
    expect(markup).toMatch(/<details class=/);
    expect(markup).not.toMatch(/<details[^>]*\bopen(?:=|\s|>)/);
    expect(markup).not.toMatch(/<(iframe|object|embed|audio|video|script|link)\b/);
    expect(markup).toContain("website JLPT chính thức");
    expect(markup).toContain("không phải đề thật");
  });
});
