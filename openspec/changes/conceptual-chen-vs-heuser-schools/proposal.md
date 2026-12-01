## Why

Neko Model currently supports both classic Peter Chen (`1`/`N`/`M` + double lines `==`) and look-across `(min, max)` conceptual cardinalities, but mixes visual conventions (e.g., Heuser triangles in Chen mode, Chen ellipses and double borders in `(min, max)` mode) and permits contradictory hybrid diagrams in both the DSL editor and the free-text connection inspector. Separating **Peter Chen (Elmasri & Navathe)** and **Carlos Alberto Heuser (brModelo)** into two faithful, non-hybrid conceptual modeling schools — backed by a semantic linter and explicit conversion confirmation — prevents students and practitioners from accidentally creating invalid hybrid ER diagrams.

## What Changes

- **Two Formal Conceptual Schools (`heuser` vs `chen`)**:
  - Adopt `notation heuser` / `notacao heuser` as the canonical directive for the Carlos Alberto Heuser (brModelo) school, accepting `minmax` and `brmodelo` as 100% backward-compatible parser aliases.
  - Default new conceptual diagrams and all 13 conceptual Guide examples to `heuser`.
- **Faithful Level-3 Visual Rendering per School**:
  - **Heuser (brModelo)**: lollipop/circle attributes (`○` regular, `●` primary key, `◐` partial key, `○` + `(1,n)` multivalued, dashed stem `╌╌○` derived without linter warning, chained circles for composite attributes), single-border weak entities and identifying relationships with Heuser identifying marker on the weak-entity connection, look-across `(min, max)` on single lines (`--`), and specialization triangle labeled `(t, e)` / `(p, e)` / `(t, c)` / `(p, c)` in PT-BR and `(t, d)` / `(p, d)` / `(t, o)` / `(p, o)` in EN.
  - **Peter Chen (Elmasri & Navathe)**: ellipse attributes (plain, underlined key, dashed-underlined partial key, double ellipse multivalued, dashed ellipse derived, child ellipses for composite), double-border weak entities and double-diamond identifying relationships, classic `1`/`N`/`M` cardinalities with `--` (partial) and `==` (total) double lines, and specialization **circle** (`d` / `o`) with double superclass line when total and `⊂` subset arc markers on subclass lines.
- **Semantic Notation Linter (`validateConceptualDiagram`) + Floating Diagnostics Panel**:
  - Detect hybrid/contradictory constructs without breaking live editing (e.g., `==` in Heuser, simple `1`/`N`/`M` in Heuser, `(min, max)` in Chen, contradictory `==` with `(0, ...)`, mixed cardinalities in the same diagram, or implicit `(min, max)` without a `notation heuser` header).
  - Surface a compact top-right canvas status badge (`✓` consistent vs `⚠`/`✕` issue count) opening a floating popover with diagnostic list, click-to-focus element, canvas edge highlighting, one-click per-issue **Fix**, and **Normalize All**.
- **Contextual Connection Inspector**:
  - Split **Cardinality** (structured per active school: `(min, max)` presets + min/max controls in Heuser; `1`/`N`/`M` presets + Participation selector in Chen) from **Role / Papel** (optional free-text label) so the visual UI cannot produce hybrid connections.
- **Explicit School Conversion Confirmation Modal**:
  - Switching between Peter Chen and Carlos Alberto Heuser in Canvas Properties opens a confirmation modal summarizing every change (`==` lines, cardinalities, attribute visual style, specializations, weak entities), reversible via `Ctrl+Z`.

## Capabilities

### New Capabilities
- `conceptual-notation-schools`: Dual-school conceptual ER rendering (Peter Chen / Elmasri vs. Carlos Alberto Heuser / brModelo), DSL `heuser` directive with `minmax`/`brmodelo` aliases, semantic notation linter with quick-fixes, contextual connection inspector, and conversion confirmation modal.

### Modified Capabilities
- `conceptual-minmax-notation`: Supersedes the hybrid `minmax` rendering behavior by mapping `minmax` as an alias of the faithful `heuser` school while preserving lossless `chen` ↔ `heuser` AST conversion and Conceptual → Logical mapping.

## Impact

- **Core compiler (`src/`)**: `src/types.ts`, `src/parser.ts`, `src/serializer.ts`, `src/conceptual-notation.ts`, `src/conceptual-linter.ts` (new), `src/layout.ts`, `src/renderer.ts`, `src/logical/converter.ts`, `src/index.ts`.
- **Playground (`playground/`)**: `playground/app.ts`, `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/help-examples.ts`, `playground/exporter.ts`.
- **Tests & Docs**: `src/conceptual-notation.test.ts`, `src/conceptual-linter.test.ts` (new), `src/renderer.test.ts`, `src/help-examples.test.ts`, `README.md`, `README_en.md`, `playground/public/llms.txt`.
