## ADDED Requirements

### Requirement: Welcome Modal on Startup
The playground SHALL display a welcome modal dialog (`#welcome-modal`) upon page load offering quick-start choices, unless the user has opted out via persistent preference.

#### Scenario: Display welcome modal on first or un-skipped visit
- **WHEN** the user opens the application and `localStorage.getItem("neko_model_skip_welcome")` is not `"true"`
- **THEN** the system SHALL display the `#welcome-modal` dialog presenting quick-start starter templates

#### Scenario: Suppress welcome modal when opted out
- **WHEN** the user opens the application and `localStorage.getItem("neko_model_skip_welcome")` is `"true"`
- **THEN** the system SHALL NOT display the `#welcome-modal` and SHALL initialize with the minimal starter header

### Requirement: Quick-Start Starter Options
The welcome modal SHALL offer four distinct starter options: Blank Canvas, Basic Entity, 1:N Relationship, and Explore More in Guide.

#### Scenario: Select Blank Canvas
- **WHEN** the user clicks the "Em Branco" (Blank Canvas) card
- **THEN** the editor SHALL be loaded with the minimal valid DSL header, the diagram visualizer updated, and the modal closed

#### Scenario: Select Basic Entity template
- **WHEN** the user clicks the "Entidade Básica" (Basic Entity) card
- **THEN** the editor SHALL be loaded with a single-entity template with primary key, the diagram visualizer updated, and the modal closed

#### Scenario: Select 1:N Relationship template
- **WHEN** the user clicks the "Relacionamento 1:N" card
- **THEN** the editor SHALL be loaded with a two-entity 1:N relationship model, the diagram visualizer updated, and the modal closed

#### Scenario: Select Explore More in Guide
- **WHEN** the user clicks the "Mais Exemplos & Conceitos" card
- **THEN** the `#welcome-modal` SHALL close and the `#help-drawer` SHALL immediately open

### Requirement: Persistence and Dismissal
The system SHALL allow users to suppress future welcome modal prompts and dismiss the modal cleanly.

#### Scenario: User opts out with checkbox
- **WHEN** the user checks "Não mostrar ao iniciar" and confirms or dismisses the modal
- **THEN** `localStorage` SHALL record `neko_model_skip_welcome: "true"`
- **THEN** subsequent page reloads SHALL NOT show the welcome modal
