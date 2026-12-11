# DECISIONS
Format: tanggal — keputusan — alasan.

- Static export (`output: 'export'`) — menjamin frontend-only.
- Assembly sebagai mode di `/explore/[slug]?mode=assembly` — tanpa route tambahan di luar daftar.
- Objek acuan end-to-end: Mechanical Watch.
- Prototype models dari primitif + badge PROTOTYPE sampai GLB berlisensi tersedia.

- 2026-12-11 — Kerjakan Phase 1–6 secara berurutan dalam satu sesi sesuai instruksi pengguna. Hasil tiap gate dicatat sebelum commit per fase.
- 2026-12-11 — Gunakan font lokal Latin melalui `next/font/local` agar build dan runtime tidak bergantung pada CDN font. `fontkit` membaca TTF Space Grotesk resmi untuk outline; `sharp` menghasilkan aset raster.
- 2026-12-11 — Gunakan CSS pada token DALAM dan Tailwind, serta komponen native untuk dialog dan kontrol dasar. Paket `@playwright/test` dan `serve` dipakai untuk menguji static export di Edge pada mesin ini.
- 2026-12-11 — Gunakan pnpm 10.33.0 yang diunduh ke cache proyek karena pnpm belum tersedia di PATH dan `npm exec` gagal memperoleh lock di Windows.
- 2026-12-11 — Normalisasi nama payload RSC static export di Windows setelah `next build`. Edge mereproduksi mismatch direktori versus nama bertitik pada [Next.js #85374](https://github.com/vercel/next.js/issues/85374).
- 2026-12-11 — Tambahkan `/universe/[category]/[slug]/` sebagai detail objek publik yang menjembatani katalog dengan explorer. Halaman memuat deskripsi dan daftar komponen bahkan sebelum viewer dimuat.
- 2026-12-11 — Gunakan View Transitions API untuk perpindahan antarrute di browser yang mendukungnya, dengan Motion sebagai fallback. Snapshot kartu dan viewport memakai nama per objek. Elemen route lama dilepas dari snapshot berikutnya untuk menghindari duplikasi nama.
- 2026-12-11 — Metadata Watch memakai 10 bagian. Mainspring dan barrel dikelompokkan sebagai satu komponen sesuai ilustrasi konsep. Peta dan istilah jam mengacu pada [Fondation Haute Horlogerie](https://www.hautehorlogerie.org/en/watches-and-culture/library/how-does-a-mechanical-watch-work).
- 2026-12-11 — Viewer memakai Three.js dan `OrbitControls` langsung. Renderer dijadwalkan saat diperlukan. Interpolasi dan pembaruan slider saat animasi berlangsung di luar render React.
- 2026-12-11 — Loader menerima GLB lokal dan decoder Meshopt dari paket Three.js. Node GLB dipetakan memakai nama asli yang dipertahankan oleh GLTFLoader. Watch memakai geometri prosedural DALAM.
- 2026-12-11 — Uji kamera memeriksa upload matriks WebGL. Edge dengan SwiftShader yang dipaksakan memunculkan diagnostik readback dari driver. Gate lulus tanpa memaksakan backend software.
- 2026-12-11 — Isolate menyembunyikan komponen lain. Label berprioritas pada komponen terpilih dan melewatkan kandidat bertumpuk atau terhalang. Sheet mobile mendukung tiga posisi via tombol dan gesture pada handle.
- 2026-12-11 — Rute Explore, Learn dan Challenge berbagi layout atlas agar perubahan mode mempertahankan canvas. Typecheck me-refresh tipe rute sebelum `tsc --noEmit` agar perpindahan berkas layout tidak memakai tipe build sebelumnya.
- 2026-12-11 — Smartphone, Human Heart, dan Flower menggunakan geometri DALAM dan ilustrasi vektor lokal. Geometri prosedural digabung menurut material di dalam satu komponen untuk mengurangi draw call sambil mempertahankan pemetaan ID.
- 2026-12-11 — Hero memuat canvas hanya pada desktop yang mengizinkan motion. Poster tetap menjadi fallback dan rotasi berhenti ketika hero di luar viewport.
- 2026-12-11 — `NEXT_PUBLIC_SITE_URL` memasok origin canonical dan discovery. Bawaan pengembangan memakai domain contoh. `NEXT_PUBLIC_BASE_PATH` mendukung hosting di subpath.
- 2026-12-11 — Audit awal homepage menghasilkan Performance 80. Studi Watch pada hero disederhanakan dengan geometri yang dibatch dan material ringan. Fallback fade rute memakai Motion Mini untuk membatasi JavaScript awal.
- 2026-12-11 — Prefetch menunggu intent pointer agar katalog tetap responsif pada kunjungan pertama. Pengaturan ini membawa skor homepage ke 98 di audit akhir. Jalur render viewer yang lulus QA dipertahankan setelah percobaan startup shader asinkron membuat pengujian browser tidak stabil.
- 2026-12-11 — Referensi pengguna menjadi dasar wordmark huruf kecil dengan pintu sebagai huruf l. Palet putih, abu, dan arang dipakai di situs serta aset merek. Keyframe SVG/CSS menyelaraskan gerak tangan, daun pintu, dan langkah figur. Preferensi reduced motion memakai logo statis. Key sesi diperbarui agar pengunjung dapat melihat intro baru.
- 2026-12-11 — Pakai model jantung HuBMAP CCF v1.2 berlisensi CC BY 4.0, dengan pemetaan komponen ke mesh asli. Pertahankan 12 indeks pelajaran jantung agar progres tersimpan tetap membuka tahap yang sesuai. Empat langkah aliran utama bisa dibuka langsung dari panel Belajar.
- 2026-12-11 — Simpan toggle bahasa Indonesia dan Inggris di browser. Ganti label UI dan teks atlas saat itu juga dengan ID progres dan scene 3D yang sama. Static export merender bahasa Inggris untuk muatan awal dan metadata berbagi.
