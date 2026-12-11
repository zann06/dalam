---
name: dalam-asset-pipeline
description: Use when adding or preparing 3D assets (GLB) or prototype models for DALAM: licensing check, semantic node naming, export, optimization, asset register, PrototypeModelFactory.
---

# DALAM Asset Pipeline

## Alur
1. Cek lisensi (simpan URL + tanggal cek). Jangan asumsi lisensi. CC-BY wajib atribusi di `/about` + register.
2. Mesh terpisah per komponen; nama node semantik `<objek>.<komponen>`.
3. Y-up, skala konsisten, apply transforms, pivot di titik logis.
4. Ekspor GLB. Optimasi: `npx gltf-transform optimize in.glb out.glb --compress meshopt` (atau draco). Target <= ~5 MB, ideal <= 2 MB.
5. Uji di aplikasi, petakan ke metadata, validasi dengan Zod + cek `meshNames` ada di scene.
6. Catat di `docs/ASSET_REGISTER.md`.

## Prototype
Jika `assetUrl === null` -> `PrototypeModelFactory` (primitif Three.js dengan nama node sama seperti metadata). Tampilkan badge "PROTOTYPE MODEL"; `assetCredits[].status = "prototype"`. Jangan pernah menyebutnya model final.

## Loader
GLTFLoader + DRACOLoader/MeshoptDecoder hanya jika decoder tersedia lokal di `public/` (tanpa CDN runtime).
