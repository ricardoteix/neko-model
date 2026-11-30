## Why

The current Neko Model playground header is cluttered with 10 separate controls (three `<select>` dropdowns with labels, six buttons, and one export dropdown), taking up valuable screen space and creating high visual noise. Infrequently used settings (such as language, theme, and attribute spacing layout) have equal visual weight to high-frequency actions.

Reorganizing the interface with a clean Hamburger Menu (`☰`), preserving high-frequency actions (`Exportar ▾` and `Guia & Exemplos`) on the top bar, adding a rich Preferences submenu with custom grid color controls and `localStorage` persistence, plus an "About" modal elevates the tool's UX to modern desktop/web modeling standards (like Excalidraw or Figma).

## What Changes

1. **Clean Header Layout**:
   - Left: Hamburger button (`#btn-menu` / `☰`), brand logo & title, and document file indicator (`diagrama.nkm`).
   - Right: Retain primary actions (`#dropdown-export-wrapper` and `#btn-help`).
   - Move `btn-new`, `btn-copy`, `btn-open-nkm`, `btn-export-nkm`, `lang-select`, `theme-select`, and `spacing-select` into the Hamburger Menu dropdown.

2. **Hamburger Menu Structure (`#hamburger-menu`)**:
   - File actions: Novo Diagrama, Abrir .nkm, Exportar .nkm, Copiar Código.
   - Quick Image Export: Exportar SVG, Exportar PNG.
   - Preferences Submenu (collapsible accordion/section inside the menu):
     - Theme selector (Default, Dark, Forest, Neutral).
     - Language selector (PT-BR, English).
     - Attribute spacing mode (Manual, Dynamic, Zigzag, Classic).
     - Grid Color: Native color picker (`<input type="color">`) + preset palette swatches (Light, Dark, Subtle, Accent, Reset to Theme Default).
   - About Modal trigger: Opens `#about-modal`.

3. **About Modal (`#about-modal`)**:
   - Displays Neko Model logo/ASCII art, version, Chen ER notation description, GitHub link, MIT license, and credits.
   - Dismissible via `✕`, backdrop click, or `Esc`.

4. **Preferences Persistence (`localStorage`)**:
   - Store and restore:
     - `neko_model_theme`
     - `neko_model_lang`
     - `neko_model_spacing`
     - `neko_model_grid_color`
   - Dynamically inject custom `--grid-line-color` to root style when customized or reset to theme variable.

5. **Internationalization (i18n)**:
   - Add translation strings for menu categories, grid color labels, presets, and About modal content in PT-BR and EN.

## Capabilities

### New Capabilities
- `clean-interface-hamburger-and-settings`: Minimalist header with hamburger menu, inline preferences submenu, grid color customizer with presets, About modal, and localStorage persistence.

### Modified Capabilities
- `visual-creator`: Header layout and top-bar control placement updated to declutter canvas workspace.

## Impact

- Playground UI files: `playground/index.html`, `playground/style.css`, `playground/app.ts`, `playground/i18n.ts`.
- No breaking changes to parser, compiler, layout engine, or AST.
