# ARCHITECTURE

## Lapisan
UI (React/Next) -> hooks -> Engine (TS murni + Three.js) -> Data statis (Zod-validated)

## Modul engine
loader -> registry -> transform / selection / visibility / material / labels / layers / assembly

## Alur data
`src/data/models/*.ts` -> Zod parse -> ModelDefinition -> loader (GLB atau prototype) -> registry -> viewer.

## State
- State React berfrekuensi rendah menyimpan mode, seleksi, layer, label, isolasi, dan X-Ray.
- Engine menyimpan posisi kamera, hover, interpolasi, dan penempatan Assembly. Engine memperbarui canvas, label DOM, dan nilai slider tanpa render React pada tiap frame.
- `dalam:progress:v1` menyimpan langkah Learn, ID Assembly, dan skor terbaik. Record divalidasi saat load. Fallback dalam memori tersedia. `dalam:intro:seen:v3` disimpan di sessionStorage.
- `dalam:locale` menyimpan pilihan bahasa Inggris atau Indonesia di localStorage. Tampilan memakai terjemahan di lapisan UI. Label DOM di dalam viewer diperbarui pada scene yang sama, sehingga posisi kamera, pilihan, progres, dan urutan jawaban kuis tetap berlaku.

## Routing
Static export; `generateStaticParams` untuk `[category]` dan `[slug]`.

Layout atlas bertahan saat berpindah antara Explore, Learn, dan Challenge untuk slug yang sama. Assembly memakai parameter `?mode=assembly`. Native View Transitions menggunakan nama yang sama pada gambar kartu, detail, dan viewport. Motion memberi fade pada browser lain dan saat reduced motion.

```mermaid
flowchart LR
  Data["Metadata TypeScript dan Zod"] --> Loader
  Loader["GLTFLoader atau PrototypeModelFactory"] --> Registry["Component Registry"]
  Registry --> Viewer["ViewerEngine"]
  Viewer --> Transform["Transform dan Assembly"]
  Viewer --> Display["Materials, visibility, labels"]
  Viewer --> Controls["Raycasting dan OrbitControls"]
  UI["Explorer React"] <--> Viewer
  UI <--> Local["Progress store dan localStorage"]
```

## Siklus hidup viewer

Canvas dimuat client-only melalui `dynamic`. Renderer mengikuti perubahan viewport, membatasi DPR, dan membuat frame saat tampilan perlu diperbarui. Geometry, material, texture, event listener, dan ResizeObserver dilepas saat viewer ditutup. Fallback menggantikan canvas saat WebGL 2 tak tersedia, context terputus, atau aset gagal dimuat. Label berjalan di overlay DOM dari proyeksi scene dengan batas jumlah dan pemeriksaan tabrakan.

Hero memuat studi Watch yang memakai primitif Three.js dengan material ringan. Canvas desktop berputar perlahan selama terlihat. Poster statis tersedia pada mobile, reduced motion, dan perangkat tanpa WebGL. Intro memakai modal di depan hero. Keyframe SVG/CSS menggerakkan daun pintu dan figur, lalu wordmark berpindah ke navbar.
