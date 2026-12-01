# Specification: Fix Conceptual Inspector Live Editing & Unicode/Quoted Identifiers

## ADDED Requirements

### Requirement: Unicode & Quoted Identifiers in Conceptual DSL
The `chenER` parser and serializer SHALL accept and round-trip Unicode letters (including Portuguese accents) and quoted multi-word names across entities, relationships, specializations, attributes, and connections.

#### Scenario: Parsing accented and spaced names
- **WHEN** a `chenER` diagram defines `entidade Usuário`, `entidade "Item Pedido"`, attribute `descrição`, and `"Item Pedido" -- Pertence : (1,1)`
- **THEN** `parseDSL` parses all identifiers without `ParseError`, `render` produces valid SVG displaying those labels, and `stringifyAST` round-trips cleanly.

### Requirement: Live Multi-Character Editing in Conceptual Properties Inspectors
Typing multiple characters (including accented characters and spaces) in Conceptual Entity, Attribute, Relationship, Specialization, or Connection inspector inputs SHALL continuously update both the DSL code and the live canvas SVG without losing focus or dropping keystrokes.

#### Scenario: Renaming a selected Attribute across multiple keystrokes
- **WHEN** a user selects an attribute on the canvas (or inside an Entity's attribute list) and types `"Descrição Completa"` character by character
- **THEN** every keystroke updates both the DSL code and the SVG label on the canvas, focus remains inside the input, and `selectedId` / `selectedIds` stay synchronized.

#### Scenario: Renaming a selected Entity with accents and spaces
- **WHEN** a user selects an entity and types `"Usuário VIP"` character by character
- **THEN** every keystroke updates the entity name, its connections/specializations, the DSL code (quoted when needed), and the rendered SVG rectangle on the canvas.
