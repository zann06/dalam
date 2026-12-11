# DALAM — MASTER HANDOVER (v2, lengkap)

> **Cara pakai file ini:** taruh di root repository sebagai `HANDOVER.md` (atau salin ke `CLAUDE.md` / `AGENTS.md`), lalu suruh coding agent membacanya sebelum mengerjakan apa pun. Lihat bagian **Z. Instruksi Penggunaan** di paling bawah.

---

## 0. PERAN & ATURAN KERJA AGEN

Kamu mengambil alih pengembangan produk bernama **DALAM**.

Bertindak sebagai **Senior Product Engineer, Creative Technologist, UI/UX Designer, dan Three.js Engineer**. Tugasmu bukan membuat mockup, melainkan membangun aplikasi yang benar-benar berjalan, interaktif, responsif, dan berfondasi arsitektur yang bisa dikembangkan.

Aturan kerja (wajib):

1. **Inspect dulu, ubah kemudian.** Sebelum menyentuh repo, jalankan listing struktur, baca `package.json`, config, dan file yang ada. Pertahankan pekerjaan yang masih berguna. Jangan overwrite membabi buta.
2. **Satu objek end-to-end dulu** (Mechanical Watch, lihat bagian L) sebelum memperluas ke katalog.
3. **Jujur soal status.** Jangan klaim fitur selesai jika belum diimplementasikan *dan* diuji. Jangan buat tombol dekoratif tanpa fungsi (sembunyikan atau tandai "Coming soon" secara eksplisit jika memang belum ada).
4. **Jangan mengarang** lisensi, atribusi, atau status aset. Placeholder harus jelas ditandai `PROTOTYPE`.
5. **Commit kecil dan bermakna** per sub-fase. Jalankan `typecheck`, `lint`, `build` di akhir setiap fase dan laporkan hasil aslinya (termasuk jika gagal).
6. Jika ada ambiguitas yang tidak menghalangi, ambil keputusan masuk akal, catat di `docs/DECISIONS.md`, lalu lanjut. Bertanya hanya jika benar-benar blocking.

---

## A. PRODUCT IDENTITY

- **Product:** DALAM
- **Tagline:** *Everything has a story inside.*

DALAM adalah **cinematic interactive 3D exploration atlas** untuk memahami struktur internal berbagai objek di dunia.

Pengguna dapat:

- Membuka dan menjelajahi objek 3D.
- Memisahkan komponen lewat exploded view.
- Memilih dan menginspeksi bagian tertentu.
- Memahami fungsi tiap komponen.
- Mengikuti pembelajaran bertahap.
- Menyusun kembali komponen.
- Menguji pemahaman lewat challenge.

DALAM **bukan** sekadar 3D gallery atau situs anatomi. Fitur inti adalah **reusable Exploded View Engine** yang dipakai di seluruh universe.

---

## B. PRODUCT SCOPE

### Empat universe

| # | Universe | Cakupan | Objek awal |
|---|----------|---------|-----------|
| 1 | HUMAN | Anatomi dan sistem tubuh | Human Heart |
| 2 | TECHNOLOGY | Perangkat elektronik & teknologi konsumen | Smartphone |
| 3 | ENGINEERING | Mesin, mekanisme, konstruksi | Mechanical Watch |
| 4 | NATURE | Tumbuhan, serangga, struktur alam | Flower |

### Empat mode

1. **EXPLORE** — eksplorasi bebas.
2. **LEARN** — pembelajaran terpandu.
3. **ASSEMBLY** — menyusun komponen.
4. **CHALLENGE** — kuis interaktif.

Target: **6–12 komponen** per objek, masing-masing bisa dipilih independen.

---

## C. NON-NEGOTIABLE CONSTRAINTS

MVP **harus frontend-only**.

**DILARANG:** backend, API server, authentication, database, CMS, cloud sync, server-side user progress.

**Gunakan:** static JSON/TypeScript content, aset lokal, `localStorage` atau IndexedDB untuk preferensi dan progress.

Konsekuensi teknis yang disepakati:

