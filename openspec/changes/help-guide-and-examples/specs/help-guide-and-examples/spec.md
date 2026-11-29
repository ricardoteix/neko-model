## ADDED Requirements

### Requirement: Non-Blocking Help Drawer
The playground SHALL provide a toggleable, non-blocking side panel (`#help-drawer`) that displays conceptual Peter Chen ER documentation and loadable examples without disabling user interactions with the editor or canvas.

#### Scenario: Open help drawer
- **WHEN** the user clicks the `#btn-help` button in the header toolbar
- **THEN** the `#help-drawer` SHALL open on the side of the screen without dimming or blocking interactions on the code editor or diagram canvas

#### Scenario: Close help drawer
- **WHEN** the user clicks the drawer close button or presses the Escape key
- **THEN** the `#help-drawer` SHALL close smoothly

### Requirement: Conceptual ER Guide and Examples Catalog
The system SHALL provide an organized catalog of Peter Chen ER concepts and executable code examples covering entities, attributes, relationships, cardinalities, participations, specializations, and miniworlds.

#### Scenario: Categorized browsing
- **WHEN** the help drawer is opened
- **THEN** the system SHALL display searchable or categorized sections for: Entities & Attributes, Relationships, Cardinality & Participation, Specialization, and Complete Miniworlds

#### Scenario: Bilingual concept rendering
- **WHEN** the user toggles the UI language between PT-BR and EN-US
- **THEN** all titles, explanations, concept summaries, and example DSL code snippets SHALL automatically update to the selected language

### Requirement: Safe One-Click Example Loading
The system SHALL allow users to load any example from the help drawer directly into the active editor, with a confirmation guard against accidental data loss and session-level preference persistence.

#### Scenario: Loading example when editor contains code
- **WHEN** the user clicks "Carregar Exemplo" (or "Load Example") on an item and the editor contains code (including the initial starter diagram)
- **THEN** the system SHALL display the confirmation modal before overwriting the editor unless the user has opted into "Não perguntar novamente nesta sessão"
- **THEN** if confirmed, the editor content SHALL be replaced with the example code and the canvas immediately recompiled and rendered
- **THEN** if cancelled, the editor content SHALL remain untouched

#### Scenario: Loading example into completely empty editor
- **WHEN** the user clicks "Carregar Exemplo" and the editor is completely empty
- **THEN** the system SHALL immediately load the example into the editor and recompile the diagram without prompting confirmation

#### Scenario: Skip confirmation via session preference
- **WHEN** the user has previously confirmed replacement with the "Não perguntar novamente nesta sessão" option checked
- **THEN** subsequent example loads in the same session SHALL replace the editor content immediately without showing the modal
