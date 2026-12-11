---
name: dalam-content-authoring
description: Use when writing DALAM model data (components, layers, learning steps, challenges, credits) in src/data/models, including factual accuracy rules for heart, watch, smartphone, flower.
---

# DALAM Content Authoring

File per objek: `src/data/models/<slug>.ts`, divalidasi `ModelSchema` (Zod).

## Minimum
- 6-12 komponen, semua field terisi; `description` (apa itu) dan `function` (fungsinya) berbeda isi.
- 2-4 layer logis.
- Learning steps berurutan didaktis, tiap step menyebut `componentIds`, opsional `explode` dan `camera`.
- >= 8 challenge (identify + multiple-choice) dengan `explanation`; opsi jawaban masuk akal, tidak trivial.
- `explodedPosition` ditulis eksplisit (authored), dirapikan manual; hindari tabrakan antar komponen.

## Akurasi
- Heart: atrium kanan/kiri, ventrikel kanan/kiri, katup (trikuspid, pulmonal, mitral, aorta), aorta, vena cava, arteri/vena pulmonalis.
- Watch: crown, case, dial, hands, mainspring+barrel, gear train, escapement (pallet fork, escape wheel), balance wheel, hairspring.
- Smartphone: display, cover glass, frame, battery, logic board/SoC, camera module, antenna, speaker, port.
- Flower: petal, sepal, stamen (anther, filament), pistil (stigma, style, ovary), receptacle, peduncle.
Jika ragu, sederhanakan. Jangan mengarang fakta.

## Cross-check wajib
`meshNames` ada di scene; `layerId` ada di `layers`; `componentIds` di steps/challenges ada di `components`; `correctOptionId` ada di `options`.
