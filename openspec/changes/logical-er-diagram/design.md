## Context

Neko Model's architecture follows a clean pipeline (`DSL -> AST -> Layout -> SVG`, plus visual editing -> `stringifyAST -> DSL`). Currently all modules assume `ChenAST`. Adding Logical (Relational) Diagrams cleanly requires separating the Logical compiler into `src/logical/` and adapting the playground with clean mode branching + a dedicated `playground/logical-inspector.ts` module.

## Goals / Non-Goals

**Goals:**
- Provide first-class creation and visual/code editing of Logical ER diagrams from scratch.
- Support bilingual DSL (`logicalER` / `modeloLogico`, `table` / `tabela`, `notation` / `notacao`, `pk`, `fk`, `nn`/`not null`, `uq`/`unique`).
- Support all 4 logical cardinalities (`1`, `0..1`, `1..N`, `0..N`) rendered as Crow's Foot, Numeric `(min,max)`, or Both (default).
- Automatically add a foreign key column on the target table (referencing the source table's primary key name & type) when dragging a connection between two tables visually on the canvas.
- Reuse 100% of existing playground capabilities: Livre 1:1 / Auto-fit viewport modes, 1:1 SVG drag tracking, snap-to-grid, marquee multi-selection, alignment, zoom/pan, 4 themes, Undo/Redo, and static SVG/PNG/`.nkm` exports.
- Maintain 100% backward compatibility with existing `chenER` diagrams.

**Non-Goals (Future Phases):**
- Automatic Conceptual (`ChenAST`) to Logical (`LogicalAST`) conversion (Phase 2).
- SQL DDL (`CREATE TABLE`) export (Phase 2).

## Decisions

### Decision 1: Header-Based Diagram Detection
- **Choice**: `detectDiagramKind(code)` checks the first non-empty, non-comment line: `logicalER`, `modeloLogico`, or `logicoER` (case-insensitive) routes to the Logical engine; `chenER` (or default fallback) routes to the Chen engine.
- **Rationale**: Keeps `.nkm` as a single unified file extension so opening any saved file automatically switches the playground into the right mode.

### Decision 2: Logical DSL Syntax & Bidirectional Serialization
- **Grammar**:
  ```text
  logicalER
  notation both

  table Cliente [pos: 140, 220] {
    id_cliente: int [pk, not null]
    nome: varchar(100) [not null]
    email: varchar(150) [unique]
  }

  Cliente ||--o{ Pedido : "realiza"
  ```
- Supports both symbolic connectors (`||`, `|o`, `|{`, `o{` with `--` for identifying/solid or `..` for non-identifying/dashed) and explicit numeric cardinalities (`(1,1) -- (0,n)` or `(1..1) -- (0..N)`).
- Supports table style overrides (`[fill: #..., stroke: #..., text: #...]`) and `[pos: x, y]`.

### Decision 3: Unified Notation Renderer (Crow's Foot + Numeric + Both)
- **Choice**: Compute exact border intersection points on table rectangles for clean straight/routed edges, draw geometric Crow's Foot SVG glyphs oriented dynamically along the edge tangent (so markers work cleanly in both interactive DOM and standalone exported SVG/PNG without browser `<marker>` orientation quirks!), and render `(1,1)` / `(0,1)` / `(1,n)` / `(0,n)` labels offset cleanly near each endpoint when `notation` is `"numeric"` or `"both"`.
- **Rationale**: Drawing Crow's Foot primitives directly in SVG geometry (rather than relying only on `<marker>`) guarantees crisp rendering across all browsers, PDF viewers, and Canvas PNG rasterization.

### Decision 4: Auto-FK Creation on Visual Table Connection
- **Choice**: When the user drags a connection port from Table A (`source`) to Table B (`target`):
  1. Inspect Table A's primary key column (or fall back to `id_<source_lowercase>` of type `int`).
  2. Derive FK column name: if the PK is named `id`, use `<source_lowercase>_id` (e.g., `cliente_id`); otherwise reuse the PK's descriptive name (e.g., `id_cliente`).
  3. If Table B does not already have a column with that name (case-insensitive), automatically append `{ name: fkName, dataType: pkType, isPk: false, isFk: true, isNotNull: false, isUnique: false }` to Table B.
  4. Create the relation `source (1) -- (0..N) target` (non-identifying dashed by default).
- **Rationale**: Gives immediate, realistic relational modeling feedback while keeping the generated column completely editable in the inspector or DSL.

### Decision 5: Modular Playground Integration
- **Choice**: Extract the Logical Inspector UI (Table header/style editor, dynamic column rows with SQL type suggestions & constraint toggles, and Relation editor) into `playground/logical-inspector.ts`, keeping `playground/app.ts` clean and maintainable.

## Risks / Trade-offs

- **Risk**: SVG text width estimation for table columns varies slightly by font metrics.
  - **Mitigation**: Use generous monospace/sans character-width estimation plus padding so table boxes never clip column names, types, or badges (`PK`, `FK`, `NN`, `UQ`).
- **Risk**: Switching between Conceptual and Logical diagrams needs clean selection & undo state handling.
  - **Mitigation**: Clear selection state (`selectedIds`, `selectedEdge`) whenever `diagramKind` switches, while keeping undo/redo stack working seamlessly since undo stores raw DSL text and `compileDiagram()` auto-detects the mode!
