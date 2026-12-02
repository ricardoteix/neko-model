import { describe, it, expect } from "vitest";
import {
  parseDSL,
  stringifyAST,
  parseLogicalDSL,
  stringifyLogicalAST,
  convertConceptualToLogical,
  render,
  slugifyDiagramTitle
} from "./index";

describe("Diagram Title & Slugged Filename", () => {
  it("slugifies accented PT-BR and punctuation titles into portable filenames", () => {
    expect(slugifyDiagramTitle("Sistema de Gestão — Clínica")).toBe("sistema-de-gestao-clinica");
    expect(slugifyDiagramTitle("  Empresa Neko (v2)  ")).toBe("empresa-neko-v2");
    expect(slugifyDiagramTitle("Biblioteca Universitária")).toBe("biblioteca-universitaria");
    expect(slugifyDiagramTitle("", "diagrama")).toBe("diagrama");
    expect(slugifyDiagramTitle("   ---   ", "modelo-logico")).toBe("modelo-logico");
  });

  it("parses and round-trips conceptual title/titulo/nome without breaking attributes named nome or titulo", () => {
    const dsl = `
      chenER
      titulo "Sistema de Gestão — Clínica"
      notacao heuser

      entidade Paciente {
        id chave
        nome
        titulo
      }

      entidade Titulo {
        codigo chave
      }

      relacionamento Possui

      Titulo -- Possui : (1,1)
      Possui -- Paciente : (0,N)
    `;

    const ast = parseDSL(dsl);
    expect(ast.config.title).toBe("Sistema de Gestão — Clínica");
    expect(ast.entities[0].attributes.map((a) => a.id)).toEqual(["id", "nome", "titulo"]);
    expect(ast.entities[1].id).toBe("Titulo");
    expect(ast.connections[0].from).toBe("Titulo");

    const serialized = stringifyAST(ast);
    expect(serialized).toContain('title "Sistema de Gestão — Clínica"');

    const reparsed = parseDSL(serialized);
    expect(reparsed.config.title).toBe("Sistema de Gestão — Clínica");
  });

  it("supports unquoted conceptual title/nome directives", () => {
    const ast = parseDSL(`
      chenER
      nome Empresa Neko
      notacao heuser
      entidade Cliente { id chave }
    `);
    expect(ast.config.title).toBe("Empresa Neko");
  });

  it("parses and round-trips logical title/titulo/nome and preserves title on Conceptual -> Logical conversion", () => {
    const logicalDsl = `
      modeloLogico
      titulo "Clínica Médica"
      dialeto postgresql
      tabela Paciente {
        id: int [pk, not null]
        nome: varchar(100)
        titulo: varchar(50)
      }
    `;

    const lAst = parseLogicalDSL(logicalDsl);
    expect(lAst.config.title).toBe("Clínica Médica");
    expect(lAst.tables[0].columns.map((c) => c.name)).toEqual(["id", "nome", "titulo"]);

    const serialized = stringifyLogicalAST(lAst);
    expect(serialized).toContain('title "Clínica Médica"');
    expect(parseLogicalDSL(serialized).config.title).toBe("Clínica Médica");

    // Conceptual -> Logical conversion preserves title
    const cAst = parseDSL(`
      chenER
      titulo "Loja Virtual"
      notacao heuser
      entidade Cliente { id chave }
    `);
    const conv = convertConceptualToLogical(cAst, { lang: "pt-br" });
    expect(conv.ast.config.title).toBe("Loja Virtual");
  });

  it("renders diagram title inside Conceptual and Logical SVGs only when present", () => {
    const titledChen = render(`
      chenER
      titulo "Empresa Neko"
      notacao heuser
      entidade Funcionario { id chave }
    `);
    expect(titledChen).toContain('class="diagram-title-text"');
    expect(titledChen).toContain("Empresa Neko");
    expect(titledChen).toContain('class="diagram-title-underline"');

    // Interactive canvas stays clean (title only drawn on static exports)
    const interactiveChen = render(
      `
      chenER
      titulo "Empresa Neko"
      notacao heuser
      entidade Funcionario { id chave }
    `,
      { interactive: true }
    );
    expect(interactiveChen).not.toContain('data-role="diagram-title"');

    const untitledChen = render(`
      chenER
      notacao heuser
      entidade Funcionario { id chave }
    `);
    expect(untitledChen).not.toContain('data-role="diagram-title"');

    const titledLogical = render(`
      logicalER
      title "Order Management"
      table Customer {
        id: int [pk, not null]
      }
    `);
    expect(titledLogical).toContain('class="diagram-title-text"');
    expect(titledLogical).toContain("Order Management");

    const interactiveLogical = render(
      `
      logicalER
      title "Order Management"
      table Customer {
        id: int [pk, not null]
      }
    `,
      { interactive: true }
    );
    expect(interactiveLogical).not.toContain('data-role="diagram-title"');

    const untitledLogical = render(`
      logicalER
      table Customer {
        id: int [pk, not null]
      }
    `);
    expect(untitledLogical).not.toContain('data-role="diagram-title"');
  });
});
