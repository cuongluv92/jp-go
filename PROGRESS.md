# Checkpoint BT nihon — 2026-11-30 JST

## Mốc đã xác minh trước batch
- Repository: cuongluv92/jp-go; main: d7934aa62a85b6636cda6a2b116e25c9db2b2f9b.
- Vercel Production jp-goo.vercel.app: READY, Git SHA trùng main tại mốc trên. Chưa xác minh tương tác giao diện trực tiếp.
- Kiểm trực tiếp 12 tệp lib/data/n{5,4,3,2}-{translation-lessons,conversations,reading-reviews}.ts: dữ liệu parse được dưới dạng JSON array; ID/start duy nhất trong mỗi tệp; không thấy jp/vi hoặc q/a rỗng ở các mục quét.

| Level | Bài dịch | Cặp JP–VI | Hội thoại | Lượt thoại | Bài đọc | Câu hỏi |
|---|---:|---:|---:|---:|---:|---:|
| N5 | 98 | 392 | 98 | 392 | 20 | 40 |
| N4 | 92 | 598 | 92 | 414 | 19 | 67 |
| N3 | 128 | 600 | 128 | 844 | 26 | 118 |
| N2 | 112 | 592 | 112 | 960 | 23 | 115 |
| Tổng | 430 | 2182 | 430 | 2610 | 88 | 340 |

## Batch mục 1: N2 dịch Việt
- Chỉnh 13 bản dịch tiếng Việt bị rút gọn hoặc thiếu sắc thái tại N2 bài 28, 31, 41, 43, 63, 67, 79, 83, 95, 96, 98, 103, 111; tệp lib/data/n2-translation-lessons.ts.
- Hậu kiểm trước commit: parse được, 112 bài / 592 cặp không đổi; chỉ đúng 13 trường vi thay đổi, toàn bộ JP và metadata giữ nguyên. Không sửa SQL, schema, ID, logic runtime.
- Phát hiện cần kiểm tiếp: 十分 trong N5 bài 12 (あと十分です), 98 (十分は...), N4 bài 77 (十時十分); đối chiếu token thật trước khi sửa. Rà soát các bản dịch N2 khác có lối dịch điện tín; chưa chấm từng câu toàn bộ N2.
- Giới hạn: môi trường container không phân giải được github.com, chưa clone/cài dependencies; chưa chạy Vitest/tsc/build tại đây. Không tuyên bố đạt chất lượng ngôn ngữ toàn bộ hoặc furigana. Commit này chỉ thay văn bản Việt và tài liệu, không thay logic Next.js.

## Trạng thái
1. IN PROGRESS — audit ngôn ngữ từng bài và token ngữ cảnh còn thiếu; báo cáo cũ 91.968 vị trí Kanji chưa được tái lập trong phiên này.
2. NOT COMPLETE — 88 bài; N5 đã đọc sơ bộ, chưa sửa trắc nghiệm/bản dịch; component components/n5-translation-practice.tsx hiện chỉ tự luận, đáp án tham khảo. Không chuyển mục 2 trước khi chốt mục 1.
3. NOT COMPLETE — kiểm token ngữ cảnh và click từ/nghĩa thực tế.
4. NOT COMPLETE.
5. NOT COMPLETE.

## Lệnh tiếp tục
Đọc AGENTS.md, QUALITY.md, PROGRESS.md tại main mới nhất; xác minh commit/deployment vừa ghi; tiếp tục mục 1 từ kiểm dịch N2 còn lại (bỏ qua đúng các trường vừa sửa nếu diff xác nhận), đồng thời đối chiếu các cấp độ còn lại và kiểm âm đọc thực tế từ API Production. Ghi lỗi cụ thể, sửa có căn cứ, test/build và kiểm app. Không lặp lại audit cấu trúc nếu SHA/dữ liệu không đổi; không tạo Preview; cập nhật checkpoint cùng batch. Khi người dùng nói 1/tiếp tục/OK/làm đi, thực hiện ngay.
