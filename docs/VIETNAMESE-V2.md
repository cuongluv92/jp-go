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

## Font correction — 2026-12-15
- Replaced hand-drawn letter approximations with Playwrite VN, a localized cursive font by TypeTogether, based on Primarium research into Vietnam's official upright monoline handwriting model. It is not itself an official MOET digital font; Primarium explicitly says no official digital typeface exists. Sources: https://primarium.info/handwriting-models/mau-chu-thao-tieng-viet/ ; https://github.com/TypeTogether/Playwrite ; font licence SIL OFL 1.1 https://github.com/TypeTogether/Playwrite/blob/main/OFL.txt
- Uses Google Fonts CSS delivery (Playwrite VN variable weight 100–400) to keep app assets light; page blocks printing until Vietnamese glyphs load. Dotted trace glyphs use an SVG dot pattern over the Playwrite VN glyph. Numerals remain custom vector paths; 4 is open-top, 7 crossed, matching type 1 chart; numeral visual comparison is approximate.
- Official standard nuance: Decision 31/2002/QĐ-BGD&ĐT is the handwriting model; the official school model is cursive, not plain print. Ministry Circular 37/2021/TT-BGDĐT equipment appendix specifies type 1 lower/uppercase letters and type 1 digits, and also mentions uppercase/digit type 2. This V2 chooses upright monoline, type 1. Sources: https://datafiles.chinhphu.vn/cpp/files/vbpq/2022/01/37-bgddt.pdf ; https://thuvienphapluat.vn/van-ban/Giao-duc/Quyet-dinh-31-2002-QD-BGD-DT-mau-chu-viet-truong-tieu-hoc-87903.aspx
- Browser print CI is rerun only for the changed static HTML/font; prior full npm ci/typegen/typecheck/test/build passed on run 49542857802 and app TypeScript/navigation code is unchanged. After font validation, merge only public/tieng-viet.html and docs/VIETNAMESE-V2.md; exclude validation workflow and branch-only vercel config. Wait for Vercel Production READY before reporting release. JLPT/StudyV2 remain untouched.

## Release gate — passed, 2026-12-15
- Main already had a prior V2 release commit 5dc8b94baa426780263642ca696c4b5f818ca28d, Vercel Production deployment dpl_8VoSTWs9w7bppYczocqy7vCAz7jU READY and alias jp-goo.vercel.app. This was verified before replacing the approximated letter paths.
- The updated worksheet uses Playwrite VN (TypeTogether), based on Primarium's documented Vietnamese upright monoline cursive model; it is not an official MOET-issued digital font. Google Fonts serves the OFL 1.1 font; page waits for Vietnamese glyph font load before enabling print. Attribution/licence and sources are above.
- Numerals use separate custom type-1 vector paths; CI verifies numeral 4 is open-top and numeral 7 has a crossbar.
- Latest browser print validation: run 49544958195 SUCCESS on commit 1482527bdb9ed4a36cf31a1db3c9790e8de89d1b. Font binary HTTP 200 and Playwrite VN font loaded; PDF checks passed: 11 number pages + 29 letter pages, all A4 portrait, valid dotted glyph bounds, no page JS errors. Prior full Next npm ci/typegen/typecheck/test/build passed in run 49542857802; only public static HTML and docs changed after that. No TypeScript/navigation or JLPT files touched.
- Approved release: copy only public/tieng-viet.html and docs/VIETNAMESE-V2.md onto latest main tree; do not copy branch-only CI workflow or vercel.json. Then verify Vercel deployment READY, alias jp-goo.vercel.app and actual public route. Keep existing V2 deployment as rollback candidate.
- Remaining limitation: iPhone Safari print has not been physically tested. Browser Chromium PDF is validated. No claim of formal handwriting-teacher approval.
