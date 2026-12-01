## ADDED Requirements

### Requirement: Bilingual Sticky Notes in Conceptual & Logical DSL
Both Conceptual (`chenER`) and Logical (`logicalER` / `modeloLogico`) parsers and serializers SHALL support `note` / `nota` declarations with multiline text (`\n`), optional `[pos: x, y]`, and optional `[fill: #color]` (defaulting to `#fef9c3`).

#### Scenario: Parse and serialize notes in both diagram modes
- **WHEN** a `chenER` or `logicalER` diagram contains `note Nota_1 "Regra de negócio\nLinha 2" [pos: 180, 100] [fill: #fef9c3]`
- **THEN** parsing SHALL populate `ast.notes` with the unescaped multiline text, position, and style
- **THEN** serializing and re-parsing SHALL preserve the note identically

#### Scenario: Preserve notes during Conceptual to Logical conversion
- **WHEN** a Conceptual diagram containing notes is converted via `convertConceptualToLogical`
- **THEN** all notes SHALL be copied into the resulting `LogicalAST.notes`

### Requirement: Folded-Corner Sticky Note SVG Rendering
Both Conceptual and Logical SVG renderers SHALL render notes as folded-corner sticky notes defaulting to light yellow (`#fef9c3`), dynamically sized to fit wrapped multiline text, and included in static SVG/PNG exports.

#### Scenario: Render note with default and custom background colors
- **WHEN** a note has no custom fill
- **THEN** it SHALL render with default light-yellow fill `#fef9c3`
- **WHEN** a note has a custom fill (e.g., `#dbeafe` or `#1e293b`)
- **THEN** it SHALL render with that fill and an auto-contrasting readable text color

### Requirement: Playground Note Tool & Inspector
The playground SHALL expose a **Nota / Note** tool in the toolbox for both Conceptual and Logical modes, allowing users to place, drag, select, align, delete, and edit a note's text and background color in the Properties Inspector.

#### Scenario: Add and edit a note on the canvas
- **WHEN** the user selects the Note tool and clicks on the canvas in either Conceptual or Logical mode
- **THEN** a new note with default light-yellow background (`#fef9c3`) SHALL be placed at the clicked coordinates and opened in the Properties Inspector with focus preserved while typing
- **WHEN** the user edits the note's text or background color in the inspector
- **THEN** the canvas and DSL code SHALL update immediately without losing input focus

#### Scenario: Connect a note to another element with a dotted line
- **WHEN** the user drags a connection port from a Note to an Entity, Relationship, Attribute, Specialization, or Table (or vice versa)
- **THEN** a dotted annotation line (`stroke-dasharray: 4 4`) SHALL connect them visually in both Conceptual and Logical modes
- **THEN** in Logical mode, linking a Note to a Table SHALL NOT generate a Foreign Key column or affect exported SQL DDL
