## Why

When designing Conceptual or Logical ER diagrams, users frequently need to attach freeform annotations, business rules, or explanatory reminders directly on the canvas (such as cardinality assumptions, normalization notes, or stakeholder comments). Currently neither the Conceptual nor Logical mode supports visual notes.

## What Changes

- Introduce a first-class **Sticky Note (`note` / `nota`)** element supported across **both Conceptual (`chenER`) and Logical (`logicalER` / `modeloLogico`)** diagrams.
- Add `DiagramNote` to the core AST types and a shared note sizing & folded-corner SVG renderer (`src/note-renderer.ts`) with default light-yellow background (`#fef9c3`), warm border, auto-contrasting text color, and multiline wrapping.
- Update both Conceptual (`src/parser.ts`, `src/serializer.ts`, `src/layout.ts`, `src/renderer.ts`) and Logical (`src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/layout.ts`, `src/logical/renderer.ts`, `src/logical/converter.ts`) engines to parse, serialize, lay out, render, and carry over notes during Conceptual → Logical conversion.
- Add a shared **Nota / Note** tool (`📝`) to the Playground toolbox visible in both modes, allowing users to click on the canvas to place a note, drag/align/marquee-select/delete notes just like other nodes, and edit the note's multiline text and background color (color picker + pastel presets with light yellow `#fef9c3` default) in the Properties Inspector.
- Highlight `note` / `nota` keywords in CodeMirror (`playground/neko-lang.ts`) and add unit tests covering both engines.

## Capabilities

### New Capabilities
- `diagram-sticky-notes`: Bilingual DSL (`note` / `nota`), shared folded-corner SVG note rendering, dual-mode Conceptual & Logical support (including Conceptual → Logical preservation), and Playground toolbox/inspector editing with customizable background colors defaulting to light yellow (`#fef9c3`).

### Modified Capabilities
<!-- Existing Conceptual and Logical features remain fully backward compatible -->

## Impact

- Core library: `src/types.ts`, new `src/note-renderer.ts`, `src/parser.ts`, `src/serializer.ts`, `src/layout.ts`, `src/renderer.ts`, `src/logical/types.ts`, `src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/layout.ts`, `src/logical/renderer.ts`, `src/logical/converter.ts`, and `src/note.test.ts`.
- Playground: `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/logical-inspector.ts`, `playground/app.ts`.
