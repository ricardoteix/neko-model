# Tasks: Canvas Properties Inspector & SQL Dialect Support

## 1. Core Logical DSL & SQL Dialect Support
- [x] 1.1 Define `SqlDialect` in `src/logical/types.ts` and add `dialect?: SqlDialect` to `LogicalConfig`.
- [x] 1.2 Parse `dialect` / `dialeto` (with aliases `postgres`/`pg`, `mysql`, `sqlite`/`sqlite3`) in `src/logical/parser.ts` and serialize `dialect` in `src/logical/serializer.ts`.
- [x] 1.3 Export `SQL_TYPES_BY_DIALECT` and `getSqlTypesForDialect` in `src/logical/sql-generator.ts` (and re-export from `src/index.ts`), update `generateSQL` to fall back to `ast.config.dialect`, and ensure `mapSqlType` handles all suggested types (`timestamptz`, `bytea`, `tinyint`, `serial`, `bigserial`, `blob`).
- [x] 1.4 Update `playground/convert-url.ts` and `playground/exporter.ts` so `#/convert?output=SQL` respects `ast.config.dialect` when `dialect` URL param is omitted, and add `dialect`/`dialeto` keywords to `playground/neko-lang.ts`.

## 2. Dialect-Aware Table Inspector & Canvas Properties Panel
- [x] 2.1 Update `playground/logical-inspector.ts` to accept `dialect: SqlDialect` and populate `<datalist id="logical-sql-types">` from `getSqlTypesForDialect(dialect)`.
- [x] 2.2 Add PT-BR and EN translation keys in `playground/i18n.ts` for Canvas Properties section headers, SQL Dialect selector/hint, and summary counters.
- [x] 2.3 Add clean styling in `playground/style.css` for the Canvas Properties summary card and section layout.
- [x] 2.4 Implement `renderCanvasInspector()` in `playground/app.ts` (shown when no element/connection is selected in both Conceptual & Logical modes) and synchronize SQL Dialect, Theme, Notation, Spacing, Viewport Mode, and Grid bidirectionally with the Export SQL modal, hamburger menu, and DSL.

## 3. Tests & Verification
- [x] 3.1 Add unit tests in `src/logical/logical.test.ts` and `src/logical/sql-generator.test.ts` covering `dialect`/`dialeto` parsing & serialization, AST dialect fallback in `generateSQL`, cross-dialect type mapping, and `getSqlTypesForDialect`.
- [x] 3.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 3.3 Verify in Chrome CDP: clicking canvas shows Canvas Properties in Logical & Conceptual modes, switching dialect updates DSL (`dialect mysql`/`dialect sqlite`), updates Table column `<datalist>`, and syncs Export SQL modal.
