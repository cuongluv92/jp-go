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

## Batch 2 — N2 bài dịch 1–15 (2026-11-30 JST)
- Xác minh batch trước 803f095 đã READY tại alias Production jp-goo.vercel.app; không tạo Preview.
- Đọc đối chiếu toàn bộ 75 cặp JP–VI của N2 bài 1–15. Sửa 39 trường vi bị dịch tắt, thiếu chủ thể, sắc thái hoặc diễn đạt thiếu tự nhiên. Bài 9 không cần sửa trong lượt này. Không đổi câu JP, ID, thứ tự, metadata. Vẫn 112 bài/592 cặp. Kiểm tra parse, diff và số lượng trước commit đạt.
- Danh sách vị trí đã sửa (số bài:số cặp, bắt đầu từ 1): 1:3, 1:5, 2:2, 2:4, 3:3, 3:4, 3:5, 4:2, 4:3, 4:5, 5:1, 5:2, 5:5, 6:2, 6:3, 6:4, 7:3, 7:4, 8:2, 8:3, 8:5, 10:3, 10:4, 10:5, 11:3, 11:4, 11:5, 12:1, 12:3, 12:4, 13:1, 13:3, 13:5, 14:3, 14:4, 14:5, 15:3, 15:4, 15:5.
- Thử git ls-remote tại container: Could not resolve host github.com. Test cục bộ/tsc chưa chạy. Chưa audit hội thoại N2 bài 1–15, chưa kiểm token thật ở runtime. Chưa chốt mục 1.
- Checkpoint tiếp theo: đọc đối chiếu bản dịch N2 bài 16 trở đi, tiếp đó hội thoại N2, các cấp độ còn lại; kiểm furigana theo ngữ cảnh. Các đoạn N2 bài 1–15 đã kiểm dịch, không lặp vô cớ. Xác minh SHA mới và Production READY trước khi ghi nhận phát hành.

## Batch 3 — N2 bài dịch 16–35 (2026-11-30 JST)
- Batch 2 b8303e4 xác minh READY tại alias Production; không Preview.
- Đối chiếu 100 cặp JP–VI ở 20 bài N2 số 16–35, sửa 64 trường vi. Giữ nguyên JP, metadata, ID, thứ tự, 112 bài/592 cặp. Hậu kiểm parse và diff trước commit đạt.
- Vị trí sửa (bài:cặp, 1-based): 16:1, 16:4, 16:5, 17:1, 17:3, 17:5, 18:2, 18:3, 18:4, 19:1, 19:3, 19:5, 20:1, 20:3, 20:5, 21:2, 21:5, 22:3, 23:3, 23:4, 23:5, 24:3, 24:4, 24:5, 25:1, 25:4, 25:5, 26:1, 26:3, 26:4, 26:5, 27:1, 27:3, 27:4, 28:1, 28:2, 28:3, 29:1, 29:3, 29:4, 29:5, 30:1, 30:2, 30:3, 30:5, 31:1, 31:4, 31:5, 32:1, 32:3, 32:4, 32:5, 33:1, 33:3, 33:4, 33:5, 34:1, 34:2, 34:4, 34:5, 35:1, 35:3, 35:4, 35:5.
- Lũy kế 116 trường vi sửa trong ba batch; đã đọc đầy đủ 175 cặp dịch thuộc 35 bài N2 đầu tiên. Chưa kiểm hội thoại, furigana thực tế, UI, test cục bộ. Mục 1 IN PROGRESS.
- Checkpoint mới: N2 bài dịch 36 trở đi. Xác minh Production READY của batch này; không quay lại bài 1–35 trừ khi phát hiện lỗi cụ thể. Sau N2 dịch, kiểm hội thoại và các cấp độ còn lại theo QUALITY.md.

## Batch 4 — N2 bài dịch 36–50 (2026-11-30 JST)
- Batch 3 33e7519 xác minh READY tại alias Production; không Preview.
- Đối chiếu 75 cặp JP–VI ở 15 bài N2 số 36–50, sửa 47 trường vi. Giữ nguyên JP, metadata, ID, thứ tự, 112 bài/592 cặp. Hậu kiểm parse và diff trước commit đạt.
- Vị trí sửa (bài:cặp, 1-based): 36:1, 36:3, 36:5, 37:2, 37:3, 37:4, 37:5, 38:1, 38:2, 38:4, 38:5, 39:1, 39:3, 39:4, 39:5, 40:1, 40:2, 40:3, 40:4, 41:1, 41:3, 42:1, 42:3, 42:5, 43:1, 43:3, 43:4, 44:1, 44:4, 44:5, 45:1, 45:4, 45:5, 46:1, 46:2, 46:4, 47:1, 47:4, 47:5, 48:1, 48:4, 48:5, 49:1, 49:3, 49:5, 50:1, 50:3.
- Lũy kế 163 trường vi sửa trong bốn batch; đã đọc đầy đủ 250 cặp dịch thuộc 50 bài N2 đầu tiên. Chưa kiểm hội thoại, furigana thực tế, UI, test cục bộ. Mục 1 IN PROGRESS.
- Checkpoint mới: N2 bài dịch 51 trở đi. Xác minh Production READY của batch này; không quay lại bài 1–50 trừ khi phát hiện lỗi cụ thể. Sau N2 dịch, kiểm hội thoại và các cấp độ còn lại theo QUALITY.md.

## Batch 5 — N2 bài dịch 51–65 (2026-11-30 JST)
- Batch 4 a715061 xác minh READY tại alias Production; không Preview.
- Đối chiếu 75 cặp JP–VI ở 15 bài N2 số 51–65, sửa 51 trường vi. Giữ nguyên JP, metadata, ID, thứ tự, 112 bài/592 cặp. Hậu kiểm parse và diff trước commit đạt.
- Vị trí sửa (bài:cặp, 1-based): 51:1, 51:2, 51:3, 51:4, 51:5, 52:1, 52:3, 52:4, 52:5, 53:1, 53:3, 53:4, 54:1, 54:3, 54:4, 54:5, 55:1, 55:3, 55:5, 56:1, 56:4, 56:5, 57:1, 57:3, 57:5, 58:1, 58:3, 58:4, 59:2, 59:3, 59:4, 59:5, 60:1, 60:3, 60:5, 61:1, 61:3, 61:4, 61:5, 62:1, 62:4, 62:5, 63:1, 63:3, 64:1, 64:3, 64:4, 65:1, 65:2, 65:4, 65:5.
- Lũy kế 214 lượt sửa trường vi trong năm batch; đã đọc đầy đủ 325 cặp dịch thuộc 65 bài N2 đầu tiên. Chưa kiểm hội thoại, furigana thực tế, UI, test cục bộ. Mục 1 IN PROGRESS.
- Checkpoint mới: N2 bài dịch 66 trở đi. Xác minh Production READY của batch này; không quay lại bài 1–65 trừ khi phát hiện lỗi cụ thể. Sau N2 dịch, kiểm hội thoại và các cấp độ còn lại theo QUALITY.md.

## Batch 6a — N2 bài dịch 66–80
- Batch 5 982a92a đã xác minh Production READY.
- Đối chiếu 75 cặp JP–VI, sửa 42 trường vi, giữ nguyên JP và metadata, số bài và số cặp. Vị trí (bài:cặp, 1-based): 66:1, 66:3, 66:5, 67:3, 67:4, 67:5, 68:1, 68:4, 68:5, 69:1, 69:3, 69:5, 70:1, 70:3, 70:5, 71:1, 71:3, 71:4, 72:1, 73:1, 73:4, 73:5, 74:1, 74:3, 74:5, 75:1, 75:4, 75:5, 76:1, 76:3, 76:5, 77:1, 77:4, 77:5, 78:1, 78:3, 78:5, 79:1, 79:5, 80:1, 80:4, 80:5.
- Lũy kế 256 lượt sửa; 400 cặp dịch thuộc 80 bài đã đọc đối chiếu. Checkpoint: bài 81. Commit chuẩn bị theo batch, chỉ cập nhật main khi gom xong lượt này.

## Batch 6b — N2 bài dịch 81–95
- Đối chiếu 90 cặp JP–VI, sửa 56 trường vi. Giữ nguyên JP, metadata, ID, thứ tự, 112 bài/592 cặp; kiểm parse và diff đạt. Vị trí (bài:cặp, 1-based): 81:1, 81:3, 81:4, 81:6, 82:1, 82:4, 82:5, 82:6, 83:3, 83:4, 83:5, 83:6, 84:1, 84:3, 84:4, 84:6, 85:1, 85:3, 85:5, 85:6, 86:1, 86:3, 86:4, 86:5, 87:1, 87:2, 87:3, 87:5, 87:6, 88:1, 88:4, 88:5, 88:6, 89:1, 89:3, 89:4, 89:6, 90:1, 90:3, 90:4, 90:5, 91:3, 91:4, 91:6, 92:1, 92:3, 92:5, 92:6, 93:1, 93:4, 93:5, 93:6, 94:3, 95:3, 95:5, 95:6.
- Lũy kế 312 lượt sửa; 490 cặp thuộc 95 bài đã đọc đối chiếu. Checkpoint bài 96. Chưa cập nhật main; tiếp tục gộp các bài cuối.

## Batch 6c — N2 bài dịch 96–112 (2026-11-30 JST)
- Đối chiếu 102 cặp JP–VI, sửa 62 trường vi. Vị trí (bài:cặp, 1-based): 96:1, 96:4, 96:6, 97:1, 97:3, 97:5, 97:6, 98:1, 98:4, 98:6, 99:1, 99:3, 99:4, 99:6, 100:1, 100:4, 100:6, 101:1, 101:4, 101:6, 102:1, 102:4, 102:5, 102:6, 103:1, 103:5, 103:6, 104:1, 104:3, 104:4, 104:6, 105:1, 105:3, 105:5, 105:6, 106:1, 106:3, 106:4, 106:5, 107:1, 107:3, 107:5, 107:6, 108:1, 108:3, 108:5, 108:6, 109:1, 109:3, 109:4, 109:6, 110:1, 110:3, 110:5, 110:6, 111:1, 111:5, 111:6, 112:1, 112:3, 112:4, 112:5.
- Batch 6a–c: 160 trường vi thay đổi trong 47 bài cuối; 267 cặp đã đọc đối chiếu. Hậu kiểm tổng hợp với main gốc: 112 bài, 592 cặp, toàn bộ JP, ID, thứ tự, metadata giữ nguyên; không có bản dịch rỗng. Chỉ một lần cập nhật main cho ba commit, không tạo Preview.
- Lũy kế 374 lượt sửa trường vi qua các batch (không phải số trường duy nhất vì có thể sửa lại). Đã đọc đối chiếu bản dịch N2 112/112 bài, 592/592 cặp. Hoàn tất lượt rà soát ngôn ngữ bản dịch, chưa chốt toàn bộ chất lượng N2.
- Còn 112 hội thoại N2/960 lượt thoại, 23 bài đọc N2/115 câu hỏi, kiểm ngữ pháp mục tiêu, furigana theo ngữ cảnh, chức năng click từ, UI và các cấp độ N5–N3. Test cục bộ chưa chạy. Mục 1 IN PROGRESS.
- Checkpoint mới: xác minh Production của commit cuối batch 6, tiếp tục rà soát hội thoại N2 từ bài 1. Ưu tiên gom các sửa thành một lần cập nhật main cho mỗi phạm vi lớn, không chạy Preview. Không lặp lại audit bản dịch N2 1–112 nếu không có lỗi cụ thể.

## Batch 7a — N2 hội thoại 1–20
- Production batch 6 b076511 READY.
- Đọc 160 lượt thoại, sửa 100 bản dịch VI và 1 câu JP (bài 9 lượt 2: chỉnh lời đáp đúng vai người nói, giữ mẫu だけあって). Giữ ID, số thứ tự, 112 hội thoại/960 lượt. JP thay đổi cần xác minh furigana/tra nghĩa runtime sau build. Chưa push main, gom với nhóm tiếp theo.
- Vị trí sửa (bài:lượt, 1-based): 1:3, 1:6, 1:7, 2:3, 2:4, 2:5, 2:6, 2:8, 3:1, 3:2, 3:3, 4:2, 4:3, 4:5, 4:6, 4:7, 4:8, 5:1, 5:2, 5:4, 5:6, 5:7, 6:3, 6:5, 6:6, 6:7, 7:1, 7:3, 7:4, 7:7, 7:8, 8:2, 8:5, 9:1, 9:2, 9:3, 9:4, 9:5, 9:6, 9:7, 9:8, 10:2, 10:6, 11:1, 11:4, 11:5, 11:6, 11:7, 12:2, 12:3, 12:4, 12:5, 12:6, 12:8, 13:1, 13:2, 13:3, 13:4, 13:5, 13:6, 13:7, 13:8, 14:2, 14:4, 15:1, 15:2, 15:3, 15:4, 15:5, 15:7, 16:1, 16:3, 16:5, 16:6, 16:7, 16:8, 17:1, 17:2, 17:4, 17:5, 17:6, 17:7, 17:8, 18:5, 18:7, 18:8, 19:1, 19:2, 19:3, 19:4, 19:6, 19:7, 19:8, 20:1, 20:2, 20:3, 20:5, 20:6, 20:7, 20:8.
- Checkpoint hội thoại N2 bài 21.

## Batch 7b — N2 hội thoại 21–40
- Đọc 160 lượt thoại, sửa 108 bản dịch VI, giữ nguyên JP, ID, số thứ tự, 112 hội thoại/960 lượt. Vị trí sửa (bài:lượt, 1-based): 21:1, 21:2, 21:3, 21:5, 21:6, 21:7, 21:8, 22:2, 22:5, 23:1, 23:3, 23:4, 23:5, 23:6, 23:7, 23:8, 24:1, 24:3, 24:4, 24:5, 24:6, 24:7, 24:8, 25:1, 25:3, 25:4, 25:5, 25:6, 25:7, 25:8, 27:2, 27:3, 27:4, 27:5, 27:7, 28:1, 28:2, 28:3, 28:4, 28:5, 28:6, 28:7, 29:1, 29:2, 29:4, 29:5, 29:6, 29:7, 29:8, 30:3, 30:4, 30:5, 30:6, 30:7, 31:2, 31:3, 31:4, 31:5, 31:7, 31:8, 33:1, 33:2, 33:3, 33:4, 33:5, 33:6, 33:7, 33:8, 34:1, 34:2, 34:3, 34:4, 34:5, 34:6, 34:7, 34:8, 35:3, 35:4, 35:6, 35:7, 36:1, 36:2, 36:3, 36:4, 36:5, 36:6, 36:7, 38:1, 38:3, 38:4, 38:5, 38:6, 38:7, 39:1, 39:2, 39:3, 39:4, 39:5, 39:6, 39:7, 39:8, 40:1, 40:2, 40:4, 40:5, 40:6, 40:7, 40:8.
- Lũy kế nhóm 7a–b: 320 lượt đã đối chiếu, 208 VI, 1 JP sửa. Chưa push main. Checkpoint hội thoại bài 41.

## Batch 7c — N2 hội thoại 41–60
- Đọc 160 lượt thoại, sửa 109 bản dịch VI và 8 câu JP trong bài 51: hội thoại chỉ đường trước đây đổi vai không nhất quán; viết lại 2 người, giữ mẫu にかけては và 8 lượt. Kiểm tra furigana mới sau build. Giữ ID, thứ tự, số lượt. Vị trí sửa (bài:lượt, 1-based): 41:1, 41:3, 41:4, 41:5, 41:6, 41:7, 41:8, 42:1, 42:2, 42:3, 42:4, 42:5, 42:6, 42:7, 42:8, 43:1, 43:3, 43:4, 43:5, 43:6, 43:7, 43:8, 44:1, 44:2, 44:3, 44:4, 44:5, 44:6, 44:7, 44:8, 45:2, 45:3, 45:4, 45:5, 45:6, 45:7, 45:8, 46:1, 46:3, 46:6, 46:8, 47:1, 47:3, 47:4, 47:5, 47:6, 47:7, 47:8, 49:1, 49:3, 49:4, 49:5, 49:6, 49:8, 50:1, 50:7, 51:1, 51:2, 51:3, 51:4, 51:5, 51:6, 51:7, 51:8, 52:1, 52:3, 52:4, 52:5, 52:6, 52:7, 52:8, 53:1, 53:3, 53:4, 53:5, 53:7, 53:8, 54:4, 54:5, 55:1, 55:3, 55:4, 55:5, 55:6, 55:7, 56:1, 56:3, 56:4, 56:5, 56:6, 56:8, 58:1, 58:4, 58:5, 58:6, 58:7, 58:8, 59:1, 59:2, 59:4, 59:6, 59:8, 60:2, 60:3, 60:4, 60:5, 60:6, 60:7, 60:8.
- Lũy kế nhóm 7a–c: 480 lượt đã đối chiếu, 317 VI, 9 JP sửa. Chưa push main. Checkpoint hội thoại bài 61.

## Batch 7d — N2 hội thoại 61–80
- Đọc 160 lượt thoại, sửa 112 bản dịch VI và 1 câu JP (bài 71 lượt 3: tách hai ý để tránh quan hệ nguyên nhân sai; giữ mẫu はさておき ở lượt 2). Giữ ID, thứ tự, số lượt. Vị trí sửa (bài:lượt, 1-based): 61:1, 61:2, 61:3, 61:5, 61:6, 61:7, 61:8, 62:1, 62:3, 62:4, 62:5, 62:6, 62:8, 63:2, 63:4, 63:6, 64:1, 64:2, 64:3, 64:5, 64:6, 64:7, 65:1, 65:3, 65:4, 65:5, 65:6, 65:7, 66:1, 66:3, 66:4, 66:5, 66:6, 66:7, 66:8, 67:1, 67:3, 67:4, 67:5, 67:6, 67:7, 68:1, 68:2, 68:3, 68:4, 68:5, 68:6, 68:7, 69:1, 69:2, 69:3, 69:5, 69:6, 69:8, 70:1, 70:3, 70:4, 70:5, 70:6, 70:7, 71:1, 71:3, 71:7, 71:8, 72:3, 72:5, 72:6, 73:1, 73:2, 73:4, 73:5, 73:6, 73:8, 74:1, 74:3, 74:4, 74:5, 74:6, 74:7, 74:8, 75:5, 75:6, 76:1, 76:3, 76:4, 76:5, 76:6, 76:7, 76:8, 77:1, 77:3, 77:4, 77:5, 77:6, 77:7, 78:1, 78:3, 78:4, 78:5, 78:6, 78:7, 79:1, 79:4, 79:5, 79:6, 79:7, 80:1, 80:3, 80:4, 80:5, 80:6, 80:7.
- Lũy kế nhóm 7a–d: 640 lượt đã đối chiếu, 429 VI, 10 JP sửa. Chưa push main. Checkpoint hội thoại bài 81.

## Batch 7e — N2 hội thoại 81–96
- Đọc 160 lượt thoại, sửa 117 bản dịch VI và 1 câu JP (bài 84 lượt 4: thay 箱が全部できてなくて bằng cách nói rõ việc chưa đóng gói xong). Giữ ID, thứ tự, số lượt. Vị trí sửa (bài:lượt, 1-based): 81:2, 81:3, 81:7, 81:8, 82:1, 82:3, 82:4, 82:5, 82:6, 82:7, 82:8, 82:9, 83:1, 83:3, 83:4, 83:5, 83:6, 83:7, 83:8, 83:9, 84:1, 84:2, 84:3, 84:4, 84:5, 84:6, 84:7, 84:8, 84:10, 85:1, 85:3, 85:4, 85:7, 85:8, 85:9, 86:1, 86:3, 86:4, 86:5, 86:6, 86:8, 86:10, 87:1, 87:2, 87:4, 87:5, 87:6, 87:7, 87:8, 87:9, 88:3, 88:6, 88:7, 88:8, 88:9, 89:1, 89:3, 89:4, 89:5, 89:6, 89:7, 89:8, 89:9, 89:10, 90:1, 90:3, 90:4, 90:5, 90:7, 90:9, 90:10, 91:1, 91:2, 91:3, 91:4, 91:5, 91:6, 91:7, 91:8, 91:9, 91:10, 92:1, 92:3, 92:4, 92:5, 92:6, 92:7, 92:8, 92:9, 92:10, 93:1, 93:3, 93:4, 93:5, 93:6, 93:7, 93:8, 93:9, 94:7, 94:9, 95:1, 95:3, 95:4, 95:5, 95:6, 95:7, 95:8, 95:9, 96:1, 96:2, 96:4, 96:5, 96:6, 96:7, 96:8, 96:9, 96:10.
- Lũy kế nhóm 7a–e: 800 lượt đã đối chiếu, 546 VI, 11 JP sửa. Chưa push main. Checkpoint hội thoại bài 97.

## Batch 7f — N2 hội thoại 97–112 (2026-11-30 JST)
- Đọc 160 lượt thoại, sửa 124 bản dịch VI và 3 câu JP (98:1 làm rõ đăng ký trực tuyến, không nhầm với học trực tuyến; 106:2 bỏ câu lặp; 109:6 chỉnh cách diễn đạt nơi lưu hồ sơ). Vị trí sửa (bài:lượt, 1-based): 97:1, 97:3, 97:4, 97:5, 97:6, 97:7, 97:9, 97:10, 98:1, 98:3, 98:4, 98:5, 98:6, 98:7, 98:8, 98:9, 99:2, 99:4, 99:7, 99:8, 100:1, 100:3, 100:4, 100:5, 100:6, 100:7, 100:8, 100:9, 101:1, 101:4, 101:5, 101:6, 101:7, 101:8, 101:9, 101:10, 102:1, 102:3, 102:4, 102:5, 102:6, 102:7, 102:8, 102:9, 102:10, 103:2, 103:7, 103:8, 104:1, 104:2, 104:4, 104:5, 104:6, 104:7, 104:8, 104:9, 105:1, 105:3, 105:4, 105:5, 105:6, 105:7, 105:8, 105:9, 105:10, 106:1, 106:2, 106:3, 106:4, 106:5, 106:6, 106:7, 106:8, 106:9, 107:1, 107:2, 107:3, 107:4, 107:6, 107:7, 107:8, 107:9, 108:1, 108:2, 108:3, 108:4, 108:5, 108:8, 108:9, 109:1, 109:3, 109:4, 109:5, 109:6, 109:7, 109:8, 109:9, 109:10, 110:1, 110:3, 110:4, 110:5, 110:6, 110:7, 110:8, 110:9, 111:1, 111:3, 111:4, 111:5, 111:6, 111:7, 111:8, 111:9, 111:10, 112:2, 112:3, 112:4, 112:5, 112:6, 112:7, 112:8, 112:9, 112:10.
- Tổng batch 7a–f: đối chiếu 112/112 hội thoại, 960/960 lượt, sửa 670 trường VI và 14 trường JP. Hậu kiểm so main gốc: nguyên ID, metadata, thứ tự và số lượt; không trường JP/VI rỗng. Chỉ cập nhật main một lần, không Preview.
- Các câu JP mới phải kiểm token ngữ cảnh và tra từ sau build (bài:lượt): 9:2, 51:1, 51:2, 51:3, 51:4, 51:5, 51:6, 51:7, 51:8, 71:3, 84:4, 98:1, 106:2, 109:6. Chưa có xác minh runtime, test cục bộ chưa chạy. Không đánh dấu PASS furigana chỉ vì build READY.
- Checkpoint: xác minh Production batch 7; rà soát N2 23 bài đọc/115 câu hỏi về chất lượng và logic (mục 1); chưa nâng cấp chức năng trắc nghiệm mục 2. Sau đó kiểm định ngữ pháp mục tiêu, furigana và các cấp độ còn lại theo QUALITY.md. Không quay lại bản dịch hoặc hội thoại N2 toàn bộ nếu không phát hiện lỗi cụ thể. Mục 1 IN PROGRESS.

