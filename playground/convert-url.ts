export type ConvertOutputFormat = "svg" | "png" | "sql";
export type ConvertTheme = "default" | "dark" | "forest" | "neutral";
export type ConvertNotation = "both" | "crowsfoot" | "numeric";
export type ConvertSqlDialect = "postgresql" | "mysql" | "sqlite";

export interface ConvertRequest {
  rawIn: string;
  output: ConvertOutputFormat;
  theme?: ConvertTheme;
  notation?: ConvertNotation;
  dialect: ConvertSqlDialect;
  dialectExplicit?: boolean;
  scale: number;
  filename: string;
  download: boolean;
  parseError?: string;
}

export interface BuildConvertUrlOptions {
  output: ConvertOutputFormat;
  theme?: ConvertTheme;
  notation?: ConvertNotation;
  dialect?: ConvertSqlDialect;
  scale?: number;
  filename?: string;
  download?: boolean;
}

const VALID_THEMES = new Set<ConvertTheme>(["default", "dark", "forest", "neutral"]);
const VALID_NOTATIONS = new Set<ConvertNotation>(["both", "crowsfoot", "numeric"]);
const VALID_DIALECTS = new Set<ConvertSqlDialect>(["postgresql", "mysql", "sqlite"]);

/**
 * Encodes a UTF-8 string (such as a Neko Model DSL diagram) into Base64 or URL-safe Base64URL.
 */
export function encodeDslToBase64(dsl: string, urlSafe = true): string {
  const bytes = new TextEncoder().encode(dsl);
  const chunks: string[] = [];
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    chunks.push(String.fromCharCode(...slice));
  }
  const b64 = btoa(chunks.join(""));
  if (!urlSafe) return b64;
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Decodes a Base64 or Base64URL string into UTF-8 text.
 * Tolerates URL-decoded spaces in place of '+', Base64URL '-'/'_', and missing '=' padding.
 */
export function decodeDslFromBase64(raw: string): string {
  if (!raw || typeof raw !== "string") {
    throw new Error("Missing or empty Base64 input in 'in' parameter.");
  }

  // Strip line breaks/tabs; recover '+' that URLSearchParams decoded from unencoded '+' into spaces
  const normalized = raw
    .replace(/[\r\n\t]/g, "")
    .replace(/ /g, "+")
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  if (!normalized) {
    throw new Error("Empty Base64 input in 'in' parameter.");
  }

  // Remove any existing trailing '=' before re-padding cleanly
  const unpadded = normalized.replace(/=+$/, "");
  if (unpadded.length % 4 === 1 || !/^[A-Za-z0-9+/]+$/.test(unpadded)) {
    throw new Error("Invalid Base64 characters or length in 'in' parameter.");
  }

  let padded = unpadded;
  while (padded.length % 4 !== 0) {
    padded += "=";
  }

  let binary: string;
  try {
    binary = atob(padded);
  } catch {
    throw new Error("Failed to decode Base64 string in 'in' parameter.");
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new Error("Decoded Base64 payload is not valid UTF-8 text.");
  }
}

/**
 * Sanitizes a user-supplied filename base (without extension).
 */
export function sanitizeFilename(raw: string | null | undefined, fallback = "neko-diagram"): string {
  if (!raw) return fallback;
  const stripped = raw
    .trim()
    .replace(/\.(png|svg|sql)$/i, "")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  return stripped || fallback;
}

/**
 * Parses a URL hash fragment like `#/convert?in=...&output=PNG`.
 * Returns `null` if the hash is not a convert route.
 */
export function parseConvertHash(hash: string): ConvertRequest | null {
  if (!hash) return null;
  const qIndex = hash.indexOf("?");
  const routePath = (qIndex === -1 ? hash : hash.slice(0, qIndex)).trim();
  if (!/^#\/?convert\/?$/i.test(routePath)) {
    return null;
  }

  const queryString = qIndex === -1 ? "" : hash.slice(qIndex + 1);
  const params = new URLSearchParams(queryString);

  const rawIn = params.get("in") ?? "";

  let output: ConvertOutputFormat = "svg";
  let parseError: string | undefined;

  const outputParam = params.get("output")?.trim().toLowerCase();
  if (outputParam) {
    if (outputParam === "svg" || outputParam === "png" || outputParam === "sql") {
      output = outputParam;
    } else {
      parseError = `Unsupported output format "${params.get("output")}". Expected PNG, SVG, or SQL.`;
    }
  }

  const themeParam = params.get("theme")?.trim().toLowerCase() as ConvertTheme | undefined;
  const theme = themeParam && VALID_THEMES.has(themeParam) ? themeParam : undefined;

  const notationParam = params.get("notation")?.trim().toLowerCase() as ConvertNotation | undefined;
  const notation = notationParam && VALID_NOTATIONS.has(notationParam) ? notationParam : undefined;

  const dialectParam = params.get("dialect")?.trim().toLowerCase() as ConvertSqlDialect | undefined;
  const dialectExplicit = Boolean(dialectParam && VALID_DIALECTS.has(dialectParam));
  const dialect: ConvertSqlDialect = dialectExplicit ? dialectParam! : "postgresql";

  let scale = 2;
  const scaleParam = params.get("scale");
  if (scaleParam !== null && scaleParam.trim() !== "") {
    const parsedScale = Number(scaleParam);
    if (Number.isFinite(parsedScale)) {
      scale = Math.min(4, Math.max(1, parsedScale));
    }
  }

  const filename = sanitizeFilename(params.get("filename"), "neko-diagram");

  const downloadParam = params.get("download")?.trim().toLowerCase();
  const download = !(downloadParam === "false" || downloadParam === "0");

  return {
    rawIn,
    output,
    theme,
    notation,
    dialect,
    dialectExplicit,
    scale,
    filename,
    download,
    parseError
  };
}

/**
 * Builds a shareable `#/convert?...` URL from a base URL, DSL source, and export options.
 */
export function buildConvertUrl(
  baseUrl: string,
  dsl: string,
  options: BuildConvertUrlOptions
): string {
  const cleanBase = baseUrl.split("#")[0];
  const encoded = encodeDslToBase64(dsl, true);
  const parts: string[] = [
    `in=${encoded}`,
    `output=${options.output.toUpperCase()}`
  ];

  if (options.theme && VALID_THEMES.has(options.theme)) {
    parts.push(`theme=${encodeURIComponent(options.theme)}`);
  }
  if (options.notation && VALID_NOTATIONS.has(options.notation)) {
    parts.push(`notation=${encodeURIComponent(options.notation)}`);
  }
  if (options.output === "sql" && options.dialect && VALID_DIALECTS.has(options.dialect)) {
    parts.push(`dialect=${encodeURIComponent(options.dialect)}`);
  }
  if (options.output === "png" && options.scale !== undefined && options.scale !== 2) {
    const clamped = Math.min(4, Math.max(1, options.scale));
    parts.push(`scale=${clamped}`);
  }
  if (options.filename) {
    parts.push(`filename=${encodeURIComponent(sanitizeFilename(options.filename))}`);
  }
  if (options.download === false) {
    parts.push("download=false");
  }

  return `${cleanBase}#/convert?${parts.join("&")}`;
}
