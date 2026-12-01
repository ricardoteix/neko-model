## Why

Neko Model currently supports only Conceptual Entity-Relationship diagrams using Peter Chen's notation (`chenER`). Database students, educators, and engineers frequently also need to create **Logical (Relational) Diagrams** with tables, typed columns, primary/foreign keys, constraints, and Crow's Foot / `(min,max)` cardinality relationships directly within the same visual and declarative `.nkm` environment.

## What Changes

- Introduce a modular **Logical ER compiler engine** under `src/logical/` supporting bilingual declarative DSL (`logicalER` / `modeloLogico`), AST parsing, round-trip serialization, Dagre-based table layout, and multi-theme SVG rendering.
- Support unified relational cardinality notation with three visual rendering modes: **Crow's Foot (Pé-de-Galinha)**, **Numeric `(min,max)` (brModelo/Heuser)**, and **Both** (default), persisted in `localStorage`.
- Add automatic diagram-kind detection (`detectDiagramKind`) in `src/index.ts` so `render()` and `.nkm` file loading seamlessly support both Conceptual (`chenER`) and Logical (`logicalER`) diagrams with zero breaking changes.
- Update the Playground UI with:
  - Active diagram mode indicator pill in the top header (`Conceitual` / `Lógico`).
  - **New Conceptual** and **New Logical** actions in the hamburger menu.
  - Updated **Welcome Onboarding Modal** offering blank and starter cards for both Conceptual and Logical modeling.
  - Adaptive **Toolbox** (showing `Table` creation tool in Logical mode) and **Properties Inspector** (`playground/logical-inspector.ts`) with full inline column editing (name, SQL type, `PK`, `FK`, `NN`, `UQ`, reorder, delete) and relationship editing (cardinalities, label, identifying/non-identifying line style).
  - Automatic FK column generation when visually connecting Table A to Table B via connection ports on the canvas.
  - CodeMirror syntax highlighting for Logical DSL keywords/types and starter examples in the Help & Examples drawer.

## Capabilities

### New Capabilities
- `logical-er-diagram`: Complete Logical (Relational) ER diagram DSL, parser, serializer, layout, multi-notation SVG renderer, visual table/column/relation editor, auto-FK creation, and mode selection UX.

### Modified Capabilities
<!-- No existing Chen conceptual requirements are altered; chenER continues to work identically -->

## Impact

- Core library: new `src/logical/` modules (`types.ts`, `parser.ts`, `serializer.ts`, `layout.ts`, `renderer.ts`, `logical.test.ts`), updated `src/index.ts`.
- Playground: new `playground/logical-inspector.ts`, updated `playground/app.ts`, `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/help-examples.ts`.
- Zero regressions on existing Conceptual (`chenER`) diagrams, tests, or SVG/PNG/`.nkm` exports.
