## Why

With `(min, max)` look-across notation (`notation minmax` / `notacao minmax`) now serving as the default conceptual notation in Neko Model, all 13 conceptual examples in the interactive **Guide & Examples** catalog (`playground/help-examples.ts`) still use classic Chen notation (`1`/`N` labels and `==` double lines). Loading an example from the guide or the Welcome Modal therefore switches users unexpectedly back to Classic Chen instead of demonstrating the default `(min, max)` workflow.

## What Changes

- Update all 13 conceptual items in `playground/help-examples.ts` (both PT-BR and EN) to explicitly declare `notacao minmax` (PT-BR) / `notation minmax` (EN) in their `chenER` headers.
- Convert every conceptual relationship connection across those examples from classic Chen (`1`/`N`/`M` + `--`/`==`) to explicit look-across `(min, max)` cardinalities (`(0,1)`, `(1,1)`, `(0,N)`, `(1,N)`, `(0,M)`) using single lines (`--`).
- Update the educational `title`, `concept`, and `notation` descriptions of the relationship and participation examples (including `rel-one-to-one`, `rel-one-to-many`, `rel-many-to-many`, `participation-constraints`, `miniworld-marketplace`, and `miniworld-clinic`) so the guide text matches the rendered `(min, max)` diagrams while noting that Classic Chen remains selectable in Canvas Properties.
- Keep all Logical ER guide examples (`logical-blank`, `logical-1n-orders`, `logical-nm-enrollment`) unchanged.
- Extend `src/help-examples.test.ts` to assert that every conceptual guide example in both PT-BR and EN parses with `ast.config.notation === "minmax"` and uses `(min, max)` single-line connections.

## Capabilities

### New Capabilities
- `guide-examples-minmax`: Consistent `(min, max)` look-across conceptual notation across all conceptual Guide & Examples catalog entries (PT-BR and EN) and automated test verification.

### Modified Capabilities
- None (no core engine API or schema requirement changes; purely catalog content and catalog validation tests).

## Impact

- **Modified files**: `playground/help-examples.ts`, `src/help-examples.test.ts`.
- **Welcome Modal**: Because `#welcome-card-rel` loads `rel-one-to-many` from `HELP_ITEMS`, the Welcome Modal's Conceptual 1:N starter card automatically opens in `(min, max)` notation as well.
- **Zero breaking changes**: Existing classic Chen `.nkm` files remain fully supported and switchable via Canvas Properties.
