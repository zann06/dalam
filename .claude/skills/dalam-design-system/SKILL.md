---
name: dalam-design-system
description: Use when building any DALAM UI (homepage, panels, toolbar, intro, wordmark): brand tokens, typography, layout rules, motion rules.
---

# DALAM Design System

Tokens: obsidian #101216, bone #E9E7E1, sage #A8B4A0, copper #D58A5B. Turunan lewat opacity/mix saja; jangan tambah warna aksen. Kontras WCAG AA.
Font (next/font, self-host): Space Grotesk (heading/wordmark), Inter (body/UI), IBM Plex Mono (metadata/label teknis).
Wordmark: `<Wordmark />` SVG, DALAM uppercase, letter-spacing lebar, motif iris/layer halus.
Copper = seleksi, CTA, focus ring. Sage = state sekunder.

Hindari: neon, glassmorphism acak, gradient berlebihan, logo atom/DNA/kubus, UI ramai, animasi tanpa tujuan.
Motion: Anime.js untuk intro, Motion untuk transisi UI. Hormati `prefers-reduced-motion`. Intro 4-5 dtk, ada skip, tidak berulang, tanpa audio, versi ringan di mobile.
Mobile: bottom sheet (collapsed/half/full), target sentuh >= 44px.
