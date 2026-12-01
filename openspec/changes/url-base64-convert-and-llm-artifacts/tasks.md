# Tasks: URL Base64 Converter & LLM-Friendly Static Artifacts

## 1. Pure URL Codec & Shared Export Engine
- [x] 1.1 Create `playground/convert-url.ts` with UTF-8 safe `encodeDslToBase64`, tolerant `decodeDslFromBase64` (standard Base64, Base64URL, spaces-as-plus, missing padding), `parseConvertHash`, and `buildConvertUrl`.
- [x] 1.2 Create `playground/exporter.ts` with `getThemeCanvasBg`, `renderDiagramSvg`, `svgToPngResult`, `generateDiagramSql`, `stringToBase64Utf8`, and `triggerBlobDownload`.

## 2. Dedicated `#/convert` Route UI & Headless Automation Contract
- [x] 2.1 Add `#convert-view-overlay` markup in `playground/index.html` (status badge, preview container for PNG/SVG/SQL, hidden `#convert-output-base64` textarea, Download again & Open in Editor actions) and Copy Convert Link menu items.
- [x] 2.2 Add conversion screen styling in `playground/style.css` (including explicit `.convert-view-overlay.hidden { display: none !important; }` and responsive light/dark theme support).
- [x] 2.3 Add PT-BR and EN translation keys in `playground/i18n.ts` for the conversion screen and Copy Convert Link actions.
- [x] 2.4 Create `playground/convert-view.ts` implementing conversion execution, automatic download, DOM attributes (`data-status="ready"|"error"`, `#convert-output-img`, `#convert-output-base64`), `window.__NEKO_CONVERT_RESULT__`, and button handlers.
- [x] 2.5 Integrate `#/convert` routing (on startup suppressing Welcome Modal and on `hashchange`), refactor Playground `btnExportSvg`/`btnExportPng` to use `playground/exporter.ts`, and wire Copy Convert Link actions in `playground/app.ts`.

## 3. LLM Static Artifacts on GitHub Pages
- [x] 3.1 Create `playground/public/llms.txt` documenting DSL syntax (`chenER`, `logicalER`/`modeloLogico`, `note`/`nota`), `#/convert` URL API & headless DOM contract, and terminal-only `lib/neko-model.mjs` usage.
- [x] 3.2 Update `vite.playground.config.ts` with a `closeBundle` plugin copying `dist/chen-er.es.js` to `dist-playground/lib/neko-model.mjs`.

## 4. Tests & Verification
- [x] 4.1 Create `playground/convert-url.test.ts` covering UTF-8 Base64 round-trips, Base64URL/spaces/unpadded decoding, invalid Base64 errors, `parseConvertHash` defaults/overrides, and `buildConvertUrl`.
- [x] 4.2 Run `npm test`, `npx tsc --noEmit`, and `npm run build`.
- [x] 4.3 Verify `dist-playground/llms.txt` and `dist-playground/lib/neko-model.mjs` exist and test importing `dist-playground/lib/neko-model.mjs` in Node.js (`render` and `generateSQL`).