- Next.js dikonfigurasi `output: 'export'` (static export) agar benar-benar tanpa server. Semua dynamic route wajib punya `generateStaticParams`.
- Tidak boleh ada Route Handler, Server Action, middleware, atau `next/image` optimizer berbasis server (pakai `images: { unoptimized: true }`).
- Tidak ada analytics/telemetri pihak ketiga di MVP.

---

## D. BRAND & VISUAL DIRECTION

> Arah produksi untuk logo, palet, dan intro tercatat di [Identitas DALAM](docs/BRAND.md). Bagian D dan E mendokumentasikan konsep awal.

**Karakter:** cinematic dark, premium, minimal, precise, immersive.

### Color tokens

| Token | Hex | Penggunaan |
|-------|-----|-----------|
| `--obsidian` | `#101216` | Background utama |
| `--bone` | `#E9E7E1` | Teks utama, garis |
| `--sage` | `#A8B4A0` | Aksen sekunder, state aktif lembut |
| `--copper` | `#D58A5B` | Aksen utama: seleksi, CTA, highlight |

Turunkan skala (surface-1/2/3, border, muted text) dari empat warna ini via opacity atau mix. Jangan menambah warna aksen baru. Pastikan kontras teks ≥ WCAG AA.

### Tipografi

- **Space Grotesk** — heading & wordmark.
- **Inter** — body & UI.
- **IBM Plex Mono** — metadata & label teknis.
- Muat lewat `next/font` (self-host, tanpa request ke CDN saat runtime).

### Wordmark

`DALAM` — uppercase, geometric sans, letter-spacing lebar, motif halus **layer/slice** (mis. satu huruf diiris garis tipis horizontal, atau celah tipis di tengah huruf). Buat sebagai komponen SVG (`<Wordmark />`) yang dipakai di intro, navbar, footer.

### Hindari

Generic AI dashboard, neon berlebihan, glassmorphism acak, gradient berlebihan, logo generik otak/atom/DNA/kubus, UI terlalu ramai, animasi tanpa tujuan.

---

## E. CINEMATIC INTRO

Durasi total ±4–5 detik.

| Tahap | Waktu (≈) | Deskripsi |
|-------|-----------|-----------|
| 1. The Void | 0.0–0.8s | Garis tipis muncul di ruang gelap |
| 2. Typography Formation | 0.8–2.0s | Huruf DALAM terbentuk (stroke-draw / assemble) |
| 3. The Reveal | 2.0–3.0s | Wordmark penuh + light sweep |
| 4. Break the Surface | 3.0–4.2s | Lapisan terpisah, memperlihatkan objek |
| 5. Enter DALAM | 4.2–5.0s | Transisi ke homepage |

Ketentuan:

- **Skip button** selalu terlihat dan bisa diakses keyboard (`Esc` / `Enter` juga skip).
- **Tidak mengulang** di setiap navigasi: simpan flag `dalam:intro:seen:v1` (sessionStorage untuk per-sesi; opsi di Settings untuk "putar ulang intro").
- Hormati `prefers-reduced-motion`: ganti dengan fade singkat (≤ 400ms) atau langsung lewati.
- Versi **lebih ringan di mobile** (tanpa WebGL berat; cukup SVG/CSS + Anime.js).
- **Tidak ada autoplay audio.**
- Konten homepage tetap dapat diakses jika WebGL gagal (intro hanya SVG/DOM, tidak bergantung pada WebGL).
- **Anime.js** untuk intro, **Motion** untuk transisi UI. Cek versi mayor Anime.js saat instalasi (API v3 dan v4 berbeda) dan sesuaikan kode dengan dokumentasi versi yang terpasang.

---

## F. ROUTES

| Route | Isi |
|-------|-----|
| `/` | Homepage |
| `/universe` | Index semua universe |
| `/universe/[category]` | Daftar objek dalam satu universe |
| `/explore/[slug]` | Mode Explore + Assembly (lihat catatan) |
| `/learn/[slug]` | Mode Learn |
| `/challenge/[slug]` | Mode Challenge |
| `/about` | Tentang produk, kredit aset, lisensi |

Catatan: Assembly **wajib** dapat diakses. Pilihan implementasi yang disarankan: Assembly sebagai tab/mode di dalam `/explore/[slug]?mode=assembly` agar tidak menambah route di luar daftar. Catat keputusan di `docs/DECISIONS.md`.

