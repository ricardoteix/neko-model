# Proposal: Visual Composite Attributes & Relationship Attributes Inspector

## Why

Although the `chenER` DSL engine (`parser.ts`, `serializer.ts`, `layout.ts`, `renderer.ts`, `converter.ts`) already supports composite attributes (`address composite(street, city)`) and relationship attributes, the Playground UI currently offers no visual way to create or edit composite attributes:
- Clicking an existing attribute with the **Attribute (`⚬`)** tool is ignored.
- The **Attribute** and **Entity** Properties Inspectors only expose `Primary Key`, `Partial Key`, `Multivalued`, and `Derived`—omitting `Composite` and sub-attribute management.
- The **Relationship** Properties Inspector does not list or allow managing relationship attributes at all.

## What Changes

1. **Canvas Tool Support for Composite Attributes (`⚬ Attribute`)**:
   - Clicking a root-level attribute on the canvas with the **Attribute** tool converts it to a composite attribute (`isComposite = true`, clearing mutually exclusive flags) and appends 1 new sub-attribute (`sub_1`, `sub_2`, ...).
   - Clicking an existing child sub-attribute with the **Attribute** tool appends a sibling sub-attribute to its parent composite attribute.
2. **Attribute Properties Inspector (`playground/app.ts`)**:
   - For root-level attributes: add the **Composite / Composto** checkbox (mutually exclusive with Key/WeakKey/Multivalued/Derived). Checking it on an attribute with no children automatically creates 1 initial sub-attribute (`sub_1`). When checked, display an editable **Sub-attributes** list with live renaming, a **`+ Add Sub-attribute`** button, and per-item delete (`✕`) buttons (removing the last child automatically sets `isComposite = false`).
   - For child sub-attributes: display only Name (live-editing) and Delete Sub-attribute (no nested composite or PK checkboxes).
3. **Shared Conceptual Attributes List for Both Entity & Relationship Inspectors**:
   - Extract a reusable helper rendering the attribute list inside both the **Entity** inspector (PK, Partial Key, Multivalued, Derived, Composite + inline sub-attributes) and the **Relationship** inspector (Multivalued, Derived, Composite + inline sub-attributes + **`+ Add Attribute`** button), always using live `parsedAST` lookups.
4. **Serializer Safety Guard**:
   - Guard `stringifyAttribute` in `src/serializer.ts` so `composite(...)` is only emitted when `attr.children.length > 0`, preventing invalid empty `composite()` DSL output.

## Capabilities

### New Capabilities
- `visual-composite-attributes`: End-to-end visual creation and editing of composite attributes via both the Canvas Attribute tool and the Attribute/Entity/Relationship Properties Inspectors, plus relationship attribute management in the Relationship Inspector.

### Modified Capabilities
- Conceptual Properties Inspectors (`playground/app.ts`), `src/serializer.ts`, `playground/i18n.ts`, `playground/style.css`.

## Impact

- **Modified files**: `src/serializer.ts`, `playground/app.ts`, `playground/i18n.ts`, `playground/style.css`, `src/serializer.test.ts`.
- **Zero breaking changes**: Fully compatible with existing DSL syntax, Unicode/quoted identifiers, manual layout, and Conceptual → Logical conversion (which flattens composite attributes into columns).
