#!/usr/bin/env bash
# Jalankan dari folder proyek yang sudah berisi kit ini. Butuh Node.js LTS + pnpm (npm i -g pnpm).
set -euo pipefail

TMP=.scaffold-tmp
pnpm create next-app@latest "$TMP" --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --yes
shopt -s dotglob
cp -rn "$TMP"/* . 2>/dev/null || true
rm -rf "$TMP"

pnpm add three @react-three/fiber @react-three/drei zustand zod animejs motion lucide-react
pnpm add -D @types/three vitest

pnpm dlx shadcn@latest init

mkdir -p public/models public/images public/textures \
  src/engine src/components src/data src/stores src/hooks src/lib src/types src/styles

echo "Selesai. Set next.config: output: 'export', images: { unoptimized: true }"
echo "Tambah script package.json: \"typecheck\": \"tsc --noEmit\", \"test\": \"vitest run\""
echo "Lalu buka agen dan pakai prompts/00-START.md"
