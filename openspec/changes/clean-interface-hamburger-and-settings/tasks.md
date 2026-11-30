## 1. Localization & Types

- [x] 1.1 Add translation keys in `playground/i18n.ts` for menu items, preferences section, grid color controls, preset buttons, and About modal (PT-BR and EN)

## 2. UI Markup & Styling

- [x] 2.1 Refactor `.app-header` in `playground/index.html` to minimalist layout: add `#btn-menu`, `#hamburger-menu` dropdown, file name tag, and retain `#dropdown-export-wrapper` and `#btn-help`
- [x] 2.2 Add Preferences accordion/submenu and Grid Color controls (color picker + presets) inside `#hamburger-menu`
- [x] 2.3 Add `#about-modal` markup in `playground/index.html`
- [x] 2.4 Style `#hamburger-menu`, menu sections, submenus, color pickers, swatches, and `#about-modal` in `playground/style.css`

## 3. Application Logic & State

- [x] 3.1 Implement menu toggle, outside-click detection, and `Esc` dismissal for `#hamburger-menu` in `playground/app.ts`
- [x] 3.2 Wire file actions (Novo, Abrir, Exportar .nkm, Copiar Código) inside hamburger menu
- [x] 3.3 Implement Grid Color picker, swatches, and reset logic updating `--grid-line-color`
- [x] 3.4 Implement `localStorage` persistence and hydration on startup for theme, language, spacing, and grid color
- [x] 3.5 Implement `#about-modal` open/close lifecycle
- [x] 3.6 Update `applyI18n()` to refresh all new menu labels and modal strings dynamically

## 4. Verification & Testing

- [x] 4.1 Verify layout across desktop and smaller viewport widths
- [x] 4.2 Verify theme switching and grid color customization persist across page refreshes
- [x] 4.3 Run build and automated tests (`npm run build`, `npm test`)
