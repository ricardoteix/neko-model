## ADDED Requirements

### Requirement: Canonical Conceptual Modeling Schools (`heuser` and `chen`)
The conceptual DSL parser, serializer, and API SHALL support two formal conceptual modeling schools: **Carlos Alberto Heuser (brModelo)** (`heuser`) and **Peter Chen (Elmasri & Navathe)** (`chen`), while accepting `minmax` and `brmodelo` as backward-compatible aliases for `heuser`.

#### Scenario: Parsing `notacao heuser` and backward-compatible aliases
- **WHEN** a conceptual DSL contains `notacao heuser`, `notation heuser`, `notacao minmax`, `notation minmax`, `notacao brmodelo`, or `notation brmodelo`
- **THEN** `parseDSL()` SHALL set `ast.config.notation` to `"heuser"`

#### Scenario: Serializing canonical school directive
- **WHEN** `stringifyAST()` serializes an AST with `config.notation === "heuser"`
- **THEN** it SHALL emit `notation heuser` in the header
- **AND** when `config.notation === "chen"`, it SHALL emit `notation chen`

---

### Requirement: Faithful Level-3 SVG Rendering per School
`renderSVG()` and `render()` SHALL render all conceptual constructs strictly according to the active school (`heuser` vs `chen`), eliminating visual hybrids.

#### Scenario: Heuser (brModelo) visual rendering
- **WHEN** a conceptual diagram is rendered with `heuser` notation
- **THEN** attributes SHALL render as circles ("bolinhas") with external labels: open circle (`○`) for regular, solid filled circle (`●`) for primary key, half-filled circle (`◐`) for partial key, open circle + `(1,n)` indicator for multivalued, dashed stem + open circle for derived, and chained circles for composite attributes
- **AND** weak entities and identifying relationships SHALL render with single borders (no double rectangle/diamond), with an identifying marker on the weak-entity connection edge
- **AND** relationship connections SHALL render as single lines (`--`) with `(min, max)` labels
- **AND** specializations SHALL render as triangles labeled `(t, e)` / `(p, e)` / `(t, c)` / `(p, c)` in PT-BR and `(t, d)` / `(p, d)` / `(t, o)` / `(p, o)` in EN

#### Scenario: Peter Chen (Elmasri & Navathe) visual rendering
- **WHEN** a conceptual diagram is rendered with `chen` notation
- **THEN** attributes SHALL render as ellipses (plain, underlined key, dashed-underlined partial key, double ellipse multivalued, dashed ellipse derived, child ellipses for composite)
- **AND** weak entities and identifying relationships SHALL render with double borders (double rectangle and double diamond)
- **AND** relationship connections SHALL render parallel double lines when `participation === "total"` and single lines when `"partial"`
- **AND** specializations SHALL render as a circle labeled `d` (disjoint) or `o` (overlapping), with a double superclass line when `participation === "total"` and `⊂` subset arc markers on subclass edges

---

### Requirement: Semantic Conceptual Notation Linter with Quick-Fixes
The compiler SHALL provide a non-blocking semantic validator `validateConceptualDiagram(ast)` that detects hybrid or contradictory notation usage and supplies automated one-click quick-fixes.

#### Scenario: Detecting hybrid constructs in Heuser mode
- **WHEN** a diagram with `notation heuser` contains a relationship connection using `==` (`participation: "total"`) or a bare Chen cardinality (`1`, `N`, `M`)
- **THEN** `validateConceptualDiagram()` SHALL report `DOUBLE_LINE_IN_HEUSER` and/or `SIMPLE_CARD_IN_HEUSER` error diagnostics targeting the offending connection
- **AND** applying the diagnostic quick-fix SHALL convert the connection cleanly to Heuser `(min, max)` single-line form

#### Scenario: Detecting hybrid constructs in Chen mode
- **WHEN** a diagram with explicit `notation chen` contains a relationship connection using `(min, max)` cardinality (e.g. `(0, N)`)
- **THEN** `validateConceptualDiagram()` SHALL report `MINMAX_IN_CHEN` error diagnostics
- **AND** applying the quick-fix SHALL convert it to Chen max cardinality + participation

#### Scenario: Detecting contradictory total participation with min 0
- **WHEN** any relationship connection combines `==` (`participation: "total"`) with a `(0, ...)` cardinality
- **THEN** `validateConceptualDiagram()` SHALL report `CONTRADICTORY_MIN_TOTAL`

#### Scenario: Allowing derived attributes in Heuser without warnings
- **WHEN** a diagram with `notation heuser` contains a `derived` / `derivado` attribute
- **THEN** `validateConceptualDiagram()` SHALL NOT emit a warning or error for that attribute

#### Scenario: Floating Linter Badge and Popover in Playground
- **WHEN** the user edits a conceptual diagram in the Playground
- **THEN** a top-right canvas badge SHALL indicate consistent notation (`✓`) or the current error/warning count
- **AND** clicking the badge SHALL open a floating popover listing each diagnostic with click-to-focus, per-item Fix, and Normalize All actions

---

### Requirement: Contextual Connection Inspector Separating Cardinality and Role
The Playground Conceptual Connection Inspector SHALL prevent creating hybrid connections via the UI by presenting school-specific structured cardinality controls separately from an optional Role input.

#### Scenario: Heuser connection inspector controls
- **WHEN** a relationship connection is selected in `heuser` mode
- **THEN** the inspector SHALL provide `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` presets plus structured `Min` and `Max` controls and a separate optional `Role` input
- **AND** it SHALL NOT display a `Participation (==)` dropdown

#### Scenario: Chen connection inspector controls
- **WHEN** a relationship connection is selected in `chen` mode
- **THEN** the inspector SHALL provide `1`, `N`, `M` presets plus a simple cardinality input, a `Participation` (`Partial --` / `Total ==`) selector, and a separate optional `Role` input

---

### Requirement: Explicit School Conversion Confirmation Modal
Switching between Peter Chen and Carlos Alberto Heuser in Playground Canvas Properties SHALL display a confirmation modal summarizing all changes before mutating the diagram.

#### Scenario: Confirming or cancelling school conversion
- **WHEN** the user switches the Conceptual Notation selector from `chen` to `heuser` (or vice versa)
- **THEN** a confirmation modal SHALL display concrete counts of connections, double lines, attributes, weak entities, and specializations that will be adapted, along with a `Ctrl+Z` undo notice
- **AND** cancelling SHALL leave the diagram untouched and revert the selector
- **AND** confirming SHALL record an undo snapshot, convert the AST atomically via `convertConceptualNotation()`, and re-sync code and canvas
