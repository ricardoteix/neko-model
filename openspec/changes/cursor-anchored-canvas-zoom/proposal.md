# Proposal: Cursor-Anchored Canvas Zoom & Zoom Indicator

## Why

Currently, zooming the interactive canvas in Neko Model (`playground/app.ts`) modifies `currentZoom` while leaving `panX` and `panY` unchanged. Because SVG `scale()` expands from the top-left origin `(0, 0)`, scrolling with the mouse wheel or clicking `+` / `−` causes diagram elements under the cursor to drift away toward the bottom-right (on zoom-in) or top-left (on zoom-out).

Additionally, the minimum zoom floor of `0.5x` (50%) restricts viewing larger diagrams (such as multi-table Logical schemas), and users have no live numeric readout of the current zoom percentage.

## What Changes

1. **Cursor-Anchored Scroll Zoom**:
   - Anchor mouse-wheel zoom (`±0.08` linear step) at the exact SVG coordinate under the pointer, computed via `svgEl.getScreenCTM().inverse()` so it works accurately in both `free` (1:1) and `autofit` viewport modes.
2. **Center-Anchored Toolbar Zoom Buttons (`+` / `−`)**:
   - Anchor the `+` and `−` buttons (`±0.10` linear step) at the center of the visible canvas (`preview` bounding rect center mapped through `svgEl.getScreenCTM().inverse()`).
3. **Extended Zoom-Out Range**:
   - Lower the minimum zoom floor from `0.5x` (50%) to `0.2x` (20%), keeping the maximum zoom ceiling at `2.5x` (250%).
4. **Live Zoom Percentage Indicator on Reset Button**:
   - Display the live rounded zoom percentage (e.g., `100%`, `64%`, `140%`) on `#btn-zoom-reset` with a localized tooltip (`Resetar Zoom (100%)` / `Reset Zoom (100%)`). Clicking resets zoom to `100%` and pan to `(0, 0)`.

## Capabilities

### New Capabilities
- `cursor-anchored-canvas-zoom`: Pivot-preserving zoom math helper (`playground/viewport-zoom.ts`), cursor-anchored wheel zoom, center-anchored toolbar zoom buttons, `20%–250%` zoom range, and live percentage display on `#btn-zoom-reset`.

### Modified Capabilities
- Playground canvas viewport controls (`playground/app.ts`, `playground/index.html`, `playground/i18n.ts`).

## Impact

- **New files**: `playground/viewport-zoom.ts`, `playground/viewport-zoom.test.ts`.
- **Modified files**: `playground/app.ts`, `playground/index.html`, `playground/i18n.ts`.
- **Zero breaking changes**: Pan, drag, marquee selection, `getSVGPoint()`, and grid synchronization remain compatible and benefit directly from accurate `panX`/`panY` updates.
