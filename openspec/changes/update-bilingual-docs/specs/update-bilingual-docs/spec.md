## ADDED Requirements

### Requirement: Bilingual Parity & Neko Model Branding
Both `README.md` (PT-BR) and `README_en.md` (EN) SHALL present the project as **Neko Model**, include direct cross-links between Portuguese and English versions, link to the live Playground (`https://ricardoteix.github.io/neko-model/`), and maintain 1:1 structural parity across all sections.

#### Scenario: Navigate between PT-BR and EN documentation
- **WHEN** a reader opens `README.md`
- **THEN** a prominent link to `README_en.md` SHALL be visible near the top of the document
- **WHEN** a reader opens `README_en.md`
- **THEN** a prominent link to `README.md` SHALL be visible near the top of the document

### Requirement: Complete Documentation of Modeling Modes & DSLs
Both README files SHALL document all supported DSL constructs for **Conceptual (`chenER`)**, **Logical (`logicalER` / `modeloLogico`)**, and **Sticky Notes (`note` / `nota`)**, including bilingual keywords, comments (`//` and `%%`), table/column constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`), Crow's Foot and numeric `(min,max)` notations, and dotted annotation links.

#### Scenario: Copy-pasteable DSL examples remain valid
- **WHEN** any `chenER`, `logicalER`, or `modeloLogico` code snippet from `README.md` or `README_en.md` is passed to `render()`
- **THEN** it SHALL parse and render to SVG without throwing a `ParseError`

### Requirement: Documentation of Conversion, SQL DDL Export, Playground UX & API
Both README files SHALL document:
- Automated **Conceptual → Logical** conversion rules, heuristic SQL type inference, and the 3 specialization strategies (`super-and-sub`, `single-table`, `table-per-subclass`).
- Multi-dialect **SQL DDL Export** (`PostgreSQL`, `MySQL`, `SQLite`), topological ordering, composite keys, and export options (`IF NOT EXISTS`, `DROP TABLE`, `ON DELETE`).
- **Playground UX features**: Hamburger menu, `localStorage` preferences, Free 1:1 vs Auto-fit viewport modes, grid color customization, Welcome Modal, Guide & Examples drawer, CodeMirror 6 editor, multi-select/alignment, keyboard shortcuts, and `.nkm`/SVG/PNG/SQL export formats.
- **Programmatic Library API** (`render`, `detectDiagramKind`, `convertConceptualToLogical`, `generateSQL`) and **Conventional Commits** automated SemVer release workflow.

#### Scenario: Reader looks up conversion or SQL export capabilities
- **WHEN** a reader consults `README.md` or `README_en.md` for ER-to-Relational conversion or SQL export
- **THEN** clear explanations, mapping tables, and concrete examples SHALL be present in both PT-BR and EN
