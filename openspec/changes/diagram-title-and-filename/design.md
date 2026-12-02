## Context

Both conceptual (`ChenAST`) and logical (`LogicalAST`) parsers already support root-level configuration directives (`theme`, `notation`, `dialect`, `attribute_layout`). Meanwhile, the Playground displays `#header-file-name` and `#editor-file-name` as static `<span>` elements and uses hardcoded download filenames across `.nkm`, `.svg`, `.png`, `.sql`, and `#/convert` links.

## Goals / Non-Goals

**Goals:**
- Allow users to name models inline in the Playground header or Canvas Properties and persist that name inside the DSL (`title "..."`) for both Conceptual and Logical diagrams.
- Restore the model name automatically into the UI whenever DSL code containing `title`/`titulo`/`name`/`nome` is typed, pasted, opened from `.nkm`, or converted from Conceptual to Logical.
- Render the diagram title cleanly inside the SVG/PNG above the diagram content (WYSIWYG across all 4 themes) without shifting or colliding with nodes.
- Generate clean ASCII filename slugs for all exports: `<slug>.nkm`, `<slug>.svg`, `<slug>.png`, `<slug>-<dialect>.sql`, and `#/convert?filename=<slug>`.

**Non-Goals:**
- Changing the SVG output or `viewBox` of diagrams that do NOT specify a `title`.
- Treating `nome`/`name`/`titulo`/`title` as reserved keywords inside entity/table attribute blocks (must remain 100% valid attribute/column names).

## Decisions

### 1. Context-Safe DSL Parsing (`src/parser.ts`, `src/logical/parser.ts`)
- **Conceptual (`src/parser.ts`)**: Do NOT turn `title`/`titulo`/`name`/`nome` into global `CONFIG` tokens in the lexer (that would break attributes named `nome`, `titulo`, etc.!). Instead, in the top-level statement loop of `Parser.parse()`, when `tok.type === "IDENTIFIER"` and `tok.value.toLowerCase()` is in `{"title", "titulo", "título", "name", "nome"}`, peek at the next token (`nextTok`): if `nextTok` is on the SAME line and is `STRING` or `IDENTIFIER` (i.e. NOT `LINK_PARTIAL` `--` and NOT `LINK_TOTAL` `==`), consume it as `ast.config.title`!
  - This guarantees `entidade Funcionario { nome }` and even `Titulo -- Possui` continue parsing with zero conflicts.
- **Logical (`src/logical/parser.ts`)**: Match top-level `^(title|titulo|título|name|nome)\s+("..."|'...'|.+)$` (only outside `table { ... }` blocks, and excluding relation operators `--` / `..`), unquoting `"..."` / `'...'` cleanly and storing in `config.title`.
- **Serialization**: Emit `title "${escape(title)}"` cleanly right after the header (`chenER` / `logicalER`) when `config.title` is non-empty.
- **Conversion (`src/logical/converter.ts`)**: Copy `title: chenAst.config.title` into `logicalAst.config` when present.

### 2. Clean Filename Slug (`slugifyDiagramTitle`)
- Export `slugifyDiagramTitle(title?: string | null, fallback = "diagrama"): string` from `src/index.ts`:
  - Normalize Unicode with `.normalize("NFD").replace(/[\u0300-\u036f]/g, "")` (strips Portuguese accents cleanly: `Gestão` → `gestao`, `Clínica` → `clinica`).
  - Lowercase, replace any run of non-`[a-z0-9]` with `-`, trim leading/trailing `-`, collapse duplicate `-`.
  - Fallback if empty (e.g. `"diagrama"` / `"modelo-logico"`).
- Export filenames:
  - `.nkm` → `${slug}.nkm`
  - `.svg` → `${slug}.svg`
  - `.png` → `${slug}.png`
  - `.sql` → `${slug}-${dialect}.sql` (e.g. `sistema-de-gestao-postgresql.sql`)
  - `#/convert` copied link → `filename=${slug}`
  - `#/convert` route itself: if query omits `filename` and the decoded DSL has `config.title`, default `filename` to `slugifyDiagramTitle(ast.config.title)`!

### 3. Static Export SVG/PNG Title Rendering (`src/renderer.ts`, `src/logical/renderer.ts`)
- Add optional `title?: string` to `RenderOptions` and `LogicalRenderOptions`, populated automatically in `render()` from `ast.config.title` (or explicit option override).
- When `title && title.trim()` **and `!options.interactive`** (static exports `.svg`, `.png`, `#/convert`, and programmatic `render()` — keeping the interactive Playground editing canvas clean):
  - Reserve `titleBandHeight = 52` above `minY`:
    - `effectiveMinY = minY - titleBandHeight`
    - `effectiveHeight = graph.height + titleBandHeight`
    - Ensure `effectiveWidth = Math.max(graph.width, approxTitleWidth + 60)` (centering horizontally if the title is wider than a tiny 1-entity diagram!).
  - Draw a clean `<g class="diagram-title-group" data-role="diagram-title">` centered at `cx = effectiveMinX + effectiveWidth / 2`, `ty = effectiveMinY + 26` with:
    - `<text class="diagram-title-text">` (`font-size: 18px; font-weight: 700; text-anchor: middle; dominant-baseline: middle`) using theme text color (`var(--chen-entity-text)` / `var(--logical-header-text)` or `var(--chen-line-text)` / `var(--logical-text)`).
    - Subtle accent rule `<line class="diagram-title-underline">` underneath (`y = ty + 14`) for visual polish.
  - Because the title sits cleanly above `minY`, it NEVER collides with entities, attributes, tables, or notes, and when `title` is empty the SVG output is byte-for-byte unchanged!
- In `playground/app.ts` `updateCanvasViewport()`: include `titleBandHeight` offset when `parsedAST?.config?.title` is set so Autofit mode frames the title cleanly too!

### 4. Playground Inline Header Editor & Canvas Properties (`playground/index.html`, `playground/app.ts`, `playground/style.css`, `playground/i18n.ts`)
- Replace static `#header-file-name` with a clean inline editable pill:
  - `<input id="header-file-name-input" class="file-name-input" type="text" ... />` + `<span class="file-ext-tag">.nkm</span>` (auto-sizing cleanly with hover/focus affordance and edit pencil icon).
  - Editing commits on `Enter` or `blur` (and updates `parsedAST.config.title` + syncs DSL via `serializeAndSync()`, recording an undo snapshot!). `Escape` cancels and restores the current title.
  - Empty input clears `parsedAST.config.title` and falls back to the localized default label (`diagrama` / `modelo-logico`) without polluting the DSL with an empty `title ""`.
- Mirror the model name in:
  - `#editor-file-name` (`<slug>.nkm`)
  - `document.title` (`<title> — Neko Model` when named, `Neko Model` when unnamed)
  - A dedicated **"Nome do Modelo / Model Name"** text input inside Canvas Properties (`renderCanvasInspector()`).
- Importing `.nkm` via `loadFileContent(file)`:
  - If the loaded DSL already has `config.title`, restore it into the header UI automatically.
  - If the loaded DSL has NO `config.title`, remember `importedFileBaseName = stripExt(file.name)` so the UI shows the file name and exports reuse it unless the user renames it!
