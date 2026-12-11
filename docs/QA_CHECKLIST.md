# QA CHECKLIST  (✅ lulus / ❌ gagal / ⏳ belum diuji) — tulis bukti/cara verifikasi di samping tiap item
## Routes
- ⏳ / · ⏳ /universe · ⏳ /universe/[category] · ⏳ /explore/[slug] · ⏳ /learn/[slug] · ⏳ /challenge/[slug] · ⏳ /about · ⏳ 404
## Viewer
- ⏳ model load · ⏳ mesh->metadata · ⏳ select/highlight · ⏳ explode slider · ⏳ assemble restore exact
- ⏳ orbit · ⏳ pan · ⏳ zoom · ⏳ hide/show · ⏳ isolate · ⏳ X-Ray + restore · ⏳ labels · ⏳ layers · ⏳ reset
## Modes
- ⏳ Learn prev/next + progress · ⏳ Assembly validate/hint/reset/retry · ⏳ Challenge score/explanation/retry
## Quality
- ⏳ progress persist (refresh) · ⏳ storage unavailable fallback · ⏳ mobile bottom sheet · ⏳ reduced motion
- ⏳ WebGL off fallback · ⏳ keyboard nav + focus ring · ⏳ intro skip + tidak berulang · ⏳ no console errors
## Build
- ⏳ typecheck · ⏳ lint · ⏳ test · ⏳ build

## Phase 1 · 2026-12-11

- ✅ `/` dan `/about` pada `out/` melalui Playwright Edge headless. Uji mengikuti navigasi dan memeriksa error konsol serta respons HTTP.
- ✅ Intro dalam sesi, skip Escape dan tombol, replay, dan reduced motion. Uji layout mobile pada lebar 390 px.
- ✅ SVG wordmark 400 px dalam intro, favicon 16/32/48 px dari directory ICO, aset merek melalui HTTP, dan kartu Open Graph 1200×630.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-1.log).
- ⏳ WebGL dan mobile fisik. Phase 1 memakai ilustrasi statis.

## Phase 2 · 2026-12-11

- ✅ `/universe`, keempat `/universe/[category]`, `/universe/engineering/watch`, 404 tematik, dan link katalog ke detail. Bukti `qa/catalog.spec.ts` pada static export.
- ✅ Validasi konten termasuk referensi rusak dan duplikasi nama node. Bukti `src/data/schema.test.ts`.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-2.log).

## Phase 3 · 2026-12-11

- ✅ `/explore/watch/` dan transisi dari detail objek. Uji membuka WebGL, memilih mesh dan komponen teks, mencari, deselect, menggerakkan slider dan Assemble.
- ✅ Orbit, pan, zoom, reset kamera. Uji memeriksa matriks WebGL setelah perintah keyboard dan toolbar.
- ✅ Registrasi semua mesh Watch, error node tak dikenal, interpolasi linear, quaternion slerp, dan pemulihan endpoint assembled. Bukti Vitest.
- ✅ Fallback dengan WebGL dinonaktifkan. Deskripsi komponen tetap terbaca.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-3.log).
- ⏳ Import aset GLB produksi. Belum ada aset berlisensi.

## Phase 4 · 2026-12-11

- ✅ Hide/show, isolate dan Escape, filter layer, X-Ray, labels, reset model dan kamera. `qa/viewer.spec.ts` mencoba kontrol pada Watch WebGL. Vitest memeriksa visibility dan material original setelah X-Ray.
- ✅ Tree memiliki pilihan teks dan fokus berpindah dengan panah. Panel mobile dibuka, komponen dipilih, dan sheet diubah ke Half, Full serta Compact pada viewport 390 px.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-4.log).

## Phase 5 · 2026-12-11

- ✅ Learn Watch, Previous/Next, langkah terakhir setelah reload, dan canvas kontinu saat berpindah mode. `qa/modes.spec.ts`.
- ✅ Assembly Watch, target, gagal posisi, Hint, Retry, pasang dan snap melalui kontrol keyboard, persist, Reset. Radius dan urutan opsional diuji Vitest.
- ✅ Challenge Watch, delapan soal, skor, feedback, retry dan best score setelah reload. Jalur teks diuji dengan WebGL mati.
- ✅ Penyimpanan lokal key berversi dan fallback jika gagal. `src/lib/progress.test.ts`.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-5.log).
