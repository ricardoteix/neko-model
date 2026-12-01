import {
  render,
  detectDiagramKind,
  parseDSL,
  parseLogicalDSL,
  convertConceptualToLogical,
  generateSQL,
  DiagramKind,
  DiagramConfig,
  LogicalNotation,
  SqlDialect
} from "../src/index";
import { encodeDslToBase64 } from "./convert-url";

export interface RenderExportOptions {
  theme?: DiagramConfig["theme"];
  attribute_layout?: DiagramConfig["attribute_layout"];
  notation?: LogicalNotation;
  lang?: "pt-br" | "en";
}

export interface RenderedSvgResult {
  svg: string;
  kind: DiagramKind;
  effectiveTheme: string;
}

export interface RasterizedPngResult {
  blob: Blob;
  base64: string;
  dataUrl: string;
  width: number;
  height: number;
}

export interface GeneratedSqlResult {
  sql: string;
  dialect: SqlDialect;
  convertedFromConceptual: boolean;
}

/**
 * Returns the canvas background hex color matching each Neko Model SVG theme.
 */
export function getThemeCanvasBg(theme?: string): string {
  switch (theme) {
    case "dark":
      return "#121212";
    case "forest":
      return "#f4f6f0";
    default:
      return "#ffffff";
  }
}

/**
 * Encodes a UTF-8 string (e.g., SVG XML or SQL DDL) to standard Base64.
 */
export function stringToBase64Utf8(str: string): string {
  return encodeDslToBase64(str, false);
}

/**
 * Renders a Neko Model DSL string (Conceptual or Logical) to an SVG string,
 * preserving AST-declared theme/notation unless explicitly overridden.
 */
export function renderDiagramSvg(code: string, opts: RenderExportOptions = {}): RenderedSvgResult {
  const kind = detectDiagramKind(code);
  let astTheme: string | undefined;

  if (kind === "logical") {
    const ast = parseLogicalDSL(code);
    astTheme = ast.config.theme;
  } else {
    const ast = parseDSL(code);
    astTheme = ast.config.theme;
  }

  const effectiveTheme = opts.theme || astTheme || "default";

  // Build render options without undefined keys so AST config is not clobbered
  const renderOpts: Record<string, any> = {};
  if (opts.theme) renderOpts.theme = opts.theme;
  if (opts.attribute_layout) renderOpts.attribute_layout = opts.attribute_layout;
  if (opts.notation) renderOpts.notation = opts.notation;
  if (opts.lang) renderOpts.lang = opts.lang;

  const svg = render(code, renderOpts);
  return { svg, kind, effectiveTheme };
}

/**
 * Rasterizes an SVG string onto an offscreen HTML5 Canvas and produces a PNG Blob + Base64.
 */
export function svgToPngResult(
  svgContent: string,
  theme?: string,
  scale = 2
): Promise<RasterizedPngResult> {
  return new Promise((resolve, reject) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgContent, "image/svg+xml");
      const svgEl = doc.querySelector("svg");
      if (!svgEl) {
        reject(new Error("Could not parse SVG document"));
        return;
      }

      const viewBoxAttr = svgEl.getAttribute("viewBox");
      let vbWidth = 1000;
      let vbHeight = 700;
      if (viewBoxAttr) {
        const parts = viewBoxAttr.trim().split(/[\s,]+/);
        if (parts.length === 4) {
          vbWidth = parseFloat(parts[2]) || 1000;
          vbHeight = parseFloat(parts[3]) || 700;
        }
      }

      const safeScale = Math.min(4, Math.max(1, Number.isFinite(scale) ? scale : 2));
      const width = Math.max(1, Math.round(vbWidth * safeScale));
      const height = Math.max(1, Math.round(vbHeight * safeScale));

      svgEl.setAttribute("width", width.toString());
      svgEl.setAttribute("height", height.toString());
      const fullSvgContent = new XMLSerializer().serializeToString(svgEl);

      const svgBlob = new Blob([fullSvgContent], { type: "image/svg+xml;charset=utf-8" });
      const svgUrl = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            URL.revokeObjectURL(svgUrl);
            reject(new Error("Could not initialize 2D canvas context"));
            return;
          }

          ctx.fillStyle = getThemeCanvasBg(theme);
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          URL.revokeObjectURL(svgUrl);

          const dataUrl = canvas.toDataURL("image/png");
          const base64 = dataUrl.replace(/^data:image\/png;base64,/, "");

          canvas.toBlob((pngBlob) => {
            if (!pngBlob) {
              reject(new Error("Failed to encode PNG blob from canvas"));
              return;
            }
            resolve({
              blob: pngBlob,
              base64,
              dataUrl,
              width,
              height
            });
          }, "image/png");
        } catch (err) {
          URL.revokeObjectURL(svgUrl);
          reject(err);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(svgUrl);
        reject(new Error("Failed to render PNG image from SVG"));
      };

      img.src = svgUrl;
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Generates SQL DDL from a Logical ER diagram, or automatically converts a Conceptual ER diagram first.
 */
export function generateDiagramSql(
  code: string,
  dialect?: SqlDialect
): GeneratedSqlResult {
  const kind = detectDiagramKind(code);
  if (kind === "logical") {
    const ast = parseLogicalDSL(code);
    const effectiveDialect: SqlDialect = dialect || ast.config.dialect || "postgresql";
    const sql = generateSQL(ast, { dialect: effectiveDialect, includeIfNotExists: true });
    return { sql, dialect: effectiveDialect, convertedFromConceptual: false };
  }

  const effectiveDialect: SqlDialect = dialect || "postgresql";
  const conceptualAst = parseDSL(code);
  const converted = convertConceptualToLogical(conceptualAst);
  const sql = generateSQL(converted.ast, { dialect: effectiveDialect, includeIfNotExists: true });
  return { sql, dialect: effectiveDialect, convertedFromConceptual: true };
}

/**
 * Triggers a browser file download for a given Blob and filename.
 */
export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Delay revoke slightly to give browsers time to initiate the download
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
