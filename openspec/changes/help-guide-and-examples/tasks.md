## 1. Data and Localization

- [x] 1.1 Create `playground/help-examples.ts` with educational Peter Chen ER concepts and canonical DSL code examples in PT-BR and EN-US
- [x] 1.2 Add i18n keys for help guide UI, drawer controls, and confirmation messages in `playground/i18n.ts`

## 2. UI Markup and Styling

- [x] 2.1 Add `#btn-help` to header toolbar in `playground/index.html`
- [x] 2.2 Add `#help-drawer` container and card templates in `playground/index.html`
- [x] 2.3 Add responsive, non-blocking drawer styles and theme variables in `playground/style.css`

## 3. Playground Integration and Safe Loading

- [x] 3.1 Implement drawer open/close and toggle behaviors in `playground/app.ts`
- [x] 3.2 Implement dynamic concept card rendering and category filtering in `playground/app.ts`
- [x] 3.3 Implement safe example loading with user confirmation if editor code is modified
- [x] 3.4 Connect dynamic language switching in `applyI18n()` to re-render help drawer content

## 4. Verification and Testing

- [x] 4.1 Create `src/help-examples.test.ts` to verify that all example DSL snippets in `help-examples.ts` compile without errors
- [x] 4.2 Run test suite (`npm test`) and playground build (`npm run build`) to ensure zero errors or regressions
