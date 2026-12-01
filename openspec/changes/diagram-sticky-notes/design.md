## Context

Both Conceptual (`chenER`) and Logical (`logicalER`) diagrams share the same interactive canvas infrastructure (1:1 drag, snap-to-grid, marquee selection, alignment, zoom/pan, themes, SVG/PNG export). Adding Sticky Notes cleanly across both engines requires a shared `DiagramNote` model and shared SVG drawing utility so notes behave and look identically regardless of active diagram mode.

## Goals / Non-Goals

**Goals:**
- Support `note` / `nota` syntax in both `chenER` and `logicalER` / `modeloLogico` DSLs with full round-trip serialization (including `\n` line breaks and escaped quotes).
- Render notes as crisp folded-corner sticky notes with default light-yellow fill (`#fef9c3`), clean border derived from fill or default `#eab308`, auto-contrasting readable ink, and automatic multiline sizing.
- Make the **Nota / Note** tool always available in the Playground toolbox for both Conceptual and Logical modes.
- Allow editing multiline note text (`<textarea>`) and background color (native `<input type="color">` + quick pastel swatches starting with light yellow `#fef9c3`) in the Properties Inspector in both modes.
- Preserve notes when converting Conceptual → Logical.

**Non-Goals:**
- Drawing ER relationships/arrows attached to sticky notes.

## Decisions

### Decision 1: Unified DSL Syntax
- Format:
  ```text
  note Nota_1 "Texto da anotação\nSegunda linha" [pos: 200, 120] [fill: #fef9c3]
  ```
- Also accepts `nota` in PT-BR, optional `[fill: ...]`, optional `[pos: x, y]`, and `note "Texto"` (auto-assigning an ID if omitted).
- String escapes (`\n`, `\"`, `\\`) are supported in both parsers and serializers.

### Decision 2: Shared Note Layout & Renderer (`src/note-renderer.ts`)
- Pure helpers:
  - `DEFAULT_NOTE_FILL = "#fef9c3"`
  - `measureNoteBox(text: string): { width: number; height: number; lines: string[] }` (wraps long lines at ~28 chars while respecting explicit `\n`, minimum width `160px`, height `max(64, lines * 18 + 28)`).
  - `drawNoteSVG(note: { id, x, y, width, height, text, style }, interactive: boolean): string` — draws folded top-right dog-ear path, inner fold flap, wrapped `<text>` lines with auto-contrasted text color (dark ink `#422006` on light fills, crisp `#f8fafc` on dark fills), and `class="node-group${interactive ? " interactive" : ""}" data-id="..." data-type="note"`.

### Decision 3: Seamless Dual-Mode Playground Integration
- Single shared `#tool-btn-note` button in `.toolbox-items` (always visible in both Conceptual and Logical modes).
- Clicking canvas with `activeTool === "note"` appends a `DiagramNote` to `parsedAST.notes` with default `fill: "#fef9c3"`, selects it immediately, and focuses the Note Inspector (`textarea` + color picker + 5 pastel presets + Delete Note).
