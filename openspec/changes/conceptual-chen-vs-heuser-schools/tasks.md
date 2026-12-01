## 1. Core Types, Parser, Serializer & Notation Conversion

- [x] 1.1 Update `ConceptualNotation` and `RenderOptions` (`lang?: "pt-br" | "en"`) in `src/types.ts`, and add `normalizeConceptualNotation()` + `isHeuserNotation()` helpers in `src/conceptual-notation.ts`.
- [x] 1.2 Update `src/parser.ts` to parse `notacao heuser` / `notation heuser` (plus `minmax` and `brmodelo` aliases -> `"heuser"`), and update `src/serializer.ts` to emit `notation heuser` / `notation chen` and preserve combined `cardinality` + `role` metadata cleanly.
- [x] 1.3 Update `convertConceptualNotation()` and add `summarizeConceptualConversion(ast, target)` in `src/conceptual-notation.ts`; update `src/logical/converter.ts` and `src/index.ts` exports.

## 2. Faithful Level-3 SVG Renderer & Layout

- [x] 2.1 Update `src/layout.ts` so Heuser lollipop attributes compute clean compact bounding boxes (including external label width so `viewBox` never clips) while preserving `[offset: dx, dy]` and `[pos: x, y]` manual dragging.
- [x] 2.2 Implement faithful **Heuser (brModelo)** rendering in `src/renderer.ts`: circle/lollipop attributes (`○` regular, `●` primary key, `◐` partial key, `○` + `(1,n)` multivalued, dashed stem `╌╌○` derived, chained composite circles, transparent drag hit-box), single-border weak entities and identifying relationships with Heuser identifying marker on the weak-entity edge, single-line `(min, max)` edges, and locale-aware specialization triangle `(t, e)`/`(p, c)` (PT-BR) vs `(t, d)`/`(p, o)` (EN).
- [x] 2.3 Implement faithful **Peter Chen (Elmasri & Navathe)** specialization rendering in `src/renderer.ts`: circle labeled `d`/`o`, double superclass line when `participation === "total"`, and `⊂` subset arc markers on subclass edges (preserving Chen ellipses and double borders for weak entities/identifying relationships).

## 3. Semantic Notation Linter (`src/conceptual-linter.ts`)

- [x] 3.1 Implement `validateConceptualDiagram(ast)`, `applyConceptualDiagnosticFix(ast, diag)`, and `normalizeConceptualDiagram(ast)` in `src/conceptual-linter.ts` covering `DOUBLE_LINE_IN_HEUSER`, `SIMPLE_CARD_IN_HEUSER`, `MINMAX_IN_CHEN`, `CONTRADICTORY_MIN_TOTAL`, `MIXED_NOTATIONS`, and `IMPLICIT_NOTATION_MISMATCH` (with no warning on derived attributes in Heuser).
- [x] 3.2 Export linter APIs from `src/index.ts` and add thorough unit tests in `src/conceptual-linter.test.ts`, `src/conceptual-notation.test.ts`, and `src/renderer.test.ts`.

## 4. Playground UI: Linter Badge/Popover, Contextual Inspector & Conversion Modal

- [x] 4.1 Add i18n strings (`playground/i18n.ts`), CodeMirror syntax keywords (`heuser`, `brmodelo` in `playground/neko-lang.ts`), HTML containers (`playground/index.html`), and styles (`playground/style.css`) for the floating linter badge/popover, lint edge highlighting, contextual connection inspector, and conversion confirmation modal.
- [x] 4.2 Wire the top-right floating Linter Badge & Popover into `playground/app.ts` (live updates on every parse, click-to-focus edge, per-diagnostic Fix button, Normalize All button, and SVG edge lint highlighting).
- [x] 4.3 Upgrade the Conceptual Connection Inspector in `playground/app.ts` to separate structured Cardinality (Heuser `(min, max)` presets + min/max controls vs. Chen `1`/`N`/`M` + Participation) from the optional Role field.
- [x] 4.4 Wire the School Conversion Confirmation Modal into Canvas Properties in `playground/app.ts`, passing active UI `lang` into `render()` / `renderSVG()` / `exporter.ts` and defaulting new conceptual diagrams to `notacao heuser` / `notation heuser`.

## 5. Guide Examples, Documentation & End-to-End Verification

- [x] 5.1 Update all 13 conceptual examples in `playground/help-examples.ts` and `src/help-examples.test.ts` to canonical `notacao heuser` / `notation heuser` (asserting zero linter diagnostics on every guide example!).
- [x] 5.2 Update `README.md`, `README_en.md`, and `playground/public/llms.txt` to document the two formal schools (`heuser` vs `chen`), aliases (`minmax`, `brmodelo`), Level-3 visuals, and linter APIs.
- [x] 5.3 Run `npx tsc --noEmit`, `npm test`, `npm run build`, and verify both schools, the floating linter popover + quick-fix, contextual inspector, and conversion modal in a real browser via Chrome CDP.
