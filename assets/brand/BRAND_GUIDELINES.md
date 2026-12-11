# Weft — Logo & Brand Usage Guide

**Mark:** Loom Tile (Abstract Geometric + Custom Lowercase Wordmark)  
**Palette:** Vermilion Loom  
**Assets:** All SVG masters in this folder are 100% pure outlined vector paths (zero live `<text>`, zero filters, zero embedded rasters).

---

## 1. Color Palette

| Role | Name | HEX | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Accent (Light)** | Vermilion Loom | `#D94E28` | `217, 78, 40` | Weft ribbon, story node, app-icon tile, primary highlights |
| **Primary Accent (Dark)** | Bright Vermilion | `#F0643C` | `240, 100, 60` | Weft ribbon & node on dark surfaces (`#151413` / `#0c1220`) |
| **Primary Ink (Light)** | Warm Ink | `#171615` | `23, 22, 21` | Warp pillars, `weft` wordmark, primary text on light |
| **Primary Ink (Dark)** | Loom Parchment | `#F5F2EC` | `245, 242, 236` | Warp pillars & `weft` wordmark on dark surfaces |
| **Light Surface** | Paper | `#FAF8F5` | `250, 248, 245` | Warm light backgrounds & documentation surfaces |
| **Dark Surface** | Obsidian | `#151413` | `21, 20, 19` | Dark-mode hero & terminal surfaces |

---

## 2. Files & When to Use Them

| File | Use Case |
| :--- | :--- |
| `weft-horizontal-color.svg` / `-dark.svg` | Default lockup for `README.md` (pair in `<picture>` for GitHub dark mode), docs, headers |
| `weft-stacked-color.svg` / `-dark.svg` | Social preview cards, square hero banners, stickers |
| `weft-symbol-color.svg` / `-dark.svg` | Playground topbar (`>= 24px`), avatars, repo icon |
| `weft-symbol-small.svg` | Dedicated optical cut (chunkier bars/gaps) for **16–24px** UI & favicons |
| `weft-symbol-currentcolor.svg` | Inline UI icon that inherits CSS `color` |
| `weft-wordmark-color.svg` / `-dark.svg` | Standalone custom `weft` wordmark |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` | Ready-to-use browser tab & PWA icon set |

---

## 3. Clear Space, Sizing & Rules

- **Clear space:** Keep at least **1 bar-width (~12% of symbol width)** empty on all four sides.
- **Minimum sizes:** `16px` for symbol (use `weft-symbol-small.svg` / `favicon.svg` below `24px`); `96px` wide for horizontal lockups.
- **Do:** Switch to the `-dark.svg` (`#F0643C` + `#F5F2EC`) variants on dark surfaces.
- **Don't:** Add shadows, glows, gradients, or re-typeset the `weft` wordmark in a stock font.
