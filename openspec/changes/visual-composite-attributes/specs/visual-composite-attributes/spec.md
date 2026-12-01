# Specification: Visual Composite Attributes & Relationship Attributes Inspector

## ADDED Requirements

### Requirement: Creating Composite Attributes via Canvas Attribute Tool
Clicking an existing Conceptual attribute with the **Attribute (`⚬`)** tool SHALL turn it into a composite attribute and append a sub-attribute.

#### Scenario: Clicking a root attribute with the Attribute tool
- **WHEN** the user activates the **Attribute** tool and clicks an existing root attribute on an Entity or Relationship
- **THEN** the attribute becomes composite (`isComposite = true`, clearing PK/WeakKey/Multivalued/Derived), gains a new child sub-attribute (e.g., `sub_1`), and renders the child oval connected to the parent attribute.

#### Scenario: Clicking a child sub-attribute with the Attribute tool
- **WHEN** the user activates the **Attribute** tool and clicks an existing child sub-attribute
- **THEN** a new sibling sub-attribute is appended to its parent composite attribute.

### Requirement: Composite Attribute Editing in Attribute Inspector
Selecting a root attribute SHALL allow toggling **Composite** and adding, renaming, or removing sub-attributes live.

#### Scenario: Enabling Composite creates 1 initial sub-attribute
- **WHEN** the user checks **Composite / Composto** on a simple root attribute
- **THEN** the attribute clears mutually exclusive flags, creates 1 initial sub-attribute (`sub_1`), serializes `composite(sub_1)` in the DSL, and displays the sub-attributes editor list.

#### Scenario: Renaming, adding, and deleting sub-attributes live
- **WHEN** the user types a new name (including Portuguese accents or spaces) into a sub-attribute input, clicks **+ Add Sub-attribute**, or deletes a sub-attribute with `✕`
- **THEN** both the DSL (`composite(...)`) and canvas SVG update immediately without losing focus; deleting the last sub-attribute automatically unchecks **Composite** (`isComposite = false`).

#### Scenario: Inspecting a child sub-attribute directly
- **WHEN** the user selects a child sub-attribute oval on the canvas
- **THEN** the Properties Inspector displays only its Name input (live-editing) and Delete button without PK or nested Composite checkboxes.

### Requirement: Entity & Relationship Inspectors Manage Attributes Including Composites
Both the Entity Inspector and Relationship Inspector SHALL display and manage their owner's attributes, including composite attributes and their sub-attributes.

#### Scenario: Adding and editing attributes in Relationship Inspector
- **WHEN** the user selects a Relationship on the canvas
- **THEN** the Properties Inspector displays its attributes list with **`+ Add Attribute`**, `Multivalued`/`Derived`/`Composite` toggles, and inline sub-attribute editing.
