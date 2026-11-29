import { describe, it, expect } from "vitest";
import { parseDSL, layoutDiagram, render } from "./index";
import { HELP_ITEMS } from "../playground/help-examples";

describe("Help & Examples Catalog Validation", () => {
  it("should contain at least 10 educational items across all categories", () => {
    expect(HELP_ITEMS.length).toBeGreaterThanOrEqual(10);
    const categories = new Set(HELP_ITEMS.map((item) => item.category));
    expect(categories.has("entities")).toBe(true);
    expect(categories.has("relationships")).toBe(true);
    expect(categories.has("participation")).toBe(true);
    expect(categories.has("specialization")).toBe(true);
    expect(categories.has("miniworlds")).toBe(true);
  });

  for (const item of HELP_ITEMS) {
    it(`should successfully parse, layout, and render PT-BR example for ${item.id}`, () => {
      const ast = parseDSL(item.code["pt-br"]);
      expect(ast).toBeDefined();
      const layout = layoutDiagram(ast);
      expect(layout).toBeDefined();
      if (item.id !== "blank-canvas") {
        expect(layout.nodes.size).toBeGreaterThan(0);
      }
      const svg = render(item.code["pt-br"]);
      expect(svg).toContain("<svg");
    });

    it(`should successfully parse, layout, and render EN example for ${item.id}`, () => {
      const ast = parseDSL(item.code.en);
      expect(ast).toBeDefined();
      const layout = layoutDiagram(ast);
      expect(layout).toBeDefined();
      if (item.id !== "blank-canvas") {
        expect(layout.nodes.size).toBeGreaterThan(0);
      }
      const svg = render(item.code.en);
      expect(svg).toContain("<svg");
    });
  }
});
