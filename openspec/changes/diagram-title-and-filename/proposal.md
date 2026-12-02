## Why

Users currently cannot name their Neko Model diagrams: the Playground header displays a static `"diagrama.nkm"` badge, exported files always use hardcoded generic names (`model.nkm`, `chen-er-diagram.svg`, `chen-er-diagram.png`, `schema-postgresql.sql`), and diagram titles are neither persisted inside the DSL nor rendered on exported images. Allowing users to name a diagram directly in the UI or DSL — syncing it bidirectionally, rendering a clean title inside the exported SVG/PNG, and using a clean slug for every downloaded file — makes sharing, archiving, and grading student diagrams dramatically easier.

## What Changes

- **Bidirectional DSL Title Directive (`title` / `titulo` / `name` / `nome`)**:
  - Support `title "..."` (plus aliases `titulo`, `título`, `name`, `nome`, quoted or unquoted) in both Conceptual (`chenER`) and Logical (`logicalER` / `modeloLogico`) diagram headers without ever conflicting with entity attributes named `nome`, `name`, `titulo`, or `title`.
  - Serialize canonically as `title "..."` in both `stringifyAST()` and `stringifyLogicalAST()`.
  - Preserve `title` automatically during Conceptual → Logical conversion (`convertConceptualToLogical()`).
- **Clean Filename Slug Helper (`slugifyDiagramTitle`)**:
  - Convert any diagram title (e.g. `"Sistema de Gestão — Clínica"`) into a portable lowercase ASCII filename slug (`sistema-de-gestao-clinica`), used across `.nkm`, `.svg`, `.png`, `.sql` (`<slug>-<dialect>.sql`), and copied `#/convert?filename=<slug>` links.
- **WYSIWYG Diagram Title Inside SVG & PNG**:
  - When a diagram has a non-empty `title`, both `renderSVG()` (Conceptual) and `renderLogicalSVG()` (Logical) expand the top of `viewBox` cleanly (`~52px`) and draw a centered, theme-styled title banner above the diagram shapes (zero overlap with existing elements; empty-title diagrams remain 100% unchanged).
- **Editable Playground Header & Canvas Properties**:
  - Make `#header-file-name` inline-editable (click to edit, Enter/blur commits to DSL, Esc cancels), mirrored in `#editor-file-name`, `document.title`, and a dedicated **Model Name / Nome do Modelo** field in Canvas Properties.
  - When opening a `.nkm` file without an inline `title` directive, inherit the imported filename cleanly on the UI.

## Capabilities

### New Capabilities
- `diagram-title-and-filename`: Bidirectional conceptual & logical DSL `title` directive, WYSIWYG SVG/PNG title rendering, inline-editable Playground title UI, and slugged filenames for all exports (`.nkm`, `.svg`, `.png`, `<slug>-<dialect>.sql`, and `#/convert`).

### Modified Capabilities
- None.

## Impact

- **Core compiler (`src/`)**: `src/types.ts`, `src/parser.ts`, `src/serializer.ts`, `src/renderer.ts`, `src/logical/types.ts`, `src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/renderer.ts`, `src/logical/converter.ts`, `src/index.ts`.
- **Playground (`playground/`)**: `playground/index.html`, `playground/style.css`, `playground/app.ts`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/convert-view.ts`.
- **Tests & Docs**: `src/diagram-title.test.ts` (new), `README.md`, `README_en.md`, `playground/public/llms.txt`.
