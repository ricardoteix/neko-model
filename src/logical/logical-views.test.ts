import { describe, expect, it } from "vitest";
import { escapeNoteDSLText, unescapeNoteDSLText } from "../note-renderer";
import { layoutLogicalDiagram } from "./layout";
import { parseLogicalDSL } from "./parser";
import { renderLogicalSVG } from "./renderer";
import { stringifyLogicalAST } from "./serializer";
import { generateSQL } from "./sql-generator";
import { LogicalAST, LogicalRenderOptions, LogicalView } from "./types";
import {
  canLinkViewDependency,
  getViewImportCandidates,
  importViewColumns,
  removeLinkedNode,
  renameLinkedNode
} from "./view-columns";

function astWithView(view: Partial<LogicalView>): LogicalAST {
  return {
    kind: "logical",
    config: {},
    tables: [],
    relations: [],
    views: [{ id: "v", columns: [], ...view }],
    viewDependencies: []
  };
}

describe("Logical views: DSL", () => {
  it("parses bilingual views and dependencies and round-trips them", () => {
    const ast = parseLogicalDSL(`modeloLogico
tabela Cliente {
  id_cliente: int [pk]
}
visao vw_a [pos: 620, 220] [fill: #ffffff] {
  nome: varchar(100) [not null]
  as: "SELECT c.nome FROM Cliente c"
}
visao_materializada vw_b {
  nome: varchar(100)
}
view vw_c [materializada, pos: 10, 20] {}
Cliente ..> vw_a
vw_a --> vw_b`);

    expect(ast.views!.map((v) => [v.id, Boolean(v.materialized)])).toEqual([
      ["vw_a", false],
      ["vw_b", true],
      ["vw_c", true]
    ]);
    expect(ast.views![0].columns).toEqual([{ name: "nome", dataType: "varchar(100)" }]);
    expect(ast.views![0].query).toBe("SELECT c.nome FROM Cliente c");
    expect(ast.views![0].pos).toEqual({ x: 620, y: 220 });
    expect(ast.views![0].style?.fill).toBe("#ffffff");
    expect(ast.views![2].pos).toEqual({ x: 10, y: 20 });
    expect(ast.viewDependencies!.map((d) => [d.from, d.to])).toEqual([
      ["Cliente", "vw_a"],
      ["vw_a", "vw_b"]
    ]);

    const again = parseLogicalDSL(stringifyLogicalAST(ast));
    expect(again.views).toEqual(ast.views);
    expect(again.viewDependencies).toEqual(ast.viewDependencies);
  });

  it.each([
    "SELECT '{1,2}'::int[]",
    'SELECT "a//b" FROM t',
    'SELECT "a" FROM t WHERE x LIKE \'%%z\'',
    "SELECT E'a\\nb'",
    "SELECT 'it''s' -- note\nFROM t // x",
    "SELECT a\nFROM t\nWHERE b = '\\\\'"
  ])("round-trips the query %j", (query) => {
    const again = parseLogicalDSL(stringifyLogicalAST(astWithView({ query })));
    expect(again.views![0].query).toBe(query);
  });

  it("accepts a query closing the block on the same line", () => {
    const ast = parseLogicalDSL(`logicalER\nview v { as: "SELECT '}' AS x" }`);
    expect(ast.views![0].query).toBe("SELECT '}' AS x");
  });

  it("reads as/sql/query as columns unless the value is quoted", () => {
    const ast = parseLogicalDSL("logicalER\nview v {\n  query: text\n  sql: text\n}");
    expect(ast.views![0].columns.map((c) => c.name)).toEqual(["query", "sql"]);
    expect(ast.views![0].query).toBeNull();
  });

  it.each([
    ["vw-a ..> vw-b", "vw-a", "vw-b"],
    ["public.cliente ..> vw_resumo", "public.cliente", "vw_resumo"],
    ["A..>B", "A", "B"],
    ["A-->B", "A", "B"],
    ['"Minha Tabela" ..> "Minha View"', "Minha Tabela", "Minha View"],
    ["View ..> v", "View", "v"]
  ])("parses the dependency %s", (line, from, to) => {
    const ast = parseLogicalDSL(`logicalER\n${line}`);
    expect(ast.viewDependencies).toHaveLength(1);
    expect(ast.viewDependencies![0]).toMatchObject({ from, to });
    expect(ast.views).toHaveLength(0);
  });

  it("keeps links of tables named View or Visao working", () => {
    const ast = parseLogicalDSL(
      "logicalER\ntable View {}\ntable Item {}\nView ||--o{ Item\nView (1,1) -- (0,n) Item\nnote N \"x\"\nView .. N"
    );
    expect(ast.relations).toHaveLength(2);
    expect(ast.noteLinks).toHaveLength(1);
    expect(ast.views).toHaveLength(0);
  });

  it("decodes escapes in one pass", () => {
    const text = 'C:\\new "x"\nline';
    expect(unescapeNoteDSLText(escapeNoteDSLText(text))).toBe(text);
  });
});

