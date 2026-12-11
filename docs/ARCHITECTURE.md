# ARCHITECTURE (template — diisi/dirapikan agen seiring implementasi)

## Lapisan
UI (React/Next) -> hooks -> Engine (TS murni + Three.js) -> Data statis (Zod-validated)

## Modul engine
loader -> registry -> transform / selection / visibility / material / labels / layers / assembly

## Alur data
`src/data/models/*.ts` -> Zod parse -> ModelDefinition -> loader (GLB atau prototype) -> registry -> viewer.

## State
- Zustand viewer store: selectedId, mode, xray, labels, isolatedId, hiddenIds, activeLayers
- Per-frame (ref): explode t, transform, hover
- Persist (key berversi `dalam:*:v1`): progress, settings

## Routing
Static export; `generateStaticParams` untuk `[category]` dan `[slug]`.
