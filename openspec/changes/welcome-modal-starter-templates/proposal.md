## Why

Currently, when users open Neko Model, the playground automatically populates the editor with a heavy, complex default diagram (`DEFAULT_DIAGRAM_PT` / `DEFAULT_DIAGRAM_EN`) featuring weak entities, identifying relationships, disjoint specializations, composite and multivalued attributes. For new users or users wanting to model their own project from scratch, this is overwhelming and requires manually deleting code.

Providing a welcoming initial onboarding modal (`#welcome-modal`) with clean quick-start choices ("Em Branco", "Entidade Básica", "Relacionamento 1:N", and a link to "Mais Exemplos no Guia") makes the initial experience intuitive, friendly, and clean.

## What Changes

- Change default diagram on initial load to a clean, minimal header (`MINIMAL_HEADER_PT` / `MINIMAL_HEADER_EN`).
- Add `#welcome-modal` overlay displayed on page load, offering 4 quick choices:
  1. **Em Branco**: Starts with the clean minimal DSL header ready for modeling.
  2. **Entidade Básica**: Loads a simple single-entity model with primary key and attributes.
  3. **Relacionamento 1:N**: Loads a canonical two-entity 1:N relationship model.
  4. **Mais Exemplos & Conceitos**: Closes the modal and opens the Help Drawer (`#help-drawer`).
- Add a `"Não mostrar ao iniciar"` checkbox that persists to `localStorage`.
- Support full bilingual localization (PT-BR and EN-US) for modal texts, cards, and tooltips.

## Capabilities

### New Capabilities
- `welcome-modal-starter-templates`: Onboarding modal on application entry offering blank slate and curated starter templates with persistence.

### Modified Capabilities
<!-- None -->

## Impact

- Playground UI (`playground/index.html`, `playground/style.css`, `playground/app.ts`, `playground/i18n.ts`).
- No changes to core compiler, parser, layout, or SVG renderer.
