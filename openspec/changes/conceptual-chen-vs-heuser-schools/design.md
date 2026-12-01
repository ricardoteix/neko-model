## Context

Neko Model compiles a single conceptual AST (`ChenAST`) into SVG diagrams and Logical ER schemas. Previously, `config.notation` toggled only relationship cardinality labels and double-line rendering (`"chen" | "minmax"`), leaving attributes (Chen ellipses), weak entities (Chen double borders), and specializations (Heuser triangles) mixed across both modes, and allowing arbitrary contradictory DSL/UI inputs without warning.

## Goals / Non-Goals

**Goals:**
- Provide two visually faithful, non-hybrid conceptual modeling schools on top of the shared `ChenAST`:
  1. **Carlos Alberto Heuser (brModelo)** (`notation heuser`, default for new diagrams & guide examples; `minmax` and `brmodelo` parsed as aliases normalizing to `"heuser"`).
  2. **Peter Chen (Elmasri & Navathe)** (`notation chen`).
- Prevent accidental hybrid diagrams via 3 complementary layers:
  1. Faithful per-school SVG rendering (attributes, weak entities/identifying relationships, specializations, cardinalities/participation).
  2. Contextual UI separating structured Cardinality from optional Role, plus a Conversion Confirmation Modal summarizing exact changes when switching schools.
  3. Non-blocking semantic linter (`validateConceptualDiagram`) surfaced in a top-right canvas badge + floating diagnostics popover with click-to-focus, SVG edge/node highlighting, per-item Quick-Fix, and Normalize All.
- Preserve 100% backward compatibility with existing `.nkm` files and `#/convert` URLs using `notacao minmax` / `notation minmax`.

**Non-Goals:**
- Introducing new AST entity types like Heuser Associative Entities (aggregation boxes) in this change (can be layered later on top of the `heuser` school).
- Blocking rendering or showing blank screens when a user is mid-typing invalid/hybrid DSL in CodeMirror.
- Warning on `derived` attributes in Heuser mode (per user decision, derived attributes render cleanly with a dashed stem `╌╌○` with zero linter warnings).

## Decisions

### 1. Canonical School Identifier & Aliases (`src/types.ts`, `src/parser.ts`, `src/serializer.ts`)
- Expand `ConceptualNotation = "chen" | "heuser" | "minmax"` in TypeScript types for API backward compatibility, with a `normalizeConceptualNotation(n?: string | null): "chen" | "heuser"` helper mapping `"heuser" | "minmax" | "brmodelo"` -> `"heuser"` and `"chen"` -> `"chen"`.
- `parseDSL()` normalizes `notacao heuser`, `notation heuser`, `notacao minmax`, `notation minmax`, `notacao brmodelo`, `notation brmodelo` to `ast.config.notation = "heuser"`.
- `stringifyAST()` emits `notation heuser` (or `notation chen` when explicitly set).
- `convertConceptualNotation(ast, target)` accepts `"heuser" | "minmax" | "chen"`, normalizing `"minmax"` -> `"heuser"` internally.
- Add `summarizeConceptualConversion(ast, target)` returning exact counts of connections, double lines, cardinalities, attributes, weak entities/identifying relationships, and specializations affected by a school switch so the confirmation modal can show concrete numbers.

### 2. Faithful Level-3 SVG Rendering (`src/renderer.ts`, `src/layout.ts`)
Pass `conceptualNotation` (`"chen" | "heuser"`) and `lang` (`"pt-br" | "en"`, default `"pt-br"` or caller language) into `RenderOptions` / `renderSVG()`:

