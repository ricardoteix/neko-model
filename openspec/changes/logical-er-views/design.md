## Context

`LogicalAST` (`src/logical/types.ts`) holds `tables`, `relations`, `notes` and `noteLinks`. Tables are laid out with Dagre (`src/logical/layout.ts`), rendered as SVG cards (`src/logical/renderer.ts`), edited in `playground/logical-inspector.ts`, and compiled to PostgreSQL/MySQL/SQLite DDL in `src/logical/sql-generator.ts`.

**Current state of the working tree:** the View types are complete in `types.ts`, and a first version of View parsing and serialization exists in `parser.ts` / `serializer.ts`. It compiles and the existing suite passes, but it has no View tests and has known defects (see Decision 2). Layout, renderer, SQL and playground have not been started.

## Goals / Non-Goals

**Goals:**
- Model regular and materialized Views as first-class members of `LogicalAST`, separate from `tables` and `relations`.
- Make Views unmistakable in all 4 themes, including the black-and-white `neutral` theme.
- Represent lineage with `Source ..> View` arrows that never create FKs or cardinalities.
- Let users import columns from linked sources in the View Inspector.
- Generate ordered, executable View DDL for the three dialects.

**Non-Goals:**
- Parsing the user's `SELECT` to infer columns or dependencies. Ordering relies only on `..>` links.
- Rewriting the text of a custom `SELECT` when a table, view or column is renamed.
- Generating triggers or tables that emulate materialized views in MySQL/SQLite, or `REFRESH MATERIALIZED VIEW` statements.
- Multi-line string literals in the DSL; line breaks in a query are stored as `\n`.

## Decisions

### 1. AST
`LogicalAST` gains optional `views?: LogicalView[]` and `viewDependencies?: LogicalViewDependency[]`. They are optional so that existing producers of `LogicalAST` (such as the conceptual converter) keep compiling; consumers read them with `|| []`.

*Alternative considered:* a `kind: "view"` flag on `LogicalTable`. Rejected because every consumer of `tables` (FK resolution, `CREATE TABLE`, auto-FK on drag) would need to exclude views, and a missed case would emit wrong SQL.

### 2. Bilingual DSL

```
visao vw_resumo [materialized, pos: 620, 220] {
  nome_cliente: varchar(100)
  total_gasto: numeric(10,2)
  as: "SELECT ..."
}
Cliente ..> vw_resumo
```

- Regular: `view` | `visao` | `visão`. Materialized: `materialized_view` | `visao_materializada` | `visão_materializada`, or a `[materialized]` / `[materializada]` header flag.
- The serializer always emits the English canonical form, as it does for `table`: `view X` or `materialized_view X`, then columns, then `as: "..."`. Dependencies are emitted as `Source ..> View`; `-->` is accepted on input only.
- PK/FK/NN/UQ constraints written on a view column are ignored.

Rules the first parser version breaks, and must follow:

| Input | Today | Required |
|---|---|---|
| Query containing `}` (e.g. `'{1,2}'::int[]`) | Block closes early, parse error | Closing brace is only recognised outside string literals |
| Query with escaped quotes around `//` or `%%` (e.g. `\"a//b\"`) | Query truncated as a comment | `stripComment` honours backslash escapes inside strings |
| Query containing a literal backslash followed by `n` | Turned into a line break | `unescapeNoteDSLText` decodes escapes in a single left-to-right pass |
| Column named `as`, `sql` or `query` (`query: text`) | Column lost, type stored as the query | It is the SQL body only when the value is a quoted string; otherwise it is a column |
| IDs containing `-` or `.` (`vw-a ..> vw-b`) | Parse error on the app's own output | Any ID the serializer emits unquoted is accepted in `..>` |
| Existing table named `View` / `Visao` used in a link (`View \|\|--o{ Item`) | Read as a view declaration, breaking diagrams that work today | A view declaration is not matched when the keyword is followed by a link operator or a cardinality |

`unescapeNoteDSLText` is shared with sticky notes, so the fix also corrects notes containing a literal `\n`.

Links to unknown IDs, or whose target is not a View, are kept in the AST and ignored by layout and SQL, matching how relations to unknown tables behave. This keeps half-typed DSL from erroring.

### 3. Layout and rendering
- `measureViewSize` reserves header width for the icon, name and `VIEW` / `MAT. VIEW` badge. Tables and views are both Dagre nodes; relations and dependencies are both Dagre edges, so `rankdir: "LR"` places views to the right of their sources.
- Views take part in everything tables do in `layoutLogicalDiagram`: bounds (`minX`..`maxY`), `hasAnyManualPos`, the padding offset, and note-link endpoint lookup.
- `pickAnchorSide` / `computeAnchorPoint` accept any positioned box. Dependencies share the same `sideGroups` as relations so their endpoints spread instead of overlapping.
- View card: `<g data-type="view">`, dashed border (`6 3`), tinted header, badge, and `name + type` rows only. New CSS variables per theme: `--logical-view-stroke`, `--logical-view-header-fill`, `--logical-view-header-text`, `--logical-view-badge-bg`, `--logical-view-badge-text`.

  | Theme | Stroke | Header fill |
  |---|---|---|
  | `default` | `#7c3aed` | `#f3e8ff` |
  | `dark` | `#c084fc` | `#2e1065` |
  | `forest` | `#00796b` | `#e0f2f1` |
  | `neutral` | `#000000` | `#e5e5e5` |

