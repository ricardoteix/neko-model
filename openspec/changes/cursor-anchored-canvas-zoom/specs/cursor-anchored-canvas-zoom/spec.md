# Specification: Cursor-Anchored Canvas Zoom & Zoom Indicator

## ADDED Requirements

### Requirement: Cursor-Anchored Scroll Zoom
Scrolling the mouse wheel over the interactive canvas SHALL zoom linearly (`±0.08`) while keeping the diagram point directly beneath the cursor fixed at the same screen position.

#### Scenario: Zoom in over a diagram element
- **WHEN** the user places the mouse cursor over a specific point on a diagram node and scrolls up
- **THEN** `currentZoom` increases by `0.08` (up to `2.5`) and `panX`/`panY` adjust so the same diagram world coordinate remains directly beneath the mouse cursor.

#### Scenario: Zoom out over a diagram element
- **WHEN** the user places the mouse cursor over a point on the canvas and scrolls down
- **THEN** `currentZoom` decreases by `0.08` (down to `0.2`) and `panX`/`panY` adjust so the same world coordinate remains beneath the cursor.

#### Scenario: No drift at zoom boundaries
- **WHEN** `currentZoom` is already at `0.2` (scrolling down) or `2.5` (scrolling up)
- **THEN** `panX` and `panY` remain unchanged.

#### Scenario: Accuracy in both viewport modes
- **WHEN** the user zooms via mouse wheel in either `free` (Livre 1:1) or `autofit` (Auto-ajustar) mode
- **THEN** the pivot coordinate is computed through `svgEl.getScreenCTM().inverse()` so cursor anchoring holds regardless of the active SVG `viewBox`.

### Requirement: Center-Anchored Toolbar Zoom Buttons
Clicking the `+` or `−` zoom buttons SHALL zoom linearly (`±0.10`) anchored at the center of the visible canvas viewport.

#### Scenario: Clicking Zoom In or Zoom Out
- **WHEN** the user clicks `#btn-zoom-in` or `#btn-zoom-out`
- **THEN** `currentZoom` changes linearly by `±0.10` (clamped to `[0.2, 2.5]`) and `panX`/`panY` adjust so the center of the canvas stays fixed.

### Requirement: Extended Zoom-Out Floor
The canvas SHALL allow zooming out down to `20%` (`0.2x`) while keeping the zoom-in ceiling at `250%` (`2.5x`).

#### Scenario: Zooming out to 20%
- **WHEN** the user repeatedly scrolls down or clicks `−`
- **THEN** `currentZoom` clamps cleanly at `0.2` (`20%`).

### Requirement: Live Zoom Percentage Display
The zoom reset button (`#btn-zoom-reset`) SHALL display the current rounded zoom percentage and reset the viewport when clicked.

#### Scenario: Live percentage updates and reset
- **WHEN** the user zooms in, zooms out, switches language, or clicks `#btn-zoom-reset`
- **THEN** `#btn-zoom-reset` displays `${Math.round(currentZoom * 100)}%` (e.g., `100%`, `64%`, `140%`) with a localized tooltip (`Resetar Zoom (100%)` / `Reset Zoom (100%)`), and clicking it resets `currentZoom` to `1.0` and `panX`/`panY` to `0`.