- **Heuser (brModelo) School (`notation === "heuser"`):**
  - **Attributes (Lollipops / Circles):**
    - Rendered as a small circle (`r = 6`) anchored at `(node.x, node.y)` with the label positioned cleanly beside it (to the right if `node.x >= parent.x`, to the left with `text-anchor: end` if `node.x < parent.x`, or centered below/above when directly vertical).
    - **Regular**: open circle (`fill: var(--chen-bg)`, `stroke: var(--chen-attribute-stroke)`).
    - **Primary Key (`key`)**: solid filled circle (`fill: var(--chen-line)` / strong key fill, bold label).
    - **Partial Key (`weak_key`)**: half-filled circle (open circle + filled left semicircle `<path>`).
    - **Multivalued (`multivalued`)**: open circle + label suffixed/accompanied by `(1,n)`.
    - **Derived (`derived`)**: open circle with dashed connecting stem (`stroke-dasharray: 4,3`).
    - **Composite**: parent open circle connected to child circles.
    - **Interactive hit-area**: transparent `<rect>` covering both the circle and estimated label bounding box inside `<g class="node-group">` so clicking, selecting, dragging (`[offset: dx, dy]`), and adding composite sub-attributes feel effortless.
  - **Weak Entity & Identifying Relationship:**
    - Weak entity renders as a **single-border rectangle** (same outer shape as strong entity, keeping `data-type="weak_entity"` for inspector & conversion).
    - Identifying relationship renders as a **single-border diamond** (keeping `data-type="identifying_relationship"`), and the connection edge between an identifying relationship and a weak entity displays a **Heuser identifying bar/dot marker** near the weak entity side so existential/identifying dependence remains visually unmistakable without Chen double borders.
  - **Relationship Connections:**
    - Always single line (`--`) with `(min, max)` look-across label.
  - **Specialization:**
    - Triangle pointing up toward superclass with **`(t, e)` / `(p, e)` / `(t, c)` / `(p, c)`** when `lang === "pt-br"` (total/parcial, exclusiva/compartilhada) and **`(t, d)` / `(p, d)` / `(t, o)` / `(p, o)`** when `lang === "en"`. Single lines for superclass and subclasses.

- **Peter Chen (Elmasri & Navathe) School (`notation === "chen"`):**
  - **Attributes:** Classic ellipses (plain, underlined key, dashed-underlined partial key, double ellipse multivalued, dashed ellipse derived, child ellipses for composite).
  - **Weak Entity & Identifying Relationship:** Double-border rectangle + double-border diamond.
  - **Relationship Connections:** Classic `1`/`N`/`M` labels with single line (`--`) for partial participation and parallel double line (`==`) for total participation.
  - **Specialization:**
    - **Circle** (`r = 18`) centered at `(x, y)` containing `d` (disjoint) or `o` (overlapping).
    - Superclass → circle edge renders as **double line (`==`)** when `participation === "total"` and single line (`--`) when `"partial"`.
    - Circle → subclass edges render with a **`⊂` subset arc marker** (oriented along the edge pointing toward the superclass, matching Elmasri & Navathe).

- **Layout Adjustments (`src/layout.ts`):**
  - Pass `notation` in `LayoutOptions` (or read `ast.config.notation`) so Heuser lollipop attributes use tighter node dimensions (`width`/`height`) for compact, collision-free spacing, while keeping manual `[offset: dx, dy]` and `[pos: x, y]` behavior identical across both schools.

