## Context

Phase 1 introduced `LogicalAST` (tables, typed columns, `PK`/`FK`/`NN`/`UQ`, relations) and Phase 2 introduced `convertConceptualToLogical`. Phase 3 transforms any `LogicalAST` into clean, executable SQL DDL scripts across PostgreSQL, MySQL, and SQLite.

## Goals / Non-Goals

**Goals:**
- Generate valid, readable, properly indented `CREATE TABLE` DDL for **PostgreSQL**, **MySQL**, and **SQLite**.
- Order tables topologically based on FK dependencies so executing the generated script succeeds on the first run without forward-reference errors (with reverse dependency order for optional `DROP TABLE IF EXISTS`).
- Resolve foreign key targets from explicit `col.references` first, and fall back gracefully to inferring from `ast.relations` when columns are declared simply as `[fk]`.
- Group multiple FK columns pointing to the same parent table into a single valid composite `FOREIGN KEY (c1, c2) REFERENCES Parent (p1, p2)` constraint (essential for weak entities and chained identifying relations).
- Provide an instant live-preview SQL Export Modal in the Playground (with `localStorage`-persisted dialect preference, Copy SQL, and `.sql` file download).

**Non-Goals:**
- Executing SQL against a live database or reverse-engineering SQL back into diagrams.

## Decisions

### Decision 1: Dialect Type Normalization
- Normalize common column types from Logical DSL cleanly per dialect:
  - **PostgreSQL**: `INTEGER`, `BIGINT`, `SMALLINT`, `VARCHAR(n)`, `CHAR(n)`, `TEXT`, `NUMERIC(p,s)` / `DECIMAL(p,s)`, `BOOLEAN`, `DATE`, `TIMESTAMP`, `TIME`, `UUID`, `JSONB`.
  - **MySQL**: `INT`, `BIGINT`, `SMALLINT`, `VARCHAR(n)`, `CHAR(n)`, `TEXT`, `DECIMAL(p,s)`, `TINYINT(1)`, `DATE`, `DATETIME`, `TIMESTAMP`, `TIME`, `CHAR(36)` (for `uuid`), `JSON`; appends `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`.
  - **SQLite**: `INTEGER` (for ints/booleans), `REAL` (for decimal/float/double), `TEXT` (for varchar/char/text/date/timestamp/uuid/json); prepends `PRAGMA foreign_keys = ON;`.

### Decision 2: Identifier Quoting
- Keep clean identifiers unquoted unless they contain spaces, hyphens, special characters, or SQL reserved words (e.g., `Order`, `User`, `Group`, `Select`, `Table`), in which case quote using `"` (PostgreSQL/SQLite) or `` ` `` (MySQL).

### Decision 3: Topological Sort & FK Grouping
- Build a directed dependency graph `parent -> child` from resolved FKs (ignoring self-references).
- Run Kahn's algorithm to emit parent tables first; append any remaining tables (in case of mutual cycles) in declaration order.
- When `includeDropTables: true`, emit `DROP TABLE IF EXISTS` statements in **reverse** dependency order (`CASCADE` for PostgreSQL).

### Decision 4: Playground Entry Points
- Show **`🧾 Exportar SQL`** button right beside the `🗃️ Lógico` mode pill in the header (exact visual counterpart to `⚡ Gerar Lógico` in Conceptual mode), plus a matching item in the Hamburger Menu.
