# Proposal: Fix Conceptual Inspector Live Editing & Unicode/Quoted Identifiers

## Why

Two interacting bugs currently break editing Conceptual (`chenER`) diagrams via the Properties Inspector:
1. **Stale AST Closures**: All Conceptual inspectors (Entity, Attribute, Relationship, Specialization, Connection) capture object references (`ent`, `attr`, `rel`, `spec`, `conn`) from `parsedAST` at render time. On the first keystroke, `serializeAndSync(true)` re-parses the DSL into a brand new `parsedAST` while skipping inspector re-render to preserve input focus—causing every subsequent keystroke (and subsequent checkbox click) to mutate the discarded AST and have zero effect on either the DSL or the canvas.
2. **ASCII-Only Lexer**: `src/parser.ts` restricts identifiers to `/[a-zA-Z0-9_-]/`. Typing Portuguese accented characters (e.g., `Usuário`, `Descrição`, `Endereço`) or multi-word names with spaces (e.g., `Item Pedido`) serializes into the code editor but triggers a `ParseError`, freezing the canvas on the previous SVG.

## What Changes

1. **Unicode & Quoted Identifiers in `chenER` Parser & Serializer**:
   - Update `src/parser.ts` lexer to accept Unicode letters and digits (`/[\p{L}_]/u`, `/[\p{L}\p{N}_-]/u`) and allow quoted `STRING` tokens wherever entity, relationship, specialization, attribute, or connection endpoint names appear.
   - Update `src/serializer.ts` with `formatId()` to automatically quote identifiers containing spaces, punctuation, or reserved keywords so round-trip serialization never produces syntax errors.
   - Update `playground/neko-lang.ts` tokenizer to recognize Unicode words.
2. **Live AST Lookup Across All Conceptual Inspectors (`playground/app.ts`)**:
   - Replace stale captured references in Entity, Relationship, Specialization, Attribute, and Connection inspectors with live lookups (`getLiveEntity()`, `getLiveRel()`, `getLiveSpec()`, `getLiveAttrInfo()`, `getLiveConn()`).
   - Keep `selectedId` and `selectedIds` synchronized on rename (including preserving `_child_` vs `_attr_` prefixes on composite child attributes).
   - Record undo history once per typing session (reset on `blur`) instead of pushing an undo entry on every keystroke.
3. **Tests & End-to-End Verification**:
   - Add unit tests in `src/parser.test.ts` and `src/serializer.test.ts` for Portuguese accented identifiers and quoted multi-word identifiers across entities, attributes, relationships, specializations, and connections.
   - Verify live multi-character typing (with accents and spaces) in Entity and Attribute inspectors via Chrome CDP.

## Capabilities

### New Capabilities
- `conceptual-unicode-and-live-inspector`: Unicode + quoted identifier support in `chenER` DSL and live AST lookup across all Conceptual Properties Inspectors.

### Modified Capabilities
- Conceptual DSL parser & serializer (`src/parser.ts`, `src/serializer.ts`).
- Conceptual Properties Inspector (`playground/app.ts`).

## Impact

- **Modified files**: `src/parser.ts`, `src/serializer.ts`, `playground/app.ts`, `playground/neko-lang.ts`, `src/parser.test.ts`, `src/serializer.test.ts`.
- **Zero breaking changes**: Existing ASCII `chenER` files continue parsing identically; accented and spaced names now work seamlessly in both code and visual editors.
