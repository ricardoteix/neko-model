## 1. Templates and Localization

- [x] 1.1 Add `MINIMAL_HEADER_PT` and `MINIMAL_HEADER_EN` to `playground/i18n.ts`
- [x] 1.2 Add i18n translation keys for welcome modal title, subtitle, cards, checkbox, and buttons in `playground/i18n.ts`

## 2. UI Markup and Styling

- [x] 2.1 Add `#welcome-modal` structure and cards in `playground/index.html`
- [x] 2.2 Style `#welcome-modal` card grid, icons, hover effects, and theme integration in `playground/style.css`

## 3. Application Logic and Integration

- [x] 3.1 Update default starter code to use minimal header instead of complex diagram
- [x] 3.2 Implement modal lifecycle, card selection actions, and "Mais Exemplos" guide opener in `playground/app.ts`
- [x] 3.3 Implement persistence for "Não mostrar ao iniciar" in `localStorage`
- [x] 3.4 Wire up dynamic language updates in `applyI18n()`

## 4. Verification and Testing

- [x] 4.1 Run test suite (`npm test`) to ensure zero regressions
- [x] 4.2 Run playground and library build (`npm run build`)
