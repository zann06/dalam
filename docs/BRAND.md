# Identitas DALAM

Wordmark DALAM memakai outline Space Grotesk 700 dengan tracking 125 unit desain. Irisan horizontal memisahkan dua bidang dan menggeser bidang atas 19 unit ke kanan. Monogram D memakai irisan yang sama.

| Warna | Hex | Penggunaan |
| --- | --- | --- |
| Obsidian | `#101216` | Latar dan mark pada permukaan terang |
| Bone | `#E9E7E1` | Huruf pada Obsidian |
| Copper | `#D58A5B` | Garis irisan dan fokus |
| Sage | `#A8B4A0` | Informasi sekunder |

Sisakan ruang kosong minimal seperempat tinggi huruf pada setiap sisi. Gunakan wordmark horizontal mulai 96 px dan monogram D mulai 16 px. Pakai varian Bone atau Copper di atas Obsidian, dan Obsidian di atas Bone. Pertahankan proporsi, arah irisan, dan kontras. Hindari peregangan, bayangan, rotasi, dan perubahan warna.

`pnpm brand` membangun outline SVG, favicon 16/32/48 px, ikon Apple 180 px, dan kartu Open Graph 1200 × 630 dari sumber lokal. Komponen `Wordmark` menerima `variant`, `size`, dan `animated`. Navbar dan footer memakai versi statis. Intro menampilkan irisan melalui reveal. Lisensi OFL font disimpan bersama fail WOFF2 di `src/styles/fonts/`.

Sumber outline adalah [TTF Space Grotesk dari Google Fonts](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf). Ilustrasi homepage adalah cutaway vektor orisinal DALAM. Model yang bisa diinspeksi memiliki catatan tersendiri di Asset Register.
