## ADDED Requirements

### Requirement: Logical ER DSL Parsing & Serialization
The core library SHALL parse bilingual Logical ER DSL (`logicalER` / `modeloLogico`) supporting tables (`table` / `tabela`), typed columns with constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`), table positioning (`[pos: x, y]`) and custom colors, notation config (`crowsfoot`, `numeric`, `both`), and relationships using either Crow's Foot tokens (`||`, `|o`, `|{`, `o{`) or numeric pairs (`(1,1)`, `(0,1)`, `(1,n)`, `(0,n)`), and serialize any `LogicalAST` back to valid DSL.

#### Scenario: Parse and round-trip a Logical ER diagram
- **WHEN** a valid `logicalER` or `modeloLogico` DSL string with tables, columns, constraints, and relationships is parsed via `parseLogicalDSL` and serialized via `stringifyLogicalAST`
- **THEN** re-parsing the serialized DSL SHALL produce an equivalent `LogicalAST` preserving tables, columns, constraints, positions, styles, and relationships

#### Scenario: Auto-detect diagram kind in render()
- **WHEN** `render(code, options)` is called with a `logicalER` / `modeloLogico` header
- **THEN** it SHALL automatically route to the Logical ER layout and SVG renderer
- **WHEN** `render(code, options)` is called with a `chenER` header
- **THEN** it SHALL continue routing to the Conceptual Chen renderer with zero regressions

### Requirement: Logical ER Multi-Notation SVG Rendering
The Logical ER renderer SHALL draw clean table boxes with header, column rows, badges (`PK`, `FK`, `NN`, `UQ`), aligned data types, interactive connection ports (when `interactive: true`), theme support (`default`, `dark`, `forest`, `neutral`), and relationship connectors supporting `crowsfoot`, `numeric`, and `both` (default) notation styles.

#### Scenario: Render relationships in "both" notation mode
- **WHEN** a Logical ER diagram is rendered with `notation: "both"` (default)
- **THEN** each relationship endpoint SHALL render both its geometric Crow's Foot symbol and its corresponding numeric `(min,max)` label (`(1,1)`, `(0,1)`, `(1,n)`, `(0,n)`)

#### Scenario: Switch notation between Crow's Foot, Numeric, and Both
- **WHEN** the user selects `crowsfoot`, `numeric`, or `both` in Preferences
- **THEN** the playground SHALL immediately re-render connectors in the chosen style and persist the preference in `localStorage` (`neko_model_logical_notation`)

### Requirement: Visual Logical Editor & Auto-FK Connection
The playground SHALL provide an adaptive visual editing experience for Logical ER diagrams, including creating tables, dragging tables with 1:1 cursor sync, editing columns/constraints/types in the Properties Inspector, and automatically generating a Foreign Key column when connecting two tables on the canvas.

#### Scenario: Connect two tables visually on canvas
- **WHEN** the user drags a connection line from a port on Table A to Table B in Logical mode
- **THEN** a relationship (`1` to `0..N`) SHALL be created between Table A and Table B
- **THEN** if Table B does not already contain the corresponding FK column derived from Table A's primary key, an `[fk]` column SHALL automatically be appended to Table B

#### Scenario: Choose Conceptual or Logical when starting or creating a new diagram
- **WHEN** the user opens the Welcome Modal or the Hamburger Menu -> File section
- **THEN** the user SHALL be able to create either a Conceptual (Chen) or Logical (Relational) diagram (blank or starter example)
- **THEN** the top header SHALL display an indicator badge showing the currently active mode (`Conceitual` / `Lógico`)