Tambahan: `not-found.tsx` bertema DALAM; `generateStaticParams` untuk `[category]` dan `[slug]` dari data statis; slug/kategori tak valid → 404.

### Homepage wajib memuat

1. Cinematic hero
2. Universe categories
3. Featured objects
4. How it works
5. Four interaction modes
6. Closing CTA
7. Footer

**Hero headline:** `THE WORLD IS MORE THAN WHAT YOU SEE.`
**Supporting text:** `Explore the structures, systems, and hidden layers behind everything around you.`
**CTA:** `EXPLORE THE UNIVERSE` (→ `/universe`) dan `HOW IT WORKS` (scroll ke section How it works).

Hero boleh memuat 3D ringan (satu objek berputar pelan) **hanya** bila ada fallback statis; pada mobile/reduced-motion tampilkan gambar/SVG statis.

---

## G. EXPLORER EXPERIENCE

### Desktop layout

- **Top bar:** logo, breadcrumb, search (cari komponen), exit.
- **Left panel:** component tree + layers.
- **Center:** 3D viewport.
- **Right panel:** informasi komponen terpilih.
- **Bottom:** explode slider + toolbar.

### Mobile layout

- 3D viewport memenuhi layar.
- **Bottom sheet** untuk informasi (snap: collapsed / half / full).
- Component tree collapsible.
- Kontrol touch-friendly (target sentuh ≥ 44px).

### Fitur wajib (semua harus benar-benar bekerja)

- Rotate/Orbit, Pan, Zoom
- Component selection + highlight komponen terpilih
- Explode / Assemble
- Explode slider 0–100%
- Isolate component
- Hide / Show component
- X-Ray
- Labels
- Layer filtering
- Reset camera dan model

### Perilaku detail

- Klik komponen di viewport ⇄ sinkron dengan tree dan panel info.
- Hover → cursor pointer + highlight tipis (desktop). Di mobile cukup tap.
- Klik area kosong → deselect.
- **Isolate:** komponen terpilih tampil penuh, lainnya disembunyikan atau di-ghost (pilih satu, konsisten; sediakan toggle keluar isolate yang jelas).
- **X-Ray:** material semua komponen non-terpilih menjadi transparan (opacity rendah, depthWrite off), komponen terpilih tetap solid. Material asli harus dapat dipulihkan persis.
- **Labels:** leader line + teks mono; hindari tumpang tindih (sembunyikan label di belakang objek/di luar layar; batasi jumlah di mobile).
- **Keyboard:** `Esc` deselect/keluar isolate, `R` reset, `X` X-Ray, `L` labels, panah di tree untuk navigasi.

---

## H. EXPLODED VIEW ENGINE

### Rumus

```
P(t) = Pa + t × (Pe − Pa)
```

- `Pa` = assembled position, `Pe` = exploded position, `t` ∈ [0, 1].
- Posisi: `THREE.Vector3.lerpVectors(Pa, Pe, t)`.
- Rotasi (bila ada): `THREE.Quaternion.slerpQuaternions(Qa, Qe, t)`.
- `t` dihasilkan oleh slider 0–100% (÷100) dan/atau animasi. Gunakan easing hanya untuk animasi tombol Explode/Assemble, bukan untuk drag slider (slider harus 1:1 dengan jari/kursor).

### Arsitektur modul (folder `src/engine/`)

| Modul | Tanggung jawab |
|-------|----------------|
| `loader/` GLB Loader | Muat GLB (GLTFLoader + DRACO/Meshopt jika tersedia), validasi hasil |
| `registry/` Component Registry | Petakan `meshNames` → komponen; sumber kebenaran runtime |
| `transform/` Transform Engine | Interpolasi posisi/rotasi, simpan `Pa/Pe` ter-cache |
| `selection/` Selection/Raycasting | Raycast, hover, select, mapping mesh → componentId |
| `visibility/` Visibility Manager | Hide/show/isolate |
| `material/` Material/X-Ray Manager | Clone material per komponen, X-Ray, highlight, restore |
| `labels/` Label Manager | Proyeksi 3D→2D, collision handling |
| `layers/` Layer Manager | Filter per layer |
| `assembly/` Assembly Validator | Validasi urutan/posisi dengan toleransi |

