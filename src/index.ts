import { LayoutOptions, RenderOptions } from "./types";
import { parseDSL } from "./parser";
import { layoutDiagram } from "./layout";
import { renderSVG } from "./renderer";
import { DiagramKind, LogicalNotation, LogicalRenderOptions } from "./logical/types";
import { parseLogicalDSL } from "./logical/parser";
import { layoutLogicalDiagram } from "./logical/layout";
import { renderLogicalSVG } from "./logical/renderer";

/**
 * Detects whether a DSL code string describes a Conceptual (Chen) or Logical (Relational) diagram.
 */
export function detectDiagramKind(code: string): DiagramKind {
  const lines = code.split(/\r?\n/);
  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("%%")) continue;
    const firstWord = trimmed.split(/\s+/)[0].toLowerCase();
    if (firstWord === "logicaler" || firstWord === "modelologico" || firstWord === "logicoer") {
      return "logical";
    }
    return "conceptual";
  }
  return "conceptual";
}

/**
 * Converts a human-readable diagram title (e.g. "Sistema de Gestão — Clínica")
 * into a clean, portable ASCII filename slug ("sistema-de-gestao-clinica").
 */
export function slugifyDiagramTitle(title?: string | null, fallback = "diagrama"): string {
  if (!title || !title.trim()) return fallback;
  const slug = title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || fallback;
}

/**
 * Parses, lays out, and renders a Chen ER or Logical ER diagram DSL string into an SVG string.
 * @param code The diagram DSL string (`chenER` or `logicalER` / `modeloLogico`).
 * @param options Combined options for layout and rendering overrides.
 * @returns The generated SVG document as a string.
 */
export function render(
  code: string,
  options?: LayoutOptions & RenderOptions & { notation?: LogicalNotation }
): string {
  const kind = detectDiagramKind(code);

  if (kind === "logical") {
    const ast = parseLogicalDSL(code);
    const graph = layoutLogicalDiagram(ast);
    const renderOpt: LogicalRenderOptions = {
      title: options?.title ?? ast.config.title,
      theme: options?.theme || ast.config.theme || "default",
      notation: options?.notation || ast.config.notation || "both",
      interactive: options?.interactive
    };
    return renderLogicalSVG(graph, renderOpt);
  }

  const ast = parseDSL(code);

  const layoutOpt: LayoutOptions = {
    layout: ast.config.layout || options?.layout || "default",
    conceptualNotation: ast.config.notation || options?.conceptualNotation,
    ...options
  };

  const renderOpt: RenderOptions = {
    title: options?.title ?? ast.config.title,
    theme: ast.config.theme || options?.theme || "default",
    conceptualNotation: ast.config.notation || options?.conceptualNotation,
    lang: options?.lang,
    ...options
  };

  const graph = layoutDiagram(ast, layoutOpt);
  return renderSVG(graph, renderOpt);
}

export { parseDSL } from "./parser";
export { layoutDiagram } from "./layout";
export { renderSVG } from "./renderer";
export { stringifyAST } from "./serializer";
export { DEFAULT_NOTE_FILL } from "./note-renderer";
export {
  normalizeConceptualNotation,
  isHeuserNotation,
  parseMinMaxCardinality,
  formatMinMaxCardinality,
  extractMaxCardinality,
  convertConceptualNotation,
  summarizeConceptualConversion
} from "./conceptual-notation";
export type { ParsedMinMax, ConceptualConversionSummary } from "./conceptual-notation";
export {
  validateConceptualDiagram,
  applyConceptualDiagnosticFix,
  normalizeConceptualDiagram
} from "./conceptual-linter";
export type {
  ConceptualLintSeverity,
  ConceptualLintCode,
  ConceptualLintFixAction,
  ConceptualDiagnosticTarget,
  ConceptualDiagnostic
} from "./conceptual-linter";
export * from "./types";

// Logical ER exports
export { parseLogicalDSL } from "./logical/parser";
export { stringifyLogicalAST } from "./logical/serializer";
export { layoutLogicalDiagram } from "./logical/layout";
export { renderLogicalSVG, renderLogicalRelationInner, renderLogicalViewDependencyInner } from "./logical/renderer";
export { convertConceptualToLogical, inferSqlType } from "./logical/converter";
export type {
  SpecializationStrategy,
  ConversionOptions,
  ConversionSummary,
  ConversionResult
} from "./logical/converter";
export {
  generateSQL,
  SQL_TYPES_BY_DIALECT,
  getSqlTypesForDialect
} from "./logical/sql-generator";
export type {
  SqlDialect,
  SqlOnDeleteAction,
  SqlGenerateOptions
} from "./logical/sql-generator";
export * from "./logical/view-columns";
export * from "./logical/types";
