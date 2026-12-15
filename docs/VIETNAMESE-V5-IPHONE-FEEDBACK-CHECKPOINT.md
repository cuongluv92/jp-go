# Vietnamese — V5 intake / physical iPhone print checkpoint (2026-12-16 JST)

Status: V4 Production READY; physical iPhone/Safari A4 feedback pending. No implementation change and no additional test suite/build/deploy is warranted.

## Verified baseline
- Previous checkpoint: 50be30f6facc323d34cdf7df1b33d199014ceae8 (docs/VIETNAMESE-V4-CHECKPOINT.md).
- Main as of this checkpoint is identical to e90b37d9325a2592befd7ae8dfc496fce557fb8d (ahead 0, behind 0).
- main public/tieng-viet.html exact blob 7c67cef656a29df8182fa145253948912ef21456.
- Vercel Production alias jp-goo.vercel.app points to dpl_7sKPaz83ngseaCiftP9mN1GDBcLt, READY, same main commit.
- Prior V4 evidence preserved: runs 49655614615 and 49656412086, 36/36 A4 PDF pages PASS, handwriting PDF 385533 bytes, authenticated Production smoke PASS for Vietnamese/JLPT/StudyV2. Physical iPhone/Safari/AirPrint not previously verified.
- GitHub issue search Vietnamese, Safari A4 returned no issues. Prior conversation feedback search did not identify any user-reported post-V4 iPhone preview/physical print defect. Absence of reports is not proof of physical print correctness.
- No app source/DB/media/auth/JLPT/StudyV2 changes; no rerun of prior PASS QA, no new app build or deployment.
- This checkpoint is documentation-only on feature branch; do not merge to main for release.

## Acceptance on a real device
Open https://jp-goo.vercel.app/tieng-viet.html in Safari on the user's iPhone. Use the existing account. Select a single representative page per mode, preferably A–Ă or Ê–G for uppercase and handwriting, and 9–10 for numbers; press In bài tập. In the iOS Print dialog, where available, choose A4 portrait, one copy, scale to fit if needed, avoid unnecessary headers/footers. Review preview, and print 1 representative page if the user chooses. No printer required for screenshot of preview, and no need to print all 36 pages. In case of a defect capture the paper or preview image, selected mode & pair, Safari/PWA, print settings, symptom, and whether actual paper matches preview. Check clipping, page count, visible dotted paths/accents, legibility, objects matching count, and unexpected blank page. Prior 36-page regression remains PASS; this is a new device-specific acceptance, not a rerun of automation.

## Next mini command
Tiếp tục Vietnamese từ checkpoint V5 này, Production e90b37d. Nhận ảnh xem trước in A4 hoặc ảnh giấy in thực tế trên iPhone/Safari, kèm chế độ, cặp ký tự và lỗi nếu có. Chỉ sửa khi có bằng chứng; kiểm định lại nhóm bị ảnh hưởng, không chạy lại phần đã PASS. Nếu in đúng, chốt nghiệm thu V4, không build/deploy. Bảo toàn JLPT và StudyV2, lưu checkpoint tiếp theo.
