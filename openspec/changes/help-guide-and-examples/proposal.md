## Why

Users learning or modeling with Neko Model often need quick conceptual references for Peter Chen Entity-Relationship notation (strong and weak entities, partial keys, relationship cardinalities 1:1, 1:N, N:M, relationship attributes, total/partial participation, specialization/generalization) and ready-to-load examples without leaving the playground or consulting external documentation.

Currently, users have only an initial default diagram and must craft Chen ER DSL syntax from memory. An integrated, non-blocking side drawer with conceptual explanations and loadable, canonical examples will accelerate learning, exploration, and authoring.

## What Changes

- Add a top header button `#btn-help` (📚 Ajuda / Help) in the playground toolbar to toggle a non-blocking help drawer.
- Add `#help-drawer` sidebar in `playground/index.html` that can stay open without blocking the canvas or editor.
- Create an educational catalog of ER concepts and canonical examples covering:
  - Strong Entities & Attribute Types (Key, Composite, Multivalued, Derived).
  - Weak Entities and Identifying Relationships.
  - Cardinalities: 1:1, 1:N, N:M.
  - Attributes on Relationships (e.g. grade and attendance).
  - Participation constraints: Total (`==`) vs. Partial (`--`).
  - Specialization / Generalization: Disjoint (`d`) and Overlapping (`o`), Total vs. Partial.
  - Complete realistic mini-world diagrams (e.g., E-Commerce / Marketplace).
- Implement interactive "Carregar Exemplo" (Load Example) buttons with safety prompt: if the user already has custom code written in the editor, ask for confirmation before replacing.
- Provide full bilingual support (PT-BR and EN-US) for all guide concepts, descriptions, and code snippets.

## Capabilities

### New Capabilities
- `help-guide-and-examples`: In-playground interactive conceptual ER documentation, categorized examples, and safe one-click example loader with bilingual support.

### Modified Capabilities
<!-- None -->

## Impact

- Playground UI (`playground/index.html`, `playground/style.css`, `playground/app.ts`, `playground/i18n.ts`).
- New module `playground/help-examples.ts` providing the catalog of concepts, localized explanations, and `.nkm` DSL examples.
- Zero breaking changes to core AST, parser, layout, or SVG renderer.
