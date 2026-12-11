# DALAM

DALAM adalah atlas 3D interaktif untuk melihat cara komponen Mechanical Watch, Smartphone, Human Heart, dan Flower tersusun dan berfungsi. Setiap objek memiliki mode Explore, Learn, Assembly, dan Challenge. Empat model berstatus **PROTOTYPE MODEL**.

## Mulai

Gunakan Node.js 22 atau 24 LTS dan pnpm 10.33.0. Versi dependensi yang terpasang terkunci di `pnpm-lock.yaml`, termasuk Next.js 16.5.1, React 19.3.1, Three.js 0.187.0, Zod 4.6.7, Motion 12.43.0, dan Anime.js 4.5.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000). Dari Universe, pilih kategori, buka objek, lalu pilih **Open explorer**. Gunakan panah untuk orbit, W/A/S/D untuk pan, dan +/− untuk zoom ketika viewport memiliki fokus. Di Explore, X mengubah X-Ray, L mengubah label, R mereset model, dan Escape keluar dari isolate serta deselect. Pada layar kecil, buka Components atau ubah posisi panel melalui Compact, Half, dan Full.

## Verifikasi dan build

```sh
pnpm typecheck && pnpm lint && pnpm test && pnpm build
npx serve out
```

Script build mengekspor file statis ke `out/`. Di Windows, gunakan `npx.cmd serve out` jika kebijakan PowerShell memblokir script `npx.ps1`. `pnpm test:browser` menjalankan Playwright terhadap build di `out/`. Konfigurasi QA memakai Edge yang tersedia di Windows, Chromium yang dipasang melalui `pnpm exec playwright install chromium`, atau executable yang ditentukan melalui `DALAM_QA_BROWSER`.

Jalankan `node scripts/report-export.mjs` untuk ukuran JavaScript dari hasil build. Saat static server aktif, jalankan `node scripts/measure-viewer.mjs http://127.0.0.1:3000` untuk sampel frame Watch.

Repo Windows ini diinisialisasi melalui akun sandbox. Jika Git melaporkan perbedaan pemilik untuk workspace ini, verifikasi commit melalui `git -c safe.directory=C:/project/DALAM log -6 --oneline`.

## Deploy statis

Set `NEXT_PUBLIC_SITE_URL` ke origin HTTPS produksi sebelum build, misalnya `https://atlas.example.org`. Gunakan origin tanpa path. Bila host menyajikan aplikasi di subpath seperti GitHub Pages proyek, set `NEXT_PUBLIC_BASE_PATH=/nama-repo` saat build. Nilai tersebut dipakai di link, aset, sitemap, dan manifest. Origin bawaan pengembangan adalah `https://dalam.example`.

| Host | Pengaturan |
| --- | --- |
| Vercel | Pilih preset Other untuk menyajikan hasil ekspor statis. Gunakan install command `pnpm install --frozen-lockfile`, build command `pnpm build`, dan override output directory ke `out`. [Vercel Build Configuration](https://vercel.com/docs/builds/configure-a-build) |
| Netlify | Gunakan build command `pnpm build` dan publish directory `out`. Pertahankan `404.html` di root hasil ekspor. [Netlify Frameworks](https://docs.netlify.com/build/frameworks/overview/) |
| Cloudflare Pages | Pilih preset Next.js (Static HTML Export). Gunakan build command `pnpm build` dan build output directory `out`. [Cloudflare Static Next.js](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) |
| GitHub Pages | Pilih GitHub Actions sebagai publishing source. Bangun lalu unggah `out` dengan `actions/upload-pages-artifact` dan publikasikan dengan `actions/deploy-pages`. Isi `NEXT_PUBLIC_BASE_PATH=/nama-repo` jika URL memiliki subpath. `.nojekyll` tersedia di hasil ekspor. [GitHub Pages Publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) |

Gunakan Node.js 22 atau 24 dan pnpm 10.33.0 pada lingkungan build. Layani halaman secara langsung dari direktori ekspor dan gunakan `404.html` untuk URL yang tidak dikenal. Setelah hosting, buka route explorer langsung, coba reload, dan periksa `/sitemap.xml` serta URL invalid.

## Dokumen

- [Status dan batasan](docs/STATUS.md)
- [Bukti QA](docs/QA_CHECKLIST.md)
- [Arsitektur](docs/ARCHITECTURE.md) dan [schema model](docs/MODEL_SCHEMA.md)
- [Panduan aset](docs/ASSET_GUIDE.md) dan [Asset Register](docs/ASSET_REGISTER.md)
- [Identitas DALAM](docs/BRAND.md) dan [keputusan](docs/DECISIONS.md)
