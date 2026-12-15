# Vietnamese V2 — chuẩn chữ viết, số

Base Production V1: 9d1503746fcc8e3ec74886c94ec36e9bab9dcbeb, deployment dpl_Fmc95cBj2dDcsmnfNWjEFMLqu4hf READY, alias jp-goo.vercel.app verified.

## Reference
- Quyết định 31/2002/QĐ-BGD&ĐT ngày 14/6/2002: https://thuvienphapluat.vn/van-ban/Giao-duc/Quyet-dinh-31-2002-QD-BGD-DT-mau-chu-viet-truong-tieu-hoc-87903.aspx
- Hướng dẫn luyện viết chữ đẹp, trang 12–14: https://butmaithayanh.vn/wp-content/uploads/2016/08/huong-dan-luyen-viet-chu-dep.pdf (secondary exemplars visually checked; not official appendix). Open-top 4 with 3 component strokes, crossed 7, flat-top 3, no foot on 1, narrower forms.
- https://primarium.info/handwriting-models/mau-chu-thao-tieng-viet/ — upright monoline cursive; no official digital typeface. Do not represent Playwrite VN or arbitrary glyphs as certified official samples.

## Completed in draft
- Redrew 10 numeral centerlines after reference; four equal grid intervals, solid exemplar and dotted tracing share geometry; generated all 40 SVGs without script errors. Original letter paths unchanged. No external font dependency.
- Numeral drawings are independent approximations, not certified copies. Full official appendix comparison, optical inspection and iPhone A4 print remain NOT RUN. No deploy; do not claim whole alphabet compliant.

## Next
- Obtain and compare complete 29 uppercase and lowercase upright monoline model, correct paths, diacritics, height ratios (including descenders); validate each in print. Add numbers 11–20 only after numeral review. Preserve V1, StudyV2, JLPT. Follow V1 roadmap and Canva rights. User requested Vietnamese primary-school standard; no arbitrary closed 4. Release only after validation and user approval, one deployment. End with mini command.

## R2 — visual reference acquired, 2026-12-15
- Complete upright monoline charts visually inspected at https://primarium.info/handwriting-models/mau-chu-thao-tieng-viet/ ; lowercase/numerals https://primarium.info/wp-content/uploads/2023/10/Vietnam_Upright-LC-Mono.webp ; uppercase https://primarium.info/wp-content/uploads/2023/10/Vietnam_Upright-UC-Mono.webp. Charts explicitly reference Decision 31/2002. Ministry's equipment list 02/VBHN-BGDĐT (2024) also distinguishes type 1 and type 2. No official digital font identified.
- All 29 upper + 29 lower letter shapes now independently redrawn against charts (22 base letters per case plus 7 variants); numbers type 1 including open-top 4 and crossed 7. Uppercase and ascenders generally 5 li, lowercase body 2 li, numeric height 4 li; baseline 76 with 12 viewbox units/li. Added horizontal and vertical guide grid, consistent model/tracing geometry, smaller dots. Not a claim of exact optical compliance: independently drawn Bézier approximations need visual review by a handwriting teacher.
- Script evaluated and all 40 pages generated without JS errors. Browser PDF print and full build pending; Safari/iPhone remains untested. No Production change in this commit. Next: CI browser print tests and typecheck/test/build; fix geometry defects, release only after gate. No scope changes to JLPT.

## CI checkpoint
- 1935c8803b2974b443d4fbdb6c9498bccdb9dcde contains the corrected artwork. CI run 49542736815 failed before rendering because Playwright 1.58.2 does not support Ubuntu 26.04. Pinned runner ubuntu-24.04 in commit 1a9bc286dcef6f2e1ee5f148b921a1a85a7314c2; run 49542857802 started. No code regression established. No repeat of successful JS coverage needed.
- When run succeeds, check latest main; release only public/tieng-viet.html and docs/VIETNAMESE-V2.md (exclude branch-only CI/Vercel config). User already authorized V2 release after validation. Confirm deployment READY and actual route. Keep V1 if failed. Manual visual fidelity remains approximate, actual Safari print and educator verification remain NOT RUN; report explicitly, no certified-standard claim. Next phases only after V2 review.

## Release gate — 2026-12-15
- Run 49542857802 SUCCESS at tested commit 1a9bc286dcef6f2e1ee5f148b921a1a85a7314c2; worksheet blob 74036521d1581377628c17f624a02a72513272a8 equals checkpoint blob. Chromium mobile viewport exported 11 number and 29 alphabet pages, exactly A4, no page errors or blank extra pages. Next typegen, tsc, 73 test files / 685 tests and prebuild 34 files / 284 tests PASS; build PASS. No repeat required.
- User authorized release. Release only HTML and this checkpoint, preserve all JLPT and app code. The drawn shapes remain reference-based approximations, not certified official glyphs; actual iPhone/Safari print and educator optical review are unverified. V2 does not include 11–20 or Canva assets yet.
- Next: verify Vercel READY and actual route, review V2 physical print and all letter forms with official chart; correct issues before extending numbers 11–20 and improving illustrations. No unnecessary builds.
