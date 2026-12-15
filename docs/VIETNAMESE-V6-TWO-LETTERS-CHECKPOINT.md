# Vietnamese V6 — 2026-12-16 JST
Production READY and live smoke PASS. Owner corrected V5: each A4 page contains 2 different Vietnamese letters, each one uppercase tracing row and one lowercase tracing row; e.g. A,a,Ă,ă. Both modes updated; numbers unchanged.
- Previous production V5 9cec55c6c049849bcd2922bdf120fa384981ba80, checkpoint d2fe85ac82533e80dd998e867dd7a6b8f9f7a9e6.
- Candidate 91581f122d8672f751515d40833d6256753a56fd; workflow 49664563176 job 152971990840 SUCCESS. 15 pages simple + 15 handwriting, 58 unique case glyphs/mode, 4 rows/page, 4 dotted glyphs per row. No audit faults. A4 PDF pages exact. Artifact 16938875618, verified SHA256 3e6d0d04a81c37ef37caabacbac013fede3f169e4bc102a3a61370c96fc035f2. Visual review of both contact sheets and first page.
- All 6 number SVG sheets byte-identical to V5; no number browser rerun. Total 36 pages. Final X/x–Y/y repeats X/x because alphabet has 29 letters.
- Exact HTML blob ba0f8f884153cfd17bd809accfac50b34837cd90 released main commit 53057710485e985c493a6c4b72a766f082828b18. Diff only public/tieng-viet.html. Vercel deployment dpl_HpNTqWjJVrqZd3uZ4qmYW4K1Z4F7 READY (one automatic build), alias jp-goo.vercel.app.
- Live Chrome production smoke: both modes first page rows A,a,Ă,ă; restored default simple mode. JLPT and StudyV2 untouched. Real iPhone/Safari physical A4 print not independently observed.
- Next mini: Tiếp tục Vietnamese V6, chỉ đối chiếu phản hồi in A4 thực tế; sửa lỗi có bằng chứng, không kiểm định lại các phần PASS, không build thừa, giữ JLPT và StudyV2; nếu không lỗi chốt nghiệm thu.
