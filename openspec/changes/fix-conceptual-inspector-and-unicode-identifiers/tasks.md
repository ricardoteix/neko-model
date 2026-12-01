# Tasks: Fix Conceptual Inspector Live Editing & Unicode/Quoted Identifiers

## 1. Core `chenER` Unicode & Quoted Identifier Support
- [x] 1.1 Update `src/parser.ts` lexer to support Unicode letters/digits (`\p{L}`, `\p{N}`) and add `matchName()` accepting `IDENTIFIER` or `STRING` across entities, relationships, specializations, attributes, composite children, and connections.
- [x] 1.2 Update `src/serializer.ts` with `formatId()` to quote identifiers containing spaces, punctuation, or reserved keywords.
- [x] 1.3 Update `playground/neko-lang.ts` word matching to support Unicode identifiers.

## 2. Live AST Lookups in Conceptual Properties Inspectors
- [x] 2.1 Refactor Entity, Relationship, Specialization, Attribute, and Connection inspectors in `playground/app.ts` to query live `parsedAST` on every event, sync `selectedId` and `selectedIds` (preserving `_child_` vs `_attr_`), escape input `value` attributes, and group undo snapshots per typing session.

## 3. Tests & Verification
- [x] 3.1 Add unit tests in `src/parser.test.ts` and `src/serializer.test.ts` for accented Portuguese identifiers and quoted multi-word identifiers.
- [x] 3.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 3.3 Verify live character-by-character typing (with accents & spaces) in Attribute and Entity inspectors via Chrome CDP.
