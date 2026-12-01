## Why

With Logical ER diagrams now supported in Neko Model, users modeling in Conceptual Chen notation (`chenER`) still have to manually recreate all tables, foreign keys, associative tables, and multivalued tables from scratch when moving to the Logical (Relational) phase. Adding an automated **Conceptual → Logical Converter** following classical ER-to-Relational mapping rules (Elmasri & Navathe / Heuser) bridges both modeling phases seamlessly in a single click.

## What Changes

- Implement a pure, unit-tested conversion engine (`src/logical/converter.ts`) exporting `convertConceptualToLogical(ast: ChenAST, options?: ConversionOptions): ConversionResult`.
- Apply all classical ER-to-Relational mapping rules:
  - Strong entities → Tables with primary keys (or synthetic `id_<entity>` fallback if unspecified).
  - Weak entities + identifying relationships → Tables with composite `PK + FK` referencing owner entity and solid identifying relationship.
  - Composite attributes → Flattened columns (`parent_child`).
  - Multivalued attributes → Auxiliary tables (`Entity_Attribute`) with composite `PK + FK` and identifying `1..1 -- 0..N` relation.
  - Derived attributes → Omitted by default (configurable via `includeDerived`).
  - `1:N` binary relationships → Foreign key migration (+ relationship attributes) to the `N` side.
  - `1:1` binary relationships → Foreign key migration with `UNIQUE` constraint to the total-participation side (or target side).
  - `N:M` binary relationships and N-ary relationships → Associative table with composite `PK + FK` from all participating entities (+ relationship attributes).
  - Recursive (self-referencing) relationships → Disambiguated self-FK (`1:N`) or associative table (`N:M`).
  - Specializations / Generalizations → Three selectable strategies (`super-and-sub` default, `single-table`, `table-per-subclass`).
- Infer realistic initial SQL data types heuristically from attribute names and key roles (`int`, `date`, `timestamp`, `decimal(10,2)`, `boolean`, `varchar(100)`, etc.).
- Add a **"Gerar Lógico" / "Generate Logical"** action button in the Playground (visible in Conceptual mode) opening a live-preview **Conversion Modal** where users choose specialization strategy and derived-attribute handling, inspect the live conversion summary (tables, associative tables, multivalued tables, relations, notes), and convert directly into the Logical Editor (fully reversible via `Ctrl+Z`).

## Capabilities

### New Capabilities
- `conceptual-to-logical-converter`: Automated ER-to-Relational mapping engine (`ChenAST` → `LogicalAST`) with heuristic SQL type inference, selectable specialization strategies, conversion summary reporting, and interactive Playground Conversion Modal.

### Modified Capabilities
<!-- Existing Conceptual and Logical engines remain backward compatible -->

## Impact

- Core library: new `src/logical/converter.ts` and `src/logical/converter.test.ts`; exported in `src/index.ts`.
- Playground: updated `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, and `playground/app.ts`.
