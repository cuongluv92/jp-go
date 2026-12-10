# JP-GO — N5 completion gate (V01)

Last verified: 2026-12-10
Scope owner: N5 only. N4/N3 and other levels are frozen until this gate is signed off.

## Non-negotiable working rules

1. Work only on N5. Do not edit N4/N3, shared navigation, global player, auth, caching, or other levels unless a verified N5 blocker requires a narrowly scoped shared fix.
2. Do not merge or deploy partial N5 work. A passing PR or preview is not a release.
3. Preserve all released questions and answers. No re-import, reordering, deduplication by guess, or silent replacement.
4. Every content field must trace to the user's Dropbox source: file path + PDF page (and question number where possible). Record source SHA-256 before extraction.
5. Never invent scripts, translations, furigana, audio timecodes, distractor explanations, or missing source material. Use explicit HOLD when the source cannot support a field.
6. No per-question audio seeking until genuine time markers are verified against the original recording. Keep the original whole-paper audio player.
7. Explanations and answer keys remain hidden in practice until the learner opens them; all answer/review content remains unavailable during an unsubmitted mock exam.
8. Every write is staged, hashed, reviewed, and checked for duplicate question identity before import.
9. Release only after the complete N5 matrix passes; then perform owner-account Production smoke tests and verify non-owner denial.
10. Update this file and HANDOVER-LATEST after every work session. Do not start N4/N3 or a new level feature before N5 is signed off.

## Work states

Use exactly these states per question and per feature:
- `SOURCE_CHECKED`: source file/page is identified and readable.
- `EXTRACTED`: original content transcribed without interpretation.
- `DRAFT`: explanation/translation prepared from source.
- `REVIEWED`: second pass checks answer, Japanese, Vietnamese, speaker mapping, and source page.
- `READY`: all required fields and media are verified; automated checks pass.
- `RELEASED`: present in Production and owner-account smoke test passed.
- `HOLD`: source absent, illegible, conflicting, media alignment unknown, or insufficient evidence.

A question cannot skip states. A missing optional field is explicitly marked `NOT_IN_SOURCE`; it is not silently filled.

## Required question record

`level, paper_slug, section, original_order, question_number, source_file, source_sha256, source_page, source_answer_key, extracted_prompt, options, correct_answer, explanation, translation, furigana, media_ref, audio_start_ms, audio_end_ms, reviewer, state`

Keep the original exam order and wording. Furigana and audio offsets are optional only when independently verified. Record a reason for each HOLD.

## N5 source inventory (Dropbox)

Current folder: `/アプリ/jp-go-jlpt-import/JLPT/N5`

| Source set | Files observed | App paper status |
|---|---|---|
| 2010–2011 | PDF + original M4A | `n5-2010-2011` |
| 2012-12 | PDF + original M4A | `n5-2012-12` |
| 2013-07 | PDF + original MP3 | `n5-2013-07` |
| 2015-12 | standalone PDF | Not yet confirmed in app |
| 2016-07 | standalone PDF | Not yet confirmed in app |
| 2016-12 | standalone PDF | Not yet confirmed in app |
| 2017-07 | PDF + original M4A | `n5-2017-07` |
| 2017-12 | standalone PDF | Not yet confirmed in app |
| 2018 | PDF + original M4A | Not yet confirmed in app |
| 2021-12 | exam PDF + answer PDF + script PDF + original MP3 | Not yet confirmed in app |

This is an observed Dropbox inventory, not a claim that all ten sets are imported or complete. Re-list the folder before each import to detect additions/renames.

## Baseline: current four N5 papers in Production

Database inventory captured 2026-12-10. Counts below are source/data inventory, not final QA sign-off.

