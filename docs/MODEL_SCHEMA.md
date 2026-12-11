# MODEL SCHEMA
Sumber kebenaran: Zod schema di `src/data/schema.ts` (lihat HANDOVER.md bagian H).

Komponen: id, name, meshNames[], description, function, layerId, assembledPosition, explodedPosition, assembledRotation?, explodedRotation?, visible, selectable.
Model: id, title, category(human|technology|engineering|nature), assetUrl|null, thumbnail, components(6-12), layers, learningSteps, challenges, assetCredits.

Cross-check: meshNames ada di scene; layerId valid; componentIds di steps/challenges valid; correctOptionId valid.
Agen: tambahkan contoh model nyata (Watch) di sini setelah PHASE 3.

## Validasi saat build

`defineModel` di `src/data/schema.ts` memvalidasi metadata pada saat modul data dimuat. ID dan kepemilikan node harus unik. Setiap komponen membutuhkan layer dan tercakup dalam langkah belajar. Kuis identifikasi harus mengacu pada komponen dan setiap kuis membutuhkan opsi jawaban yang valid. GLB final membutuhkan URL sumber dan tanggal pemeriksaan lisensi. Registry melakukan pemeriksaan nama node pada scene yang dimuat.

`assembly.tolerance` adalah radius snap dalam unit scene. `assembly.order` opsional dan, jika diisi, memuat semua ID komponen dalam urutan pemasangan yang valid.

## Contoh Mechanical Watch

```ts
{
  id: 'case-back',
  name: 'Case back',
  meshNames: ['watch.case_back'],
  layerId: 'case',
  assembledPosition: [0, -0.44, 0],
  explodedPosition: [0, -2.42, 0],
  description: 'The rear plate of the case.',
  function: 'Closes the rear opening and protects the movement.',
  visible: true,
  selectable: true,
}
```

Model memakai Y-up dan sumbu Y sebagai arah utama eksplosi. Record lengkap ada di `src/data/models/watch.ts`.
