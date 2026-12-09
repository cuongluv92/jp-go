# Private JLPT ingestion (Chat → GitHub Actions)

## Security / cost setup, once
This repository is public. Never commit question text, source PDFs, answer keys, private Dropbox links, credentials, manifests or media. Logs are public; this workflow emits only status codes/counts. No source artifacts or caches are uploaded. Standard GitHub-hosted runner only; no paid runners or AI/OCR API. Confirm R2 current usage and the account's billing limits before enabling. Max per run: one paper, 150 MiB input, 100 files/objects, 200 questions, 10 minutes; not an account-wide spending cap.

Create GitHub environment **jlpt-import** at https://github.com/cuongluv92/jp-go/settings/environments
Restrict deployment branches to **main only**. Keep environment secrets out of repository-level secrets. Restrict writes to main to trusted reviewed changes; do not approve untrusted workflow changes. Leave `JLPT_IMPORT_ENABLED=no` until the environment is configured and the source rights are confirmed.

Environment variables (non-secret):
- DROPBOX_SOURCE_ROOT: /n5-n4 (or the appropriate authorized root)
- R2_ENDPOINT: existing S3 HTTPS endpoint (Cloudflare R2 dashboard)
- R2_BUCKET: existing private media bucket (same as Vercel MEDIA_BUCKET)
- SUPABASE_URL: https://frqujwlswqmtsxnqnwwc.supabase.co
- JLPT_IMPORT_ENABLED: no, then yes only when ready

Environment secrets:
- DROPBOX_APP_KEY, DROPBOX_APP_SECRET, DROPBOX_REFRESH_TOKEN: create scoped Dropbox app; files.content.read and files.metadata.read only; offline OAuth refresh token. Use App Folder if existing sources can be moved/copied there once, otherwise Full Dropbox read-only; the script restricts paths to DROPBOX_SOURCE_ROOT. See https://developers.dropbox.com/oauth-guide and https://www.dropbox.com/developers/apps. Do OAuth token exchange on a trusted device; never paste secrets into Chat or a public repository.
- R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY: separate bucket-specific Object Read & Write token at https://dash.cloudflare.com/; retain Vercel's existing read-only token. See https://developers.cloudflare.com/r2/get-started/s3/.
- SUPABASE_IMPORT_KEY: dedicated server-only Supabase secret key for this importer, not the browser anon key. This credential bypasses RLS; environment main-only access is mandatory. Do not send it to Chat, and rotate/revoke it if compromise is suspected.
- JLPT_IMPORT_OWNER: existing private paper owner's UUID (Supabase dashboard; match owner of n5-2010-2011). Never log it.

## Run from Chat
The Chat GitHub connector can commit a non-sensitive request file on main; push triggers Actions even though the repository's default branch is not main. The connector cannot directly create Secrets or dispatch a fresh workflow run. Initial request is disabled.
```json
{"mode":"probe","slug":"n5-2012-12","requestId":"pilot-1"}
```
Set this in ops/jlpt-import-request.json after setup. The probe retrieves the two actual N5 Dec 2012 source files, validates Dropbox block hashes/file signatures, and HEAD-checks the already released N5 2010–2011 media in the existing bucket. No new R2 objects or database rows. This proves read access, not write or exam transcription accuracy. A separate real import is required after review.

## Real import
Review the original PDF, answer key and audio; never infer missing questions or month. Use the manifest schema in docs/jlpt-private-import.md. Put the reviewed manifest and referenced source/assets under Dropbox SOURCE_ROOT/reviewed/<slug>/; exact original full audio bytes; use content-addressed media object keys containing the first 16 characters of SHA-256.
Change only the request file to mode=import, the verified slug, and a unique requestId. The runner downloads original files privately, checks Dropbox hash + reviewed SHA-256 and preflight, uploads new media to R2 without overwriting mismatched content, GET-checks SHA-256, then stages Supabase ready=false. Existing ready papers are skipped; existing unready papers are never overwritten. If staging fails, inspect via Supabase and R2 before retry; do not delete existing data. No automatic publication without content/rights/answer and playback verification. After Chat verifies the staged paper and media, set that exact paper ready=true using the existing owner-scoped workflow. No Vercel rebuild necessary for new data.

This automation handles verified structured bundles, not automatic reliable transcription from arbitrary scanned PDFs/RAR. Raw document extraction and independent answer review still need a private processing path; the first pilot is intentionally read-only. The existing database level constraint must support N3–N1 before importing those levels. Do not enable bulk processing until one full real paper is verified.
