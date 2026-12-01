import { ChenAST, ConceptualNotation, Connection } from "./types";

export interface ParsedMinMax {
  min: number;
  max: string;
}

/**
 * Parses a parenthesized `(min, max)` cardinality string such as `(0,1)`, `(1,1)`, `(0,N)`, `(1,n)`, `(1,5)`.
 * Returns `null` if the string is not in `(min, max)` format.
 */
export function parseMinMaxCardinality(card: string | null | undefined): ParsedMinMax | null {
  if (!card) return null;
  const match = card.trim().match(/^\(\s*(\d+)\s*,\s*([0-9]+|[nNmM*])\s*\)$/);
  if (!match) return null;
  const min = parseInt(match[1], 10);
  const rawMax = match[2];
  const max = rawMax === "*" ? "N" : /[nm]/i.test(rawMax) ? rawMax.toUpperCase() : rawMax;
  return { min, max };
}

/**
 * Formats a `(min, max)` pair as a canonical parenthesized cardinality label.
 */
export function formatMinMaxCardinality(min: number, max: string): string {
  const safeMin = Number.isFinite(min) && min >= 0 ? Math.floor(min) : 0;
  const normMax = max === "*" ? "N" : /[nm]/i.test(max) ? max.toUpperCase() : max || "1";
  return `(${safeMin},${normMax})`;
}

/**
 * Extracts the upper-bound cardinality token (`1`, `N`, `M`, or numeric bound) from a Chen or `(min, max)` label.
 */
export function extractMaxCardinality(card: string | null | undefined): string {
  const parsed = parseMinMaxCardinality(card);
  if (parsed) return parsed.max;
  if (!card || !card.trim()) return "1";
  const cleaned = card.trim();
  if (/^\d+$/.test(cleaned)) return cleaned;
  if (/^m$/i.test(cleaned)) return "M";
  if (/[nm*]/i.test(cleaned)) return "N";
  return "1";
}

/**
 * Converts a Conceptual `ChenAST` explicitly between Classic Chen (`1` / `N` + `--`/`==`)
 * and Look-Across `(min, max)` (`(0,1)`, `(1,1)`, `(0,N)`, `(1,N)` on single lines `--`).
 *
 * In binary look-across relationships (brModelo style):
 *   Chen:   Cliente --1-- <Realiza> ==N== Pedido
 *   MinMax: Cliente --(1,1)-- <Realiza> --(0,N)-- Pedido
 */
export function convertConceptualNotation(ast: ChenAST, target: ConceptualNotation): ChenAST {
  ast.config.notation = target;

  const relIds = new Set(ast.relationships.map((r) => r.id));
  const noteIds = new Set((ast.notes || []).map((n) => n.id));

  // Group relationship connections by relationship ID
  const byRel = new Map<string, Connection[]>();
  for (const conn of ast.connections) {
    if (noteIds.has(conn.from) || noteIds.has(conn.to)) continue;
    let relId: string | null = null;
    if (relIds.has(conn.from) && !relIds.has(conn.to)) {
      relId = conn.from;
    } else if (relIds.has(conn.to) && !relIds.has(conn.from)) {
      relId = conn.to;
    }
    if (!relId) continue;
    const list = byRel.get(relId) || [];
    list.push(conn);
    byRel.set(relId, list);
  }

  for (const conns of byRel.values()) {
    if (target === "minmax") {
      if (conns.length === 2) {
        const [c0, c1] = conns;
        const p0 = parseMinMaxCardinality(c0.cardinality);
        const p1 = parseMinMaxCardinality(c1.cardinality);

        const min0 = p0 ? p0.min : c1.participation === "total" ? 1 : 0;
        const max0 = p0 ? p0.max : extractMaxCardinality(c0.cardinality);
        const min1 = p1 ? p1.min : c0.participation === "total" ? 1 : 0;
        const max1 = p1 ? p1.max : extractMaxCardinality(c1.cardinality);

        c0.cardinality = formatMinMaxCardinality(min0, max0);
        c0.participation = "partial";
        c1.cardinality = formatMinMaxCardinality(min1, max1);
        c1.participation = "partial";
      } else {
        for (const c of conns) {
          const p = parseMinMaxCardinality(c.cardinality);
          const min = p ? p.min : c.participation === "total" ? 1 : 0;
          const max = p ? p.max : extractMaxCardinality(c.cardinality);
          c.cardinality = formatMinMaxCardinality(min, max);
          c.participation = "partial";
        }
      }
    } else {
      // target === "chen"
      if (conns.length === 2) {
        const [c0, c1] = conns;
        const p0 = parseMinMaxCardinality(c0.cardinality);
        const p1 = parseMinMaxCardinality(c1.cardinality);

        if (p0) {
          c0.cardinality = p0.max;
          c1.participation = p0.min >= 1 ? "total" : "partial";
        }
        if (p1) {
          c1.cardinality = p1.max;
          c0.participation = p1.min >= 1 ? "total" : "partial";
        }
      } else {
        for (const c of conns) {
          const p = parseMinMaxCardinality(c.cardinality);
          if (p) {
            c.cardinality = p.max;
            c.participation = p.min >= 1 ? "total" : "partial";
          }
        }
      }
    }
  }

  return ast;
}
