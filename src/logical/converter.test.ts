import { describe, it, expect } from "vitest";
import {
  parseDSL,
  convertConceptualToLogical,
  inferSqlType,
  stringifyLogicalAST,
  parseLogicalDSL,
  render
} from "../index";
import { DEFAULT_DIAGRAM_PT, DEFAULT_DIAGRAM_EN } from "../../playground/i18n";

describe("Conceptual (Chen) to Logical (Relational) Converter", () => {
  it("infers realistic SQL data types heuristically from attribute names and key roles", () => {
    expect(inferSqlType("id", true)).toBe("int");
    expect(inferSqlType("cpf", true)).toBe("varchar(14)");
    expect(inferSqlType("email", false)).toBe("varchar(150)");
    expect(inferSqlType("data_pedido", false)).toBe("date");
    expect(inferSqlType("criado_em", false)).toBe("timestamp");
    expect(inferSqlType("preco", false)).toBe("decimal(10,2)");
    expect(inferSqlType("ativo", false)).toBe("boolean");
    expect(inferSqlType("quantidade", false)).toBe("int");
    expect(inferSqlType("descricao", false)).toBe("text");
    expect(inferSqlType("nome", false)).toBe("varchar(100)");
  });

  it("maps strong entity with composite, multivalued, and derived attributes", () => {
    const chen = parseDSL(`
      chenER
      entidade Cliente {
        id chave
        nome
        telefones multivalorado
        endereco composto(rua, cidade, cep)
        idade derivado
      }
    `);

    const { ast, summary } = convertConceptualToLogical(chen, { includeDerived: false, lang: "pt-br" });
    expect(summary.totalTables).toBe(2);
    expect(summary.multivaluedTablesCount).toBe(1);
    expect(summary.omittedDerivedCount).toBe(1);

    const cliente = ast.tables.find((t) => t.id === "Cliente")!;
    expect(cliente.columns.map((c) => c.name)).toEqual([
      "id",
      "nome",
      "endereco_rua",
      "endereco_cidade",
      "endereco_cep"
    ]);
    expect(cliente.columns[0]).toMatchObject({ isPk: true, isNotNull: true, dataType: "int" });

    const telTable = ast.tables.find((t) => t.id === "Cliente_Telefones")!;
    expect(telTable).toBeDefined();
    expect(telTable.columns.map((c) => c.name)).toEqual(["id_cliente", "telefones"]);
    expect(telTable.columns[0]).toMatchObject({ isPk: true, isFk: true, isNotNull: true });
    expect(telTable.columns[1]).toMatchObject({ isPk: true, isNotNull: true, dataType: "varchar(20)" });

    expect(ast.relations).toHaveLength(1);
    expect(ast.relations[0]).toMatchObject({
      from: "Cliente",
      to: "Cliente_Telefones",
      fromCard: "1",
      toCard: "0..N",
      identifying: true
    });

    // When includeDerived = true, derived attribute is retained
    const withDerived = convertConceptualToLogical(chen, { includeDerived: true });
    expect(withDerived.summary.omittedDerivedCount).toBe(0);
    expect(withDerived.ast.tables[0].columns.some((c) => c.name === "idade")).toBe(true);
  });

  it("maps weak entity + identifying relationship with composite PK+FK and solid line", () => {
    const chen = parseDSL(`
      chenER
      entidade Funcionario {
        id chave
        nome
      }
      entidade_fraca Dependente {
        nome_dep chave_parcial
        data_nascimento
      }
      relacionamento_identificador Possui
      Funcionario -- Possui : 1
      Possui == Dependente : N
    `);

    const { ast, summary } = convertConceptualToLogical(chen, { lang: "pt-br" });
    expect(summary.weakTablesCount).toBe(1);
    const dep = ast.tables.find((t) => t.id === "Dependente")!;
    expect(dep.columns.map((c) => c.name)).toEqual(["id_funcionario", "nome_dep", "data_nascimento"]);
    expect(dep.columns[0]).toMatchObject({ isPk: true, isFk: true, isNotNull: true });
    expect(dep.columns[1]).toMatchObject({ isPk: true, isNotNull: true });
    expect(ast.relations[0]).toMatchObject({
      from: "Funcionario",
      to: "Dependente",
      identifying: true
    });
  });

  it("maps 1:N, 1:1, and N:M relationships correctly", () => {
    const chen = parseDSL(`
      chenER
      entity Department {
        dept_id key
        name
      }
      entity Employee {
        emp_id key
        full_name
      }
      entity Project {
        proj_id key
        title
      }
      relationship WorksIn {
        since_date
      }
      relationship Manages
      relationship AssignedTo {
        hours
      }
      Department -- WorksIn : 1
      WorksIn == Employee : N

      Employee -- Manages : 1
      Manages == Department : 1

      Employee -- AssignedTo : N
      AssignedTo -- Project : M
    `);

    const { ast, summary } = convertConceptualToLogical(chen, { lang: "en" });
    expect(summary.associativeTablesCount).toBe(1);

    // 1:N: FK + relationship attr migrated to Employee
    const emp = ast.tables.find((t) => t.id === "Employee")!;
    expect(emp.columns.some((c) => c.isFk && c.references?.table === "Department")).toBe(true);
    expect(emp.columns.some((c) => c.name === "since_date" && c.dataType === "date")).toBe(true);

    // 1:1: FK migrated to Department (total participation side) with UNIQUE
    const dept = ast.tables.find((t) => t.id === "Department")!;
    const mgrFk = dept.columns.find((c) => c.isFk && c.references?.table === "Employee")!;
    expect(mgrFk).toBeDefined();
    expect(mgrFk.isUnique).toBe(true);
    expect(mgrFk.isNotNull).toBe(true);

    // N:M: Associative table AssignedTo with composite PK+FK + hours
    const assoc = ast.tables.find((t) => t.id === "AssignedTo")!;
    expect(assoc).toBeDefined();
    const pkFkCols = assoc.columns.filter((c) => c.isPk && c.isFk);
    expect(pkFkCols).toHaveLength(2);
    expect(assoc.columns.some((c) => c.name === "hours")).toBe(true);
  });

  it("supports all 3 specialization strategies: super-and-sub, single-table, table-per-subclass", () => {
    const chen = parseDSL(`
      chenER
      entidade Funcionario {
        cpf chave
        nome
      }
      entidade Gerente {
        bonus
      }
      entidade Tecnico {
        especialidade
      }
      especializacao TipoFunc {
        tipo: disjunta
        participacao: total
        superclasse: Funcionario
        subclasses: Gerente, Tecnico
      }
    `);

    // 1. super-and-sub (default)
    const s1 = convertConceptualToLogical(chen, { specializationStrategy: "super-and-sub", lang: "pt-br" });
    expect(s1.ast.tables.map((t) => t.id).sort()).toEqual(["Funcionario", "Gerente", "Tecnico"]);
    const ger1 = s1.ast.tables.find((t) => t.id === "Gerente")!;
    expect(ger1.columns[0]).toMatchObject({ name: "cpf", isPk: true, isFk: true, isNotNull: true });
    expect(s1.ast.relations.filter((r) => r.identifying)).toHaveLength(2);

    // 2. single-table
    const s2 = convertConceptualToLogical(chen, { specializationStrategy: "single-table", lang: "pt-br" });
    expect(s2.ast.tables.map((t) => t.id)).toEqual(["Funcionario"]);
    const func2 = s2.ast.tables[0];
    expect(func2.columns.some((c) => c.name === "tipo_funcionario" && c.isNotNull)).toBe(true);
    expect(func2.columns.some((c) => c.name === "bonus" && !c.isNotNull)).toBe(true);
    expect(func2.columns.some((c) => c.name === "especialidade" && !c.isNotNull)).toBe(true);

    // 3. table-per-subclass (total specialization with no external superclass connections omits superclass)
    const s3 = convertConceptualToLogical(chen, { specializationStrategy: "table-per-subclass", lang: "pt-br" });
    expect(s3.ast.tables.map((t) => t.id).sort()).toEqual(["Gerente", "Tecnico"]);
    const tec3 = s3.ast.tables.find((t) => t.id === "Tecnico")!;
    expect(tec3.columns.map((c) => c.name)).toEqual(["cpf", "nome", "especialidade"]);
  });

  it("converts full DEFAULT_DIAGRAM_PT and DEFAULT_DIAGRAM_EN end-to-end into valid renderable Logical SVG", () => {
    for (const [lang, dsl] of [
      ["pt-br", DEFAULT_DIAGRAM_PT],
      ["en", DEFAULT_DIAGRAM_EN]
    ] as const) {
      const chenAst = parseDSL(dsl);
      const { ast, summary } = convertConceptualToLogical(chenAst, { lang, notation: "both" });
      expect(summary.totalTables).toBeGreaterThanOrEqual(6);
      expect(summary.multivaluedTablesCount).toBe(1);

      const logicalCode = stringifyLogicalAST(ast);
      const reparsed = parseLogicalDSL(logicalCode);
      expect(reparsed.tables.length).toBe(ast.tables.length);
      expect(reparsed.relations.length).toBe(ast.relations.length);

      const svg = render(logicalCode);
      expect(svg).toContain("logical-er-diagram");
    }
  });
});
