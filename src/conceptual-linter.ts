import { ChenAST, Connection } from "./types";
import {
  convertConceptualNotation,
  extractMaxCardinality,
  formatMinMaxCardinality,
  normalizeConceptualNotation,
  parseMinMaxCardinality
} from "./conceptual-notation";

export type ConceptualLintSeverity = "error" | "warning";

export type ConceptualLintCode =
  | "DOUBLE_LINE_IN_HEUSER"
  | "SIMPLE_CARD_IN_HEUSER"
  | "MINMAX_IN_CHEN"
  | "CONTRADICTORY_MIN_TOTAL"
  | "MIXED_NOTATIONS"
  | "IMPLICIT_NOTATION_MISMATCH";

export type ConceptualLintFixAction =
  | "convert-edge-to-heuser"
  | "convert-edge-to-chen"
  | "set-notation-heuser"
  | "normalize-all";

export type ConceptualDiagnosticTarget =
  | { kind: "diagram" }
  | { kind: "connection"; from: string; to: string; connectionIndex: number };

export interface ConceptualDiagnostic {
  id: string;
  code: ConceptualLintCode;
  severity: ConceptualLintSeverity;
  message: string;
  target: ConceptualDiagnosticTarget;
  params?: Record<string, string | number>;
  fixAction: ConceptualLintFixAction;
}

function getRelationshipConnections(ast: ChenAST): Array<{ conn: Connection; index: number; relId: string }> {
  const relIds = new Set(ast.relationships.map((r) => r.id));
  const noteIds = new Set((ast.notes || []).map((n) => n.id));
  const result: Array<{ conn: Connection; index: number; relId: string }> = [];

  for (let i = 0; i < ast.connections.length; i++) {
    const conn = ast.connections[i];
    if (noteIds.has(conn.from) || noteIds.has(conn.to)) continue;
    if (relIds.has(conn.from) && !relIds.has(conn.to)) {
      result.push({ conn, index: i, relId: conn.from });
    } else if (relIds.has(conn.to) && !relIds.has(conn.from)) {
      result.push({ conn, index: i, relId: conn.to });
    }
  }
  return result;
}

/**
 * Validates a Conceptual `ChenAST` against the active modeling school (`heuser` vs `chen`)
 * to prevent accidental hybrid or contradictory diagrams.
 *
 * Non-blocking: always returns diagnostics without throwing so live editing stays smooth.
 */
export function validateConceptualDiagram(ast: ChenAST): ConceptualDiagnostic[] {
  const diagnostics: ConceptualDiagnostic[] = [];
  const hasExplicitNotation = Boolean(ast.config?.notation);
  const school = normalizeConceptualNotation(ast.config?.notation);
  const relConns = getRelationshipConnections(ast);

  let minmaxCount = 0;
  let simpleCount = 0;
  let implicitMinMaxFound = false;

  for (const { conn, index } of relConns) {
    const parsedMM = parseMinMaxCardinality(conn.cardinality);
    const hasSimpleCard = Boolean(conn.cardinality && !parsedMM);

    if (parsedMM) minmaxCount++;
    else if (hasSimpleCard) simpleCount++;

    const edgeLabel = `${conn.from} → ${conn.to}`;

    // Rule 1: Direct semantic contradiction — total participation `==` with min = 0
    if (conn.participation === "total" && parsedMM && parsedMM.min === 0) {
      diagnostics.push({
        id: `contradictory_${index}`,
        code: "CONTRADICTORY_MIN_TOTAL",
        severity: "error",
        message: `Connection ${edgeLabel} combines total line (==) with optional minimum ${conn.cardinality}.`,
        target: { kind: "connection", from: conn.from, to: conn.to, connectionIndex: index },
        params: { from: conn.from, to: conn.to, card: conn.cardinality || "" },
        fixAction: school === "heuser" ? "convert-edge-to-heuser" : "convert-edge-to-chen"
      });
      continue;
    }

    if (school === "heuser") {
      // Rule 2: Total participation double line in Heuser mode
      if (conn.participation === "total") {
        diagnostics.push({
          id: `double_heuser_${index}`,
          code: "DOUBLE_LINE_IN_HEUSER",
          severity: "error",
          message: `Connection ${edgeLabel} uses Chen double line (==) in Heuser mode; use single line (--) with (min, max).`,
          target: { kind: "connection", from: conn.from, to: conn.to, connectionIndex: index },
          params: { from: conn.from, to: conn.to },
          fixAction: "convert-edge-to-heuser"
        });
      }

      // Rule 3: Simple Chen cardinality (1/N/M) in Heuser mode
      if (hasSimpleCard) {
        diagnostics.push({
          id: `simple_heuser_${index}`,
          code: "SIMPLE_CARD_IN_HEUSER",
          severity: "error",
          message: `Connection ${edgeLabel} uses simple Chen cardinality "${conn.cardinality}" in Heuser mode; expected (min, max).`,
          target: { kind: "connection", from: conn.from, to: conn.to, connectionIndex: index },
          params: { from: conn.from, to: conn.to, card: conn.cardinality || "" },
          fixAction: "convert-edge-to-heuser"
        });
      }
    } else {
      // school === "chen"
      if (parsedMM) {
        if (hasExplicitNotation) {
          // Rule 4: Explicit Chen diagram containing (min, max)
          diagnostics.push({
            id: `minmax_chen_${index}`,
            code: "MINMAX_IN_CHEN",
            severity: "error",
            message: `Connection ${edgeLabel} uses Heuser cardinality ${conn.cardinality} in a Chen diagram.`,
            target: { kind: "connection", from: conn.from, to: conn.to, connectionIndex: index },
            params: { from: conn.from, to: conn.to, card: conn.cardinality || "" },
            fixAction: "convert-edge-to-chen"
          });
        } else {
          implicitMinMaxFound = true;
        }
      }
    }
  }

  // Rule 5: Mixed (min, max) and simple Chen cardinalities in the same diagram
  if (minmaxCount > 0 && simpleCount > 0) {
    diagnostics.push({
      id: "mixed_notations",
      code: "MIXED_NOTATIONS",
      severity: "error",
      message: `Diagram mixes ${minmaxCount} Heuser (min, max) and ${simpleCount} Chen (1/N/M) relationship cardinalities.`,
      target: { kind: "diagram" },
      params: { minmaxCount, simpleCount },
      fixAction: "normalize-all"
    });
  } else if (implicitMinMaxFound && !hasExplicitNotation) {
    // Rule 6: Header omitted `notation` directive (defaults to Chen) while using (min, max)
    diagnostics.push({
      id: "implicit_notation_mismatch",
      code: "IMPLICIT_NOTATION_MISMATCH",
      severity: "warning",
      message: `Diagram uses (min, max) cardinalities without declaring "notation heuser" in the header.`,
      target: { kind: "diagram" },
      params: { count: minmaxCount },
      fixAction: "set-notation-heuser"
    });
  }

  return diagnostics;
}

