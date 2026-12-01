# Proposal: URL Base64 Converter & LLM-Friendly Static Artifacts

## Why

Neko Model is hosted statically on GitHub Pages (`https://ricardoteix.github.io/neko-model/`). Today, generating a diagram image (PNG/SVG) or SQL DDL requires manually opening the Playground, pasting DSL code, and clicking export.

Users and LLM-powered CLIs (such as `agy`, Playwright/Chrome headless agents, or terminal scripts using `curl` + `node`) need a frictionless way to:
1. Pass a Base64-encoded DSL payload directly in the URL (`#/convert?in=<base64>&output=PNG|SVG|SQL`) to immediately trigger a file download and preview the rendered diagram.
2. Extract converted PNG, SVG, or SQL payloads deterministically via headless browser automation (`data-status="ready"`, `#convert-output-base64`, `window.__NEKO_CONVERT_RESULT__`) without navigating editor modals.
3. Render SVG and SQL directly from a terminal-only environment (no browser required) by fetching a published standalone ESM library bundle from GitHub Pages, guided by a standard `/llms.txt` discovery file.

## What Changes

1. **Hash Route Converter (`#/convert`)**:
   - Accept `in` (UTF-8 Base64 or Base64URL-encoded `chenER` or `logicalER`/`modeloLogico` DSL), `output` (`SVG`, `PNG`, or `SQL`, case-insensitive, default `SVG`), and optional `theme`, `notation`, `dialect`, `scale`, `filename`, and `download` (`true`/`false`, default `true`) query parameters.
   - Automatically trigger file download (unless `download=false`) and display a clean dedicated conversion screen (suppressing the Welcome Modal) with preview, **"Download again" / "Baixar novamente"** button, and **"Open in Editor" / "Abrir no Editor"** button.
   - Expose deterministic DOM & JS output markers for headless browsers / LLM CLIs (`[data-status="ready"|"error"]`, `#convert-output-img`, `#convert-output-base64`, `window.__NEKO_CONVERT_RESULT__`).
2. **Shared Export Engine (`playground/exporter.ts`)**:
   - Extract unified SVG, PNG (canvas rasterization with configurable scale), and SQL export helpers reused by both Playground export actions and `#/convert`.
   - Fix two existing Playground PNG export bugs: `forest` theme background color (`#f4f6f0` instead of `#064e3b`) and hardcoded `chen-er-diagram.png` filename in Logical mode.
3. **Playground "Copy Convert Link" Actions**:
   - Add actions in the Playground Export dropdown and Hamburger Menu to copy a ready-to-use `#/convert?in=...&output=PNG` (and `SVG`) shareable conversion link for the current diagram.
4. **LLM-Friendly Static Artifacts on GitHub Pages**:
   - Publish `playground/public/llms.txt` -> `dist-playground/llms.txt` documenting the DSL syntax, `#/convert` URL API & headless DOM contract, and terminal-only usage.
   - Copy the standalone ESM library bundle `dist/chen-er.es.js` into `dist-playground/lib/neko-model.mjs` during `npm run build` so terminal CLIs can download and import it directly with Node.js.

## Capabilities

### New Capabilities
- `url-base64-convert-and-llm-artifacts`: Client-side `#/convert` Base64-to-PNG/SVG/SQL route with auto-download, headless automation contract, Playground link generator, `llms.txt` manifest, and static ESM bundle distribution on GitHub Pages.

### Modified Capabilities
- Playground Export UI & PNG rasterizer (`playground/app.ts` refactored to use `playground/exporter.ts`, fixing `forest` theme PNG background and Logical PNG filename).

## Impact

- **New files**: `playground/convert-url.ts`, `playground/convert-url.test.ts`, `playground/exporter.ts`, `playground/convert-view.ts`, `playground/public/llms.txt`.
- **Modified files**: `playground/index.html`, `playground/style.css`, `playground/i18n.ts`, `playground/app.ts`, `vite.playground.config.ts`.
- **Zero breaking changes**: Core `src/` parser, layout, renderer, converter, and SQL generator remain untouched; GitHub Pages remains 100% static with no backend server required.
