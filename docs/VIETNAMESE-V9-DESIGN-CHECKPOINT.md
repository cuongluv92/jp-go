# Vietnamese V9 — checkpoint A4 (2026-12-16 JST)

## Baseline and scope
- User checkpoint: d965102db00c697639485b96726e7cb6ec6a2101.
- Production V8: b201edbdee453913270c8ab28075ae3062d90543. The V8 and original feature checkpoint have identical Vietnamese HTML blob b04f4531e1a874ddffe1e04a3515e70eb0ed25de.
- V9 tested HTML commit: 7d356cd64d691122e3d07e9b07dacd695c668b0f; test-only follow-up: ca12c69bc3cb81ac744bba767abd32e7a62f14d1.
- V9 HTML Git blob: 5444bf23d4be71df4e932a72c22c9ebd90851e38; SHA-256: 3b9d5c2e7fc6cfdf8a375d91a5b2dfb6536454bca8fa3dc974ae85c9436fac2c.
- Main release: 1be0471d8830639659a076349ed3f2ce2e3b9038. Single-file diff from V8: public/tieng-viet.html. No feature branch merge; JLPT, StudyV2, data, configuration unchanged.

## Design
Six distinct pastel border families, white practice surfaces, unchanged letters/glyph paths/dashed strokes/scale/content, four trace rows per sheet, larger original real photos in aspect-matched frames, enlarged number illustrations, two explicit Japanese vehicle labels per sheet, separate compact print credit strips plus full source/license section. Existing natural backgrounds remain; photos already white remain white. The user specifically authorized replacing 総武快速線 with 東京メトロ東西線. Original 49 other assets byte-identical; source correction for the W7 train label (photo already W7).

## New photo
- Tokyo Metro 15000 series, title Tokyo-Metro Series15000-15013.jpg.
- Author MaedaAkihiko; CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Tokyo-Metro_Series15000-15013.jpg
- Adaptation: resized/cropped to 450×272 JPEG while keeping train and context; license and attribution carried in HTML and print. JPEG SHA-256 afaebd9b077e5e1ac8eba2034f3c63a01cde6ebd737eb46d50dd140e542b6a5a.

## Verification
- Local VM: exact glyphs/styles/scales, 4 rows, content, count and photo matches (except authorised substitution), 36/36 pages. Rendered and inspected all 36 with Inkscape.
- Chromium GitHub Actions: SUCCESS, run 49719380592, job 153158934538. 15 uppercase + 15 handwriting + 6 numeric actual A4 PDF pages, valid sizes, no overlaps or out-of-bounds, all 50 images correctly decoded, labels and credit counts checked, 49 original assets matched.
- https://github.com/cuongluv92/jp-go/actions/runs/49719380592
- PDF evidence (retention 7 days): https://github.com/cuongluv92/jp-go/actions/runs/49719380592/artifacts/16963621500
- No JP-GO preview build from candidate; Vercel Production triggered once via main ref after passing QA. Deployment dpl_7rHQdKm6kuJZ17rRB1FJ53RB5DEc, state READY, exactly one Production deployment record for release SHA. Live Production check at https://jp-goo.vercel.app/tieng-viet.html, X x – Y y: one sheet, exactly four trace rows, vehicle labels 東京メトロ東西線 and 消防車, photo keys tozai/fire/bike/yoyo. Do not trigger another deployment.
- Physical iPhone Safari/AirPrint not tested. Practice region kept light, but total raster coverage proxy has increased because photos are bigger; actual ink usage not measured. Canva inspiration used; Pinterest search did not return a usable worksheet example. No external layouts copied.

## Mini command
Tiếp tục Vietnamese V9 từ checkpoint này và Production 1be0471d8830639659a076349ed3f2ce2e3b9038. Kiểm tra trạng thái Production và giao diện/in A4 trên iPhone nếu có thể, ưu tiên lỗi được xác nhận thực tế; giữ nguyên 36 trang, nội dung, nét chấm, 4 hàng, số hình và 東西線. Không thay đổi JLPT/StudyV2, không build hoặc phát hành thêm nếu không cần; lưu checkpoint tiếp theo.
