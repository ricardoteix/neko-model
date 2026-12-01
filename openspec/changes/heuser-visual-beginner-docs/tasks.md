## 1. Asset Generation Script

- [x] 1.1 Create `scripts/generate-docs-assets.mjs` containing the 13 curated "Empresa Neko" mini-world diagrams (11 Heuser conceptual + 1 Chen comparison + 1 real Logical ER converted from the full mini-world), validating zero conceptual linter issues and exporting 2x PNGs to `docs/assets/` via Neko Model's `#/convert` renderer.
- [x] 1.2 Run `node scripts/generate-docs-assets.mjs` to generate all 13 PNG files in `docs/assets/` and capture the verified Base64URL Playground links and generated PostgreSQL SQL DDL.
- [x] 1.3 Visually inspect generated PNG assets with `read_file` to verify zero overlapping text, clean spacing, and crisp readability; tune manual coordinates/offsets if any diagram looks crowded and regenerate.

## 2. Visual Documentation in `/docs`

- [x] 2.1 Write `docs/guia-modelagem-heuser.md` — single-page visual beginner's handbook covering all chapters (Introduction → Entities & Attributes → Relationships & Look-Across `(min, max)` → Weak Entity & Partial Key → Specializations `(t, e)` & `(p, c)` → Notes → Heuser vs. Chen & Linter → Complete Mini-World → Logical ER → PostgreSQL SQL DDL), embedding all 13 PNGs, mouse steps, DSL code, common beginner pitfalls, and Playground deep-links.
- [x] 2.2 Write `docs/cola-rapida-heuser.md` — concise 1-page Heuser cheat sheet mapping visual symbols, meaning, mouse workflow, and DSL syntax.
- [x] 2.3 Write `docs/README.md` as the clean landing index for `/docs`.

## 3. Root README Integration & Verification

- [x] 3.1 Add links to the visual Heuser beginner handbook and cheat sheet in `README.md` and `README_en.md`.
- [x] 3.2 Verify all local image/doc links resolve, run `npm test`, and confirm OpenSpec tasks are complete.
