# N5 source inventory — audit snapshot 2026-12-10

Source root inspected: Dropbox `/アプリ/jp-go-jlpt-import/JLPT/N5`. Hashes below are SHA-256 of the exact Dropbox files materialized for this audit. Audio durations come from successful `ffprobe` decoding; this verifies container/decode only, not that spoken content matches a transcript.

## Existing N5 papers in Production

| Period | Dropbox PDF | PDF SHA-256 | Audio | Audio SHA-256 | Duration |
|---|---|---|---|---|---:|
| 2010–2011 | `N5-2010-2011年.pdf` | `6277e9ba5b18e43a572ec93a6b7cadced911b8744c5605ff661632a0247cf6a6` | `Nghe N5-2010-2011年.m4a` | `880f22485b45ed6970182799ca4567ea6645972b42923a166f3d29a9ac9f62ae` | 1712.901 s |
| 2012-12 | `N5-2012年12月.pdf` | `4320847c1f89415c21169ad9e24dfec3b4d534c5c2594726125ccacded5facab` | `Nghe N5-2012年12月.m4a` | `88afeee93f0bb0b4311f016fa4d1f19a0035c7f5c1cece1ed88dffa3d9345557` | 1843.958 s |
| 2013-07 | `2013年7月N5真题 [Edited].pdf` | `e1e787b10f29adee65e1fc4e7a165e9a6e6a29e6b521f82d37cb0c2479b0fe05` | `Nghe N5-2013年7月.mp3` | `ad43948e6dd89cdff016377488284745e2539879a9d7cf14cab14a2a963aba1d` | 1779.409 s |
| 2017-07 | `N5-2017年-7月.pdf` | `00abb65816b435fd153054902c8b059ad5a842e9b15f80aed8f75443dada136b` | `Nghe N5-2017年7月.m4a` | `7c8f8d2827b19a1e34e2271fe50f0513989dbac3f69606a804d600fb0a49e5d1` | 1709.950 s |

Audio formats: 2010, 2012, 2017 AAC stereo 44.1 kHz; 2013 MP3 stereo 44.1 kHz. All four audio files decode locally. The 2010 and 2017 tracks have high but non-identical signal similarity in the prior audit; their SHA-256 and durations differ. Keep them separate. Semantic script/audio matching remains a separate QA gate.

Four 2010–2011 theory image entries remain held because the R2-served image bytes have not been visually read back: app question indexes 14, 26, 27, and 60. Their current private object keys are `private-jlpt/n5-vocab-15.webp`, `private-jlpt/n5-3-1.webp`, `private-jlpt/n5-3-2.webp`, and `private-jlpt/n5-7-1.webp`. The database references all resolve; source answer numbers are 4, 2, 4, and 3 respectively. This does not substitute for checking the bytes actually served by the private media endpoint.

## Additional source-complete candidates

### 2018

- PDF: `N5-2018年.pdf`
- PDF SHA-256: `604220381a3cbdbf89647b2d315b0f72af870a789779b8cd85a14516078c900e`
- Audio: `Nghe N5-2018年.m4a`
- Audio SHA-256: `d09cb4f18006cca4350bec478341683353f897b4cbdf570a482e39be90ee98f1`
- Audio decode: AAC stereo 44.1 kHz, 1730.593 s.
- Existing Supabase audit has a 91-question reviewed-content draft and 16 media crops. Content, answers, and the recorded private-study usage basis are true; audio and image final checks are false; `publish=false`.
- All 16 source-page crops were visually inspected locally in this audit. The two narrow text crops (v13/v15) contain the full option lines. This is source-crop inspection only; it does not prove that R2-served bytes or audio semantics have passed.
- The official reference-audio comparison was blocked because the reference download failed. Do not mark spoken-content matching as verified from filename or duration alone.

### 2021-12

- Question PDF: `Đề N5 T12-2021 Mark.pdf`
  - SHA-256: `284c73e4cf4b55f6bd1f6b2d1fb7579beb5cf1002fe36d28ed1e242d48669a67`
- Answer PDF: `Đáp án đề N5 T12-2021 Mark.pdf`
  - SHA-256: `0930698c1f90fc32d0fbc68ff9382ec68c09d201fddf0d36aaa35b0bceea4617`
- Script PDF: `Script Nghe N5 T12-2021 Mark.pdf`
  - SHA-256: `c40e4ddf0ed47155067b604d354f3f129db0fffd86f5975fd25021ca33002aa2`
- Audio: `Nghe N5 T12-2021 bản chuẩn Yuuki Bùi.mp3`
  - SHA-256: `f33f2ef39098d309e5f0373e25af376afb204fd9c166ace64b5e58d21dd28020`
  - Audio decode: MP3 mono 44.1 kHz, 1747.200 s.
- Script/answer PDFs identify Yuuki Bùi and request source credit if re-uploaded/shared. Keep attribution with any permitted private use.
- Existing audit: 67-question source/answer package is only partially reviewed; 16 crops passed technical rendering but not visual review. The companion script remaps two Problem 2 listening items (printed Q4/Q6 are reversed relative to the script's Q4/Q6); the audio order is explicitly still pending. Do not silently swap these questions or answers. Content, answer key, images, audio semantics, and usage rights remain unverified; `publish=false`. HOLD until these gates are completed and the use basis is confirmed.

## PDF-only candidates — not complete exam packages

The following PDFs are present in Dropbox and their final pages visibly contain answer tables. No matching audio file was found in the N5 Dropbox folder during this inventory. Do not publish them as full exams or fabricate audio/transcripts.

| Period | File | SHA-256 | Status |
|---|---|---|---|
| 2015-12 | `Đề thi JLPT N5 tháng 12 năm 2015.pdf` | `3f8eae6cce9a9bb5c0d4229de732f6aa0580e2736d8cbf8e7206373990001a8e` | PDF/answer tables present; audio missing |
| 2016-07 | `Đề thi JLPT N5 tháng 7 năm 2016 .pdf` | `4b21805c6e0b7d30bbb6ed6c78c1c371fe21980227b71fd7e22a618ab9e0535c` | PDF/answer tables present; audio missing |
| 2016-12 | `Đề thi JLPT N5 tháng 12 năm 2016 .pdf` | `d7aa3eb57bac05c5a8b080c0c3255b7309c9ee633821803236f550a87a3190db` | PDF/answer tables present; audio missing |
| 2017-12 | `Đề thi JLPT N5 tháng 12 năm 2017 .pdf` | `40f7c12f864853ee118f79dc1d580f36ffef181e615ddbefc19215b733fe660d` | PDF/answer tables present; audio missing |

## External reference availability

- LearnWithSubs N2 2023-12 listening was inspected for layout and study interactions.
- LearnWithSubs is used only as an N2 UI/interaction reference. Its exam material is N1–N3, not N5. No further N5 route access is needed or authorized; no N2/N3 transcript, answer, audio, or translation is imported into N5.
- No other external exam source was used for this inventory.

## Release disposition

- Current Production: preserve the four existing N5 papers and their 351 questions.
- Candidate 2018: HOLD for audio semantics/R2 readback final checks; source crops locally inspected.
- Candidate 2021-12: HOLD for content, answer, image, audio, and usage-right review; preserve source attribution.
- 2015/2016/2017-12: HOLD for missing matching audio.
- 2022-12: answer-reference inventory only; no complete N5 source package found in the current Dropbox N5 folder.
