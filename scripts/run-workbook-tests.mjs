import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// React's production build does not export the test renderer's act().
const bin = fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url));
const run = spawnSync(process.execPath, [bin, ...["run","lib/data/n1-workbook.test.ts","lib/data/n5-translation-lessons.test.ts","lib/data/n4-translation-lessons.test.ts","lib/data/grammar-conversations.test.ts","lib/data/workbook-furigana.test.ts","lib/data/workbook-runtime.test.ts","lib/japanese-text.test.ts","components/workbook-ui.test.ts","lib/data/reading-review.test.ts","components/reading-review.test.ts","lib/study-tools.test.ts","components/study-tools-ui.test.ts","lib/vocabulary-writing.test.ts","lib/foundations.test.ts","lib/foundation-sound-visual.test.ts","lib/kanji-sheet.test.ts","lib/foundation-listening.test.ts","components/foundation-listening-ui.test.ts","lib/kanji-sheet-strokes.test.ts","lib/foundation-verbs.test.ts","lib/foundation-review.test.ts","components/foundation-workshop-ui.test.ts","lib/use-foundation-review.test.ts","lib/foundation-final-tools.test.ts","components/foundation-final-tools-ui.test.ts","lib/radical-pair-ink.test.ts","lib/practice-selection.test.ts","lib/memory-writing.test.ts","lib/ink-match.test.ts","lib/kana-mouth.test.ts","components/memory-writing.test.ts","lib/vocabulary-accent.test.ts","lib/vocabulary-mora.test.ts","components/vocabulary-pitch-ui.test.ts"]], {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "test" },
});
if (run.error) console.error(run.error);
process.exitCode = run.status ?? 1;