### 3. Semantic Notation Linter (`src/conceptual-linter.ts`)
Pure, side-effect-free `validateConceptualDiagram(ast: ChenAST): ConceptualDiagnostic[]`:
- Each diagnostic includes: `id`, `code`, `severity: "error" | "warning"`, `target` (`{ kind: "connection", from, to, index }` or `{ kind: "diagram" }`), `messageParams` (for i18n in Playground) + default English `message`, and `fixAction` descriptor (`"convert-edge-to-heuser" | "convert-edge-to-chen" | "set-notation-heuser" | "normalize-all"`).
- Companion helper `applyConceptualDiagnosticFix(ast: ChenAST, diagnostic: ConceptualDiagnostic): ChenAST` and `normalizeConceptualDiagram(ast: ChenAST): ChenAST` apply exact AST mutations cleanly (shared by unit tests and Playground Quick-Fix buttons).
- Rules implemented:
  1. `DOUBLE_LINE_IN_HEUSER` (error): relationship connection has `participation === "total"` (`==`) under `heuser`.
  2. `SIMPLE_CARD_IN_HEUSER` (error): relationship connection has a cardinality that is not `(min, max)` (e.g. `1`, `N`, `M`) under `heuser`.
  3. `CONTRADICTORY_MIN_TOTAL` (error): relationship connection has `participation === "total"` (`==`) AND a `(0, ...)` min-max label.
  4. `MINMAX_IN_CHEN` (error): relationship connection uses `(min, max)` under explicit `chen`.
  5. `MIXED_NOTATIONS` (error): diagram has both `(min, max)` and simple Chen cardinalities on relationship connections.
  6. `IMPLICIT_NOTATION_MISMATCH` (warning): `ast.config.notation` is undefined (implicit `chen`), yet relationship connections use `(min, max)`.
- Derived attributes (`isDerived`) in `heuser` produce **no** warning (explicit user decision).

### 4. Playground UI Integration (`playground/app.ts`, `playground/index.html`, `playground/style.css`, `playground/i18n.ts`)
- **Top-Right Canvas Linter Badge & Popover**:
  - Visible in conceptual mode only (`#conceptual-linter-widget`).
  - Green subtle pill (`✓ Notação consistente` / `✓ Consistent notation`) when 0 diagnostics; amber/red pill (`⚠ N avisos` / `✕ N erros`) when diagnostics > 0.
  - Clicking toggles a floating popover listing all diagnostics with localized explanation, click-to-select/highlight the target edge, per-item **Corrigir / Fix** button, and header **Normalizar tudo / Normalize all** button.
  - Offending edges receive a subtle `lint-error` / `lint-warning` CSS stroke highlight on the SVG canvas.
- **Contextual Connection Inspector**:
  - Splits **Cardinality** and **Role / Papel** into separate fields (`#conn-role` for optional role text, preserved alongside cardinality or alone).
  - In **Heuser** mode: presets `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` + dedicated `Min` and `Max` inputs (zero `==` control, impossible to enter bare `N`).
  - In **Chen** mode: presets `1`, `N`, `M` + simple cardinality input + `Participation` dropdown (`Parcial --` / `Total ==`).
  - In `src/renderer.ts`, if a connection has both `cardinality` and `role`, render `${cardinality} (${role})` (or `${role}` if only role is set) cleanly.
- **School Conversion Confirmation Modal (`#notation-convert-modal`)**:
  - Triggered when changing `Notação Conceitual` (`Heuser (brModelo)` ↔ `Peter Chen (Elmasri)`) in Canvas Properties.
  - Displays itemized summary from `summarizeConceptualConversion(parsedAST, targetSchool)` + reminder that `Ctrl+Z` reverts immediately.
  - Cancel restores the dropdown to the current school; Confirm records undo state, runs `convertConceptualNotation(parsedAST, targetSchool)`, and syncs DSL + canvas.

## Risks / Trade-offs

- **Lollipop Label Overflow / Edge Overlap in Heuser**: Because circle attributes have text positioned outside the circle rather than inside an ellipse, text could occasionally overlap neighboring shapes if placed on the wrong side. **Mitigation**: orient label away from parent vector (`node.x >= parent.x` -> right-aligned text `dx = +11`, `node.x < parent.x` -> left-aligned text `dx = -11`), include generous bounding-box calculation in `computeGraphBounds()` so SVG `viewBox` never clips Heuser attribute labels, and keep full manual drag `[offset: dx, dy]`.
- **Backward Compatibility with `minmax`**: External tests/users passing `notation minmax` or calling `convertConceptualNotation(ast, "minmax")` must keep working. **Mitigation**: treat `"minmax"` and `"brmodelo"` as parser/API aliases for `"heuser"` and update `src/conceptual-notation.test.ts` + `src/help-examples.test.ts` to verify both `heuser` and alias compatibility.