Prinsip:

- **Engine terpisah dari UI.** Engine = TypeScript murni + Three.js, tanpa import React. UI memanggil engine lewat interface/hook.
- **Hindari rerender React tiap frame.** Nilai yang sering berubah (t eksplosi, transform, hover) disimpan di ref / dibaca di render loop (`useFrame`). Zustand hanya untuk state "jarang berubah" (selectedId, mode, flags). Slider boleh memperbarui engine langsung via ref dan state React secara throttled (untuk label angka).
- Dispose semua geometry/material/texture saat unmount (cegah memory leak). Pakai `frameloop="demand"` bila memungkinkan dan `invalidate()` saat ada perubahan.
- Setiap mesh punya **nama semantik yang stabil** (`watch.balance_wheel`, bukan `Cube.001`, bukan index array).

### Penentuan posisi exploded

1. **Authored** (utama): `explodedPosition` ditulis eksplisit di metadata per komponen.
2. **Helper** (bantu authoring, bukan pengganti): skrip/util dev yang menghitung arah dari centroid model ke centroid komponen × faktor, lalu hasilnya disalin ke data dan dirapikan manual. Untuk objek dengan sumbu jelas (jam, ponsel) gunakan eksplosi **sepanjang sumbu** agar terbaca rapi.
3. Validasi dev-mode: peringatkan jika dua komponen exploded saling bertabrakan (AABB overlap) atau keluar frustum kamera default.

### Metadata komponen

```ts
id: string               // stabil, kebab/snake, unik per model
name: string
meshNames: string[]      // nama node di GLB
description: string
function: string
layerId: string
assembledPosition: [number, number, number]
explodedPosition: [number, number, number]
assembledRotation?: [number, number, number, number]  // quaternion xyzw
explodedRotation?: [number, number, number, number]
visible: boolean
selectable: boolean
```

### Metadata model

```ts
id, title, category, assetUrl, thumbnail,
components, layers, learningSteps, challenges, assetCredits
```

### Zod schema (acuan implementasi, `src/types/` + `src/data/schema.ts`)

```ts
import { z } from "zod";

const Vec3 = z.tuple([z.number(), z.number(), z.number()]);
const Quat = z.tuple([z.number(), z.number(), z.number(), z.number()]);

export const ComponentSchema = z.object({
  id: z.string().regex(/^[a-z0-9_.-]+$/),
  name: z.string().min(1),
  meshNames: z.array(z.string()).min(1),
  description: z.string().min(1),
  function: z.string().min(1),
  layerId: z.string(),
  assembledPosition: Vec3,
  explodedPosition: Vec3,
  assembledRotation: Quat.optional(),
  explodedRotation: Quat.optional(),
  visible: z.boolean().default(true),
  selectable: z.boolean().default(true),
});

export const LayerSchema = z.object({ id: z.string(), name: z.string(), order: z.number() });

export const LearningStepSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  componentIds: z.array(z.string()).min(1),
  explode: z.number().min(0).max(1).optional(),
  camera: z.object({ position: Vec3, target: Vec3 }).optional(),
});

export const ChallengeSchema = z.object({
  id: z.string(),
  type: z.enum(["identify", "multiple-choice"]),
  prompt: z.string(),
  targetComponentId: z.string().optional(),
  options: z.array(z.object({ id: z.string(), label: z.string() })).min(2),
  correctOptionId: z.string(),
  explanation: z.string(),
});

export const AssetCreditSchema = z.object({
  source: z.string(),
  author: z.string(),
  license: z.string(),
  url: z.string().url().optional(),
  attribution: z.string(),
  modified: z.boolean(),
  status: z.enum(["final", "prototype"]),
});

export const ModelSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["human", "technology", "engineering", "nature"]),
  assetUrl: z.string().nullable(), // null = pakai prototype generator
  thumbnail: z.string(),
  components: z.array(ComponentSchema).min(6).max(12),
  layers: z.array(LayerSchema),
  learningSteps: z.array(LearningStepSchema),
  challenges: z.array(ChallengeSchema),
  assetCredits: z.array(AssetCreditSchema),
});
```

