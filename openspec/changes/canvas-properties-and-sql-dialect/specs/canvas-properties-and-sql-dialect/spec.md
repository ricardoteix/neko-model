# Specification: Canvas Properties Inspector & SQL Dialect Support

## ADDED Requirements

### Requirement: Logical DSL `dialect` / `dialeto` Directive
The Logical ER parser and serializer SHALL support an optional `dialect` (EN) / `dialeto` (PT-BR) directive specifying `postgresql`, `mysql`, or `sqlite`.

#### Scenario: Parsing and round-tripping dialect directive
- **WHEN** a Logical DSL starts with `logicalER` (or `modeloLogico`) and includes `dialect mysql` or `dialeto sqlite`
- **THEN** `parseLogicalDSL` sets `ast.config.dialect` to `"mysql"` or `"sqlite"`, and `stringifyLogicalAST` preserves `dialect mysql` / `dialect sqlite` in the serialized DSL.

#### Scenario: SQL generator uses AST dialect as default
- **WHEN** `generateSQL(ast)` is called without an explicit `options.dialect` on an AST where `ast.config.dialect` is `"mysql"` or `"sqlite"`
- **THEN** `generateSQL` generates SQL for `ast.config.dialect`, while an explicit `options.dialect` still overrides it.

### Requirement: Dialect-Specific SQL Column Type Suggestions
The library and Playground SHALL provide curated, dialect-specific column type suggestions for `postgresql`, `mysql`, and `sqlite`.

#### Scenario: Table column type dropdown reflects active dialect
- **WHEN** the active SQL dialect is `postgresql`, `mysql`, or `sqlite` and a user inspects a Logical table
- **THEN** the `<datalist id="logical-sql-types">` attached to each column's `<input class="lcol-type">` lists the common types for that dialect (e.g., `serial`, `uuid`, `jsonb`, `timestamptz` for PostgreSQL; `int`, `tinyint`, `datetime`, `blob` for MySQL; `integer`, `text`, `real`, `blob`, `numeric` for SQLite) while still allowing custom typed input.

#### Scenario: Non-destructive dialect switching
- **WHEN** the user switches the SQL dialect while tables already have columns defined
- **THEN** existing column `dataType` strings remain untouched in the diagram and DSL, while SQL export translates them to the newly selected target dialect.

### Requirement: Canvas Properties Inspector on Empty Selection
Clicking the empty canvas (or having no element/connection selected) SHALL display Canvas Properties in the right-hand Properties panel for both Conceptual and Logical diagrams.

#### Scenario: Canvas properties in Logical mode
- **WHEN** a Logical diagram is active and no table, relation, or note is selected
- **THEN** the Properties panel displays diagram counts, **SQL Dialect** (`PostgreSQL`, `MySQL`, `SQLite`), **Logical Notation**, **Theme**, **Viewport Mode**, and **Grid** settings.

#### Scenario: Canvas properties in Conceptual mode
- **WHEN** a Conceptual diagram is active and no entity, relationship, attribute, specialization, connection, or note is selected
- **THEN** the Properties panel displays diagram counts, **Attribute Spacing**, **Theme**, **Viewport Mode**, and **Grid** settings (without SQL Dialect or Logical Notation).

#### Scenario: Synchronization between Canvas Inspector, Export SQL Modal, and Menu
- **WHEN** the user changes the SQL Dialect in the Canvas Inspector (or in the Export SQL modal)
- **THEN** both controls, `localStorage`, `ast.config.dialect` in the DSL, and subsequent table type suggestions stay synchronized.
