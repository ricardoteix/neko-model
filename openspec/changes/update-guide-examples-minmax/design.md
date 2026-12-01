## Context

`playground/help-examples.ts` defines `HELP_ITEMS`, a bilingual (`pt-br` / `en`) catalog of 16 modeling examples:
- **13 Conceptual (`chenER`) examples** across 5 categories: `entities` (4), `relationships` (4), `participation` (1), `specialization` (2), `miniworlds` (2).
- **3 Logical (`logicalER` / `modeloLogico`) examples** in category `logical`.

Now that `notation minmax` (PT-BR: `notacao minmax`) is the default conceptual notation in the Playground, all 13 conceptual examples should reflect `(min, max)` look-across (brModelo) notation consistently.

## Goals / Non-Goals

**Goals:**
- Update all 13 conceptual `HELP_ITEMS` entries (both PT-BR and EN) to declare `notacao minmax` / `notation minmax`.
- Convert every conceptual relationship connection accurately using look-across `(min, max)` semantics (single line `--`, minimum on opposite endpoint for binary relationships).
- Keep educational titles, concepts, comments, and notation hints accurate to the rendered `(min, max)` examples.
- Enforce compliance via automated assertions in `src/help-examples.test.ts`.

**Non-Goals:**
- Do not modify Logical ER examples (`logical-blank`, `logical-1n-orders`, `logical-nm-enrollment`).
- Do not modify `DEFAULT_DIAGRAM_PT` / `DEFAULT_DIAGRAM_EN` in `playground/i18n.ts` or core engine behavior.

## Decisions

### 1. Exact Look-Across Mapping Per Conceptual Example
Applying the exact look-across correspondence (`convertConceptualNotation` semantics) across all 13 conceptual items:

| Item ID | Old Chen Connections | New `(min, max)` Look-Across Connections |
| :--- | :--- | :--- |
| `blank-canvas` | *(none)* | Add `notacao minmax` / `notation minmax` |
| `strong-entity` | *(none)* | Add `notacao minmax` / `notation minmax` |
| `attribute-types` | *(none)* | Add `notacao minmax` / `notation minmax` |
| `weak-entity` | `Funcionario -- Possui : 1` / `Possui == Dependente : N` | `Funcionario -- Possui : (1,1)` / `Possui -- Dependente : (0,N)` |
| `rel-one-to-one` | `Cidadao -- Possui : 1` / `Possui == Passaporte : 1` | `Cidadao -- Possui : (1,1)` / `Possui -- Passaporte : (0,1)` |
| `rel-one-to-many` | `Departamento -- LotadoEm : 1` / `LotadoEm == Colaborador : N` | `Departamento -- LotadoEm : (1,1)` / `LotadoEm -- Colaborador : (0,N)` |
| `rel-many-to-many` | `Aluno -- Cursa : N` / `Cursa -- Disciplina : M` | `Aluno -- Cursa : (0,N)` / `Cursa -- Disciplina : (0,M)` |
| `rel-attributes` | `Aluno -- Cursa : N` / `Cursa -- Disciplina : M` | `Aluno -- Cursa : (0,N)` / `Cursa -- Disciplina : (0,M)` |
| `participation-constraints` | `Cliente -- Realiza : 1` / `Realiza == Pedido : N` | `Cliente -- Realiza : (1,1)` / `Realiza -- Pedido : (0,N)` |
| `specialization-disjoint` | *(none)* | Add `notacao minmax` / `notation minmax` |
| `specialization-overlapping` | *(none)* | Add `notacao minmax` / `notation minmax` |
| `miniworld-marketplace` | `Pessoa == AtuaEm : N` / `AtuaEm -- Departamento : 1`<br>`Produto == PertenceA : N` / `PertenceA -- Categoria : 1`<br>`Departamento -- Vende : 1` / `Vende == Produto : N` | `Pessoa -- AtuaEm : (0,N)` / `AtuaEm -- Departamento : (1,1)`<br>`Produto -- PertenceA : (0,N)` / `PertenceA -- Categoria : (1,1)`<br>`Departamento -- Vende : (1,1)` / `Vende -- Produto : (0,N)` |
| `miniworld-clinic` | `Paciente -- Consulta : N` / `Consulta -- Medico : M` | `Paciente -- Consulta : (0,N)` / `Consulta -- Medico : (0,M)` |

*(English versions mirror the exact same look-across cardinalities and header `notation minmax`.)*

### 2. Updating the `participation-constraints` Educational Card
Because `minmax` uses minimum cardinality `1` (mandatory/total) vs `0` (optional/partial) instead of double lines `==`, the `participation-constraints` card title, concept, notation hint, and DSL comment will teach `(1,1)` vs `(0,N)` participation directly—while noting that Classic Chen (`==` / `--`) remains available via Canvas Properties.

### 3. Automated Catalog Guardrail (`src/help-examples.test.ts`)
In addition to parsing, laying out, and rendering every PT-BR and EN example, `src/help-examples.test.ts` will verify that every conceptual example:
- Parses with `ast.config.notation === "minmax"`.
- Uses `(min, max)` cardinalities (`parseMinMaxCardinality(conn.cardinality) !== null`) and `participation === "partial"` (`--`) on every relationship connection.

## Risks / Trade-offs

- **Risk:** Users searching the guide for `"=="` or `"linha dupla"` might expect to find participation constraints → **Mitigation:** Keep a brief parenthetical mention in the `participation-constraints` concept text referencing that Classic Chen (`==` / `--`) is still selectable in Canvas Properties.
- **Risk:** PT-BR and EN code blocks drifting out of parity → **Mitigation:** Update every item in lockstep and enforce `ast.config.notation === "minmax"` + valid `(min, max)` relationship connections on both languages in `src/help-examples.test.ts`.
