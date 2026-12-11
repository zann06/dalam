---
name: dalam-engine
description: Use when building or changing the DALAM Exploded View Engine (src/engine): GLB loader, component registry, transform interpolation, raycasting selection, visibility, X-Ray, labels, layers, assembly validator, R3F viewer integration.
---

# DALAM Engine

## Aturan
- `src/engine/*` = TypeScript + Three.js saja. Tidak boleh import React.
- Nilai per-frame (t eksplosi, transform, hover) di ref / `useFrame`. Zustand hanya untuk state jarang berubah (selectedId, mode, flags).
- Reuse `Vector3`/`Quaternion` (tanpa alokasi di loop render). Dispose geometry/material/texture saat unmount.
- Mesh wajib bernama semantik (`watch.balance_wheel`); mapping lewat `meshNames`, bukan index.

## Rumus
`P(t) = Pa + t*(Pe - Pa)` -> `position.lerpVectors(Pa, Pe, t)`; rotasi `quaternion.slerpQuaternions(Qa, Qe, t)`.
Slider drag = 1:1 (tanpa easing). Easing hanya untuk tombol Explode/Assemble.

## Modul
loader, registry, transform, selection, visibility, material (X-Ray + highlight + restore), labels (hindari overlap), layers, assembly (toleransi, hint, reset).

## X-Ray
Clone material per komponen saat registrasi, simpan original. Non-terpilih: transparent, opacity rendah, depthWrite=false. Restore harus identik.

## Checklist sebelum selesai
- [ ] Unit test (Vitest): interpolasi t=0 -> assembled persis, t=1 -> exploded persis; registry mapping; assembly validator
- [ ] Tidak ada memory leak (dispose) dan tidak ada rerender React per frame
- [ ] Context lost ditangani (`webglcontextlost`)
