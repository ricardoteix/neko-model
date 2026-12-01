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
      theme: options?.theme || ast.config.theme || "default",
      notation: options?.notation || ast.config.notation || "both",
      interactive: options?.interactive
    };
    return renderLogicalSVG(graph, renderOpt);
  }

  const ast = parseDSL(code);

  const layoutOpt: LayoutOptions = {
    layout: ast.config.layout || options?.layout || "default",
    ...options
  };

  const renderOpt: RenderOptions = {
    theme: ast.config.theme || options?.theme || "default",
    ...options
  };

  const graph = layoutDiagram(ast, layoutOpt);
  return renderSVG(graph, renderOpt);
}

export { parseDSL } from "./parser";
export { layoutDiagram } from "./layout";
export { renderSVG } from "./renderer";
export { stringifyAST } from "./serializer";
export * from "./types";

// Logical ER exports
export { parseLogicalDSL } from "./logical/parser";
export { stringifyLogicalAST } from "./logical/serializer";
export { layoutLogicalDiagram } from "./logical/layout";
export { renderLogicalSVG } from "./logical/renderer";
export * from "./logical/types";
