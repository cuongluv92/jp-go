# Vietnamese — Print Modes V3

Base: main commit 5dc8b94baa426780263642ca696c4b5f818ca28d (V2 Production was READY before this change).

## User-approved changes
- Add separate Vietnamese uppercase mode (29 letters, including Ă Â Đ Ê Ô Ơ Ư).
- Keep the existing Playwrite VN handwriting mode (uppercase + lowercase) as an optional mode, not the only presentation.
- Add English alphabet mode A–Z with uppercase/lowercase pair on each page (26 pages).
- Keep numbers 0–10 (11 pages).
- Exactly 3 dotted tracing rows per page, no blank independent-writing row. Four enlarged samples in each row.
- Make sample glyphs larger and improve visual style with a clean white print page, pastel accents, rounded cards, friendly original vector illustrations and consistent visual hierarchy.
- Pinterest used only as style inspiration/moodboard; do not copy or embed Pinterest Pins or third-party worksheet artwork. Original vector art is used.
- Preserve current JP-GO navigation, JLPT, StudyV2, user progress, owner-only access, Supabase and R2.

## Pinterest / worksheet references
- Pinterest preschool cute sea animal drawing inspiration: https://v3.pinimg.com.gslb.pinterest.com/ideas/cute-sea-animals-drawing/911828610269/
- Pinterest cute animal cartoon kawaii inspiration: https://v3.pinimg.com.gslb.pinterest.com/ideas/cute-animals-cartoon-kawaii/909470474430/
- Preschool animal alphabet layouts and large handwriting spaces: https://www.teacherspayteachers.com/Product/FREE-Alphabet-Tracing-Worksheets-AZ-Animal-Handwriting-Practice-PreKK-18003014
- Number worksheet layout and counting objects: https://www.kekekids.app/number-tracing-worksheets
- These are visual/layout references only. All page artwork is original SVG and no source artwork is copied.

## Expected print validation
- Numbers: 11 pages
- Vietnamese uppercase: 29 pages
- Vietnamese handwriting: 29 pages
- English uppercase + lowercase: 26 pages
- 95 pages total across all modes.
- Each generated page has exactly three .trace-row groups, four cells/samples per row, dotted glyphs and no blank writing row.
- PDF pages must be A4 portrait (595.28 × 841.89 pt) with no overflow/extra pages.
- CI must pass browser print checks, typecheck, tests and Next.js production build before release.

## Release gate
- Do not merge/deploy until CI is green.
- After green, copy only public/tieng-viet.html and this handover doc onto latest main using guarded ref update. Do not copy branch-only workflow.
- Verify Vercel Production deployment READY, alias jp-goo.vercel.app, and open /tieng-viet.html.
- Report actual Production status. Preserve previous V2 deployment as rollback candidate.
- iPhone Safari print remains unverified until a real-device check; do not claim tested.

## Next sequence
1. Verify V3 print modes and iPhone Safari.
2. Improve art pack if needed, then number 11–20.
3. Pre-writing strokes.
4. Vietnamese tones and vocabulary.
5. English word tracing and pronunciation.
6. Interactive recognition games.
At each checkpoint update this file and provide the next mini command.
