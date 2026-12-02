## 1. Core DSL Title Parsing, Serialization, Slug & Conversion

- [x] 1.1 Add `title?: string` to `DiagramConfig` (`src/types.ts`) and `LogicalConfig` (`src/logical/types.ts`), add `title?: string` to `RenderOptions` and `LogicalRenderOptions`, and add `slugifyDiagramTitle()` helper exported from `src/index.ts`.
- [x] 1.2 Add context-safe root-level parsing of `title` / `titulo` / `título` / `name` / `nome` in `src/parser.ts` (without breaking attributes or entities named `nome`/`titulo`) and `src/logical/parser.ts`.
- [x] 1.3 Emit `title "..."` in `src/serializer.ts` and `src/logical/serializer.ts`, and preserve `config.title` in `src/logical/converter.ts`.

## 2. WYSIWYG SVG Title Rendering

- [x] 2.1 Render centered theme-aware diagram title above `minY` (expanding top `viewBox` cleanly) in `src/renderer.ts` (Conceptual) and `src/logical/renderer.ts` (Logical) whenever `title` is non-empty, wired automatically via `render()` in `src/index.ts`.

## 3. Playground Editable Title UI & Slugged Exports

- [x] 3.1 Update `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, and `playground/neko-lang.ts` for the inline-editable header model name input, Canvas Properties "Model Name" field, and syntax highlighting.
- [x] 3.2 Wire bidirectional title sync in `playground/app.ts` (inline header edit, Canvas Properties input, DSL-to-UI restoration, `.nkm` import filename fallback, `document.title`, and `updateCanvasViewport()` title band framing).
- [x] 3.3 Update all Playground exports (`.nkm`, `.svg`, `.png`, `<slug>-<dialect>.sql`, and copied `#/convert` links) plus `#/convert` default filename fallback in `playground/convert-view.ts` to use `slugifyDiagramTitle()`.

## 4. Tests, Docs & End-to-End Verification

- [x] 4.1 Add unit tests in `src/diagram-title.test.ts` covering Conceptual & Logical parsing/serialization, attribute name non-conflict (`nome`/`titulo`), `slugifyDiagramTitle()`, Conceptual → Logical preservation, and SVG title rendering (present vs absent).
- [x] 4.2 Update `README.md`, `README_en.md`, and `playground/public/llms.txt` to document `title` / `titulo` / `nome`.
- [x] 4.3 Run `npx tsc --noEmit`, `npm test`, `npm run build`, and verify inline header editing, SVG title rendering, DSL persistence, and slugged downloads in Chrome CDP.