/**
 * Applies a single diagnostic quick-fix directly to the AST.
 */
export function applyConceptualDiagnosticFix(
  ast: ChenAST,
  diagnostic: ConceptualDiagnostic
): ChenAST {
  if (diagnostic.fixAction === "set-notation-heuser") {
    convertConceptualNotation(ast, "heuser");
    return ast;
  }

  if (diagnostic.fixAction === "normalize-all") {
    return normalizeConceptualDiagram(ast);
  }

  if (diagnostic.target.kind === "connection") {
    const targetIndex = diagnostic.target.connectionIndex;
    const conn = ast.connections[targetIndex];
    if (!conn) return ast;

    const relConns = getRelationshipConnections(ast);
    const entry = relConns.find((e) => e.index === targetIndex);
    const siblings = entry ? relConns.filter((e) => e.relId === entry.relId) : [];
    const opposite =
      siblings.length === 2 ? siblings.find((e) => e.index !== entry?.index)?.conn : undefined;

    if (diagnostic.fixAction === "convert-edge-to-heuser") {
      const parsed = parseMinMaxCardinality(conn.cardinality);
      if (parsed) {
        conn.cardinality = formatMinMaxCardinality(parsed.min, parsed.max);
      } else {
        const min =
          opposite && opposite.participation === "total"
            ? 1
            : conn.participation === "total"
            ? 1
            : 0;
        const max = extractMaxCardinality(conn.cardinality);
        conn.cardinality = formatMinMaxCardinality(min, max);
      }
      conn.participation = "partial";
      return ast;
    }

    if (diagnostic.fixAction === "convert-edge-to-chen") {
      const parsed = parseMinMaxCardinality(conn.cardinality);
      if (parsed) {
        conn.cardinality = parsed.max;
        if (opposite && siblings.length === 2) {
          opposite.participation = parsed.min >= 1 ? "total" : "partial";
          if (conn.participation === "total" && parsed.min === 0) {
            conn.participation = "partial";
          }
        } else {
          conn.participation = parsed.min >= 1 ? "total" : "partial";
        }
      }
      return ast;
    }
  }

  return ast;
}

/**
 * Normalizes the entire conceptual AST cleanly to its active school (or `"heuser"` if implicit with min-max),
 * resolving all hybrid diagnostics in one step.
 */
export function normalizeConceptualDiagram(ast: ChenAST): ChenAST {
  const hasExplicit = Boolean(ast.config?.notation);
  const school = normalizeConceptualNotation(ast.config?.notation);
  if (!hasExplicit) {
    const relConns = getRelationshipConnections(ast);
    const hasAnyMM = relConns.some((e) => parseMinMaxCardinality(e.conn.cardinality) !== null);
    convertConceptualNotation(ast, hasAnyMM ? "heuser" : "chen");
    return ast;
  }
  convertConceptualNotation(ast, school);
  return ast;
}