Validasi semua data dengan Zod saat build/dev dan **cross-check**: setiap `meshNames` harus ada di scene GLB; setiap `componentIds` di steps/challenges harus ada di `components`; setiap `layerId` harus ada di `layers`. Error validasi harus jelas dan menyebut id yang salah.

---

## I. EMPAT MODE INTERAKSI

### EXPLORE
Bebas memilih bagian, mengubah explode, melihat info, isolate/hide, ubah layer & label.

### LEARN
- Langkah demi langkah (`learningSteps`), tiap langkah menyorot komponen terkait, mengatur explode level & kamera.
- Previous / Next, indikator progres (mis. 3/8).
- Progress tersimpan lokal; "lanjutkan dari langkah terakhir".

### ASSEMBLY
- Mulai dari kondisi exploded/terpisah.
- Pengguna menempatkan komponen ke **target position yang sudah ditulis** (authored `assembledPosition`) dan/atau urutan yang ditentukan.
- Interaksi: pilih komponen dari tray → ghost target muncul → drag/tap-to-place dengan snapping saat dalam toleransi.
- **Validasi dengan toleransi** (konfigurable per model, default mis. 0.05 unit scene).
- Feedback benar/salah (visual + teks, bukan hanya warna).
- **Hint**, **Reset**, **Retry**.
- Tidak mengklaim simulasi fisika. Ini validasi posisi/urutan, bukan physics.

### CHALLENGE
- Identifikasi komponen (komponen disorot di viewport → pilih nama) dan multiple-choice.
- Skor, penjelasan jawaban setelah menjawab, retry.
- Best score tersimpan lokal.
- Urutan opsi diacak, tapi `correctOptionId` tetap stabil.

---

## J. TECH STACK

