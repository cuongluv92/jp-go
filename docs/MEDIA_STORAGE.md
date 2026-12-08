# Kho media dùng chung của JP-GO

## Tình trạng triển khai

Cloudflare R2 đã kích hoạt. Bucket `jp-go-media` ở lớp Standard, quyền truy cập công khai bị tắt. Vercel Production có token chỉ đọc giới hạn đúng bucket. Tệp đánh dấu 0 byte `verification/` được tạo trong dashboard. Trình chuẩn bị media nằm ở `scripts/prepare-jlpt-media.py`.

## Tổ chức dữ liệu

| Loại nội dung | Bố cục khóa trong `jp-go-media` |
|---|---|
| JLPT | `jlpt/<level>/<year>/<07-or-12>/audio/` và `images/` |
| Lượt luyện nghe theo bài | `listening/<course>/<lesson>/audio/` |
| Từ vựng và Kanji | `pronunciation/<vocabulary-or-kanji>/<level>/audio/` |
| Hình của bài học và bài tập | `lessons/<course>/<lesson>/images/` |
| PDF học tập | `documents/<course>/<lesson>/pdf/` |
| Video | `lessons/<course>/<lesson>/video/` |

Tiền tố xuất hiện khi có object. Mỗi bản tệp được nhận diện bằng SHA-256, MIME và dung lượng. Tạo phiên bản mới bằng khóa mới và đổi tham chiếu sau khi kiểm bằng checksum. Giữ một ID logic ổn định trong DB cho mỗi tài nguyên. Một hồ sơ định vị ID sang khóa, kho và nhà cung cấp. Nếu nhiều bài dùng cùng một tệp, các bài tham chiếu cùng ID. Khi chuyển nhà cung cấp, sao chép, kiểm checksum và cập nhật vị trí của ID. Supabase tiếp tục đảm nhiệm xác thực, nội dung và tiến độ. Dropbox giữ nguồn gốc tài liệu.

## Truy cập và tích hợp

- Giữ cả r2.dev và custom domain public ở trạng thái tắt. Tạo R2 Standard với mặc định riêng tư. Dùng S3 endpoint của bucket và kiểm tra quyền với tài nguyên tự tạo trước khi đưa dữ liệu học vào.
- Vercel chỉ dùng credential `Object Read Only` giới hạn đúng bucket để cấp URL GET ký có thời hạn. Cấu hình gồm `MEDIA_BUCKET`, `MEDIA_S3_ENDPOINT`, `MEDIA_READ_ACCESS_KEY_ID`, `MEDIA_READ_SECRET_ACCESS_KEY` và `MEDIA_CATALOG`. Có thể đặt `MEDIA_S3_REGION` nếu chuyển sang dịch vụ tương thích S3 dùng vùng khác. Hai khóa truy cập chỉ tồn tại trong biến bí mật phía server. Catalog thử nghiệm nhận dạng JSON ánh xạ ID sang `key` và `type` trong số `audio`, `image`, `document`, `video`. Chỉ thêm tài nguyên đã có quyền phân phối cho toàn bộ người học đã đăng nhập. Trình duyệt đi qua `/api/media/<id>` trước khi tải byte trực tiếp từ bucket. URL cấp cho audio và video có thời hạn 75 phút. Ảnh và tài liệu dùng URL 5 phút. Khi kho lớn hơn, chuyển catalog sang bảng tài nguyên có quyền truy cập trong Supabase, giữ ID ổn định.
- Mở `/api/media` khi đã đăng nhập JP-GO để xác minh Vercel thực hiện được `HeadObject` trên đối tượng đánh dấu 0 byte `verification/`. Kết quả chỉ hiển thị trạng thái sẵn sàng. Việc kiểm tra này không xác nhận audio hay ảnh của một bộ đề cụ thể.
- Luồng nhập dùng credential riêng giới hạn đúng bucket. Quyền `Object Read & Write` của Cloudflare có thể bao gồm xóa object, nên chỉ truyền credential đó cho nơi chạy nhập liệu được phê duyệt. Giữ hoạt động đọc, ghi và phân tích tách nhau. Kiểm thử tệp tự tạo gồm tải lên, so sánh SHA-256 khi đọc, thay thế bằng object version mới, truy cập vô danh bị chặn, tua bằng Range và hết hạn URL.
- Trong chế độ luyện nghe, dùng `startMs` và `endMs` trên cùng ID audio với thi thử. Tải khi bấm nghe. Để thi thử sử dụng toàn track gốc. Kiểm tra các mốc bằng nội dung nghe và lời thoại gốc. Giọng tổng hợp hiện có tiếp tục chạy trên thiết bị, vốn không có file sẵn để di chuyển.
- Cloudflare cung cấp MCP OAuth chính thức bao phủ R2. Việc tái sử dụng connector cần được kiểm tra bằng một phiên ChatGPT web khác sau khi workspace cho phép cài và cấp OAuth. Tài liệu OpenAI hiện ghi đầy đủ quyền ghi cho Business và Enterprise/Edu. Tài khoản cá nhân Plus chưa có đường quản trị R2 lâu dài đã xác minh. Phương án triển khai tiếp là workflow nhập giới hạn ở đúng project, lưu credential ghi trong môi trường bí mật được bảo vệ và để ChatGPT thao tác qua backend được người dùng cấp quyền nếu nền tảng hỗ trợ. Không sao chép bí mật ra chat, tài liệu hay Git.

