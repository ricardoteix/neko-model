# Design: Visual Composite Attributes & Relationship Attributes Inspector

## Context

In Neko Model:
- `src/types.ts` models composite attributes as `Attribute { isComposite: boolean; children: Attribute[]; ... }`.
- `src/parser.ts` parses `attr composite(child1, child2)` and requires at least one child inside `composite(...)`.
- `src/layout.ts` renders composite children fanned radially around the parent attribute with node IDs `${parentAttrId}_child_${child.id}`.
- `playground/app.ts` uses `findAttributeByNodeId(nodeId)` which already resolves both root attributes (`parentAttr === undefined`) and child attributes (`parentAttr !== undefined`).

## Architectural Decisions

### 1. Safe Composite Serialization (`src/serializer.ts`)
Update `stringifyAttribute`:
```ts
} else if (attr.isComposite && attr.children && attr.children.length > 0) {
  const childNames = attr.children.map(c => formatId(c.id)).join(", ");
  res += ` composite(${childNames})`;
}
```
This guarantees `stringifyAST` never produces unparseable `composite()` syntax even if a transient AST state has empty `children`.

### 2. Unique Child Name Generation Helper (`playground/app.ts`)
Add `nextSubAttributeName(parentAttr: Attribute): string`:
- Generates `sub_1`, `sub_2`, ... avoiding collisions with existing `parentAttr.children.map(c => c.id)`.
- Used both when toggling `Composite` on (creates 1 initial child `sub_1`) and when clicking `+ Add Sub-attribute` or clicking an attribute with the Canvas `⚬ Attribute` tool.

### 3. Canvas Tool `⚬ Attribute` Click on Existing Attributes (`playground/app.ts`)
In the `mousedown` node handler when `activeTool === "attribute"`:
- If clicked node `type === "attribute"`:
  - Resolve `attrInfo = findAttributeByNodeId(id)`.
  - Target composite attribute is `attrInfo.parentAttr || attrInfo.attr` (so clicking either a root attribute OR an existing sub-attribute appends a sub-attribute cleanly!).
  - Call `recordState()`, clear mutually exclusive flags (`isKey`, `isWeakKey`, `isMultivalued`, `isDerived`), set `target.isComposite = true`, push new child `{ id: nextSubAttributeName(target), ... }`, and call `serializeAndSync()`.
- Clicking on `entity`, `weak_entity`, `relationship`, or `identifying_relationship` continues adding a root attribute to that owner.

### 4. Shared Conceptual Attributes Section for Entity & Relationship Inspectors
Extract `renderOwnerAttributesList` + `bindOwnerAttributesEvents` helper in `playground/app.ts`:
- Parameterized by `{ getLiveOwner, allowKeys }` (`allowKeys: true` for Entities, `false` for Relationships).
- Renders each attribute card with:
  - Live-editable attribute name input + Delete button (`✕`).
  - Constraint checkboxes (`PK`, `Partial Key` when `allowKeys`, plus `Multivalued`, `Derived`, `Composite`).
  - When `attr.isComposite` is checked: indented `.composite-subattrs-box` listing each child sub-attribute (live-editable name + `✕` delete) and a `+ Sub-attribute` button.
- Uses live `getLiveOwner()` lookups inside every `input`, `change`, and `click` handler so multi-character typing never drops keystrokes.

### 5. Attribute Inspector (`selectedType === "attribute"`)
- If `attrInfo.parentAttr` exists (a child sub-attribute is selected):
  - Show only **Name** (live-edit updating `${parentNodeId}_child_${newName}`) and **Delete Sub-attribute** (if deleting the last child of `parentAttr`, also sets `parentAttr.isComposite = false`).
- If root attribute is selected:
  - Show **Name**, all 5 checkboxes (`PK` / `Partial Key` when parent is an Entity; `Multivalued`, `Derived`, `Composite`), and when `isComposite` is checked, show the full **Sub-attributes** editor (`input` per child with live-edit, `✕` delete, `+ Add Sub-attribute`).
