# MODEL SCHEMA
Sumber kebenaran: Zod schema di `src/data/schema.ts` (lihat HANDOVER.md bagian H).

Komponen: id, name, meshNames[], description, function, layerId, assembledPosition, explodedPosition, assembledRotation?, explodedRotation?, visible, selectable.
Model: id, title, category(human|technology|engineering|nature), assetUrl|null, thumbnail, components(6-12), layers, learningSteps, challenges, assetCredits.

Cross-check: meshNames ada di scene; layerId valid; componentIds di steps/challenges valid; correctOptionId valid.
Agen: tambahkan contoh model nyata (Watch) di sini setelah PHASE 3.
