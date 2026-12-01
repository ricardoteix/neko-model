import { describe, test, expect } from "vitest";
import { render } from "./index";

describe("Chen ER Renderer Tests", () => {
  test("Should render a full diagram from DSL to SVG with CSS variables", () => {
    const dsl = `
      chenER
      theme dark
      
      entity Customer [fill: red] {
        name key
        phones multivalued
      }
      
      weak_entity Order
      relationship Places
      
      Customer == Places : "1"
      Places -- Order : "N"
    `;

    const svg = render(dsl);

    // Should output a valid SVG document
    expect(svg).toContain("<svg");
    expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain("</svg>");

    // Should contain styling stylesheet
    expect(svg).toContain("<style>");
    expect(svg).toContain("--chen-bg");

    // Should render Customer entity with custom fill inline style override
    expect(svg).toContain('class="chen-entity" style="fill: red;"');

    // Should contain primary key styles and class
    expect(svg).toContain('class="chen-attribute-key"');
    expect(svg).toContain('class="chen-text chen-attribute-key-text"');

    // Should contain multivalued double-border ellipses
    expect(svg).toContain('class="chen-attribute-double-outer"');
    expect(svg).toContain('class="chen-attribute-double-inner"');

    // Should contain weak entity rectangles
    expect(svg).toContain('class="chen-weak-entity-outer"');
    expect(svg).toContain('class="chen-weak-entity-inner"');

    // Should contain relationship polygon
    expect(svg).toContain('class="chen-relationship"');

    // Should render double line (total participation) for Customer == Places
    // Expecting multiple line elements under edge group
    expect(svg).toContain('<line x1="');
  });

  test("Should render specialization in Peter Chen (Elmasri) mode as a circle with subset arcs and total double line", () => {
    const dsl = `
      chenER
      notation chen
      specialization EmployeeType {
        type: disjoint
        participation: total
        superclass: Employee
        subclasses: Manager
      }
      entity Employee
      entity Manager
    `;

    const svg = render(dsl);

    expect(svg).toContain('data-notation="chen"');
    expect(svg).toContain('class="chen-spec-circle"');
    expect(svg).toContain(">d</text>");
    expect(svg).toContain('class="chen-spec-subset-arc"');
    // Superclass edge has total participation -> 2 parallel lines
    const superEdge = svg.match(/data-from="Employee" data-to="EmployeeType"[\s\S]*?<\/g>/)?.[0] || "";
    expect((superEdge.match(/class="chen-line"/g) || []).length).toBe(2);
  });

  test("Should render Heuser (brModelo) visual school faithfully (lollipop attributes, single-border weak entities, and locale triangle)", () => {
    const dsl = `
      chenER
      notacao heuser
      entidade Funcionario {
        id chave
        nome
        telefones multivalorado
        idade derivado
      }
      entidade_fraca Dependente {
        seq chave_parcial
      }
      relacionamento_identificador Possui
      Funcionario -- Possui : (1,1)
      Possui -- Dependente : (0,N)
      especializacao TipoFunc {
        tipo: disjunta
        participacao: total
        superclasse: Funcionario
        subclasses: Gerente
      }
      entidade Gerente
    `;

    const svgPt = render(dsl, { lang: "pt-br" });
    expect(svgPt).toContain('data-notation="heuser"');
    // Heuser lollipop attributes (no Chen ellipses)
    expect(svgPt).not.toContain("<ellipse");
    expect(svgPt).toContain("heuser-attr-key");
    expect(svgPt).toContain("heuser-attr-partial-fill");
    expect(svgPt).toContain("(1,n)");
    expect(svgPt).toContain("heuser-derived-stem");
    // Weak entity & identifying relationship use single borders + identifying dot marker
    expect(svgPt).not.toContain('class="chen-weak-entity-inner"');
    expect(svgPt).not.toContain('class="chen-ident-relationship-inner"');
    expect(svgPt).toContain("heuser-ident-marker");
    // Heuser PT-BR specialization triangle: (t, e)
    expect(svgPt).toContain("chen-spec-triangle");
    expect(svgPt).toContain("(t, e)");
    expect(svgPt).toContain('marker-end="url(#chen-arrow)"');

    // EN locale renders (t, d)
    const svgEn = render(dsl, { lang: "en" });
    expect(svgEn).toContain("(t, d)");
  });

  test("Should inject theme variables correctly based on selected theme", () => {
    const dsl = `
      chenER
      theme forest
      entity Employee
    `;

    const svg = render(dsl);
    
    // Forest theme should inject specific forest colors
    expect(svg).toContain("--chen-entity-fill: #e8f5e9");
    expect(svg).toContain("--chen-entity-stroke: #2e7d32");
    expect(svg).toContain("--chen-attribute-key-fill: #f0e68c");
  });

  test("Should render dynamic non-zero viewBox when manual positions extend into negative space", () => {
    const dsl = `
      chenER
      entity Customer [pos: 0, 0] {
        name key
        address
      }
    `;

    const svg = render(dsl);

    // Should contain a viewBox with negative origin instead of fixed "0 0"
    const viewBoxMatch = svg.match(/viewBox="(-?\d+)\s+(-?\d+)\s+(\d+)\s+(\d+)"/);
    expect(viewBoxMatch).not.toBeNull();
    const [, minX, minY, width, height] = viewBoxMatch!;
    expect(Number(minX)).toBeLessThan(0);
    expect(Number(minY)).toBeLessThan(0);
    expect(Number(width)).toBeGreaterThan(150);
    expect(Number(height)).toBeGreaterThan(150);
  });
});
