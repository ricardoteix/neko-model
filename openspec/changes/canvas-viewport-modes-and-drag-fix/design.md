## Context

The playground currently applies a dynamic bounding-box viewBox to `<svg>` in interactive mode. While this fits large multi-entity diagrams reasonably well, for single entities or blank canvas additions, the viewBox collapses to ~260x180, causing severe over-magnification and cursor de-synchronization during dragging.

## Goals / Non-Goals

**Goals:**
- Fix drag tracking so elements stay locked under the cursor under all zoom, pan, and viewBox scales.
- Provide two canvas viewport modes:
  - **Livre 1:1 (Default)**: Container-sized viewBox providing true 1:1 pixel-to-unit mapping, preventing sudden zoom jumps when editing.
  - **Auto-ajustar (Fit)**: Fits large diagrams to screen, but clamps maximum scale to 1.0x so small diagrams never over-magnify.
- Add mode selector to Preferences in the hamburger menu with `localStorage` persistence (`neko_model_canvas_mode`).
- Full bilingual PT-BR and EN localization.
- Zero regression on static SVG/PNG exports.

**Non-Goals:**
- Changing Dagre layout algorithms or core AST structures.

## Decisions

### Decision 1: Matrix-Transformed Drag Calculation
- **Choice**: Store initial SVG coordinate via `getSVGPoint(e)` on `mousedown`, and compute `rawDx = currentPt.x - startPt.x` on `mousemove`.
- **Rationale**: `getScreenCTM().inverse()` handles any combination of CSS transforms, SVG scale, pan, and zoom, eliminating cursor drift entirely.

### Decision 2: Interactive SVG Viewport Modes
- **Livre 1:1 Mode**:
  - `svgEl.setAttribute("viewBox", `0 0 ${containerWidth} ${containerHeight}`)`.
  - Content is placed in global coordinates (0, 0 is top-left, 1 unit = 1 pixel).
  - Panning and zooming are managed entirely by `#viewport-g` transforms.
- **Auto-Fit Mode**:
  - Computes scale required to fit diagram bounding box: `scale = Math.min(1.0, containerWidth / graph.width, containerHeight / graph.height)`.
  - Centers diagram within the container without exceeding 1.0x zoom.

### Decision 3: Persistence and Preferences Integration
- **Key**: `localStorage.getItem("neko_model_canvas_mode") || "free"`.
- Updates on select change and immediately recompiles/re-renders the canvas.

## Risks / Trade-offs

- **Risk**: In "Livre 1:1" mode, a large model might extend outside initial visible bounds.
  - **Mitigation**: Users can easily pan, zoom out, or switch to "Auto-ajustar" mode.
