# DEPENDENCIES
Runtime: next, react, react-dom, three, @react-three/fiber, @react-three/drei, zustand, zod, animejs, motion, lucide-react, tailwindcss, shadcn/ui (via CLI; menambah clsx, tailwind-merge, class-variance-authority, radix-ui)
Dev: typescript, @types/three, eslint (+eslint-config-next), vitest, @gltf-transform/cli (opsional, atau `npx`)

Catatan:
- Pasang versi stabil terbaru yang kompatibel; kunci lewat lockfile; catat versi di README.
- Anime.js v3 vs v4 API berbeda: ikuti dokumentasi versi terpasang.
- Motion: `import { motion } from "motion/react"`.
- Font via `next/font` (self-host).
- Draco/Meshopt decoder: taruh lokal di `public/` bila dipakai; tanpa CDN runtime.
