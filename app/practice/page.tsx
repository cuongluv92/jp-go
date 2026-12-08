"use client";
import { StudyToolPanel } from "@/components/study-tool-panel";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { PracticeSaveNotice, usePracticeAttempt } from "./practice-attempt-status";
import { QuizRunner } from "@/components/quiz-runner";
import { SegmentedTabs } from "@/components/segmented-tabs";
import { getCached, setCached } from "@/lib/data/client-cache";
import { createCustomTest, deleteCustomTest, listCustomTests, type CustomTestQuestion, type CustomTestRow } from "@/lib/data/custom-test-service";
import { generatePracticeTest, type GeneratedSection, type GeneratedTest } from "@/lib/data/jlpt-practice-generator";
import { listReviewedGrammarQuestionsByLevel } from "@/lib/data/grammar-service";
import type { SectionResult } from "@/lib/data/practice-attempt-service";
import {
  ALL_SKILL_KINDS,
  generateSkillPractice,
  SKILL_KIND_DESCRIPTIONS,
  SKILL_KIND_LABELS,
  type SkillPracticeKind,
  type SkillPracticeSet,
} from "@/lib/data/skill-practice-generator";
import { listActiveStudyPlans } from "@/lib/data/study-plan-service";
import { useVocabulary } from "@/lib/data/vocabulary-context";
import { createClient } from "@/lib/supabase/client";
import { JLPT_BLUEPRINTS } from "@/lib/jlpt-blueprint";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";

type Tab = "auto" | "skills" | "custom";

const PRACTICE_USER_CACHE_KEY = "practice-user-id";
const CUSTOM_TESTS_CACHE_PREFIX = "practice-custom-tests-";

