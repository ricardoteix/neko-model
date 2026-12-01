# Design: Conceptual `(min, max)` Cardinality Notation (Default)

## Context

In `chenER` conceptual diagrams:
- `src/parser.ts` already parses parenthesized cardinalities like `(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` on connection lines (`Entity -- Rel : (1,1)`).
- `src/renderer.ts` renders double lines whenever `edge.participation === "total"`.
- `src/logical/converter.ts` determines FK nullability (`isNotNull`) and Logical cardinalities (`fromCard`/`toCard`) from `conn.participation` and `isManyCardinality(conn.cardinality)`.

## Architectural Decisions

### 1. Look-Across `(min, max)` Semantics (brModelo Style)
In a binary relationship `Customer — Places — Order` ("a Customer places 0..N Orders; an Order belongs to 1..1 Customer"):
- **Classic Chen**:
  - `Customer -- Places : 1` (Customer participation = `partial`)
  - `Places == Order : N` (Order participation = `total`)
- **Look-Across `(min, max)`**:
  - `Customer -- Places : (1,1)` (`min=1` means every Order participates with >=1 Customer; `max=1` means at most 1 Customer)
  - `Places -- Order : (0,N)` (`min=0` means a Customer may have 0 Orders; `max=N` means many Orders)

Thus, for any binary relationship between endpoints `A` and `B`:
- **Chen → `minmax`**:
  - `A`: `(${B.participation === "total" ? 1 : 0},${normalizeMax(A.cardinality)})`, `participation = "partial"` (single line `--`)
  - `B`: `(${A.participation === "total" ? 1 : 0},${normalizeMax(B.cardinality)})`, `participation = "partial"` (single line `--`)
- **`minmax` → Chen**:
  - `A`: `cardinality = parsedA.max`, `participation = parsedB.min >= 1 ? "total" : "partial"`
  - `B`: `cardinality = parsedB.max`, `participation = parsedA.min >= 1 ? "total" : "partial"`
- **N-ary (3+ entities)**:
  - Each endpoint `ep` maps its own `participation` (`0`/`1`) and `max` directly.

### 2. Core Helper (`src/conceptual-notation.ts`)
- `parseMinMaxCardinality(card: string | null): { min: number; max: string } | null`:
  - Matches `^\(\s*(\d+)\s*,\s*([0-9]+|[nNmM*])\s*\)$` (case-insensitive, normalizes `n`/`m` to uppercase `N`/`M` or preserves numeric max).
- `convertConceptualNotation(ast: ChenAST, target: ConceptualNotation): ChenAST`:
  - Sets `ast.config.notation = target` (mutating or returning updated AST cleanly; in-place helper on cloned/live AST for Playground + pure return).
  - Groups connections attached to each `Relationship` (ignoring note links and specialization links).
  - Converts cardinalities and `participation` (`--` vs `==`) explicitly according to the binary/N-ary rules above.

### 3. Renderer & Public API (`src/renderer.ts`, `src/index.ts`)
- Add `ConceptualNotation = "chen" | "minmax"` to `src/types.ts`, `DiagramConfig.notation?: ConceptualNotation`, and `RenderOptions.conceptualNotation?: ConceptualNotation`.
- In `src/index.ts` (`render()`): pass `conceptualNotation: ast.config.notation || options?.conceptualNotation` to `renderSVG` (keeping `options?.notation` dedicated to `LogicalNotation` so there is no type collision!).
- In `src/renderer.ts` (`drawEdge`): `const isDouble = conceptualNotation !== "minmax" && edge.participation === "total";` — single line always in `minmax` mode!

### 4. Conceptual → Logical Converter (`src/logical/converter.ts`)
- Detect `const isMinMax = ast.config.notation === "minmax"`.
- Helper `getEffectiveParticipation(ep, otherEp)`:
  - If `isMinMax` (or `otherEp` has an explicit `(min, max)` cardinality while `ep.conn.participation === "partial"`):
    - For binary relationships (`otherEp` provided): parse `otherEp.conn.cardinality`; if present, `parsed.min >= 1 ? "total" : "partial"`.
    - For N-ary relationships (`otherEp` absent): parse `ep.conn.cardinality`; if present, `parsed.min >= 1 ? "total" : "partial"`.
  - Otherwise fall back to `ep.conn.participation`.
- Update `isManyCardinality(card)`: parse `(min, max)` via `parseMinMaxCardinality(card)` first; if parsed, return `max !== "1"` (so `(0,1)` and `(1,1)` are "one", while `(0,N)`, `(1,N)`, `(0,M)`, `(1,5)` are "many").

### 5. Playground Default & UX (`playground/app.ts`, `playground/i18n.ts`)
- `MINIMAL_HEADER_PT` includes `notacao minmax` and `MINIMAL_HEADER_EN` includes `notation minmax` so every newly opened or created Conceptual diagram starts in `minmax` mode.
- Track `let conceptualNotation: ConceptualNotation` (default `"minmax"`, synced from `ast.config.notation` when a diagram explicitly sets it, or `"chen"` when loading an existing diagram that uses classic Chen `==` / `1` / `N` without `notation`).
- **Canvas Properties (Conceptual)**: add **Notação Conceitual** `<select id="canvas-conceptual-notation-select">` with:
  - `minmax`: `Numérica (min, max) — (0,N), (1,1)`
  - `chen`: `Chen Clássico (1 / N + linha dupla)`
  Changing it calls `recordState()`, `convertConceptualNotation(parsedAST, nextNotation)`, and `serializeAndSync(false)`.
- **Connection Inspector (Conceptual)**:
  - In `minmax` mode: show preset chips/select (`(0,1)`, `(1,1)`, `(0,N)`, `(1,N)`) + text input for custom `(min, max)` or role, and hide the `Participação (Parcial / Total)` select.
  - In `chen` mode: keep the existing text input + `Participação (Parcial / Total)` select.
- **Interactive connection creation**: when drawing a new line between Entity and Relationship in `minmax` mode, default to `(1,1)` for the first connection to that relationship and `(0,N)` for subsequent connections (always `participation: "partial"`).
