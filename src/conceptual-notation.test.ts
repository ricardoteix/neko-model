import { describe, it, expect } from "vitest";
import {
  parseDSL,
  stringifyAST,
  render,
  parseMinMaxCardinality,
  formatMinMaxCardinality,
  convertConceptualNotation,
  summarizeConceptualConversion,
  convertConceptualToLogical
} from "./index";

describe("Conceptual Schools (Heuser vs Peter Chen)", () => {
  it("parses and round-trips notation heuser and backward-compatible aliases (minmax, brmodelo)", () => {
    const astPt = parseDSL(`
      chenER
      notacao heuser
      entidade Cliente { id chave }
      entidade Pedido { id chave }
      relacionamento Realiza
      Cliente -- Realiza : (1,1) "comprador"
      Realiza -- Pedido : (0,N)
    `);
    expect(astPt.config.notation).toBe("heuser");
    expect(astPt.connections[0].cardinality).toBe("(1,1)");
    expect(astPt.connections[0].role).toBe("comprador");
    expect(astPt.connections[1].cardinality).toBe("(0,N)");

    const serialized = stringifyAST(astPt);
    expect(serialized).toContain("notation heuser");
    expect(serialized).toContain(': (1,1) "comprador"');
    const reparsed = parseDSL(serialized);
    expect(reparsed.config.notation).toBe("heuser");
    expect(reparsed.connections[0].cardinality).toBe("(1,1)");
    expect(reparsed.connections[0].role).toBe("comprador");
    expect(reparsed.connections[1].cardinality).toBe("(0,N)");

    // Backward-compatible aliases normalize cleanly to "heuser"
    expect(parseDSL("chenER\nnotacao minmax\nentidade A\n").config.notation).toBe("heuser");
    expect(parseDSL("chenER\nnotation brmodelo\nentity A\n").config.notation).toBe("heuser");

    const astChen = parseDSL("chenER\nnotation chen\nentity A\n");
    expect(astChen.config.notation).toBe("chen");
  });

  it("parses and formats (min, max) pairs cleanly", () => {
    expect(parseMinMaxCardinality("(0,1)")).toEqual({ min: 0, max: "1" });
    expect(parseMinMaxCardinality("(1, n)")).toEqual({ min: 1, max: "N" });
    expect(parseMinMaxCardinality("(0, *)")).toEqual({ min: 0, max: "N" });
    expect(parseMinMaxCardinality("(1,5)")).toEqual({ min: 1, max: "5" });
    expect(parseMinMaxCardinality("N")).toBeNull();
    expect(formatMinMaxCardinality(0, "n")).toBe("(0,N)");
    expect(formatMinMaxCardinality(1, "1")).toBe("(1,1)");
  });

  it("losslessly converts binary Chen 1:N to look-across (min, max) and back", () => {
    const chenDsl = `
      chenER
      entidade Cliente { id chave }
      entidade Pedido { id chave }
      relacionamento Realiza
      nota N1 "Observacao"
      Cliente -- Realiza : 1
      Realiza == Pedido : N
      N1 -- Cliente
    `;

    const ast = parseDSL(chenDsl);
    const summary = summarizeConceptualConversion(ast, "heuser");
    expect(summary.from).toBe("chen");
    expect(summary.to).toBe("heuser");
    expect(summary.doubleLineConnections).toBe(1);
    expect(summary.cardinalitiesToConvert).toBe(2);
    expect(summary.attributeCount).toBe(2);

    convertConceptualNotation(ast, "minmax");

    expect(ast.config.notation).toBe("heuser");
    // Cliente side gets Pedido's total participation (1) + Cliente's max (1) => (1,1)
    expect(ast.connections[0].cardinality).toBe("(1,1)");
    expect(ast.connections[0].participation).toBe("partial");
    // Pedido side gets Cliente's partial participation (0) + Pedido's max (N) => (0,N)
    expect(ast.connections[1].cardinality).toBe("(0,N)");
    expect(ast.connections[1].participation).toBe("partial");
    // Sticky note link remains untouched
    expect(ast.connections[2].cardinality).toBeNull();

    // Idempotent when called again with "minmax"
    convertConceptualNotation(ast, "minmax");
    expect(ast.connections[0].cardinality).toBe("(1,1)");
    expect(ast.connections[1].cardinality).toBe("(0,N)");

    // Round-trip back to Classic Chen
    convertConceptualNotation(ast, "chen");
    expect(ast.config.notation).toBe("chen");
    expect(ast.connections[0].cardinality).toBe("1");
    expect(ast.connections[0].participation).toBe("partial");
    expect(ast.connections[1].cardinality).toBe("N");
    expect(ast.connections[1].participation).toBe("total");
  });

  it("renders single lines in minmax mode even if source connection used ==", () => {
    const dsl = `
      chenER
      notation minmax
      entity A { id key }
      entity B { id key }
      relationship R
      A == R : (1,1)
      R == B : (0,N)
    `;
    const svg = render(dsl);
    expect(svg).toContain("(1,1)");
    expect(svg).toContain("(0,N)");
    // Each edge group for A--R and R--B should contain only 1 <line class="chen-line">, not 2 parallel lines
    const edgeAR = svg.match(/data-from="A" data-to="R"[\s\S]*?<\/g>/)?.[0] || "";
    const lineCountAR = (edgeAR.match(/class="chen-line"/g) || []).length;
    expect(lineCountAR).toBe(1);
  });

  it("converts minmax look-across 1:N, 1:1, N:M, and weak entities accurately to Logical model", () => {
    // 1:N -> Cliente (1,1) -- Realiza -- (0,N) Pedido
    const ast1N = parseDSL(`
      chenER
      notacao minmax
      entidade Cliente { id chave }
      entidade Pedido { id chave }
      relacionamento Realiza
      Cliente -- Realiza : (1,1)
      Realiza -- Pedido : (0,N)
    `);
    const res1N = convertConceptualToLogical(ast1N, { lang: "pt-br" });
    const pedido = res1N.ast.tables.find((t) => t.id === "Pedido")!;
    const fkCliente = pedido.columns.find((c) => c.isFk)!;
    expect(fkCliente.isNotNull).toBe(true);
    expect(res1N.ast.relations[0]).toMatchObject({
      from: "Cliente",
      to: "Pedido",
      fromCard: "1",
      toCard: "0..N"
    });

    // 1:1 -> Pessoa (1,1) -- Possui -- (0,1) Passaporte
    const ast11 = parseDSL(`
      chenER
      notacao minmax
      entidade Pessoa { id chave }
      entidade Passaporte { numero chave }
      relacionamento Possui
      Pessoa -- Possui : (1,1)
      Possui -- Passaporte : (0,1)
    `);
    const res11 = convertConceptualToLogical(ast11, { lang: "pt-br" });
    const passaporte = res11.ast.tables.find((t) => t.id === "Passaporte")!;
    const fkPessoa = passaporte.columns.find((c) => c.isFk)!;
    expect(fkPessoa.isNotNull).toBe(true);
    expect(fkPessoa.isUnique).toBe(true);
    expect(res11.ast.relations[0]).toMatchObject({
      from: "Pessoa",
      to: "Passaporte",
      fromCard: "1",
      toCard: "0..1"
    });

    // N:M -> Aluno (0,N) -- Cursa -- (1,M) Disciplina
    const astNM = parseDSL(`
      chenER
      notacao minmax
      entidade Aluno { id chave }
      entidade Disciplina { id chave }
      relacionamento Cursa
      Aluno -- Cursa : (0,N)
      Cursa -- Disciplina : (1,M)
    `);
    const resNM = convertConceptualToLogical(astNM, { lang: "pt-br" });
    const alunoRel = resNM.ast.relations.find((r) => r.from === "Aluno")!;
    const discRel = resNM.ast.relations.find((r) => r.from === "Disciplina")!;
    expect(alunoRel.toCard).toBe("1..N");
    expect(discRel.toCard).toBe("0..N");

    // Weak entity -> Cliente (1,1) -- Possui -- (1,N) Dependente
    const astWeak = parseDSL(`
      chenER
      notacao minmax
      entidade Cliente { id chave }
      entidade_fraca Dependente { nome chave_parcial }
      relacionamento_identificador Possui
      Cliente -- Possui : (1,1)
      Possui -- Dependente : (1,N)
    `);
    const resWeak = convertConceptualToLogical(astWeak, { lang: "pt-br" });
    expect(resWeak.ast.relations[0]).toMatchObject({
      from: "Cliente",
      to: "Dependente",
      fromCard: "1",
      toCard: "1..N",
      identifying: true
    });
  });
});