## Chuẩn bị tệp JLPT trên máy làm việc

Ví dụ gọi chương trình với bộ đã xác minh đúng kỳ và đủ quyền sử dụng:

```bash
python3 scripts/prepare-jlpt-media.py \
  --level N5 --year 2010 --session 12 \
  --audio listening.m4a --image listening-q01.png --output /tmp/jlpt-media
```

Mặc định chương trình sao chép nguyên byte audio. Chọn rõ `--audio-format aac` hoặc `--audio-format opus` khi cần xử lý định dạng hoặc dung lượng. Kiểm thử bằng tai khi chuyển mã. Ảnh WebP không thay đổi kích thước. Đối chiếu ảnh cắt ở tỷ lệ đọc thực tế trước khi xuất bản, đặc biệt với chữ nhỏ hoặc sơ đồ. Manifest tạo ra phục vụ nhập liệu. Chương trình chuẩn bị cục bộ, chưa tải lên bucket. N4 và N5 tháng 07/2010 không có kỳ thi.

## Chi phí và kiểm kê

- R2 Standard có 10 GB-tháng lưu trữ, 1 triệu Class A và 10 triệu Class B miễn phí mỗi tháng. Egress R2 miễn phí. Mức sử dụng vượt có thể tính tiền. Kiểm riêng Class B vì một lượt phát có thể tạo nhiều GET và Range.
- Cảnh báo 70%, 85% và 95% dùng số liệu tài khoản. Ngưỡng 95% chặn lô media lớn ngay trước khi ghi. Cơ chế nhập cần dự trù byte của cả lô, tính dung lượng đã dành trước cho các lô đồng thời, và lấy hạn mức còn lại nhỏ nhất từ số cập nhật của Cloudflare và số trong sổ theo dõi nhập. Đặt giới hạn cấp URL theo người dùng nếu cần kiểm soát Class B. Budget Alerts của Cloudflare thông báo tiền, không chặn mức dùng R2.
- Hai track tổng hợp nguồn là 31,31 MB. Các hình cắt đo thử khoảng 0,185 MB. Văn bản chưa biên soạn đầy đủ, ngân sách dự trù 0,20–0,50 MB. Dung lượng truyền thông hai bộ dự kiến khoảng 31,49 MB nếu phục vụ audio gốc và chỉ dùng hình đã đo. Hai bộ này chưa có xác nhận đáng tin cậy là toàn bộ đề của kỳ 12/2010.
- Với kịch bản 163 bộ tới hết năm 2026, 114,4 giờ audio và tốc độ nguồn đo được khoảng 65 kbps, audio khoảng 3,35 GB. Cộng ảnh và dự phòng 15%, khoảng 3,87–3,95 GB cho media của kho đề. Tài liệu, video và các bài học khác cần ngân sách riêng theo số đo thực tế.
- Kiểm kê ban đầu cho thấy kho Supabase `jlpt-past-papers` và `exam-sources` trống. `trading-images` có 74 đối tượng khoảng 17,29 MB và thuộc dữ liệu giao dịch. Tại checkout mã JP-GO, `public/` khoảng 112 MiB, phần lớn là `public/denken` khoảng 106 MiB. Giữ các tài nguyên hiện có trong lúc kiểm tra quyền, tham chiếu và hành vi tải. Các module điện nằm ngoài phạm vi thay đổi đã duyệt của đợt đề JLPT.

## Tài liệu chính thức

- [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- [Cloudflare R2 tokens](https://developers.cloudflare.com/r2/api/tokens/)
- [Cloudflare R2 presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)
- [Cloudflare R2 metrics](https://developers.cloudflare.com/r2/platform/metrics-analytics/)
- [Cloudflare MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/)
- [Kết nối MCP tùy chỉnh trong ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)
