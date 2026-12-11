# QA CHECKLIST  (✅ lulus / ❌ gagal / ⏳ belum diuji) — tulis bukti/cara verifikasi di samping tiap item
## Routes
- ✅ `/`, `/universe/`, empat kategori dan detail objek, `/explore/[slug]/`, `/learn/[slug]/`, `/challenge/[slug]/`, `/about/`, Assembly query dan 404. [Respons HTTP](qa/static-export.log).
## Viewer
- ✅ Empat model prosedural termuat. Registry, select/highlight, lerp dan slerp, endpoint Assemble, orbit, pan, zoom, hide/show, isolate, X-Ray, label, layer, reset. Bukti Vitest dan `qa/viewer.spec.ts` serta `qa/production.spec.ts`.
- ✅ GLB jantung HuBMAP berlisensi CC BY 4.0 dan diverifikasi dalam `src/engine/loader/heart.test.ts`.
## Modes
- ✅ Learn previous/next, progress resume, Assembly validate/hint/reset/retry, dan Challenge score/explanation/retry. Uji end-to-end Watch di `qa/modes.spec.ts`.
## Quality
- ✅ Persist setelah refresh, fallback storage, bottom sheet, reduced motion, WebGL off dan context restore, shortcut keyboard, skip/replay intro, serta pemeriksaan error konsol dalam alur uji.
- ⏳ Pengujian layar sentuh fisik dan GPU mobile fisik.
## Build
- ✅ Typecheck, lint, unit test dan static build. [Output Phase 6](qa/phase-6.log).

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

## Phase 6 · 2026-12-11

- ✅ Smartphone, Human Heart, dan Flower memuat scene, memperlihatkan badge prototype, memilih komponen, dan berpindah antara assembled dan exploded. Vitest memeriksa pemetaan mesh ke seluruh komponen.
- ✅ Metadata title/description, Open Graph, Twitter card, theme-color, sitemap, robots, manifest dan 404. `qa/production.spec.ts` dan [uji npx serve out](qa/static-export.log).
- ✅ Simulasi WebGL context lost/restored dan arah balik viewport ke detail objek. Logo SVG di 16, 48, 96, 120, 250, dan 400 px. Hero menyimpan node canvas ketika intro menutup.
- ✅ Learn tetap berjalan ketika pembacaan localStorage diblokir.
- ✅ Lighthouse 13.8.0 desktop pada Edge menghasilkan Performance 98 untuk homepage dan Accessibility 100 pada homepage serta semua sampel Watch. [Audit](qa/lighthouse.log).
- ❌ Watch belum konsisten mencapai Performance 85. Tiga skor desktop adalah 75, 89, dan 81.
- ✅ Sampel 1,8 detik dari draw WebGL Watch mencapai sekitar 120 fps pada desktop dan emulasi viewport mobile. [Bukti](qa/viewer-fps.log).
- ⏳ Frame rate pada perangkat mobile fisik. Ukuran dan lisensi GLB final masih tertunda.
- ✅ `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm test:browser`. [Output asli](qa/phase-6.log).

## Identitas pintu · 2026-12-11

- ✅ Wordmark pintu pada navbar, footer, dan halaman About. Uji browser memeriksa aset SVG, favicon, ikon Apple, dan ukuran kartu Open Graph.
- ✅ Figur meraih daun pintu dan berjalan melewati ambang. Pratinjau desktop memeriksa pose pada empat tahap. `qa/home.spec.ts` memeriksa bahwa pintu terbuka sebelum figur menyelesaikan langkah pada viewport 390 px.
- ✅ Skip, Escape, replay, reduced motion, dan logo di navbar setelah intro. Tidak ada overflow horizontal pada lebar viewport 320, 390, 701, 768, 1024, dan 1440 px di Edge.
- ✅ Poster hero dan pohon komponen explorer berfungsi pada Edge dengan WebGL dimatikan. Uji WebGL reguler mencakup empat model.
- ✅ `pnpm brand`, `pnpm typecheck`, `pnpm lint`, `pnpm test` (20 lulus), `pnpm build`, dan `pnpm test:browser` (13 lulus).
- ⏳ Pengujian perangkat mobile fisik.

## Anatomi dan bahasa · 2026-12-11

- ✅ `src/engine/loader/heart.test.ts` memuat GLB HuBMAP lokal, mendaftarkan 10 struktur, dan menguji perpindahan posisi setiap komponen.
- ✅ `src/lib/i18n.test.ts` memeriksa terjemahan kategori, model, bagian, pelajaran, dan jawaban kuis.
- ✅ Uji Edge berpindah bahasa sambil mempertahankan model, pilihan katup, tingkat pemisahan, langkah belajar, dan jawaban kuis.
- ✅ Pratinjau Edge memeriksa kartu jantung dan tampilan bagian dalam. Homepage Indonesia diperiksa pada viewport 320, 390, 520, 768, 1024, dan 1440 px.
- ✅ Typecheck, lint, 22 unit test, build statis, dan 15 tes browser Edge lulus.
- ⏳ Pengujian perangkat mobile fisik.
