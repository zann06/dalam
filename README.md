<h1 align="center">
  <img src="public/og.png" width="720" alt="DALAM — Everything has a story inside.">
</h1>

<p align="center"><strong>Atlas 3D interaktif untuk melihat bagaimana benda tersusun dan bekerja.</strong></p>

<p align="center">
  <a href="#jelajahi-atlas">Jelajahi atlas</a> ·
  <a href="#jalankan-di-lokal">Jalankan di lokal</a> ·
  <a href="#build-dan-deploy">Build dan deploy</a>
</p>

## Jelajahi atlas

Putar objek, pisahkan lapisannya, lalu pilih satu komponen untuk melihat fungsi dan posisinya. Mulai dari **Semesta → Objek → Buka penjelajah**. Gunakan **ID / EN** di navbar untuk mengganti bahasa. Pilihan bahasa, langkah belajar, progres merakit, dan skor terbaik tersimpan di browser.

| Objek | Yang bisa dipelajari |
| --- | --- |
| **Jam Mekanik** | Ikuti aliran energi dari pegas utama ke roda gigi, mekanisme pelepas, dan jarum. |
| **Ponsel Pintar** | Lihat bagaimana baterai, papan logika, kamera, dan layar tersusun di dalam rangka. |
| **Jantung Manusia** | Kenali empat ruang, katup, septum, dan otot papilar. Buka **Lihat bagian dalam** untuk menyorot katup mitral. |
| **Bunga** | Pisahkan kelopak, mahkota, benang sari, dan putik untuk mempelajari penyerbukan. |

<p align="center">
  <img src="public/images/heart-model.webp" width="260" alt="Model 3D jantung manusia yang ditampilkan di penjelajah DALAM"><br>
  <sub>Jantung DALAM memakai referensi anatomi HuBMAP berlisensi CC BY 4.0. Jam, ponsel, dan bunga memakai model edukasi orisinal DALAM.</sub>
</p>

### Empat cara belajar

| Mode | Cara pakai |
| --- | --- |
| **Jelajah** | Putar model, pisahkan lapisan, cari komponen, dan lihat bagian dalam dengan Sinar-X. |
| **Belajar** | Ikuti langkah terpandu. Pada jantung, buka **Ikuti aliran darah** untuk lompat ke tahap sirkulasi. |
| **Rakit** | Kembalikan komponen ke posisinya dengan seret, ketuk, atau kontrol keyboard. |
| **Kuis** | Kenali bagian yang disorot, baca penjelasan jawaban, dan coba tingkatkan skor terbaik. |

### Kontrol penjelajah

- **Orbit** dengan seret atau tombol panah saat kanvas mendapat fokus.
- **Geser dan zoom** dengan klik kanan lalu seret atau `W` `A` `S` `D`, serta gulir atau `+` / `−` untuk zoom.
- **Pintasan Jelajah** mencakup `X` untuk Sinar-X, `L` untuk label, `R` untuk mengatur ulang model, dan `Esc` untuk melepas pilihan dan isolasi.
- Di layar kecil, gunakan **Telusuri komponen**. Panel inspeksi bisa diubah ke **Ringkas**, **Setengah**, atau **Penuh**.

Intro logo berjalan sekali per sesi. Gunakan **Lewati intro**, `Esc`, atau **Putar ulang intro** di bawah beranda. Perangkat dengan preferensi reduced motion menampilkan logo statis sejenak.

## Jalankan di lokal

Siapkan **Node.js 24 LTS** dan **pnpm 10.33.0**.

```sh
git clone https://github.com/zann06/dalam.git
cd dalam
pnpm install --frozen-lockfile
pnpm dev
```

Buka [localhost:3000](http://localhost:3000).

## Build dan deploy

DALAM memakai Next.js, TypeScript, dan Three.js. Hasil build berupa situs statis di `out/`. Data model dan aset dibundel bersama situs, sementara pengaturan dan progres disimpan di browser.

```sh
pnpm build
pnpm exec serve out
```

Unggah isi `out/` ke host statis. Atur variabel berikut **sebelum build** jika situs akan dipublikasikan.

| Variabel | Penggunaan | Contoh |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origin HTTPS produksi untuk URL kanonis, sitemap, dan metadata berbagi. | `https://atlas.example.org` |
| `NEXT_PUBLIC_BASE_PATH` | Prefix jika situs berada di subfolder, misalnya GitHub Pages untuk repositori proyek. Kosongkan jika situs berada di root domain. | `/dalam` |

Pertahankan `404.html` dan `.nojekyll` dari hasil ekspor. Setelah deploy, uji tautan langsung ke halaman seperti `/explore/heart/` dan buka `/sitemap.xml`.

## Verifikasi

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:browser
```

Playwright menguji hasil ekspor di `out/`. Konfigurasi memakai Edge jika tersedia di Windows, Chromium bawaan Playwright, atau executable yang ditentukan lewat `DALAM_QA_BROWSER`. [GitHub Actions](.github/workflows/quality.yml)

## Dokumentasi

- [Arsitektur](docs/ARCHITECTURE.md) dan [skema model](docs/MODEL_SCHEMA.md)
- [Panduan aset](docs/ASSET_GUIDE.md) dan [kredit serta lisensi](docs/ASSET_REGISTER.md)
- [Identitas visual](docs/BRAND.md)
