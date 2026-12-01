# Specification: URL Base64 Converter & LLM-Friendly Static Artifacts

## ADDED Requirements

### Requirement: UTF-8 Base64 & Base64URL Hash Route Parsing
The Playground SHALL recognize hash routes starting with `#/convert` (or `#convert`) and parse their query parameters into a normalized conversion request.

#### Scenario: Standard Base64 with PNG output
- **WHEN** the URL hash is `#/convert?in=<base64>&output=PNG`
- **THEN** the parser decodes `in` as UTF-8 (preserving accented characters such as `Cliente`, `Descrição`, `Relacionamento`), normalizes `output` to `"png"`, and defaults `scale` to `2`, `filename` to `"neko-diagram"`, and `download` to `true`.

#### Scenario: Base64URL and unencoded plus signs
- **WHEN** `in` uses Base64URL characters (`-`, `_`) without `=` padding, OR when standard Base64 `+` characters were decoded as spaces by `URLSearchParams`
- **THEN** the decoder normalizes the payload and decodes the original DSL string without corruption.

#### Scenario: Output formats and optional parameters
- **WHEN** `output` is `SVG`, `PNG`, or `SQL` (any letter casing) with optional `theme` (`default|dark|forest|neutral`), `notation` (`both|crowsfoot|numeric`), `dialect` (`postgresql|mysql|sqlite`), `scale` (`1..4`), `filename`, and `download=false`
- **THEN** the parser validates and preserves each option, clamping `scale` to `1..4` and sanitizing `filename`.

### Requirement: Client-Side Conversion View & Automatic Download
When a `#/convert` hash route is active, the Playground SHALL suppress the Welcome Modal, render a dedicated conversion screen, and automatically trigger a file download unless `download=false`.

#### Scenario: Successful PNG conversion
- **WHEN** a valid conceptual or logical DSL is passed with `output=PNG`
- **THEN** the converter renders the SVG, rasterizes it to a PNG using the theme-accurate background (`#121212` for `dark`, `#f4f6f0` for `forest`, `#ffffff` for `default`/`neutral`), displays the rendered PNG preview, and triggers download of `<filename>.png` when `download !== false`.

#### Scenario: Successful SVG conversion
- **WHEN** a valid conceptual or logical DSL is passed with `output=SVG` (or omitted `output`)
- **THEN** the converter renders the SVG, displays it in the preview, and triggers download of `<filename>.svg` when `download !== false`.

#### Scenario: Successful SQL conversion
- **WHEN** a valid `logicalER` (or `chenER`, auto-converted via `convertConceptualToLogical`) DSL is passed with `output=SQL`
- **THEN** the converter generates SQL DDL in the requested `dialect` (default `postgresql`), displays the SQL preview, and triggers download of `<filename>.sql` when `download !== false`.

#### Scenario: User actions on conversion screen
- **WHEN** conversion succeeds
- **THEN** the conversion screen provides a **"Download again" / "Baixar novamente"** button that re-triggers download and an **"Open in Editor" / "Abrir no Editor"** button that loads the decoded DSL into the Playground editor, clears the `#/convert` hash, and exits the conversion view.

#### Scenario: Invalid Base64 or DSL syntax error
- **WHEN** `in` is missing, malformed Base64, or contains invalid DSL syntax
- **THEN** the conversion screen displays a clear error state with `data-status="error"` and does not trigger a broken file download.

### Requirement: Deterministic LLM CLI / Headless Browser Contract
The `#/convert` screen SHALL expose machine-readable DOM attributes and a global JavaScript result object for headless browser automation (e.g. `agy`, Playwright, Puppeteer).

#### Scenario: Headless extraction on completion
- **WHEN** conversion completes successfully
- **THEN** `#convert-view-overlay` has `data-status="ready"`, `data-output`, `data-mime`, and `data-filename`; `#convert-output-base64` contains the pure Base64-encoded output payload; `#convert-output-img` contains a `data:image/png;base64,...` `src` for PNG output; and `window.__NEKO_CONVERT_RESULT__` is populated with `{ status: "ready", output, mime, filename, base64, text? }`.

#### Scenario: Headless extraction on failure
- **WHEN** conversion fails
- **THEN** `#convert-view-overlay` has `data-status="error"` and `window.__NEKO_CONVERT_RESULT__` is populated with `{ status: "error", error: "<message>" }`.

### Requirement: Playground Export Refactor & Copy Convert Link
The Playground SHALL reuse the shared exporter helper for SVG/PNG downloads and let users copy a ready-to-use `#/convert` URL for the current diagram.

#### Scenario: Fixed PNG theme background and logical filename
- **WHEN** a user exports PNG from the Playground in `forest` theme or in Logical mode
- **THEN** the exported PNG uses `#f4f6f0` background for `forest` (and `#121212` for `dark`) and downloads `logical-er-diagram.png` for Logical diagrams (`chen-er-diagram.png` for Conceptual).

#### Scenario: Copy conversion link from Playground
- **WHEN** a user clicks **"Copiar link PNG" / "Copy PNG Link"** (or SVG) in the Export dropdown or Hamburger Menu
- **THEN** the Playground encodes the current editor DSL and active theme/notation into a `#/convert?in=...&output=PNG` URL based on the current page URL, copies it to the clipboard, and shows confirmation feedback.

### Requirement: Static LLM Artifacts Published on GitHub Pages
The Playground build SHALL publish static artifacts allowing LLM CLIs to discover Neko Model capabilities and render diagrams directly from the terminal.

#### Scenario: `llms.txt` discovery file
- **WHEN** `npm run build` runs
- **THEN** `dist-playground/llms.txt` is published at the site root documenting DSL syntax, `#/convert` URL parameters & DOM contract, and terminal usage.

#### Scenario: Standalone ESM library bundle
- **WHEN** `npm run build` runs
- **THEN** `dist-playground/lib/neko-model.mjs` is copied from `dist/chen-er.es.js` and is directly importable by Node.js to execute `render()` and `generateSQL()`.
