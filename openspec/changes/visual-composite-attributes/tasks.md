# Tasks: Visual Composite Attributes & Relationship Attributes Inspector

## 1. Serializer Guard, i18n & Styles
- [x] 1.1 Guard `stringifyAttribute` in `src/serializer.ts` so `composite(...)` is only emitted when `attr.children.length > 0`.
- [x] 1.2 Add PT-BR and EN translation keys in `playground/i18n.ts` (`composite`, `subAttributes`, `addSubAttribute`, `deleteSubAttribute`, `subAttrPlaceholder`).
- [x] 1.3 Add compact sub-attributes box styles in `playground/style.css`.

## 2. Canvas Tool & Inspector UI (`playground/app.ts`)
- [x] 2.1 Update the Canvas `⚬ Attribute` tool click handler so clicking a root attribute converts it to composite and adds 1 sub-attribute (and clicking a child sub-attribute adds a sibling).
- [x] 2.2 Extract a shared attributes list renderer/binder for both **Entity** (with PK/WeakKey/Multivalued/Derived/Composite + inline sub-attributes) and **Relationship** (with Multivalued/Derived/Composite + inline sub-attributes + `+ Add Attribute`).
- [x] 2.3 Update the **Attribute** Inspector to support toggling **Composite** (creating 1 initial `sub_1` child), live-editing/adding/deleting sub-attributes, auto-unchecking Composite when the last child is removed, and showing a simplified Name + Delete inspector for child sub-attributes.

## 3. Tests & Verification
- [x] 3.1 Add serializer unit test in `src/serializer.test.ts` verifying safe handling of empty `isComposite` children and round-tripping composite attributes with Unicode/spaced child names.
- [x] 3.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 3.3 Verify in Chrome CDP: clicking an attribute with the Attribute tool creates a composite child, toggling Composite in Attribute/Entity/Relationship inspectors creates `sub_1`, live-renaming sub-attributes updates DSL & canvas SVG, and removing the last child reverts to a simple attribute.
