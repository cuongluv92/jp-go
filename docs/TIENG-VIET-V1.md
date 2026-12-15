# Vietnamese — V1

- 11 bài số (0–10), 29 bài chữ tiếng Việt; một bài trên một trang A4. Hình vector tự vẽ, không phụ thuộc mạng, nét chấm đơn tuyến và hàng tự viết. Chữ dạng in đơn giản, chưa được đối chiếu chuẩn chữ viết tiểu học.
- Menu chính và Trang chủ; không thay đổi 5 tab mobile, StudyV2, dữ liệu, quyền truy cập, Supabase hay R2. Trang HTML độc lập dùng print của trình duyệt.
- Branch-only Vercel deployment disabled to avoid unused Preview. Remove branch-specific config from final release diff. Do not merge or deploy until independent test/build and print on Safari verified.
- Verification: source inspection only; full build, browser print and Production NOT RUN. Next.js node_modules not available in container (GitHub DNS blocked).
- Next: test all 40 worksheets, diacritics, count, print A4, Safari, then release one batch if approved. Subsequent phases: basic strokes; tones; simple words; interactive learning.

## Handover 2026-12-15
- Display name: Vietnamese. User explicitly approved release on 2026-12-15, conditional on technical validation; never claim READY without checking Vercel.
- Latest code test SHA 7c540e2dec075e288c8a32c2ac3cd36f5f767f71, run 49540552393: 40 SVGs, npm ci, next typegen, typecheck and tests PASS; build IN PROGRESS at this checkpoint. Safari print and handwriting pedagogy not yet verified. First run 49540266029 failed only because Next-generated types were missing; corrected with next typegen.
- Release only feature files app/page.tsx, components/nav-items.tsx, public/tieng-viet.html and this handover. Do not merge branch-only vercel.json or validation workflow; preserve latest main using a guarded ref update or reviewed PR. No unnecessary Preview/build, no paid resources.
- Roadmap: V1 printable numbers 0–10 and 29 letters; V2 illustration improvement, verify preschool writing forms and add 11–20; V3 pre-writing strokes; V4 Vietnamese tones; V5 words; V6 pronunciation; V7 interactive games. Do each in order and checkpoint before next.
- Canva: connected and inspected owned image library; no stock Elements search/export tool exposed. Use Canva for composed printable designs when licensing permits, not standalone stock extraction; check source rights, avoid paid/AI credits without approval. Prefer local SVG for counted objects and accurate glyphs. License: https://www.canva.com/licensing-explained/
- Always return a mini continuation command with actual state, run ID, commit and next scope. Preserve JLPT, StudyV2, progress, owner-only policy, auth and electrical modules.

- Release gate update: run 49540552393 completed SUCCESS; all 40 SVGs, typecheck, tests and build PASS. User requests release for direct review. Actual iPhone/Safari print and formal handwriting standard remain unverified; V1 is a preschool familiarization trial.
