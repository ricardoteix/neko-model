## Why

`README.md` (PT-BR) and `README_en.md` (EN) are severely outdated: they still use the legacy "Chen ER" project title and only document the original conceptual-only prototype. Since then, Neko Model has evolved into a full bilingual **Conceptual → Logical → SQL DDL** modeling suite with Logical ER diagrams, Crow's Foot + numeric `(min,max)` notations, automated ER-to-Relational conversion, multi-dialect SQL export, sticky notes with dotted links, CodeMirror 6 highlighting, PNG/NKM export, Free 1:1 / Auto-fit viewport modes, customizable UI preferences, and automated Conventional Commits SemVer releases. Updating both READMEs with complete, accurate, parallel documentation ensures users, students, and contributors can discover and use every capability.

## What Changes

- Rebrand and restructure both [README.md](file:///D:/Github/neko-model/README.md) (PT-BR) and [README_en.md](file:///D:/Github/neko-model/README_en.md) (EN) as **Neko Model** with bidirectional language links (`🇧🇷 Português` | `🇺🇸 English`), live Playground badge/link, and a visual overview of the end-to-end **Conceptual → Logical → SQL DDL** workflow.
- Document all new Playground & UX features:
  - Hamburger menu, Preferences submenu persisted in `localStorage` (Theme, Language PT-BR/EN, Attribute Layout / Logical Notation, Viewport Mode **Free 1:1** vs **Auto-fit**, Grid color customization), Welcome Onboarding Modal, interactive Guide & Examples drawer, collapsible CodeMirror 6 editor, About modal, and dynamic version badge.
  - Visual interactions: 1:1 SVG drag, marquee multi-selection, H/V alignment, cascade attribute dragging, auto-FK creation on table connections, `.nkm` open/save (with automatic mode detection), vector SVG, high-resolution 2x PNG, and `.sql` exports.
- Update the **Conceptual DSL (`chenER`)** reference to cover bilingual PT-BR/EN keywords (`entidade`, `entidade_fraca`, `relacionamento`, `especializacao`, `layout_atributos`, `manual` mode), `//` and `%%` comments, and unquoted `#hex` colors.
- Add a complete **Logical ER DSL (`logicalER` / `modeloLogico`)** syntax reference covering tables (`table`/`tabela`), typed columns, constraints (`pk`, `fk`, `nn`/`not null`, `uq`/`unique`, `fk -> Table.col`), symbolic Crow's Foot (`||`, `|o`, `|{`, `o{`) and numeric `(1,1)` / `(0,n)` relationships, identifying (`--`) vs non-identifying (`..`) lines, and `notation` (`both` | `crowsfoot` | `numeric`).
- Add dedicated sections for:
  - **Conceptual → Logical Automated Conversion** (Elmasri & Navathe / Heuser rules, heuristic SQL type inference, 3 specialization strategies, live preview modal, `Ctrl+Z` undo).
  - **Multi-Dialect SQL DDL Export** (PostgreSQL, MySQL InnoDB, SQLite, topological table ordering, composite PK/FKs, `IF NOT EXISTS`, `DROP TABLE`, `ON DELETE`).
  - **Sticky Notes & Dotted Annotation Links (`note` / `nota`)** across both modes (default `#fef9c3` fill, pastel presets, `\n` line breaks, dotted links preserved during conversion and ignored by SQL generation).
  - **Programmatic Library API** (`render`, `detectDiagramKind`, `parseDSL`, `stringifyAST`, `parseLogicalDSL`, `stringifyLogicalAST`, `convertConceptualToLogical`, `generateSQL`).
  - **Automated Versioning & Contributing** (Conventional Commits 1.0.0 workflow and automated SemVer release pipeline on `main`).

## Capabilities

### New Capabilities
- `update-bilingual-docs`: Complete, synchronized PT-BR (`README.md`) and EN (`README_en.md`) documentation covering Neko Model's Conceptual, Logical, Converter, SQL DDL, Sticky Notes, Playground UX, Library API, and Release workflow.

### Modified Capabilities
<!-- Pure documentation change; no runtime code or behavior changes -->

## Impact

- Documentation files: `README.md` (PT-BR) and `README_en.md` (EN).
- No runtime code changes; existing test suite remains untouched and passing.
