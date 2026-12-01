# Proposal: Canvas Properties Inspector & SQL Dialect Support

## Why

Currently, clicking the empty canvas in Neko Model leaves the right-hand **Properties** panel showing only a placeholder empty state. Meanwhile, important diagram-level settings—such as the target **SQL Dialect** (`PostgreSQL`, `MySQL`, `SQLite`), **Logical Notation**, **Attribute Spacing**, **Theme**, **Viewport Mode**, and **Grid** settings—are either hidden inside the hamburger menu or only accessible inside the Export SQL modal.

Additionally, the column type dropdown in Logical tables uses a single static list mixing PostgreSQL-specific types (`jsonb`) with MySQL-specific types (`datetime`), regardless of the database target the user is modeling for.

## What Changes

1. **SQL Dialect in Logical DSL & Core Library**:
   - Add optional `dialect?: SqlDialect` (`"postgresql" | "mysql" | "sqlite"`) to `LogicalConfig`.
   - Parse `dialect <value>` and `dialeto <value>` in `src/logical/parser.ts` and serialize `dialect <value>` in `src/logical/serializer.ts`.
   - Update `generateSQL()` in `src/logical/sql-generator.ts` to default to `options.dialect || ast.config.dialect || "postgresql"` and ensure clean type mappings for all dialect-suggested column types (`serial`, `bigserial`, `timestamptz`, `bytea`, `tinyint`, `blob`, etc.).
   - Export `SQL_TYPES_BY_DIALECT` and `getSqlTypesForDialect(dialect)` so both the Playground inspector and external consumers share a single source of truth.
   - Add `dialect` / `dialeto` and dialect names/types to CodeMirror syntax highlighting (`playground/neko-lang.ts`).
2. **Canvas Properties Inspector (Conceptual & Logical Modes)**:
   - When no element or connection is selected (including clicking empty canvas), display **Canvas Properties** in the right-hand inspector instead of a blank message:
     - **Diagram Summary** (live count of tables/relations/notes in Logical mode, or entities/relationships/specializations/notes in Conceptual mode).
     - **SQL Dialect** selector (`PostgreSQL`, `MySQL`, `SQLite`) in Logical mode—non-destructive when switched, persisting into `ast.config.dialect` (DSL) and `localStorage`, and syncing bidirectionally with the Export SQL modal.
     - **Logical Notation** (Logical mode) or **Attribute Spacing** (Conceptual mode).
     - **Theme**, **Viewport Mode**, and **Grid** controls (toggle, size, color, and presets), fully synchronized with the hamburger menu and canvas toolbar.
3. **Dialect-Aware Table Column Type Dropdown**:
   - Keep `<input type="text" list="logical-sql-types">` in `playground/logical-inspector.ts` so users can pick common types or type custom lengths/precisions, dynamically populated from `getSqlTypesForDialect(activeDialect)`.
4. **URL Converter Compatibility**:
   - Update `generateDiagramSql` in `playground/exporter.ts` so `#/convert?output=SQL` honors `ast.config.dialect` when `dialect` is not explicitly overridden in the URL.

## Capabilities

### New Capabilities
- `canvas-properties-and-sql-dialect`: Bidirectional `dialect` / `dialeto` Logical DSL directive, per-dialect SQL column type suggestions, Canvas Properties Inspector in both Conceptual and Logical modes, and live synchronization with the Export SQL modal.

### Modified Capabilities
- Logical DSL parser, serializer, and SQL DDL generator (`src/logical/`).
- Logical table inspector & Playground inspector/SQL modal (`playground/`).

## Impact

- **Modified files**: `src/logical/types.ts`, `src/logical/parser.ts`, `src/logical/serializer.ts`, `src/logical/sql-generator.ts`, `src/index.ts`, `playground/logical-inspector.ts`, `playground/app.ts`, `playground/exporter.ts`, `playground/convert-url.ts`, `playground/i18n.ts`, `playground/style.css`, `playground/neko-lang.ts`.
- **Tests**: Extend `src/logical/logical.test.ts` and `src/logical/sql-generator.test.ts` for `dialect` round-trip, SQL fallback, and per-dialect type suggestions.
- **Backward compatible**: Existing `.nkm` files without `dialect` continue working and default to the active Playground preference or `postgresql`.
