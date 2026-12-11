<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/weft-horizontal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/brand/weft-horizontal-color.svg" />
  <img alt="Weft" src="./assets/brand/weft-horizontal-color.svg" width="220" />
</picture>

**Weft** is a lightweight **Domain-Specific Language (DSL)**, static semantic analyzer, story-graph generator, and interactive runtime for branching text adventures — built with **ANTLR4** and **JavaScript (ESM)**.

[![CI](https://github.com/m4tiasnt/weft/actions/workflows/ci.yml/badge.svg)](https://github.com/m4tiasnt/weft/actions/workflows/ci.yml)
[![Live Playground](https://img.shields.io/badge/Playground-Try%20Live-d94e28)](https://m4tiasnt.github.io/weft/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

---

## Highlights

- **Expressive DSL (`grammar/Weft.g4`)**: Named scenes, first-class `choice` blocks with conditional guards, inventory lists (`[...]` / `add` / `remove` / `has`), built-ins (`random`, `len`, `lower`, `upper`), arithmetic (`+`, `-`, `*`, `/`, `%`), comparisons (`==`, `!=`, `<`, `<=`, `>`, `>=`), boolean logic (`and`, `or`, `not`), `if / else if / else` blocks, string interpolation (`"Gold: {gold}"`), and comments.
- **Static Semantic Analyzer**: Catches empty stories, duplicate scenes, undefined `goto`/`choice` targets, unknown built-ins, unreachable scenes (BFS from entry), dead code after control transfers, unassigned/unused variables, and stories with no reachable ending *before* execution.
- **Loop-Safe Async Runtime**: Executes stories via a state-machine loop (no call-stack overflow on story loops) with a configurable infinite-loop step guard, snapshot/rewind hooks, and pluggable I/O (CLI or browser).
- **Standalone HTML Exporter**: Compiles any `.weft` story into a single self-contained playable HTML5 game (`weft build`).
- **Story Graph Exporter**: Compiles any `.weft` script into a **Mermaid** flowchart diagram showing scenes, conditional branches, and fallthrough edges.
- **Interactive Web Playground**: Browser-based split-pane IDE with live diagnostics, playable terminal, live variable inspector, rendered Mermaid graph, AST viewer, and lexer token table.

---

## Language Preview

```weft
story VillageQuest {
    scene Intro {
        set gold = 15;
        set has_sword = false;

        ask hero "What is your name, traveler?";
        show "Welcome to Oakhaven, {hero}! You have {gold} gold.";
        goto Square;
    }

    scene Square {
        show "1. Blacksmith  2. Dark Forest";
        ask choice "Where do you go?";

        if choice == 1 goto Blacksmith;
        if choice == 2 goto Forest;
        goto Square;
    }

    scene Blacksmith {
        if gold >= 12 {
            set gold = gold - 12;
            set has_sword = true;
            show "You buy an iron sword! Remaining gold: {gold}.";
        } else {
            show "Not enough gold.";
        }
        goto Square;
    }

    scene Forest {
        if has_sword {
            show "You drive off the wolf and claim the treasure!";
            end;
        }
        show "Unarmed, you retreat to the square.";
        goto Square;
    }
}
```

Running `weft graph examples/village_quest.weft` generates a Mermaid diagram directly from the AST:

```mermaid
flowchart TD
    Intro(["▶ Intro"])
    Square["Square"]
    Tavern["Tavern"]
    Blacksmith["Blacksmith"]
    Forest["Forest"]
    Victory["Victory"]
    Farewell["Farewell"]
    __END__(("End"))
    Intro --> Square
    Square -->|"choice == 1"| Tavern
    Square -->|"choice == 2"| Forest
    Square -->|"choice == 3"| Blacksmith
    Square -->|"choice == 4"| Farewell
    Square --> Square
    Tavern -->|"heard_rumor"| Square
    Tavern --> Square
    Blacksmith -->|"has_sword"| Square
    Blacksmith --> Square
    Forest -->|"has_sword"| Victory
    Forest -->|"heard_rumor"| Square
    Forest --> Square
    Victory -->|"end"| __END__
    Farewell -->|"end"| __END__
```

---

## Architecture

```mermaid
flowchart LR
    Src[".weft Source"] --> Lexer["ANTLR4 Lexer & Parser"]
    Lexer --> AST["AST Builder (src/ast.js)"]
    AST --> Analyzer["Static Analyzer (src/analyzer.js)"]
    AST --> Runtime["Loop Interpreter (src/interpreter.js)"]
    AST --> Graph["Mermaid Exporter (src/graph.js)"]
    Runtime --> CLI["Node.js CLI (bin/weft.js)"]
    Runtime --> Web["Web Playground (playground/)"]
```

---

## Quick Start

### Prerequisites
- **Node.js 20+** (no Java required to run or test; generated ANTLR4 parser files are included in `src/generated/`).

### Install
```bash
git clone https://github.com/m4tiasnt/weft.git
cd weft
npm install
```

### CLI Usage
```bash
# Play an interactive story in the terminal (English or Spanish)
node bin/weft.js play examples/en/midnight_bakery.weft
node bin/weft.js play examples/es/panaderia_medianoche.weft

# Play with runtime trace (scene transitions & variable changes)
node bin/weft.js play examples/en/clockwork_loop.weft --debug

# Run syntax + static semantic checks
node bin/weft.js check examples/en/orbital_drift.weft
node bin/weft.js check examples/invalid_demo.weft

# Export story flow as a Mermaid diagram
node bin/weft.js graph examples/en/velvet_court.weft

# Build a self-contained playable HTML game
node bin/weft.js build examples/en/clockwork_loop.weft -o dist/clockwork_loop.html

# Inspect lexer tokens or parsed AST
node bin/weft.js tokens examples/en/ashen_arena.weft
node bin/weft.js ast examples/en/rain_on_elm.weft
```

### Showcase Stories (`examples/en/` & `examples/es/`)

| # | English | Spanish | Highlighted Weft Features |
| :- | :--- | :--- | :--- |
| 01 | `midnight_bakery.weft` | `panaderia_medianoche.weft` | `show`, `ask`, `{interpolation}`, `set`, `choice`, `if / else` |
| 02 | `orbital_drift.weft` | `deriva_orbital.weft` | Lists `[]`, `add`, `remove`, `has`, `len()`, conditional `choice` guards |
| 03 | `ashen_arena.weft` | `arena_ceniza.weft` | `random(min, max)`, arithmetic (`+ - * / %`, unary `-`), combat loop |
| 04 | `rain_on_elm.weft` | `lluvia_en_el_muelle.weft` | Free-text `ask`, `lower()`, `upper()`, `has` substrings, `and / or / not` |
| 05 | `abyssal_rig.weft` | `estacion_abisal.weft` | Multi-resource simulation, `if / else if / else`, delayed consequences |
| 06 | `velvet_court.weft` | `corte_terciopelo.weft` | Competing faction counters, guarded dialogue, parallel endings |
| 07 | `clockwork_loop.weft` | `bucle_del_reloj.weft` | Loop-safe time-reset hub, persistent memory list, all features combined |

### Web Playground
```bash
# Start local dev server
npm run dev

# Build static bundle into docs/ (ready for GitHub Pages)
npm run build:playground
```

### Run Tests
```bash
npm test
```

---

## Static Diagnostics

| Code | Severity | Description |
| :--- | :--- | :--- |
| `E001` | Error | Story contains no scenes |
| `E002` | Error | Duplicate scene name |
| `E003` | Error | `goto`, `if ... goto`, or `choice` references an undefined scene |
| `E004` | Error | Unknown built-in function or invalid argument count |
| `W001` | Warning | Scene is unreachable from the entry scene |
| `W002` | Warning | Dead code after an unconditional `goto`, `end`, or terminating `choice` |
| `W003` | Warning | Variable is read or interpolated without ever being assigned |
| `W004` | Warning | Variable is assigned but never read |
| `W005` | Warning | Story has no reachable ending (possible infinite loop) |

---

## Regenerating the Parser (Optional)

If you modify `grammar/Weft.g4`, regenerate `src/generated/` using ANTLR 4.13+:

```bash
ANTLR_JAR=/path/to/antlr-4.13.2-complete.jar npm run generate
```

---

## Origin

Weft began as a university *Syntax & Semantics of Languages* project (a small Spanish-keyword ANTLR4 interpreter) and was redesigned into a full branching-narrative language with static analysis, graph visualization, automated tests, and a browser playground.
