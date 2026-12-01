## 1. Core Conversion Engine

- [x] 1.1 Implement `src/logical/converter.ts` with heuristic SQL type inference and full ER-to-Relational mapping (strong/weak entities, composite/multivalued/derived attributes, 1:1, 1:N, N:M, recursive, N-ary, and all 3 specialization strategies)
- [x] 1.2 Export `convertConceptualToLogical` and conversion types from `src/index.ts`

## 2. Unit Tests

- [x] 2.1 Add comprehensive unit tests in `src/logical/converter.test.ts` covering all mapping rules, SQL type inference, specialization strategies, and full end-to-end conversion of default bilingual Chen diagrams

## 3. Playground UI & Conversion Modal

- [x] 3.1 Add PT-BR and EN translations for the conversion button, modal options, and live summary in `playground/i18n.ts`
- [x] 3.2 Add the Conceptual-only "Gerar Lógico" header button and `#convert-logical-modal` markup/styles in `playground/index.html` and `playground/style.css`
- [x] 3.3 Wire live preview updates and conversion confirmation (with Undo support) in `playground/app.ts`

## 4. Verification & Build

- [x] 4.1 Run full Vitest suite (`npm test`), TypeScript check (`npx tsc --noEmit`), and production build (`npm run build`)
