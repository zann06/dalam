# STATUS

## Ringkasan produksi

| Fitur | Status | Bukti |
| --- | --- | --- |
| Homepage, brand, intro, katalog, detail objek, dan 404 | ✅ | Playwright menguji navigasi, preferensi reduced motion, skip dan replay, ukuran logo, serta kontinuitas canvas hero. |
| Explorer dan empat mode | ✅ | Watch diuji dari pemilihan mesh sampai Assemble, termasuk semua kontrol viewport. Learn, Assembly, dan Challenge diuji end-to-end pada Watch. Model tambahan memakai pipeline yang sama dan masing-masing dibuka, dipilih, diexplode, serta dirakit kembali di browser. |
| Penyimpanan lokal dan fallback | ✅ | Progress dilanjutkan setelah reload. Uji mencakup storage diblokir, WebGL mati, dan pemulihan context. |
| Ekspor dan discovery | ✅ | `npx serve out` mengembalikan 200 untuk 23 halaman, empat URL Assembly, dan tiga berkas discovery. URL dibangkitkan melalui static export, dengan 404 tematik untuk URL invalid. |
| Referensi anatomi dan prototipe | ✅ | Jantung memakai GLB HuBMAP dengan 10 struktur yang dapat dipilih. Jam, ponsel, dan bunga memakai geometri prosedural dan diberi label prototipe. [Asset Register](ASSET_REGISTER.md). |
| Deploy ke host publik | ⏳ | Panduan deploy statis tersedia di [README](../README.md). Origin produksi ditentukan melalui `NEXT_PUBLIC_SITE_URL`. |

Gate akhir lulus dengan 20 unit test dan 12 uji browser Edge. [Output asli](qa/phase-6.log) dan [pemeriksaan HTTP serta ukuran bundle](qa/static-export.log).

## Pengukuran build akhir

| Halaman | Performance Lighthouse desktop | Accessibility | JavaScript awal |
| --- | --- | --- | --- |
| Homepage | 98 | 100 | 597,1 KiB mentah, 187,1 KiB gzip |
| Explorer Watch | 81 median dari 75, 89, dan 81 | 100 pada tiga run | 745,7 KiB mentah, 231,8 KiB gzip |

Total JavaScript yang diterbitkan adalah 1.571,1 KiB mentah dan 456,4 KiB gzip. LCP terukur 0,6–0,8 detik dan CLS 0. Target Performance 85 masih terbuka untuk explorer Watch. [Audit Lighthouse](qa/lighthouse.log).

Sampel Watch dengan interaksi zoom kontinu di Edge headless mencapai sekitar 120 fps pada viewport desktop 1440×900 dan emulasi mobile 390×844. Pengukuran berlangsung 1,8 detik per viewport. [Sampel frame](qa/viewer-fps.log).

## Batasan

- Jam, ponsel, dan bunga memakai geometri prototipe yang disederhanakan untuk pembelajaran. Model jantung menampilkan ruang, katup, septum, dan otot papilar. Pembuluh besar dibahas dalam panduan aliran darah. Perakitan menilai jarak terhadap target dan urutan opsional.
- Chrome/Edge headless dipakai untuk QA interaktif. Perangkat mobile fisik serta deployment pada keempat host belum diuji.

## Phase 1 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Homepage lengkap, navigasi, footer, `/about` | ✅ | Playwright melewati homepage dan navigasi About tanpa respons gagal atau error konsol. Viewport 390 px tanpa overflow. |
| Logo SVG, monogram, favicon, OG, dan intro | ✅ | Uji memuat semua fail logo, memeriksa ukuran favicon 16/32/48 dan OG 1200×630, serta mencoba Escape, skip, replay dan reduced motion. |
| Katalog dan explorer | ⏳ | Phase 2–6. |

Typecheck, lint, 2 unit test, build, dan 2 uji Edge lulus. [Output Phase 1](qa/phase-1.log).

## Phase 2 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Katalog, empat kategori, detail Watch dan 404 | ✅ | Playwright membuka katalog, memeriksa HTTP 200 di empat kategori dan HTTP 404 untuk kategori serta pasangan kategori/objek invalid. |
| Schema Zod dan rujukan Watch | ✅ | Vitest memvalidasi record, referensi layer dan jawaban, serta deteksi duplikasi nama node. |
| Transisi halaman dan kartu detail | ✅ | Playwright menavigasi dari katalog melalui kategori ke detail. Sesi Edge tanpa warning atau error konsol setelah memperbaiki pemakaian nama snapshot ganda. |

Typecheck, lint, 5 unit test, build, dan 3 uji Edge lulus. [Output Phase 2](qa/phase-2.log).