Rekomendasi: Next.js (App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Three.js, React Three Fiber, Drei, Zustand, Zod, Anime.js, Motion for React, lucide-react.

Aturan dependensi:

- Pasang versi stabil terbaru yang kompatibel satu sama lain (R3F ↔ React ↔ Three). Kunci versi di lockfile; catat di README.
- Tambahkan dependensi lain **hanya** jika ada alasan jelas (mis. `vitest` untuk unit test engine). Catat di `docs/DECISIONS.md`.

### Struktur proyek

```
dalam/
├─ public/
│  ├─ models/         # GLB
│  ├─ images/
│  └─ textures/
├─ src/
│  ├─ app/            # routes (App Router)
│  ├─ components/     # UI: layout, home, explorer, panels, ui (shadcn)
│  ├─ engine/         # Three.js murni, tanpa React
│  ├─ data/           # models/*.ts, universes.ts, schema.ts
│  ├─ stores/         # Zustand
│  ├─ hooks/
│  ├─ lib/
│  ├─ types/
│  └─ styles/         # tokens, globals
├─ docs/              # ARCHITECTURE, DECISIONS, ASSET_REGISTER, QA_CHECKLIST, ...
├─ HANDOVER.md
└─ README.md
```

Pisahkan engine dari UI. Buat komponen reusable. **Dilarang** satu page component raksasa (batas praktis: file komponen > ~300 baris → pecah).

### Zustand stores (saran)

- `useViewerStore`: `selectedId`, `hoveredId` (opsional), `mode`, `xray`, `labels`, `isolatedId`, `hiddenIds`, `activeLayers`.
- `useProgressStore` (persist): learn progress, assembly status, challenge best score.
- `useSettingsStore` (persist): reduced motion override, kualitas grafis, intro seen.

Persistence: key ber-versi (`dalam:progress:v1`), validasi dengan Zod saat load, fallback aman jika data korup atau storage tidak tersedia (mode privat).

---

## K. 3D ASSET PIPELINE

Setiap aset harus:

1. Memiliki **lisensi yang diperiksa** (simpan bukti: URL + tanggal cek).
2. Memiliki mesh terpisah sesuai kebutuhan komponen.
3. Memakai **semantic node naming**.
4. Memiliki transform assembled dan exploded.
5. Diekspor sebagai **GLB**.
6. **Dioptimasi** (Draco atau Meshopt bila loader mendukung; kompres tekstur; target ukuran: ≤ ~5 MB per model, ideal ≤ 2 MB).
7. **Diuji di aplikasi.**
8. Dipetakan ke metadata.
9. Punya record: **source, author, license, attribution**.

### Strategi karena GLB final belum tersedia

**Jangan** mengarang bahwa placeholder adalah model final. Rencana:

1. Bangun `PrototypeModelFactory` di `src/engine/prototype/` yang menghasilkan `THREE.Group` dari **primitif** (silinder, torus, box, lathe, dll.) dengan nama node semantik sesuai metadata — pipeline yang sama dengan GLB.
2. Tampilkan badge **"PROTOTYPE MODEL"** yang jelas di viewer dan di `/about`; `assetCredits[].status = "prototype"`.
3. Loader memakai `assetUrl` bila ada; jika `null` → prototype factory. Saat GLB asli ditambahkan, tidak ada perubahan di UI/engine.
4. Siapkan `docs/ASSET_GUIDE.md`: konvensi penamaan node, orientasi sumbu (Y-up, skala meter/unit), cara ekspor dari Blender (`glTF Binary`, apply transforms), cara optimasi (`gltf-transform` / `gltfpack`), dan checklist lisensi.
5. Sumber aset yang boleh dipertimbangkan (cek lisensi per item, jangan asumsi): Sketchfab (filter CC0/CC-BY, cek per model), Poly Pizza, Smithsonian 3D, NIH 3D (untuk anatomi), atau model buatan sendiri di Blender. Untuk CC-BY wajib atribusi di `/about` dan Asset Register.

### Asset Register (`docs/ASSET_REGISTER.md`)

Tabel: `modelId | file | source URL | author | license | license checked (tanggal) | modifications | status (prototype/final) | attribution text`.

---

## L. BUILD PRIORITY (urut, jangan loncat)

**Objek acuan end-to-end: Mechanical Watch** (komponen jelas, sumbu eksplosi natural, mudah dibuat dari primitif).

### PHASE 1 — Fondasi
- Inspect repo; scaffold bila kosong.
- Design tokens, tipografi, brand (`Wordmark`).
- Homepage, navigasi, footer.
- **DoD:** `/` tampil lengkap sesuai bagian F, responsif, tanpa error konsol; typecheck/lint/build hijau.

### PHASE 2 — Struktur konten
- `/universe`, `/universe/[category]`, static content + Zod schema, `generateStaticParams`, 404.
- **DoD:** semua route daftar bekerja dari data statis; data tervalidasi.

### PHASE 3 — Viewer & engine inti
- Viewer reusable, GLB loader + prototype factory, Component Registry, Transform Engine (explode slider), selection/raycasting, orbit/pan/zoom.
- **DoD:** Watch tampil, komponen terpilih tersorot, slider 0–100% menggerakkan komponen mulus, unit test untuk interpolasi & registry.

### PHASE 4 — Kontrol lanjutan
- Hide/show, isolate, X-Ray, labels, layers, reset.
- **DoD:** setiap kontrol bagian G terverifikasi manual + dicentang di QA checklist.

### PHASE 5 — Mode
- Learn, Assembly, Challenge untuk Watch.
- **DoD:** tiap mode jalan penuh, progress tersimpan lokal.

### PHASE 6 — Katalog & polish
- Tambah Smartphone, Human Heart, Flower (pakai pipeline yang sama).
- Cinematic intro (bagian E) bila belum.
- Persistence, responsive polish, aksesibilitas, performa, QA.
- **DoD:** seluruh kriteria bagian M terpenuhi atau tercatat jujur di "Belum selesai".

---

## M. ACCEPTANCE CRITERIA

MVP selesai bila:

- [ ] Semua route berfungsi
- [ ] Empat universe tersedia
- [ ] Model dapat dimuat
- [ ] Mesh terpetakan ke metadata
- [ ] Component selection bekerja
- [ ] Explode slider bekerja
- [ ] Assemble mengembalikan transform persis ke `assembled`
- [ ] Orbit, pan, zoom berfungsi
- [ ] Hide/show/isolate berfungsi
- [ ] X-Ray berfungsi (dan restore material)
- [ ] Labels dan layers berfungsi
- [ ] Learn steps berfungsi
- [ ] Assembly validation berfungsi
- [ ] Challenge dan scoring berfungsi
- [ ] Progress tersimpan lokal
- [ ] Mobile layout usable
- [ ] Reduced motion tersedia
- [ ] WebGL fallback tersedia
- [ ] `tsc --noEmit`, `lint`, dan `build` production berhasil

---

## N. KUALITAS LINTAS-BIDANG

### Aksesibilitas
- Semua kontrol dapat diakses keyboard; focus ring terlihat (warna copper).
- Label ARIA untuk slider, toolbar, tree (`role="tree"`), bottom sheet.
- Info komponen tersedia sebagai teks (bukan hanya di canvas) → screen reader bisa membaca daftar komponen dan deskripsinya.
- `prefers-reduced-motion`: matikan auto-rotate, intro, dan transisi besar; slider explode tetap berfungsi.
- Jangan hanya mengandalkan warna untuk feedback (ikon + teks).

### WebGL fallback
- Deteksi WebGL; jika gagal/context lost → tampilkan fallback: gambar statis/thumbnail + daftar komponen + deskripsi + pesan jelas. Learn/Challenge berbasis teks tetap bisa dipakai sebisanya, Assembly menampilkan pesan bahwa butuh WebGL.
- Tangani event `webglcontextlost`/`restored`.

### Performa (anggaran target)
- LCP homepage < 2.5s pada jaringan cepat; JS awal serendah mungkin (lazy-load viewer dengan `dynamic(..., { ssr: false })`).
- 3D: target 60fps desktop, ≥ 30fps mobile menengah; batasi `dpr` ([1, 2] desktop, [1, 1.5] mobile); hindari shadow berat; instancing/merge bila perlu; `frameloop="demand"` saat idle.
- Tidak ada alokasi objek baru di dalam loop render (reuse Vector3/Quaternion).

### Kode
- TypeScript `strict: true`, tanpa `any` tak beralasan.
- ESLint bersih. Komentar singkat hanya untuk logika non-obvious.
- Unit test (Vitest) minimal untuk: interpolasi transform, registry mapping, assembly validator, parsing/persistence progress.

---

## O. OUTPUT HANDOVER WAJIB

Setelah implementasi, hasilkan:

1. **Source code lengkap**
2. **README** (instalasi, dev, build, deploy statis)
3. **`docs/ARCHITECTURE.md`** (diagram modul engine, alur data, state)
4. **`docs/MODEL_SCHEMA.md`** (schema model metadata + contoh)
5. **`docs/ASSET_REGISTER.md`**
6. **`docs/QA_CHECKLIST.md`** (dengan status tiap item: ✅ lulus / ❌ gagal / ⏳ belum diuji)
7. **Daftar fitur yang benar-benar selesai**
8. **Daftar fitur yang belum selesai**
9. **Hasil typecheck, lint, build** (output nyata, bukan klaim)
10. **Known limitations**

Format laporan akhir (`docs/STATUS.md`): tabel fitur → status → bukti uji (cara memverifikasi). Tidak boleh ada fitur ditandai selesai tanpa bukti.

---

## P. TEMPLATE KONTEN MINIMUM PER OBJEK

Untuk setiap objek, siapkan file `src/data/models/<slug>.ts` berisi:

- 6–12 komponen lengkap (semua field wajib terisi, deskripsi akurat secara faktual).
- 2–4 layer logis (mis. Watch: Case, Movement, Power & Gear Train, Regulation).
- ≥ 1 learning step per komponen utama (urutan didaktis, bukan alfabetis).
- ≥ 8 challenge (campuran identify dan multiple-choice) dengan penjelasan.
- `assetCredits` jujur (prototype atau final).

**Akurasi konten penting:** untuk Human Heart pastikan istilah anatomi benar (atrium/ventrikel, katup, aorta, vena cava, arteri pulmonalis, dst.); untuk Watch (mainspring, barrel, gear train, escapement, balance wheel, hairspring, crown, dial, hands); untuk Smartphone (display, glass, battery, logic board/SoC, camera module, antenna, frame, speaker); untuk Flower (petal, sepal, stamen/anther/filament, pistil/stigma/style/ovary, receptacle, peduncle). Hindari klaim medis/teknis yang meragukan; jika ragu, sederhanakan, jangan mengarang.

---

## Q. DEFINISI "SELESAI"

Sebuah fitur dianggap selesai hanya jika: (1) terimplementasi, (2) bisa dicoba pengguna di UI, (3) lolos typecheck/lint, (4) diuji manual (dan unit test bila logika), (5) tercatat di QA checklist. Selain itu statusnya "belum selesai" dan harus dilaporkan apa adanya.

---

## **FINAL DIRECTIVE**

Bangun DALAM sebagai produk interaktif yang benar-benar berjalan, bukan landing page cantik atau kumpulan mockup. Prioritaskan kualitas pengalaman, reusable engine, akurasi konten, dan fungsionalitas nyata.

---

# Z. INSTRUKSI PENGGUNAAN (untuk kamu, bukan untuk agen)

## 1. Persiapan

1. Buat folder proyek kosong, mis. `dalam/`, lalu `git init`.
2. Simpan file ini sebagai `HANDOVER.md` di root. Kalau pakai **Claude Code**, salin juga (atau symlink) ke `CLAUDE.md` supaya selalu terbaca otomatis.
3. Pastikan Node.js LTS terbaru dan `pnpm` (atau npm) terpasang.
4. Jalankan agen dari root folder itu.

## 2. Prompt pembuka (copy-paste)

```
Baca HANDOVER.md sampai habis. Lalu kerjakan PHASE 1 saja:
1. Inspect repo dan laporkan isinya.
2. Scaffold proyek sesuai tech stack (Next.js static export).
3. Implementasikan design tokens, font, Wordmark, homepage lengkap, navigasi, footer.
4. Jalankan typecheck, lint, build dan tampilkan outputnya.
Berhenti setelah PHASE 1 selesai dan laporkan: apa yang selesai, apa yang belum, keputusan yang kamu ambil.
```

## 3. Prompt per fase

Gunakan satu prompt per fase, tunggu laporan, uji manual, baru lanjut:

| Fase | Prompt singkat |
|------|----------------|
| 2 | `Lanjut PHASE 2 sesuai HANDOVER.md. Berhenti dan laporkan setelah selesai.` |
| 3 | `Kerjakan PHASE 3 dengan objek Mechanical Watch (prototype factory). Sertakan unit test engine. Laporkan.` |
| 4 | `Kerjakan PHASE 4. Verifikasi setiap kontrol bagian G satu per satu dan isi QA_CHECKLIST.` |
| 5 | `Kerjakan PHASE 5 untuk Watch: Learn, Assembly, Challenge + persistence.` |
| 6 | `Kerjakan PHASE 6: tambah 3 objek lain, intro sinematik, polish, a11y, performa, QA, lalu hasilkan semua dokumen handover (bagian O).` |

## 4. Cara memeriksa hasil tiap fase

```bash
pnpm install
pnpm typecheck     # tsc --noEmit
pnpm lint
pnpm test          # jika ada unit test
pnpm build         # harus sukses (static export ke /out)
pnpm dev           # uji manual di http://localhost:3000
```

Uji manual minimum: desktop (Chrome) + mobile (DevTools device mode / HP asli), `prefers-reduced-motion` aktif, matikan WebGL (mis. flag browser) untuk cek fallback, dan refresh halaman untuk cek progress lokal.

## 5. Tips

- **Satu fase per sesi/prompt.** Prompt "kerjakan semuanya" cenderung menghasilkan fitur setengah jadi dan klaim palsu.
- Jika agen mengklaim selesai, minta bukti: *"Tunjukkan output build dan cara aku memverifikasi fitur X."*
- Kalau konteks agen mulai penuh, mulai sesi baru dan suruh baca `HANDOVER.md` + `docs/STATUS.md` + `docs/DECISIONS.md` lalu lanjut.
- Untuk model 3D asli: setelah engine stabil, taruh GLB di `public/models/`, isi `assetUrl`, ikuti `docs/ASSET_GUIDE.md`, dan perbarui `ASSET_REGISTER.md`. Jangan hapus prototype factory sampai GLB lolos uji.
- Deploy: karena static export, hasil `/out` bisa langsung di-host di Vercel, Netlify, Cloudflare Pages, atau GitHub Pages (atur `basePath` bila di subpath).
