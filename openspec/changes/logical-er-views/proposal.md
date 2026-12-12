## Why

Database schemas in production and in database courses routinely define **Views** (`CREATE VIEW` and PostgreSQL `CREATE MATERIALIZED VIEW`) alongside physical tables to encapsulate reporting queries, projections, and access layers. Currently, Neko Model's Logical Mode (`logicalER` / `modeloLogico`) models only physical tables and foreign-key relationships. Adding first-class **Views** — with distinct dashed visual cards, `..>` lineage dependency arrows, column import from linked sources, an optional editable `SELECT` query, and multi-dialect SQL DDL generation — makes Logical Mode complete for real-world relational schemas while teaching students the fundamental difference between physical storage tables and derived views.

## What Changes

- **Logical View & Dependency AST + Bilingual DSL (`view` / `visao`, `materialized_view` / `visao_materializada`, `..>`)**:
  - Support declaring regular and materialized views in Logical DSL (`view`/`visao`, `materialized_view`/`visao_materializada`, or `[materialized]` / `[materializada]`), projected columns (`name: type`), optional SQL definition (`as: "SELECT ..."`), and `Source ..> ViewName` dependency links.
  - Round-trip cleanly via `stringifyLogicalAST()`.
  - Existing diagrams keep working, including those with tables named `View` or `Visao`.
- **Distinct Visual SVG Rendering for Views & `..>` Dependencies**:
  - Render Views with a dashed border, theme-aware violet/accent header strip, `[VIEW]` or `[MAT. VIEW]` pill badge, and clean projected columns (`name` + `dataType` without `PK`/`FK`/`NN`/`UQ` badges).
  - Render `Source ..> View` dependencies as orthogonal/straight dashed lines with an open directional arrowhead (`╌╌▷`), distinct from Crow's Foot relationships and note links.
- **Multi-Dialect `CREATE VIEW` / `CREATE MATERIALIZED VIEW` SQL Generation**:
  - Emit `DROP [MATERIALIZED] VIEW IF EXISTS` in reverse dependency order **before** `DROP TABLE` when drop statements are enabled.
  - Emit `CREATE TABLE` statements first, followed by topologically sorted `CREATE OR REPLACE VIEW` (PostgreSQL/MySQL), `CREATE MATERIALIZED VIEW IF NOT EXISTS` (PostgreSQL, with executable standard-view fallback + explanatory comment on MySQL/SQLite), or `CREATE VIEW IF NOT EXISTS` (SQLite).
  - Generate a valid automatic `SELECT` skeleton from projected columns and linked sources whenever the custom `SELECT` query is empty, joining tables through their existing foreign keys.
- **Playground View Tool, Canvas Dependency Dragging & View Inspector**:
  - Add `👁 View` tool button in the Logical toolbox and view count in Canvas Properties.
  - Dragging a connection port between a `Table` and a `View` automatically creates a normalized `Table ..> View` dependency link (without injecting an `FK` column); dragging `View A` → `View B` creates `ViewA ..> ViewB`.
  - Build a dedicated **View Inspector** with View Name, **Materialized** checkbox, projected columns (`name` + dialect-suggested `type` + `↑`/`↓`/`✕`), **"📥 Import columns from linked sources"** expandable checklist (grouped by connected tables/views with Select All + duplicate avoidance), **`SELECT` SQL Query** `<textarea>`, and custom style colors, plus a **View Dependency Inspector** for `..>` edges.

## Capabilities

### New Capabilities
- `logical-er-views`: Logical ER regular and materialized Views (`view` / `visao`), `..>` lineage dependency arrows, multi-dialect `CREATE [MATERIALIZED] VIEW` SQL DDL export, Playground View tool, and View Inspector with one-click column import from linked sources.

### Modified Capabilities
- None.

## Impact

- **Core compiler (`src/logical/`)**: `src/logical/types.ts`, `src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/layout.ts`, `src/logical/renderer.ts`, `src/logical/sql-generator.ts`, `src/logical/view-columns.ts` (new).
- **Shared helper**: `unescapeNoteDSLText` in `src/note-renderer.ts`, also used by sticky notes, is corrected for text containing a literal backslash followed by `n`.
- **Playground (`playground/`)**: `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, `playground/neko-lang.ts`, `playground/logical-inspector.ts`, `playground/logical-view-inspector.ts` (new), `playground/app.ts`, `playground/help-examples.ts`.
- **Tests & Docs**: `src/logical/logical-views.test.ts` (new), `README.md`, `README_en.md`, `playground/public/llms.txt`.
