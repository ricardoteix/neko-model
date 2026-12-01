## Context

`README.md` (PT-BR, primary repository README) and `README_en.md` (EN) share an identical 212-line structure dating back to early `v1.1.0`. Both files need to be brought fully up to date with `v1.7.0` capabilities while remaining scannable, practical, and structured in strict section-by-section parity between Portuguese and English.

## Goals / Non-Goals

**Goals:**
- Maintain 1:1 structural parity between `README.md` (PT-BR) and `README_en.md` (EN) with clear top-of-page cross-links between languages.
- Ensure every DSL snippet shown in both READMEs is 100% valid against the actual `parseDSL`, `parseLogicalDSL`, `convertConceptualToLogical`, and `generateSQL` implementations.
- Present clear quick-reference tables (bilingual keywords, Crow's Foot vs numeric cardinality mapping, ER → Relational mapping rules, SQL dialect mappings, Conventional Commits SemVer impact).
- Keep the README well-organized with a concise Table of Contents so readers can jump straight to Conceptual DSL, Logical DSL, Conversion, SQL Export, Sticky Notes, or Library API.

**Non-Goals:**
- Changing application source code or adding external documentation site generators (e.g., Docusaurus/VitePress).
- Generating binary screenshot assets (stick to clean Markdown, ASCII flow diagrams, and copy-pasteable DSL/SQL examples).

## Decisions

### Decision 1: Unified Section Blueprint (Mirrored in PT-BR & EN)
Both `README.md` and `README_en.md` will follow this exact structure:
1. **Header & Language Switcher**: Neko Model branding, live Playground link (`https://ricardoteix.github.io/neko-model/`), language toggle link (`README.md` ↔ `README_en.md`), and concise workflow diagram (`Conceptual (chenER) → Logical (logicalER) → SQL DDL`).
2. **Table of Contents**: Anchor links to all major sections.
3. **Key Features**: Grouped cleanly into Modeling Engines, Conversion & SQL Export, Sticky Notes, and Playground UX.
4. **How to Run & Develop**: Prerequisites (Node.js 18+), `npm install`, `npm run dev`, `npm run build`, `npm test`.
5. **Conceptual DSL (`chenER`)**: Header/configs (including `attribute_layout manual`, `//` and `%%` comments), bilingual PT-BR/EN keywords table, entities/weak entities, attributes/modifiers, relationships, specializations, connections, and `pos`/`dir`/`offset` positioning.
6. **Logical ER DSL (`logicalER` / `modeloLogico`)**: Header/configs (`notation both|crowsfoot|numeric`), tables & typed columns, column constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`, `fk -> Table.col`), relationship syntax (symbolic Crow's Foot + numeric `(1,1)` / `(0,n)`), identifying (`--`) vs non-identifying (`..`) lines, cardinality mapping table, and auto-FK behavior in the visual editor.
7. **Sticky Notes & Dotted Annotation Links (`note` / `nota`)**: Syntax in both modes, multiline `\n` escaping, default `#fef9c3` fill & custom colors, dotted links (`Nota_1 -- Entidade` in Chen, `Nota_1 .. Tabela` in Logical), preservation during conversion, and SQL isolation.
8. **Conceptual → Logical Automated Conversion**: Summary of ER-to-Relational rules (strong/weak entities, composite/multivalued/derived attributes, 1:1/1:N/N:M/recursive/N-ary), heuristic SQL type inference, 3 specialization strategies (`super-and-sub`, `single-table`, `table-per-subclass`), and live preview modal + `Ctrl+Z` undo.
9. **SQL DDL Export (`CREATE TABLE`)**: Supported dialects (`PostgreSQL`, `MySQL InnoDB`, `SQLite`), topological dependency ordering, composite PK/FK constraints, options (`IF NOT EXISTS`, `DROP TABLE`, `ON DELETE`), and example output.
10. **Playground Features, Shortcuts & Export Formats**: `.nkm` import/export, SVG, 2x PNG, `.sql`, Free 1:1 vs Auto-fit viewport modes, themes (`default`, `dark`, `forest`, `neutral`), grid color customization, shortcuts (`Ctrl+Z`/`Ctrl+Y`, `Space`/`H`, `Esc`/`V`, `Delete`, `Ctrl+Click` / marquee).
11. **Programmatic Library API**: Minimal TypeScript/JS usage snippet showing `render`, `detectDiagramKind`, `convertConceptualToLogical`, and `generateSQL`.
12. **Automated Versioning & Contributing**: Brief guide on Conventional Commits 1.0.0 (`feat:`, `fix:`, `!:`) driving automated SemVer releases, `CHANGELOG.md`, and GitHub Pages deploys.
13. **License**: MIT License.

### Decision 2: Example Validity Guarantee
- Every `chenER` and `logicalER`/`modeloLogico` snippet added to `README.md` and `README_en.md` will be verified against the real parsers (`parseDSL` / `parseLogicalDSL`) before completing the tasks so there are zero broken code examples.
