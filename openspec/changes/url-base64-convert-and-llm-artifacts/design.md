# Design: URL Base64 Converter & LLM-Friendly Static Artifacts

## Context

Neko Model deploys `dist-playground/` to GitHub Pages (`https://ricardoteix.github.io/neko-model/`). Because GitHub Pages only serves static assets, any HTTP `curl` request to an HTML route receives `index.html` without executing JavaScript. To serve both human browsers, browser-capable LLM CLIs (e.g., `agy` / Playwright / Chrome headless), and terminal-only CLIs (`curl` + `node`), we design two complementary static mechanisms:

1. **Client-side `#/convert` route** inside the Playground SPA (supports PNG via HTML5 Canvas, SVG, and SQL).
2. **Static `llms.txt` + `lib/neko-model.mjs`** published alongside the Playground build (supports zero-install SVG & SQL generation via `curl` + `node`, and teaches LLMs how to invoke `#/convert` when PNG rasterization is needed).

## Architectural Decisions

### 1. Pure URL & UTF-8 Base64 Codec (`playground/convert-url.ts`)
- Must be 100% pure (Web standard `TextEncoder`, `TextDecoder`, `atob`, `btoa`) with no DOM dependencies so Vitest can test it in Node.js without `jsdom`.
- **Decoding tolerance**:
  - Standard Base64 (`+`, `/`, `=`) may have `+` turned into spaces (`" "`) by `URLSearchParams`. Replace spaces with `+` before decoding.
  - Base64URL (`-`, `_`, unpadded) is normalized to standard Base64 (`+`, `/`) and padded with `=` to a multiple of 4.
  - Decodes bytes via `TextDecoder("utf-8", { fatal: true })` so PT-BR accents (`ção`, `é`, `ã`) and Unicode characters round-trip losslessly.
  - Throws a descriptive error on empty or malformed Base64.
- **Encoding**:
  - `encodeDslToBase64(dsl, urlSafe = true)` encodes UTF-8 bytes into URL-safe Base64 by default (no `+`, `/`, or `%` escaping needed in generated links).
- **Route Parsing (`parseConvertHash`)**:
  - Matches `#/convert?...` or `#convert?...` (case-insensitive path).
  - Parameters:
    - `in`: required raw Base64/Base64URL string.
    - `output`: `"svg" | "png" | "sql"` (case-insensitive, default `"svg"`).
    - `theme`: `"default" | "dark" | "forest" | "neutral"` (optional; falls back to DSL theme or `"default"`).
    - `notation`: `"both" | "crowsfoot" | "numeric"` (optional; falls back to DSL notation or `"both"`).
    - `dialect`: `"postgresql" | "mysql" | "sqlite"` (default `"postgresql"`, used when `output=sql`).
    - `scale`: numeric raster scale clamped to `[1, 4]` (default `2`, used when `output=png`).
    - `filename`: sanitized base filename without extension (default `"neko-diagram"`).
    - `download`: boolean (`"false"` or `"0"` disables auto-download; default `true`).

### 2. Shared Export Module (`playground/exporter.ts`)
- Centralizes diagram rendering and file generation for both Playground buttons and `#/convert`:
  - `getThemeCanvasBg(theme)`:
    - `"dark"` -> `"#121212"` (matches SVG renderer background)
    - `"forest"` -> `"#f4f6f0"` (fixes prior `#064e3b` mismatch)
    - `"default"` / `"neutral"` -> `"#ffffff"`
  - `renderDiagramSvg(code, opts)` -> `{ svg, kind, effectiveTheme }`: detects diagram kind and renders SVG with optional theme/layout/notation overrides.
  - `svgToPngResult(svgContent, theme, scale)` -> `Promise<{ blob, base64, dataUrl, width, height }>`: parses SVG viewBox, sets explicit scaled width/height, rasterizes onto `<canvas>` with theme background, returns PNG `Blob`, raw `base64`, and `data:image/png;base64,...` data URL.
  - `generateDiagramSql(code, dialect)` -> `{ sql, convertedFromConceptual }`: if input is `logicalER`, parses & generates SQL directly; if input is `chenER`, automatically converts conceptual AST to logical AST first via `convertConceptualToLogical()` before generating SQL (convenient for LLMs and one-step pipelines).
  - `triggerBlobDownload(blob, filename)`: creates temporary object URL and clicks a detached anchor element.

