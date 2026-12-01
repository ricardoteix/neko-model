## 1. Localization & Markup

- [x] 1.1 Add translation keys for canvas mode ("Enquadramento", "Livre 1:1 (Padrão)", "Auto-ajustar (Fit)") in `playground/i18n.ts` (PT-BR and EN)
- [x] 1.2 Add `#canvas-mode-select` row inside `#menu-preferences-content` in `playground/index.html`

## 2. Interactive Drag & Cursor Synchronization

- [x] 2.1 Refactor node dragging in `playground/app.ts` to use `getSVGPoint(e)` for both initial point and delta calculation
- [x] 2.2 Verify node remains locked under the cursor under all zoom, pan, and viewBox scales

## 3. Viewport Mode Engine & LocalStorage Persistence

- [x] 3.1 Implement canvas mode state (`neko_model_canvas_mode`) and hydration from `localStorage` (default: `"free"`)
- [x] 3.2 Implement "Livre 1:1" viewport logic (container-matching viewBox, 1 unit = 1 pixel, no camera jumps on node add)
- [x] 3.3 Implement "Auto-ajustar (Fit)" viewport logic with scale clamp (max scale 1.0x, centering without over-magnification)
- [x] 3.4 Wire `#canvas-mode-select` event listener and dynamic updates in `applyI18n()`
- [x] 3.5 Handle container resizing via `ResizeObserver` or window resize event

## 4. Verification & Testing

- [x] 4.1 Test creating a blank diagram and adding a single entity: verify it renders at normal 140x60 scale
- [x] 4.2 Test dragging the entity: verify 1:1 cursor synchronization
- [x] 4.3 Test switching between "Livre 1:1" and "Auto-ajustar" modes
- [x] 4.4 Run automated test suite (`npm test`) and playground build (`npm run build:playground`)