## Batch 8 — N2 đọc hiểu 23 bài / 115 câu hỏi (2026-11-30 JST)
- Production batch 7 645c401 đã READY.
- Đọc đối chiếu 23 văn bản, 115 cặp câu hỏi/đáp án hiện hữu. Sửa 13 đoạn văn (diễn đạt, logic, bối cảnh), 1 tiêu đề VI và 47 cặp câu hỏi/đáp án (suy luận, đối chiếu, lý do, hàm ý, điều kiện và hệ quả). Giữ 5 câu/bài, 23 start, cấu trúc q/a và thứ tự; không thêm thông tin ngoài bài vào đáp án như sự thật. Các câu suy luận có căn cứ từ đoạn văn.
- Vị trí sửa (start: số câu 1-based; P là passage): 1:P,2,3; 6:P,3,4; 11:P,1,3; 16:P,2,4; 21:P,3,5; 26:2,4; 31:1,4; 36:P,2,5; 41:P,3,5; 46:3,5; 51:1,4; 56:1,2,4; 61:2,4; 66:2,5; 71:P,3,4; 76:2,5; 81:P,2,4; 86:1,5; 91:P,2,4; 96:P,3,4; 101:P,2,4; 106:3,5; 111:P,1,4.
- Hậu kiểm parse, số lượng, start, trường bắt buộc. Chưa có bản dịch toàn văn và 4 lựa chọn + giải thích từng phương án: thuộc mục 2, không được coi đã hoàn thành. Chưa xác minh furigana/lookup cho các câu JP thay đổi, chưa test UI/cục bộ.
- Checkpoint: xác minh Production commit batch 8, kiểm ngữ pháp mục tiêu N2 và token furigana thực tế, ưu tiên các JP vừa sửa; kiểm trực tiếp API/UI nếu công cụ hỗ trợ. Tiếp theo N5–N3 theo QUALITY.md. Mục 1 vẫn IN PROGRESS; N2 đã qua lượt đọc đối chiếu 112 bài dịch, 112 hội thoại, 23 bài đọc, chưa nghiệm thu toàn cấp độ.

## Batch 9 — N2 kiểm mẫu ngữ pháp và furigana theo ngữ cảnh (2026-11-30 JST)
- Batch 8 b2a5c60 READY; build/TypeScript thành công, log: N2 2023 văn bản, 40198 vị trí Kanji, thiếu/invalid 0; N5–N2 tổng 92965. Đây là coverage, không phải độ đúng ngữ nghĩa.
- Quét 112 mẫu ngữ pháp đối chiếu bài dịch và hội thoại bằng danh sách biểu thức chấp nhận biến thể; 112/112 có dấu hiệu mẫu trong cả hai loại. Kiểm ngữ cảnh mẫu đã trích, phát hiện bài 105 dùng わけにはいけません thay cho わけにはいきません (2 lượt); sửa thêm hội thoại 9:2, 64:1 và đoạn đọc start 1,41 về độ tự nhiên/logic. Không coi kiểm regex là chứng minh mọi cách dùng đúng.
- Sửa bộ sinh furigana dùng chung: bổ sung 十分 mang nghĩa 10 phút (あと十分です, 十時十分, 十分は読むよ/日本語の本を読みます), chặn 不十分 và số lớn hơn; thu hẹp quy tắc dựa trên các ngữ cảnh đã đọc ở cả 4 cấp. N2 週末の市場 dùng いちば theo ngữ cảnh chợ cuối tuần. Không ép đọc 市場 ở ngữ cảnh khác.
- Thêm kiểm overlap và diagnostic readings ở build: reviewedChecks/Match/Mismatch/Unresolved, durationExamples (trước/sau), overrideSkipped. N2 kiểm chọn lọc 一日, 一日中, 一人, 二人, 一人一人, 土星, 水車, 大人, 上手, 市場; không suy ra toàn bộ token đã đúng. Thêm 4 test hồi quy. Kiểm số lượng 112 hội thoại/960 lượt và 23 bài đọc/115 câu hỏi giữ nguyên.
- Checkpoint: đọc log [WORKBOOK_FURIGANA_AUDIT] của batch 9 để xác minh các reading thực tế và sửa tiếp nếu mismatch hoặc unresolved. API trực tiếp từ container bị lỗi DNS; không tạo link chia sẻ Vercel hay đổi quyền; Vitest chưa chạy, UI/audio/click từ chưa kiểm trực tiếp. Sau khi kiểm các lỗi cụ thể còn lại, chuyển N5–N3 mục 1. Không chốt toàn bộ furigana hoặc mục 1 trước khi đủ bằng chứng.

## Batch 9b — sửa lỗi cách đọc phát hiện qua log build batch 9
- Build 8c32af9 compile/TypeScript đạt; coverage/invalid/overlap 0 lỗi cả 4 level. Diagnostic cho thấy N5 12/12, N4 13/13, N3 33/37 (4 boundary), N2 79/121 (41 mismatch, 1 boundary). Lỗi thực tế trong N2: 一人→いちにん, 二人→ににん, 一日中→いちにちちゅう, 一人一人→いちにんいちにん; 一人暮らし boundary. N3 十分間/毎日十分の時間 boundary. Không đánh dấu pass khi chưa sửa.
- Quét tất cả ngữ cảnh 一人/二人/一人一人/一人暮らし/一日中 trong 12 file N5–N2, xác nhận các ví dụ hiện có là số người và suốt ngày. Thêm override có guard số lớn và 一人前/一人称. Không ép 一日 (có thể ついたち) ở mọi cấp. Sửa 十分間 dưới dạng từ hoàn chỉnh; với 毎日十分の時間 xử lý nhóm token theo đúng offset, giữ の không có ruby. Thêm 3 test hồi quy, thống kê lỗi theo bề mặt để tránh bị giới hạn log ví dụ.
- Checkpoint tiếp theo: kiểm log build batch 9b và alias Production SHA; nếu còn lỗi context/boundary thì sửa theo đúng ngữ cảnh, không ép đọc chung. Kiểm thử Vitest và tương tác UI còn NOT RUN. Không tạo Preview.

## Batch 10 — N3 luyện dịch 1–128 (2026-11-30 JST)
- Xác minh batch 9b c6166d8 Production READY, build/TypeScript đạt, 272/272 cách đọc trọng điểm N5–N2 (31/40/80/121), coverage missing/invalid/overlap 0, không Preview. Không suy ra toàn bộ ngữ cảnh đã đúng.
- Đọc đối chiếu 128/128 bài dịch N3, 600/600 cặp Nhật–Việt. Sửa 104 bản dịch và 6 trường JP, giữ nguyên bài, ID, thứ tự, metadata, tổng cặp. Không viết lại các bản dịch đã đạt. JP sửa ở bài 14:2,38:1,78:3,86:5,108:1,111:1; cần hậu kiểm furigana sau build. Vị trí sửa (bài:cặp, 1-based): 1:3, 2:4, 6:3, 8:1, 9:3, 10:1, 10:2, 10:3, 12:3, 13:2, 14:1, 14:2, 15:1, 17:1, 17:4, 18:1, 18:4, 20:2, 20:3, 22:3, 26:3, 30:2, 31:3, 33:1, 34:1, 35:1, 37:2, 38:1, 38:4, 39:3, 40:3, 41:3, 42:5, 43:1, 44:3, 49:3, 51:1, 53:4, 54:2, 55:2, 56:3, 57:2, 58:2, 59:3, 60:1, 61:5, 62:3, 63:4, 66:1, 67:1, 67:4, 69:3, 71:1, 71:3, 72:1, 73:2, 74:3, 77:1, 78:1, 78:3, 79:4, 81:3, 81:4, 83:4, 85:2, 86:5, 87:4, 88:5, 89:4, 90:1, 91:1, 91:2, 92:3, 94:3, 96:3, 97:1, 98:4, 99:1, 102:1, 103:1, 104:2, 105:2, 106:4, 108:1, 109:2, 110:2, 111:1, 111:5, 112:1, 112:3, 113:2, 114:4, 116:4, 117:1, 118:4, 119:3, 120:2, 121:2, 121:4, 122:1, 124:1, 124:2, 126:3, 127:2.
- Kiểm parse và diff tổng hợp, không trường JP/VI rỗng. Chưa kiểm hết 128 mẫu ngữ pháp N3, 844 lượt hội thoại và 26 bài đọc hiểu; Vitest/UI/audio/lookup chưa chạy trực tiếp.
- Checkpoint tiếp theo: xác minh Production batch 10, tiếp tục hội thoại N3 từ bài 1 (128 bài/844 lượt). Gom nhóm lớn như N2, không tạo Preview. Mục 1 IN PROGRESS.

## Batch 11 — N3 hội thoại 1–128 (2026-11-30 JST)
- Batch 10 f618b57 xác minh Production READY.
- Đọc đối chiếu 128/128 hội thoại N3, 844/844 lượt Nhật–Việt. Sửa 183 trường VI, 3 trường JP (29:4 sửa logic đã lên tàu; 64:2 sửa kính ngữ chưa tự nhiên; 79:4 thống nhất thể lịch sự). Giữ nguyên ID, metadata, số lượt và thứ tự. Vị trí sửa (bài:lượt, 1-based): 1:4, 2:2, 2:5, 3:5, 4:4, 6:4, 7:2, 8:6, 9:4, 10:4, 11:2, 11:6, 12:2, 12:5, 13:1, 14:4, 16:4, 17:3, 18:2, 18:5, 20:1, 20:5, 20:6, 21:2, 21:4, 22:5, 23:5, 24:3, 25:4, 25:6, 26:2, 27:3, 28:1, 28:6, 29:4, 30:4, 30:6, 31:1, 31:3, 32:4, 33:3, 33:6, 34:2, 34:3, 35:4, 36:3, 37:4, 37:5, 38:1, 38:6, 39:3, 39:5, 40:1, 40:6, 41:5, 42:1, 42:6, 43:2, 43:5, 44:2, 45:4, 46:6, 47:4, 48:2, 48:4, 49:4, 49:6, 50:4, 51:1, 51:4, 52:4, 54:1, 54:3, 55:1, 56:2, 56:4, 57:2, 57:6, 58:4, 59:2, 59:3, 59:5, 60:1, 61:2, 61:5, 62:3, 63:4, 64:2, 65:2, 66:4, 67:1, 67:4, 68:4, 69:2, 70:4, 71:3, 72:3, 73:1, 73:2, 74:2, 74:5, 75:3, 75:6, 77:1, 78:1, 78:5, 79:4, 80:2, 81:4, 82:4, 83:4, 83:6, 84:4, 85:2, 86:4, 86:5, 87:6, 89:6, 90:4, 91:3, 91:8, 93:1, 93:2, 93:3, 94:4, 95:4, 96:5, 96:8, 97:2, 97:4, 97:5, 98:2, 98:7, 99:8, 100:6, 100:7, 101:7, 102:6, 103:2, 104:3, 104:5, 105:1, 105:2, 106:1, 106:8, 107:1, 107:2, 108:1, 109:2, 109:7, 110:1, 110:4, 111:2, 111:7, 112:1, 112:8, 113:1, 113:2, 114:1, 114:4, 115:4, 115:7, 116:1, 116:5, 117:2, 117:4, 118:3, 118:7, 119:5, 119:6, 120:2, 120:3, 121:6, 122:5, 123:4, 123:6, 124:5, 124:6, 125:2, 126:7, 127:4, 128:7, 128:8.
- Kiểm parse, diff, số lượng và trường không rỗng đạt. Không đánh dấu toàn bộ ngữ pháp/furigana đã đúng. Cần kiểm furigana của 3 câu JP thay đổi. Vitest/UI/audio/lookup vẫn NOT RUN.
- Checkpoint: xác minh Production batch 11, tiếp tục 26 bài đọc hiểu N3, sau đó kiểm ngữ pháp mục tiêu và furigana chọn lọc. Mục 1 IN PROGRESS. Không Preview.

## Batch 12 — N3 đọc hiểu 26 bài / 118 câu hỏi (2026-11-30 JST)
- Batch 11 4b2abbd đã xác minh Production READY.
- Đọc đối chiếu đủ 26 văn bản và 118 cặp q/a hiện hữu. Sửa 12 bài văn (ngữ cảnh, độ tự nhiên, logic) và 52 cặp q/a. Câu hỏi tập trung lý do, đối chiếu, suy luận từ văn bản; các câu suy luận được đánh dấu bằng 考えられる khi cần. Giữ 26 start, thứ tự, metadata, 118 câu và schema hiện tại. Vị trí sửa (start: câu 1-based, P = passage): 1:P,2,4; 6:P,1,2; 11:1,3; 16:P,1,3; 21:P,3,4; 26:P,2,3; 31:P,2,3; 36:2,4; 41:P,2,4; 46:P,3,4; 51:P,2,4; 56:3,4; 61:2,4; 66:2,4; 71:3,5; 76:3,5; 81:3,4; 86:1,5; 91:P,2,4; 96:2,4; 101:P,1,5; 106:3,4; 111:3,5; 116:3,4; 121:P,3,5; 126:2,4.
- Hậu kiểm parse, số lượng, metadata, trường không rỗng đạt. Đây là lượt rà soát mục 1, chưa thêm bản dịch toàn văn/trắc nghiệm/giải thích phương án của mục 2. Chưa kiểm trực tiếp UI/audio/lookup và Vitest.
- Checkpoint: xác minh Production batch 12, kiểm ngữ pháp mục tiêu N3 và furigana theo ngữ cảnh, đặc biệt JP sửa trong batch 10–12; sau đó N4. Mục 1 IN PROGRESS; không Preview.

