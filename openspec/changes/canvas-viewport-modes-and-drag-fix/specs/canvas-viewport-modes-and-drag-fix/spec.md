## ADDED Requirements

### Requirement: Matrix-Transformed Drag & Cursor Synchronization
The playground SHALL track element drag deltas using SVG matrix transformation coordinates (`getSVGPoint`) so that dragged elements remain exactly aligned with the mouse cursor regardless of zoom level, pan position, or SVG viewBox dimensions.

#### Scenario: Drag element on canvas
- **WHEN** the user presses and drags an entity, relationship, specialization, or attribute
- **THEN** the visual element SHALL translate by the exact coordinate delta computed in SVG user space
- **THEN** the element SHALL NOT drift or move faster/slower than the pointer cursor

### Requirement: Selectable Canvas Viewport Modes
The playground SHALL support two viewport presentation modes: "Livre 1:1" (Default) and "Auto-ajustar (Fit Inteligente)".

#### Scenario: Display canvas in Livre 1:1 mode
- **WHEN** the canvas viewport mode is set to "Livre 1:1"
- **THEN** the interactive SVG coordinate space SHALL map 1 SVG unit to 1 screen pixel at 100% zoom
- **THEN** adding a single entity SHALL NOT cause the canvas to auto-zoom or magnify beyond 100%
- **THEN** the entity SHALL render at its natural 140x60 dimensions matching the 20px grid

#### Scenario: Display canvas in Auto-ajustar (Fit) mode
- **WHEN** the canvas viewport mode is set to "Auto-ajustar"
- **THEN** large diagrams extending beyond container bounds SHALL scale down to fit comfortably
- **THEN** small diagrams or single entities SHALL have their scale factor clamped to a maximum of 1.0x (100%) so they are never enlarged beyond their natural size

### Requirement: Viewport Mode Persistence
The selected canvas viewport mode SHALL be persisted in `localStorage` (`neko_model_canvas_mode`) and restored upon page reload.

#### Scenario: Restore viewport mode on startup
- **WHEN** the application loads
- **THEN** the stored viewport mode preference SHALL be read from `localStorage` (defaulting to "free") and applied to the canvas and `#canvas-mode-select`
