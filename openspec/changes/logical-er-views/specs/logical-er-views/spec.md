## ADDED Requirements

### Requirement: Logical View & Dependency Bilingual DSL
The Logical ER parser and serializer SHALL support regular and materialized Views (`view` / `visao` / `visão`, `materialized_view` / `visao_materializada` / `[materialized]`), projected columns (`name: type`), optional SQL definition (`as: "SELECT ..."`), and `Source ..> View` dependency links.

#### Scenario: Parsing and round-tripping regular and materialized views with dependencies
- **WHEN** a `logicalER` / `modeloLogico` diagram defines tables, a regular `visao`, a `visao_materializada` (or `[materialized]`) with projected columns and `as: "SELECT ..."`, and `Table ..> View` links
- **THEN** `parseLogicalDSL()` SHALL populate `ast.views` and `ast.viewDependencies` accurately
- **AND** `stringifyLogicalAST()` SHALL round-trip all views, flags, queries, positions, styles, and `..>` dependencies without loss

#### Scenario: Queries with special characters survive a round trip
- **WHEN** a view query contains braces, double quotes, `//`, `%%`, line breaks, or a literal backslash followed by `n`
- **THEN** serializing and re-parsing the diagram SHALL return exactly the same query

#### Scenario: Column named like the SQL body keyword
- **WHEN** a view declares `query: text` with an unquoted value
- **THEN** the parser SHALL create a column named `query` of type `text` and leave the view query empty

#### Scenario: Identifiers with hyphens or dots in dependencies
- **WHEN** a diagram contains `vw-a ..> vw-b` or `public.cliente ..> vw_resumo`
- **THEN** the parser SHALL create the dependency with both identifiers intact

#### Scenario: Existing tables named View keep working
- **WHEN** a diagram declares `table View` and links it with `View ||--o{ Item`
- **THEN** the parser SHALL create the relationship and SHALL NOT create a view

---

### Requirement: Distinct Visual SVG Rendering for Views and `..>` Lineage Arrows
`layoutLogicalDiagram()` and `renderLogicalSVG()` SHALL lay out and render Views with a dashed border, theme-aware header badge (`VIEW` or `MAT. VIEW`), projected columns without physical PK/FK badges, and dashed directional dependency arrows (`..>`).

#### Scenario: Rendering Views and dependencies in SVG
- **WHEN** a Logical diagram containing a regular View, a Materialized View, and `Table ..> View` links is rendered to SVG
- **THEN** View nodes SHALL render with `data-type="view"`, dashed outer border, `VIEW` / `MAT. VIEW` badge, and column names/types
- **AND** `..>` links SHALL render with `data-edge-kind="view-dep"` and a dashed directional arrow without Crow's Foot symbols

#### Scenario: Annotating a View with a sticky note
- **WHEN** a diagram links a note to a View with `..`
- **THEN** the dotted annotation link SHALL be rendered between the note and the View borders

#### Scenario: Diagram containing only Views
- **WHEN** a diagram contains Views and no tables
- **THEN** the SVG bounds SHALL enclose every View

---

### Requirement: Multi-Dialect SQL DDL Export for Views and Materialized Views
`generateSQL()` SHALL emit topologically ordered `CREATE VIEW` / `CREATE MATERIALIZED VIEW` (and `DROP` when enabled) statements across PostgreSQL, MySQL, and SQLite.

#### Scenario: Exporting PostgreSQL, MySQL, and SQLite DDL with Views
- **WHEN** `generateSQL()` runs on a Logical AST containing Tables, a regular View, and a Materialized View (including View-to-View dependencies)
- **THEN** when `includeDropTables` is enabled, `DROP [MATERIALIZED] VIEW IF EXISTS` statements SHALL appear in reverse dependency order before `DROP TABLE IF EXISTS`
- **AND** `CREATE TABLE` statements SHALL appear before View creation statements, with upstream Views emitted before downstream dependent Views
- **AND** PostgreSQL SHALL emit `CREATE OR REPLACE VIEW` for regular views and `CREATE MATERIALIZED VIEW IF NOT EXISTS` for materialized views
- **AND** MySQL and SQLite SHALL emit valid executable view DDL (`CREATE OR REPLACE VIEW` in MySQL, `CREATE VIEW IF NOT EXISTS` in SQLite), falling back gracefully with an explanatory SQL comment when a view is marked materialized
- **AND** Views without a custom `query` SHALL receive a valid synthesized `SELECT` statement

#### Scenario: Synthesized query joins sources related by a foreign key
- **WHEN** a View without a query is linked to two tables related by a foreign key
- **THEN** the synthesized `SELECT` SHALL join them with `JOIN ... ON` using the foreign-key columns

#### Scenario: Synthesized query with unrelated sources
- **WHEN** a View without a query is linked to sources with no foreign key between them
- **THEN** the SQL SHALL use `CROSS JOIN` and include a comment asking the user to review the join

#### Scenario: Custom query differs from the visual columns
- **WHEN** a View declares two columns and its custom `SELECT` returns three
- **THEN** the generated statement SHALL use the custom `SELECT` as written, without an explicit column list

#### Scenario: Exporting a diagram that contains only Views
- **WHEN** `generateSQL()` runs on a diagram with Views and no tables
- **THEN** the View statements SHALL still be emitted

---

### Requirement: Playground View Toolbox, Dependency Dragging, and Column Import Inspector
The Playground SHALL allow creating, dragging, linking, inspecting, and importing columns into Views visually in Logical Mode.

#### Scenario: Linking a Table to a View and importing columns
- **WHEN** the user drags a connection between a Table and a View on the Logical canvas
- **THEN** the editor SHALL create a `Table ..> View` dependency without adding a foreign-key column to either node
- **AND** opening the View Inspector SHALL allow toggling `Materialized`, editing projected columns and the `SELECT` query, and importing selected columns (name + dataType) directly from linked source Tables or Views

#### Scenario: Dragging from a View to a Table
- **WHEN** the user drags a connection from a View to a Table
- **THEN** the editor SHALL create `Table ..> View`, with the Table as the source

#### Scenario: Refusing invalid dependencies
- **WHEN** the user draws a duplicate dependency, a self-link, or a link that would close a cycle between Views
- **THEN** the editor SHALL leave the diagram unchanged

#### Scenario: Importing columns with the same name from two sources
- **WHEN** the user imports `id` from both `Cliente` and `Pedido` into an empty View
- **THEN** the View SHALL receive `id` and `id_Pedido`, without duplicate column names

#### Scenario: Importing an auto-increment column
- **WHEN** the user imports a `serial` column from a linked table
- **THEN** the View column SHALL be created with type `integer`

#### Scenario: Renaming or deleting a linked node
- **WHEN** the user renames or deletes a Table or View that has dependencies or note links
- **THEN** those links SHALL follow the new name, or be removed with the deleted node

#### Scenario: Name already used by the other kind
- **WHEN** the user renames a View to the name of an existing Table, or a Table to the name of an existing View
- **THEN** the editor SHALL keep the previous name