const SCHEMA = `logicalER
table Cliente {
  id: serial [pk]
  nome: varchar(100)
}
table Pedido {
  id: serial [pk]
  id_cliente: int [fk -> Cliente.id]
  valor: numeric(10,2)
}
table Cor {
  hex: char(6) [pk]
}
`;
const withViews = (dsl: string) => parseLogicalDSL(SCHEMA + dsl);

describe("Logical views: layout and SVG", () => {
  const svgOf = (ast: LogicalAST, theme?: string) =>
    renderLogicalSVG(layoutLogicalDiagram(ast), { theme, interactive: true } as LogicalRenderOptions);

  it("renders cards, badges and arrows in every theme", () => {
    const ast = withViews(
      "view va {\n nome: varchar(100) [pk]\n}\nmaterialized_view vb {}\nCliente ..> va\nva ..> vb\nva ..> Cor\nFantasma ..> va"
    );
    for (const theme of ["default", "dark", "forest", "neutral"]) {
      const svg = svgOf(ast, theme);
      expect(svg).toContain("--logical-view-stroke:");
      expect(svg.match(/data-type="view"/g)).toHaveLength(2);
      expect(svg).toContain(">VIEW</text>");
      expect(svg).toContain(">MAT. VIEW</text>");
      // Dangling links and links into a table are not drawn
      expect(svg.match(/data-edge-kind="view-dep"/g)).toHaveLength(2);
      expect(svg).not.toContain("NaN");
    }
    const card = svgOf(ast).split('id="node_va"')[1].split("</g>")[0];
    expect(card).not.toContain("logical-badge-pk");
    expect(card.match(/conn-port/g)).toHaveLength(4);
  });

  it("places a view to the right of its source and spreads shared anchors", () => {
    const graph = layoutLogicalDiagram(withViews("view va {}\nview vb {}\nCliente ..> va\nCliente ..> vb"));
    expect(graph.views!.get("va")!.x).toBeGreaterThan(graph.tables.get("Cliente")!.x);
    const ys = graph.viewDependencies!.map((d) => d.startPoint.y);
    expect(new Set(ys).size).toBe(2);
  });

  it("links notes to views and encloses a diagram with only views", () => {
    const graph = layoutLogicalDiagram(
      parseLogicalDSL('logicalER\nview v [pos: 900, 700] {}\nnote N "oi" [pos: 500, 700]\nN .. v')
    );
    expect(graph.noteLinks).toHaveLength(1);
    const v = graph.views!.get("v")!;
    expect(graph.minX! + graph.width).toBeGreaterThan(v.x + v.width / 2);
    expect(graph.minY! + graph.height).toBeGreaterThan(v.y + v.height / 2);
  });
});

