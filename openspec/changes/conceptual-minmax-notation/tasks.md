# Tasks: Conceptual `(min, max)` Cardinality Notation (Default)

## 1. Core Conceptual Notation Engine
- [x] 1.1 Add `ConceptualNotation = "chen" | "minmax"`, `DiagramConfig.notation?: ConceptualNotation`, and `RenderOptions.conceptualNotation?: ConceptualNotation` in `src/types.ts`.
- [x] 1.2 Parse `notation` / `notacao` (`chen` | `minmax`) in `src/parser.ts` and forward `conceptualNotation` in `src/index.ts` and `src/renderer.ts` (rendering single lines in `minmax` mode).
- [x] 1.3 Create `src/conceptual-notation.ts` exporting `parseMinMaxCardinality`, `formatMinMaxCardinality`, and `convertConceptualNotation` (explicit look-across `chen ↔ minmax` conversion for binary and N-ary relationships) and re-export from `src/index.ts`.

## 2. Conceptual → Logical Converter (`minmax` Look-Across)
- [x] 2.1 Update `src/logical/converter.ts` to use `parseMinMaxCardinality` in `isManyCardinality` and derive effective participation (`NOT NULL` + `fromCard`/`toCard`) from look-across `(min, max)` pairs in `minmax` mode (1:N, 1:1, N:M, and weak entities).

## 3. Playground UI & `minmax` Default
- [x] 3.1 Update `MINIMAL_HEADER_PT` / `MINIMAL_HEADER_EN` in `playground/i18n.ts` to default to `notacao minmax` / `notation minmax`, and add PT-BR/EN labels for the Conceptual Notation selector and `(min, max)` connection controls.
- [x] 3.2 Add `minmax` and `chen` value highlighting in `playground/neko-lang.ts` and preset chip styling in `playground/style.css`.
- [x] 3.3 Update `playground/app.ts`:
  - Add **Notação Conceitual** selector to Conceptual Canvas Properties (`minmax` default), converting DSL connections explicitly via `convertConceptualNotation` with Undo (`recordState()`).
  - Tailor Conceptual Connection Inspector for `minmax` (quick `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` buttons + custom input; hide double-line Participation dropdown).
  - Default newly drawn Conceptual relationship connections in `minmax` mode to `(1,1)` / `(0,N)` with single line `--`.

## 4. Tests & Verification
- [x] 4.1 Create `src/conceptual-notation.test.ts` covering parser/serializer round-trip, single-line SVG rendering, lossless `chen ↔ minmax` conversion, and `minmax` Conceptual → Logical conversion (1:N, 1:1, N:M, weak entity).
- [x] 4.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 4.3 Verify in Chrome CDP: blank Conceptual diagram starts in `minmax`, Canvas Properties toggles `minmax ↔ chen` updating DSL + SVG live, Connection Inspector shows `(0,1)/(1,1)/(0,N)/(1,N)` presets in `minmax` mode, and Generate Logical maps FKs accurately.
