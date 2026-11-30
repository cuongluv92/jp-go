# Tiêu chuẩn chất lượng BT nihon

Phạm vi: workbook ngữ pháp, luyện dịch, hội thoại, đọc hiểu N5–N2 của JP-GO; các phần khác chỉ mở rộng ở mục 4 khi mục 1–3 đã đạt. Không áp dụng kết quả audit này cho toàn bộ từ vựng, kanji hay N1.

## Năm hạng mục (khôi phục từ các checkpoint chat)
1. Kiểm định nội dung N5–N2: đối chiếu từng cặp Nhật–Việt, từng lượt thoại, ngữ pháp mục tiêu, logic, sự tự nhiên, độ khó, cách đọc ngữ cảnh; sửa lỗi và hậu kiểm.
2. Hoàn thiện 88 bài đọc hiểu: văn bản mạch lạc, bản dịch đầy đủ, câu hỏi kiểm tra thông tin/suy luận/ý chính phù hợp cấp độ, phương án nhiễu hợp lý, một đáp án đúng, giải thích riêng từng phương án; không chỉ kéo dài văn bản. Giữ khả năng tự luận và in A4.
3. Furigana và tra nghĩa: kiểm từng vị trí, đọc đúng ngữ cảnh, từ đa âm, số đếm, hợp từ; bấm từ cho nghĩa đúng ngữ cảnh; không coi có token là đúng âm.
4. Mở rộng tra nghĩa nhất quán toàn app sau khi cơ chế đã đạt chất lượng.
5. Tính năng học nâng cao: giữ các yêu cầu đã duyệt, xác minh chi tiết trong chat trước khi thêm tính năng mới; không tự suy diễn phạm vi chưa rõ.

## Gate
- Audit cấu trúc: ID và liên kết, trường bắt buộc, số bài, tính đầy đủ, khớp đề/đáp án, không mất nội dung.
- Audit ngôn ngữ: tiếng Nhật tự nhiên, đúng ngữ pháp, phù hợp trình độ; tiếng Việt đầy đủ, không dịch điện tín, không thêm sai ý; câu hỏi có căn cứ từ bài; không rập khuôn.
- Audit furigana: coverage, offset, overlap, kana hợp lệ và đánh giá nghĩa/âm theo ngữ cảnh độc lập. Không gộp kiểm cấu trúc và kiểm ngữ nghĩa.
- Runtime: kiểm bản in, audio, hiển thị furigana, click từ và nghĩa ở từng cấp độ; kiểm trường hợp từ đa nghĩa và dữ liệu thiếu; kiểm mobile. Không phát hành tính năng mới chưa qua test.
- Release: test liên quan, TypeScript, build; xác minh commit Production READY và thao tác thực tế. Không chạy Preview bừa. Nếu không chạy được, ghi NOT RUN; không báo PASS. Ghi lỗi theo ID/file, bản sửa và bằng chứng hậu kiểm. Chỉ chốt mục khi đủ căn cứ; giữ trạng thái IN PROGRESS khi còn việc.
