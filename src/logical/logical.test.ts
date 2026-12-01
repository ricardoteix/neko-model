import { describe, it, expect } from "vitest";
import {
  detectDiagramKind,
  render,
  parseLogicalDSL,
  stringifyLogicalAST,
  layoutLogicalDiagram,
  renderLogicalSVG
} from "../index";

describe("Logical ER Compiler Engine", () => {
  it("detects conceptual vs logical headers accurately", () => {
    expect(detectDiagramKind("chenER\nentity Cliente")).toBe("conceptual");
    expect(detectDiagramKind("// comment\nlogicalER\ntable Cliente {}")).toBe("logical");
    expect(detectDiagramKind("%% comment\nmodeloLogico\ntabela Cliente {}")).toBe("logical");
    expect(detectDiagramKind("logicoER\ntabela Pedido {}")).toBe("logical");
  });

  it("parses bilingual Logical ER DSL with columns, constraints, positions, styles, and relations", () => {
    const dsl = `
      // Modelo de Vendas
      modeloLogico
      tema dark
      notacao both

      tabela Cliente [pos: 140, 220] [fill: #e3f2fd, stroke: #1e88e5] {
        id_cliente: int [pk, not null]
        nome: varchar(100) [nn]
        email: varchar(150) [unique]
      }

      table Pedido [pos: 520, 220] {
        id_pedido: int [pk]
        id_cliente: int [fk -> Cliente.id_cliente, not null]
        data_pedido: date [not null]
      }

      Cliente ||..o{ Pedido : "realiza"
      Pedido (1,1) -- (1,n) Cliente : "pertence"
    `;

    const ast = parseLogicalDSL(dsl);
    expect(ast.kind).toBe("logical");
    expect(ast.config.theme).toBe("dark");
    expect(ast.config.notation).toBe("both");
    expect(ast.tables).toHaveLength(2);

    const cliente = ast.tables[0];
    expect(cliente.id).toBe("Cliente");
    expect(cliente.pos).toEqual({ x: 140, y: 220 });
    expect(cliente.style).toEqual({ fill: "#e3f2fd", stroke: "#1e88e5" });
    expect(cliente.columns).toHaveLength(3);
    expect(cliente.columns[0]).toMatchObject({
      name: "id_cliente",
      dataType: "int",
      isPk: true,
      isNotNull: true
    });
    expect(cliente.columns[2].isUnique).toBe(true);

    const pedido = ast.tables[1];
    expect(pedido.columns[1]).toMatchObject({
      name: "id_cliente",
      isFk: true,
      isNotNull: true,
      references: { table: "Cliente", column: "id_cliente" }
    });

    expect(ast.relations).toHaveLength(2);
    expect(ast.relations[0]).toMatchObject({
      from: "Cliente",
      to: "Pedido",
      fromCard: "1",
      toCard: "0..N",
      identifying: false,
      label: "realiza"
    });
    expect(ast.relations[1]).toMatchObject({
      from: "Pedido",
      to: "Cliente",
      fromCard: "1",
      toCard: "1..N",
      identifying: true,
      label: "pertence"
    });
  });

  it("supports composite PK+FK columns and round-trip serialization", () => {
    const dsl = `logicalER
notation crowsfoot

table ItemPedido [pos: 300, 240] {
  id_pedido: int [pk, fk, not null]
  id_produto: int [pk, fk, not null]
  quantidade: int [not null]
}

table Produto [pos: 660, 240] {
  id_produto: int [pk]
  nome: varchar(80)
}

Produto ||--o{ ItemPedido : "compoe"
`;
    const ast1 = parseLogicalDSL(dsl);
    const serialized = stringifyLogicalAST(ast1);
    const ast2 = parseLogicalDSL(serialized);

    expect(ast2.config.notation).toBe("crowsfoot");
    expect(ast2.tables).toHaveLength(2);
    expect(ast2.tables[0].columns[0]).toMatchObject({
      name: "id_pedido",
      isPk: true,
      isFk: true,
      isNotNull: true
    });
    expect(ast2.relations[0]).toMatchObject({
      from: "Produto",
      to: "ItemPedido",
      fromCard: "1",
      toCard: "0..N",
      identifying: true,
      label: "compoe"
    });
  });

  it("lays out tables dynamically based on column count and preserves manual positions", () => {
    const ast = parseLogicalDSL(`
      logicalER
      table A [pos: 200, 180] {
        id: int [pk]
      }
      table B [pos: 580, 180] {
        id: int [pk]
        a_id: int [fk]
        descricao_muito_longa_da_coluna: varchar(255) [not null, unique]
      }
      A ||..o{ B
    `);

    const graph = layoutLogicalDiagram(ast);
    const tA = graph.tables.get("A")!;
    const tB = graph.tables.get("B")!;

    expect(tA.x).toBe(200);
    expect(tA.y).toBe(180);
    expect(tB.height).toBeGreaterThan(tA.height);
    expect(tB.width).toBeGreaterThan(tA.width);
    expect(graph.relations).toHaveLength(1);
    expect(graph.relations[0].startPoint.side).toBe("right");
    expect(graph.relations[0].endPoint.side).toBe("left");
  });

  it("renders SVG cleanly across crowsfoot, numeric, and both notation modes via unified render()", () => {
    const code = `
      logicalER
      table Cliente {
        id_cliente: int [pk]
        nome: varchar(100) [not null]
      }
      table Pedido {
        id_pedido: int [pk]
        id_cliente: int [fk]
      }
      Cliente ||..o{ Pedido : "faz"
    `;

    const svgBoth = render(code, { notation: "both", interactive: true });
    expect(svgBoth).toContain("logical-er-diagram interactive");
    expect(svgBoth).toContain('class="logical-crowsfoot-stroke"');
    expect(svgBoth).toContain("(1,1)");
    expect(svgBoth).toContain("(0,n)");
    expect(svgBoth).toContain('class="conn-port');

    const svgCrowsOnly = render(code, { notation: "crowsfoot" });
    expect(svgCrowsOnly).toContain('class="logical-crowsfoot-stroke"');
    expect(svgCrowsOnly).not.toContain("(1,1)");

    const svgNumericOnly = render(code, { notation: "numeric" });
    expect(svgNumericOnly).not.toContain('class="logical-crowsfoot-stroke"');
    expect(svgNumericOnly).toContain("(1,1)");
    expect(svgNumericOnly).toContain("(0,n)");

    // Ensure non-interactive static export has no conn-port circles
    const svgStatic = renderLogicalSVG(layoutLogicalDiagram(parseLogicalDSL(code)), {
      theme: "forest",
      notation: "both",
      interactive: false
    });
    expect(svgStatic).not.toContain('class="conn-port');
    expect(svgStatic).toContain("#2e7d32");
  });

  it("parses and round-trips dialect / dialeto directives (postgresql, mysql, sqlite)", () => {
    const astMysql = parseLogicalDSL(`
      modeloLogico
      dialeto mysql
      tabela Usuario {
        id: int [pk]
      }
    `);
    expect(astMysql.config.dialect).toBe("mysql");
    const serialized = stringifyLogicalAST(astMysql);
    expect(serialized).toContain("dialect mysql");
    expect(parseLogicalDSL(serialized).config.dialect).toBe("mysql");

    const astPgAlias = parseLogicalDSL(`logicalER\ndialect postgres\ntable A { id: serial [pk] }`);
    expect(astPgAlias.config.dialect).toBe("postgresql");

    const astSqliteAlias = parseLogicalDSL(`logicalER\ndialeto sqlite3\ntable A { id: integer [pk] }`);
    expect(astSqliteAlias.config.dialect).toBe("sqlite");
  });
});