### 3. Dedicated Convert View & LLM Automation Contract (`playground/convert-view.ts`)
- Mounted as `#convert-view-overlay` in `playground/index.html` (`hidden` by default, explicit `.convert-view-overlay.hidden { display: none !important; }` in CSS).
- When `window.location.hash` matches `#/convert` on startup:
  - Suppresses `#welcome-modal`.
  - Shows `#convert-view-overlay` with initial `data-status="loading"`.
  - Runs conversion asynchronously (to handle `Image` load for PNG):
    - On success:
      - Updates `#convert-view-overlay` attributes: `data-status="ready"`, `data-output`, `data-mime`, `data-filename`.
      - Populates preview (`#convert-output-img` with `data:image/png;base64,...` for PNG, inline SVG wrapper `#convert-output-svg` for SVG, or `<pre><code id="convert-output-sql">` for SQL).
      - Populates `<textarea id="convert-output-base64" hidden>` with the pure base64 payload (PNG bytes, UTF-8 SVG bytes, or UTF-8 SQL bytes).
      - Sets `window.__NEKO_CONVERT_RESULT__ = { status: "ready", output, mime, filename, base64, text?, width?, height? }`.
      - Triggers `triggerBlobDownload(blob, fullFilename)` automatically when `req.download !== false`.
    - On error (invalid Base64, missing `in`, or DSL syntax error):
      - Updates `data-status="error"` and renders error details.
      - Sets `window.__NEKO_CONVERT_RESULT__ = { status: "error", error: message }`.
  - Wires **"Baixar novamente" / "Download again"** button to re-trigger `triggerBlobDownload`.
  - Wires **"Abrir no Editor" / "Open in Editor"** button to load decoded DSL into Playground editor, clear the URL hash cleanly via `history.replaceState`, hide `#convert-view-overlay`, and compile in the editor.
  - Also listens to `hashchange` so navigating to `#/convert?...` dynamically invokes the converter.

### 4. Static Distribution of `llms.txt` and `lib/neko-model.mjs`
- `playground/public/llms.txt`: Vite automatically copies `playground/public/*` into `dist-playground/` during `build:playground` and serves `/llms.txt` in dev mode.
- `vite.playground.config.ts`: Add a small `closeBundle` plugin (`copyStandaloneLibBundle`) that copies `dist/chen-er.es.js` (already built by `npm run build:lib` before `build:playground` in `npm run build`) to `dist-playground/lib/neko-model.mjs`.
- `llms.txt` documents:
  - Concise `chenER` and `logicalER`/`modeloLogico` + `note`/`nota` syntax.
  - `#/convert` URL format, query parameters, and headless DOM/JS extraction selectors (`[data-status="ready"]`, `#convert-output-base64`, `window.__NEKO_CONVERT_RESULT__`).
  - Zero-install Node.js + `curl` snippet downloading `https://ricardoteix.github.io/neko-model/lib/neko-model.mjs` to generate SVG or SQL directly from the terminal.

## Risks / Trade-offs
- **URL length limit**: Extremely large diagrams encoded in Base64 may approach browser URL limits (~32KB–64KB, though modern Chrome/Edge/Firefox support >64KB hash fragments). Typical ER diagrams are 0.5KB–6KB, well within safe limits.
- **Browser auto-download policies**: Some browsers or headless environments may block programmatic downloads unless user-initiated; displaying the rendered preview, **"Download again"** button, and exposing `#convert-output-base64` / `window.__NEKO_CONVERT_RESULT__` ensures both human users and automated agents always succeed.
