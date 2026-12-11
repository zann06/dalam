# ASSET GUIDE
- Konvensi node: `<objek>.<komponen>` mis. `watch.balance_wheel`
- Y-up, skala konsisten, apply transforms, pivot logis
- Ekspor Blender: glTF Binary (.glb), +Y Up, apply modifiers
- Optimasi: `npx gltf-transform optimize in.glb out.glb --compress meshopt`
- Target ukuran <= ~5 MB (ideal <= 2 MB)
- Lisensi: cek per aset, simpan bukti; CC-BY wajib atribusi
- Sumber kandidat (cek lisensi tiap item): Sketchfab (CC0/CC-BY), Poly Pizza, Smithsonian 3D, NIH 3D, buatan sendiri

## Integrasi model final

Masukkan GLB mandiri ke `public/models/` dan isi `assetUrl`, sumber, lisensi, URL, tanggal cek, dan atribusi pada metadata. Model memakai Y-up dengan skala dan pivot yang konsisten. Registry mencari nama asli node GLB, memverifikasi setiap mesh tercakup, lalu menerapkan posisi dan quaternion authored per komponen. Partisi node per komponen harus terpisah.

Loader mendukung GLB tanpa kompresi atau GLB yang dikompresi Meshopt dengan decoder lokal dari Three.js. Uji model, seleksi, posisi assembled dan exploded, label, serta context restore sebelum mengganti status dari `prototype` ke `final`.