- Dependency: `<g class="edge-group logical-view-dep-edge" data-edge-kind="view-dep">` with a 14px transparent hit path, a dashed path (`5 4`) and an open arrowhead at the View. `renderLogicalViewDependencyInner` is exported for live updates while dragging.

### 4. SQL generation
- **Order:** `DROP` views (reverse order) → `DROP` tables (reverse order) → `CREATE TABLE` → `CREATE VIEW` (upstream first). Views in a cycle are appended at the end in declaration order, as tables already are.
- The early return for "no tables" applies only when there are no views either.

| | Regular | Materialized | Drop |
|---|---|---|---|
| PostgreSQL | `CREATE OR REPLACE VIEW` | `CREATE MATERIALIZED VIEW IF NOT EXISTS` | `DROP [MATERIALIZED] VIEW IF EXISTS … CASCADE` |
| MySQL | `CREATE OR REPLACE VIEW` | Regular form, preceded by a comment | `DROP VIEW IF EXISTS` |
| SQLite | `CREATE VIEW IF NOT EXISTS` | Regular form, preceded by a comment | `DROP VIEW IF EXISTS` |

`OR REPLACE` / `IF NOT EXISTS` are omitted when `includeIfNotExists` is false.

- **Custom query:** used as written, minus trailing `;`. No explicit `(col1, col2)` list is emitted after the view name: if the visual columns and the `SELECT` disagree in number, such a list makes the script fail. The `SELECT` defines the projection.
- **Synthesized query** (when `query` is empty):
  - *Columns:* each view column resolves to the first linked source that has a column of that name; failing that, a `<column>_<source>` name resolves to that source's column with an alias; failing that, `NULL AS col` (`CAST(NULL AS type)` in PostgreSQL, so that the column keeps its declared type). With no columns: `SELECT *` for one source, `SELECT src.*` of the first source for several, since `*` over several sources can produce duplicate names, which views reject.
  - *Sources:* joined with `JOIN … ON` using the FKs from `resolveTableForeignKeys`. A source with no FK path to the others falls back to `CROSS JOIN`, preceded by a comment asking the user to review the join. *Alternative considered:* `FROM a, b`. Rejected because it silently produces a Cartesian product even when the diagram already states the relationship.
  - *No sources:* a `SELECT` of the `NULL` columns, or `SELECT 1 AS placeholder` when there are none.

### 5. Playground
- `#tool-btn-view` (👁 View) sits below Tabela and is visible only in Logical Mode. Like `table`, the tool resets to `select` when the mode changes. Clicking the canvas creates an empty `vw_N`.
- Views join tables and notes in dragging, marquee selection, alignment, deletion and the canvas summary.
- **Connecting ports:** a note on either end → note link (unchanged). Table ↔ Table → relation + FK (unchanged). Table ↔ View, in either direction → `Table ..> View`. View → View → in the drag direction. Duplicates, self-links and links that would close a cycle are refused, because no database accepts cyclic views.
- **Names:** tables and views share one namespace in SQL, so renaming either one refuses a name used by the other. Renaming a table or a view updates `viewDependencies` and `noteLinks`; deleting one removes its links. The existing table rename and delete handlers need this too.
- `renderLogicalInspector` currently receives `selectedTableId` and `selectedRelationId` as positional arguments. It changes to a single `selection` object (`tableId`, `relationId`, `viewId`, `viewDependencyId`).
- **View Inspector:** name; Materialized checkbox with a dialect hint; columns (name, type, ↑ ↓ ✕, add); import; `SELECT` textarea; colors; delete.
- **Import columns:** the button is disabled with a hint when there are no linked sources. The checklist is grouped by source with Select All.
  - A column keeps its name when that name resolves back to the same source in the synthesized query (the first linked source that has it). Otherwise it is imported as `<column>_<source>`. This holds even when it is the only column picked, so the query never reads from the wrong table.
  - A column whose resulting name is already in the view is shown as already imported and disabled.
  - `serial` / `bigserial` / `smallserial` are imported as `integer` / `bigint` / `smallint`, because auto-increment is a property of the table, not of the projected value.
- **Dependency Inspector:** shows `Source ..> View`, a short explanation, and a delete button.

## Risks / Trade-offs

- **Visual columns can drift from a custom `SELECT`** → the SQL stays valid because the `SELECT` wins; the inspector hint says so.
- **PostgreSQL `CREATE OR REPLACE VIEW` cannot remove or rename existing columns, and `DROP VIEW` fails on an object that is currently materialized (and vice versa)** → scripts target a fresh schema, as the table DDL does. Users re-running a script after such a change must drop the old view themselves.
- **Custom `SELECT` using a view that is not linked may be emitted in the wrong order** → documented: link every upstream view with `..>`.
- **`playground/app.ts` handles tables in many separate places** → tasks list each interaction separately so that none is missed.
