## 1. Core Logical ER Engine (`src/logical/`)

- [x] 1.1 Define Logical ER types (`src/logical/types.ts`) for AST, tables, columns, constraints, cardinalities, notations, and positioned graph
- [x] 1.2 Implement bilingual parser (`src/logical/parser.ts`) supporting `logicalER`/`modeloLogico`, `table`/`tabela`, constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`), positions, styles, and Crow's Foot + numeric relationships
- [x] 1.3 Implement round-trip serializer (`src/logical/serializer.ts`)
- [x] 1.4 Implement Dagre-based table layout engine (`src/logical/layout.ts`) with dynamic table sizing and manual position support
- [x] 1.5 Implement multi-theme SVG renderer (`src/logical/renderer.ts`) with table cards, badges, interactive ports, geometric Crow's Foot glyphs, and `(min,max)` numeric labels (`crowsfoot` / `numeric` / `both`)
- [x] 1.6 Add `detectDiagramKind()` and unified routing in `src/index.ts`

## 2. Unit Tests

- [x] 2.1 Add comprehensive Vitest suite (`src/logical/logical.test.ts`) covering parser, bilingual syntax, serializer round-trip, layout sizing, SVG rendering for all 3 notations, and `detectDiagramKind` routing

## 3. Localization, Syntax Highlighting & Help Examples

- [x] 3.1 Add PT-BR and EN translations and Logical starter templates in `playground/i18n.ts`
- [x] 3.2 Update CodeMirror 6 grammar (`playground/neko-lang.ts`) to highlight Logical ER keywords, constraints, and SQL types
- [x] 3.3 Add Logical ER examples and category to `playground/help-examples.ts`

## 4. Playground UI & Visual Editor Integration

- [x] 4.1 Update `playground/index.html` and `playground/style.css` with active mode pill badge, New Conceptual / New Logical actions, Logical notation preference selector, updated Welcome Modal cards, Logical toolbox button, and Table/Column inspector styles
- [x] 4.2 Implement `playground/logical-inspector.ts` for interactive table, column (name, SQL type, PK/FK/NN/UQ, add/reorder/delete), and relationship editing
- [x] 4.3 Integrate Logical ER mode into `playground/app.ts` (compilation, drag, marquee selection, alignment, port-to-port connection with auto-FK column creation, viewport modes, notation persistence, and SVG/PNG exports)

## 5. Verification & Build

- [x] 5.1 Run full Vitest suite (`npm test`), full production build (`npm run build`), and strict TypeScript check (`npx tsc --noEmit`)
