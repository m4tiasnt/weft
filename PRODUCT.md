# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are hiring managers, technical recruiters, and software developers evaluating Weft as a portfolio project. They typically arrive from GitHub or a portfolio link, want to understand the project within minutes, and inspect both the interactive story experience and the underlying compiler pipeline without installing anything locally.

## Product Purpose

Weft is a lightweight Domain-Specific Language (DSL), static semantic analyzer, story-graph generator, and interactive runtime for branching text adventures, built with ANTLR4 and JavaScript (ESM). The web playground lets visitors edit `.weft` scripts, see live syntax and semantic diagnostics, play stories interactively with live scene and variable state, inspect auto-generated Mermaid flowcharts, and explore the parsed AST and lexer tokens directly in the browser. Success means a visitor immediately grasps the full compiler-and-runtime toolset at work.

## Positioning

Unlike plain text-adventure engines or toy parser demos, Weft exposes the entire multi-stage language pipeline—ANTLR4 lexer/parser, AST, static semantic diagnostics (`E001`–`E004`, `W001`–`W005`), Mermaid story-graph export, and a loop-safe async runtime—in one zero-setup, browser-native playground alongside a matching CLI and standalone HTML exporter.

## Operating Context

- Delivered as a static browser bundle built with Vite (`npm run build:playground` into `docs/`, hosted on GitHub Pages) and run locally via `npm run dev`.
- Accompanied by a Node.js CLI (`bin/weft.js`) and automated test suite (`npm test`), sharing the exact same browser-compatible `src/` pipeline.
- Visitors explore built-in examples (`village_quest.weft`, `haunted_manor.weft`, and the intentionally broken `invalid_demo.weft`) or edit `.weft` code directly in the split-pane workspace.

## Capabilities and Constraints

- **Browser-only execution:** Must run 100% client-side with no backend server (`src/` cannot import Node-only built-ins).
- **Required example stories:** Must keep the built-in example stories accessible (`Village Quest`, `Haunted Manor`, and `Semantic Diagnostics` / `invalid_demo.weft`).
- **Required inspector views:** Must preserve the four output views: **Play** (interactive terminal + active scene & live variables), **Story Graph** (rendered Mermaid flowchart + copyable source), **AST**, and **Tokens**.
- **Accurate diagnostics & runtime safety:** Live syntax and static semantic diagnostics with `line:column` positions, and a loop-safe runtime with infinite-loop step guard.
- **Standalone HTML export:** CLI supports `weft build` to export a self-contained playable HTML5 game; browser-side export is not currently implemented (open decision).

## Brand Commitments

- **Name:** Weft (`Weft Playground — Branching Narrative DSL`, tagline `ANTLR4 Narrative DSL`).
- **Identity:** Portfolio-ready developer tool; keep the repository and UI focused, clean, and authentic to the real language pipeline.

## Evidence on Hand

- Live language pipeline in `src/` (`parser.js`, `ast.js`, `analyzer.js`, `interpreter.js`, `graph.js`) and grammar in `grammar/Weft.g4`.
- Built-in example stories in `examples/village_quest.weft`, `examples/haunted_manor.weft`, and `examples/invalid_demo.weft`.
- Web playground entry and assets in `playground/index.html`, `playground/app.js`, and `playground/style.css`.
- Documentation and diagnostic reference in `README.md`.
- No external testimonials, user metrics, or press quotes exist—do not fabricate any.

## Product Principles

1. **Show the real pipeline end to end:** Every view (Play, Story Graph, AST, Tokens, Diagnostics) reflects live output from the actual ANTLR4 parser, analyzer, and interpreter.
2. **Zero-friction first impression:** Visitors can run, break, and inspect real `.weft` stories immediately in the browser with no setup or backend.
3. **Clarity over novelty:** Compiler concepts (diagnostics, scene transitions, variable state, AST, tokens) should be immediately legible to technical reviewers.
4. **Preserve engineering rigor:** UI work must respect the browser-only `src/` invariant and keep `npm test` and `npm run build:playground` passing.
