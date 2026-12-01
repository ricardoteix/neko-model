## ADDED Requirements

### Requirement: All Conceptual Guide Examples Use `minmax` Notation
Every conceptual (`chenER`) item in `playground/help-examples.ts` SHALL declare `notacao minmax` (PT-BR) or `notation minmax` (EN) and represent all relationship connections with explicit look-across `(min, max)` cardinalities on single lines (`--`).

#### Scenario: Loading any conceptual example from Guide & Examples
- **WHEN** a user loads any conceptual example (`blank-canvas`, `strong-entity`, `attribute-types`, `weak-entity`, `rel-one-to-one`, `rel-one-to-many`, `rel-many-to-many`, `rel-attributes`, `participation-constraints`, `specialization-disjoint`, `specialization-overlapping`, `miniworld-marketplace`, or `miniworld-clinic`) in PT-BR or EN
- **THEN** the parsed AST has `ast.config.notation === "minmax"`, every relationship connection uses `--` (`participation === "partial"`) with a valid `(min, max)` cardinality label, and Canvas Properties shows `minmax` active.

#### Scenario: Loading the Welcome Modal 1:N Conceptual starter
- **WHEN** a user clicks the Conceptual 1:N example card on the Welcome Modal (`#welcome-card-rel`)
- **THEN** the loaded diagram uses `minmax` notation with `(1,1)` and `(0,N)` look-across cardinalities.

### Requirement: Educational Copy Matches `(min, max)` Notation
The `title`, `concept`, `notation`, and inline DSL comments of relationship and participation guide items SHALL accurately describe `(min, max)` look-across notation in both PT-BR and EN.

#### Scenario: Inspecting the Participation Constraints guide card
- **WHEN** a user views the `participation-constraints` item in the Help & Examples drawer in PT-BR or EN
- **THEN** the card explains mandatory (`1`) vs optional (`0`) minimum cardinality in `(1,1)` and `(0,N)`, matching the rendered single-line diagram, while noting that Classic Chen (`==` / `--`) remains selectable in Canvas Properties.

### Requirement: Logical Guide Examples Remain Unchanged
Logical ER items (`logical-blank`, `logical-1n-orders`, `logical-nm-enrollment`) SHALL continue using `logicalER` / `modeloLogico` with `both` notation.

#### Scenario: Validating Logical items in the guide catalog
- **WHEN** `src/help-examples.test.ts` validates all `HELP_ITEMS`
- **THEN** all Logical examples continue to parse, lay out, and render cleanly without modification.
