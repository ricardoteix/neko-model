## Why

With both Logical ER modeling (Phase 1) and Conceptual-to-Logical conversion (Phase 2) in place, the final step of the database design lifecycle is turning the Logical Relational Model into executable **SQL DDL (`CREATE TABLE`)** scripts. Providing built-in multi-dialect SQL generation with live preview, copy, and `.sql` file download completes Neko Model's end-to-end Conceptual → Logical → Physical SQL workflow.

## What Changes

- Implement a zero-dependency, dependency-ordered SQL DDL generator (`src/logical/sql-generator.ts`) exporting `generateSQL(ast: LogicalAST, options?: SqlGenerateOptions): string`.
- Support three major relational dialects: **PostgreSQL**, **MySQL** (`InnoDB` / `utf8mb4`), and **SQLite** (`PRAGMA foreign_keys = ON`).
- Support single and composite `PRIMARY KEY`s, single and composite `FOREIGN KEY ... REFERENCES` constraints (resolving both explicit `[fk -> Table.col]` references and inferred relationships from `ast.relations`), `NOT NULL`, `UNIQUE`, optional `IF NOT EXISTS`, optional `DROP TABLE IF EXISTS`, and topological table ordering so parent tables are created before dependent child tables.
- Add an **"Exportar SQL" / "Export SQL"** button in the header (visible in Logical mode) and in the Hamburger Menu, opening a live-preview **Export SQL Modal** with dialect selector (persisted in `localStorage`), options checkboxes, syntax-clean monospace preview, **Copy SQL**, and **Download `.sql`** actions.
- Add comprehensive unit tests (`src/logical/sql-generator.test.ts`) verifying all three dialects, composite keys, topological ordering, FK inference, and end-to-end Conceptual → Logical → SQL pipeline.

## Capabilities

### New Capabilities
- `logical-sql-ddl-export`: Multi-dialect SQL DDL (`CREATE TABLE`) generation from `LogicalAST` with dependency-aware table ordering, composite PK/FK support, and interactive live-preview SQL Export Modal in the Playground.

### Modified Capabilities
<!-- No existing requirements modified -->

## Impact

- Core library: new `src/logical/sql-generator.ts` and `src/logical/sql-generator.test.ts`; exported in `src/index.ts`.
- Playground: updated `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, and `playground/app.ts`.
