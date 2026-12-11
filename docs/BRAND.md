# Identitas DALAM

Wordmark DALAM mengikuti referensi yang diberikan. Huruf kecil digambar sebagai vektor. Huruf **l** berbentuk pintu dengan figur di ambang. Ikon ringkas memakai pintu dan figur yang sama.

| Warna | Hex | Penggunaan |
| --- | --- | --- |
| Putih lembut | `#F8F8F7` | Latar situs dan intro |
| Putih | `#FFFFFF` | Kartu, panel, dan teks pada tombol utama |
| Abu terang | `#ECECEB` | Latar ilustrasi dan kanvas 3D |
| Arang | `#191919` | Wordmark, teks utama, fokus, dan tombol utama |
| Abu gelap | `#626260` | Label sekunder |

Gunakan wordmark horizontal mulai sekitar 96 px dan ikon ringkas untuk ukuran yang lebih kecil. Pertahankan proporsi dan beri ruang di setiap sisi. Tipografi antarmuka memakai Space Grotesk, Inter, dan IBM Plex Mono.

Intro dimulai dengan daun pintu tertutup. Figur meraih gagang, membuka pintu, lalu berjalan keluar dan menyatu dengan wordmark. Logo berpindah ke navbar sambil latar memudar. Intro berjalan sekitar 4,6 detik di desktop dan 3,1 detik di mobile. Reduced motion menampilkan logo statis sebentar. Tombol Skip intro dan Replay intro tersedia. Intro otomatis berjalan sekali per sesi browser.

`pnpm brand` memakai geometri dari `src/components/brand/outlines.json` untuk menghasilkan wordmark SVG, ikon SVG, favicon 16/32/48 px, ikon Apple 180 px, dan kartu Open Graph 1200 × 630. Komponen `Wordmark` memakai geometri yang sama di situs. Lisensi OFL font disimpan bersama fail WOFF2 di `src/styles/fonts/`.