| Paper | Questions | Questions with review data | Listening | Listening with script | Listening with translation |
|---|---:|---:|---:|---:|---:|
| N5 2010–2011 | 80 | 49 | 15 | 0 | 0 |
| N5 2012-12 | 91 | 66 | 24 | 12 | 12 |
| N5 2013-07 | 91 | 13 | 24 | 13 | 13 |
| N5 2017-07 | 89 | 14 | 24 | 14 | 14 |
| **Total** | **351** | **142** | **87** | **39** | **39** |

Known baseline gaps:
- 2010–2011 listening: 15 questions; no transcript/translation currently attached to question review data.
- Current listening corpus: 39/87 questions have script and translation fields; this does not prove their text/audio alignment.
- Remaining theory and reading review data must be inventoried by individual question, not inferred from aggregate counts.
- Existing 421 previously released explanations across N5/N4 are immutable; N5-only changes must not alter N4 records.

## N5 feature checklist

### A. Learning experience
- [ ] N5 only: per-line reveal of verified dialogue.
- [ ] Translation toggle only when line mapping is proven; otherwise show whole translation separately.
- [ ] Furigana toggle backed by verified readings; no auto-generated guesses.
- [ ] Vocabulary cards with reading, meaning, and source context.
- [ ] Grammar notes with examples grounded in the source.
- [ ] Distractor analysis for every choice only when source/explanation supports it.
- [ ] Audio player retains original whole-paper file, rewind/forward, speed, mute, and mobile layout.
- [ ] Per-question audio playback only with verified start/end markers.
- [ ] Practice mode keeps answers/reviews collapsed; unsubmitted mock never reveals them.

### B. Content integrity
- [ ] Audit all 351 current question records against source PDFs and answer keys.
- [ ] Audit all 87 listening questions against original audio and source script where available.
- [ ] Review all 39 existing scripts and translations against the original source/audio.
- [ ] Resolve or explicitly HOLD all source conflicts and unreadable images.
- [ ] Inventory all N5 source sets not yet in the app; import only after duplicate/order/answer checks.
- [ ] Verify images, audio object references, content type, and private media access.

### C. Engineering and release
- [ ] Automated tests for line parsing, translation pairing, hidden-by-default controls, and mock gating.
- [ ] Typecheck, lint, unit tests, and production build pass.
- [ ] Mobile checks: iPhone viewport, audio controls, image fit, no layout overflow, responsive navigation.
- [ ] Security: owner can access private papers/media; non-owner denied; no public object URLs.
- [ ] Performance: no eager audio fetch, no repeated Supabase calls, no new heavy frontend dependency.
- [ ] Import is idempotent; question counts and original ordering unchanged.
- [ ] Release only after every N5 question is `READY` or has an explicitly approved `NOT_IN_SOURCE` field; no unresolved critical HOLD.
- [ ] Production smoke test on owner account; verify non-owner denial and unchanged N4/N3.

## Current engineering work

- PR #206: merged to `main` as `9c8d33e82d933720dd0bdbe66debc23c77c12e90`.
- Vercel Production deployment `dpl_EkHFJwQjW8fesYd4H1S1JDvcUfSX` is `READY` at `jp-goo.vercel.app`.
- CI typecheck, lint and targeted N5 review tests passed. Live Supabase checks confirmed owner access, lazy review, mock lock, non-owner denial and N4 projection compatibility.
- This deployment is the N5 study UI/code foundation only. It did not import additional papers or mark N5 content/media complete.
- N5 completion gate remains open; do not begin N4/N3 until the N5 content scope is accepted.
- LearnWithSubs N2 is the UI reference only; it has N1–N3 exam material, not N5. Do not attempt further N5 access there.

## Session handover template

At the end of each session record:
1. Exact files/questions changed and their source page references.
2. Counts by state (`SOURCE_CHECKED/EXTRACTED/DRAFT/REVIEWED/READY/RELEASED/HOLD`).
3. Source and payload SHA-256 values.
4. Automated checks and mobile/security smoke results.
5. Any blockers with evidence and next safe action.
6. Explicit statement: N5 only; N4/N3 untouched; no partial release.
