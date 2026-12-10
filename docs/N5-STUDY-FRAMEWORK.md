# JP-GO N5 Study Framework

**Scope:** N5 only. Owner decision (2026-12-10): missing listening explanations, scripts, translations, furigana, or line timestamps are optional and must not block release of verified N5 core features. Record NOT_IN_SOURCE or HOLD for unavailable/unverified details; never fabricate them. Missing original exam audio, incorrect keys, broken access, or invalid media remain core blockers for the affected exam/section.

**Reference:** Use the existing LearnWithSubs N2 listening page as the UI/interaction reference only. The site has exam material for N1–N3; it does not provide N5. Do not try to access or search for an N5 page there again. Do not copy N2/N3 question text, transcripts, audio, or translations into N5. N5 content must come from the owner's Dropbox source package; where that package is incomplete, record the gap rather than inventing data.

## 1. Fixed rules

- Preserve all current Production papers, question order, question indexes, answers, images, audio objects, owner restrictions, and learning progress.
- No duplicate import. Existing paper identity is its exact slug; each question is its unchanged zero-based index in `questions`.
- Never alter answer keys or original prompt/options while adding study material. Any source conflict is HOLD, not silent correction.
- Review content stays lazy-loaded through `jp_private_paper_question_review`; initial paper projection contains only availability flags.
- Only the owner account can read private papers and review content.
- In every `mock_*` part, answer/explanation/transcript controls remain hidden until that run is submitted.
- Whole-paper audio remains a single original asset. Per-line playback appears only when verified `startMs/endMs` exist. Never estimate timestamps by dividing audio duration.
- Furigana appears only when source-backed or explicitly checked. No automatic guessed readings.
- Keep N5-only UI behind `paper.level === "N5"`; N4/N3 behavior must remain unchanged.
- No public URLs for private R2 media. No source audio, PDF, or image moved to a public bucket.

## 2. Study data contract

Optional fields live under each question's existing `reviewDetail` object. No new table or duplicated question rows.

- `explanation`: concise explanation grounded in the supplied answer key/source.
- `translation`: Vietnamese translation of the question/passage or transcript.
- `script`: original Japanese listening script.
- `transcript[]`: line-level `japanese`, optional `translation`, optional `furiganaText`, and optional verified `startMs/endMs`.
- `furigana`: optional `prompt`, `passage`, and `options[]` with explicit ruby markers `⟦漢字|かな⟧`.
- `optionAnalysis[]`: zero-based option `index`, optional translation, and source-supported reason.
- `grammar[]` / `vocabulary[]`: `term`, optional `reading`, `meaning`, `note`, `example`.
- `source`: file/page or source identifier sufficient to trace the entry.

Only non-empty, valid fields set `reviewAvailable`. The RPC returns details on demand; it never returns the full `reviewDetail` in the initial paper response.

## 3. LearnWithSubs-inspired N5 experience

1. Question navigator grouped by section; current/answered/correct/incorrect/unanswered states.
2. Original question text, passage, diagram/crop, and answer options preserved.
3. Collapsed answer and explanation controls.
4. Optional option-by-option analysis; show only where source material supports it.
5. Optional furigana toggle; show only for explicitly annotated text.
6. Listening: one persistent original full-track player, transcript line reveal, show/hide all, line-aligned Vietnamese translation, and per-line play only for verified time ranges.
7. Optional grammar and vocabulary notes under the relevant question.
8. Keep the existing mock timer, answer persistence, result summary, and hidden-review gate.
9. Keep the player mounted while navigating questions; no audio reload per question.
10. On iPhone, controls must fit narrow width, provide immediate feedback, and not introduce heavy frontend dictionaries or eager downloads.

## 4. Existing N5 Production inventory (verified from Supabase)

| Slug | Questions | Listening | Review detail currently present |
|---|---:|---:|---:|
| n5-2010-2011 | 80 | 15 | 49 |
| n5-2012-12 | 91 | 24 | 66 |
| n5-2013-07 | 91 | 24 | 13 |
| n5-2017-07 | 89 | 24 | 14 |
| **Total** | **351** | **87** | **142** |

