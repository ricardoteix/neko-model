## 1. DSL: AST, Parser & Serializer

- [x] 1.1 Add `LogicalView`, `LogicalViewColumn`, `LogicalViewDependency` and their positioned counterparts to `src/logical/types.ts`.
- [x] 1.2 Add a first version of View and `..>` parsing and serialization in `src/logical/parser.ts` and `src/logical/serializer.ts`.
- [x] 1.3 Write failing tests in `src/logical/logical-views.test.ts` for bilingual round trips and for every row of the defect table in design Decision 2.
- [x] 1.4 Fix string handling: closing brace detection and `stripComment` in `src/logical/parser.ts`, and single-pass decoding in `unescapeNoteDSLText` (`src/note-renderer.ts`).
- [x] 1.5 Fix View statement matching: `as`/`sql`/`query` as column names, IDs with `-` or `.` in `..>`, and tables named `View` / `Visao` in links.

## 2. Layout & Renderer

- [x] 2.1 Lay out Views and dependencies in `src/logical/layout.ts`, including bounds, manual positions, shared anchor slots and note links to Views.
- [x] 2.2 Render View cards and `VIEW` / `MAT. VIEW` badges in `src/logical/renderer.ts`, with theme variables for all 4 themes.
- [x] 2.3 Render `..>` arrows, and export `renderLogicalViewDependencyInner` from `src/index.ts`.
- [x] 2.4 Test SVG output, notes linked to Views, and diagrams containing only Views.

## 3. SQL Generation

- [x] 3.1 Sort Views by dependency and emit `DROP` / `CREATE` statements per dialect in `src/logical/sql-generator.ts`, including diagrams with no tables.
- [x] 3.2 Synthesize the `SELECT` for Views without a query: column resolution, FK joins, and the `CROSS JOIN` fallback with a comment.
- [x] 3.3 Test the three dialects: statement order, View-on-View, materialized fallback, custom queries, and each synthesized-query case.

## 4. Playground: Canvas

- [x] 4.1 Add the 👁 View tool button (`playground/index.html`, `playground/style.css`), its strings (`playground/i18n.ts`), and syntax highlighting (`playground/neko-lang.ts`).
- [x] 4.2 Create Views by clicking the canvas, and reset the tool when the mode changes.
- [x] 4.3 Support Views in selection, marquee, dragging with live `..>` and note-link updates, alignment, and the canvas summary.
- [x] 4.4 Create dependencies by dragging ports, normalizing direction and refusing duplicates, self-links and cycles.
- [x] 4.5 Support selecting and deleting Views and dependencies from the canvas, and remove dependencies when a linked table is deleted.

## 5. Playground: Inspector

- [x] 5.1 Replace the positional selection arguments of `renderLogicalInspector` with a `selection` object, without changing behaviour.
- [x] 5.2 Build the View Inspector: name, Materialized, columns, `SELECT` textarea, colors, delete.
- [x] 5.3 Build the column import checklist, with its naming and type rules extracted into a pure, unit-tested function.
- [x] 5.4 Build the Dependency Inspector.
- [x] 5.5 Make table and View renames refuse names used by either kind and update `viewDependencies` and `noteLinks`; make table deletion in the inspector remove dependencies.

## 6. Docs & Verification

- [x] 6.1 Add a View example to `playground/help-examples.ts`, and document Views in `README.md`, `README_en.md` and `playground/public/llms.txt`.
- [x] 6.2 Run `npx tsc --noEmit`, `npm test` and `npm run build`.
- [x] 6.3 Verify in the browser: creating a View, linking in both directions, importing columns, switching themes, and exporting SQL in the three dialects.
