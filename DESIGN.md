---
name: Weft Playground
description: Vermilion Loom compiler-and-narrative workbench with dual Paper (Light) and Obsidian (Dark) themes.
colors:
  paper-canvas: "#faf8f5"
  linen-surface: "#ffffff"
  vellum-subtle: "#f5f1ea"
  vellum-elevated: "#ede7dd"
  loom-rule: "#ddd5c9"
  warm-ink: "#171615"
  ink-secondary: "#4d4640"
  ink-muted: "#6b635b"
  vermilion-loom: "#d94e28"
  vermilion-action: "#c94420"
  vermilion-hover: "#b33817"
  pine-emerald: "#116b4a"
  burnished-ochre: "#9a5204"
  carmine-error: "#b31d37"
  obsidian-canvas: "#151413"
  obsidian-surface: "#1c1a18"
  obsidian-elevated: "#262320"
  obsidian-rule: "#332e29"
  loom-parchment: "#f5f2ec"
  bright-vermilion: "#f0643c"
typography:
  title:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-action}"
    textColor: "{colors.linen-surface}"
    rounded: "{rounded.md}"
    padding: "7px 13px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-hover}"
  button-secondary:
    backgroundColor: "{colors.linen-surface}"
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.md}"
    padding: "7px 13px"
  status-pill-ok:
    backgroundColor: "#e8f6ef"
    textColor: "{colors.pine-emerald}"
    rounded: "{rounded.md}"
    padding: "5px 11px"
---

# Design System: Weft Playground

<!-- impeccable:design-map -->
Name: Weft Playground
Colors: primary: vermilion-loom #d94e28; neutral: paper-canvas #faf8f5; semantic: pine-emerald #116b4a; semantic: burnished-ochre #9a5204; semantic: carmine-error #b31d37
Fonts: Public Sans (title, body, label); JetBrains Mono (code)
Type sizes: title 1rem, body 0.875rem, label 0.75rem, code 0.8125rem
Spacing: xs 4px, sm 8px, md 16px, lg 24px
Radius: sm 4px, md 6px, lg 10px, pill 999px
North Star: "The Vermilion Loom"
Rules:
- The Quarantine Rule. Structural chrome (headers, tabs, splitters, toolbars) stays strictly neutral warm paper or obsidian; saturated hues appear only where they encode live compiler, syntax, or runtime state.
Don't:
- Don't add shadows, glows, gradients, or re-typeset the `weft` wordmark in a stock font.
- Don't put `Run Story` back in the global top bar where it competes with document-level actions.
- Don't use one-sided accent bars on rounded containers or decorative drop shadows over `1px` borders.
- Don't hardcode dark-only colors in Story Graph or syntax tokens—always derive from `[data-theme]` CSS custom properties.
Do:
- Do use the pure-vector Loom Tile lockup and switch fills between Light (`#171615` + `#d94e28`) and Dark (`#f5f2ec` + `#f0643c`).
- Do keep `Run Story`, `Restart`, and `Stop` anchored inside the Play pane's runtime toolbar.
- Do maintain WCAG AA contrast (`>= 4.5:1`) for all text and status pills in both Paper (Light) and Obsidian (Dark) themes.
- Do use consistent inline stroke SVGs (`stroke-width: 1.8–2`) rather than Unicode emoji or glyphs for UI icons.
- Do keep `src/` 100% browser-compatible and preserve all 5 pipeline views (`Play`, `Story Graph`, `AST`, `Tokens`, `Docs`).
Components (6): Primary Button (`button-primary`), Primary Button, Secondary Button, Compiler Status Pill, Interactive Choice Button, Live Variable Chip
Map: assets/brand/BRAND_GUIDELINES.md
Map: src/
Full: .impeccable/design-full.md (read a section when you need its detail)
