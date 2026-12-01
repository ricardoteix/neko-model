## 1. Portuguese Documentation (`README.md`)

- [x] 1.1 Update title, branding (Neko Model), language switcher link (`README_en.md`), live Playground link, workflow overview diagram, and Table of Contents in `README.md`
- [x] 1.2 Document Conceptual DSL (`chenER`) updates: bilingual PT-BR/EN keywords, `//` and `%%` comments, `attribute_layout manual`, and `#hex` color support
- [x] 1.3 Add complete Logical ER DSL (`modeloLogico` / `logicalER`) section: tables, typed columns, constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`), Crow's Foot + numeric `(1,1)`/`(0,n)` notations, identifying vs non-identifying lines, and auto-FK visual connection
- [x] 1.4 Add Sticky Notes & Dotted Annotation Links (`nota` / `note`) section covering both models, default `#fef9c3` fill, `\n` multiline text, pastel colors, conversion preservation, and SQL isolation
- [x] 1.5 Add Conceptual → Logical Automated Conversion section (mapping rules table, heuristic SQL type inference, 3 specialization strategies, live preview modal, `Ctrl+Z` undo)
- [x] 1.6 Add Multi-Dialect SQL DDL Export section (PostgreSQL, MySQL InnoDB, SQLite, topological ordering, composite PK/FK, `IF NOT EXISTS`, `DROP TABLE`, `ON DELETE`, example output)
- [x] 1.7 Update Playground UX, Shortcuts, Themes, Export formats (`.nkm`, SVG, 2x PNG, `.sql`), Library API snippet, and Conventional Commits automated versioning section

## 2. English Documentation (`README_en.md`)

- [x] 2.1 Mirror all updated sections from `README.md` in natural, idiomatic English in `README_en.md` with cross-link back to `README.md`
- [x] 2.2 Use English DSL examples (`chenER`, `logicalER`, `table`, `note`, English identifiers) matching every corresponding section

## 3. Verification

- [x] 3.1 Validate all DSL code blocks in `README.md` and `README_en.md` against `parseDSL` / `parseLogicalDSL` / `render` to ensure zero syntax errors
- [x] 3.2 Run `npm test` to confirm repository health
