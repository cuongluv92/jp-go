# Vietnamese V2 — chuẩn chữ viết tay và số

**Trạng thái:** Đạt kiểm định trình duyệt/PDF; chờ đồng bộ lên Production.

## Chuẩn tham chiếu
- Quyết định 31/2002/QĐ-BGD&ĐT ban hành mẫu chữ viết trong trường tiểu học: https://thuvienphapluat.vn/van-ban/Giao-duc/Quyet-dinh-31-2002-QD-BGD-DT-mau-chu-viet-truong-tieu-hoc-87903.aspx
- Bảng mẫu chữ đứng, nét đều có cả chữ thường, chữ hoa và số: https://primarium.info/handwriting-models/mau-chu-thao-tieng-viet/
- Thông tư 37/2021/TT-BGDĐT, phụ lục thiết bị dạy học tối thiểu môn Tiếng Việt, mô tả bộ chữ 29 chữ thường/hoa kiểu 1, số kiểu 1 và một số mẫu kiểu 2: https://datafiles.chinhphu.vn/cpp/files/vbpq/2022/01/37-bgddt.pdf
- Playwrite VN của TypeTogether được thiết kế dựa trên nghiên cứu Primarium, mô phỏng mẫu chữ viết tay đứng, nét đều của Việt Nam; đây **không phải phông chữ số do Bộ GD&ĐT phát hành**. Primarium ghi rõ hiện không có phông số chính thức: https://github.com/TypeTogether/Playwrite
- Giấy phép phông Playwrite: SIL Open Font License 1.1: https://github.com/TypeTogether/Playwrite/blob/main/OFL.txt

## Nội dung V2
- Thay 58 nét chữ hoa/thường tự vẽ bằng phông Playwrite VN để hình dáng chữ bám sát mẫu chữ viết tay Việt Nam hơn; hỗ trợ dấu tiếng Việt.
- Tải phông qua Google Fonts. Nút in chỉ hoạt động sau khi phông Playwrite VN đã tải thành công.
- Nét chấm luyện tô được tạo bằng mẫu chấm SVG trên chính hình chữ của phông.
- Số 0–9 dùng vector riêng theo số kiểu 1; số 4 hở đầu, số 7 có nét ngang. Số 0–10 có hình minh họa đếm.
- Tổng cộng 40 trang A4: 11 trang số (0–10), 29 trang chữ cái. Mỗi trang có mẫu, hàng tô chấm và hàng tự viết.

## Kiểm định
- Run 49544958195 — SUCCESS, commit 1482527bdb9ed4a36cf31a1db3c9790e8de89d1b.
- Playwrite VN font được tải thành công (font binary HTTP 200); không có lỗi JavaScript.
- PDF: số 11 trang A4; chữ cái 29 trang A4; kích thước từng trang đúng A4 dọc; vùng nét chấm có kích thước hợp lệ.
- CI kiểm tra riêng số 4 hở đầu và số 7 có nét ngang.
- Run 49542857802 trước đó đã đạt npm ci, Next typegen, TypeScript, test và Next build. Từ đó chỉ thay đổi file HTML tĩnh và tài liệu; không thay đổi TypeScript, điều hướng, Supabase schema hay JLPT.
- Trang .html vẫn đi qua proxy Supabase hiện hữu; người chưa đăng nhập bị chuyển về /login.

## Phát hành và bảo toàn
- Main đã có bản V2 trước đó tại commit 5dc8b94baa426780263642ca696c4b5f818ca28d, Vercel Production deployment dpl_8VoSTWs9w7bppYczocqy7vCAz7jU READY, alias jp-goo.vercel.app. Bản này là mốc rollback.
- Khi cập nhật, chỉ chép `public/tieng-viet.html` và file bàn giao này lên main mới nhất. Không chép workflow CI nhánh riêng hoặc `vercel.json` nhánh riêng.
- Sau commit, xác minh deployment Production READY, alias jp-goo.vercel.app và đường dẫn /tieng-viet.html.
- Chưa thử in vật lý trên iPhone Safari và chưa có giáo viên xác nhận từng nét; không tuyên bố đây là bản sao được Bộ chứng nhận. Khuyến nghị in thử một trang trước khi in cả bộ.
- Không sửa JLPT, StudyV2, lịch sử học, dữ liệu, quyền truy cập hoặc module điện.

## Tiếp theo
- Hậu kiểm bản Production và thử in thực tế trên iPhone.
- Sau đó mới phát triển tiếp: nét cơ bản → dấu thanh → ghép từ → phát âm → trò chơi.

## Production hậu kiểm — 2026-12-15
- Release commit on main: 07dcceab30979c2af266929f967bdf78df32180a. Diff from prior production V2 commit 5dc8b94baa426780263642ca696c4b5f818ca28d is exactly two files: public/tieng-viet.html and docs/VIETNAMESE-V2.md.
- Vercel deployment dpl_Fjc6aD4brDGDpQNhsKnXspPFiRYh: READY, target production, aliases include https://jp-goo.vercel.app; build completed in 50s. Full Vercel test run: 284 passed across 34 test files; TypeScript completed; 37/37 static pages generated. Existing workbook audit reports 0 missing/incomplete/invalid/overlap/render mismatch for N5–N1.
- Existing proxy.ts matcher includes .html requests and Supabase middleware redirects unauthenticated users to /login. This page does not bypass the app's existing session gate. No JLPT/StudyV2 source files changed in this release.
- Previous deployment dpl_8VoSTWs9w7bppYczocqy7vCAz7jU is retained as rollback candidate.
- Physical Safari/iPhone print remains unverified; test one page on the device before printing all 40 pages.
