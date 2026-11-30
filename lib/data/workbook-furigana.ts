import type { KuromojiTokenizer } from "@/lib/exam/kuromoji-tokenizer";
import type { N5FuriganaMap } from "./n5-reading-text";
import type { FuriganaToken } from "@/lib/japanese-text";

const KANJI = /[\p{Script=Han}々〆]/u;
const NUM = /[一二三四五六七八九十百千万億〇零0-9０-９]/u;

// 十分 can mean "enough" or ten minutes. These contexts are present in
// the workbook and explicitly refer to duration. Never replace 十分な etc.
export function durationOverrides(text: string): FuriganaToken[] {
  const tokens: FuriganaToken[] = [];
  for (const match of text.matchAll(/十分(?=ぐらい|くらい|ほど|だけ|前|後|間|の時間|やって|だって|近く)/gu)) {
    const start = match.index!;
    if (start > 0 && NUM.test(text[start - 1])) continue;
    tokens.push({ surface: "十分", reading: "じゅっぷん", start });
  }
  return tokens;
}

// Reviewed compounds omitted by the tokenizer in N4/N2.
export function reviewedCompoundOverrides(text: string): FuriganaToken[] {
  const readings: Record<string,string> = { "試着室": "しちゃくしつ", "試着": "しちゃく", "二択": "にたく" };
  return Array.from(text.matchAll(/試着室|試着|二択/gu), m => ({surface:m[0],reading:readings[m[0]],start:m.index!}));
}

export function auditFuriganaCoverage(text: string, tokens: FuriganaToken[]) {
  const covered = new Uint8Array(text.length);
  let invalid = 0;
  for (const t of tokens) {
    if (t.start === undefined || !Number.isInteger(t.start) || t.start < 0 ||
        !t.surface || !t.reading || !/^[ぁ-ゖー]+$/u.test(t.reading) ||
        text.slice(t.start, t.start + t.surface.length) !== t.surface) {
      invalid++;
      continue;
    }
    for (let i = t.start; i < t.start + t.surface.length; i++) covered[i] = 1;
  }
  let total = 0;
  const missing: {char:string; index:number; context:string}[] = [];
  for (let i = 0; i < text.length;) {
    const ch = String.fromCodePoint(text.codePointAt(i)!);
    if (KANJI.test(ch)) {
      total++;
      if (!covered[i]) missing.push({char:ch,index:i,context:text.slice(Math.max(0,i-6),i+8)});
    }
    i += ch.length;
  }
  return { total, missing, invalid };
}

export function makeWorkbookFurigana(tokenizer: KuromojiTokenizer, texts: Iterable<string>, level: string): N5FuriganaMap {
  const result: N5FuriganaMap = {};
  let kanji = 0, missingCount = 0, incompleteTexts = 0, invalid = 0, overrides = 0;
  const examples = new Set<string>();
  for (const text of texts) {
    let cursor = 0;
    let tokens: FuriganaToken[] = [];
    for (const token of tokenizer.tokenize(text)) {
      const surface = token.surface_form;
      if (!surface) continue;
      const start = text.indexOf(surface, cursor);
      if (start < 0) continue;
      cursor = start + surface.length;
      if (!KANJI.test(surface) || !token.reading || token.reading === "*") continue;
      const reading = token.reading.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-0x60)).trim();
      if (!/^[ぁ-ゖー]+$/u.test(reading)) continue;
      tokens.push({surface, reading, start});
    }
    for (const override of [...durationOverrides(text), ...reviewedCompoundOverrides(text)]) {
      const start = override.start!;
      const end = start + override.surface.length;
      // Replace only tokens wholly contained in the reviewed expression.
      if (tokens.some(t => t.start! < end && t.start! + t.surface.length > start &&
          (t.start! < start || t.start! + t.surface.length > end))) continue;
      tokens = tokens.filter(t => t.start! >= end || t.start!+t.surface.length <= start);
      tokens.push(override);
      overrides++;
    }
    tokens.sort((a,b)=>a.start!-b.start!);
    result[text] = tokens;
    const audit = auditFuriganaCoverage(text,tokens);
    kanji += audit.total;
    missingCount += audit.missing.length;
    invalid += audit.invalid;
    if (audit.missing.length) incompleteTexts++;
    for (const m of audit.missing) {
      if (examples.size < 40) examples.add(m.context);
    }
  }
  console.info("[WORKBOOK_FURIGANA_AUDIT] "+JSON.stringify({level,texts:Object.keys(result).length,kanji,missingCount,incompleteTexts,invalid,overrides,examples:[...examples]}));
  return result;
}
