## 1. SQL DDL Generator Engine

- [x] 1.1 Implement `src/logical/sql-generator.ts` supporting PostgreSQL, MySQL, and SQLite dialects, identifier quoting, topological dependency ordering, composite PK/FK constraints, FK inference from relations, `IF NOT EXISTS`, and `DROP TABLE IF EXISTS`
- [x] 1.2 Export `generateSQL` and SQL types from `src/index.ts`

## 2. Unit Tests

- [x] 2.1 Add comprehensive Vitest suite (`src/logical/sql-generator.test.ts`) testing all 3 dialects, reserved word quoting, topological ordering, composite PK/FK, inferred FK references, and full end-to-end Conceptual → Logical → SQL conversion

## 3. Playground UI & Export SQL Modal

- [x] 3.1 Add PT-BR and EN translations for Export SQL button and modal in `playground/i18n.ts`
- [x] 3.2 Add the Logical-only "Exportar SQL" header button, menu item, and `#export-sql-modal` markup/styles in `playground/index.html` and `playground/style.css`
- [x] 3.3 Wire live SQL preview, `localStorage` dialect persistence, Copy SQL, and Download `.sql` in `playground/app.ts`

## 4. Verification & Build

- [x] 4.1 Run full Vitest suite (`npm test`), TypeScript check (`npx tsc --noEmit`), and production build (`npm run build`)
