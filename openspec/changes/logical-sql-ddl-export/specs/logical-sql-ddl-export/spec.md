## ADDED Requirements

### Requirement: Multi-Dialect SQL DDL Generation
The core library SHALL export `generateSQL(ast: LogicalAST, options?: SqlGenerateOptions): string` supporting `"postgresql"`, `"mysql"`, and `"sqlite"` dialects.

#### Scenario: Generate PostgreSQL, MySQL, and SQLite DDL
- **WHEN** `generateSQL` is called with a `LogicalAST` containing tables, typed columns, PK, FK, NOT NULL, and UNIQUE constraints
- **THEN** PostgreSQL output SHALL use PostgreSQL types (`INTEGER`, `BOOLEAN`, `TIMESTAMP`), `"` identifier quoting when needed, and optional `DROP TABLE IF EXISTS ... CASCADE`
- **THEN** MySQL output SHALL use MySQL types (`INT`, `TINYINT(1)`), backtick quoting when needed, and `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
- **THEN** SQLite output SHALL include `PRAGMA foreign_keys = ON;` and SQLite storage affinity types (`INTEGER`, `TEXT`, `REAL`)

#### Scenario: Topological ordering and composite foreign keys
- **WHEN** Table B references Table A (including via a composite primary key)
- **THEN** `CREATE TABLE` for Table A SHALL be emitted before `CREATE TABLE` for Table B
- **THEN** composite PKs and composite FKs referencing the same parent table SHALL be emitted as valid multi-column `PRIMARY KEY (...)` and `FOREIGN KEY (...) REFERENCES Parent (...)` constraints

#### Scenario: Infer FK target from relations when inline reference is omitted
- **WHEN** a column is marked `[fk]` without an explicit `-> Table.col` annotation and a relation connects its table to a parent table
- **THEN** `generateSQL` SHALL infer the referenced parent table and primary key column from `ast.relations`

### Requirement: Playground Export SQL Modal
The playground SHALL display an "Exportar SQL" / "Export SQL" action when in Logical mode that opens a live-preview modal allowing dialect selection, DDL options toggling, one-click Copy SQL, and `.sql` file download.

#### Scenario: Preview, copy, and download SQL DDL
- **WHEN** the user opens the Export SQL modal in Logical mode
- **THEN** the modal SHALL display live-generated SQL matching the selected dialect (persisted in `localStorage` under `neko_model_sql_dialect`)
- **WHEN** the user toggles dialect, `IF NOT EXISTS`, or `DROP TABLE IF EXISTS`
- **THEN** the SQL preview SHALL update immediately
- **WHEN** the user clicks Copy SQL or Download `.sql`
- **THEN** the generated SQL SHALL be copied to the clipboard or downloaded as a `.sql` file
