## Why

Students learning Database Modeling in Brazil typically start with Carlos Alberto Heuser's *Projeto de Banco de Dados* (brModelo) notation, yet often struggle to connect theoretical concepts (entities, look-across `(min, max)` cardinalities, weak entities, partial keys, specialization triangles) to practical visual modeling and relational SQL generation. Creating a visual, single-page beginner's handbook in `/docs` powered by real 2x PNG diagrams exported directly from Neko Model gives students a self-contained, hands-on study resource with a clear side-by-side parallel between Heuser theory and Neko Model (mouse UI + DSL + live Playground links).

## What Changes

- **Beginner Visual Handbook (`/docs/guia-modelagem-heuser.md`)**: Single-page PT-BR progressive guide built around one evolving mini-world (**"Empresa Neko"** — Employees, Departments, Badges, Projects, Dependents, and Specializations) covering every Heuser concept from zero to Relational Logical Model and PostgreSQL SQL DDL.
- **One-Page Cheat Sheet (`/docs/cola-rapida-heuser.md`) & Docs Index (`/docs/README.md`)**: Quick-reference table mapping every Heuser symbol to its meaning, mouse action in Neko Model, and `chenER` DSL syntax.
- **13 Real 2x PNG Diagram Assets (`/docs/assets/*.png`)**: Crisp high-resolution PNG diagrams rendered directly by Neko Model's own `#/convert?output=PNG&scale=2` pipeline (same `svgToPngResult` engine used by the Playground download button) via a reproducible generator script (`scripts/generate-docs-assets.mjs`).
- **README Integration**: Add prominent links to the visual Heuser beginner's handbook and cheat sheet in `README.md` and `README_en.md`.

## Capabilities

### New Capabilities
- `heuser-beginner-docs`: Reproducible 2x PNG documentation asset pipeline and single-page visual Database Modeling guide (Carlos Alberto Heuser school) with progressive mini-world, mouse + DSL parallels, Playground deep-links, Heuser-vs-Chen comparison, and Conceptual → Logical → SQL walkthrough.

### Modified Capabilities
- None.

## Impact

- **New files**: `scripts/generate-docs-assets.mjs`, `docs/README.md`, `docs/guia-modelagem-heuser.md`, `docs/cola-rapida-heuser.md`, and `docs/assets/*.png` (13 diagram assets).
- **Modified files**: `README.md`, `README_en.md`.
