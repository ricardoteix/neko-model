## ADDED Requirements

### Requirement: Bidirectional DSL Diagram Title Directive
Both Conceptual (`chenER`) and Logical (`logicalER` / `modeloLogico`) parsers and serializers SHALL support a root-level diagram title directive (`title`, `titulo`, `título`, `name`, `nome`) without conflicting with entity attributes or table columns of the same name.

#### Scenario: Parsing and round-tripping title in Conceptual and Logical DSL
- **WHEN** a `chenER` or `logicalER` diagram declares `titulo "Sistema de Gestão"` (or `title`, `name`, `nome`) at the top level
- **THEN** `parseDSL()` / `parseLogicalDSL()` SHALL populate `ast.config.title` with `"Sistema de Gestão"`
- **AND** attributes or columns named `nome`, `name`, `titulo`, or `title` inside entities/tables SHALL continue parsing normally
- **AND** `stringifyAST()` / `stringifyLogicalAST()` SHALL emit `title "Sistema de Gestão"`

#### Scenario: Preserving title during Conceptual to Logical conversion
- **WHEN** `convertConceptualToLogical()` converts a conceptual AST that has `config.title`
- **THEN** the resulting `LogicalAST` SHALL preserve `config.title`

---

### Requirement: WYSIWYG Diagram Title Rendered Inside SVG and PNG
`renderSVG()`, `renderLogicalSVG()`, and `render()` SHALL draw the diagram title cleanly above the diagram content whenever `title` is present, without overlapping any diagram elements.

#### Scenario: Rendering a titled diagram
- **WHEN** a conceptual or logical diagram has `title "Sistema de Gestão"`
- **THEN** the generated SVG SHALL include a `.diagram-title-text` element containing `"Sistema de Gestão"` positioned above the diagram shapes inside an expanded `viewBox`

#### Scenario: Rendering an untitled diagram
- **WHEN** a diagram has no `title`
- **THEN** the SVG SHALL NOT render a `.diagram-title-text` element and SHALL keep the original `viewBox` unchanged

---

### Requirement: Clean Slugged Filenames for All Exports
The compiler SHALL provide `slugifyDiagramTitle()` and the Playground SHALL use the diagram's slugified title across every export format.

#### Scenario: Slugifying accented titles for export downloads
- **WHEN** a diagram is titled `"Sistema de Gestão — Clínica"`
- **THEN** `slugifyDiagramTitle()` SHALL return `"sistema-de-gestao-clinica"`
- **AND** exporting `.nkm`, `.svg`, `.png`, and `.sql` (with active dialect, e.g. `postgresql`) SHALL download `sistema-de-gestao-clinica.nkm`, `sistema-de-gestao-clinica.svg`, `sistema-de-gestao-clinica.png`, and `sistema-de-gestao-clinica-postgresql.sql`
- **AND** copied `#/convert` links SHALL include `filename=sistema-de-gestao-clinica`

---

### Requirement: Inline-Editable Model Name in Playground UI
The Playground header and Canvas Properties SHALL allow users to edit the model name directly, keeping the UI, DSL code, browser tab title, and export filenames in bidirectional sync.

#### Scenario: Renaming a diagram in the header and restoring from DSL
- **WHEN** the user edits the inline name input in the Playground header to `"Biblioteca Universitária"` and presses Enter
- **THEN** the DSL code SHALL update with `title "Biblioteca Universitária"`, the SVG SHALL display the title, and `#editor-file-name` SHALL show `biblioteca-universitaria.nkm`
- **AND** when DSL containing `titulo "Clínica Médica"` is loaded or pasted, the header input SHALL automatically restore `"Clínica Médica"`
