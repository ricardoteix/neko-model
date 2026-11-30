## Context

The Neko Model playground has grown feature-by-feature (i18n, themes, attribute layouts, import/export, starter modals, help drawer), which resulted in crowded headers and fragmented controls. Re-architecting the top header into a focused canvas-first layout improves usability across all screen sizes.

## Goals / Non-Goals

**Goals:**
- Provide a clean, minimal top header with Hamburger Menu button (`#btn-menu`), brand identity, file label, and high-priority primary actions (`Exportar ▾` and `Guia & Exemplos`).
- Group secondary actions logically inside the Hamburger Menu:
  - File operations (`Novo`, `Abrir .nkm`, `Exportar .nkm`, `Copiar Código`).
  - Image exports (`Exportar SVG`, `Exportar PNG`).
  - Preferences Submenu with instant feedback: Theme, Language, Attribute Spacing, and Grid Color customizer (color input + preset swatches + reset).
  - About link opening `#about-modal`.
- Persist user preferences to `localStorage` (`theme`, `language`, `spacing`, `gridColor`).
- Ensure full PT-BR and EN localization for all newly introduced elements.
- Maintain responsive behavior and keyboard accessibility (`Esc` closes menu and modal).

**Non-Goals:**
- Removing or altering the visualizer canvas actions (`Zoom`, `Undo/Redo`, `Align`, `Snap`) in the visualizer panel header (retained per user request).
- Changing core DSL syntax or diagram rendering mechanics.

## Decisions

### Decision 1: Menu Presentation Pattern
- **Choice**: Dropdown menu anchored to the hamburger button (`#btn-menu`) with smooth slide/fade animation, with a collapsible/accordion "Preferências" section inside.
- **Rationale**: Keeps settings within 1 click without needing a separate full-page modal, matching the user's preference ("dentro do submenu").

### Decision 2: Grid Color Customization
- **Choice**: Provide both an `<input type="color">` and quick preset swatches:
  - Presets: Subtle, Default, Dark/Light contrast, and "Restaurar Padrão do Tema" (which removes the custom override).
  - Custom grid color is applied to CSS variable `--grid-line-color` on `:root` or `.grid-background`.
- **Rationale**: Gives complete freedom to power users while offering 1-click convenience for common setups.

### Decision 3: LocalStorage Keys and Initialization
- **Keys**:
  - `neko_model_theme`
  - `neko_model_lang`
  - `neko_model_spacing`
  - `neko_model_grid_color`
- On app init, read keys from `localStorage`:
  - If set, apply theme class to `<body>` and update `#theme-select`.
  - If set, set language in i18n system and update `#lang-select`.
  - If set, update `#spacing-select` and sync with editor DSL if applicable.
  - If set, apply `--grid-line-color` to `document.documentElement.style`.

### Decision 4: About Modal
- **Choice**: Implement `#about-modal` using the established `.modal-overlay` pattern.
- **Content**: Neko Model logo, version tag, description of Peter Chen ER modeling, links to GitHub repository and MIT license.

## Risks / Trade-offs

- **Risk**: User might miss where file operations (Novo, Abrir) moved.
  - **Mitigation**: Clear hamburger icon with tooltip/aria-label, keyboard shortcuts listed in menu items, and high-visibility placement right next to logo.