## Batch 13 — N3 ngữ pháp và furigana (2026-11-30 JST)
- Batch 12 497a300 Production READY, TypeScript/build đạt; N3 log: 1986 văn bản, 34280 vị trí Kanji, thiếu/invalid/overlap 0, 83/83 kiểm đọc đã chọn đạt. Không coi coverage là đúng hết cách đọc.
- Đối chiếu 128 biểu thức mẫu giữa bài dịch và hội thoại: 126 khớp regex ban đầu, 110 và 113 được xác minh thủ công là biến thể lịch sự に過ぎません / はずがありません. 128/128 có mẫu; kiểm sự hiện diện không phải chứng nhận toàn bộ cách dùng.
- Sửa metadata bài 118 ものか/もん→ものか/もんか (tham khảo Japan Foundation https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/201206.html và từ điển https://kotobank.jp/word/ものか-646231); bài đọc 116 dùng もんか thay もん nêu lý do. Chỉnh ngữ cảnh hội thoại 29,38; dịch 86; câu JP/VI bài dịch 38,45; thêm ちょうだい vào bài đọc 101. Giữ ID, thứ tự, 128 bài/600 cặp, 128 hội thoại/844 lượt, 26 bài đọc/118 q/a. Không đổi cấp độ hoặc phạm vi mục 2.
- Rà ngữ cảnh N3 và thêm danh sách kiểm/override có giới hạn cho 27 từ/counter đã chọn: chợ địa phương, thời lượng, ngày/tháng, số phút, từ đa âm. Không áp dụng ngoài N3; trường hợp token vượt ranh giới tiếp tục báo unresolved. Thêm test hồi quy. Chưa chốt kết quả cho nhóm mở rộng trước khi đọc log batch 13.
- Checkpoint: xác minh Production batch 13 và log N3; sửa các mismatch/unresolved nếu có, sau đó chuyển N4. N3 đã qua lượt đối chiếu toàn bộ nội dung và kiểm sự hiện diện mẫu; chưa nghiệm thu mọi cách đọc, Vitest, UI/print/audio/lookup. Mục 1 IN PROGRESS. Không Preview.

## Batch 14 — N4 rà soát nội dung (2026-11-30 JST)
- Batch 13 d7d5711 READY; N3 log 226/226 ngữ cảnh, 34285 Kanji, không missing/invalid/overlap. Không coi toàn bộ đọc đúng.
- N4 đối chiếu 92 bài dịch/598 cặp, 92 hội thoại/414 lượt, 19 bài đọc/67 q/a. Sửa 52 VI và 3 JP luyện dịch, 66 VI và 3 JP hội thoại, 24 mục công thức/ý nghĩa ngữ pháp; chỉnh 8 đoạn đọc và 20 cặp q/a. Giữ ID, thứ tự và số lượng; chưa thêm schema mục 2. Vị trí sửa dịch: 2:2, 3:5, 5:2, 7:3, 9:5, 12:4, 14:3, 16:2, 20:1, 23:1, 25:1, 26:4, 27:5, 28:3, 31:6, 32:5, 34:6, 39:3, 40:5, 41:4, 43:3, 45:5, 46:5, 48:2, 49:6, 50:7, 51:6, 52:3, 53:3, 58:4, 60:4, 61:2, 63:3, 65:6, 67:4, 68:6, 70:7, 72:7, 73:8, 74:5, 75:5, 76:4, 77:4, 78:6, 79:8, 82:6, 84:4, 85:5, 86:2, 88:5, 89:4, 92:8; hội thoại: 2:1, 3:1, 4:2, 5:2, 6:1, 6:4, 7:2, 7:4, 9:2, 11:1, 12:4, 13:2, 13:3, 15:3, 18:4, 20:1, 20:4, 21:2, 22:4, 25:2, 26:4, 27:3, 28:2, 31:4, 35:2, 37:4, 39:3, 40:2, 42:4, 44:4, 45:2, 46:2, 48:2, 50:4, 51:4, 52:3, 56:1, 57:4, 59:2, 59:3, 60:2, 61:2, 61:4, 63:2, 65:2, 65:4, 66:2, 67:1, 67:3, 71:3, 72:2, 74:6, 76:2, 76:4, 79:1, 79:2, 82:5, 84:1, 85:5, 86:5, 87:4, 87:6, 88:3, 89:2, 90:5, 91:2, 91:5. Hậu kiểm parse, ID, số lượng, trường bắt buộc.
- Checkpoint: xác minh build và Production batch 14; kiểm hiện diện mẫu ngữ pháp N4, kiểm furigana theo ngữ cảnh trọng điểm N4; chưa chạy Vitest/UI/audio/tra nghĩa. Không Preview. Mục 1 IN PROGRESS.

## Batch 14b — N4 kiểm mẫu và furigana
- Quét 92 mẫu trên bài dịch/hội thoại. 87 mẫu khớp regex ở cả hai; 21,22 (volitional -おう), 47 (bị động される/使われる), 81 (thể thường がする) xác minh thủ công. Bài 59 mất mẫu sau batch 14, đã phục hồi てあげる trong ngữ cảnh bạn bè nhất quán. 92/92 có mẫu, không phải chứng nhận mọi cách dùng đúng. Chỉnh logic điện thoại 76, câu hỏi trùng ở review 81.
- Quét ngữ cảnh số đếm/từ đa âm N4 và thêm kiểm/override N4 giới hạn 22 mục, có guard số lớn, 一日 ngày/thời lượng, 市場. Thêm test hồi quy. Kiểm log N4 batch 14b trước khi kết luận. Không Preview.
- Checkpoint: xác minh Production batch 14b và log; nếu không còn lỗi trong phạm vi chọn, tiếp tục N5. UI, print, audio, lookup và Vitest chưa được chạy trực tiếp; mục 1 IN PROGRESS.

## Batch 15 — N5 toàn bộ nội dung (2026-11-30 JST)
- Batch 14b d908cb9 READY, N4 log 122/122 ngữ cảnh và 12463 vị trí Kanji, không missing/invalid/overlap.
- Đối chiếu N5 98 bài dịch/392 cặp, 98 hội thoại/392 lượt, 20 bài đọc/40 q/a. Sửa 52 VI/5 JP luyện dịch, 52 VI/10 JP hội thoại, 29 mục công thức/ý nghĩa, 12 đoạn đọc và 34 cặp q/a, 1 tiêu đề. Giữ ID/start/thứ tự/số lượng. Sửa bài đọc start 6,31,36,46,66,86,96 theo lỗi logic đã ghi trước. Chưa chuyển schema mục 2.
- Vị trí sửa dịch: 1:1, 1:4, 3:3, 3:4, 4:2, 4:4, 9:1, 11:2, 13:3, 15:2, 17:1, 20:2, 22:3, 23:3, 25:1, 27:4, 28:3, 29:2, 34:1, 34:3, 34:4, 36:4, 37:2, 37:4, 38:1, 40:2, 40:4, 41:4, 43:2, 43:4, 44:4, 46:3, 47:1, 47:4, 48:4, 50:1, 55:1, 57:3, 58:1, 60:4, 65:3, 66:1, 68:3, 70:1, 73:1, 77:3, 78:1, 78:3, 79:3, 81:2, 81:4, 85:2, 90:3, 91:4, 95:4; hội thoại: 1:4, 2:4, 6:3, 10:3, 14:1, 14:3, 18:4, 21:2, 23:2, 24:2, 26:2, 28:2, 28:4, 31:4, 34:1, 34:4, 36:2, 37:2, 38:1, 38:4, 40:4, 42:3, 43:2, 46:2, 48:1, 51:1, 52:3, 52:4, 54:2, 55:2, 57:1, 59:4, 64:1, 66:2, 67:3, 67:4, 68:2, 73:1, 76:4, 79:4, 80:4, 81:2, 82:2, 83:2, 86:3, 86:4, 87:3, 90:2, 92:4, 93:4, 95:2, 98:2. Hậu kiểm parse và số lượng đạt.
- Checkpoint: kiểm mẫu ngữ pháp N5 và furigana theo ngữ cảnh, xác minh Production batch 15. Không Preview. UI/audio/print/lookup/Vitest chưa chạy trực tiếp. Mục 1 IN PROGRESS.

## Batch 15b — N5 kiểm mẫu và furigana
- Quét 98 mẫu ngữ pháp mục tiêu; 98/98 có dấu hiệu mẫu ở cả bài dịch và hội thoại. Đọc đối chiếu ngữ cảnh trong batch 15; không coi regex là chứng nhận mọi cách dùng đúng.
- Bổ sung đối chiếu/override có giới hạn N5 cho các cách đọc ngày tháng, giờ, phút, số lượng và từ đa âm đã rà ngữ cảnh; giữ 十分 phân biệt thời lượng và đủ. Thêm test hồi quy, không áp dụng quy tắc mới cho N4–N2. Chờ xác minh log build cho nhóm mới.
- Tổng phạm vi lượt đối chiếu nội dung N5–N2: 430 bài dịch/2182 cặp, 430 hội thoại/2610 lượt, 88 bài đọc/340 q/a. Đã đọc và sửa lỗi, kiểm hiện diện mẫu; chưa chứng nhận mọi cách đọc và chất lượng từng chức năng. Mục 1 IN PROGRESS theo QUALITY.md vì runtime/UI/audio/print/lookup và Vitest chưa chạy đầy đủ.
- Checkpoint: hậu kiểm alias Production và log 15b; nếu còn boundary/mismatch, xử lý trước khi chốt lượt N5. Sau đó thực hiện nghiệm thu kỹ thuật mục 1 nếu có công cụ, rồi mục 2 nâng cấp 88 bài đọc. Không Preview.

## Batch 15c — hậu kiểm N5 token gộp
- Build 15b c6a4c48: TypeScript thành công, N5 6911 Kanji, 0 thiếu/invalid/overlap, 376/389 kiểm đọc đạt, 13 boundary chưa kết luận (八時 4, 七時 3, 一年 4, 四時 2). N4 122/122, N3 226/226, N2 121/121, không lỗi cấu trúc furigana.
- Kiểm nguyên cụm 八時半／七時半／四時半／一年生 thay vì một phần token; thêm test. Chưa kết luận kết quả batch 15c trước khi đọc build. Không Preview.
- Checkpoint: xác minh log 15c và alias Production. Nếu đạt, hoàn thành lượt rà soát nội dung 948 bài N5–N2; vẫn còn nghiệm thu kỹ thuật mục 1 (UI/audio/print/lookup và Vitest) trước khi coi PASS toàn mục.

## Batch 16 — nghiệm thu kỹ thuật mục 1
- Xác minh e1bedc0 Production READY; log N5 389/389, N4 122/122, N3 226/226, N2 121/121; tổng 858/858 kiểm ngữ cảnh chọn lọc, 93857 vị trí Kanji, 0 missing/invalid/overlap.
- Phát hiện khi kiểm mã nguồn: token có vị trí có thể bị từ vựng dài hơn chiếm hoặc bị mất do chặn Kanji đơn; nghĩa đồng hình bị chọn theo thứ tự DB; fallback component có thể hiện reading đã bị loại; loadFurigana bỏ qua title/q/a và token rỗng; audio không hỗ trợ có thể kẹt trạng thái. Sửa các lỗi này, không tạo dịch nghĩa khi không có khớp reading. Cùng cách đọc nhưng khác nghĩa vẫn cần mục 3. Kiểm tra in ruby không làm mất chữ; chưa kiểm phân trang vật lý.
- Thêm test:workbook và prebuild để chạy 6 file Vitest trong build Production hiện có (không tạo Preview, không thêm workflow hoặc dịch vụ tốn phí). Test toàn repo chưa chạy. Trình duyệt connector báo thiếu originating browser context; container DNS lỗi với GitHub và Production; web không mở được API. Không đổi quyền truy cập, không dùng sandbox tính phí.
- Checkpoint: xác minh kết quả Vitest, build và alias SHA batch 16; nếu fail sửa nguyên nhân. UI/mobile/in A4/audio thiết bị thật/tra nghĩa dữ liệu thật chưa chạy, giữ mục 1 IN PROGRESS nếu còn thiếu gate.

## Batch 16b — sửa test phát hiện sai điều kiện
- Build 5d86936 chạy thật Vitest: 60/61 test đạt; 5/6 file đạt. Test N2 bài 85 cấm toàn bộ 次第です, trong khi 効果は使い方次第です là đúng mẫu N＋次第だ ở thể lịch sự. Đối chiếu https://j-nihongo.com/shidaide/ và https://nihongokyoin-planet.com/oshiekata/manabou-4/29. Sửa assertion xác nhận hai ngữ cảnh đúng và không cho xuất hiện 次第 ngoài hai ngữ cảnh đã rà; sửa meaning bài 85 để tách N＋次第だ/で với V＋次第です và Vます＋次第. Không xóa test hay hạ gate. Production cũ e1bedc0 vẫn READY khi build fail.
- Checkpoint: xem Vitest và TypeScript/build batch 16b; giữ UI/audio thật/in A4/lookup thực tế NOT RUN. Không Preview.

## Batch 17 — mục 1 hậu kiểm tự động bổ sung
- Batch 16b 30f3a5b đã có 61/61 Vitest, TypeScript/build đạt, alias Production READY. Không dùng sandbox tính phí/Preview.
- Sửa lỗi audio dùng chung hàng đợi: câu mới kết thúc UI câu cũ, hàm stop cũ không hủy câu đang phát. Sửa workbook dùng meaning đã audit thay vì ghi đè bởi dữ liệu lý thuyết cũ; giữ prop tương thích. Thêm nhãn truy cập và min-width cho câu Nhật.
- So sánh toàn bộ corpus trong lúc tạo API tĩnh: chữ gốc và từng vị trí ruby của bộ tách câu màn hình (không có từ vựng) và bộ in. Nếu thiếu/invalid/overlap/mismatch/unresolved/renderMismatch, build không được coi đạt. Thêm test hồi quy và test component React mô phỏng bấm từ đồng hình, nghĩa, lưu từ, bật/tắt ruby và đóng nghĩa. Đây là test component, không phải trình duyệt thật hay dữ liệu Supabase thật.
- Checkpoint: xác minh build 17, 7 file test, log renderMismatch cả bốn cấp và alias Production. Sau khi đạt, chuyển mục 2; giữ nghiệm thu thực tế mobile/A4/audio thiết bị/lookup DB và toàn bộ ngữ nghĩa furigana là NOT RUN, không PASS toàn mục. Không lặp lại lượt audit 948 bài.

## Batch 17b — sửa môi trường component test
- Batch 17 289a7f7: 64/65 test đạt; react-test-renderer act không có trong môi trường build Production. Sửa launcher Vitest đặt NODE_ENV=test chỉ cho tiến trình con, hỗ trợ Windows/Linux; giữ toàn bộ 7 file test và gate, không đổi môi trường next build. Cần kiểm lại thực tế. Production 30f3a5b vẫn READY.

## Batch 17c — đồng nhất nhận diện chữ Hán giữa furigana và màn hình
- Batch 17b d6bda83: 65/65 test và TypeScript đạt; gate mới chặn build N4 vì 3/1365 văn bản khác nhau giữa bộ hiển thị và bộ in. N3/N2 renderMismatch=0. Kiểm mã nguồn phát hiện 〇 trong hai lượt số phòng bài 92 N4 (và đoạn ghép) thuộc Script=Han nhưng nằm ngoài [一-鿿]. Thay regex màn hình bằng Unicode Script=Han, giữ các ký tự đặc biệt cũ. Thêm test cho 〇 và log ví dụ renderMismatch. Không hạ gate. Cần xác minh lại Production, cả bốn cấp và 66 test.

## Batch 18 — mục 2: 20 bài đọc hiểu N5
- Xác minh 7ca093e Production READY, 66/66 test; mục 1 phần nội dung và kiểm tự động hoàn thành, giữ kiểm thiết bị thật/audio/in/mobile/lookup DB NOT RUN theo giới hạn đã báo. Không lặp audit.
- N5: 20/20 review, 40 câu, 160 lựa chọn; bản dịch toàn văn, câu hỏi, lựa chọn, giải thích riêng từng lựa chọn, dẫn chứng JP nằm trong văn bản. Giữ start 1–96, 2 câu/bài, thứ tự nhóm; chỉnh đoạn văn và một số tiêu đề phù hợp nội dung, đáp án phân bố A/B/C/D. Nội dung hướng tới N5, có câu tổng hợp thời gian, lý do, trình tự và suy luận đơn giản; chưa chứng nhận từng từ JLPT hoặc cách đọc ngoài nhóm đã kiểm.
- Schema enrichment tùy chọn và chung cho bốn cấp; N4/N3/N2 68 bài còn chế độ tự luận như cũ. Trắc nghiệm có chấm điểm sau khi chọn hết, giải thích và dẫn chứng, làm lại, dịch đoạn văn bật/tắt; in đề không lộ lời giải, đáp án có bản dịch/giải thích, giữ tự luận. Mỗi câu/option dùng bộ hiển thị JP hiện có, option dạng gọn (giữ ruby/tra từ, không nút audio riêng), đoạn văn/câu hỏi có audio. API và client dùng chung readingReviewTexts, bao gồm option/evidence, gate furigana không hạ.
- Thêm 6 test dữ liệu/điểm/UI/print markup vào test:workbook. Chưa nghiệm thu thiết bị thật, phân trang giấy, âm thanh, nghĩa DB thật. Chờ hậu kiểm Vitest/TypeScript/build/Production; không Preview. Checkpoint: nếu batch 18 đạt, mục 2 tiếp tục 19 bài N4, không viết lại N5 từ đầu.

## Batch 18b — hậu kiểm phương án N5
- Batch 18 d983b59: 72/72 test và TypeScript đạt, gate chặn build N5 vì 九時半 bị token gộp, 426/427 kiểm ngữ cảnh đạt, 0 missing/invalid/overlap/renderMismatch. N4–N2 giữ nguyên kết quả. Bổ sung 九時半=くじはん và test; không hạ gate. Cần xác minh build và alias mới.

## Batch 19 — mục 2: 19 bài đọc hiểu N4
- Batch 18b 3bae621 Production READY, 72/72 test. N5 20 bài, 40 câu giữ nguyên.
- N4 19/19 bài, 67 câu (9 nhóm x 3, 10 nhóm x 4), 268 phương án JP/VI/giải thích riêng; dịch toàn văn, câu hỏi, dẫn chứng đúng vị trí trong bài. Giữ start, ID nhóm và số câu. Văn bản 150–228 ký tự, tăng so với N5, luyện so sánh, điều kiện, vai trao nhận, trình tự và suy luận thời gian. Vị trí đáp án A/B/C/D lần lượt 16/16/18/17. Đã chỉnh một số câu để tránh mơ hồ; không tuyên bố đối chiếu từng từ với danh sách JLPT chính thức.
- Dùng UI/schema/API chung đã có; bổ sung hai test N4, cập nhật test tương thích N3–N2 49 bài còn tự luận. Không sửa nội dung cấp khác. Chưa kiểm thiết bị thật/in phân trang/audio/DB tra từ, chưa xác nhận mọi âm theo ngữ cảnh.
- Checkpoint: kiểm Vitest, TypeScript, log furigana và Production batch 19; sửa lỗi thực tế nếu có. Không Preview. Sau khi đạt chuyển 26 bài N3.

## Batch 20 — mục 2: 26 bài đọc hiểu N3
- Batch 19 5be0efc Production READY, 74/74 test; N5/N4 giữ nguyên.
- Hoàn thành 26/26 bài N3, 118 câu (12 x 4, 14 x 5), 472 phương án JP/VI/giải thích riêng; dịch toàn văn, câu hỏi, dẫn chứng nguyên văn. Giữ nguyên 26 đoạn văn đã audit mục 1, title, start và số câu; độ dài 234–367 ký tự; tăng độ sâu câu hỏi về lập luận, ý chính, phạm vi dữ liệu và suy luận. Phân bố đáp án A/B/C/D 29/29/30/30. Kiểm tra cấu trúc và đọc đối chiếu khi soạn; chưa xác nhận mọi từ theo cấp JLPT hoặc mọi cách đọc.
- Thêm 2 test dữ liệu N3 và UI/print 5 câu; cập nhật legacy N2 23 bài. Không sửa N5/N4/N2. Chưa nghiệm thu thiết bị thật, phân trang giấy, audio thật, DB tra từ. Chờ Vitest/TypeScript/furigana/build và xác minh alias Production; không Preview. Nếu đạt, chuyển 23 bài N2.

## Batch 20b — sửa ranh giới furigana N3
- Build 8d59938: 76/76 Vitest, TypeScript đạt; gate N3 chặn 1/245 kiểm ngữ cảnh vì 一日間違える bị gộp ranh giới 一日間 + 違える; 0 thiếu/invalid/overlap/renderMismatch. Không kết luận âm sai khi chưa có token đúng ranh giới.
- Bổ sung nhóm override N3 đúng ngữ cảnh 一日 + 間違える, giữ các cụm 一日間 khác và số lớn không bị áp dụng. Thêm test mô phỏng tokenizer sai ranh giới. Giữ nguyên câu hỏi/phương án và gate. Chờ kiểm 77 test, build và alias. Không Preview.

## Batch 21a — mục 2: 5 bài N2 đầu tiên
- Xác minh main ff2de4e có deployment Production READY (dpl_CNujESBiJDwaFBe86uMhbAjAkMRe); chưa đọc log 77 test.
- N2 start 1,6,11,16,21: giữ đoạn văn, title, ID, câu hỏi và đáp án tự luận đã audit; bổ sung dịch toàn văn, 25 câu hỏi VI, 100 lựa chọn JP/VI với giải thích riêng, dẫn chứng nguyên văn. Đối chiếu thủ công theo văn bản; kiểm bằng JS số lượng, dẫn chứng, phương án khác nhau và đáp án A/B/C/D 6/7/6/6. Không sử dụng nhiễu tạo máy móc.
- Thêm test dữ liệu N2 và component/print 5 câu; giữ 18 bài N2 chưa làm ở chế độ tự luận, N5/N4/N3 không đổi. Tổng nội dung soạn 70/88, còn start 26–111 (18 bài/90 câu/360 lựa chọn). Chờ Vitest, TypeScript, build/furigana và Production READY; không Preview. Container không phân giải được GitHub, không chạy test cục bộ. Thiết bị thật/mobile/audio/in A4 và toàn bộ cách đọc ngoài nhóm trọng điểm chưa nghiệm thu.

## Batch 21b — mục 2: hoàn thiện nội dung 23/23 bài N2 (2026-11-30 JST)
- Batch 21a 538c2c5: 79/79 Vitest, 9/9 file test đạt; Next.js compile thành công, TypeScript thất bại ở test component N2 do suy luận kiểu union giữa câu tự luận và câu trắc nghiệm. Sửa bằng khai báo ReadingReviewData trước type guard; giữ test fallback bằng fixture không enrichment và giữ toàn bộ gate. Production cũ ff2de4e READY.
- Soạn tiếp 18 bài start 26–111, 90 câu, 360 lựa chọn. Tổng N2 23 bài/115 câu/460 lựa chọn; dịch toàn văn, câu hỏi và từng phương án JP/VI, giải thích riêng đúng/sai và dẫn chứng nguyên văn. Giữ nguyên toàn bộ 23 đoạn văn, title, start, câu hỏi và đáp án tự luận đã kiểm định mục 1. Rà đối chiếu nội dung khi soạn; kiểm bằng JS 115/115 cấu trúc, dẫn chứng, khớp đáp án, không trùng lựa chọn/giải thích trong mỗi câu. Trộn vị trí đáp án cân bằng, phân bố A/B/C/D 29/29/29/28, không dùng mẫu vị trí lặp cứng.
- Tổng mục 2: nội dung 88/88 bài, 340 câu, 1360 phương án. N5–N3 giữ nguyên; chỉ đổi N2, test liên quan và checkpoint. Chưa chốt PASS: cần kiểm Vitest, TypeScript, log gate furigana, Production READY đúng commit, thiết bị thật/mobile/audio/print A4/tra nghĩa dữ liệu thật và toàn bộ cách đọc ngoài nhóm trọng điểm vẫn NOT RUN. Không Preview.
- Checkpoint: xác minh build batch 21b; nếu lỗi, đọc log và xử lý nguyên nhân, không hạ gate. Sau khi build/Production đạt, mục 2 hoàn thành phần nội dung và nghiệm thu tự động; ghi rõ phần thực tế chưa kiểm rồi chuyển mục 3 nếu được yêu cầu.

## Batch 22 — mục 3: ranh giới từ, phân biệt nghĩa đồng hình, kana lookup
- Batch 21b ab644f0 Production READY, 79/79 Vitest, TypeScript/build đạt, gate N5/N4/N3/N2 427/139/245/129 đối chiếu ngữ cảnh, không missing/invalid/overlap/renderMismatch. Mục 2 hoàn thành nội dung và kiểm tự động, thiết bị thật vẫn NOT RUN.
- Đọc trực tiếp Supabase jp_vocab N5 835, N4 916, N3 847, N2 1213 (3811 mục, không thiếu meaning_vi, chưa tính N3 tĩnh, không coi review_status là bằng chứng). Dữ liệu thật: 一日 chỉ có ついたち, 十分 chỉ じゅうぶん; する có nghĩa làm và có âm thanh; かける có mục đeo kính/gọi điện; 以上 có nghĩa từ mức trở lên, trong N2 có nghĩa ngữ pháp một khi đã. Không thay DB hay quyền truy cập.
- Kiểm ngữ cảnh corpus N5–N2 theo vị trí, thêm nhóm đọc mở cửa/tổ chức/ghế trống và gloss giới hạn 一日, 十分, 市場, counter, 開く, 空く, 以上, 次第, かける. Không tuyên bố toàn bộ cách đọc/nghĩa đã xác minh. Các mục từ chưa có căn cứ hiện rõ chưa xác minh thay vì đoán.
- Workbook-only lookup dùng ranh giới tokenizer, ruby vị trí không bị kho từ ghi đè, từ kana có token tra nghĩa riêng nhưng không in ruby, không nhận chuỗi kana con tùy tiện. Nhiều mục cùng cách đọc hiển thị riêng là nghĩa từ điển tham khảo; mục chưa có nghĩa vẫn mở được panel đọc và ghi rõ thiếu; không gắn sai ID hoặc tự lưu. Chỉ bật trong ReadJapanese của workbook, thêm title Nhật có tra từ. Không thay các module khác, không sửa corpus hoặc schema DB.
- Thêm test regression về ngữ cảnh, UI, kana, missing/ambiguous lookup. Chờ Vitest/TypeScript/gate/build/Production. Không Preview. Cần đối chiếu token thực tế và mở rộng danh sách nghĩa ngữ cảnh theo từng cấp, nghiệm thu thật. Mục 3 IN PROGRESS.

## Batch 23 — mục 3: đa âm theo dữ liệu thực và đo coverage nghĩa ngữ cảnh
- Batch 22 0231b45 Production READY, 89/89 Vitest, TypeScript/build đạt; N5/N4/N3/N2 434/155/266/161 đối chiếu cách đọc, tổng 104990 vị trí Kanji, 13021 token kana, không missing/invalid/overlap/renderMismatch. Alias jp-goo.vercel.app đúng SHA. Curl API thực tế bị DNS, UI thiết bị thật NOT RUN.
- Truy vấn read-only Supabase jp_vocab phát hiện các dạng từ điển nhiều reading (kể cả biến thể dạng chia). Đối chiếu từng nhóm ví dụ trong corpus: 抱く (不安を抱く いだく, 胸に抱いて だいて), 解く/解ける (bài tập), 空 (bầu trời), 表 (bảng), 間 (khoảng thời gian), 便 (chuyến), 何 (câu hỏi/counter), tiêu đề 一日 N5/N4 trước chưa bao phủ. Tham chiếu 大辞泉 https://kotobank.jp/word/抱く-432913 và https://kotobank.jp/word/解く-582394. Không sửa kho từ vựng hoặc quyền DB.
- Thêm override/check có guard vị trí, kiểm compound override trong gate, gloss tiếng Việt riêng cho các nhóm trên, không gán nghĩa lịch mùng một nếu thiếu ngữ cảnh ngày tháng. Thêm log lookupPositions/contextGlossPositions để phân biệt token có thể bấm và token khớp gloss đã soạn; không coi phần còn lại là đã xác minh. Thêm test hồi quy. Chờ log build và Production; nếu lỗi boundary xử lý theo đúng context, không hạ gate.
- Mục 3 IN PROGRESS: cần kiểm ngữ nghĩa từng từ ngoài nhóm ưu tiên, tra cứu bằng dữ liệu và UI thiết bị thật. Không Preview.

## Batch 24a — mục 3: N5 glossary, tách lexical khỏi ngữ cảnh (2026-11-30 JST)
- Đã xác minh batch 23 cf9cfef Production READY alias jp-goo.vercel.app. 93/93 Vitest, TypeScript và build đạt; N5/N4/N3/N2 490/241/481/349 check cách đọc trọng điểm; 104990 Kanji; 79835 vị trí tra, 1051 có gloss theo rule đã soạn. Không coi 79835 vị trí là đã audit ngữ nghĩa.
- Đọc 98 bài luyện dịch (392 cặp), 98 hội thoại (lượt JP) và 20 đoạn đọc N5, đối chiếu danh sách từ gợi ý; ưu tiên các nghĩa đa nghĩa thực tế 本, 聞く, 入れる/入る, 出る/出す, 取る, 鼻, 料理, 荷物, かかる, すく, する, 見る, 何, 方 và ngày/giờ. Soạn 943 cặp surface:reading lexical (gồm các dạng chia, có thể không xuất hiện trong tokenizer). Không coi là 943 từ duy nhất hay từng occurrence đã rà. Không áp dụng nghĩa N5 sang N4–N2.
- Server chỉ gắn annotation khi exact surface, reading, vị trí. Tách contextMeaning (rule ngữ cảnh) và lessonMeaning (nghĩa lexical đối chiếu N5) để UI không nói sai mức kiểm định; vẫn giữ mục từ tham khảo, lưu từ, ruby và in. Log số vị trí lexical/context, số form thực sự khớp, top form chưa có gloss để tiếp tục. Không sửa corpus, DB hoặc module khác.
- Thêm 6 test regression về nghĩa khác nhau, cách đọc/vị trí, N4 không đổi, UI thiếu mục từ DB; giữ gate cũ. Chờ Vitest, TypeScript, toàn bộ gate và Production alias; curl API live vẫn DNS fail, chưa nghiệm thu thiết bị thật. Không Preview. Checkpoint tiếp: đọc unresolvedGlossTop N5, rà các trường hợp còn thiếu theo ngữ cảnh và tokenizer; không chuyển N4 khi N5 chưa được kiểm sâu.

## Batch 24b — sửa test vị trí 本
- Build 08da01b chặn 1/99 test tại fixture 日本料理の本 do helper indexOf lấy 本 thuộc 日本, không phải occurrence của sách. Thêm test tách cả hai vị trí; không hạ gate, không thay dữ liệu. Production cũ cf9cfef vẫn READY. Chờ 99 test, TypeScript, gate và alias mới.

## Batch 25 — N5: compound click boundaries and movement reading
- Batch 24b 9a30051 verified Production READY, 99/99 Vitest, TypeScript/build đạt; N5 6759 lookup, 349 context + 5814 lexical (6163/6759), 674 lexical forms khớp thực, 596 chưa có gloss tự soạn (có thể có nghĩa DB). Đọc thêm 40 câu/160 lựa chọn và đáp án N5. Log top bị Vercel cắt 2KB; tách thành các dòng nhỏ.
- Log thấy 行っ:おこなっ 6 vị trí. Đối chiếu 18 occurrences ở toàn bộ 1259 texts N5 (gồm lặp đoạn/câu), tất cả 行く. Thêm override theo ngữ cảnh du lịch/đi tới nơi, không sửa 調査を行った. Đo số sai trước/ranh giới trước và gate sau.
- Gộp 20 compound đã xuất hiện thực tế (誕生日会/誕生日, 会議室/休憩室, 洗濯機, 目覚まし時計, tên ngôn ngữ/ga, bữa ăn, お客さん, 通路側/窓側) để bấm nguyên từ, giữ ruby và kiểm overlap. Bổ sung 47 cặp lexical, thêm quy tắc いい, なる (bắt buộc/thay đổi), ある, ない, どうやって; tổng 990 form khai báo. Chưa coi là audit toàn bộ từng nghĩa/cách đọc.
- 3 test mới, giữ gate cũ; chờ Vitest/TypeScript/build/alias. Không sửa DB/corpus, không Preview. Mục 3 vẫn IN PROGRESS; đọc residual N5 rồi tiếp tục ưu tiên N4 khi đủ căn cứ.

## Batch 26 — N5: residual contextual reading and kana word boundaries
- Batch 25 2cd53d3 verified Production READY, 102/102 tests, TypeScript/build; N5 6640 lookup, 426 context + 5995 lexical = 6421/6640 (96.7%), 219 chưa có gloss riêng/131 forms. 670/670 check, 18/18 行っ đã đúng (6 sai trước, 0 boundary trước). 0 missing/invalid/overlap/renderMismatch. N4–N2 không đổi.
- Dựa log residual và đối chiếu corpus: 3 角 chỉ đường đọc かど, 4 辛い/辛く vị cay đọc からい/からく, 4 下 dưới sofa đọc した, 3 絵を描く ưu tiên かく cho N5 (えがく cũng có thể đúng). Chỉ sửa context đã rà, không gán âm cho nghĩa khác. Gộp thêm các compound thật bị split (bưu điện, dự báo, tên tuyến tàu, máy/viện, 初めまして…). Sửa kana boundary あまり＋にぎやか, もう＋し, ちょうちん, いりぐち trong câu đã rà. Không thêm ruby kana; giữ offset.
- Bổ sung 63 form lexical và các nghĩa theo context còn thiếu từ log; tổng 1053 form khai báo, không đồng nhất với số form thực khớp. Log toàn bộ form residual theo nhóm nhỏ. 3 regression tests. Chờ Vitest/TypeScript/full gate/alias. Chưa nghiệm thu thiết bị thật, chưa kiểm từng occurrence còn lại. Không Preview, không sửa DB/corpus.

## Batch 27 — N5 residual + N4 glossary first pass
- Batch 26 ce66347 verified Production READY; 105/105 Vitest, TypeScript/build, N5 6615 lookup, 450 context + 6092 lexical = 6542/6615, 73 residual/59 forms; 735/735 reviewed checks. Other levels unchanged. No missing/invalid/overlap/renderMismatch.
- N5: checked all 59 residual form examples and ambiguous occurrences of 見る/する/聞く/降る/店/十分. Added 59 lexical forms (1112 declared, not unique words), disambiguated 何と・いつか etc., fixed 雪がたくさん降りました (ふり), 店に着く (みせ), compound boundaries and 毎日十分の勉強 (じゅっぷん). Preserve lexical fallback label and do not claim semantic verification for every position.
- N4: read 92 translation lessons, 92 conversation sets, 19 reading passages. 247 unique source vocab hints normalized and reviewed, added 463 explicit lexical surface/reading forms (710 total); distinguished context for 伺う, いただく, くださる, 方, 取る, 入る, 切る, 薄い, 落ちる, できる, etc. Reuse only N5 lexical evidence for elementary terms, never N5-specific context rules; excluded known narrowed senses and names; UI labels N5/N4 provenance. N4 first-pass coverage will be measured by actual tokenizer gate; residual logged (top 120 forms). N3/N2 unchanged.
- 5 new regression tests (N5 final + N4). Chờ Vitest, TypeScript, full gate and production alias. Không Preview, không sửa DB/corpus. Device/live UI NOT RUN. N5 close only if measured residual zero or explicitly documented; N4 still in progress.

## Batch 28 — N4 residual top 120 and reading corrections
- Batch 27 4b2df7d verified READY, 110/110 tests, N5 6610/6610 annotated, 743/743 checks, N4 9459/11648 annotated (380 context, 9079 lexical), 2189 residual/449 forms.
- Reviewed top 120 residual forms against 1634 N4 texts. Added 192 surface/reading entries (902 declared), context rules for かもしれない, ～ようになる, ～ことになる, honorific お／ご～になる, 受ける, 熱を出す and corrected 合格したと聞く from asking to receiving news. Keep general lexical senses separate from occurrence evidence.
- Corrected 来ら (こら, 7 reported wrong), 降り (ふり, 11 reported wrong), polite 方 (かた), 行っ movement vs 会議で行った (おこなっ); standardized 入り口 to いりぐち (いりくち also possible). Added reviewed whole compound boundaries. Output all residual forms in N4 log, not just top 120. 3 regression tests. Chờ production gate and alias. No Preview/DB/corpus changes. Physical UI not tested.

## Batch 29 — N4 complete residual list, repair blocked release
- Batch 28 eeb846c: 113/113 tests and TS PASS, production build BLOCKED by 3 unresolved checks: 間に合う inside 時間に合う (2), 方 inside その方法 (1). Old 4b2df7d production remains READY. Do not bypass gate.
- Batch 28 audit 11423 positions, 727 context + 10133 lexical, 563 residual/306 forms. Read all 306 log examples including reading question choices. Added 310 lexical surface/reading entries; corrected verified readings 来る人 (くる), 家にいる (いえ), 今精算 (いま), 退館 (たいかん), 一番上 (うえ). Room numbers standardized with まる (not declaring れい universally incorrect). Do not add known incorrect readings to glossary.
- Explicit boundary groups 着たい＋服, どうやって＋来, くらい＋なら＋いい, くださり, kana compounds. Check original surface offsets and crossing before replacement. Add regression cases for false substrings, reading, offsets. Await actual build and alias; no preview, DB/corpus unchanged. Device UI NOT RUN.

## Batch 30 — N4 final two residual positions
- Batch 29 ef3d6d7 confirmed Production READY, 116/116 tests, TS/build PASS, N4 11392 positions, 759 context + 10631 lexical = 11390/11392; 596/596 reviewed checks; zero missing/overlap/invalid/renderMismatch/overrideSkipped. N5 6610/6610 and 743/743 unchanged; N3/N2 unchanged.
- Residual log shows 今:こん 2 positions, lesson 86 今準備しています (individual + joined text). Contextually いま. Extend existing exact 今精算 override to 今準備して, test unaffected 今後/今回. No gloss for incorrect reading. Await gate/alias; N4 annotation coverage only, not proof every occurrence fully semantically verified. Next N3.

## Batch 31 — N3 glossary first pass and contextual reading checks
- Batch 30 1167602 verified via live production alias READY: 116/116 tests, TS/build PASS, N4 11392/11392 positions (759 context + 10633 lexical), 598/598 reviewed checks, zero coverage/overlap/invalid/renderMismatch; N5 unchanged 6610/6610.
- N3 source inventory: 128 translation lessons (600 pairs, 512 vocab hints), 128 conversations, 26 reading reviews, 2458 distinct displayed texts. Reviewed all source vocabulary hints and examples around selected polyphonic/grammar forms. 392 normalized unique hints plus 392 explicitly authored surface/reading entries (784 declared); corrected narrow or misleading hint glosses, e.g. 家具, 定着, 方針, 気分転換, 抵抗. Reuse N4/N5 exact lexical references only with level provenance and exclusions, never their context rules. N3 context rules for ～に過ぎない, ～とは限らない, ～わけ, ～ばかり, ～せず, ～ふり, ～おき, etc. No claim of exhaustive semantic review.
- N3 corpus-specific readings: 雨が降る vs getting off, 行った movement vs conducting, 来ら, 生の玉ねぎ, technical lecture 開く, shop opening. Gate validates every targeted occurrence. N3 residual ranked diagnostic top 240; full residual counts available. Four regression tests, no Preview/DB/corpus changes. Await actual build/alias. N3 remains in progress.

## Batch 31b — grammar regression correction
- afb3e50 stopped at 119/120 tests, before build: ～とは限らない rule mistakenly required と immediately before 限ら. Production stayed at batch 30. Fix exact とは/とも + negative and add negative control. Narrow regex anchors. No bypass of release gate.

## Batch 32 — N3 real-corpus gate correction and high-frequency residuals
- 868b9f9: 120/120 tests, TS passed; actual N3 gate blocked because 今すぐ降りる was targeted as partial 降り. 539/540 checks; no coverage/overlap/invalid/render mismatch. Diagnostic 29015 lookup positions, 759 context + 22100 lexical = 22859, 6156 residual/1088 forms; top 240 accounted for 4264 positions. Old batch 30 production unaffected.
- Correct full 降りる token, review 長い間眺めて and 自分で気づける; add 241 explicit N3 lexical forms (1025 declared) from residual list, plus disambiguation of ～がする, ～かもしれない, ～というより, ～といっても, ～といえば, ノートを取る, 気をつける, 身につく. No gloss for known bad token づける. Regression tests on exact strings. Await gate and alias; N3 not complete.

## Batch 33 — N3 second residual pass
- Batch 32 a5e605a verified live alias READY, 120/120 tests, TS/build PASS; N3 29013 positions (1001 context + 26116 lexical), 1896 unresolved/849 forms; 544/544 reading checks. N5/N4 unchanged.
- Reviewed top 240 residual forms (868 occurrences); add 239 lexical entries plus whole compound glossary entries; distinguish ～わけにはいかず, ～いたしかねます, 電池が切れる, 玉ねぎ抜き and related cases. Correct 市 (market いち, not municipal し) in 小さな市 contexts, and 気づける. Keep full compounds including 商店街/議事録/最新版/文化祭. Do not gloss malformed づける/ちなん/たっ as standalone words; remaining boundary work pending. Increase diagnostic cap to 600. Two new regression tests. Await actual gate and alias. No Preview/DB/corpus changes.

## Batch 34 — N3 low-frequency residual review
- Batch 33 1f7413c verified production alias, 122/122 tests, TS/build PASS. N3 28868 positions (1027 context + 26807 lexical = 27834), 1034 residual/611 forms; 687/687 reviewed readings; zero missing/invalid/overlap/render mismatch. N4/N5 unchanged.
- Read 390 examples from the remaining diagnostic, add 396 explicit lexical forms, plus context rules. Fix 木の下 (きのした), 訳を見ず (やく), 正しく守れる (ただしく), 周りの方 (かた), all 気づける occurrences; kana-only fragment groups たって, がち, とか, もう＋この. Keep original ruby, offsets, and no fabricated gloss for malformed fragment. Remove N3 diagnostic cap to reveal all remaining residuals. Two new tests. Await actual gate/alias; device UI still NOT RUN. No Preview or DB/corpus modification.

## Batch 35 — N3 final residual list
- Batch 34 b91c343 verified READY via production alias, 124/124 tests, TS/build PASS; 28870 positions (1046 context + 27588 lexical), 236 residual/214 forms; 696/696 checked readings; no missing, invalid, overlap or screen/print mismatch. N5/N4 unchanged.
- Reviewed all 214 residual forms, add 209 exact surface/readings, disambiguate 市 in 市の図書館 vs 市 market, ちなん (valid inflection in ～にちなんだ), 何年もたって, 身につく, かも (か＋も vs ～かもしれない). Correct 今確認 (いま), 夜中 (よなか), 雨が多い (あめ), 来たばかりの方 (かた); repair できっこない, もしかしたら, 無理にはやりません, 待ってたんだ kana spans. Do not infer final coverage until production gate. No Preview, DB/corpus changes; device UI NOT RUN.

## Batch 36 — N2 first pass
- Batch 35 1bd208f confirmed Production READY, 126/126 tests, TS/build PASS, N3 28872/28872 annotated (1059 context, 27813 lexical), 700/700 targeted reading checks, zero missing/invalid/overlap/render mismatch. N5/N4 unchanged.
- N2 inventory 112 lessons, 592 pairs, 448 source vocabulary hints, 112 conversations, 23 reading reviews, 2483 unique displayed texts. Reviewed 389 normalized distinct hints; refined narrow meanings (配慮, 見送る, 原状, 取捨選択, 形骸化, 裁量 etc.) and added 448 lexical forms (837 total). Exact lexical fallback N3/N4/N5 with provenance and explicit exclusion of narrow senses/names/fragments. No claim of exhaustive semantic validation. Context rules for 以上, 次第, ～ざるを得ない, ～限り, ～かねない, ～どころ, ～つつ, ～ものなら, ～たきり and actual phrases. Narrow reading checks 行った, 降りる, 来ら, 起こり得る, 初回登録の方, 雨. Four regression tests; log top 300 N2 residual forms. No Preview, no DB/corpus changes, device UI NOT RUN. Await gate and alias; N2 IN PROGRESS.

## Batch 37 — N2 high-frequency residuals
- Batch 36 7fb8fe3 confirmed production alias READY, 130/130 tests, TS/build PASS. N2 32413 positions (636 context + 29219 lexical = 29855), 2558 residual/827 forms; 385/385 checked readings; zero missing/invalid/overlap/renderMismatch. N5–N3 unchanged.
- Reviewed top 300 residual forms (1682 positions) and checked actual contexts around homographs and compounds. Added 308 lexical entries plus compound glosses; context distinctions ～にかかわらず, ～にせよ/しろ, ～にすぎない, ～にほかならない, ～上で, ～た上で, 耳を傾ける, ～をはじめ. Correct split 仕入先, 申込み, 聴き手, 学芸員 and specific reading 道 (みち), 大勢 (おおぜい), 土 (つち), 方 (かた), 上 (うえ). Diagnostic uncapped for residual next batch. Three regression tests. Await gate and actual alias; no preview, DB or corpus changes, physical device UI NOT RUN.

## Batch 37b — fix malformed mixed-script gloss
- Batch 37 6f7f6bb stopped in module initialization: やり直し missing explicit reading. Production remained batch 36. Correct to やりなおし; checked all 1146 N2 exact forms for normalized hiragana and duplicate keys, zero invalid/duplicates. No gate bypass. Await full tests and production alias.

## Batch 38 — N2 low-frequency residual review
- Batch 37b dc46191 confirmed Production READY, 133/133 tests, TS/build PASS. N2 32260 positions (765 context + 30612 lexical = 31377), 883 residual/530 forms; 562/562 reading checks; zero missing/invalid/overlap/render mismatch.
- Reviewed remaining diagnostic examples (520 retrieved, 10 entries not recovered by timestamp boundary); added 509 explicit lexical forms, with corrected readings for 内見, 土, 値, 語, 正しく, 気づけ, 弾き方, 出口, etc. Fix full compound boundaries, separate 混雑状況＋や and いつ＋いただけ. Context glosses for ～にほかなりません, ～てはいられない, ～にわたって, 身につく. No claim all 883 positions resolved until measured. Two new regressions. No preview/DB/corpus modifications; physical UI NOT RUN.

## Batch 39 — N2 final residual forms
- Batch 38 7dec377 verified live alias READY, 135/135 tests, TS/build PASS, N2 32239 positions (787 context + 31422 lexical = 32209), 30 remaining/19 forms, 615/615 reading checks and zero missing/invalid/overlap/renderMismatch.
- Reviewed all 19 residual forms, add exact lexical entries and distinguish しておける, 知り合いもおらず, 家族が越してきた. All 1674 declared N2 forms checked normalized kana/duplicate keys. One regression test. Await actual gate/alias; annotation coverage is not exhaustive semantic or physical-device validation. No Preview, DB/corpus changes. Keep item 3 IN PROGRESS for independent context/physical UI verification until justified.

## Batch 40 — independent semantic contrast audit (item 3)
- Verified batch 39 b844f72 READY, 136/136 tests, TS/build PASS. N5/N4/N3/N2 6610/11392/28872/32239 annotated positions, total 79113; 2656/2656 targeted readings; no missing/invalid/overlap/render mismatch. Not proof of exhaustive semantic accuracy.
- Independently read contextual rules and matching corpus excerpts for N5–N2. Corrected actual N2 restriction ～に限る vs recommendation, polite ～とは限りません, 寂しい限り, 安定している限り, N3/N2 aspectual ～ていれば vs existential いれば; N4 permission ～させていただく, honorific copula でいらっしゃる, suffix 方 vs person, narrowed ambiguous 聞く; N5 聞く and 荷物 contextual precision. Add 3 contrast tests, keep existing lexical references for ambiguous occurrences rather than overclaim contextual sense. No corpus, DB, or preview changes. Await build; browser/device still unavailable. Item 3 remains partial for semantic and UI acceptance.

## Batch 40b — N5 coverage regression correction
- Batch 40 edcb9c2: 139/139 tests, TS/build PASS; full corpus N4/N3/N2 retained 100% annotations; N5 diagnostic found two 聞き occurrences in どちらですか」と聞きました missing after narrowing ambiguity rule. Correct polite quoted questions without question mark, add general lexical fallback for 聞き and a contrast with reported facts. No override/gate bypass. Await build and alias.

## Batch 41 — independent shared context audit and gloss release gate
- Verified batch 40b 0d0cb6d live alias READY, 140/140 tests, TypeScript/build PASS; N5 6610 (470 context), N4 11392 (770 context), N3 28872 (1059 context), N2 32239 (802 context), total 79113 positions; all annotated, 2656/2656 targeted reading checks, zero missing/invalid/overlap/render mismatch.
- Re-read actual corpus occurrences of 何か, 何も, かける, かかる, 便, 間, 見送る. Correct N2 concession vs irrelevance 〜にもかかわらず/〜にかかわらず, domain expertise 地域の歴史にかけては, costs vs time かかる, idiom 手を加える. Distinguish shared 何か as indefinite pronoun vs question ending; ambiguous standalone use not asserted as definite question. Guard exact surface offset in shared gloss. Two-hour duration かける. Add regression tests.
- Introduce explicit strict gloss coverage gate for all four static workbook API routes: block release when gloss coverage regresses (as in batch 40), while fixture/mock generator calls can still inspect incomplete data. Test failure and success paths. This is structural coverage, not a semantic accuracy certificate. No preview, DB or lesson edits. Physical UI NOT RUN. Await production verification.

## Batch 42 — N2 phân biệt ～に限り và ～に限って (2026-11-30 JST)
- Xác minh Production trước sửa: main f84e51b, alias jp-goo.vercel.app READY cùng SHA. Batch 41 đã đặt strict gloss release gate; chỉ số trước batch: 79113/79113 vị trí có gloss, 2656/2656 reading checks được chọn, không có lỗi coverage/overlap/render trong log gần nhất.
- Đối chiếu corpus N2 thực tế: đăng ký mới に限り割引 áp dụng giới hạn; thời gian cao điểm に限って mở phòng khác là giới hạn thời gian; 今日/提出する日/試験の日 に限って gặp trục trặc là tình huống trớ trêu. Giữ riêng lời khuyên ～に限る và mệnh đề điều kiện ～限り; không suy luận nghĩa cụ thể khi câu chưa được rà.
- Sửa bảng tra nghĩa ngữ cảnh tại lib/data/n2-context-gloss.ts và thêm 2 regression tests tại lib/data/workbook-furigana.test.ts; không đổi giáo trình, ID, database, API, schema hay giao diện. Không Preview. Các số liệu test/build, deploy và nghiệm thu máy thật của batch này phải xác minh sau commit, không được tự coi PASS.

## Batch 43 — N2: phân biệt につき và 際 (2026-11-30 JST)
- Đối chiếu main và Production cùng 44ec1d1 READY; batch 42 có 145/145 Vitest theo hậu kiểm trước, 79113/79113 vị trí chú giải và 2656/2656 cách đọc trọng điểm. Không đồng nhất coverage với độ chính xác toàn bộ.
- Đọc ngữ cảnh thực tế trong 3 nguồn N2: dịch, hội thoại, đọc hiểu/câu hỏi. Tách につき chỉ lý do (設備点検／夜間の混雑) và định mức (一団体、一時間、一人), giữ nghĩa tham khảo nếu không khớp các câu đã kiểm. Bổ sung ngữ cảnh ～際に／は／の、に際して、その際; không tự áp dụng quy tắc với mọi chữ 際. Chặn vị trí âm hoặc không nguyên. Đối chiếu N5 よく聞く, N3 までついて và N4 をもとに: những câu thực tế trích được phù hợp nghĩa hiện tại, không sửa vô cớ.
- Hai regression tests cho các nhóm trên, không sửa bài học, DB, API, UI hoặc chạy Preview. Chờ kết quả test/TypeScript/gate/Production; thiết bị thật/audio/in A4 chưa nghiệm thu. Mục 3 vẫn IN PROGRESS.

## Batch 44 — N2 得る・つつ và N3 ついて (2026-11-30 JST)
- Batch 43 58dfd2a đã xác minh Production READY, 147/147 Vitest, TypeScript/build/gate đạt; N2 32239 vị trí (880 context, 31359 lexical), tổng N5–N2 79113 có chú giải, 2656/2656 reading checks, không missing/invalid/overlap/renderMismatch. Chưa nghiệm thu thiết bị thật.
- Đối chiếu các ví dụ corpus thật 4 cấp: N5 取りに行く／何で食べる, N4 kính ngữ 伺う／いただく／いらっしゃる phù hợp ngữ cảnh đã trích, không sửa. N2 tách 得る chỉ thu nhận (合意／許可／意見／何を得る) với trợ động từ khả năng (影響し／発生し／あり／両立し／つながり得る), thêm dạng nguyên token 得ない và giữ nghĩa buộc phải sau ざるを. Tách つつあります (lịch sự), đồng thời (残し／確保し／維持し／明確にし／避け／続けつつ) và nhượng bộ rõ つつも; giữ fallback cho trường hợp chưa rõ. N3 phân biệt 計画についていけなくなった và 電気が朝までついてた, không áp nghĩa đèn cho mọi ～まで.
- Ba regression tests (gồm đối chứng); không sửa corpus, DB, API, UI, không Preview. Chờ xác minh build/alias và số liệu gate. Mục 3 vẫn IN PROGRESS; không coi toàn bộ nghĩa/cách đọc đã được xác minh.

## Batch 45 — N4 にする, N3 かわりに・ばかり, N2 ばかりに (2026-11-30 JST)
- Batch 44 8872d1f Production READY, 150/150 Vitest, TS/build/gate đạt; N3 1061 context, N2 895 context; 79113/79113 annotated, 2656/2656 targeted reading checks, 0 missing/invalid/overlap/renderMismatch.
- Rà corpus N5–N2: N4 phân biệt chọn món/cửa hàng, quyết định ことにする, tạo thói quen ようにする, giữ/thay đổi trạng thái 小分け／大切／そのまま, 気にする và 本のとおりにする; thay rule rộng に＋する bằng ngữ cảnh có bằng chứng. N3 phân biệt đánh đổi 安い／高いかわりに và thay thế 食事をする／泊まる／集まる／目標のかわりに; thêm 作った／日本に来た／入社したばかり, 悪化する／大きくなるばかり, 描きかけ. N2 tách ばかりに nguyên token và dạng tách sau sai sót. N5 các ví dụ trích phù hợp, giữ nguyên.
- Thêm 3 test đối chiếu. Không sửa giáo trình, DB, API/UI; không Preview. Chờ kiểm thực tế gate/build/alias; thiết bị thật NOT RUN. Mục 3 vẫn IN PROGRESS.

## Batch 46 — N3 ところ・わけだ, N2 まい・きり, N4 着ける・かかる (2026-11-30 JST)
- Batch 45 0de8943 Production READY, 153/153 tests, TS/build/gate đạt. N4 779, N3 1069, N2 895 context; 79113/79113 annotated, 2656/2656 targeted readings, 0 missing/invalid/overlap/renderMismatch.
- Rà ví dụ thật trong 12 tệp dịch/hội thoại/đọc hiểu. N3 ところ: suýt xảy ra, đang làm, đúng lúc, kết quả sau thử/kiểm tra, chỗ chưa hiểu, lời nói lịch sự; わけだ kết luận. N2 まい: ý chí phủ định vs phân vân ～ようか～まいか; きり: lần cuối hoặc dừng lại sau gửi tài liệu. N4 bổ sung thời lượng và 着ける đúng giờ, N5 các trường hợp trích không cần sửa. Thêm 3 regression tests.
- Không thay giáo trình/DB/API/UI, không Preview. Chờ build/alias. Tiêu chí dừng audit: không tiếp tục sửa quy tắc chỉ để tăng số context; ưu tiên lỗi xác định được, giữ lexical tham khảo có nhãn. Phần nghiệm thu thiết bị thật và độ đúng từng vị trí ngoài nhóm đã kiểm vẫn NOT RUN; không đánh dấu mục 3 hoàn tất tuyệt đối. Đề xuất kiểm thử trực tiếp theo ma trận 4 cấp trước khi mở rộng mục 4.

## Mục 4 — bản nháp lõi tra nghĩa dùng chung (chưa phát hành)
- Base d60a3cf; Batch 46 đã xác minh Production READY, 156/156 tests, 79113/79113 chú giải, 2656/2656 kiểm tra cách đọc trọng điểm; thiết bị thật NOT RUN.
- Chuẩn bị segmentStudyJapaneseText riêng, giữ nguyên segmentWorkbookJapaneseText và segmentJapaneseText hiện hành. Dùng cache chỉ mục, lọc từ ẩn/cần review/N1 như cơ chế workbook; giữ nhiều nghĩa theo ID ổn định; không nhận bừa token không vị trí xuất hiện nhiều lần, không đoán ruby khi có xung đột; không mang nhãn ngữ cảnh workbook sang câu bất kỳ. Bổ sung 6 test dự kiến.
- Chưa nối UI, chưa chạy test/build toàn bộ. Lượt tiếp theo tích hợp vào JapaneseSentence theo chế độ học, kiểm tra trạng thái khi đổi câu và khóa tra nghĩa trước nộp bài. Đề chuyên ngành cần tra theo yêu cầu, không tải toàn bộ kho từ khi mở trang. Giữ bản nháp, không cập nhật main, không Preview, không Production đến khi đủ điều kiện.

## Mục 4 — bản nháp tích hợp giao diện học (chưa phát hành)
- Tiếp tục tree ec102c7, base main d60a3cf. Chuyển JapaneseSentence mặc định sang segmentStudyJapaneseText; workbook vẫn dùng hàm riêng. Dùng một panel tra nghĩa, nhiều mục từ tham khảo, giữ link/lưu từ/biến thể chia từ, thứ tự ưu tiên chỉ là trình bày. Chặn panel cũ khi đổi câu/chế độ, thêm lookupEnabled chuẩn bị cho chế độ kiểm tra, không đổi ruby/audio.
- Những caller hiện tại ở ví dụ từ vựng, Kanji, ngữ pháp, flashcards, ví dụ cá nhân và ôn tập ví dụ cá nhân nhận cơ chế mới. Bổ sung JapaneseSentence ở mặt sau ReviewFlashcardExercise; tách nút lật thẻ khỏi vùng có nút tra nghĩa/phát âm; giữ điểm SM-2. Sửa keydown flashcard thường để không lật thẻ khi thao tác bàn phím trong nút con.
- Bổ sung 2 test UI dự kiến: nhiều nghĩa/priority và khóa lookup, giữ source ruby. Chưa chạy test/build độc lập; chưa nghiệm thu mobile. Chưa áp dụng vào quiz/exam/DenKen; tiếp tục gom bản nháp. Không commit, không ref update, không Preview/Production.

## Mục 4 — bản nháp kiểm tra JLPT (chưa phát hành)
- Người dùng loại trừ hoàn toàn 電験三種 và 電工二種; không chỉnh sửa app/denken, app/exam, components/exam hay dữ liệu module điện. Cập nhật AGENTS.md trong bản nháp.
- QuizReviewText giữ nguyên câu hỏi/lựa chọn trước khi chấm; sau khi chấm mở tra nghĩa qua JapaneseSentence. Tích hợp quiz từ vựng, grammar, kanji, ôn viết, ôn ghép (chỉ cặp đã ghép), bài tập ví dụ cá nhân; lựa chọn sau chấm là div, không lồng button. Giữ nguyên xử lý điểm, retry và SRS.
- Đọc hiểu N5–N2: giữ mặc định học có hỗ trợ; thêm tự kiểm tra khóa nghĩa và bản dịch cho tới lúc nộp/xem đáp án, vẫn giữ furigana/audio. Đổi chế độ/đổi dạng câu hỏi/làm lại đặt lại trạng thái liên quan. Không đổi dữ liệu, in, cách tính điểm.
- Thêm 2 test dự kiến (quiz và đọc hiểu); tổng 10 test mới trong bản nháp. Test/build độc lập NOT RUN; kiểm thực tế NOT RUN. Không commit/push/deploy/Preview. Tiếp theo kiểm tra diff, rà lỗi tích hợp và môi trường test/build; chỉ báo đủ điều kiện triển khai nếu thực sự đạt.

## Mục 4 — rà soát bản nháp trước phát hành
- Đối chiếu tree ed9c6a4 với main d60a3cf: 17 tệp thay đổi, không xóa, không sửa app/denken, app/exam, components/exam, lib/exam. Bổ sung tra cứu đáp án kana đứng riêng, vẫn không đoán chuỗi kana trong câu; loại reading tự suy không đúng dạng kana; tránh tạo mảng ký tự cả phần còn lại mỗi lần dò. Thêm 2 test dự kiến (tổng 12 mới).
- Môi trường cục bộ Node 22 và tsc có sẵn nhưng DNS github.com/registry.npmjs.org thất bại; không có checkout/dependencies. GitHub repo public có workflow kiểm thử nhưng chưa có đường kích hoạt an toàn không Auto Deploy trong tool hiện tại; không thay đổi cấu hình Vercel hay chạy CI qua nhánh chưa xác minh. Test/build NOT RUN. Không đủ điều kiện deploy. Giữ bản nháp, cần môi trường có thể checkout và npm ci, chạy test/tsc/build và nghiệm thu. Không commit/ref update/preview.

## Mục 4 — CI độc lập lần 1 (2026-11-30 JST)
- Tạo nhánh chatgpt/jlpt-lookup-validation, commit b021c75, chỉ nhánh này có vercel.json git.deploymentEnabled=false và workflow JLPT độc lập. Không đưa hai tệp CI riêng vào bản phát hành. Actions run 46429250464: npm ci và TypeScript PASS; 165/168 test PASS, 3 FAIL, build skipped. Vercel không có deployment từ SHA này, main d60a3cf giữ nguyên.
- Cả 3 lỗi do fixture dùng 一日 ngay trước Kanji 休 nhưng lại mong phân đoạn tự động không có offset; quy tắc an toàn hiện hành cố ý chặn. Sửa fixture dùng 一日だけ (ranh giới kana), giữ nguyên lõi và thêm test đối chứng 一日中 / 一日休む (không tự đoán) vs token có start (tra đúng). Tổng 169 test dự kiến; cần chạy lại CI và build, không báo PASS trước log. Giới hạn: tra cứu không có token sẽ bỏ qua một số cụm Kanji liền nhau dù thực tế là hai từ độc lập. Hai module điện không sửa.

## Mục 5 — học nâng cao, bản nháp 2026-11-30
- User duyệt đủ 5 tính năng và yêu cầu ưu tiên hạn mức miễn phí. Chỉ JLPT N5–N2; không sửa DenKen/Denkou, không DB migration, không API AI, không upload bản ghi. Sổ từ dùng favorite; điểm yếu dùng lịch sử thực (vocab timesWrong, kanji/grammar hay_sai), chỉ tải theo yêu cầu, ôn tối đa 20 mục/phiên. Shadowing/đóng vai dùng 430 hội thoại, âm thanh Web Speech và MediaRecorder cục bộ tối đa 60s/2MB; không chấm điểm phát âm giả. Đọc hiểu tính giờ dùng 88 bài hiện có; khóa hỗ trợ đến khi nộp/hết giờ; thời lượng tự chọn không giả là JLPT chính thức. Chưa kiểm thử thực tế micro trên iOS; không commit main hay deploy trước khi batch đạt CI và xác nhận phát hành.

## Mục 5 — kiểm thử độc lập và sửa test đa dòng (2026-11-30 JST)
- Production đã xác minh READY tại 72c3a49 (mục 4). Nhánh validation 8dc8af0 chạy GitHub Actions 46433700633: TypeScript PASS, 172/173 Vitest PASS, build skipped. Log xác nhận bản dịch đa dòng hiển thị sau nộp bài; test cũ so chuỗi JSON escape newline với văn bản gốc nên thất bại. Kiểm trực tiếp nội dung node lang=vi ở cả trước, sau nộp và làm lại; không bỏ kiểm thử hoặc nới tiêu chí.
- Checkpoint 415f5e9 sửa phân trang sổ từ 30 xuống 20 để mỗi phiên có thể ôn toàn bộ mục trên trang; chưa xác minh CI. Không thay nội dung bài học hoặc hai module điện.
- Chạy CI trên nhánh chatgpt/jlpt-lookup-validation có vercel.json git.deploymentEnabled=false. Chờ kết quả test/build mới; chưa kiểm thiết bị thật, quyền micro, giọng Nhật, lưu tiến độ. Không cập nhật main hay deploy.

## Mục 5 — tách chế độ đọc tính giờ khỏi bản in (2026-11-30 JST)
- CI b69f787 run 46434723597: TypeScript và workbook tests đã PASS theo job steps; build đang chạy lúc ghi. Phát hiện đường in A4 đáp án vẫn tồn tại khi làm bài tính giờ. Tách chế độ tính giờ thành màn hình riêng trong workbook, không mount portal in hoặc gợi ý luyện dịch khi ở chế độ này; trở lại luyện tập khôi phục A4. Thêm regression test kiểm portal và nút in, bắt đầu/navigating lại. Không coi đây là cơ chế chống gian lận bảo mật; bài tập tự học phía client.
- Kiểm lại TypeScript, Vitest và build trên checkpoint mới; chưa nghiệm thu iOS. Không cập nhật main, không Preview, không DB/module điện.

## Mục 5 — release gate (2026-11-30 JST)
- Checkpoint 08143499b3f5de663e72de6fbb3e10e031c9f91d: CI 46435149751 completed success; 174/174 Vitest, TypeScript, build 31/31 pages, 79113/79113 lookup positions, 2656/2656 targeted readings; zero missing/invalid/overlap/renderMismatch in full corpus. Physical iOS microphone, audio and interaction NOT RUN.
- Người dùng đã xác nhận phát hành Production một lần. Giữ nguyên mã runtime/test của checkpoint, bỏ hai file cấu hình chỉ dành cho nhánh validation. Không sửa DB hoặc hai module điện. Production READY phải xác minh sau cập nhật main.

## N5 — luyện viết từ vựng A4 và nhập đáp án (2026-11-30 JST)
- User duyệt N5 trước, bật/tắt độc lập từng cột từ Nhật/kana/nghĩa Việt; 2–5 ô viết, xem trước, A4 dọc (2–3) hoặc ngang (4–5), không cắt từ dài. Dùng đúng bài trong kho (20 từ tối đa, loại từ ẩn), không dùng danh sách giả. Nhập dạng chữ, kana, nghĩa Việt (tự đối chiếu), tổng kết và ôn lại từ sai. Kết quả trong phiên, không thay DB/API, không ảnh/nhận diện chữ viết. Chưa kiểm thử thiết bị/máy in. CI riêng tắt deploy; không thay main, không sửa module điện.

- Hậu kiểm logic: mặc định bài viết Nhật chỉ hiện nghĩa; cho bật gợi ý cách đọc, tự bỏ gợi ý nếu trùng đáp án (từ thuần kana). Chế độ cách đọc cũng không hiện mặt chữ khi giống đáp án. Thêm test tương tác chấm điểm/ôn riêng từ sai và test chống lộ đáp án.

- User yêu cầu không giới hạn 20 từ khi in một bài. Chế độ luyện viết cho chọn toàn bộ bài gốc theo lessonNo (mặc định bài gốc của từ đầu tiên ở bài app hiện tại), hoặc nhóm 20 từ theo app; nhóm riêng từ chưa có lessonNo, không bỏ sót. Phiếu in và luyện nhập cùng danh sách, bảng tự phân trang theo chiều cao, lặp header, giữ nguyên STT; thêm test 21 và 38 từ. Kiểm máy in/iOS thật NOT RUN.

- User ưu tiên bố trí gọn 1 trang A4. Thêm mặc định Gọn (ước tính chiều cao, dòng tối thiểu 6,2 mm, chữ 9,5 pt, lề 8 mm), tự chọn A4 dọc cho bài dài và ngang cho bài ít từ nhiều cột, cho đổi hướng giấy và chế độ Thoáng. Không hứa mọi bài vừa một trang vì từ dài có thể xuống dòng; luôn đủ từ và tự phân trang. Thêm test layout. Chưa kiểm bản in thực tế.

- CI 46439987662 lỗi TypeScript ở test union có mục không khai báo lessonNo. Thêm ràng buộc id chung cho generic sourceWritingGroups, giữ nguyên runtime, không loại từ chưa phân bài. Cần xác minh CI mới.

## N5–N2 — mở rộng luyện viết đồng bộ (2026-11-30 JST)
- CI 46440473512 của 8537311 PASS: 183/183 test, TypeScript, build 31/31. Mở rộng chung N5–N2 (chỉ kho current, không N1 hoặc hai module điện), giữ bài gốc nếu có metadata và cho chọn mọi bài app 20 từ, kể cả nhóm cuối chưa đủ 20; không gom cả kho thiếu metadata vào một phiếu khổng lồ. Không sửa dữ liệu. Thêm kiểm thử chọn bài/level và kiểm in PDF trên Chromium với dữ liệu fixture 21/38/55 từ; chưa kiểm máy in/iPhone thật. Không deploy trước gate.

- CI 46441541011: TypeScript PASS, 185/185 Vitest PASS; Chrome 21/3 và 38/3 in 1 trang, 21/5 tràn 2 trang, 55 chưa chạy, build skipped. Tăng vùng dự phòng chiều cao (34 mm ngang/26 mm dọc), chuẩn hóa line-height. Không hạ chiều cao tối thiểu 6,2 mm. Bắt buộc pdfinfo/pdftotext và kiểm đúng một marker mỗi dòng, cài công cụ PDF/font trong CI riêng. Chờ CI mới, không deploy.

## Phát hành luyện viết N5–N2 (2026-11-30 JST)
- CI 46442136341 tại 62434c6 completed success: TypeScript, 185/185 Vitest, build 31/31. Chromium PDF A4 21 từ/3 cột=1 trang, 38/3=1, 21/5=1, 55/3=2; tất cả marker từng dòng xuất hiện đúng một lần. Fixture, không phải kiểm từng bài thực tế; chưa nghiệm thu iPhone/máy in thật.
- Người dùng xác nhận một lần triển khai Production. Giữ nguyên runtime/test của checkpoint, bỏ cấu hình CI-only (vercel.json và workflow riêng) khỏi bản phát hành. Không thay DB/module điện. Xác minh READY sau cập nhật main; không Preview.

## 2026-12-01 JST — phiếu 20 từ chữ lớn, giãn đầy A4
- Thêm nút in đúng bài đang học (tối đa 20 từ) và giữ nút cả bài gốc. Bài gốc có thể chọn từng phần 20 từ, phần cuối giữ đủ, số thứ tự nối tiếp, không đổi phiên luyện nhập toàn bài. Mặc định tự giãn khi <=20: tăng dòng và cỡ chữ, chữ Nhật lớn hơn, cho chọn Gọn/Thoáng/Giãn đầy. Không cắt từ dài; có thể sang trang khi nội dung vượt chỗ. Thêm test nhóm 52 từ và Chromium 20/12 từ. Không đổi DB, module điện, N1. Chưa kiểm CI/máy in thực tế, không deploy trước xác nhận.

- Release gate: CI 46538340718 completed success at 5bffca3, 187/187 tests, TypeScript, build 31/31; 7 Chromium fixture cases passed with every row marker exactly once, including 20/3, 20/5 and 12/3 large-font one-page A4. User approved Production. Release excludes CI-only config, retains tested runtime/tests. Physical printer/iPhone not tested. Verify READY after main update.

## 2026-12-01 JST — Ôn lại nền tảng tiếng Nhật (IN PROGRESS)
- User duyệt thiết kế riêng, dùng để củng cố không gắn nhãn mất gốc. Thêm route /foundations, link home/menu nội dung, 16 chủ đề biên soạn mới, quy tắc, ví dụ, lưu ý, giọng máy có giới hạn, bài tập, chấm và in bài A4; kiểm tra nhanh phân biệt câu bỏ qua và câu sai. Tham khảo TUFS, OJAD và Japan Foundation, không lấy nội dung ZIP. Cần kiểm định nội dung, thêm phiếu viết Kanji từ kho hiện hữu và kiểm thử UI/PDF/build trước release. Không DB, không sửa module điện, không Preview.

- Phiếu Kanji tích hợp đúng bài hiện tại (10 chữ theo app), 4/5/6 chữ mỗi trang, 6/8 ô, 0–3 ô tô mờ, ẩn/hiện thông tin. Nạp 2 truy vấn chỉ khi mở phiếu, không ghi DB; chỉ hiện reading/word có trạng thái ok, không bịa âm; font tô không phải nét viết. Bổ sung kiểm thử cấu trúc, phân trang và Chromium. Sửa chú thích 切符 và 休む; phân biệt 連濁 với bán đục. Chưa chạy CI; không deploy.

- CI 46554232913 PASS 193/193, build 32/32; Kanji 10 chữ chia 4/5/6 đạt 3/2/2 trang, bản in từ vựng không hồi quy. User xác nhận phiếu Kanji ở đúng bài Kanji như từ vựng. Bổ sung 10 chữ ưu tiên 1 trang, ô viết vuông, nhãn nhóm tránh nhầm số trang vật lý. Rà soát phát âm bằng TUFS, OJAD, quốc danh theo trả lời Chính phủ Nhật 2009; sửa liên kết và cách hỏi tự động từ, thêm 3 bài vô thanh hóa, cách đọc cố định, cặp tự/tha. Không dùng TTS so sánh trọng âm; nghe tại OJAD. Chờ CI mới; chưa kiểm định độc lập toàn bộ ví dụ hoặc thiết bị thật.

- CI 46554826949 @139d207 PASS: 193/193, build 32/32; Kanji 10 chữ in 1 trang, 4/5/6 in 3/2/2 trang; kiểm regression vocabulary. Kiểm nguồn TUFS (mora, nasal, sokuon, rendaku, devoicing), OJAD, Irodori, Marugoto, trả lời Chính phủ 2009 và chính BOJ về 日本銀行. Sửa kana katakana, dịch trạng thái, câu hỏi tự/tha và thêm 2 câu áp dụng mỗi chủ đề (19 bài/76 câu). Bổ sung test đáp án in ẩn/hiện, diagnostic coverage và marker Kanji đúng một lần. Chưa kiểm thủ công máy in, toàn bộ Kanji thực tế hoặc phát âm người dùng; cần xác minh CI mới trước release.

- Release 2026-12-01 JST: user xác nhận triển khai một lần. CI 46556502757 @520aac4 PASS 195/195, TypeScript, build 32/32, Chromium Kanji 10 chữ 1 trang, 4/5/6 đạt 3/2/2 trang, regression từ vựng PASS. Phạm vi 19 chủ đề/88 ví dụ/76 câu, kiểm tra nhanh 19 câu; giữ nguyên database và module điện. Release bỏ workflow riêng và vercel.json CI-only; runtime/tests giữ nguyên cây đã kiểm thử. Chưa nghiệm thu thiết bị thật hoặc chuyên gia độc lập. Hậu kiểm Production sau update main.

## 2026-12-01 JST — mở rộng Ôn lại nền tảng (đợt 2)
- User yêu cầu phát triển tiếp. Giữ 19 chủ đề hiện hành, thêm 12 chủ đề: khả năng, bị động, sai khiến, thể て theo ngữ cảnh, điều kiện, は/が, thời hạn, bổ nghĩa danh từ, nối câu, cho/nhận, điện thoại và báo cáo. Tổng 31 bài, 124 câu. Ví dụ tự soạn, tham khảo Irodori/TUFS; chưa kiểm định độc lập. Giữ trạng thái kiểm tra khi xem bài gợi ý rồi quay lại. Bổ sung test số lượng và bản in bài điện thoại có đáp án. Không sửa DB/module điện; tắt Preview, CI riêng trước phát hành.

- CI 46560898173 @7533f7a PASS 195/195, build 32/32, in điện thoại và regression Kanji/từ vựng PASS. Thêm 5 bài về khẩu hình, 四つ仮名, Katakana, ghép On/Kun, biến âm trợ số từ. Nguồn TUFS và 現代仮名遣い của 文化庁 cho chính tả. Tổng 36 bài/144 câu. Thêm 10 cặp luyện nghe (ngẫu nhiên một âm, chỉ chấm khi phát xong, không thu âm, không lưu server), phân biệt rõ TTS với giọng người thật. Test data/logic; cần CI mới và kiểm thật audio/mobile. Không deploy.

- Rà soát nguồn trực tiếp TUFS về âm つ/し/ら/ふ, điều kiện, khả năng, は, trợ số từ; đối chiếu 文化庁 về ぢ/づ và Kotobank (từ điển) về 重箱/湯桶. Gắn nguồn trực tiếp theo chủ đề thay liên kết chung. Luyện nghe: thêm nút dừng, bỏ callback âm thanh cũ trước cancel, không cho chọn khi chưa phát xong; test UI mô phỏng không có giọng Nhật, lỗi, dừng, callback cũ, nghe chậm, chấm đúng, chuyển câu, thoát; kiểm giữ trạng thái diagnostic. Radio cùng câu có name riêng. Chưa nghe thực tế trên iOS/Android, chưa chuyên gia kiểm toàn bộ 165 ví dụ. CI riêng; không deploy.

- Release đợt 2 (2026-12-01 JST): user xác nhận OK triển khai. CI 46567046746 @4c211bd PASS 199/199, TypeScript, build 32/32, regression in A4 Kanji/từ vựng và bài nền tảng PASS. CI trước 46566984496 fail do cách so sánh text điểm trong test, đã sửa assertion. Tổng 36 chủ đề/165 ví dụ/144 câu, 36 câu diagnostic, 10 cặp nghe; kiểm tương tác bằng mô phỏng speech. Chưa kiểm giọng thật và thiết bị thật, chưa chuyên gia độc lập. Không sửa DB/module điện. Bỏ vercel.json và workflow tạm; giữ chính xác cây runtime/test đã kiểm định. Hậu kiểm Production sau push main duy nhất.

## 2026-12-01 JST — ưu tiên phiếu Kanji số thứ tự nét
- User hoãn các mục mở rộng khác, yêu cầu chữ mẫu có số nét và màu, ô tô mờ có số nét mờ. Dùng KanjiVG pin r20260714 đã có trong app; fetch trình duyệt khi mở phiếu, giới hạn 5 đồng thời, cache 120 chữ, timeout 12s, không ghi DB. Kiểm ID/định dạng SVG, không tự tạo số/vị trí; nếu lỗi hiển thị font và cảnh báo, cho tải lại. Nét màu đậm, số tương ứng màu, ô tô xám, số xám; có bật tắt màu/số riêng. Ghi attribution CC BY-SA 3.0 mỗi trang. Tăng chữ mẫu, giữ ô trống và 4/5/6/10 chữ/trang. 5 SVG gốc thật KanjiVG làm fixture (kể cả 鬱 29 nét); test parser, màu, số, fallback, fetch, print regression. Chưa chạy CI và chưa kiểm máy in thực tế. Không sửa phần khác, không Preview/deploy.

- Kiểm trực tiếp 5 SVG nguồn: 日 4, 月 4, 漢 13, 語 14, 鬱 29 nét; đầy đủ số và vị trí số. Giảm ô mẫu chế độ 6 chữ xuống 18mm để dành đủ chỗ trên A4, 4/5 chữ giữ 23mm; kiểm lại CI.

- CI 46573608256 @0538b76: TypeScript PASS, 205/205 test PASS; PDF 4/5 chữ PASS nhưng 6 chữ tràn (3 trang thay vì 2), chưa chạy build. Giảm padding hàng, khoảng cách, chiều cao ô viết từ 17 xuống 16mm và dòng thông tin riêng chế độ 6 chữ; giữ mẫu 18mm, không giảm số nét/hàng. Kiểm lại tất cả chế độ; không deploy.

- CI 46574061600 @a3a422a PASS 205/205, TypeScript, build 32/32; 10 chữ trên 1 A4, 4/5/6 chữ chia 3/2/2 trang cho 10 chữ, Kanji dày 29 nét đen trắng và phiếu từ vựng PASS. User yêu cầu mặc định 10 chữ/trang: đổi perPage 5→10, cập nhật kiểm thử mặc định và giữ 4/5/6 tùy chọn. Chờ CI bản mới nhất, không deploy. Chưa nghiệm thu máy in thật hoặc tất cả bài dài.

- Release phiếu Kanji (2026-12-01 JST): user xác nhận OK triển khai, yêu cầu hạn chế ngắt quãng và không yêu cầu xác nhận nhiều lần. CI 46574458480 @ee008db PASS 205/205, TypeScript, build 32/32; PDF 10 chữ 1 A4, 4/5/6 chia 3/2/2 trang cho 10 chữ, dense mono và regression từ vựng PASS. Mặc định 10 chữ, 8 ô, 2 tô mờ, màu và số nét. Bỏ vercel.json và workflow CI-only, giữ cây runtime/test đã kiểm thử. Chưa kiểm máy in thật và mọi bài Kanji; không thay đổi DB/module khác. Hậu kiểm sau push main duy nhất. Quy trình sau này gom bước sửa/kiểm thử/hậu kiểm trong một lượt khi khả thi, chỉ xin duyệt khi phát hành mới chưa được duyệt hoặc có quyết định quan trọng.

## 2026-12-01 JST — nâng cao nền tảng đợt 3
- User tiếp tục các mục chưa làm sau phiếu Kanji, yêu cầu hạn chế xác nhận giữa chừng. Ưu tiên 2 mục: bảng chia động từ tương tác 52 động từ gắn nhóm rõ ràng, 18 dạng có ngoại lệ, quiz nhập kana/Kanji; kho 60 cặp tự/tha, 120 câu đối chiếu, tìm kiếm, nghe, quiz chọn dạng quá khứ và xem câu đối chiếu. Biên soạn riêng, tham khảo TUFS về nhóm/khả năng và tự/tha, không sao chép giáo trình. Không infer nhóm từ đuôi る. Dạng ある chỉ hiện các thể hữu dụng; bảng hình thái không khẳng định mọi dạng tự nhiên về ngữ nghĩa. Chưa kiểm chuyên gia độc lập, chưa test thiết bị. Không DB/API trả phí, không sửa phiếu Kanji/module điện. Tiếp theo từ dễ nhầm, tượng thanh, hội thoại, ôn tập lỗi; gom một batch, CI riêng, không deploy.

- Bổ sung 8 chủ đề (4 phân biệt gần nghĩa, 2 tượng thanh/tượng hình, 2 phó từ), 44 bài/176 câu. 5 hội thoại tình huống gốc (bệnh viện, hành chính, mua sắm, công ty, điện thoại), xem/đóng vai A/B, ẩn câu mẫu, kana/VI, TTS. Không chấm phát âm. Thêm ôn lỗi cho bài lý thuyết, chia thể, tự/tha: lưu tối đa 5000 mục trên browser theo user ID auth, không ghi input thô hoặc Supabase; khi chưa đăng nhập/không lưu được chỉ phiên, không đồng bộ thiết bị. Sai thực sự mới ghi, bỏ trống không tính, đúng lại bỏ pending. Sửa biến thể mệnh lệnh する→せよ. Test unit dữ liệu, chia thể, review; cần kiểm UI/CI. Không deploy.

- CI đầu phát hiện TS speech rate 0.9 ngoài kiểu và side suy thành string; sửa rate=1, annotate auto|trans. Thêm 40 cặp tự/tha có 80 câu đối chiếu (tổng 100 cặp/200 câu), sửa tìm kiếm giữ dakuten kana. Tích hợp diagnostic vào ôn lỗi; tái tạo câu luyện từ ID và dữ liệu hiện tại (không dùng đáp án lưu cũ), có lượt tối đa 10 câu sai, không hiện đáp án trước chấm, đúng lại gỡ pending. Thêm 4 test UI mô phỏng chia thể, cặp từ, đóng vai, ôn đúng câu sai, và test logic. Chưa nghiệm thu thiết bị thật; chờ CI mới. Không deploy.

- Bổ sung bảo vệ đổi tài khoản: remount toàn bộ màn luyện khi auth user thay đổi, tránh dùng lại bài đang làm của tài khoản cũ; dữ liệu localStorage cách ly theo user ID, logout chỉ giữ phiên mới. Test mô phỏng A→B→logout→A, không ghi chéo và unsubscribe. Không thêm request/database. CI cuối; chưa deploy.

- CI 46577084644 @0996fce PASS 220/220, TS, build 32/32 và PDF regression. User tiếp tục 3 mục còn lại. Bổ sung 24 bài sắp xếp/tự tạo câu (6 mỗi mức N5–N2, mức ước lượng, nhiều thứ tự mẫu; tự viết khác mẫu không tự chấm sai), 6 ví dụ trọng âm Tokyo đối chiếu trực tiếp TUFS https://www.coelang.tufs.ac.jp/mt/ja/pmod/practical/01-08-01.php, sơ đồ H/L có trợ từ, quiz nhận dạng, liên kết TUFS/OJAD nghe thật, không dùng TTS giả lập. Ôn lỗi tích hợp 2 công cụ. In tổng hợp 9 nhóm (4 lý thuyết, 5 công cụ), chọn nhóm, đáp án tùy chọn, in client-side; không tải PDF lên server. Test data/print/review và PDF Chromium. Chưa kiểm thiết bị/máy in thật, chưa chuyên gia xác nhận toàn bộ câu tự soạn. Không Preview/deploy.

- Thêm 3 test UI sắp xếp/chuyển mức/tự viết, trọng âm bật trợ từ và chấm, chọn nhóm in. Khi câu sắp xếp khác thứ tự mẫu cũng tự đánh giá, không ghi sai tự động vì tiếng Nhật linh hoạt. In thử toàn bộ 9 nhóm và bản chọn 3 nhóm; CI cuối. Không deploy.

- CI 46579249273 @c6071c2: TypeScript, 228/228 PASS, Kanji 4/5/6/10, dense mono, bài nền tảng và giáo trình 3 nhóm 8 trang PASS; full book FAIL tại chuỗi trích PDF `100. 重なる`. HTML test đã có tiêu đề cặp 100, chưa biết do trích xuất khoảng trắng hay thiếu nội dung thực. Tăng kiểm PDF: chuẩn hóa khoảng trắng Unicode/NFKC, kiểm cả pdftotext thường và -layout, xác minh đủ 100 tiêu đề có số thứ tự và hai từ, giữ kiểm đúng một lần marker Kanji; thêm chẩn đoán trích text nếu fail, không bỏ qua lỗi. Chưa release. Đối chiếu lại 6 mẫu accent trực tiếp TUFS, xác nhận cả 6 điểm hạ đúng.

- Release đợt 3 (2026-12-01 JST): user xác nhận OK phát hành chung 9 hạng mục. CI 46580933764 @a0a7346 PASS 228/228, TypeScript, build 32/32; giáo trình 3 nhóm 8 trang, toàn bộ 9 nhóm 125 trang A4 (106 marker, đủ 100 tiêu đề cặp tự/tha), Kanji và từ vựng PASS. Tổng 44 chủ đề/198 ví dụ/176 câu, 52 động từ, 100 cặp/200 câu, 5 hội thoại/38 lượt, 24 bài tạo câu và 6 mẫu trọng âm. Ôn lỗi lưu trình duyệt theo tài khoản, không đồng bộ thiết bị. Chưa nghiệm thu máy in/thiết bị thật hoặc chuyên gia ngôn ngữ độc lập. Không sửa DB/module điện. Bỏ workflow CI-only và vercel.json, giữ nguyên các blob runtime/test đã kiểm định; hậu kiểm sau push main duy nhất.

## 2026-12-01 JST — trọng âm từ vựng và ngữ pháp đối chiếu
- User duyệt 7 mục; ưu tiên accent bậc thang, trợ từ/phó từ, ngữ pháp gần nghĩa, biến âm, bài tập/ôn lỗi/in A4. Kiểm nguồn gốc Kanjium README và LICENSE CC BY-SA 4.0, pin commit 9ebca4589565c696e7c39e089e2e928ad65f678c, blob adb79f07c7bfd86be1dfa0eba6b9b182c232c1d0. Đọc trực tiếp 124137 dòng TSV, kiểm format, 16116 dòng reading trống (dùng expression chỉ nếu là kana hợp lệ), 17212 có dấu phẩy biến thể, giữ tag loại từ. Chia 64 shard tĩnh để tải theo nhu cầu, giữ mọi dòng và attribution; không dùng AI/API, không DB. Không phát hành trước kiểm dữ liệu và CI. Không sửa module điện.

- Gắn accent bậc thang vào chi tiết từ, mặt sau flashcard/ôn lật thẻ, danh sách (bật tùy chọn 40 từ/trang), đáp án luyện nhập và phiếu A4 (chỉ khi hiện kana). Khớp chính xác chữ NFC và reading kana, bỏ nhãn ① cuối, không fallback homophone/dictionaryForm khác; hiển thị mọi biến thể kèm tag; không suy ra từ thiếu. Tải shard tĩnh theo nhu cầu tối đa 4 đồng thời, cache promise, timeout, retry; không truy vấn DB. Sơ đồ cho trợ từ minh họa が/を/に/で không khẳng định accent của cụm thực tế, không chấm TTS. Kiểm 124137 dòng/64 shard, các từ mẫu, mora, fallback, partial error. Cần tiếp tục Kanji, kiểm coverage và nội dung đối chiếu; CI riêng không Preview.

- Bổ sung 28 bài đối chiếu mới (112 câu hỏi), tổng 72 chủ đề/288 câu; phân nhóm trợ từ, phó từ, ngữ pháp gần nghĩa và phát âm, mức N5–N2 ước lượng. Bài で・が được tách rõ chức năng, ví dụ và lỗi; không kết luận から/ので hoặc に/へ loại trừ tuyệt đối. Đối chiếu tài liệu TUFS về cách, phụ, nối trợ từ, lý do và suy đoán; ví dụ/quiz tự biên soạn; nguồn chung JF cho các phần còn lại, chưa chuyên gia độc lập. Tái sử dụng ôn lỗi, diagnostic, in từng bài và giáo trình. Từ ghép Kanji có mục opt-in 30 từ/trang (không gán accent cho âm On/Kun riêng). Thêm PDF fixture in accent từ nguồn thật. Không sửa dữ liệu gốc, module điện, không deploy.

- CI 46586206332 và 46587149456: TypeScript PASS, kiểm toàn bộ TSV timeout do 248274 assertion nhỏ; thay bằng vòng kiểm tất cả dòng + throw có ngữ cảnh, giới hạn 20s; không bỏ kiểm. Đối chiếu read-only jp_vocab (chỉ nội dung từ, không dữ liệu cá nhân), loại N2 legacy: N5 612/835, N4 710/916, N3 693/847, N2 1029/1213 khớp chữ/kana trực tiếp, tổng 3044/3811; 1 dòng nguồn reading không hợp lệ, 1 vị trí accent vượt mora bị loại. Bổ sung 146 alias thủ công theo đúng chữ/kana/nghĩa Việt của mục hiện hành, ghi rõ cách viết đối chiếu, không fallback đồng âm; kiểm mỗi alias tồn tại nguồn. Chưa xác nhận độc lập mọi nghĩa, không suy accent する/な/cụm dài. Gắn category/level cho các bài nền cũ liên quan, kiểm UI bật tắt/không fetch trước yêu cầu/ẩn đáp án in. Không sửa DB, không deploy.

- Tiếp quản BT nihon4: phân biệt lỗi tải shard với từ thực sự không khớp ở danh sách từ vựng và từ ghép Kanji; truyền nghĩa Việt cho alias có ràng buộc nghĩa ở Kanji. Khi in accent, không in bản thiếu shard; cho thử lại hoặc tắt accent. Thêm regression test trạng thái lỗi và alias. Chưa xác minh CI/build/PDF của checkpoint này, chưa đo lại coverage sau 146 alias, chưa kiểm thiết bị thật. Không sửa main, DB/module điện hoặc deploy.

- Khôi phục mốc BT nihon4 báo cáo 3193/3811 (83,8%) mục từ N5–N2, không Tango N3; chưa chạy lại phép đo độc lập, không báo đây là kết quả mới. Rà 28 bài đối chiếu, sửa 12 câu N2 ở particle-complex, contrast-simultaneous, contrast-expectation thành câu ngữ cảnh với phương án nhiễu cùng loại; làm rõ ことにする dạng không quá khứ, そうだ với tính từ な, cách đọc ngày và số người, ví dụ bị động. Sắp lại tĩnh 112 đáp án đúng (38/37/37), không đổi ID/câu index, kiểm ánh xạ trong lúc chỉnh và thêm regression test phân bố. Đối chiếu trực tiếp TUFS 053,026,095,081,076,094. Chưa chạy lại CI/build/PDF, chưa nghiệm thu thiết bị/chuyên gia. Không ghi DB, không sửa module điện/main, không deploy.

- Independent regression at d78dd56: fetched all 64 TSV files, checked 124137 source rows (31027/31135/31166/30809 across four 16-file batches), 0 malformed/incorrect shard, 1 invalid reading and 1 out-of-range accent safely excluded, all 146 sense-guarded aliases have a valid matching source row. Not a new coverage or language-sense audit. Checked workflow invokes typecheck/workbook/PDF/build, verified branch vercel.json disables Git deployments. GitHub connector cannot list push-triggered runs by SHA (only PR runs); public Actions URL and local network also unavailable. No current CI/build/PDF PASS claim. Strengthen combined book PDF markers to cover all 28 new comparison lesson headings, plus static markup regression for exactly-once heading and hidden answers. No changes to DB, production or electrical modules.

- 2026-12-01 JST: user explicitly requested release to app despite latest CI result unavailable. Static source regression verified 64/64 shards and 146/146 aliases, not an end-to-end/build PASS. Release candidate removes branch-only GitHub workflow and deployment-disable config, retains tested/inspected runtime content; one main push only, no Preview, DB writes or electrical module changes. Production status must be checked separately.

## 2026-12-01 JST — học sâu, 214 bộ thủ và viết tay
- User báo nội dung nền tảng sơ sài, muốn cặp tự/tha thật sự đối chiếu, 214 bộ thủ + in, viết cảm ứng trên iPhone/iPad mọi phần tiếng Nhật. Bổ sung 100 cặp cùng đối tượng và cùng thì, giữ ví dụ tình huống cũ; 214 bộ theo Unicode Khang Hy, nghĩa học tập Việt tự biên soạn, biến thể Nhật phổ biến, chưa thẩm định tên/ý nghĩa từng bộ. In 10 bộ/trang, tải KanjiVG theo yêu cầu, thiếu nét dùng font minh bạch. InkPad pointer events, ngón tay/bút/chuột, hoàn tác/xóa, không lưu server, không OCR; chấm text dùng nhập tay hệ thống Scribble nếu thiết bị hỗ trợ. Tích hợp Kanji, bộ thủ, từ vựng, chia động từ, tự tạo câu, ôn lỗi, quiz nhập đáp án. Chưa phủ hết đọc hiểu/hội thoại và các ô riêng, chưa mở rộng nội dung toàn bộ chuyên đề còn lại, chưa kiểm thiết bị thật/typecheck/build/PDF. Giữ trên nhánh riêng, vercel.json tắt deploy, không đụng module điện/DB.

- Nối bảng viết tay vào tự luận đọc hiểu chung N5–N2, luyện dịch hai chiều và đóng vai nền tảng. Không tự chấm nét hoặc OCR; chưa phủ mọi đường dẫn Kanji/quiz riêng và chưa kiểm iPhone/iPad. Hậu kiểm cấu trúc 100 cặp/214 bộ, thêm test chuẩn hóa tọa độ và giữ trang cuối. Các hạng mục nội dung khác (hội thoại, chia thể, trợ từ/phó từ, phát âm, sắp câu, kiểm tra) cần mở rộng sâu theo đợt tiếp, không coi đã hoàn thiện vì có menu.

- Đợt nâng chiều sâu 2: thêm hướng dẫn 18 thể (công thức, chức năng, câu mẫu Nhật/kana/Việt và phân biệt lỗi thường gặp) vào bảng chia 52 động từ và giáo trình in; ví dụ dùng để minh họa thể, không tự ghép tùy tiện với mọi động từ. Tăng luyện tạo câu 24→48 (12 mỗi N5–N2), 24 câu mới theo tình huống, tách cụm sau chấm, chọn số câu; giữ ID cũ. Đối chiếu hướng dẫn TUFS, tự biên soạn; thêm test coverage và sửa thuật toán tránh xáo cụm trùng đáp án đã biết. Chưa chạy test/build/PDF; chưa kiểm thiết bị. Không deploy.

- Nâng chiều sâu đợt 3: 7 hội thoại mới (42 lượt), tổng 12 tình huống; nghe toàn đoạn và dừng. 20 cặp nghe bổ sung, tổng 30; vẫn giọng máy trên thiết bị, không kiểm định phát âm. 11 mẫu accent đơn nhất đối chiếu trực tiếp TSV Kanjium (雨/飴/橋/端/紙/神/髪/雲/蜘蛛/山/川), tổng 17 mẫu; không thêm 心 vì có hai biến thể; nhóm đồng âm đối chiếu có trợ từ, không giả định mọi đồng âm khác accent. 4 chuyên đề ứng dụng mới (16 câu, 16 ví dụ) về まで/までに, さえ/まで/こそ, もう/まだ/やっと/とうとう, あえて/あらかじめ/かえって/むしろ; tổng 76 bài/304 câu. Tham khảo TUFS 053/095 và Irodori Japan Foundation về chủ đề giao tiếp; nội dung tự biên soạn. Chưa xác nhận độc lập mọi sắc thái từ, chưa chạy CI/build/PDF/iPhone/iPad. Không deploy, không sửa DB hoặc module điện.

- User explicitly requested production release of completed work before stroke audit. Branch ahead 3, behind 0; one main push, no Preview. Latest full CI and real-device acceptance not verified. Keep subsequent stroke fixes and handwriting enhancements separate until checked.

- Release cbb9f3b: Vercel Production dpl_SZHoCKFYuAZpf4EWtaxZnNoq5hV3 READY, aliases include jp-goo.vercel.app. Read-only jp_kanji: 1,154 rows N5 98/N4 208/N3 393/N2 455, 1,136 distinct glyphs; all 1,136 canonical filenames in pinned KanjiVG index (commit d95a97627fd9fe5b2c8d06ca81e38149609c0c1e). Checked 12 actual SVGs; all matched path/label counts and accepted syntax. 211/214 original radical shapes indexed; 戶/辵/靑 not present, no fabricated substitutions. Root issue identified in code: runtime CDN only and printing allowed after partial failures. Added build-time static exact-source snapshot, local/CDN/raw fallback, explicit missing/pending checks and consent before incomplete print, radical print gate, stroke-count comparison in touch practice (not shape recognition). Archive fetch blocked in chat runtime, generator not executed here; need real build log KANJI_STROKES_SNAPSHOT and physical-device print test. Do not claim 1,136 diagrams parsed yet. No DB writes, no electrical module changes. Keep later enhancements on validation branch with Vercel Git deploy disabled.

- Tiếp tục viết tay: thêm StrokeTutor học lần lượt từng nét theo đường nguồn (nét hiện tại, trước/sau, toàn bộ), đếm số nét nhưng không tự chấm hình dạng. Bảng nháp không mất nét chỉ vì đóng/mở. Xác minh 3 SVG dạng Nhật 戸(4)/辶(4)/青(8) từ KanjiVG, cho chọn rõ dạng Nhật hoặc bộ cổ, giữ ID/bộ gốc và số nét đúng cho dạng in. Mặc định luyện dạng Nhật đối với 3 bộ cổ không có file; không dùng đường nét thay thế trong cùng glyph. Kho tĩnh dự kiến 1258 mặt chữ (gồm Kanji và bộ thủ/dạng Nhật). Chưa chạy build và thiết bị thật.

- User asked to fix printing after releasing earlier batch. Release the stroke fix and guided writing together in one further production push; no Preview. Actual full source snapshot and device print verification still require deployment build logs and physical-device testing.

- Production 48a2590 READY, actual Vercel logs: 247/247 tests in 26 files, TypeScript and 32/32 static pages pass. Snapshot 1257/1258 (4,735,155 bytes); only 掛 failed parser because third path starts with legal relative moveto `m`, not uppercase `M`. Accept both while retaining whitelist and identity/label checks. Added original exact source fixture and 11-path/label regression, negative test for invalid leading `l`. Independently checked all 11 path strings match corrected whitelist; full rebuild still unverified.

- Added all-214 radical recognition exercises in both directions (10 random questions per round, retry wrong, filtered pool), 34 common radical lessons with 68 original word examples and position notes; distinguish 阝 left/right, 肉(月) vs 月, and radical shape vs meaning. InkPad redo for undone strokes, resets redo when a new stroke is drawn. New tests for quiz coverage and distinct options; no OCR. Examples curated, not an independent dictionary audit. No device or CI verification of this new batch yet.

- Combined verified 掛 parser fix and radical practice/ink redo into a single follow-up production release, no Preview. New build results still need actual logs.

- Vercel f3c3b14 ERROR; 235 tests passed but 3 suites failed to load because of an extra JSX closing brace after </details> in RadicalQuiz. Previous 48a2590 remains READY. Removed stray brace without bypassing tests. Read-only snapshot of reviewed jp_kanji N5–N2, 171 radical IDs with 389 examples (max 3/ID), retaining original DB radical labels and meanings. Ambiguous 阝 excluded; 月 not inferred as 肉. 34 original lessons retained. Rare radicals without reliable examples explicitly marked; no claim of 214/214 usage examples or independent classification audit. Kanji Alive link supplied as reference. No DB writes, no electrical modules. Re-release only once with both changes, no Preview.

- Production 06a5bfb READY, 250 tests, TypeScript, 32 pages, 1258/1258 snapshot. Added 214 Japanese base names, 106 variant names from Kanji Alive CC BY 4.0 (321 exact joined rows; one orphan ⺍ omitted rather than guessed). 73 Unicode radical-stroke glyph examples for 43 missing IDs, exact first radical number and KanjiVG canonical filename checked. 牙/鼎/龠 base-only in chosen intersection; no JLPT assignment. Added search by kana/romaji, Japanese names in print and source license. New changes not yet built/deployed.

- InkPad: larger square writing area (up to 720px on desktop/tablet), optional guides and three stroke widths without clearing ink; processes coalesced pointer samples when supported to reduce gaps, retains point cap and pen-only option. Device behavior and new tests not yet verified. No OCR or scoring claim.

- User explicitly requested release of completed radical reference and ink controls. One production push, no Preview; new tests and iPad behavior still require verification.

- Production 4c32400 READY, 251/251 tests, snapshot 1258/1258. New recall practice for Kanji selected lesson, radical filtered list, vocabulary selected lesson: blank ink pad, meaning, optional reading, no answer/stroke-count hint until reveal; freeze ink for comparison, explicit self-assessment and retry wrong, skip recorded as wrong, random or source order. No OCR or DB persistence. Exact glyph masked from cue; source meaning can still be ambiguous, learner judges. Added pure and UI regression tests; not run yet. Keep on no-preview branch until approved.

- User reported entering old theory lessons rather than full workshops (confirmed in browser tabs). Added prominent full-library cards, direct links from Home/Kanji/Grammar, and old theory lessons; query sections allow only radicals/pair-workshop and use Suspense. Experimental local single-character template rank after answer reveal, max 24 distinct candidate glyphs in round, samples validated KanjiVG SVG geometry, normalizes and compares spatial distance, stroke count/order; never auto-grades, no probability or full OCR, ink never transmitted. Single-kanji vocabulary eligible; multi-character words not. Added pure tests. No deploy, no test execution/device validation yet.

- User authorized release of recall writing, experimental local matching and direct workshop navigation. One main push, no Preview. New tests run in production prebuild; do not claim passed before checking logs. Real iPad verification still pending.

- Production 235ae58 ERROR: 253/255 tests passed. Diagnostic UI test lacked Next search params provider, so use optional chaining and default null. Handwriting result correctly rendered 1/2 and 犬 as the wrong item; assertion incorrectly searched serialized JSX fragments instead of joined visible text. Corrected the test to assert the actual heading and wrong item, retaining retry checks. No production alias change on failed build. Retry one production release with both fixes.

- User requested 01 · Phát âm và biến âm only, all 13 lessons, then publish for review. 79 explanation sections, 126 authored additional example rows before dedup, 27 side-by-side comparisons, 39 guided steps, 52 new questions (104 sound questions; 356 total). Preserve original IDs and original four question indexes; other 63 lessons unchanged. Expanded lesson and book print, inline existing verified Tokyo diagrams. Reference TUFS, OJAD, Agency for Cultural Affairs, Irodori. No claim of native audio for each original example or automatic pronunciation grading. Pending build/physical print verification.

- Scope verification: exactly 13 sound topics, 188 examples (126 new), 104 questions; static checks validate options, source IDs and counts. User explicitly authorized publishing this group only. Separate quality-audit branch is not included. No Preview. Production test and build logs required before declaring READY.

- Pronunciation lab: 46 standard kana in hiragana/katakana with original front-face SVG mouth pose sequences, consonant/vowel stage controls, six side-by-side comparisons, five-vowel visual quiz, contextual ん guidance, device TTS and TUFS references. Animation is schematic and independent of audio, not real video or synchronized lip motion, no grading speech. Inline in mora/consonants, direct mouth entry, A4 alphabet and 11 static diagrams. Tests added; no Preview. User asked to try implementation in app.

- Added interpolated SVG mouth motion using local animation frames, reduced-motion fallback, and combined play/listen button (explicit independent timings). Static print uses final pose. No video recording or heavy asset.

- Release requested trial into Production; one main update, no Preview, no DB changes. Build, actual UI and device playback still require verification.

- User approved comprehensive vocabulary mora display. Shared kana-only parser preserves hiragana/katakana, NFKC, explicit slash readings and word boundaries; marks っ/ん/ー/small kana and possible long sequences conservatively, no guessed phonetic reading or accent. Applied to vocabulary list/detail, flashcard/review via existing VocabularyPitch, typing/matching after answers, writing sheet with toggle and reading-visibility guard, writing quiz/reveal and handwriting recall. Existing exact Kanjium lookup unchanged; charts use matching original script and mora colors. TUFS references verified. No DB writes, no separate preview. Added regression tests; not executed yet.

- Read-only SQL inventory: jp_vocab N5 835, N4 916, N3 847, N2 1213 = 3811 rows, no blank readings. Four nonstandard annotations (しかた（が）ない, あのひと（あのかた）, だれ（どなた）, ～からきました) handled explicitly with alternative counts or fixed-part label. なに／なん handled as alternatives. No SQL writes. Separate static Tango collection is not included in this SQL count; same runtime component applies. Full Vitest/build and device rendering pending. Branch has automatic deploy disabled.

- User explicitly authorized production release of vocabulary mora. One main update, no Preview or database writes. Verify build logs and production alias before declaring success.

- User approved visual re-layout of all 13 sound lessons before applying same format to later groups. Compact intro then themed cards with readings, optional mora, meanings, notes and per-card audio; deeper original rules expandable within matching group. Illustrated full 1–10 people, 1–12 hours, 1–10 minutes, 1–12 months, 1–31 days, and 1–10 long objects. Inline contrasts, source-only Tokyo charts, global slow and reading controls, collapsed kana mouth lab. Same grouped A4 layout, no answer key changes. Original examples retained by source index, original 104 questions unchanged. No DB changes; no Preview. New tests pending.

- Follow-up: preserve intended comparison order, use illustrated 15/30/45-minute and 7:30/9:10 time cards, explicit audio for all 24 non-pitch contrast pairs (no TTS used as verified Tokyo pitch). All 79 source rule indexes and 27 comparison indexes accounted for in 47 visual groups. Original source examples retained; A4 uses concise grouped explanations, full detail remains expandable online.

- User explicitly authorized production release. Pre-release inspection caught and restored KanaMouthWorkshop import for the existing direct entry. No preview, no database changes, original questions unchanged. Verify production build and alias.

- First production build: 268/268 tests passed but TypeScript rejected redundant sound checks within the non-sound branch (TS2367). Removed both narrowed conditions, retaining original non-sound UI. Retry production only.


## 2026-12-01 JST — Ôn nền tảng 02 Kanji · chatgpt/foundations-kanji-02
- Base Production/main: 662c714270c074e631c0013a09b27e91b561c4fe; READY verified via Vercel; no deployment requested. Compared actual three sound files and four Kanji lessons. 01 sound unchanged. Existing 4 lesson IDs and first 4 question indexes retained; no database changes.
- Candidate: 18 groups, 97 cards, 40 questions (before: 19 examples, 16 questions). Shared responsive grouped cards and per-reading device speech; print lesson and book use same layout; shape uses real KanjiVG loader, existing InkPad and StrokeTutor with opt-in step playback. Paper practice includes model and empty squares; full numbered sheets remain in existing Kanji/radical workshop.
- References: 文化庁 常用漢字表・送り仮名・字形, 漢字ペディア 部首/形声 and 日本銀行 FAQ; BOJ self-designation is not a legally fixed reading. Sources not exhaustively checked word-by-word; language review still needed.
- Static preflight: group coverage of all base examples and valid new question/reading fields checked; added Vitest coverage and updated old fixed question totals. Full Vitest/tsc/build and device/A4/audio rendering NOT RUN (container cannot resolve GitHub, repo dependencies unavailable). Status IN PROGRESS, not release-ready. No Preview or Production deployment. Next: independent CI/local verification, fix remaining issues, then group 03.
- vercel.json is work-branch-only guard: git.deploymentEnabled=false on chatgpt/foundations-kanji-02; retain main unaffected.

- 2026-12-01 follow-up: checked live official 文化庁 音訓・送り仮名・字形, 漢字ペディア 熟字訓/部首/清晴情/未末/重箱/湯桶, BOJ FAQ and Osaka municipal 日本橋. Added direct references, clarified 情 セイ in 風情. Added ruby over 97 cards, 21 mixed-script examples manually segmented with exact text/kana round-trip; Japanese bridge names retain regional distinctions in Vietnamese and note, not in spoken string. Existing question IDs unchanged. Actual language review not exhaustive; TTS/device/print visual not verified. Container DNS still blocks clone. Added branch-only public GitHub Actions validation (standard runner, no Vercel deployment); execution result pending; do not merge workflow or guard to main.

- 2026-12-01: isolated GitHub Actions run 46668371643 passed npm ci, typecheck, full Vitest and next build. User authorized per-section Production releases. Release tree excludes work-branch-only vercel.json and validation workflow; runtime code and tests match validated commit 32f2a7f. Manual device/audio/A4 checks remain unverified; verify Production alias and READY after release. No other section modified.

- 2026-12-01 JST: Production verified READY, alias jp-goo.vercel.app on 5ee2d7963d94ffd2dc2210270e4140a8571c5a45. CI 621/621 full tests, 268/268 workbook subset, 1258/1258 stroke assets; manual screen/audio/A4 not independently verified.

## 03 · Grammar foundation · batch 1 (IN PROGRESS)
- Audit source: 47 grammar lessons = 18 base + 29 comparisons. First 6 upgraded on chatgpt/foundations-grammar-03: transitivity, verb-pairs, verbs, adjectives, particles, counters; 18 groups, 83 cards, 48 questions (24 original + 24 new). Reuse pair and verb workshops. Original IDs and original question indexes unchanged. TUFS grammar references checked; full per-sentence independent review pending. Kana line is explicit; inline ruby not yet implemented in this batch.
- Screen/A4 book share grouped renderer; no other section altered. Branch auto-deploy disabled; no Production release before all 47 lessons and validation. Static coverage checks completed; Vitest/typecheck/build not run for this batch. Next: remaining 41 lessons, then independent CI and manual checks. Do not merge work-branch vercel.json.

- 2026-12-01 batch 2: expanded remaining 12 base grammar lessons (potential, passive, causative, aspect, conditionals, wa-ga, time-limits, relative-clause, connections, counter-patterns, adverb-time, adverb-degree). Added 36 groups, 140 cards including retained examples, 48 new questions. Total 18/47 grammar lessons, 54 groups, 223 cards, 144 questions. Existing IDs and old question positions preserved. TUFS course and V＋N source checked; JF Irodori reference; per-sentence review still pending. Static source index coverage verified. No Preview, no Production release, no CI yet. Next 29 contrast lessons and furigana, then CI.

- 2026-12-01 batch 3: all 12 comparison particle lessons expanded, 36 groups, 125 cards including retained examples, 48 new questions. Total 30/47 grammar lessons, 90 groups, 348 cards, 240 questions. Verified group/rule index coverage against original comparison source; original questions retained. TUFS 格助詞 053 and 副助詞 095 verified live; advanced compound particle examples still need independent review. No Preview or Production change; full CI and inline furigana pending. Next 17 adverb/contrast lessons.

- 2026-12-01 batch 4: remaining 17 adverb and comparison lessons expanded. 51 groups, 173 cards including existing examples, 68 new questions. Total 47/47 grammar lessons, 141 groups, 521 cards, 376 questions. All source indices/rules and valid answer indices checked. Direct TUFS references for 081 reason and 076 inference verified; course index and Irodori resource page are general references, not word-by-word verification. Inline ruby and full CI still pending. No deployment.

- 2026-12-01: precomputed exact full-reading-aligned inline ruby for 515 cards with kanji; 6 kana-only cards need no ruby. Nine manual span overrides (8 ambiguous + one adjacent-phrase refinement). Verified every original text and normalized full reading round-trip. Static annotation does not certify independent lexical accuracy. Balanced new answer positions (57/57/56); original four question positions untouched. Added branch-only CI (no secrets, no Preview) and tests. Production stays at 5ee2d79 until CI/quality gate. Visual A4 and audio device verification pending.

- 2026-12-01: independent GitHub Actions run 46672281440 passed npm ci, TypeScript, 625/625 full tests, 268/268 workbook subset, next build and 32/32 static pages. Live TUFS references 006,017,039,040,043,046,052,053 (www host),055,076,081,095 checked. Full per-sentence independent review and device audio/A4 visual verification remain incomplete; release of tested section authorized by user. Release excludes branch-only guard and workflow, runtime/test files exactly match validated 5a7a82d. Verify READY/alias after main push.

## 04 · Tiếng Nhật thực tế · batch 1 (IN PROGRESS)
- Base release commit 5a89fffdd5e26f13e83e8dd284f8a9a07490a437; 12 real lessons identified in actual source. First six upgraded: near-meaning, spoken, keigo, giving-receiving, phone-work, work-report. 18 groups, 67 cards, 21 original dialogue turns across 6 contexts, 48 questions (24 existing + 24 new). Retained original question indexes and lesson IDs. Added shared screen/A4 renderer with per-turn audio, hide kana/translation, work/phone examples. Checked Bunka keigo chapters 2/4, NINJAL phone honorific Q&A, TUFS授受085/086, Irodori overview. Independent per-sentence review and inline ruby pending. Static group index checks completed, CI NOT RUN. Guard disables work-branch deployments. Next remaining 6 lessons, furigana and CI.

- 2026-12-01: confirmed previous Production alias READY at 5a89fff. All six remaining real lessons expanded; total 12/12, 36 groups, 133 cards, 45 dialogue turns, 96 questions. New questions balanced 16/16/16; original positions preserved. Dictionary references for 済む/仕上げる and NINJAL onomatopoeia checked. Static group coverage verified. Furigana exact alignment and CI pending. No deployment.

- 2026-12-01: added static inline ruby to all 175 real examples/dialogue turns containing kanji; 3 kana-only entries need none. 3 ambiguous anchors manually resolved; verified text/kana round-trip, not independent lexical proof. Both screen and print use same annotations. New test cases cover 133 cards, 45 dialogue turns, all 96 questions and no audio controls in print. Branch-only CI added; no Preview. Manual A4/audio and full independent language review still unverified. Production unchanged until independent CI success.

- 2026-12-02 JST: isolated CI 46674317230 completed successfully: npm ci, TypeScript, 629/629 tests, 268/268 workbook subset, Next build, 32/32 static pages and 1258/1258 stroke assets. Confirmed original base curriculum unchanged except expansion import/map. Four foundation groups now have expanded content; 76 lessons and 616 questions. User authorized section-by-section release. Release excludes branch-only guard/workflow; runtime/test files match tested commit aaa9d60. Full independent linguistic audit and actual device audio/A4 visual checks remain open; verify Production READY and alias after push.

## Foundation independent audit · batch 1 (IN PROGRESS) · 2026-12-02 JST
- Production baseline 1010883 READY. Re-read actual data: 4 Kanji visual lesson specs, 12 sound detail specs, all 47 grammar + 12 real lesson examples scanned for same-lesson duplicates; reviewed selected questions and Japanese usage. No claim of complete 76-lesson semantic audit. Two duplicate grammar/real examples replaced without changing counts. Fixed plausible distractors in two particle exercises, explicit agent of name-reading request, ambiguous confirmation of person in charge, misleading keigo dialogue explanation and over-specific okurigana rule attribution. Used Bunka official keigo chapter 2/4 and okurigana rules 6/7; neither rule explicitly lists 入口, so no specific rule claim. All example, question and lesson counts preserved; checked duplicate-free 654 grammar/real examples, added regression tests. Ruby exact-match entries updated. No Preview, no Production change. Continue independent audit before batch release; CI NOT RUN; actual devices and A4 not verified.
- transitivity: 窓が閉まっています。 → 鍵がかかっています。
- particles: nhiễu へ → が
- particle-to-ya: nhiễu へ → が; làm rõ cùng
- near-receive: 受付で書類を受け取りました。 → 担当者から資料を受け取りました。
- near-teach: 先輩に仕事を習っています。 → 先生に日本語を習っています。
- near-understand: 担当者はまだ確認できていません。 → 担当者が誰か、まだ確認できていません。
- near-understand: câu hỏi chưa rõ chủ thể → xác nhận ai là người phụ trách
- keigo: giải thích nhầm chủ thể → nêu đúng người được tôn kính
- compound-readings: お名前は何とお読みしますか。 → お名前の読み方を教えていただけますか。
- kanji-reading: gán cụ thể 通則6 không đủ căn cứ → mô tả cách viết thực tế, giữ nguồn quy tắc chung

- 2026-12-02 JST: user requested stop audit and publish completed corrections only. Isolated CI run 46676848353 PASS: npm ci, TypeScript, 632/632 full tests, 268/268 workbook subset, Next build, 32/32 static pages, 1258/1258 Kanji stroke assets. Release only the tested audit corrections; all 76 lessons and 616 questions preserved. Exclude branch-only Vercel guard and CI workflow. No DB/electrical module changes. Full language audit, real device audio and visual A4 verification remain open; audit paused at user request. Verify production alias after main push.

## JLPT N1 · Đợt 1 (2026-12-02 JST)

- Bổ sung nội dung tự biên soạn vào luồng chung: 2 Kanji, 2 từ ghép, 3 từ vựng với 9 ví dụ, 3 mẫu ngữ pháp với 9 ví dụ và 3 câu hỏi. Sổ N1 có 3 bài dịch (12 cặp câu), 3 hội thoại và 1 bài đọc tổng hợp (3 câu, 12 giải thích lựa chọn).
- Dùng UUID ổn định. Seed additive `20261201153809_jp_go_n1_original_starter.sql` đã chạy kiểm với rollback trước khi áp dụng. Xác nhận 3 liên kết ví dụ–ngữ pháp, 2 liên kết từ ghép–từ vựng, 6 cặp Kanji chéo cấp theo chữ viết và không có đích từ ghép mồ côi trong đợt này.
- CI độc lập 46680791487: npm ci, typecheck, lint tệp mới, toàn bộ Vitest và Next build đều đạt. Nhánh kiểm thử được tắt Vercel deployment. Đây là đợt đầu N1, chưa đạt toàn bộ phạm vi V6.

## UX học tiếng Nhật · Đợt 1 · 2026-12-02 JST

Đối chiếu `main` tại `01bc941024ddac0815aad0f6ddf580bf00a3b5a5` và alias Production trỏ đến `dpl_ES3gmTWM3NXdjqjWR2tFDTSqosTt`. Nhánh `chatgpt/radical-print-a4` xuất phát từ cùng commit, GitHub Actions [46770656751](https://github.com/cuongluv92/jp-go/actions/runs/46770656751) đạt typecheck, test và build. Tích hợp bốn tệp chức năng và kiểm thử từ `f6ed96ca27c1374f24052f684de8018c8f8f23e4`. Cấu hình Vercel của nhánh UX đặt `git.deploymentEnabled["work/japanese-learning-ux"] = false`. Khi phát hành, loại cấu hình dành riêng cho nhánh và kiểm tra lại main cùng Deployment Storage và Functions Storage theo hạn mức 10 GB. Số sử dụng hiện tại chưa xác minh.

| Luồng | Thay đổi trong đợt này | Việc tiếp theo |
| --- | --- | --- |
| Trang chủ và lộ trình | Đưa kho học theo cấp lên trước các bộ từ riêng. Lộ trình và lịch ôn vẫn là điểm vào chính. | Kiểm tra tài khoản có nhiều lộ trình và đường dẫn học tiếp. |
| Kho và chi tiết từ vựng, Kanji, ngữ pháp | Thu bộ lọc và biểu đồ trọng âm vào bảng của kho từ. Tăng vùng bấm chuyển bài. Mục lục chi tiết hỗ trợ màn hình hẹp, lấy đích qua phân trang Supabase khi cấp có trên 1.000 mục. Flashcard và kho từ phân biệt đang tải, lỗi có thể thử lại và kết quả rỗng. | Kiểm tra link trước/sau với nhiều dữ liệu N1, tra nghĩa, audio, furigana và mật độ card bằng tài khoản có dữ liệu thật. |
| Bộ thủ, nền tảng, luyện viết | Icon máy in trên đầu. Bộ thủ hỗ trợ 5/10/15/20, số ô viết, ô tô mờ, màu và số nét, xem trước, chọn phạm vi và báo sơ đồ thiếu. Phiếu viết Kanji/từ vựng giữ phần xem trước trong luồng chính và mở tùy chọn bằng icon. | Kiểm phiếu Kanji/từ vựng có dữ liệu thật trên Safari và máy in. Rà tiếp lớp nghe nền tảng. |
| Sổ luyện dịch, hội thoại và đọc hiểu | Chuyển tùy chọn in lên cạnh tên bài từ N5 đến N1. Thêm đường vào buổi Shadowing và bài đọc tổng hợp tính giờ từ Học nâng cao. Người học chủ động bấm bắt đầu tính giờ. | Hậu kiểm đủ nghe, ghi âm, tra nghĩa và phản hồi đáp án trên thiết bị thật. |
| Luyện tập, SRS, sổ lỗi, tiến độ | Thu tùy chọn buổi luyện, danh sách chọn mục ôn và biểu đồ chi tiết. Màn ôn rỗng dẫn thẳng vào tự chọn. Sổ lỗi thu các điều khiển ngoài phiên khi đã bắt đầu ôn. Số 0 trên biểu đồ dùng chiều dài 0. | Kiểm tra luồng lưu kết quả, lịch sử và các màn hình lỗi bằng tài khoản có dữ liệu. |

Bảng công cụ dùng dialog gốc của trình duyệt, vùng bấm 44 px và theme của app. Điện thoại dùng bảng dưới màn hình, tablet và desktop dùng bảng bên phải. Kiểm tra bằng Chromium cục bộ tại 390 × 844, 820 × 1180 với giao diện tối và 1440 × 900 với bố cục desktop. Xác minh Escape trả focus về nút mở, áp dụng lọc bộ thủ, chọn tùy chọn luyện tập, xem đáp án, mở Shadowing, đọc hiểu tính giờ, bộ lọc từ, biểu đồ và tự chọn ôn. Kiểm các mật độ A4 qua PDF, trong đó 10 bộ ở mật độ 5 tạo đúng hai trang. TypeScript, 639 Vitest, 271 test workbook, Next Turbopack 34/34 và 1.258/1.258 tệp nét đạt. Chạy các bước prebuild riêng vì môi trường cục bộ chặn IPC của trình gọi `tsx`. Chromium dùng phản hồi Supabase giả lập và không ghi dữ liệu người dùng. Tách mã in Foundation khỏi file route để tương thích kiểm tra export của Next.js.

Tham khảo hành động học chính từ [Duolingo](https://blog.duolingo.com/time-spent-learning-well/), tùy chọn phiên từ [WaniKani](https://knowledge.wanikani.com/wanikani/app-settings/), tự chọn ôn từ [Bunpro](https://bunpro.jp/support/using-bunpro/Introduction-to-Cram) và cách rút gọn danh sách lịch từ [Renshuu](https://app.renshuu.org/forums/topics/11353/renshuu_updates_-_February_2024/platest).

Trạng thái phát hành: kiểm thử cục bộ, chưa tạo Preview hay bản Production mới. Diff không có migration, nội dung bài học hoặc tệp hai module điện.

## Đợt UX 2 · Mục 2 · Kho học, chi tiết bài và Flashcard · 2026-12-02 JST

Đợt UX 1 đã lên Production tại `d47c3c798fecc8db7300e37b6737b6f4cc4ae381`. Mục này xuất phát từ đúng bản đó.

- Từ vựng, Kanji và Ngữ pháp dùng chung kiểu thẻ, giữ nghĩa dài và điều chỉnh số cột theo độ rộng. Ngữ pháp tìm được theo mẫu và nghĩa trong cấp đang chọn. Kho và chi tiết Kanji phân biệt lỗi tải với nội dung rỗng và có nút thử lại. Chi tiết từ vựng phân biệt đang tải, lỗi và không tìm thấy.
- Liên kết danh sách → chi tiết → danh sách ghi số bài vào URL. Liên kết trước/sau dùng cùng thứ tự với danh sách, giữ số bài khi qua ranh giới bài. Từ vựng đi theo thứ tự bài và tập từ hiện hành. Kanji và ngữ pháp dùng phân trang.
- Chi tiết từ vựng và Flashcard phát âm theo cách đọc lưu trong kho. Kanji có nút nghe riêng cho từng âm On/Kun. Ví dụ giữ cơ chế tra nghĩa và furigana hiện hành, nút âm thanh có trạng thái dừng hoặc lỗi.
- Flashcard có lọc JLPT, nút lật dùng bàn phím, phần tra từ độc lập và chuyển đúng sang thẻ kế tiếp sau khi đánh dấu đã nhớ.

Kiểm thử trên nhánh `work/japanese-learning-ux-2` với tự triển khai Vercel tắt. Dùng dữ liệu Supabase giả lập cho các luồng tương tác để tránh ghi vào tài khoản đang học. Triển khai Production và phát âm bằng giọng Nhật trên thiết bị thật chờ nghiệm thu. Nhánh chỉ chứa mục 2, không sửa dữ liệu nội dung hay hai module điện.

## UX · Công cụ in và luyện viết · 2026-12-02 JST

Mục 2 của UX đã lên Production tại `5d89506183a6f8471fea3e8b37dc0f47c7905236`. Đợt này theo yêu cầu ưu tiên công cụ in trong phần học tiếng Nhật.

- Đặt icon máy in và bút cạnh tiêu đề kho Từ vựng/Kanji. Icon máy in mở ngay bảng tùy chọn, icon bút vào luyện trực tiếp. Bộ thủ có cả hai công cụ ở đầu trang. Đưa lối in giáo trình tổng hợp lên đầu Ôn nền tảng. Các điểm in còn lại gồm phiếu từng bài nền tảng và Sổ luyện dịch N5–N1.
- Từ vựng chọn phần 10/15/20 từ hoặc cả bài, ẩn số thứ tự và họ tên/ngày. Kanji có mẫu đầy đủ, chữ lớn và tự nhớ cách đọc. Bộ thủ có mẫu mặc định, chữ lớn và đen trắng để ôn nhanh. Sổ luyện dịch có chữ lớn và tùy chọn kèm Đọc hiểu tổng hợp. Giáo trình có A4 dọc/ngang, chữ lớn, chọn chuyên đề và kèm đáp án.
- Đồng bộ icon cho Xuất Excel, bộ lọc từ vựng/bộ thủ, tùy chọn buổi luyện và thống kê chi tiết. Giữ nhãn truy cập trên mọi nút icon. Giữ nút bắt đầu bài, nghe và chấm bài có nhãn trực tiếp.

- Hậu kiểm Production ở `bec957684a40d0e7145a85d356d6b816c09df61e` đã mở được bảng in Từ vựng, Kanji và Sổ luyện dịch. Bổ sung icon máy in ngay ở đầu danh sách Ngữ pháp N5–N1, mở thẳng bảng in của sổ đúng cấp độ. Đường dẫn học Sổ luyện dịch vẫn mở ở chế độ học mặc định.

## UX 3 · Đọc hiểu, luyện nghe, hội thoại và bài tập · 2026-12-02 JST

- Đọc hiểu luyện tập và tính giờ có kết quả theo từng câu, điều hướng tới giải thích và mục Soi đáp án ở mọi cấp có trắc nghiệm và dẫn chứng. Chế độ tính giờ giữ phần hỗ trợ ẩn cho tới khi nộp hoặc hết giờ.
- Học nâng cao có lối vào Luyện nghe phân biệt âm. Phiên nghe có thanh tiến độ và nút phát lại âm đúng sau khi đã trả lời.
- Hội thoại và Shadowing hiển thị lỗi phát giọng mẫu. Khi bắt đầu thu, Shadowing dừng giọng mẫu trước khi xin quyền micro. Cơ chế thu âm vẫn cục bộ.
- Ba trình bài tập dùng xử lý bàn phím chung. Gõ tiếng Nhật chỉ được chấm sau khi hoàn tất chuyển chữ. Sau khi chấm, bàn phím chuyển tới phản hồi. Chu kỳ ghi kết quả và lịch ôn tiếp tục dùng logic hiện hành.
- Đã chạy 641 test, TypeScript và build cục bộ. Chromium kiểm kích thước 390, 820 và 1440 px với dữ liệu Supabase và phương tiện giả lập, gồm nộp bài một phần, nhảy tới dẫn chứng, phát lại âm đúng và lỗi micro. Giọng Nhật và micro vật lý cần tự kiểm trên thiết bị. Đợt này thay đổi giao diện và thao tác, không sửa nội dung bài học hay tính năng đề thi điện.

## UX desktop · Bố cục thẻ và vị trí in · 2026-12-02 JST

- Tạm dừng mục 4 để sửa giao diện máy tính. Trang chủ dùng hai cột khi vùng nội dung đủ rộng, đưa Luyện tập, Flashcard, Ôn tập và Học nâng cao lên đầu. Kho Từ vựng, Kanji, Ngữ pháp và Ôn nền tảng phân cột theo chiều rộng thực của nội dung. Bỏ các quy tắc CSS cũ ép hàng dài hoặc số cột cố định.
- Phần tiếng Nhật tự mở giao diện desktop từ 1024 px khi người dùng chưa từng chọn chế độ. Giữ tùy chọn đã lưu và chế độ mặc định của các tuyến điện. Không đổi bố cục khung giữa phiên khi chỉnh kích thước cửa sổ.
- Icon in nằm ngoài cùng bên phải hàng tiêu đề ở các kho, phiếu luyện viết và sổ luyện dịch. Khi đang viết, nút ở đầu phiếu mở thẳng tùy chọn A4. Các điểm in bộ thủ, ôn nền tảng và giáo trình tiếp tục nằm bên phải.
- Đã kiểm bằng Chromium ở 320, 390, 820, 1024, 1280 và 1440 px. Kiểm lưới, vị trí icon, chuyển từ luyện viết sang in, Escape trả focus, giao diện tối và tùy chọn chế độ đã lưu. TypeScript, 641 Vitest, 272 test workbook, 1258 sơ đồ nét và build 34/34 đạt. Dữ liệu kiểm cục bộ là giả lập. Không sửa bài học, dữ liệu người dùng hoặc hai module điện.

## UX 4 · Học tiếp, ôn đến hạn, lỗi sai và tiến độ · 2026-12-02 JST

- Trang chủ chọn lộ trình còn ngày chưa học, hiển thị cấp/ngày và mở đúng lộ trình. Màn lộ trình có nút vào nhóm nội dung ngay cạnh ngày học. Tiến độ có liên kết riêng cho từng lộ trình và lối vào lịch sử luyện đề 7 ngày. Thống kê ngày lấy theo múi giờ trình duyệt, gồm kiểm tra qua nửa đêm giờ Nhật.
- Ôn tập và Tiến độ mở thẳng danh sách lỗi sai. Khi bắt đầu ôn từ, cố định danh sách câu và lịch tương ứng. Lật thẻ, nhập và nối từ chỉ chuyển câu sau khi lưu thành công. Nếu cập nhật lịch thất bại, chỉ thử lại phần lưu lịch. Lịch thiếu từ không được đánh dấu đã ôn xong.
- Ôn Kanji và ngữ pháp dùng chung màn kết quả, báo lỗi khi tải câu hỏi và chỉ gửi lại các mục chưa xác nhận lưu. Giữ ngưỡng chấm và lịch SRS hiện có.
- Ngày học chỉ hiện hoàn thành sau khi cập nhật thành công. Dùng khóa ngày/giai đoạn hiện có để thử lại hai lịch ôn mà không sinh trùng. Lỗi tải lộ trình, ôn và lịch sử có nút thử lại. Không đổi công thức SRS, migrate DB, sửa nội dung bài hoặc tệp hai module điện.
- Kiểm TypeScript, build 34/34, 641 Vitest, 272 test workbook và 1.258 sơ đồ nét. Kiểm Chromium desktop/mobile với tài khoản và DB giả lập, bao gồm lỗi rồi thử lại khi lưu ngày học, từng thẻ, Kanji, ngữ pháp và lịch ôn, không bỏ câu khi SRS đổi, nhập IME, từ thiếu đáp án điền khuyết, nối từ, điều hướng lỗi sai và lịch sử giờ Nhật. Kiểm ghi tiến độ bằng tài khoản thật trên Production chưa thực hiện.

## UX · Rà soát điều hướng, tìm kiếm và nhóm Tango · 2026-12-02 JST

- Trang chủ đưa nhóm Bộ từ vựng lên trước Ôn nền tảng. Tango N3 vẫn mở bộ hiện hành. Từ vựng N2 giữ đúng bộ JLPT đang dùng. Tango N1 trở lại ô chờ, ghi rõ chưa có nội dung và không dẫn sang Sổ luyện dịch. Sổ luyện dịch vẫn truy cập từ Ngữ pháp N1. Đợt này không thêm dữ liệu Tango N1.
- Menu dạng điện thoại mở được ở khung tablet và có lối tìm Từ vựng, Kanji, Ngữ pháp ở đầu menu. Menu và tìm kiếm dùng dialog gốc, với Escape, đóng bằng nút, giữ phím Tab trong bảng, trả focus và cuộn riêng. Kết quả tìm đang chọn tự cuộn vào tầm nhìn, phản hồi cũ không ghi đè truy vấn mới và nếu một nguồn lỗi vẫn hiện kết quả của nguồn còn lại.
- Nút tùy chọn buổi luyện nằm bên phải hàng tiêu đề, số câu và số mục đã chọn hiện ngay bên dưới. Sửa giao diện trên khung tiếng Nhật dùng chung, không chỉnh dữ liệu, bài học hoặc các tuyến của hai module điện.
- TypeScript, build 34/34 và 641 Vitest đạt. Kiểm Chromium tại 320, 390, 820 (tối) và 1440 px, gồm thứ tự Tango, ô chờ N1, Escape/focus, bàn phím tìm kiếm, phản hồi chậm và lỗi một phần, cấu hình buổi luyện và kiểm tràn ngang ở các trang chính. Thiết bị thật và máy in vật lý chưa được kiểm trong đợt này.

## JLPT N1 · Kiểm định V3

- Production `jp-goo.vercel.app` READY tại `dpl_6kjNk5JtgT6LKQRmJVYPx7giSaKb`, khớp `main` ở `b4bfb38f5fd41753047b0c9998e5e55ec176372c`. JSON API thực tế khớp dữ liệu tái lập bằng Kuromoji từ commit này. Đã mở mục từ 把握 từ popup trong sổ luyện dịch trên Production.
- Kiểm cấu trúc 1.901 nội dung workbook, 20.228 vị trí tra cứu, 28.097 ký tự Hán. Kiểm riêng 3.474 câu từ vựng và 21.952 token Supabase. Không phát hiện sai vị trí, chồng lấn hoặc chữ Hán thiếu furigana trong hai tập.
- Đợt sửa N1 chỉnh 33 âm đọc, 14 ranh giới từ và 68 chú giải theo câu, tổng cộng 77 chuỗi workbook thay đổi. Kích hoạt tra mục từ N1 từ các trang chi tiết tham gia và dùng token có sẵn cho ruby trong ví dụ N1. Hậu kiểm Kuromoji toàn bộ, TypeScript và 653 Vitest đạt.
- Đối chiếu 1.158 từ, 250 dòng chú thích chưa khớp kho và 94 chữ chưa có trong danh mục. KANJIDIC2 có đủ 94 chữ, chưa phân cấp bổ sung. Kiểm số nét của 438 Kanji N1 và 912 âm On/Kun, gồm hai âm bổ sung được Kanjipedia xác nhận. Tiếp tục nghĩa/ngữ cảnh, xử lý biến thể, các từ ghép và mục trọng âm chưa khớp.
- Hồ sơ `JP-GO-N1-kiem-dinh-V3.md` ghi các nguồn, danh sách vị trí và bước kiểm tiếp theo. Người dùng đã duyệt phát hành đợt sửa này trực tiếp qua main. Đối chiếu SHA, alias Production và API sau phát hành. Các đợt kế tiếp vẫn cần yêu cầu phát hành riêng. Không nhập lại SQL cũ hoặc tạo Preview.

## UX · Luyện tập và lưu kết quả · 2026-12-08 JST

- Khôi phục đợt sửa Luyện tập trên `main` V50 (`78f507e9da8e4aba28c246a501e69f1ce87de93a`, Production READY). Nhánh làm việc `work/practice-recovery-v50`.
- Đề JLPT giữ cấp đã chọn kể cả khi lộ trình tải chậm. Màn làm đề hiện vị trí từng phần, màn kết quả chỉ rõ các phần còn thiếu bộ câu hỏi.
- Ba chế độ luyện dùng chung trạng thái lưu cho mọi cấp và đề không phân cấp. Thử lại dùng cùng UUID và thời điểm hoàn thành. Supabase bỏ qua xung đột khóa chính để lượt luyện đã ghi chỉ được tính một lần.
- Đề của tôi báo cụ thể câu chưa đủ nội dung, giữ nội dung khi yêu cầu lưu thất bại. Không cần migration hoặc thay đổi học liệu.
- TypeScript, ESLint phần sửa, 654 Vitest, 284 bài kiểm workbook và build Next.js 34/34 đạt. Chạy riêng bước chuẩn bị nét bằng Node với loader tsx do CLI tsx không mở được IPC trong môi trường chấm, đủ 1.258 chữ.
- Chromium cục bộ ở 390 và 1366 px với Supabase giả lập xác nhận lộ trình đến muộn không đổi cấp đã chọn, kiểm tra nội dung đề tự soạn, chấm đề N5, báo lỗi lưu rồi thử lại với cùng UUID và hiển thị lưu thành công. Chưa chạy ghi điểm bằng tài khoản thật trên Production. Chưa push hoặc tạo deployment.

## Kho đề JLPT cá nhân
- Đề và lượt làm dùng chính sách theo chủ tài khoản trên Supabase. Endpoint media kiểm tra quyền cho cả yêu cầu Range trước khi đọc từ R2.
- Phát hành riêng từng phần có nội dung đã đối chiếu, ghi phạm vi trong tên. Giữ nguyên các đề hiện có.


## Print review upgrade · 2026-12-23 JST
- Draft: add all-lesson print for vocabulary/Kanji/foundations; reuse existing all scopes for workbook and radical book. Opt-in A4 landscape with original and shuffled paired items, each side 4 columns. No DB, content, electrical or Vietnamese worksheet changes.
- Local checks: permutation invariants 2,850 cases, TypeScript JSX syntax, shared sheet SSR 25 rows/8 cells/50 blank cells. Full TypeScript/build/print PDF and Production not yet verified. Branch-only CI and Vercel disable config must not enter main.

- Verification after draft: GitHub Actions `51243486256`: Next typegen, TypeScript, 74 test files / 686 tests PASS. PDF inspection initially lacked poppler utilities; fixed in branch-only workflow. Run `51243914021`: real Chromium PDF 25 items → 3 A4 landscape pages, each meaning exactly twice, PASS; build PASS, 284 workbook tests, 37/37 static pages. Application code unchanged between those two runs.
- Production still READY at `8c9cf99ed65dedee074552c27044699033bcdfba`; no deployment from work/print-review-r1 observed. Await explicit release confirmation; do not merge CI workflow or branch-only Vercel config. Release only app/components/lib and scripts/verify-review-print.ts plus this checkpoint onto current main after checking for conflicts. User device and physical printing not verified. JLPT import R61 paused; no database/media modifications.

- 2026-12-23: Người dùng xác nhận toàn bộ phiếu học tiếng Nhật dùng A4 đứng và đảo ngẫu nhiên. Khổ dọc cho mẫu thường và ôn 8 cột, giữ phạm vi bài/trang/toàn bộ và random khi bật/đảo lại. CI `51253743221` (commit `133074bac6bf54ec421e46fd530ca2dcc7e94905`): TypeScript PASS, 687/687 Vitest; PDF Chromium 3 A4 portrait / 25 mục đủ hai bên PASS; 284 workbook tests, 37/37 static pages, build PASS. Phát hành được người dùng duyệt. Không mang workflow CI-only hoặc Vercel branch config sang main; không sửa database, media, dữ liệu học, Vietnamese hoặc module điện. Hậu kiểm Production sau khi deployment READY; máy in vật lý/iPhone chưa kiểm.


## Flexible print review · 2026-12-23 JST
- Review shuffle is additive: dynamic columns and writing count from existing vocabulary settings; name/date, number, kana/meaning/word flags, mora/accent, density, part and all-lesson scope remain available. Kanji and radical sheets retain stroke model, reading, meanings, examples, copy/trace count, colors and numbers, selected groups, and loading gates. Workbook maintains question/answer and furigana/reading format options; paired worksheets supplement the original lesson context; reading questions are paired with full choices and answers only in answer mode. Foundation original material is retained with supplemental randomized practice. All A4 portrait. No changes to DB, media, Vietnamese, electrical, or import.
- Independent CI 51255886398 (07ea8a83dea9260d3cbca7d624f370fcaaf8a493): TypeScript PASS, 687 Vitest PASS, 284 workbook PASS, 37/37 static pages; Chromium default PDF 25 items/3 A4 portrait pages and every meaning twice; flexible option markup and hidden prompts PASS. Physical printer and user device not tested. Release requested by user; exclude branch-only workflow and Vercel config.


## Tango N3 and shuffle scope · 2026-12-23 JST
- User requested shuffle within each printed page/group or across entire selected print scope and one writing column. All Japanese review print controls now expose page/all scope; global permutation slices into original group boundaries (no duplicates), including separate Tango N3 collection, vocabulary/kanji/radicals, workbook and foundations. Reading questions retain source passage title when mixed globally. Vocabulary offers 1–5 writing columns; Kanji and radicals also offer one practice cell. A4 portrait, original scope and old controls preserved; no DB/media/permissions/other modules changed.
- Tango-only CI 51257090046 PASS, superseded without release by combined CI 51257767847 (e74924aa642eeb0db7e447a7142d11ac57edd286): TypeScript, 688 Vitest, 284 workbook tests, Chromium three portrait pages/25 pairs, one-column and cross-page markup assertions, 37/37 static pages/build PASS. Only one Production deployment for the combined changes. No CI-only workflow or Vercel config on main. Physical printer/iPhone not tested.


## Compact A4 vocabulary worksheets · 2026-12-23 JST
- 5/10/15/20/25/30/35/40 words per section; all-lesson scope can merge consecutive lessons or preserve separate lesson boundaries, select any section, or print all. Original sequence and per-page/global random review retained; shared N5–N1/Tango vocabulary worksheets, A4 portrait, 1–5 writing columns, display toggles unchanged. Adaptive prompt widths use estimated glyph widths with space reserved for handwriting and wrapping for longer content; per-section row sizing. No database/media/study changes, no modifications to other subject print layouts.
- CI 51267811721 (c14f4b557466327fdfd62158f17a8bd12bd3680d): TypeScript, Vitest and workbook suites, Chrome PDF for 30/35/40 short items each on one A4 in regular and review modes (all markers present), existing review PDF, 37/37 static pages/build PASS. Long prompts/mora/accent may paginate. Physical printer and user device not tested. Release only the tested source/test files and checkpoint; no CI branch configuration or workflow on main.
