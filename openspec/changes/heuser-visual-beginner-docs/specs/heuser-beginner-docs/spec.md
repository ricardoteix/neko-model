## ADDED Requirements

### Requirement: Reproducible 2x PNG Asset Generation via Neko Model
The repository SHALL include `scripts/generate-docs-assets.mjs` capable of generating all 13 documentation PNG diagrams (`docs/assets/*.png`) at 2x resolution directly through Neko Model's `#/convert?output=PNG&scale=2&download=false` renderer.

#### Scenario: All conceptual handbook diagrams pass semantic linting
- **WHEN** `scripts/generate-docs-assets.mjs` validates and exports the 13 documentation diagrams
- **THEN** every conceptual diagram SHALL pass `validateConceptualDiagram(ast)` with zero diagnostics
- **AND** all 13 PNG files SHALL be written to `docs/assets/` as non-empty high-resolution PNG images

---

### Requirement: Beginner-Friendly Visual Handbook in `/docs`
The repository SHALL provide a single-page PT-BR visual guide (`docs/guia-modelagem-heuser.md`), a 1-page cheat sheet (`docs/cola-rapida-heuser.md`), and an entry index (`docs/README.md`) teaching Database Modeling under Carlos Alberto Heuser's school with a direct parallel to Neko Model.

#### Scenario: Progressive mini-world coverage from zero to SQL
- **WHEN** a beginner reads `docs/guia-modelagem-heuser.md` from start to finish
- **THEN** the guide SHALL progressively build the "Empresa Neko" mini-world covering: 3 levels of modeling, entities & basic/composite/multivalued/derived attributes, relationships & look-across `(min, max)` cardinalities (1:1, 1:N, N:M, relationship attributes, recursive roles), weak entities + identifying relationships + partial keys, `(t, e)` and `(p, c)` specializations, sticky notes, Heuser vs. Peter Chen comparison + anti-hybrid linter, and Conceptual → Logical → PostgreSQL SQL DDL
- **AND** each concept SHALL present its rendered 2x PNG diagram, mouse instructions in Neko Model, `chenER` DSL snippet, and a clickable Playground link

---

### Requirement: Discoverability from Main READMEs
Both `README.md` and `README_en.md` SHALL link prominently to the visual Heuser handbook and cheat sheet in `/docs`.

#### Scenario: Navigating from root README to `/docs`
- **WHEN** a reader opens `README.md` or `README_en.md`
- **THEN** they SHALL find clickable links to `docs/guia-modelagem-heuser.md` and `docs/cola-rapida-heuser.md`
