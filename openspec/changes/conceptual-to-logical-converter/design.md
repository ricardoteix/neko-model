## Context

Neko Model now has both `ChenAST` (Conceptual) and `LogicalAST` (Relational) representations. Converting from Conceptual to Logical is a deterministic AST-to-AST transformation (`ChenAST -> LogicalAST`), which lets us reuse `stringifyLogicalAST`, `layoutLogicalDiagram`, and `renderLogicalSVG` without duplicating rendering or serialization logic.

## Goals / Non-Goals

**Goals:**
- Implement textbook-accurate ER-to-Relational mapping covering strong/weak entities, composite/multivalued/derived attributes, 1:1 / 1:N / N:M / recursive / N-ary relationships, and all 3 specialization strategies.
- Produce smart heuristic SQL types (`int`, `date`, `timestamp`, `decimal(10,2)`, `boolean`, `varchar(100)`, etc.) so generated tables feel immediately practical.
- Provide a clean live-preview Conversion Modal in the Playground so users see exactly what will be created before confirming, and preserve Undo (`Ctrl+Z`) to return to the original Conceptual diagram at any time.
- Let Dagre compute fresh clean positions (`pos: null`) for the generated Logical tables so the resulting diagram opens neatly arranged without overlapping Chen coordinates.

**Non-Goals:**
- Reverse conversion (Logical → Conceptual).
- SQL DDL export (scheduled for Phase 3).

## Decisions

### Decision 1: Pure Functional Conversion Engine (`src/logical/converter.ts`)
- **Choice**: `convertConceptualToLogical(ast: ChenAST, options?: ConversionOptions): ConversionResult` returns `{ ast: LogicalAST, summary: ConversionSummary, notes: string[] }`.
- **Rationale**: Being completely pure and side-effect free allows calling it live inside the Conversion Modal whenever the user toggles specialization strategy or derived attributes, AND makes every mapping rule trivially testable via Vitest.

### Decision 2: Cardinality & Participation Mapping
- **Choice**:
  - Parse Chen cardinality strings (`1`, `0..1`, `1..1`, `N`, `M`, `0..N`, `1..N`, `*`, etc.) into max-cardinality (`one` vs `many`).
  - Combine with Chen connection participation (`total` `==` vs `partial` `--`) to produce exact logical cardinalities (`1`, `0..1`, `1..N`, `0..N`).
  - Weak entities connected via an identifying relationship (`isIdentifying` or connecting a weak entity to an owner) receive the owner's PK columns as `PK + FK` (`identifying: true` solid line).

### Decision 3: Heuristic SQL Type Inference
- **Choice**: Inspect normalized lowercase attribute name + key flags:
  - `isKey` / `isWeakKey` containing `cpf`/`cnpj`/`rg`/`email`/`sigla`/`uf`/`placa` → `varchar(...)`; otherwise `int`.
  - Dates/times (`data`, `date`, `nascimento`, `dt_`) → `date`; (`hora`, `time`, `timestamp`, `criado_em`, `atualizado_em`, `datetime`) → `timestamp`.
  - Monetary/decimal (`preco`, `price`, `valor`, `value`, `salario`, `salary`, `total`, `taxa`, `fee`, `peso`, `altura`, `desconto`, `nota`) → `decimal(10,2)`.
  - Counts/integers (`qtd`, `quant`, `qty`, `idade`, `age`, `ano`, `year`, `numero`, `num_`, `estoque`, `stock`, `nivel`, `ordem`, `codigo`, `code`, `id`) → `int`.
  - Booleans (`ativo`, `active`, `is_`, `has_`, `flag`, `habilitado`, `confirmado`, `pago`) → `boolean`.
  - Long text (`descricao`, `description`, `obs`, `observacao`, `biografia`, `bio`, `comentario`, `conteudo`, `texto`, `resumo`, `diagnostico`) → `text`.
  - Email (`email`, `e_mail`) → `varchar(150)`.
  - Default → `varchar(100)`.

### Decision 4: Specialization Strategies
- **`super-and-sub` (default)**: Superclass table + one table per subclass. Each subclass receives the superclass PK as `PK + FK` and an identifying `1..1 -- 0..1` relation to the superclass.
- **`single-table`**: Merge all subclass attributes (nullable) into the superclass table. Add a discriminator column (`tipo_<superclass>` / `<superclass>_type` for disjoint, or `eh_<subclasse>: boolean` / `is_<subclass>: boolean` for overlapping). Remap any relations targeting subclasses onto the superclass table.
- **`table-per-subclass`**: Copy superclass columns into every subclass table. If specialization is `total` and the superclass has no external connections of its own, omit the superclass table; otherwise keep it with `1..1 -- 0..1` relations.

### Decision 5: Playground UX & Undo Safety
- **Choice**: Place a subtle action button `⚡ Gerar Lógico` in the top header next to `#diagram-mode-badge` (hidden when already in Logical mode). Clicking opens `#convert-logical-modal`, showing specialization strategy selector (highlighted when specializations exist), `includeDerived` checkbox, and a live summary breakdown. Confirming calls `recordState()`, sets `editor.value = stringifyLogicalAST(result.ast)`, updates header filename to `modelo-logico.nkm`, and calls `compileDiagram()`.
