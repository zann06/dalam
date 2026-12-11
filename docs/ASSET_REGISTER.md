# ASSET REGISTER
| modelId | file | source URL | author | license | license checked | modifications | status | attribution |
|---|---|---|---|---|---|---|---|---|
| watch | `src/engine/prototype/watch.ts` | — | DALAM | Geometri prosedural internal | — | Primitif Three.js, dikelompokkan per material | prototype | Original DALAM educational prototype |
| smartphone | `src/engine/prototype/smartphone.ts` | — | DALAM | Geometri prosedural internal | — | Primitif Three.js, dikelompokkan per material | prototype | Original DALAM educational prototype |
| heart | `public/models/heart.glb`, `public/images/heart-model.webp` | [NIH 3D 3DPX-021000](https://3d.nih.gov/entries/3DPX-021000), [HuBMAP CCF v1.2](https://hubmapconsortium.github.io/ccf/pages/ccf-3d-reference-library.html) | Kristen Browne dan tim HuBMAP CCF, dari data Visible Human oleh NLM | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 2026-12-11 | Pusat dan skala disesuaikan, node dinamai ulang, warna vertex dikemas menjadi 8 bit, dan poster dirender dari GLB | final | Heart, Male v1.2 by Kristen Browne and the HuBMAP CCF team, using NLM Visible Human data. Adapted by DALAM. |
| flower | `src/engine/prototype/flower.ts` | — | DALAM | Geometri prosedural internal | — | Primitif Three.js, dikelompokkan per material | prototype | Original DALAM educational prototype |

Ilustrasi fallback prototipe berasal dari artwork vektor DALAM. Poster jantung dirender dari referensi anatomi yang sama dengan viewer. Model HuBMAP memuat empat ruang, empat katup, septum interventrikular, dan otot papilar. Pembuluh besar dibahas sebagai konteks aliran darah pada pelajaran. Font dibundel bersama teks lisensi OFL di `src/styles/fonts/`.

Untuk membangun ulang GLB, unduh [VH_M_Heart.glb v1.2](https://ccf-ontology.hubmapconsortium.org/objects/v1.2/VH_M_Heart.glb), lalu jalankan `node scripts/prepare-heart.mjs path/to/VH_M_Heart.glb`.

## Referensi materi

- Mechanical Watch. [Fondation Haute Horlogerie](https://www.hautehorlogerie.org/en/watches-and-culture/library/how-does-a-mechanical-watch-work)
- Smartphone generik. [Apple Internal View](https://support.apple.com/en-us/104901)
- Human Heart. [OpenStax Anatomy and Physiology 2e, 19.1 Heart Anatomy](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy).
- Flower. [OpenStax Biology 2e — Angiosperms](https://openstax.org/books/biology-2e/pages/26-3-angiosperms)