## Phase 3 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Viewer Watch dan fallback statis | ✅ | Playwright membuka viewer dari detail Watch, melihat WebGL siap, lalu membuka ulang dengan WebGL dimatikan dan membaca komponen melalui teks. |
| Registry, seleksi, dan slider | ✅ | Browser memilih mesh dan komponen dari daftar. Vitest memeriksa semua pemetaan, deteksi node hilang, dan interpolasi hingga posisi assembled/exploded yang ditulis. |
| Orbit, pan, zoom, reset kamera | ✅ | Playwright mengirim perintah kamera dan memeriksa perubahan matriks yang dikirim ke WebGL. |
| GLB final berlisensi | ⏳ | Loader Meshopt tersedia. Watch masih menampilkan `PROTOTYPE MODEL`. |

Typecheck, lint, 9 unit test, build, dan 5 uji Edge lulus. [Output Phase 3](qa/phase-3.log).

## Phase 4 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Hide/show, isolate, X-Ray, labels, layers, reset | ✅ | Playwright mencoba kontrol dan shortcut Watch. Vitest memeriksa kombinasi visibility dan pemulihan material original, termasuk crystal transparan. |
| Component tree dan mobile bottom sheet | ✅ | Playwright menguji panah tree serta snap Compact/Half/Full pada viewport 390 px. |

Typecheck, lint, 11 unit test, build, dan 5 uji Edge lulus. [Output Phase 4](qa/phase-4.log).

## Phase 5 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Learn Watch dan progres | ✅ | Edge mengikuti Next dan Previous, reload, serta memastikan node canvas tetap sama ketika berpindah dari Explore ke Learn. |
| Assembly Watch | ✅ | Edge mengikuti Hint, percobaan meleset di viewport, Retry, pemasangan via keyboard, reload dan Reset. Vitest menguji radius dan urutan. |
| Challenge Watch | ✅ | Edge menyelesaikan delapan pertanyaan melalui fallback teks, membaca feedback, Retry dan memeriksa best score setelah reload. |
| Penyimpanan versi v1 | ✅ | Vitest menguji parsing, record parsial, read/write dan storage yang melempar error. |

Typecheck, lint, 16 unit test, build, dan 7 uji Edge lulus. [Output Phase 5](qa/phase-5.log).

## Phase 6 · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Smartphone, Human Heart, Flower | ✅ | Scene, pemetaan mesh, seleksi, explode/assemble, dan badge prototype teruji. |
| Transisi, assets brand, dan fallback | ✅ | Browser menguji canvas hero ketika intro selesai, logo pada enam ukuran, dua arah detail–explorer, context lost/restored, dan kegagalan localStorage. |
| SEO dan static export | ✅ | 23 halaman dan empat URL Assembly berhasil dimuat, sitemap/robots/manifest tersedia, dan URL invalid mengembalikan 404. |
| Accessibility ≥95 | ✅ | Lighthouse desktop menghasilkan 100 pada homepage dan semua sampel Watch. |
| Performance ≥85 untuk Watch | ❌ | Sampel build yang sama menghasilkan 75, 89 dan 81. Median 81. |

Typecheck, lint, 20 unit test, build, dan 12 uji Edge lulus. [Output Phase 6](qa/phase-6.log).

## Identitas pintu · 2026-12-11

| Fitur | Status | Bukti |
| --- | --- | --- |
| Wordmark pintu dan palet monokrom | ✅ | Logo diperiksa pada intro, header, About, serta aset ikon. Homepage diperiksa secara visual pada desktop dan emulasi mobile di Edge. |
| Intro pintu dan figur | ✅ | Playwright memeriksa urutan gerakan, skip, Escape, replay, reduced motion, dan wordmark di navbar setelah intro. |
| Katalog dan explorer | ✅ | Uji static export, empat model WebGL, dan mode Watch lulus. Poster hero dan inspeksi komponen diperiksa dengan WebGL dimatikan. |

Typecheck, lint, 20 unit test, build, dan 13 uji Edge lulus. Hasil pengujian perangkat mobile fisik masih tertunda. [QA checklist](QA_CHECKLIST.md).

## Anatomi dan bahasa · 2026-12-11

| Fitur | Bukti |
| --- | --- |
| Jantung HuBMAP | GLB lokal sekitar 3,1 MiB, 10 struktur dengan mesh berbeda, poster WebP, tampilan bagian dalam, dan 12 tahap belajar. Vitest memuat GLB dan menguji pemetaan serta transformasi. |
| Bahasa Indonesia dan Inggris | Playwright mengganti bahasa pada label 3D, seleksi katup, pelajaran, dan kuis. Pilihan bahasa serta progres bertahan saat reload. |
| Intro dan kualitas visual | Urutan buka pintu dan langkah figur diuji di browser. Detail tambahan pada jam, ponsel, dan bunga memakai geometri yang dikelompokkan per material. |
