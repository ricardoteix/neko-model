## ADDED Requirements

### Requirement: Classical ER-to-Relational Mapping Engine
The library SHALL export `convertConceptualToLogical(ast: ChenAST, options?: ConversionOptions)` which deterministically maps a `ChenAST` into a valid `LogicalAST` plus a structured `ConversionSummary`.

#### Scenario: Convert strong entity with composite, multivalued, and derived attributes
- **WHEN** a strong entity has a primary key, regular attributes, a composite attribute, a multivalued attribute, and a derived attribute
- **THEN** the primary key SHALL map to a `[pk, not null]` column
- **THEN** composite attributes SHALL flatten into prefixed columns (`parent_child`)
- **THEN** multivalued attributes SHALL generate an auxiliary table with composite `[pk, fk]` referencing the owner plus the attribute value column, connected by an identifying `1` to `0..N` relation
- **THEN** derived attributes SHALL be omitted when `includeDerived` is `false` (default) and included when `includeDerived` is `true`

#### Scenario: Convert weak entity with identifying relationship
- **WHEN** a weak entity with a partial key (`isWeakKey`) is connected to a strong owner entity through an identifying relationship
- **THEN** the weak entity table SHALL receive the owner entity's PK column(s) marked `[pk, fk, not null]` alongside its own partial key marked `[pk, not null]`
- **THEN** an identifying (solid line) relation SHALL connect the owner table to the weak entity table

#### Scenario: Convert 1:N, 1:1, and N:M relationships
- **WHEN** two entities are connected by a `1:N` relationship
- **THEN** the `1`-side PK SHALL migrate as `[fk]` to the `N`-side table along with any relationship attributes, and a non-identifying relation SHALL connect the tables
- **WHEN** two entities are connected by an `N:M` relationship (or 3+ entities by an N-ary relationship)
- **THEN** an associative table SHALL be created containing `[pk, fk]` columns for each participating entity plus any relationship attributes, connected by identifying solid relations
- **WHEN** two entities are connected by a `1:1` relationship
- **THEN** the FK SHALL migrate to the total-participation side (or target side) marked `[fk, unique]`

#### Scenario: Convert specialization with selectable strategies
- **WHEN** a diagram contains a specialization (`superclass` and `subclasses`)
- **THEN** `super-and-sub` SHALL keep the superclass table and give each subclass table the superclass PK as `[pk, fk]` with identifying `1` to `0..1` relations
- **THEN** `single-table` SHALL merge subclass attributes into the superclass table with discriminator column(s) and remove separate subclass tables
- **THEN** `table-per-subclass` SHALL copy superclass attributes into each subclass table

### Requirement: Heuristic SQL Type Inference
The converter SHALL assign realistic SQL data types based on attribute names and key roles (`int`, `date`, `timestamp`, `decimal(10,2)`, `boolean`, `text`, `varchar(150)`, `varchar(100)`).

#### Scenario: Infer types for common database attributes
- **WHEN** attributes such as `id`, `data_pedido`, `preco`, `ativo`, `email`, and `nome` are converted
- **THEN** they SHALL be typed as `int`, `date`, `decimal(10,2)`, `boolean`, `varchar(150)`, and `varchar(100)` respectively

### Requirement: Playground Conceptual-to-Logical Conversion Modal
The playground SHALL provide a "Gerar Lógico" / "Generate Logical" button when viewing a Conceptual diagram that opens a live-preview Conversion Modal and switches cleanly into the Logical Editor while preserving Undo (`Ctrl+Z`).

#### Scenario: Preview and convert conceptual diagram to logical
- **WHEN** the user clicks "Gerar Lógico" in Conceptual mode
- **THEN** the Conversion Modal SHALL open displaying live counts of tables, associative tables, multivalued tables, and relationships
- **WHEN** the user changes specialization strategy or derived-attribute toggle
- **THEN** the preview summary SHALL update immediately
- **WHEN** the user confirms conversion
- **THEN** the previous Conceptual DSL SHALL be saved to the Undo stack and the editor SHALL load and render the generated Logical ER diagram