describe("Logical views: SQL", () => {
  const inOrder = (sql: string, parts: string[]) => {
    const positions = parts.map((p) => sql.indexOf(p));
    expect(positions).not.toContain(-1);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  };
  // vb is declared first but reads from va
  const chain = withViews(
    'materialized_view vb {\n as: "SELECT * FROM va;"\n}\nview va {\n nome: varchar(100)\n}\nva ..> vb\nCliente ..> va'
  );

  it("orders drops and creates in PostgreSQL", () => {
    inOrder(generateSQL(chain, { dialect: "postgresql", includeDropTables: true }), [
      "DROP MATERIALIZED VIEW IF EXISTS vb CASCADE;",
      "DROP VIEW IF EXISTS va CASCADE;",
      "DROP TABLE IF EXISTS",
      "CREATE TABLE IF NOT EXISTS Cliente",
      "CREATE OR REPLACE VIEW va AS\nSELECT\n  Cliente.nome\nFROM Cliente;",
      "CREATE MATERIALIZED VIEW IF NOT EXISTS vb AS\nSELECT * FROM va;"
    ]);
  });

  it("falls back to regular views in MySQL and SQLite", () => {
    const mysql = generateSQL(chain, { dialect: "mysql", includeDropTables: true });
    inOrder(mysql, ["DROP VIEW IF EXISTS vb;", "-- Note: MySQL has no", "CREATE OR REPLACE VIEW vb AS"]);
    const sqlite = generateSQL(chain, { dialect: "sqlite" });
    inOrder(sqlite, ["-- Note: SQLite has no", "CREATE VIEW IF NOT EXISTS vb AS"]);
    expect(mysql + sqlite).not.toMatch(/CREATE MATERIALIZED|DROP MATERIALIZED/);
  });

  it("omits OR REPLACE / IF NOT EXISTS when disabled", () => {
    const sql = generateSQL(chain, { dialect: "postgresql", includeIfNotExists: false });
    expect(sql).toContain("CREATE VIEW va AS");
    expect(sql).toContain("CREATE MATERIALIZED VIEW vb AS");
  });

  it("joins sources through their foreign key, even via a later source", () => {
    const sql = generateSQL(
      withViews("view v {\n nome: varchar(100)\n valor: numeric(10,2)\n id_Pedido: int\n}\nCliente ..> v\nPedido ..> v")
    );
    expect(sql).toContain(
      "SELECT\n  Cliente.nome,\n  Pedido.valor,\n  Pedido.id AS id_Pedido\nFROM Cliente\nJOIN Pedido ON Pedido.id_cliente = Cliente.id;"
    );

    const junction = parseLogicalDSL(`logicalER
table A { ida: int [pk] }
table B { idb: int [pk] }
table AB {
  ida: int [pk, fk -> A.ida]
  idb: int [pk, fk -> B.idb]
}
view v {}
A ..> v
B ..> v
AB ..> v`);
    const sqlJ = generateSQL(junction);
    expect(sqlJ).toContain("A.*\nFROM A\nJOIN AB ON AB.ida = A.ida\nJOIN B ON AB.idb = B.idb;");
    expect(sqlJ).not.toContain("CROSS JOIN");
  });

  it("warns when sources have no foreign key between them", () => {
    const sql = generateSQL(withViews("view v {\n hex: char(6)\n}\nCliente ..> v\nCor ..> v"));
    inOrder(sql, ["-- Review: no foreign key links Cor", "CREATE OR REPLACE VIEW v", "CROSS JOIN Cor;"]);
  });

  it("covers columns without a source, and diagrams with only views", () => {
    const ast = parseLogicalDSL("logicalER\nview v {\n total: serial\n}\nview w {}");
    expect(generateSQL(ast)).toContain("CAST(NULL AS INTEGER) AS total;");
    expect(generateSQL(ast, { dialect: "mysql" })).toContain("NULL AS total;");
    expect(generateSQL(ast)).toContain("1 AS placeholder;");
  });

  it("uses a custom query as written, without a column list", () => {
    const ast = astWithView({
      columns: [{ name: "a", dataType: "int" }],
      query: "SELECT a, b, c FROM t -- fim"
    });
    expect(generateSQL(ast)).toContain("VIEW v AS\nSELECT a, b, c FROM t -- fim\n;");
  });

  it("still emits views that form a cycle", () => {
    const sql = generateSQL(withViews("view a {}\nview b {}\na ..> b\nb ..> a"));
    expect(sql).toContain("VIEW a AS");
    expect(sql).toContain("VIEW b AS");
  });
});

describe("Logical views: editing rules", () => {
  it("imports columns with names that resolve back to their source", () => {
    const ast = withViews("view v {}\nCliente ..> v\nPedido ..> v");
    const view = ast.views![0];
    const picks = [
      { sourceId: "Cliente", column: "id" },
      { sourceId: "Pedido", column: "id" }
    ];
    expect(importViewColumns(ast, view, picks)).toBe(2);
    expect(view.columns).toEqual([
      { name: "id", dataType: "integer" },
      { name: "id_Pedido", dataType: "integer" }
    ]);
    expect(importViewColumns(ast, view, picks)).toBe(0);
    const [cliente, pedido] = getViewImportCandidates(ast, view);
    expect(cliente.columns.map((c) => c.alreadyImported)).toEqual([true, false]);
    expect(pedido.columns.map((c) => c.alreadyImported)).toEqual([true, false, false]);

    // Importing only the second source's column must not read from the first
    view.columns = [];
    importViewColumns(ast, view, [picks[1]]);
    expect(generateSQL(ast)).toContain("SELECT\n  Pedido.id AS id_Pedido\n");
  });

  it("refuses duplicate, self, cyclic and non-view links", () => {
    const ast = withViews("view a {}\nview b {}\nview c {}\na ..> b\nb ..> c");
    expect(canLinkViewDependency(ast, "Cliente", "a")).toBe(true);
    expect(canLinkViewDependency(ast, "a", "c")).toBe(true);
    expect(canLinkViewDependency(ast, "a", "b")).toBe(false);
    expect(canLinkViewDependency(ast, "a", "a")).toBe(false);
    expect(canLinkViewDependency(ast, "c", "a")).toBe(false);
    expect(canLinkViewDependency(ast, "a", "Cliente")).toBe(false);
  });

  it("keeps links consistent when a node is renamed or removed", () => {
    const ast = withViews('view v {}\nnote N "x"\nCliente ..> v\nN .. v');
    renameLinkedNode(ast, "v", "w");
    expect(ast.viewDependencies![0].to).toBe("w");
    expect(ast.noteLinks![0].to).toBe("w");
    removeLinkedNode(ast, "w");
    expect(ast.viewDependencies).toHaveLength(0);
    expect(ast.noteLinks).toHaveLength(0);
  });
});
