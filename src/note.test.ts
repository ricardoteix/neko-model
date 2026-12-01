import { describe, it, expect } from "vitest";
import {
  DEFAULT_NOTE_FILL,
  parseDSL,
  stringifyAST,
  parseLogicalDSL,
  stringifyLogicalAST,
  convertConceptualToLogical,
  generateSQL,
  render
} from "./index";

describe("Diagram Sticky Notes (Conceptual & Logical)", () => {
  it("parses, round-trips, and renders multiline notes with default and custom colors in Conceptual mode", () => {
    const dsl = `
      chenER
      entidade Cliente {
        id chave
      }
      nota Nota_1 "Regra de negócio\\nCliente precisa de CPF válido" [pos: 320, 140]
      note Nota_2 "Observação azul" [pos: 540, 140] [fill: #dbeafe]
    `;

    const ast = parseDSL(dsl);
    expect(ast.notes).toHaveLength(2);
    expect(ast.notes![0].id).toBe("Nota_1");
    expect(ast.notes![0].text).toBe("Regra de negócio\nCliente precisa de CPF válido");
    expect(ast.notes![0].pos).toEqual({ x: 320, y: 140 });
    expect(ast.notes![0].style?.fill).toBe(DEFAULT_NOTE_FILL);

    expect(ast.notes![1].style?.fill).toBe("#dbeafe");

    // Round-trip serialization
    const serialized = stringifyAST(ast);
    const reparsed = parseDSL(serialized);
    expect(reparsed.notes).toHaveLength(2);
    expect(reparsed.notes![0].text).toBe("Regra de negócio\nCliente precisa de CPF válido");
    expect(reparsed.notes![1].style?.fill).toBe("#dbeafe");

    // SVG rendering
    const svg = render(serialized, { interactive: true });
    expect(svg).toContain('data-type="note"');
    expect(svg).toContain("diagram-note-body");
    expect(svg).toContain(DEFAULT_NOTE_FILL);
    expect(svg).toContain("#dbeafe");
    expect(svg).toContain("Regra de negócio");
  });

  it("parses, round-trips, and renders multiline notes in Logical mode", () => {
    const dsl = `
      modeloLogico
      tabela Pedido [pos: 200, 200] {
        id_pedido: int [pk, not null]
      }
      nota Nota_Logica "Índice composto recomendado\\nem (id_pedido)" [pos: 520, 200] [fill: #dcfce7]
    `;

    const ast = parseLogicalDSL(dsl);
    expect(ast.notes).toHaveLength(1);
    expect(ast.notes![0].id).toBe("Nota_Logica");
    expect(ast.notes![0].text).toBe("Índice composto recomendado\nem (id_pedido)");
    expect(ast.notes![0].pos).toEqual({ x: 520, y: 200 });
    expect(ast.notes![0].style?.fill).toBe("#dcfce7");

    const serialized = stringifyLogicalAST(ast);
    const reparsed = parseLogicalDSL(serialized);
    expect(reparsed.notes).toHaveLength(1);
    expect(reparsed.notes![0].text).toBe("Índice composto recomendado\nem (id_pedido)");

    const svg = render(serialized);
    expect(svg).toContain('data-type="note"');
    expect(svg).toContain("#dcfce7");
    expect(svg).toContain("Índice composto recomendado");
  });

  it("preserves sticky notes during Conceptual to Logical conversion", () => {
    const chenAst = parseDSL(`
      chenER
      entidade Usuario {
        id chave
      }
      nota RegraAuth "Senha armazenada com hash bcrypt" [fill: #fef9c3]
    `);

    const { ast: logicalAst } = convertConceptualToLogical(chenAst, { lang: "pt-br" });
    expect(logicalAst.notes).toHaveLength(1);
    expect(logicalAst.notes![0].id).toBe("RegraAuth");
    expect(logicalAst.notes![0].text).toBe("Senha armazenada com hash bcrypt");
    expect(logicalAst.notes![0].style?.fill).toBe("#fef9c3");
  });

  it("supports dotted annotation links in both Conceptual and Logical modes without affecting SQL DDL", () => {
    // 1. Conceptual dotted link
    const chenCode = `
      chenER
      entidade Cliente {
        id chave
      }
      nota Nota_1 "Anotação ligada ao cliente" [pos: 360, 120]
      Nota_1 -- Cliente
    `;
    const chenSvg = render(chenCode, { interactive: true });
    expect(chenSvg).toContain('class="chen-note-link"');
    expect(chenSvg).toContain('class="conn-port');

    // 2. Conversion preserves note links
    const { ast: convertedLogical } = convertConceptualToLogical(parseDSL(chenCode));
    expect(convertedLogical.noteLinks).toHaveLength(1);
    expect(convertedLogical.noteLinks![0]).toMatchObject({ from: "Nota_1", to: "Cliente" });

    // 3. Logical dotted link round-trip, SVG rendering, and SQL isolation
    const logicalSerialized = stringifyLogicalAST(convertedLogical);
    expect(logicalSerialized).toContain("Nota_1 .. Cliente");

    const reparsedLogical = parseLogicalDSL(logicalSerialized);
    expect(reparsedLogical.noteLinks).toHaveLength(1);

    const logicalSvg = render(logicalSerialized, { interactive: true });
    expect(logicalSvg).toContain('class="logical-note-link"');
    expect(logicalSvg).toContain('data-edge-kind="note-link"');

    // SQL DDL must cleanly ignore notes and noteLinks
    const sql = generateSQL(reparsedLogical, { dialect: "postgresql" });
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Cliente");
    expect(sql).not.toContain("Nota_1");
  });
});
