## ADDED Requirements

### Requirement: Clean Header and Hamburger Menu Navigation
The playground header SHALL display a clean, uncluttered bar containing a Hamburger Menu trigger (`#btn-menu`), branding, active document name, primary export dropdown, and help guide button, moving secondary file actions and settings into the hamburger dropdown menu (`#hamburger-menu`).

#### Scenario: Open and close hamburger menu
- **WHEN** the user clicks `#btn-menu`
- **THEN** the `#hamburger-menu` dropdown SHALL become visible
- **WHEN** the user clicks outside or presses `Escape`
- **THEN** the `#hamburger-menu` dropdown SHALL close

#### Scenario: Access file actions from hamburger menu
- **WHEN** the user opens `#hamburger-menu`
- **THEN** options for "Novo", "Abrir .nkm", "Exportar .nkm", and "Copiar Código" SHALL be accessible and execute their respective operations

### Requirement: Inline Preferences Submenu and Grid Customization
The hamburger menu SHALL include a Preferences section allowing users to configure theme, language, attribute spacing, and custom grid colors with immediate visual feedback.

#### Scenario: Customize grid color with color picker and presets
- **WHEN** the user picks a color from `#input-grid-color` or clicks a preset swatch
- **THEN** the CSS custom property `--grid-line-color` SHALL update immediately to the selected color
- **THEN** the preference SHALL be stored in `localStorage`
- **WHEN** the user clicks "Restaurar Padrão" (Reset)
- **THEN** the custom grid color override SHALL be cleared and revert to the active theme's default

### Requirement: User Preferences Persistence
The application SHALL persist user preferences in `localStorage` and restore them when the playground loads.

#### Scenario: Hydrate preferences on page load
- **WHEN** the user loads the application
- **THEN** stored values for theme, language, attribute spacing, and grid color SHALL be read from `localStorage` and applied to the UI and canvas

### Requirement: About Modal
The application SHALL provide an About modal dialog (`#about-modal`) with project information, version, Chen notation overview, and links.

#### Scenario: Open and dismiss About modal
- **WHEN** the user clicks "Sobre o Neko Model" in `#hamburger-menu`
- **THEN** the `#about-modal` SHALL open and `#hamburger-menu` SHALL close
- **WHEN** the user clicks the close button, clicks the backdrop overlay, or presses `Escape`
- **THEN** the `#about-modal` SHALL close cleanly
