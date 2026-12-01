# Proposal: Conceptual `(min, max)` Cardinality Notation (Default)

## Why

In database modeling—especially in Brazilian courses and tools like brModelo—conceptual ER diagrams commonly represent relationship multiplicity using explicit `(min, max)` pairs such as `(0,1)`, `(1,1)`, `(0,N)`, and `(1,N)` on single lines (look-across convention), rather than Peter Chen's classic `1`/`N` labels combined with single/double participation lines (`--`/`==`).

Users need the ability to choose between **Numeric `(min, max)`** (the new default for Conceptual diagrams in the Playground) and **Classic Chen (`1` / `N` + double lines)** directly from the **Canvas Properties** panel, with explicit DSL persistence, automatic lossless conversion between notations, tailored connection inspector controls, and accurate Conceptual → Logical conversion.

## What Changes

1. **Conceptual Notation Directive in `chenER` DSL**:
   - Add `ConceptualNotation = "chen" | "minmax"` and `DiagramConfig.notation?: ConceptualNotation`.
   - Parse `notation chen | minmax` and `notacao chen | minmax` in `src/parser.ts`; preserve in `src/serializer.ts`; highlight in `playground/neko-lang.ts`.
   - Backward compatible: existing `chenER` files without `notation` continue rendering and converting with classic Chen semantics (`==` double lines).
2. **SVG Rendering for `minmax` Mode**:
   - Update `renderSVG` (`src/renderer.ts`) and `render` (`src/index.ts`) to accept `conceptualNotation?: ConceptualNotation` (or read `ast.config.notation`).
   - When `minmax` is active, always render relationship connection lines as single lines (`--`) because minimum multiplicity (`0` vs `1`) already expresses partial vs total participation.
3. **Explicit Lossless Conversion Between `chen` and `minmax` (Look-Across)**:
   - Create `src/conceptual-notation.ts` exporting `parseMinMaxCardinality`, `convertConceptualNotation(ast, targetNotation)`:
     - **Binary `chen` → `minmax` (look-across)**: pairs each endpoint's max (`1` / `N` / `M`) with the opposite endpoint's participation (`total` → `1`, `partial` → `0`), writing explicit `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` and normalizing links to `--`.
     - **Binary `minmax` → `chen`**: restores max (`1` / `N`) on each endpoint and transfers the opposite endpoint's minimum (`>= 1` → `total` `==`, `0` → `partial` `--`).
     - **N-ary (3+ entities)**: maps each endpoint's own participation (`0`/`1`) and max.
4. **Conceptual → Logical Converter (`minmax` Look-Across Support)**:
   - Update `src/logical/converter.ts` so when `ast.config.notation === "minmax"` (or `(min, max)` cardinalities are present), it derives FK `NOT NULL` and Logical cardinalities (`1`, `0..1`, `1..N`, `0..N`) accurately from the `(min, max)` pairs under look-across semantics.
5. **Playground Canvas Properties, Connection Inspector & `minmax` Default**:
   - Set **`minmax`** as the default Conceptual notation in the Playground (`MINIMAL_HEADER_PT`/`MINIMAL_HEADER_EN` include `notacao minmax`/`notation minmax`, and `localStorage` default is `"minmax"`).
   - Add **Notação Conceitual / Conceptual Notation** selector (`Numérica (min, max)` vs `Chen Clássico`) to the Conceptual **Canvas Properties** inspector. Switching converts all relationship connections explicitly in the DSL with Undo support (`recordState()`).
   - Update the Conceptual **Connection Inspector**: in `minmax` mode, show quick `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` preset selector + custom text input (for roles or custom ranges like `(1,5)`), hiding the double-line participation dropdown.
   - New connections created interactively in `minmax` mode default cleanly to `(1,1)` / `(0,N)` on single lines (`--`).

## Capabilities

### New Capabilities
- `conceptual-minmax-notation`: Explicit `(min, max)` look-across conceptual notation (`notation minmax`), bidirectional `chen ↔ minmax` AST conversion, single-line rendering, `minmax`-aware Conceptual → Logical conversion, and Playground Canvas/Connection inspector controls with `minmax` as the default for new conceptual diagrams.

### Modified Capabilities
- Conceptual DSL parser, renderer, serializer (`src/`).
- Conceptual → Logical converter (`src/logical/converter.ts`).
- Playground Canvas Properties, Connection Inspector, and blank starter templates (`playground/`).

## Impact

- **New files**: `src/conceptual-notation.ts`, `src/conceptual-notation.test.ts`.
- **Modified files**: `src/types.ts`, `src/parser.ts`, `src/renderer.ts`, `src/index.ts`, `src/logical/converter.ts`, `playground/app.ts`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/style.css`.
- **Zero regressions**: All existing classic Chen diagrams without `notation minmax` retain identical parsing, rendering, and conversion behavior.
