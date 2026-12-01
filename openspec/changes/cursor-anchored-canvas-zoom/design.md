# Design: Cursor-Anchored Canvas Zoom & Zoom Indicator

## Context

In `playground/app.ts`, the interactive SVG wraps diagram elements inside `<g id="viewport-g">` transformed via:
```
transform="translate(panX, panY) scale(currentZoom)"
```

Meanwhile, the parent `<svg>` element switches its `viewBox` between two modes:
- `free`: `0 0 cWidth cHeight` (1:1 screen pixels)
- `autofit`: shifted/scaled `viewBox` (`ox oy cWidth cHeight` or `minX minY diagWidth diagHeight`)

## Architectural Decisions

### 1. Pure Zoom Math Helper (`playground/viewport-zoom.ts`)
Extract pure, Node-testable constants and calculations:
- `MIN_ZOOM = 0.2` (20%)
- `MAX_ZOOM = 2.5` (250%)
- `WHEEL_ZOOM_STEP = 0.08` (linear)
- `BUTTON_ZOOM_STEP = 0.1` (linear)
- `computeZoomAtPoint({ currentZoom, panX, panY, targetZoom, pivotX, pivotY, minZoom, maxZoom })`:
  - Clamps `targetZoom` to `[minZoom, maxZoom]` and rounds away floating-point drift (e.g. `Math.round(clamped * 10000) / 10000`).
  - If `nextZoom === currentZoom`, returns `{ zoom: currentZoom, panX, panY }` unchanged (prevents jitter when already at min/max bounds).
  - Otherwise computes:
    ```ts
    const ratio = nextZoom / currentZoom;
    const nextPanX = pivotX - (pivotX - panX) * ratio;
    const nextPanY = pivotY - (pivotY - panY) * ratio;
    ```
  - Proof of invariance:
    - World coordinate under pivot before zoom: `w = (pivot - pan) / z`
    - Screen/parent SVG coordinate of `w` after zoom:
      `nextPan + w * nextZoom = pivot - (pivot - pan) * (nextZoom / z) + ((pivot - pan) / z) * nextZoom = pivot`
- `formatZoomPercent(zoom)`: returns `${Math.round(zoom * 100)}%`.

### 2. Screen-to-Parent-SVG Pivot Mapping (`playground/app.ts`)
Add `getParentSVGPoint(clientX, clientY)` using `svgEl.getScreenCTM()`:
- Creates an `SVGPoint(clientX, clientY)` and multiplies by `svgEl.getScreenCTM()!.inverse()`.
- Falls back to `{ x: clientX - rect.left, y: clientY - rect.top }` if `getScreenCTM()` is unavailable.
- **Scroll (`wheel`)**: pivot is `getParentSVGPoint(e.clientX, e.clientY)`.
- **Buttons (`+` / `−`)**: pivot is `getParentSVGPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)` where `rect = preview.getBoundingClientRect()`.

### 3. Live Percentage Indicator on `#btn-zoom-reset`
- `applyTransform()` updates `#viewport-g`, calls `updateGridVisual()`, and updates `btnZoomReset.textContent = formatZoomPercent(currentZoom)`.
- `applyI18n()` sets `btnZoomReset.title = t.visualizer.zoomResetTitle` (e.g., `"Resetar Zoom (100%)"` / `"Reset Zoom (100%)"`) and preserves the formatted percentage text (`formatZoomPercent(currentZoom)`).
- Initial HTML markup uses `100%` with `title="Resetar Zoom (100%)"` and a consistent `min-width` (via existing `.btn-sm` or subtle tabular-nums) so the toolbar does not jump as the percentage changes from `92%` to `100%`.

## Risks / Trade-offs
- **Floating-point accumulation**: Repeated `±0.08` or `±0.1` additions can yield values like `1.0000000000000002`. Rounding `nextZoom` to 4 decimal places inside `computeZoomAtPoint` ensures clean `100%` return paths and exact bound checks.
- **Grid alignment in `autofit` mode**: In `free` mode, `panX`/`panY` are 1:1 pixels so `.grid-background` aligns seamlessly under the cursor; in `autofit` mode, the grid continues following `panX`/`panY` and `gridSize * currentZoom` consistently with existing behavior.
