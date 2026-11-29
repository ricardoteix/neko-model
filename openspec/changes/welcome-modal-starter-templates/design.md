## Context

Users starting a new modeling session need a clear starting path. When visiting the playground, instead of being greeted by an overwhelming pre-filled diagram, a welcome modal presents curated starter options.

## Goals / Non-Goals

**Goals:**
- Provide `#welcome-modal` with clean, responsive cards for Blank, Basic Entity, 1:N Relationship, and Explore Guide.
- Default to minimal DSL header (`MINIMAL_HEADER_PT` / `MINIMAL_HEADER_EN`) so the editor is valid for canvas toolbox interactions while visually uncluttered.
- Provide a "Não mostrar ao iniciar" checkbox stored in `localStorage` (`neko_model_skip_welcome`).
- Allow closing via `✕`, backdrop click, or `Esc`.
- Seamless dark/light theme integration and dynamic language updates.

**Non-Goals:**
- Complex multi-step wizard.
- Remote template fetcher (templates are bundled locally).

## Decisions

### Decision 1: Modal Architecture and Card Layout
- **Choice**: Implement `#welcome-modal` using `.modal-overlay` with a wider, card-grid dialog (`max-width: 620px`).
- **Cards**:
  - `welcome-card-blank`: Clean slate with minimal header.
  - `welcome-card-entity`: Basic entity model with primary key.
  - `welcome-card-rel`: 1:N relationship model between two entities.
  - `welcome-card-more`: Action card that closes welcome modal and opens `#help-drawer`.

### Decision 2: Minimal Header Template
- **Choice**: Add `MINIMAL_HEADER_PT` and `MINIMAL_HEADER_EN` to `playground/i18n.ts`:
  ```nkm
  chenER
  tema default
  layout_atributos manual
  ```
- **Rationale**: Keeps the DSL parser and toolbox buttons functional while leaving the diagram visualizer empty and ready for drawing.

### Decision 3: Persistence via localStorage
- **Choice**: Use `localStorage.getItem("neko_model_skip_welcome")`. If not `"true"`, display modal on startup. If checkbox is checked upon closing or selecting, persist `"true"`.

## Risks / Trade-offs

- [Accidental dismiss] → User can always access all templates and examples via the header button 📚 **Guia & Exemplos**.
