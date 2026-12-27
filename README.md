<div align="right">English | <a href="./README.zh.md">简体中文</a></div>

<div align="center">

<img src="./public/favicon.svg" width="56" height="56" alt="Tamako Story Map">

# Tamako Story Map

Interactive 2.5D storybook world map for ***Tamako Market*** (*Kyoto Animation*, 2013) & ***Tamako Love Story*** (2014).

[![Deploy](https://github.com/chius-cc/tamako-market-map/actions/workflows/deploy.yml/badge.svg)](https://github.com/chius-cc/tamako-market-map/actions/workflows/deploy.yml)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

[Live Demo](https://map.tamako.chius.dev/?lang=en) · [Love Story Route](https://map.tamako.chius.dev/?lang=en&ep=movie) · [Tamako × Mochizou](https://map.tamako.chius.dev/?lang=en&char=tamako,mochizou&match=and) · [Issues](https://github.com/chius-cc/tamako-market-map/issues) · [Awesome Tamako Market](https://github.com/chius-cc/awesome-tamako-market)

</div>

> "Everybody loves somebody."
>
> 25 Illustrated Stages · 43 Curated Scenes · 22 Characters · 14 Episodes & Film · 中文 / EN / 日本語

**Tamako Story Map** brings the warm neighborhood of Usagiyama Shopping Arcade and its Kyoto stages together onto a single hand-painted 2.5D watercolor storybook map — filter scenes directly by character portrait, co-star pair, or episode filmstrip without leaving the map.

Live site: **https://map.tamako.chius.dev**

![2.5D Storybook World Map](./docs/screenshot-map.webp)

![Tamako Love Story Chronological Route](./docs/screenshot-route.webp)

## Features

- **Unified 2.5D Watercolor World Map**: Combines **Usagiyama Shopping Arcade** (13 distinct shops, *Usayu* bathhouse, and the 2nd-floor string-phone windows between *Tamaya* and *Oojiya*) at the center with **Shimogamo Shrine**, **Kamogawa Delta stepping stones**, **Biwako Canal & Usagiyama High School**, **JR Kyoto Station**, and two washi-taped memory postcards (**Southern Island** & **Fireworks Beach**) on one seamless `2400×1600` zoomable canvas.
- **Smart Polaroid Stacks & Chronological Stitch Routes**: Stages rest as compact Polaroid stacks in overview so the hand-painted architecture stays clean; clicking a stage, zooming in, or applying any filter unfolds individual scene Polaroids around the stage and stitches single-episode or focused selections with curved `#1 → #2 → #3` story routes.
- **Zero-Backdrop Dual-Axis Edge Filters**:
  - **Top Character Bar**: One-click switch across 10 core character portraits or expand all **22 cast & neighbors** (with Dera's quips), plus a **`Co-star +`** toggle (`AND` intersection) to spotlight shared scenes such as *Tamako × Mochizou*.
  - **Bottom Episode Filmstrip**: One-click jump across TV Episodes `01–12`, the *Tamako Love Story* film, and the *Southern Island* short with hover still previews and `← Prev / Next →` scene stepping.
- **Anchored On-Map Scene Popovers**: Clicking any scene pin smoothly frames an on-map Polaroid popover right beside the building — featuring a clickable 16:9 anime still (with lightbox zoom), bilingual quote, story summary, clickable cast chips, and a subtle one-line real-world Kyoto pilgrimage footnote with a Google Maps link.
- **Full Trilingual Support & Cross-Language Search**: Switch seamlessly between **简体中文 / English / 日本語** in the top-right corner, share deep links via URL query parameters, or press `/` to search quotes, shops, and scenes in any language.

## Quick Links

| View / Filter | URL | Description |
| --- | --- | --- |
| Full World Overview | [`/`](https://map.tamako.chius.dev/?lang=en) | Explore all 25 illustrated stages and 43 scenes across the world map |
| *Tamako Love Story* Route | [`/?lang=en&ep=movie`](https://map.tamako.chius.dev/?lang=en&ep=movie) | Trace all 7 film scenes from High School and Kamogawa Delta to JR Kyoto Station |
| Co-Star Filter (`AND`) | [`/?lang=en&char=tamako,mochizou&match=and`](https://map.tamako.chius.dev/?lang=en&char=tamako,mochizou&match=and) | Spotlight every scene co-starring Tamako Kitashirakawa and Mochizou Ooji |
| Kamogawa & Shrine Lens | [`/?lang=en&zone=kamogawa`](https://map.tamako.chius.dev/?lang=en&zone=kamogawa) | Zoom directly into Demachi Bridge, turtle stepping stones, and Shimogamo Shrine |
| Japanese Interface | [`/?lang=ja`](https://map.tamako.chius.dev/?lang=ja) | Browse the full map, quotes, and pilgrimage notes in Japanese |

## Development & Deployment

Node.js 24+ and pnpm 10+ are required.

```bash
pnpm install
pnpm dev             # Start local dev server via Cloudflare cf CLI
pnpm typecheck       # Run strict TypeScript check
pnpm test            # Run Vitest dataset, filter & trilingual coverage tests
pnpm build           # Type-check and build production static assets
pnpm deploy:dry-run  # Preview Cloudflare Workers Static Assets upload
```

Pushing to `main` automatically runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to typecheck, test, build, and deploy to Cloudflare Workers (`map.tamako.chius.dev`) using `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. See [`docs/cloudflare-resources.md`](docs/cloudflare-resources.md) for Cloudflare resource details.

## Credits & Sources

- **Curated Resources**: [`chius-cc/awesome-tamako-market`](https://github.com/chius-cc/awesome-tamako-market).
- **Official References**: [*Tamako Market* Official Website](https://tamakomarket.com/), [*Tamako Love Story* Official Website](https://tamakolovestory.com/), and [Demachi Masugata Shopping Arcade](https://masugata.demachi.jp/tamakomarket/).
- **Design System**: Warm washi paper, red-bean ink, and wagashi palette inspired by the 2013 & 10th-Anniversary *Tamako Market* official portals.

## Disclaimer

This is an unofficial fan-made interactive story map. All anime stills, characters, and story settings belong to **©京都アニメーション／うさぎ山商店街**.

---

<div align="center">
  <sub>Crafted with ❤️ by <a href="https://chius.cc">Chius</a> · Powered by Cloudflare & GitHub</sub>
</div>
