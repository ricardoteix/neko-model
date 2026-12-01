# Design: Fix Conceptual Inspector Live Editing & Unicode/Quoted Identifiers

## Context

In `playground/app.ts`, `serializeAndSync(true)` serializes `parsedAST`, writes to CodeMirror, and calls `compileDiagram(true)`, which re-parses the DSL and replaces `parsedAST` with a fresh AST instance while keeping the active inspector DOM mounted so keyboard focus is not lost.

Both the Sticky Note inspector (`getLiveNote()`) and Logical Inspector (`liveAst()`) already re-query the live `parsedAST` on every input event. The older Conceptual inspectors did not.

Meanwhile, `src/parser.ts` only lexed ASCII `[a-zA-Z0-9_-]`, causing any Portuguese accented letter (`ç`, `á`, `é`, `ã`, `ó`) or space in a visual rename to throw `ParseError` after updating the code panel.

## Decisions

### 1. Unicode + Quoted Identifiers (`src/parser.ts` & `src/serializer.ts`)
- **Lexer (`src/parser.ts`)**:
  - Replace `/[a-zA-Z_]/` with `/[\p{L}_]/u` and `/[a-zA-Z0-9_-]/` with `/[\p{L}\p{N}_-]/u`.
  - Keyword matching continues against exact lowercase/English/PT-BR keywords (`entidade`, `relacionamento`, `notacao`, `notação`, etc.).
- **Parser (`src/parser.ts`)**:
  - Add `private matchName(): Token` accepting `IDENTIFIER` or non-empty `STRING`.
  - Use `this.matchName()` for Entity ID, Relationship ID, Specialization ID / `superclass` / `subclasses`, Attribute ID / composite child IDs, and Connection `from` / `to`.
- **Serializer (`src/serializer.ts`)**:
  - Add `formatId(id: string): string`: returns raw `id` when `/^[\p{L}_][\p{L}\p{N}_-]*$/u.test(id)` and not a DSL keyword; otherwise wraps in double quotes (`"..."`) with escaped internal quotes.
  - Also escape HTML attributes in inspector inputs (`escapeAttr`) so quotes inside names never break DOM markup.

### 2. Live AST Accessors in Conceptual Inspectors (`playground/app.ts`)
For each Conceptual inspector branch:
- **Entity**: `let currentEntityId = selectedId; const getLiveEntity = () => parsedAST?.entities?.find(...)`. On rename: update `liveEnt.id`, connections, specializations, `selectedIds` (`delete(oldId); add(newId)`), `currentEntityId`, and `selectedId`. Same live lookup for `.attr-name-input`, checkboxes, add attribute, delete attribute, and delete entity.
- **Relationship**: `let currentRelId = selectedId; const getLiveRel = () => parsedAST?.relationships?.find(...)`.
- **Specialization**: `let currentSpecId = selectedId; const getLiveSpec = () => parsedAST?.specializations?.find(...)`.
- **Attribute**: `let currentAttrNodeId = selectedId; const getLiveAttrInfo = () => findAttributeByNodeId(currentAttrNodeId)`. On rename: construct next qualified ID using `_child_` when `liveInfo.parentAttr` is set, else `_attr_`, and sync `selectedIds`, `currentAttrNodeId`, and `selectedId`.
- **Connection**: `const edgeFrom = selectedEdge.from; const edgeTo = selectedEdge.to; const getLiveConn = () => parsedAST?.connections?.find(...)`.
- **Undo grouping**: Track `let recorded = false` per text input, call `recordState()` once on first keystroke, and reset on `blur`.
