"use client";

import Link from "next/link";
import { CatalogBackLink } from "@/components/catalog-back-link";

import { VocabularyGrammarLinks } from "@/components/vocabulary-grammar-links";
import { VocabularyKanjiLinks } from "@/components/kanji-character-links";
import { MaziiLink } from "@/components/mazii-link";
import { PersonalExamples } from "@/components/personal-examples";
import { JapaneseSentence } from "@/components/japanese-sentence";
import { PronounceButton } from "@/components/pronounce-button";
import { VocabularyPitch } from "@/components/vocabulary-pitch";
import { getContextualConjugation } from "@/lib/conjugation-context";
import { getExamplesForWord } from "@/lib/data/selectors";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { getVocabularyCollection, VOCABULARY_COLLECTIONS } from "@/lib/data/vocabulary-collections";
import {
  LEARNING_STATUS_LABELS,
  PART_OF_SPEECH_LABELS,
  type Conjugation,
  type ExampleType,
  type LearningStatus,
  type PartOfSpeech,
  type Transitivity,
  type VerbClass,
} from "@/lib/types";

const STATUS_OPTIONS: { value: LearningStatus; label: string }[] = [
  { value: "chua_hoc", label: "Chưa học" },
  { value: "dang_hoc", label: "Đang học" },
  { value: "da_nho", label: "Đã nhớ" },
];

const EXAMPLE_TYPE_LABELS: Record<ExampleType, string> = {
  exam: "Dạng đề thi",
  daily: "Đời thường",
  business: "Công việc",
};

