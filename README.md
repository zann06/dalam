# DALAM Handover Kit

Isi:
- HANDOVER.md — master spec produk (sumber kebenaran)
- CLAUDE.md — aturan singkat, terbaca otomatis oleh Claude Code
- .claude/skills/ — 5 skill proyek (engine, asset-pipeline, content-authoring, qa-gate, design-system)
- docs/ — ARCHITECTURE, DECISIONS, MODEL_SCHEMA, ASSET_GUIDE, ASSET_REGISTER, QA_CHECKLIST, STATUS, DEPENDENCIES
- prompts/ — prompt siap salin per fase
- scripts/setup.sh — scaffold Next.js + install library

## Langkah
1. Ekstrak zip ke folder proyek kosong (mis. `dalam/`), `git init`.
2. `bash scripts/setup.sh` (butuh Node LTS + pnpm).
3. Set `next.config`: `output: 'export'`, `images: { unoptimized: true }`. Tambah script `typecheck` dan `test`.
4. Buka Claude Code di folder itu, tempel isi `prompts/00-START.md`.
5. Tiap fase selesai: `pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm dev`, baru pakai prompt fase berikutnya.
6. Sesi baru / konteks penuh: pakai `prompts/99-RESUME.md`.

Kalau bukan Claude Code: rename `CLAUDE.md` jadi `AGENTS.md`; isi skill bisa ditempel sebagai konteks manual.
