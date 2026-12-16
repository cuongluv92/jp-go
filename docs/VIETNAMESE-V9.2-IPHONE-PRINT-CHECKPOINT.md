# Vietnamese V9.2 — iPhone print compatibility (2026-12-16 JST)
- Baseline production V9.1: 642034f360922c6cc78899cc820daddc1f19f83f; checkpoint f3dc9262be51d79299ae1321f3661e2b0b22413e.
- WebKit issue 327504: iOS 27 installed standalone web apps may silently ignore window.print(): https://bugs.webkit.org/show_bug.cgi?id=327504. User's actual environment not independently confirmed.
- Desktop print synchronous; on Apple mobile, prepare selected static PDF and use native file share on tap. Direct PDF link remains available for every lesson/mode. No added backend, runtime dependency or external service.
- 36 SVG sheets and 50 photo records byte-identical vs V9.1; layout, characters, trace rows, counts, sources, Japanese vehicle labels unchanged. Only print controls and static PDF assets changed.
- PDFs generated from unchanged SVG sheets as 210 x 297 mm with 190 x 276 mm worksheet inside 10 mm margins. Playwrite VN and CJK fonts available; all 36 pages inspected; 3 combined sets and 36 single-page PDFs, matching page contents, image counts and rendering (minor antialiasing variance only).
- Local simulated iOS share flow tested for all 39 selections; direct PDF fallback and synchronous desktop print tested. Physical iOS/AirPrint test unavailable; owner must verify on device. 
- PDF resources from V9.1 licensed imagery and reproduced credits. Use app link to sources. No separate topic, no changes to JLPT/StudyV2/data.
- Next mini: Tiếp tục V9.2 từ bản Production hiện tại, kiểm tra in iPhone thực tế; chỉ xử lý lỗi in, giữ nguyên 36 trang, không build thừa.
