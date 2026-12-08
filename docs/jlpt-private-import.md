# Private JLPT import preflight

This is a local-only preparation tool. It does not download, upload, publish or modify Supabase. Keep source archives, manifest, staged JSON, credentials and media out of Git, including temporary files.

## 1. Inventory and review
- Deduplicate by original source SHA-256, level and printed period. Preserve an unknown month; never add July or December without source evidence.
- Review permission to use each source. Do not treat a private storage bucket as proof of rights.
- Transcribe each question with its original order, wording, choices, answer, passage and image. Independently compare with the answer key; verify listening order and match the single original full-paper audio.
- Keep original audio bytes. Do not split it per question or replace an unavailable original with a synthesized recording without provenance.
- Source references must identify the exact item and answer in the source document. Use sections 文字・語彙, 文法・読解 (or 文法 / 読解), 聴解; N1/N2 may use a combined theory section.

## 2. Prepare a private bundle
Place source files, reviewed manifest.json and extracted assets in a private working directory outside this repository.
Manifest keys:
- slug, title, level, year, optional month (7/12 only when known), optional endYear, periodLabel, expectedCount
- review: content, answers, images, audio, usageRights (true only after completed review), reviewer, rightsBasis
- sources: [{role: "questions" or "answers" (other supporting roles allowed), file, sha256}]; the same original PDF can contain both question and answer pages
- questions: [{section,label,prompt,options,answer,sourceRef,answerRef,optional passage,underline,image}]; answer is zero-based; image references a local asset ID
- assets: [{localId,file,sha256,type,objectKey}]; objectKey is under private-jlpt/<slug>/ and audio must be one full original file

Run:
```sh
node scripts/jlpt-private-import-preflight.mjs /private/manifest.json /private/staged.json
```
The script validates hashes, file containment, section boundaries, references, count, answer range, private object keys and timing. It generates staged JSON with ready=false and stable image references within that generated package. Store and reuse that output rather than regenerating asset UUIDs after staging. A transition-year period without a verified month yields exam_minutes=null and practice-only mode.

## 3. Import / publish gate (operator with authorized private storage write access)
1. Check owner+slug in Supabase. If a ready paper already exists, stop; do not overwrite existing papers or attempts.
2. Stage the paper with the correct existing owner account and ready=false. Save the resulting paper_id.
3. Upload the exact bytes to the existing private R2 bucket with a scoped write credential; never make objects public. Verify content size/hash and media playback; insert jp_private_paper_assets IDs from staged.json with the resulting paper_id and object_key. Never replace existing object keys blindly.
4. Check all expected question-image references, exactly one audio object, source count and answers. Test in an authorized account and verify that a different account is denied. Keep this stage private until checks pass.
5. Set ready=true only for that verified paper. Report paper count, question count, actual R2 object bytes (not estimated source sizes), and the verification evidence. If any check fails leave ready=false; do not delete or replace previous data.

There is no production publishing automation in this preflight script. Do not expose service-role keys, write credentials, source JSON, or signed URLs in logs or commits.
