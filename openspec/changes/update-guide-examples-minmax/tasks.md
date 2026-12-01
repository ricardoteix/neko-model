## 1. Update Conceptual Examples in Guide Catalog (`playground/help-examples.ts`)

- [x] 1.1 Add `notacao minmax` (PT-BR) and `notation minmax` (EN) to the `chenER` headers of all 4 `entities` items (`blank-canvas`, `strong-entity`, `attribute-types`, `weak-entity`) and convert `weak-entity` connections to look-across `(1,1)` / `(0,N)` on single lines (`--`).
- [x] 1.2 Update all 4 `relationships` items (`rel-one-to-one`, `rel-one-to-many`, `rel-many-to-many`, `rel-attributes`) in PT-BR and EN with `notacao minmax` / `notation minmax`, look-across `(min, max)` connections (`(1,1)`/`(0,1)`, `(1,1)`/`(0,N)`, `(0,N)`/`(0,M)`), and matching `notation` descriptions.
- [x] 1.3 Update `participation-constraints` in PT-BR and EN to `notacao minmax` / `notation minmax` with `(1,1)` and `(0,N)` single-line connections, updating `title`, `concept`, `notation`, and inline DSL comments to explain mandatory (`1`) vs optional (`0`) minimum cardinality (mentioning Classic Chen `==`/`--` remains selectable in Canvas Properties).
- [x] 1.4 Add `notacao minmax` / `notation minmax` to both `specialization` items (`specialization-disjoint`, `specialization-overlapping`).
- [x] 1.5 Update both `miniworlds` items (`miniworld-marketplace`, `miniworld-clinic`) in PT-BR and EN to `notacao minmax` / `notation minmax` with look-across `(min, max)` single-line connections and aligned descriptions.

## 2. Automated Validation & Build Verification

- [x] 2.1 Update `src/help-examples.test.ts` to assert that every conceptual `HELP_ITEMS` entry (both PT-BR and EN) parses with `ast.config.notation === "minmax"` and uses valid `(min, max)` single-line relationship connections.
- [x] 2.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build` to verify zero regressions across all conceptual and logical examples.
