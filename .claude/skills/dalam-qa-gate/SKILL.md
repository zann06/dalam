---
name: dalam-qa-gate
description: Use at the end of every DALAM phase or before claiming any feature done: run typecheck/lint/test/build, update QA checklist and STATUS with real evidence.
---

# DALAM QA Gate

1. Jalankan dan tempel output asli:
   `pnpm typecheck && pnpm lint && pnpm test && pnpm build`
2. Uji manual fitur fase ini (desktop + mobile devtools + reduced-motion + WebGL off).
3. Update `docs/QA_CHECKLIST.md`: tiap item ✅ / ❌ / ⏳ + cara verifikasi.
4. Update `docs/STATUS.md`: fitur selesai, belum selesai, known limitations.
5. Dilarang menandai ✅ tanpa bukti. Kegagalan dilaporkan apa adanya.
6. Cek: tidak ada tombol tanpa fungsi, tidak ada console error, a11y dasar (keyboard, focus ring, ARIA).
