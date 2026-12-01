import { describe, it, expect } from "vitest";
import {
  parseDSL,
  validateConceptualDiagram,
  applyConceptualDiagnosticFix,
  normalizeConceptualDiagram
} from "./index";

describe("Conceptual Semantic Notation Linter", () => {
  it("reports zero diagnostics on a clean Heuser diagram (including derived attributes)", () => {
    const ast = parseDSL(`
      chenER
      notacao heuser
      entidade Cliente {
        id chave
        nome
        idade derivado
        telefones multivalorado
      }
      entidade Pedido { id chave }
      relacionamento Realiza
      Cliente -- Realiza : (1,1)
      Realiza -- Pedido : (0,N)
    `);
    expect(validateConceptualDiagram(ast)).toEqual([]);
  });

  it("reports zero diagnostics on a clean Peter Chen diagram", () => {
    const ast = parseDSL(`
      chenER
      notacao chen
      entidade Cliente { id chave }
      entidade Pedido { id chave }
      relacionamento Realiza
      Cliente -- Realiza : 1
      Realiza == Pedido : N
    `);
    expect(validateConceptualDiagram(ast)).toEqual([]);
  });

  it("detects double line (==) and simple cardinality in Heuser mode and fixes them", () => {
    const ast = parseDSL(`
      chenER
      notacao heuser
      entidade Cliente { id chave }
      entidade Pedido { id chave }
      relacionamento Realiza
      Cliente == Realiza : 1
      Realiza -- Pedido : N
    `);

    const diags = validateConceptualDiagram(ast);
    const codes = diags.map((d) => d.code);
    expect(codes).toContain("DOUBLE_LINE_IN_HEUSER");
    expect(codes).toContain("SIMPLE_CARD_IN_HEUSER");

    // Apply per-diagnostic fix on first edge
    const firstDiag = diags.find((d) => d.code === "DOUBLE_LINE_IN_HEUSER")!;
    applyConceptualDiagnosticFix(ast, firstDiag);
    expect(ast.connections[0].participation).toBe("partial");
    expect(ast.connections[0].cardinality).toBe("(1,1)");

    // Normalize all remaining issues
    normalizeConceptualDiagram(ast);
    expect(validateConceptualDiagram(ast)).toEqual([]);
  });

  it("detects (min, max) cardinalities in explicit Chen mode and fixes them", () => {
    const ast = parseDSL(`
      chenER
      notation chen
      entity Customer { id key }
      entity Order { id key }
      relationship Places
      Customer -- Places : (1,1)
      Places -- Order : (0,N)
    `);

    const diags = validateConceptualDiagram(ast);
    expect(diags.filter((d) => d.code === "MINMAX_IN_CHEN").length).toBe(2);

    normalizeConceptualDiagram(ast);
    expect(ast.config.notation).toBe("chen");
    expect(ast.connections[0].cardinality).toBe("1");
    expect(ast.connections[1].cardinality).toBe("N");
    expect(ast.connections[1].participation).toBe("total");
    expect(validateConceptualDiagram(ast)).toEqual([]);
  });

  it("detects contradictory total line (==) combined with min=0", () => {
    const ast = parseDSL(`
      chenER
      notacao heuser
      entidade A { id chave }
      entidade B { id chave }
      relacionamento R
      A == R : (0,N)
      R -- B : (1,1)
    `);

    const diags = validateConceptualDiagram(ast);
    expect(diags.some((d) => d.code === "CONTRADICTORY_MIN_TOTAL")).toBe(true);

    applyConceptualDiagnosticFix(ast, diags[0]);
    expect(ast.connections[0].participation).toBe("partial");
    expect(ast.connections[0].cardinality).toBe("(0,N)");
    expect(validateConceptualDiagram(ast)).toEqual([]);
  });

  it("detects mixed notations in the same diagram and implicit notation mismatch", () => {
    const mixedAst = parseDSL(`
      chenER
      notacao heuser
      entidade A { id chave }
      entidade B { id chave }
      relacionamento R
      A -- R : (1,1)
      R -- B : N
    `);
    const mixedDiags = validateConceptualDiagram(mixedAst);
    expect(mixedDiags.some((d) => d.code === "MIXED_NOTATIONS")).toBe(true);

    const implicitAst = parseDSL(`
      chenER
      entidade A { id chave }
      entidade B { id chave }
      relacionamento R
      A -- R : (1,1)
      R -- B : (0,N)
    `);
    const implicitDiags = validateConceptualDiagram(implicitAst);
    expect(implicitDiags.length).toBe(1);
    expect(implicitDiags[0].code).toBe("IMPLICIT_NOTATION_MISMATCH");
    expect(implicitDiags[0].severity).toBe("warning");

    applyConceptualDiagnosticFix(implicitAst, implicitDiags[0]);
    expect(implicitAst.config.notation).toBe("heuser");
    expect(validateConceptualDiagram(implicitAst)).toEqual([]);
  });
});
