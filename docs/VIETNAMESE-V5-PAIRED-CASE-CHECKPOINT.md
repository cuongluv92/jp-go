# Vietnamese V5 — Checkpoint 2026-12-16 JST

Status: PRODUCTION READY; post-deployment smoke PASS. V4 accepted by owner; V5 requested same-letter uppercase + lowercase per A4.

- V4 baseline production: e90b37d9325a2592befd7ae8dfc496fce557fb8d. Prior checkpoint: 815816f37c977a7d1892580342432e35dcae6193.
- Candidate: a557d3e59fc8ad2b91c3d20c8276aef29dd7cbc2 (feature/vietnamese-print-modes-v2).
- GitHub Actions run 49663298350, job 152967492752: SUCCESS. 29 pages per mode, 58 new pages total, unique uppercase/lowercase glyphs, 4 traced rows per page, no faults; each PDF is 29 A4 pages. Artifact 16938025360, ZIP SHA256 e213d95ddb1e00eeb35a7ff558524048e7a681fdfd7479bc22eed4a8cd1c553e. Contact sheets visually reviewed for both modes. Number sheets' generated markup identical to V4 across six sheets; no rerun of passed number print suite.
- Production commit: 9cec55c6c049849bcd2922bdf120fa384981ba80; exact tested HTML blob ad55f9f30645eeda86504763ab3bf1d21b331640. Diff against V4: only public/tieng-viet.html; no JLPT or StudyV2 changes.
- Deployment dpl_JD2FzTYE88QUxyuMEUX8BwXbe5qB READY, alias jp-goo.vercel.app. One automatic production build. Public app: https://jp-goo.vercel.app/tieng-viet.html .
- Live authenticated/available cloud Chrome UI smoke: both modes select A–a and DOM rows A,A,a,a; selected default simple mode again.
- Layout: 29 Vietnamese letters per mode; each page 2 upper + 2 lower traced rows; no blank self-writing rows. Simple lowercase a/g use single-storey forms. Same illustration repeated for corresponding upper/lower; original assets retained. Number mode unchanged (6 A4 pages). Total 64 pages.
- Physical iPhone/Safari print of V5 not independently observed. Await actual feedback; fix only evidence-backed issues, preserve passed tests and no unnecessary production build.

Next mini command: Tiếp tục Vietnamese V5 từ checkpoint này. Chỉ đối chiếu phản hồi in A4 thực tế trên iPhone/Safari, sửa lỗi có bằng chứng. Không chạy lại 58 trang đã PASS hoặc 6 trang số kế thừa; không build thừa; bảo toàn JLPT và StudyV2. Nếu không có lỗi, chốt nghiệm thu V5.
