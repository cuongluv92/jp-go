<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


# JP-GO — tiếp quản công việc BT nihon

- Đọc QUALITY.md và PROGRESS.md trước khi chỉnh sửa. Đối chiếu main và Production; không coi báo cáo cũ là bằng chứng PASS.
- Người dùng đã duyệt tiếp tục các hạng mục này. `1`, `tiếp tục`, `OK`, `làm đi` nghĩa là tiếp tục từ checkpoint, không hỏi lại hoặc chỉ lập kế hoạch.
- Ưu tiên mục 1 đến khi đạt tiêu chuẩn rồi mới sang mục 2–5. Giữ ID, liên kết bài học, chức năng in A4, âm thanh, furigana và thao tác tra nghĩa. Không thay đổi ngoài phạm vi.
- Gom các bản sửa đã kiểm tra thành batch; không tạo Preview không cần thiết. Kiểm tra diff, test, build, Production thực tế và ghi rõ phần chưa xác minh. Không tạo commit rỗng chỉ để báo cáo tiến độ.
- Giữ nguyên phần hướng dẫn Next.js ở trên; nếu không có môi trường chạy test/build, ghi rõ giới hạn thay vì báo PASS. Cập nhật checkpoint trong cùng batch sửa nội dung.

## Quy tắc tiết kiệm Deployment Storage (người dùng yêu cầu 2026-11-30)
- Gom nhiều hạng mục vào một đợt, không commit/push lên nhánh Auto Deploy sau mỗi sửa nhỏ; không Preview nếu không thực sự cần.
- Hoàn thiện diff, chạy test và build độc lập trước Production. Chỉ triển khai Production một lần sau khi cả đợt đủ điều kiện; báo người dùng khi đủ điều kiện để chốt.
- "1"/"tiếp tục" chỉ tiếp tục công việc, không mặc định deploy. Nếu chưa có môi trường chạy test/build, giữ bản nháp, ghi NOT RUN, không dùng Production thay cho test độc lập.
- Không xóa deployment/project/mã/dữ liệu, không nâng cấp gói hay phát sinh chi phí. Sau triển khai xác minh ứng dụng, báo kết quả.

- Phạm vi mục 4 theo yêu cầu người dùng: KHÔNG sửa 電験三種 (DenKen 3 shu) hoặc 電工二種 (Denkou 2 kyu), kể cả mã giao diện, tài liệu, đề thi, dữ liệu và cơ chế furigana riêng của hai module điện. Chỉ tích hợp phần học/kiểm tra tiếng Nhật JLPT.

- Mục 5: ưu tiên giới hạn Hobby/free cho Vercel, Supabase, GitHub Actions; không thêm dịch vụ trả phí, không upload/lưu audio trên server, không gọi AI API. Dùng dữ liệu có sẵn; CI nhánh riêng tắt auto deployment, không mang cấu hình CI-only sang main; batch release duy nhất sau khi kiểm thử và xác nhận. Không thay đổi hai module điện.
