# Specification: Conceptual `(min, max)` Cardinality Notation (Default)

## ADDED Requirements

### Requirement: Conceptual Notation Directive in `chenER` DSL
The Conceptual ER parser and serializer SHALL support an optional `notation` (EN) / `notacao` (PT-BR) directive accepting `minmax` or `chen`.

#### Scenario: Parsing and round-tripping `notation minmax`
- **WHEN** a `chenER` diagram includes `notation minmax` or `notacao minmax`
- **THEN** `parseDSL` sets `ast.config.notation = "minmax"`, and `stringifyAST` preserves `notation minmax` in the serialized DSL.

#### Scenario: Backward compatibility with classic Chen diagrams
- **WHEN** a `chenER` diagram omits the `notation` directive
- **THEN** `renderSVG` and `convertConceptualToLogical` continue using classic Chen behavior (`==` double lines for total participation).

### Requirement: Single-Line Rendering in `minmax` Mode
When rendering a Conceptual diagram in `minmax` mode, relationship lines SHALL be drawn as single lines with their `(min, max)` cardinality labels.

#### Scenario: No double participation lines in `minmax`
- **WHEN** `render()` renders a `chenER` diagram with `notation minmax`
- **THEN** relationship edges render a single SVG `<line>` (never parallel double lines) and display `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` labels.

### Requirement: Explicit Look-Across Conversion Between `chen` and `minmax`
Switching between `chen` and `minmax` SHALL explicitly convert relationship connection cardinalities and participation lines in the AST/DSL under look-across semantics.

#### Scenario: Converting binary Chen 1:N to `minmax` and back
- **WHEN** a diagram has `Cliente -- Realiza : 1` and `Realiza == Pedido : N` and is converted to `minmax`
- **THEN** the connections become `Cliente -- Realiza : (1,1)` and `Realiza -- Pedido : (0,N)` with `ast.config.notation = "minmax"`; converting back to `chen` restores `Cliente -- Realiza : 1` and `Realiza == Pedido : N`.

### Requirement: `minmax` Support in Conceptual → Logical Conversion
`convertConceptualToLogical` SHALL interpret `(min, max)` look-across cardinalities accurately when generating Logical tables, FK nullability, and Logical relationships.

#### Scenario: Converting `minmax` 1:N diagram to Logical model
- **WHEN** `convertConceptualToLogical` runs on `Cliente -- Realiza : (1,1)` and `Realiza -- Pedido : (0,N)` with `notation minmax`
- **THEN** `Pedido` receives `id_cliente` FK with `isNotNull: true`, and the Logical relationship is `Cliente (1) .. (0..N) Pedido`.

### Requirement: Playground `minmax` Default, Canvas Selector, and Connection Inspector
The Playground SHALL default new Conceptual diagrams to `minmax`, expose the notation selector in Conceptual Canvas Properties, and tailor the Connection Inspector to `minmax`.

#### Scenario: Default notation for new Conceptual diagrams
- **WHEN** the user opens a blank Conceptual diagram in the Playground
- **THEN** the starter DSL includes `notacao minmax` / `notation minmax` and Conceptual Canvas Properties shows `minmax` selected.

#### Scenario: Connection Inspector in `minmax` mode
- **WHEN** the user selects a relationship connection in `minmax` mode
- **THEN** the Properties inspector displays quick `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` controls plus custom input, and hides the classic double-line Participation dropdown.
