## Why

When users start with a blank diagram and place a single entity, the entity is magnified by approximately 400% ("fit enorme"), filling the entire preview pane and clashing with the grid scale. Furthermore, when dragging this element, it moves ~4x faster than the mouse cursor, disconnecting from the pointer.

This occurs because:
1. The SVG renderer tightly crops the viewBox to the bounding box of existing elements (`260x180` for a single entity), and `<svg width="100%" height="100%">` stretches this tiny box to fill the browser container.
2. The drag delta computation in `mousemove` uses screen pixel deltas divided only by `currentZoom`, ignoring the browser's internal SVG viewBox scaling factor.

Introducing a configurable canvas viewport mode ("Livre 1:1" as default and "Auto-ajustar / Fit Inteligente" with max-scale clamping), persisted in `localStorage`, alongside matrix-based drag tracking via `getSVGPoint()`, delivers a professional, stable canvas experience matching tools like Figma and Excalidraw.

## What Changes

1. **Mouse Drag Coordinate Transformation Fix**:
   - Replace screen-pixel deltas in `mousedown`/`mousemove` with `getSVGPoint(e)` using `getScreenCTM().inverse()`.
   - Ensures dragged nodes stay 100% synchronized with the cursor regardless of zoom, pan, or SVG viewBox dimensions.

2. **Canvas Viewport Modes (Livre 1:1 vs Auto-Fit)**:
   - **Mode A: Livre 1:1 (Default)**:
     - The interactive canvas SVG uses a 1:1 coordinate space matching the preview container dimensions (`viewBox="0 0 containerWidth containerHeight"`).
     - Entities render at their real size (140x60px), aligning with the 20px background grid.
     - Adding or moving nodes never causes camera jumps or unexpected auto-zoom changes.
   - **Mode C: Auto-ajustar (Fit Inteligente)**:
     - Scales down large diagrams to fit the container comfortably.
     - Clamps maximum scale factor to `1.0x` (100%), preventing single entities or tiny models from being blown up.

3. **Preferences UI & LocalStorage Persistence**:
   - Add "Enquadramento:" (`#canvas-mode-select`) into `#menu-preferences-content` in the hamburger menu.
   - Options: "Livre 1:1 (Padrão)" and "Auto-ajustar (Fit)".
   - Persist to `localStorage` key `neko_model_canvas_mode`.
   - Support full localization in PT-BR and EN.

4. **Preserve Export Fidelity**:
   - Static exports to SVG and PNG continue to use tight diagram bounding boxes without unnecessary margins.

## Capabilities

### New Capabilities
- `canvas-viewport-modes-and-drag-fix`: Selectable canvas viewport modes (Free 1:1 default vs Smart Auto-Fit) with localStorage persistence and matrix-transformed drag tracking.

### Modified Capabilities
- `visual-creator`: Drag tracking and interactive viewport sizing behavior updated for stability and 1:1 cursor sync.

## Impact

- Files: `playground/app.ts`, `playground/index.html`, `playground/i18n.ts`, `playground/style.css`.
- Core compiler, layout engine, and AST serialization remain backwards-compatible.
