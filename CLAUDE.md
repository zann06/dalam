# CLAUDE.md — DALAM

Baca `HANDOVER.md` sampai habis sebelum mengerjakan apa pun. Itu sumber kebenaran produk.

## Aturan singkat
- Frontend-only. DILARANG: backend, API, auth, DB, CMS, cloud sync. (Next.js `output: 'export'`)
- Inspect repo dulu sebelum mengubah. Jangan overwrite membabi buta.
- Satu fase per sesi (lihat `prompts/`). Berhenti dan laporkan di akhir fase.
- Jangan klaim selesai tanpa implementasi + uji + bukti. Jangan buat tombol dekoratif.
- Placeholder 3D harus ditandai `PROTOTYPE`. Jangan karang lisensi/atribusi.
- Engine (`src/engine`) murni TypeScript + Three.js, tanpa React. Jangan rerender React tiap frame.
- Jalankan `pnpm typecheck && pnpm lint && pnpm test && pnpm build` di akhir tiap fase; laporkan output asli.
- Catat keputusan di `docs/DECISIONS.md`, status di `docs/STATUS.md`.

## Skills proyek (.claude/skills)
dalam-engine, dalam-asset-pipeline, dalam-content-authoring, dalam-qa-gate, dalam-design-system.