export default function PracticePage() {
  const [tab, setTab] = useState<Tab>("auto");
  const [userId, setUserId] = useState<string | null>(getCached<string | null>(PRACTICE_USER_CACHE_KEY) ?? null);

  useEffect(() => {
    let cancelled = false;
    async function loadUser() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!cancelled) {
        setUserId(user?.id ?? null);
        setCached<string | null>(PRACTICE_USER_CACHE_KEY, user?.id ?? null);
      }
    }
    void loadUser();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Luyện tập</h1>
          <p className="mt-1 text-sm text-muted">Đề JLPT, luyện theo kỹ năng và đề của bạn.</p>
        </div>
        <Link href="/study-tools" className="inline-flex min-h-11 items-center rounded-xl border border-accent bg-accent-soft px-3 text-sm font-semibold text-accent">
          Học nâng cao →
        </Link>
      </div>
      <SegmentedTabs
        value={tab}
        onChange={setTab}
        options={[
          { value: "auto", label: "Đề JLPT" },
          { value: "skills", label: "Luyện đa dạng" },
          { value: "custom", label: "Đề của tôi" },
        ]}
      />

      {tab === "auto" && <Link href="/practice/private" className="font-semibold text-accent">Đề thi JLPT của tôi →</Link>}
      {tab === "auto" ? <AutoPracticeTab userId={userId} /> : tab === "skills" ? <SkillPracticeTab userId={userId} /> : <CustomTestsTab userId={userId} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4.1 Luyện đề tự động theo cấu trúc JLPT
// ---------------------------------------------------------------------------

function AutoPracticeTab({ userId }: { userId: string | null }) {
  const { words, examples, gradeFlashcard } = useVocabulary();
  const [level, setLevel] = useState<JlptLevel>("N3");
  const [levelAutoPicked, setLevelAutoPicked] = useState(false);
  const levelLocked = useRef(false);
  const [test, setTest] = useState<GeneratedTest | null>(null);
  const [runIndex, setRunIndex] = useState(0);
  const [results, setResults] = useState<SectionResult[]>([]);
  const [summary, setSummary] = useState<SectionResult[] | null>(null);
  const attempt = usePracticeAttempt(userId);
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");

  // Mặc định chọn sẵn cấp độ của lộ trình đang học (nếu có) để luyện tập
  // "khớp" với lộ trình thay vì luôn phải tự chọn lại N3 — vẫn cho đổi cấp
  // độ tự do vì "Luyện đề tự động" độc lập với lộ trình, không bị khoá cứng.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    async function loadDefaultLevel() {
      const supabase = createClient();
      const plans = await listActiveStudyPlans(supabase, userId!);
      if (!cancelled && !levelLocked.current && plans.length > 0) {
        setLevel(plans[0].jlpt_level);
        setLevelAutoPicked(true);
      }
    }
    void loadDefaultLevel();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const blueprint = JLPT_BLUEPRINTS[level];
  const availableSections = test?.sections.filter((s) => s.available) ?? [];
  const currentSection: GeneratedSection | undefined = availableSections[runIndex];

  async function handleGenerate() {
    levelLocked.current = true;
    setGenerating(true);
    setGenerateError("");
    try {
      const grammarQuestions = await listReviewedGrammarQuestionsByLevel(createClient(), level);
      const generated = generatePracticeTest(blueprint, words, examples, grammarQuestions);
      setTest(generated);
      setRunIndex(0);
      setResults([]);
      setSummary(null);
    } catch {
      setGenerateError("Chưa tải được kho câu hỏi ngữ pháp. Hãy thử lại sau.");
    } finally {
      setGenerating(false);
    }
  }

  function handleSectionFinish(correctCount: number) {
    const section = currentSection!;
    const nextResults = [
      ...results,
      {
        kind: section.kind,
        title: section.title,
        correct: correctCount,
        total: section.questions.length,
      },
    ];
    if (runIndex + 1 >= availableSections.length) {
      setResults(nextResults);
      setSummary(nextResults);
      attempt.finish("auto_jlpt", level, nextResults);
      return;
    }
    setResults(nextResults);
    setRunIndex((i) => i + 1);
  }

  if (summary) {
    const correct = summary.reduce((sum, s) => sum + s.correct, 0);
    const total = summary.reduce((sum, s) => sum + s.total, 0);
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="text-4xl">✅</p>
        <p className="text-sm">
          Hoàn thành đề {level}! Đúng {correct}/{total} câu.
        </p>
        <div className="flex w-full flex-col gap-1 text-left text-xs text-muted">
          {summary.map((s) => (
            <p key={s.kind}>
              {s.title}: {s.correct}/{s.total}
            </p>
          ))}
        </div>
        {test?.sections.some((section) => !section.available) && (
          <p className="text-xs text-muted">
            Chưa đủ câu hỏi cho: {test.sections.filter((section) => !section.available).map((section) => section.title).join(", ")}.
          </p>
        )}
        <PracticeSaveNotice status={attempt.status} onRetry={attempt.retry} />
        <button
          type="button"
          disabled={attempt.status === "saving"}
          onClick={() => {
            setTest(null);
            setSummary(null);
            attempt.reset();
          }}
          className="text-sm font-medium text-accent"
        >
          ← Làm đề khác
        </button>
      </div>
    );
  }

  if (currentSection) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold text-foreground">
          Phần {runIndex + 1}/{availableSections.length} · {currentSection.title} · {currentSection.questions.length} câu
        </p>
        <QuizRunner
          key={`${currentSection.kind}-${runIndex}`}
          items={currentSection.questions}
          onAnswer={(item, correct) => {
            if (item.vocabId) gradeFlashcard(item.vocabId, correct ? "da_nho" : "chua_nho");
          }}
          onFinish={(correct) => void handleSectionFinish(correct)}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="mb-2 text-sm font-semibold text-foreground">Chọn cấp độ</h2>
        <div className="grid grid-cols-5 gap-2">
          {JLPT_LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              disabled={generating}
              aria-pressed={level === lv}
              onClick={() => {
                levelLocked.current = true;
                setTest(null);
                setGenerateError("");
                setLevel(lv);
                setLevelAutoPicked(false);
              }}
              className={`rounded-xl border px-2 py-2 text-sm font-semibold transition ${
                level === lv ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface text-foreground"
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
        {levelAutoPicked && <p className="mt-2 text-xs text-accent">Đã chọn sẵn theo cấp độ lộ trình bạn đang học.</p>}
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Loại mục và thời lượng bám cấu trúc JLPT công khai; số câu là mục tiêu mô phỏng và có thể khác kỳ thi thật.{" "}
          <a href="https://www.jlpt.jp/e/guideline/testsections.html" target="_blank" rel="noreferrer" className="font-medium text-accent underline">
            Xem nguồn chính thức ↗
          </a>
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-border p-3 text-xs text-muted">
        <p className="mb-1 font-semibold text-foreground">
          Phần không nghe {level} ({blueprint.minutes} phút):
        </p>
        {blueprint.sections.map((s) => (
          <p key={s.title}>
            {s.title}: {s.questionCount} câu
          </p>
        ))}
      </div>

      <button
        type="button"
        onClick={() => void handleGenerate()}
        disabled={generating}
        className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition active:scale-[0.98]"
      >
        {generating ? "Đang ghép đề..." : "Tạo đề luyện tập"}
      </button>

      {generateError && <p role="alert" className="rounded-xl border border-rose-200 dark:border-rose-500/25 bg-rose-50 dark:bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-400">{generateError}</p>}

      {test && availableSections.length === 0 && (
        <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">
          Chưa đủ nội dung đã kiểm tra ở cấp {level} để tự sinh câu hỏi có căn cứ.
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Luyện nhiều kỹ năng — không giả làm cấu trúc đề JLPT
// ---------------------------------------------------------------------------

function SkillPracticeTab({ userId }: { userId: string | null }) {
  const { words, examples, gradeFlashcard } = useVocabulary();
  const [level, setLevel] = useState<JlptLevel>("N3");
  const [questionCount, setQuestionCount] = useState(15);
  const [practice, setPractice] = useState<SkillPracticeSet | null>(null);
  const [result, setResult] = useState<{ correct: number; total: number } | null>(null);
  const attempt = usePracticeAttempt(userId);
  const [selectedKinds, setSelectedKinds] = useState<SkillPracticeKind[]>(ALL_SKILL_KINDS);

  function generate() {
    setPractice(generateSkillPractice(level, words, examples, questionCount, Math.random, selectedKinds));
    setResult(null);
  }

  function toggleKind(kind: SkillPracticeKind) {
    setSelectedKinds((current) => {
      if (current.includes(kind)) return current.length === 1 ? current : current.filter((item) => item !== kind);
      return [...current, kind];
    });
    setPractice(null);
  }

  function finish(correct: number) {
    const total = practice?.questions.length ?? 0;
    setResult({ correct, total });
    if (total > 0) {
      attempt.finish("skill_mix", level, [{ kind: "skill_mix", title: "Luyện nhiều kỹ năng", correct, total }]);
    }
  }

  if (practice && practice.questions.length > 0 && !result) {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5 text-[11px] text-muted">
          {Object.entries(practice.countsByKind).map(([kind, count]) => (
            <span key={kind} className="rounded-full bg-slate-100 dark:bg-white/10 px-2 py-1">
              {SKILL_KIND_LABELS[kind as keyof typeof SKILL_KIND_LABELS]} · {count}
            </span>
          ))}
        </div>
        <QuizRunner
          items={practice.questions}
          onAnswer={(item, correct) => {
            if (item.vocabId) gradeFlashcard(item.vocabId, correct ? "da_nho" : "chua_nho");
          }}
          onFinish={(correct) => void finish(correct)}
        />
      </div>
    );
  }

  if (result) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="text-4xl">✅</p>
        <p className="text-sm">Hoàn thành {result.total} câu · đúng {result.correct}/{result.total}.</p>
        <p className="text-xs text-muted">Câu sai đã quay lại cuối buổi và được đưa vào lịch ôn sớm.</p>
        <PracticeSaveNotice status={attempt.status} onRetry={attempt.retry} />
        <button
          type="button"
          disabled={attempt.status === "saving"}
          onClick={() => {
            setPractice(null);
            setResult(null);
            attempt.reset();
          }}
          className="text-sm font-medium text-accent"
        >
          ← Tạo buổi khác
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Chọn cấp độ</h2>
            <p className="text-xs text-muted">{questionCount} câu · {selectedKinds.length} mục luyện</p>
          </div>
          <StudyToolPanel title="Tùy chọn buổi luyện" icon="settings">
            <div className="space-y-4">
              <div>
                <h2 className="mb-2 text-sm font-semibold">Số câu</h2>
                <div className="grid grid-cols-3 gap-2">
                  {[10, 15, 20].map((count) => (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={questionCount === count}
                      onClick={() => setQuestionCount(count)}
                      className={`rounded-xl border py-2 text-sm font-semibold ${questionCount === count ? "border-accent bg-accent-soft text-accent" : "border-border bg-surface"}`}
                    >
                      {count} câu
                    </button>
                  ))}
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-semibold">Chọn mục muốn luyện</legend>
                <div className="grid gap-2 min-[420px]:grid-cols-2">
                  {ALL_SKILL_KINDS.map((kind) => {
                    const active = selectedKinds.includes(kind);
                    return (
                      <button
                        key={kind}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleKind(kind)}
                        className={`rounded-xl border p-3 text-left transition ${active ? "border-accent bg-accent-soft" : "border-border bg-surface"}`}
                      >
                        <span className={`block text-sm font-semibold ${active ? "text-accent" : "text-foreground"}`}>
                          {active ? "✓ " : ""}{SKILL_KIND_LABELS[kind]}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{SKILL_KIND_DESCRIPTIONS[kind]}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-muted">Có thể chọn một mục để luyện sâu hoặc nhiều mục để luyện xen kẽ.</p>
              </fieldset>
            </div>
          </StudyToolPanel>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {JLPT_LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setLevel(item);
                setPractice(null);
              }}
              className={`rounded-xl border px-2 py-2 text-sm font-semibold ${level === item ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <button type="button" onClick={generate} className="rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground">
        Bắt đầu {selectedKinds.length === 1 ? SKILL_KIND_LABELS[selectedKinds[0]].toLowerCase() : "luyện các mục đã chọn"}
      </button>

      {practice && practice.questions.length === 0 && (
        <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">Cấp {level} chưa có đủ nội dung đã kiểm tra để tạo buổi luyện.</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4.2 Đề của tôi — độc lập với lộ trình học
// ---------------------------------------------------------------------------

function emptyQuestion(): CustomTestQuestion {
  return { prompt: "", options: ["", "", "", ""], correctIndex: 0 };
}

function CustomTestsTab({ userId }: { userId: string | null }) {
  const [tests, setTests] = useState<CustomTestRow[]>(userId ? (getCached<CustomTestRow[]>(CUSTOM_TESTS_CACHE_PREFIX + userId) ?? []) : []);
  const [creating, setCreating] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [draftError, setDraftError] = useState("");
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState<JlptLevel | "">("");
  const [questions, setQuestions] = useState<CustomTestQuestion[]>([emptyQuestion()]);
  const [running, setRunning] = useState<CustomTestRow | null>(null);
  const [summary, setSummary] = useState<{
    correct: number;
    total: number;
  } | null>(null);
  const attempt = usePracticeAttempt(userId);

  useEffect(() => {
    if (!userId) return;
    const supabase = createClient();
    void listCustomTests(supabase, userId).then((rows) => {
      setTests(rows);
      setCached<CustomTestRow[]>(CUSTOM_TESTS_CACHE_PREFIX + userId, rows);
    });
  }, [userId]);

  function updateQuestion(index: number, patch: Partial<CustomTestQuestion>) {
    setQuestions((prev) => prev.map((q, i) => (i === index ? { ...q, ...patch } : q)));
  }

  function updateOption(qIndex: number, oIndex: number, value: string) {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIndex
          ? {
              ...q,
              options: q.options.map((o, j) => (j === oIndex ? value : o)),
            }
          : q,
      ),
    );
  }

  async function handleSave() {
    if (savingDraft) return;
    setDraftError("");
    if (!userId) {
      setDraftError("Đăng nhập để lưu đề của bạn.");
      return;
    }
    if (!title.trim()) {
      setDraftError("Nhập tên đề trước khi lưu.");
      return;
    }
    const incomplete = questions.findIndex((q) => !q.prompt.trim() || q.options.some((option) => !option.trim()));
    if (incomplete !== -1) {
      setDraftError(`Điền nội dung và đủ đáp án ở câu ${incomplete + 1} trước khi lưu.`);
      return;
    }

    setSavingDraft(true);
    try {
      const created = await createCustomTest(createClient(), userId, title.trim(), level || null, questions);
      setTests((prev) => {
        const next = [created, ...prev];
        setCached<CustomTestRow[]>(CUSTOM_TESTS_CACHE_PREFIX + userId, next);
        return next;
      });
      setCreating(false);
      setTitle("");
      setLevel("");
      setQuestions([emptyQuestion()]);
    } catch {
      setDraftError("Chưa lưu được đề. Nội dung vẫn ở đây để bạn thử lại.");
    } finally {
      setSavingDraft(false);
    }
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    await deleteCustomTest(supabase, id);
    setTests((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (userId) setCached<CustomTestRow[]>(CUSTOM_TESTS_CACHE_PREFIX + userId, next);
      return next;
    });
  }

  function handleFinishRun(correctCount: number) {
    if (!running) return;
    const total = running.content.length;
    setSummary({ correct: correctCount, total });
    attempt.finish("custom", running.jlpt_level, [{ kind: "custom", title: running.title, correct: correctCount, total }]);
  }

  if (running) {
    if (summary) {
      return (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <p className="text-4xl">✅</p>
          <p className="text-sm">
            Hoàn thành &quot;{running.title}&quot;! Đúng {summary.correct}/{summary.total} câu.
          </p>
          <PracticeSaveNotice status={attempt.status} onRetry={attempt.retry} />
          <button
            type="button"
            disabled={attempt.status === "saving"}
            onClick={() => {
              setRunning(null);
              setSummary(null);
              attempt.reset();
            }}
            className="text-sm font-medium text-accent"
          >
            ← Quay lại danh sách đề
          </button>
        </div>
      );
    }
    return <QuizRunner items={running.content} onFinish={(c) => void handleFinishRun(c)} />;
  }

  return (
    <div className="flex flex-col gap-4">
      {!creating ? (
        <button type="button" onClick={() => { setDraftError(""); setCreating(true); }} className="rounded-xl border border-accent px-4 py-3 text-sm font-semibold text-accent">
          + Tạo đề mới
        </button>
      ) : (
        <fieldset aria-label="Soạn đề mới" disabled={savingDraft} className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface p-4">
          <input
            type="text"
            placeholder="Tên đề"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <div className="flex flex-wrap gap-2">
            {JLPT_LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv === level ? "" : lv)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  level === lv ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>

          {questions.map((q, qIndex) => (
            <div key={qIndex} className="flex flex-col gap-2 rounded-lg border border-dashed border-border p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted">Câu {qIndex + 1}</span>
                {questions.length > 1 && (
                  <button type="button" onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qIndex))} className="text-xs text-rose-600">
                    Xoá
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Câu hỏi"
                value={q.prompt}
                onChange={(e) => updateQuestion(qIndex, { prompt: e.target.value })}
                className="rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-accent"
              />
              {q.options.map((option, oIndex) => (
                <label key={oIndex} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={q.correctIndex === oIndex}
                    onChange={() => updateQuestion(qIndex, { correctIndex: oIndex })}
                  />
                  <input
                    type="text"
                    placeholder={`Đáp án ${oIndex + 1}`}
                    value={option}
                    onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                    className="flex-1 rounded-lg border border-border px-2 py-1.5 text-sm outline-none focus:border-accent"
                  />
                </label>
              ))}
            </div>
          ))}

          <button
            type="button"
            onClick={() => setQuestions((prev) => [...prev, emptyQuestion()])}
            className="rounded-lg border border-border py-2 text-xs text-muted"
          >
            + Thêm câu hỏi
          </button>

          {draftError && <p role="alert" className="text-sm text-rose-700 dark:text-rose-400">{draftError}</p>}
          <div className="flex gap-2">
            <button type="button" onClick={() => setCreating(false)} className="flex-1 rounded-lg border border-border py-2 text-sm text-muted">
              Huỷ
            </button>
            <button type="button" onClick={() => void handleSave()} className="flex-1 rounded-lg bg-accent py-2 text-sm font-semibold text-accent-foreground">
              {savingDraft ? "Đang lưu đề…" : "Lưu đề"}
            </button>
          </div>
        </fieldset>
      )}

      <div className="flex flex-col gap-2">
        {tests.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">Bạn chưa có đề nào. Tạo đề mới để bắt đầu luyện tập.</p>
        ) : (
          tests.map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3">
              <button type="button" onClick={() => setRunning(t)} className="flex-1 text-left">
                <p className="text-sm font-semibold">{t.title}</p>
                <p className="text-xs text-muted">
                  {t.jlpt_level ?? "Không phân cấp"} · {t.content.length} câu
                </p>
              </button>
              <button type="button" onClick={() => void handleDelete(t.id)} className="text-xs text-rose-600">
                Xoá
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
