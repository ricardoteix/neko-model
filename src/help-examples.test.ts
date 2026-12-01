import { describe, it, expect } from "vitest";
import {
  detectDiagramKind,
  parseDSL,
  parseMinMaxCardinality,
  validateConceptualDiagram,
  layoutDiagram,
  parseLogicalDSL,
  layoutLogicalDiagram,
  render
} from "./index";
import { HELP_ITEMS } from "../playground/help-examples";

describe("Help & Examples Catalog Validation", () => {
  it("should contain educational items across all conceptual and logical categories", () => {
    expect(HELP_ITEMS.length).toBeGreaterThanOrEqual(13);
    const categories = new Set(HELP_ITEMS.map((item) => item.category));
    expect(categories.has("entities")).toBe(true);
    expect(categories.has("relationships")).toBe(true);
    expect(categories.has("participation")).toBe(true);
    expect(categories.has("specialization")).toBe(true);
    expect(categories.has("miniworlds")).toBe(true);
    expect(categories.has("logical")).toBe(true);
  });

  const validateCode = (id: string, code: string) => {
    const kind = detectDiagramKind(code);
    if (kind === "logical") {
      const ast = parseLogicalDSL(code);
      expect(ast).toBeDefined();
      const layout = layoutLogicalDiagram(ast);
      expect(layout).toBeDefined();
      if (id !== "logical-blank") {
        expect(layout.tables.size).toBeGreaterThan(0);
      }
    } else {
      const ast = parseDSL(code);
      expect(ast).toBeDefined();
      expect(ast.config.notation).toBe("heuser");
      expect(validateConceptualDiagram(ast)).toEqual([]);
      const relIds = new Set(ast.relationships.map((r) => r.id));
      for (const conn of ast.connections) {
        if (relIds.has(conn.from) || relIds.has(conn.to)) {
          expect(conn.participation).toBe("partial");
          expect(parseMinMaxCardinality(conn.cardinality)).not.toBeNull();
        }
      }
      const layout = layoutDiagram(ast);
      expect(layout).toBeDefined();
      if (id !== "blank-canvas") {
        expect(layout.nodes.size).toBeGreaterThan(0);
      }
    }
    const svg = render(code);
    expect(svg).toContain("<svg");
  };

  for (const item of HELP_ITEMS) {
    it(`should successfully parse, layout, and render PT-BR example for ${item.id}`, () => {
      validateCode(item.id, item.code["pt-br"]);
    });

    it(`should successfully parse, layout, and render EN example for ${item.id}`, () => {
      validateCode(item.id, item.code.en);
    });
  }
});