The 142 existing review entries comprise 103 theory and 39 listening entries. They are already live and must not be reimported. A structural query also confirmed 351/351 questions have a non-empty prompt, at least two options, and an in-range answer index. Across these four papers, all 58 image references and all 15 question-level audio references resolve to private asset rows; each paper has one whole-track audio asset. Among the prepared-but-held N5 items, the current V09 bundle identifies 4 image-dependent theory entries and 48 listening entries whose keys/structure were checked but whose audio semantics remain unverified. The four image holds are N5 2010–2011 indexes 14, 26, 27, and 60 (source answer numbers 4, 2, 4, and 3 respectively); their private asset rows exist, but the actual R2-served image bytes still need visual readback. The N5 2010–2011 set includes 15 full-script/translation drafts within those 48 listening holds; do not count them twice. Twelve N5 grammar explanations for 2010–2011 (Q15–26 in the source's numbering) have no explanation page in the supplied PDF; leave them as answer-only unless a valid source is found.

Prior audio comparison found strong but non-identical signal similarity between N5 2010–2011 and N5 2017-07. This is not proof of identical spoken content or exam identity. Keep slugs and audio objects separate.

## 5. Additional Dropbox source inventory

| Source period | Dropbox materials | Current disposition |
|---|---|---|
| 2015-12 | Question PDF with answer tables | Theory/answer extraction possible; no audio file in the N5 Dropbox folder; listening HOLD |
| 2016-07 | Question PDF with answer tables | Theory/answer extraction possible; no audio file in the N5 Dropbox folder; listening HOLD |
| 2016-12 | Question PDF with answer tables | Theory/answer extraction possible; no audio file in the N5 Dropbox folder; listening HOLD |
| 2017-12 | Question PDF with answer tables | Theory/answer extraction possible; no audio file in the N5 Dropbox folder; listening HOLD |
| 2018 | Question/answer/script PDF and one M4A | Supabase audit has a 91-question draft and 16 crops; answer/content/usage-right review recorded true, final audio semantic check pending. Source-crop visual spot review: 16/16 inspected locally; two narrow text crops (v13/v15) contain the complete option lines. Actual served R2 bytes and spoken-content match remain to be verified. Not published. |
| 2021-12 | Question PDF, answer PDF, script PDF, MP3 | 67-question source inventory and 16 technical crops exist. Current audit marks content, answers, audio, images, and usage rights unverified; script PDF requests attribution. HOLD pending rights/source review and media verification. |
| 2022-12 | Answer-reference inventory only | No complete N5 question/audio package found in the current Dropbox N5 folder; HOLD. |

LearnWithSubs is used only as the N2 layout reference. It has N1–N3 material, not N5; do not attempt further N5 access there. It cannot fill these content gaps. Do not use unrelated public exam sites or invent missing audio/answers.

## 6. Acceptance gates — core integrity mandatory; learning extras optional

### A. Source and content
- [ ] Every N5 paper has a source manifest with exact Dropbox file names and SHA-256.
- [ ] Question count, section order, question labels, options, and answer indexes match the source.
- [ ] Every diagram/image crop is visually checked against the original page; crop is not clipped or shifted.
- [ ] No duplicate question, missing option, wrong index, or silent answer-key correction.
- [ ] Explanation, translation, grammar, vocabulary, and furigana are added only when supported and checked.
- [ ] Every listening script is checked against its own period's audio; no script/audio association based only on similar filenames or spectral similarity.

### B. Media
- [ ] Audio container decodes; duration and SHA-256 match the source manifest.
- [ ] Audio speech/transcript alignment is verified. The current local environment has FFmpeg decoding but no Japanese ASR/forced-alignment model. A third-party transcription connector was suggested; do not upload owner audio to it unless the owner explicitly approves the external transfer.
- [ ] Spoken content is semantically verified against the script before pairing or releasing it.
- [ ] R2 object keys remain private; object bytes/hash are read back and compared.
- [ ] Per-line time ranges are aligned to the correct spoken line; no estimated ranges.
- [ ] Images served by the private media endpoint match the approved crop bytes.

### C. UI and behavior
- [ ] N5-only study controls render correctly in practice and after mock submission.
- [ ] All answer/explanation/transcript controls are collapsed initially.
- [ ] Unsubmitted mock never exposes review controls; submitted mock can reveal them.
- [ ] Furigana/translation toggles do not change the original question or answer.
- [ ] Transcript line reveal and whole-track player work; line-play appears only with verified timestamps.
- [ ] Previous/next question, question navigator, answer saving, timer, submit, and result summary remain correct.
- [ ] iPhone narrow-width check: no overflow, overlap, or player reload on question change.
- [ ] No unnecessary Kuromoji/ExcelJS/AWS SDK frontend bundle growth.

### D. Security and regression
- [ ] Owner account can access N5 private papers; non-owner and anon cannot.
- [ ] Review content is absent from initial projection and lazy-loaded only on demand.
- [ ] N4/N3 data, UI, progress, and permissions are unchanged.
- [ ] Existing 539 live N5–N4 items remain intact; no duplicate import.
- [ ] Production build, typecheck, lint, targeted tests, and preview smoke test pass.
- [ ] Versioned MD/ZIP, manifests, test results, and SHA-256 round-trip are saved.
- [ ] Final Production post-check confirms exact expected slugs/counts and no unexpected writes.

## 7. Work order

1. Complete the N5-only UI/data contract in the private branch and pass CI/preview.
2. Finish N5 existing live papers: source-backed theory details, image holds, all 48 listening holds, and 2010–2011 script/audio association.
3. Complete and verify additional source-complete N5 periods (2018, 2021-12) only when content, rights, and media gates pass.
4. Keep PDF-only periods in a visible HOLD inventory until a matching audio source is found; theory-only publication must be explicitly labelled as partial.
5. Run the full N5 regression and iPhone check.
6. Release verified N5 functionality and source-backed material without waiting for unavailable optional learning fields. Record remaining gaps in the handover; do not begin N4/N3 until N5 core is accepted.

**Release authorization:** owner requested development and production release of the verified N5 scope on 2026-12-10. Missing optional learning details are not release blockers; core security, build and correctness checks remain mandatory.
