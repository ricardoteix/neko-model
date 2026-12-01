## 1. Shared Note Model & Renderer

- [x] 1.1 Add `DiagramNote` to `src/types.ts` (and `notes?: DiagramNote[]` to `ChenAST` and `LogicalAST`)
- [x] 1.2 Create `src/note-renderer.ts` with `DEFAULT_NOTE_FILL = "#fef9c3"`, multiline text wrapping/measurement, contrast calculation, and folded-corner SVG rendering

## 2. Conceptual & Logical Engine Support

- [x] 2.1 Add `note`/`nota` parsing (with string escape handling), serialization, layout positioning, and SVG rendering to Conceptual engine (`src/parser.ts`, `src/serializer.ts`, `src/layout.ts`, `src/renderer.ts`)
- [x] 2.2 Add `note`/`nota` parsing, serialization, layout positioning, SVG rendering, and conversion preservation to Logical engine (`src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/layout.ts`, `src/logical/renderer.ts`, `src/logical/converter.ts`)

## 3. Playground Tool, Inspector & Syntax Highlighting

- [x] 3.1 Add shared Note tool (`#tool-btn-note`) in `playground/index.html`, pastel swatch/textarea styles in `playground/style.css`, translations in `playground/i18n.ts`, and keyword highlighting in `playground/neko-lang.ts`
- [x] 3.2 Implement Note creation, dragging, marquee selection, alignment, deletion, and Note Properties Inspector (text + background color picker + pastel presets) for both Conceptual and Logical modes in `playground/app.ts` and `playground/logical-inspector.ts`

## 4. Tests & Verification

- [x] 4.1 Add unit tests (`src/note.test.ts`) verifying Conceptual & Logical note parsing, serialization, multiline escaping, SVG rendering, default `#fef9c3` fill, and conversion preservation
- [x] 4.2 Run full Vitest suite (`npm test`), TypeScript check (`npx tsc --noEmit`), and production build (`npm run build`)
