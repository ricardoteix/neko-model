# Design: Canvas Properties Inspector & SQL Dialect Support

## Context

In Neko Model:
- `src/logical/types.ts` defines `LogicalConfig` (`theme`, `notation`).
- `src/logical/sql-generator.ts` defines `SqlDialect = "postgresql" | "mysql" | "sqlite"` and `generateSQL(ast, options)`.
- `playground/logical-inspector.ts` renders table and relation properties and uses a static `SQL_TYPE_SUGGESTIONS` array for the column type `<datalist>`.
- `playground/app.ts` manages `STORAGE_KEY_SQL_DIALECT` (`neko_model_sql_dialect`), `#sql-dialect-select` (in the Export SQL modal), and `renderInspector()`.

## Architectural Decisions

### 1. Shared `SqlDialect` Type & Dialect-Specific Column Types
- Define `SqlDialect = "postgresql" | "mysql" | "sqlite"` in `src/logical/types.ts` (and re-export from `src/logical/sql-generator.ts` and `src/index.ts`) so `LogicalConfig.dialect?: SqlDialect` has no circular imports.
- Export `SQL_TYPES_BY_DIALECT: Record<SqlDialect, readonly string[]>` and `getSqlTypesForDialect(dialect?: SqlDialect)` from `src/logical/sql-generator.ts` (re-exported from `src/index.ts`):
  - **PostgreSQL**: `integer`, `bigint`, `smallint`, `serial`, `bigserial`, `varchar(100)`, `varchar(255)`, `char(1)`, `text`, `numeric(10,2)`, `real`, `double precision`, `boolean`, `date`, `time`, `timestamp`, `timestamptz`, `uuid`, `jsonb`, `json`, `bytea`
  - **MySQL**: `int`, `bigint`, `smallint`, `tinyint`, `varchar(100)`, `varchar(255)`, `char(1)`, `text`, `decimal(10,2)`, `float`, `double`, `boolean`, `date`, `time`, `datetime`, `timestamp`, `json`, `blob`
  - **SQLite**: `integer`, `text`, `real`, `blob`, `numeric`
- Update `mapSqlType` in `src/logical/sql-generator.ts` to handle all suggested types cleanly across cross-dialect exports:
  - `timestamptz` -> `TIMESTAMPTZ` (PostgreSQL), `TIMESTAMP` (MySQL), `TEXT` (SQLite)
  - `bytea` / `blob` -> `BYTEA` (PostgreSQL), `BLOB` (MySQL), `BLOB` (SQLite)
  - `tinyint` -> `SMALLINT` (PostgreSQL), `TINYINT` (MySQL), `INTEGER` (SQLite)
  - `serial` / `bigserial` -> `SERIAL` / `BIGSERIAL` (PostgreSQL), `INT` / `BIGINT` (MySQL), `INTEGER` (SQLite)

### 2. Bidirectional DSL Directive (`dialect` / `dialeto`)
- `src/logical/parser.ts`: Accept `^(theme|tema|notation|notacao|notação|dialect|dialeto)\s+([a-zA-Z0-9_-]+)$` (case-insensitive). Normalize common aliases: `postgres`/`pg`/`postgresql` -> `"postgresql"`, `mysql` -> `"mysql"`, `sqlite`/`sqlite3` -> `"sqlite"`.
- `src/logical/serializer.ts`: Emit `dialect ${ast.config.dialect}` right after `notation` when `ast.config.dialect` is defined.
- `src/logical/sql-generator.ts`: `const dialect: SqlDialect = options.dialect || ast.config.dialect || "postgresql";`.
- `playground/convert-url.ts` & `playground/exporter.ts`: Keep `req.dialect` optional (`ConvertSqlDialect | undefined`) so `#/convert?output=SQL` uses explicit `&dialect=` if provided, otherwise falls back to `ast.config.dialect || "postgresql"`.

### 3. Single Source of Truth for Active SQL Dialect in Playground
- Maintain `let sqlDialect: SqlDialect` in `playground/app.ts` initialized from `localStorage.getItem(STORAGE_KEY_SQL_DIALECT) || "postgresql"`.
- When compiling a Logical diagram (`compileDiagram()`):
  - If `parsedAST.config.dialect` is present, sync `sqlDialect = parsedAST.config.dialect` and `sqlDialectSelect.value = sqlDialect` so opening a `.nkm` file with `dialect mysql` immediately reflects MySQL everywhere (Canvas Inspector, Table dropdown, Export SQL modal).
- When the user changes the dialect in **either** the Canvas Inspector **or** the Export SQL modal:
  - Update `sqlDialect`, `sqlDialectSelect.value`, and `localStorage`.
  - If in Logical mode with a valid `parsedAST`, update `parsedAST.config.dialect = sqlDialect` and `serializeAndSync(false)` (non-destructive: column types are preserved untouched).
- Pass `dialect: sqlDialect` into `renderLogicalInspector(...)` so table column `<datalist id="logical-sql-types">` always lists the active dialect's common types.

### 4. Canvas Properties Inspector (Empty Selection View)
- Add `renderCanvasInspector()` in `playground/app.ts`, invoked whenever nothing is selected in **both** Conceptual and Logical modes (replacing `<p class="empty-state">`).
- Sections rendered cleanly using existing `.inspector-group` / `.grid-color-presets` classes:
  1. **Canvas Header & Summary Pill**: Mode badge + counts (e.g., `2 tabelas · 1 relac.` or `3 entidades · 1 relac.`).
  2. **Logical-only section**:
     - **Dialeto SQL** (`PostgreSQL`, `MySQL`, `SQLite`) + subtle hint showing non-destructive SQL export & column type suggestions.
     - **Notação Lógica** (`Ambos`, `Pé-de-Galinha`, `Numérica`).
  3. **Conceptual-only section**:
     - **Espaçamento de Atributos** (`Manual`, `Dinâmico`, `Zigue-zague`, `Clássico`).
  4. **Appearance & Canvas section (both modes)**:
     - **Tema** (`default`, `dark`, `forest`, `neutral`).
     - **Enquadramento** (`free`, `autofit`).
     - **Grade**: checkbox + size select (`5px/10px/20px/40px`) + color picker & presets (`Sutil / Padrão / Contraste / ↺`).
  5. Subtle footer hint: *"Clique em um elemento ou linha para editar suas propriedades"*.
- Every control in `renderCanvasInspector()` stays bidirectionally synced with the hamburger menu / canvas toolbar controls (calling the same state setters so changing a preference in the menu also refreshes the inspector if no element is selected).