export function VocabularyDetailClient({ id }: { id: string }) {
  const { getWordById, toggleFavorite, setStatus, examples: allExamples, catalogState, retryCatalog } = useVocabulary();
  const word = getWordById(id);

  if (!word) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <p role="status" className="text-sm text-muted">
          {catalogState === "loading" ? "Đang tải từ vựng…" : catalogState === "error" ? "Chưa tải được từ vựng. Hãy thử lại." : "Không tìm thấy từ vựng này."}
        </p>
        {catalogState === "error" && <button type="button" className="min-h-11 font-semibold text-accent" onClick={retryCatalog}>Thử lại</button>}
        <Link href="/vocabulary" className="text-sm font-medium text-accent">
          ← Về kho từ vựng
        </Link>
      </div>
    );
  }

  const examples = getExamplesForWord(allExamples, word.id);
  const collection = VOCABULARY_COLLECTIONS.find((item) => item.id === getVocabularyCollection(word))!;
  const conjugation = getContextualConjugation(word);
  const notes = [word.commonMistake, word.similarWords, word.naturalnessNote].filter((n) => n.trim().length > 0);
  const grammarLabel = getPrimaryGrammarLabel(word.partOfSpeech, word.transitivity, word.usageNote);
  const statusLabel = LEARNING_STATUS_LABELS[word.progress.status];
  const verbGroup = word.partOfSpeech === "verb" ? getVerbGroupDisplay(word.verbClass) : "";
  const topBadge = [grammarLabel, verbGroup, word.jlpt, statusLabel].filter(Boolean).join("・");

  return (
    <div className="flex flex-col gap-5 pb-6">
      <CatalogBackLink href={collection.id === "current" ? `/vocabulary?level=${word.jlpt}` : collection.href} label={`Danh sách ${collection.label} ${collection.id === "current" ? word.jlpt : ""}`.trim()} />
      {collection.id === "n2-chua-dat" && (
        <p className="rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-300">
          N2 chưa đạt · Bản lưu để tra lại, đang chờ bộ N2 thay thế.
        </p>
      )}

      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 lang="ja" className="break-words font-jp text-3xl font-bold">{word.word}</h1>
            <p className="mt-1 text-base text-muted">{word.reading}</p>
          </div>
          <PronounceButton text={word.word} reading={word.reading} />
        </div>

        <p className="mt-3 text-lg">{word.meaningVi}</p>
        <div className="mt-3"><VocabularyPitch key={word.id} word={word}/></div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-100 dark:bg-white/10 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-zinc-200">
            {topBadge}
          </span>
          {word.needsReview && (
            <span className="rounded-full bg-amber-100 dark:bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
              ⚠ Cần kiểm tra lại
            </span>
          )}
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            aria-pressed={word.progress.isFavorite}
            onClick={() => toggleFavorite(word.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition ${
              word.progress.isFavorite
                ? "border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                : "border-border text-muted"
            }`}
          >
            {word.progress.isFavorite ? "★ Đã yêu thích" : "☆ Yêu thích"}
          </button>
          <MaziiLink
            kind="word"
            query={word.dictionaryForm || word.word}
            className="flex flex-1 items-center justify-center rounded-xl border border-border px-3 py-2 text-sm font-medium text-accent"
          >
            Mở trong Mazii ↗
          </MaziiLink>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              aria-pressed={word.progress.status === opt.value}
              onClick={() => setStatus(word.id, opt.value)}
              className={`rounded-xl border px-2 py-2 text-xs font-medium transition ${
                word.progress.status === opt.value
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border text-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {(word.usageNote.trim() || word.particlePatterns.length || word.collocations.length || conjugation || notes.length) ? <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <h2 className="text-sm font-semibold">Cách dùng</h2>
        <dl className="mt-3 flex flex-col gap-3 text-sm">
          <UsageListRow label="Trợ từ / mẫu thường đi kèm" items={word.particlePatterns} />
          <UsageListRow label="Cụm thường gặp" items={word.collocations} />
          {conjugation && (
            <ConjugationTable conjugation={conjugation} meaningVi={word.meaningVi} transitivity={word.transitivity} senseSpecificTransitivity={word.jlpt === "N1" && word.transitivity === null && (word.id === "671658fe-b207-5333-8b31-07e7ca6db6b8" || word.id === "e131998b-fb70-5ed6-9569-29ccf375646d")} />
          )}
          <UsageRow label="Cách dùng thực tế" value={word.usageNote} />
          {notes.length > 0 && (
            <div>
              <dt className="text-xs font-medium text-muted">Lưu ý / từ dễ nhầm</dt>
              <dd className="mt-1 flex flex-col gap-1 rounded-lg bg-amber-50 dark:bg-amber-500/10 p-2 text-amber-800 dark:text-amber-300">
                {notes.map((note, i) => (
                  <p key={i}>{note}</p>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </section> : null}

      <VocabularyKanjiLinks surface={word.word} level={word.jlpt} />

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Ví dụ</h2>
        {examples.length < 3 && (
          <p className="rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
            Hiện có {examples.length}/3 ngữ cảnh. Phần còn thiếu chưa được tự điền để tránh đưa câu chưa kiểm chứng vào bài học.
          </p>
        )}
        {examples.length === 0 && (
          <p className="rounded-xl border border-dashed border-border p-3 text-xs text-muted">Chưa có ví dụ đã kiểm tra.</p>
        )}
        {examples.map((example) => (
          <div key={example.exampleNo} className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <div className="mb-2 flex flex-wrap items-center gap-1.5 pl-7 text-[10px] font-semibold">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">{EXAMPLE_TYPE_LABELS[example.exampleType]}</span>
              {example.difficulty && (
                <span className="rounded-full bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-muted">Mức {example.difficulty}/3</span>
              )}
              {example.focusNote && (
                <span className="rounded-full bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 text-amber-800 dark:text-amber-300">{example.focusNote}</span>
              )}
            </div>
            <div className="flex items-start gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                {example.exampleNo}
              </span>
              <div className="flex-1">
                <JapaneseSentence
                  text={example.exampleJp}
                  className="text-base"
                  priorityWordId={word.id}
                  furiganaTokens={example.furiganaTokens}
                  includeN1={word.jlpt === "N1"}
                />
              </div>
            </div>
            <p className="mt-1 pl-7 text-sm text-muted">{example.exampleVi}</p>
            {word.jlpt === "N1" && <VocabularyGrammarLinks wordId={word.id} example={example.exampleJp} />}
          </div>
        ))}
      </section>

      <PersonalExamples targetType="vocab" targetId={word.id} focusText={word.word} />
    </div>
  );
}

function UsageRow({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null;
  return (
    <div>
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-0.5">{value}</dd>
    </div>
  );
}

function UsageListRow({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="font-jp mt-1 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-slate-100 dark:bg-white/10 px-2 py-1 text-sm">
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}

function getPrimaryGrammarLabel(partOfSpeech: PartOfSpeech, transitivity: Transitivity, usageNote: string): string {
  if (partOfSpeech !== "verb") return PART_OF_SPEECH_LABELS[partOfSpeech];
  if (transitivity === "intransitive") return "自動詞";
  if (transitivity === "transitive") return "他動詞";

  const note = usageNote.toLowerCase();
  const explicitlyBoth =
    (usageNote.includes("自動詞") && usageNote.includes("他動詞")) ||
    (note.includes("tự động từ") && note.includes("tha động từ")) ||
    usageNote.includes("自他");
  return explicitlyBoth ? "自動詞・他動詞" : "動詞";
}

function getVerbGroupDisplay(verbClass: VerbClass): string {
  switch (verbClass) {
    case "godan":
      return "Nhóm 1";
    case "ichidan":
      return "Nhóm 2";
    case "suru":
    case "kuru":
      return "Nhóm 3";
    default:
      return "";
  }
}

const VERB_ROWS: { key: keyof Extract<Conjugation, { kind: "verb" }>; label: string }[] = [
  { key: "dictionaryForm", label: "Dạng từ điển（辞書形）" },
  { key: "masuForm", label: "Dạng lịch sự（ます形）" },
  { key: "masuTaForm", label: "Lịch sự quá khứ（ました形）" },
  { key: "masuNaiForm", label: "Lịch sự phủ định（ません形）" },
  { key: "masuNaiTaForm", label: "Lịch sự phủ định quá khứ（ませんでした形）" },
  { key: "teForm", label: "Thể て（て形）" },
  { key: "naiForm", label: "Phủ định hiện tại（現在否定形／ない形）" },
  { key: "naiTaForm", label: "Phủ định quá khứ（過去否定形／なかった形）" },
  { key: "taForm", label: "Quá khứ（過去形／た形）" },
  { key: "potentialForm", label: "Khả năng（可能形）" },
  { key: "volitionalForm", label: "Ý chí / rủ rê（意向形）" },
  { key: "passiveForm", label: "Bị động（受身形）" },
  { key: "causativeForm", label: "Sai khiến（使役形）" },
  { key: "causativePassiveForm", label: "Sai khiến bị động（使役受身形）" },
  { key: "imperativeForm", label: "Mệnh lệnh（命令形）" },
  { key: "conditionalForm", label: "Điều kiện（条件形／ば形）" },
];

const ADJECTIVE_ROWS: {
  key: keyof Extract<Conjugation, { kind: "i_adjective" | "na_adjective" }>;
  label: string;
}[] = [
  { key: "dictionaryForm", label: "Dạng gốc（辞書形）" },
  { key: "negativeForm", label: "Phủ định hiện tại（現在否定形）" },
  { key: "pastForm", label: "Quá khứ（過去形）" },
  { key: "negativePastForm", label: "Phủ định quá khứ（過去否定形）" },
  { key: "teForm", label: "Dạng nối（て形）" },
  { key: "conditionalForm", label: "Điều kiện（条件形）" },
];

function compactMeaning(meaningVi: string): string {
  const primary = meaningVi
    .split(/[;；,，]/u)
    .map((part) => part.trim())
    .find(Boolean);
  return (primary || meaningVi.trim()).replace(/[。.]$/u, "");
}

function negateMeaning(base: string): string {
  if (/^có thể\b/iu.test(base)) return base.replace(/^có thể\b/iu, "không thể");
  if (/^có\b/iu.test(base)) return base.replace(/^có\b/iu, "không có");
  return `không ${base}`;
}

function getConjugationGloss(
  conjugation: Conjugation,
  key: string,
  value: string,
  meaningVi: string,
  transitivity: Transitivity,
  senseSpecificTransitivity = false,
): string {
  if (value === "—" || value.split("／").every((part) => part === "—")) {
    return "thường không dùng trong cách dùng này";
  }
  const base = compactMeaning(meaningVi);

  if (conjugation.kind === "verb") {
    switch (key) {
      case "dictionaryForm":
        return base;
      case "masuForm":
        return `${base} — lịch sự`;
      case "masuTaForm":
        return `đã ${base} — lịch sự`;
      case "masuNaiForm":
        return `${negateMeaning(base)} — lịch sự`;
      case "masuNaiTaForm":
        return `đã ${negateMeaning(base)} — lịch sự`;
      case "teForm":
        return `${base}; dạng nối`;
      case "naiForm":
        return negateMeaning(base);
      case "naiTaForm":
        return `đã ${negateMeaning(base)}`;
      case "taForm":
        return `đã ${base}`;
      case "potentialForm":
        return /^có thể\b/iu.test(base) ? "khả năng thực hiện" : `có thể ${base}`;
      case "volitionalForm":
        return `hãy/cùng ${base}`;
      case "passiveForm":
        if (senseSpecificTransitivity) return "Bị động: tùy nghĩa/cấu trúc tự–tha; xem cách dùng.";
        return transitivity === "transitive" ? `được/bị ${base}` : "bị động gián tiếp; tùy ngữ cảnh";
      case "causativeForm":
        return `bắt/cho ai ${base}`;
      case "causativePassiveForm":
        return `bị bắt phải ${base}`;
      case "imperativeForm":
        return `hãy ${base}! — mệnh lệnh mạnh`;
      case "conditionalForm":
        return `nếu ${base}`;
      default:
        return base;
    }
  }

  switch (key) {
    case "dictionaryForm":
      return base;
    case "negativeForm":
      return negateMeaning(base);
    case "pastForm":
      return `trước đó ${base}`;
    case "negativePastForm":
      return `trước đó ${negateMeaning(base)}`;
    case "teForm":
      return `${base}; dạng nối`;
    case "conditionalForm":
      return `nếu ${base}`;
    default:
      return base;
  }
}

function ConjugationTable({
  conjugation,
  meaningVi,
  transitivity,
  senseSpecificTransitivity = false,
}: {
  conjugation: Conjugation;
  meaningVi: string;
  transitivity: Transitivity;
  senseSpecificTransitivity?: boolean;
}) {
  const rows =
    conjugation.kind === "verb"
      ? VERB_ROWS.map((r) => ({
          key: r.key,
          label: r.label,
          value: conjugation[r.key],
          gloss: getConjugationGloss(conjugation, r.key, conjugation[r.key], meaningVi, transitivity, senseSpecificTransitivity),
        }))
      : ADJECTIVE_ROWS.map((r) => ({
          key: r.key,
          label: r.label,
          value: conjugation[r.key],
          gloss: getConjugationGloss(conjugation, r.key, conjugation[r.key], meaningVi, transitivity),
        }));

  return (
    <div>
      <dt className="text-xs font-medium text-muted">Các thể（各活用形）</dt>
      <dd className="mt-1 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 dark:bg-surface-muted p-3 text-sm">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-3 border-b border-slate-100 dark:border-white/10 pb-2 last:border-b-0 last:pb-0"
          >
            <span className="text-xs leading-relaxed text-muted">{row.label}</span>
            <span className="min-w-0 text-right">
              <span className="font-jp block break-words font-medium">{row.value}</span>
              <span className="mt-0.5 block break-words font-sans text-xs font-normal leading-relaxed text-muted">
                （{row.gloss}）
              </span>
            </span>
          </div>
        ))}
      </dd>
    </div>
  );
}
