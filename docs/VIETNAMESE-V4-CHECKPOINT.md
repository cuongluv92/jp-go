# Vietnamese V4 — Production checkpoint (2026-12-16 JST)

Status: RELEASED / 36 A4 PDF pages PASS; authenticated Production smoke PASS. Preserve this checkpoint for future work.

## Git and release
- Entry checkpoint: 8829884fcfc8daf80885375df56d132309c44697
- First corrected QA commit: 2d62828e5528de48d45ca9b869d9aab0f94d949f
- Final tested candidate: 8c25532c878121be61eda875d9b82ef218a1199c
- Verified HTML blob: 7c67cef656a29df8182fa145253948912ef21456
- Previous main/rollback source: 07dcceab30979c2af266929f967bdf78df32180a
- Released main: e90b37d9325a2592befd7ae8dfc496fce557fb8d
- Main diff from previous commit: only public/tieng-viet.html; no workflow, JLPT, StudyV2, auth, DB, media or config changes.
- Production: https://jp-goo.vercel.app/tieng-viet.html
- Deployment dpl_7sKPaz83ngseaCiftP9mN1GDBcLt READY, alias jp-goo.vercel.app, exact main SHA, 1 deployment returned for released SHA. Prior READY deployment dpl_Fjc6aD4brDGDpQNhsKnXspPFiRYh. No manual redeploy, no preview builds triggered for QA branch.

## QA evidence
- Run 49566327607: failed on I (zero-width SVG geometry excludes stroke). Corrected test to measure stroked path and actual font ink.
- Actual Playwrite VN Regular glyph metrics also revealed handwriting height/descender overflow. Adjusted model and trace scales/baseline, removed redundant overlapping model labels.
- Run 49655614615 (job 152940034808): all 36 A4 passed: 15 uppercase (29 distinct), 6 numbers (11 distinct, 0–10), 15 handwriting (29 distinct). 2 blocks and 4 dotted rows per page, actual font available, exact number object counts, illustrations and model bounds, PDF page dimensions A4. Artifact 16934152209, ZIP SHA-256 c61057d885806afa3607b783b568c420c231e5065dc3bb8bf3ad0736ea97f9b9. Uppercase PDF 3,815,136 bytes; numbers PDF 955,210 bytes. Initial handwriting PDF 172,309,043 bytes (too heavy).
- Optimized only handwriting dotted rendering: static original vector tracing dots sampled from medial strokes of Playwrite VN Regular v1.003 (OFL 1.1, copyright and license included inline); solid model remains authentic font. No changes to uppercase/number rendering. Run 49656412086 (job 152942899254): only 15 handwriting pages retested, PASS; PDF 385,533 bytes (99.776% reduction), no bounds faults. Artifact 16933663260, ZIP SHA-256 592821b24e644c412d7e2b23574ebd3edc767fcf13f4c4602afa86141c8c3912. Both artifact checksums matched locally; all 36 page thumbnails visually reviewed; representative pages individually reviewed. Artifacts expire 2026-12-23 JST; do not depend on artifact availability forever.
- Post-release authenticated Chrome: Vietnamese route displayed V4 title, all 3 modes, handwriting ready, path trace glyphs, 4 rows, print enabled; numbers selector 6 pages; default uppercase selector 15 pages. JLPT /practice catalog loaded N5 papers. StudyV2 /study-tools rendered and finished vocab loading; N5 saved words empty, not treated as error. No learning data changed.
- Vercel runtime error/fatal log scan (15 min, deployment-filtered) returned no logs; drains endpoint 404, monitoring drains not verified. No guarantee of full unrelated regression; only smoke checked as requested.

## Confirmed scope and decisions
- Only Vietnamese 29-letter alphabet in two modes: simple uppercase (English-like strokes) and Vietnamese handwriting upper/lower. No English set.
- 36 pages total (15 + 15 + 6), 144 traced rows. Odd count uses previous item in final pair X–Y and 9–10. No blank self-writing rows. Illustrations original inherited, no paid imports. Zero shows empty basket, with zero count-object elements.
- Playwrite VN is an approximation to Vietnamese handwriting, not a certified official Ministry font. Needs network to load solid model font. Physical iPhone/Safari AirPrint output not tested; PDF/Chromium and authenticated Production UI verified.
- Further work only on actual user-reported defects or real iPhone/A4 print feedback; do not repeat PASS suites or build unless source changes. Check latest main before future updates.

## Next mini command
Tiếp tục Vietnamese V4 từ checkpoint này và main e90b37d9325a2592befd7ae8dfc496fce557fb8d. Ưu tiên phản hồi in A4 thực tế trên iPhone/Safari, chỉ sửa lỗi phát sinh có bằng chứng, không chạy lại 36 trang đã PASS trừ nhóm bị ảnh hưởng. Giữ 29 chữ, 2 chế độ, 2 ký tự, 4 hàng nét chấm/trang, số hình đúng; bảo toàn JLPT và StudyV2. Không build/deploy nếu không có thay đổi cần phát hành; lưu checkpoint và lệnh mini tiếp theo.
