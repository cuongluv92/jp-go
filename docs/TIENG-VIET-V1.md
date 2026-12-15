# Tiếng Việt Nam — V1

- 11 bài số (0–10), 29 bài chữ tiếng Việt; một bài trên một trang A4. Hình vector tự vẽ, không phụ thuộc mạng, nét chấm đơn tuyến và hàng tự viết. Chữ dạng in đơn giản, chưa được đối chiếu chuẩn chữ viết tiểu học.
- Menu chính và Trang chủ; không thay đổi 5 tab mobile, StudyV2, dữ liệu, quyền truy cập, Supabase hay R2. Trang HTML độc lập dùng print của trình duyệt.
- Branch-only Vercel deployment disabled to avoid unused Preview. Remove branch-specific config from final release diff. Do not merge or deploy until independent test/build and print on Safari verified.
- Verification: source inspection only; full build, browser print and Production NOT RUN. Next.js node_modules not available in container (GitHub DNS blocked).
- Next: test all 40 worksheets, diacritics, count, print A4, Safari, then release one batch if approved. Subsequent phases: basic strokes; tones; simple words; interactive learning.
