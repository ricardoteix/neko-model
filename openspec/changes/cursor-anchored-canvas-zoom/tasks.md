# Tasks: Cursor-Anchored Canvas Zoom & Zoom Indicator

## 1. Pure Zoom Helper
- [x] 1.1 Create `playground/viewport-zoom.ts` exporting `MIN_ZOOM` (`0.2`), `MAX_ZOOM` (`2.5`), `WHEEL_ZOOM_STEP` (`0.08`), `BUTTON_ZOOM_STEP` (`0.1`), `computeZoomAtPoint`, and `formatZoomPercent`.

## 2. Playground Integration & i18n
- [x] 2.1 Update `playground/i18n.ts` with `zoomResetTitle` (PT-BR: `"Resetar Zoom (100%)"`, EN: `"Reset Zoom (100%)"`).
- [x] 2.2 Update `playground/index.html` `#btn-zoom-reset` initial label to `100%` with tooltip and tabular-nums width stability in `playground/style.css`.
- [x] 2.3 Update `playground/app.ts`:
  - Add `getParentSVGPoint(clientX, clientY)` using `svgEl.getScreenCTM().inverse()`.
  - Add `zoomAtClientPoint(targetZoom, clientX, clientY)` using `computeZoomAtPoint`.
  - Update `wheel` handler to zoom linearly (`±0.08`) anchored at `(e.clientX, e.clientY)`.
  - Update `btnZoomIn` / `btnZoomOut` handlers to zoom linearly (`±0.10`) anchored at the center of `preview`.
  - Update `applyTransform()` and `applyI18n()` to keep `#btn-zoom-reset` displaying the live rounded percentage and localized tooltip.

## 3. Tests & Verification
- [x] 3.1 Create `playground/viewport-zoom.test.ts` testing world-point invariance, linear steps, min/max clamping (`0.2..2.5`), no pan drift at bounds, and `formatZoomPercent`.
- [x] 3.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 3.3 Verify cursor-anchored scroll zoom, center-anchored `+`/`−` buttons, `20%` zoom-out floor, and live percentage readout in Chrome CDP.
