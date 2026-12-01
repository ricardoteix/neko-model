import { describe, test, expect } from "vitest";
import { parseDSL, ParseError } from "./parser";

describe("Chen ER DSL Parser Tests", () => {
  test("Should parse a simple diagram", () => {
    const dsl = `
      chenER
      theme dark
      layout default
      attribute_layout zigzag

      entity Customer {
        id key
        name
      }

      relationship Places

      Customer -- Places : "1"
    `;

    const ast = parseDSL(dsl);

    expect(ast.config.theme).toBe("dark");
    expect(ast.config.layout).toBe("default");
    expect(ast.config.attribute_layout).toBe("zigzag");
    expect(ast.entities).toHaveLength(1);
    expect(ast.entities[0].id).toBe("Customer");
    expect(ast.entities[0].attributes).toHaveLength(2);
    expect(ast.entities[0].attributes[0].id).toBe("id");
    expect(ast.entities[0].attributes[0].isKey).toBe(true);
    expect(ast.entities[0].attributes[1].id).toBe("name");
    expect(ast.entities[0].attributes[1].isKey).toBe(false);

    expect(ast.relationships).toHaveLength(1);
    expect(ast.relationships[0].id).toBe("Places");

    expect(ast.connections).toHaveLength(1);
    expect(ast.connections[0].from).toBe("Customer");
    expect(ast.connections[0].to).toBe("Places");
    expect(ast.connections[0].cardinality).toBe("1");
    expect(ast.connections[0].participation).toBe("partial");
  });

  test("Should parse weak entities and identifying relationships", () => {
    const dsl = `
      chenER
      weak_entity Dependent {
        dep_name weak_key
      }
      identifying_relationship Has
      Dependent == Has : "N"
    `;

    const ast = parseDSL(dsl);

    expect(ast.entities).toHaveLength(1);
    expect(ast.entities[0].id).toBe("Dependent");
    expect(ast.entities[0].isWeak).toBe(true);
    expect(ast.entities[0].attributes[0].isWeakKey).toBe(true);

    expect(ast.relationships).toHaveLength(1);
    expect(ast.relationships[0].id).toBe("Has");
    expect(ast.relationships[0].isIdentifying).toBe(true);

    expect(ast.connections).toHaveLength(1);
    expect(ast.connections[0].participation).toBe("total");
    expect(ast.connections[0].cardinality).toBe("N");
  });

  test("Should parse attribute modifiers and composite structures", () => {
    const dsl = `
      chenER
      entity Customer {
        age derived
        phones multivalued
        address composite(street, number, zipcode)
      }
    `;

    const ast = parseDSL(dsl);
    const attrs = ast.entities[0].attributes;

    expect(attrs).toHaveLength(3);
    expect(attrs[0].id).toBe("age");
    expect(attrs[0].isDerived).toBe(true);

    expect(attrs[1].id).toBe("phones");
    expect(attrs[1].isMultivalued).toBe(true);

    expect(attrs[2].id).toBe("address");
    expect(attrs[2].isComposite).toBe(true);
    expect(attrs[2].children).toHaveLength(3);
    expect(attrs[2].children[0].id).toBe("street");
    expect(attrs[2].children[1].id).toBe("number");
    expect(attrs[2].children[2].id).toBe("zipcode");
  });

  test("Should parse bracket metadata (offsets and custom styling)", () => {
    const dsl = `
      chenER
      entity Customer [offset: 10, -50, fill: red, stroke: "#333"] {
        name [offset: -20, 20, fill: "blue", text: "#fff"]
      }
      relationship Places [offset: 0, 100]
      Customer -- Places [offset: 5, 5, stroke: "#ff0000"]
    `;

    const ast = parseDSL(dsl);

    const entity = ast.entities[0];
    expect(entity.offset).toEqual([10, -50]);
    expect(entity.style?.fill).toBe("red");
    expect(entity.style?.stroke).toBe("#333");

    const attr = entity.attributes[0];
    expect(attr.offset).toEqual([-20, 20]);
    expect(attr.style?.fill).toBe("blue");
    expect(attr.style?.text).toBe("#fff");

    const rel = ast.relationships[0];
    expect(rel.offset).toEqual([0, 100]);

    const conn = ast.connections[0];
    expect(conn.labelOffset).toEqual([5, 5]);
    expect(conn.style?.stroke).toBe("#ff0000");
  });

  test("Should parse specializations", () => {
    const dsl = `
      chenER
      specialization EmployeeType {
        type: disjoint
        participation: total
        superclass: Employee
        subclasses: Manager, Technician, Secretary
      }
    `;

    const ast = parseDSL(dsl);
    expect(ast.specializations).toHaveLength(1);
    
    const spec = ast.specializations[0];
    expect(spec.id).toBe("EmployeeType");
    expect(spec.type).toBe("disjoint");
    expect(spec.participation).toBe("total");
    expect(spec.superclass).toBe("Employee");
    expect(spec.subclasses).toEqual(["Manager", "Technician", "Secretary"]);
  });

  test("Should parse manual position metadata [pos: X, Y]", () => {
    const dsl = `
      chenER
      entity Customer [pos: 100, 200]
      weak_entity Order [pos: -50, -150]
      relationship Places [pos: 300, 400]
      specialization EmployeeType [pos: 10, 20] {
        type: disjoint
        participation: total
        superclass: Employee
        subclasses: Manager, Technician
      }
    `;

    const ast = parseDSL(dsl);

    expect(ast.entities[0].pos).toEqual({ x: 100, y: 200 });
    expect(ast.entities[1].pos).toEqual({ x: -50, y: -150 });
    expect(ast.relationships[0].pos).toEqual({ x: 300, y: 400 });
    expect(ast.specializations[0].pos).toEqual({ x: 10, y: 20 });
  });

  test("Should throw syntax errors with correct line and column info", () => {
    const dsl = `
      chenER
      entity Customer {
        name key :
      }
    `;

    expect(() => parseDSL(dsl)).toThrow(ParseError);
    try {
      parseDSL(dsl);
    } catch (e: any) {
      expect(e).toBeInstanceOf(ParseError);
      expect(e.line).toBe(4);
      expect(e.col).toBe(18); // columns around the colon
    }
  });

  test("Should parse direct (unquoted) cardinalities", () => {
    const dsl = `
      chenER
      Customer -- Places : 1
      Places == Order : N
      Order == Has : (1,1)
      Has == Item : (0,N)
    `;

    const ast = parseDSL(dsl);
    expect(ast.connections).toHaveLength(4);
    expect(ast.connections[0].cardinality).toBe("1");
    expect(ast.connections[1].cardinality).toBe("N");
    expect(ast.connections[2].cardinality).toBe("(1,1)");
    expect(ast.connections[3].cardinality).toBe("(0,N)");
  });

  test("Should parse diagrams written entirely with Portuguese keywords", () => {
    const dsl = `
      chenER
      tema dark
      layout_atributos zigzag

      entidade Cliente {
        id chave
        nome
        telefones multivalorado
        idade derivado
        endereco composto(rua, cidade)
      }

      entidade_fraca Dependente {
        nome_dep chave_parcial
      }

      relacionamento Possui
      relacionamento_identificador Possui_Dep

      especializacao TipoPessoa {
        superclasse: Cliente
        subclasses: PessoaFisica, PessoaJuridica
        tipo: disjunta
        participacao: total
      }

      Cliente == Possui : 1
      Possui -- Dependente : N
    `;

    const ast = parseDSL(dsl);

    // Verify configs
    expect(ast.config.theme).toBe("dark");
    expect(ast.config.attribute_layout).toBe("zigzag");

    // Verify entities
    expect(ast.entities).toHaveLength(2);
    const cliente = ast.entities.find((e) => e.id === "Cliente")!;
    expect(cliente).toBeDefined();
    expect(cliente.isWeak).toBe(false);
    expect(cliente.attributes).toHaveLength(5);
    expect(cliente.attributes[0].id).toBe("id");
    expect(cliente.attributes[0].isKey).toBe(true);
    expect(cliente.attributes[2].id).toBe("telefones");
    expect(cliente.attributes[2].isMultivalued).toBe(true);
    expect(cliente.attributes[3].id).toBe("idade");
    expect(cliente.attributes[3].isDerived).toBe(true);
    expect(cliente.attributes[4].id).toBe("endereco");
    expect(cliente.attributes[4].isComposite).toBe(true);
    expect(cliente.attributes[4].children).toHaveLength(2);

    const dep = ast.entities.find((e) => e.id === "Dependente")!;
    expect(dep.isWeak).toBe(true);
    expect(dep.attributes[0].isWeakKey).toBe(true);

    // Verify relationships
    expect(ast.relationships).toHaveLength(2);
    const possui = ast.relationships.find((r) => r.id === "Possui")!;
    expect(possui.isIdentifying).toBe(false);
    const possuiDep = ast.relationships.find((r) => r.id === "Possui_Dep")!;
    expect(possuiDep.isIdentifying).toBe(true);

    // Verify specialization
    expect(ast.specializations).toHaveLength(1);
    const spec = ast.specializations[0];
    expect(spec.id).toBe("TipoPessoa");
    expect(spec.superclass).toBe("Cliente");
    expect(spec.subclasses).toEqual(["PessoaFisica", "PessoaJuridica"]);
    expect(spec.type).toBe("disjoint");
    expect(spec.participation).toBe("total");

    // Verify connections
    expect(ast.connections).toHaveLength(2);
    expect(ast.connections[0].from).toBe("Cliente");
    expect(ast.connections[0].to).toBe("Possui");
    expect(ast.connections[0].participation).toBe("total");
    expect(ast.connections[0].cardinality).toBe("1");
  });

  test("Should parse attribute_layout manual and pos metadata on attributes", () => {
    const dsl = `
      chenER
      attribute_layout manual
      entity Customer [pos: 100, 200] {
        id key [offset: 0, -80]
        email [pos: 150, 250]
      }
    `;

    const ast = parseDSL(dsl);
    expect(ast.config.attribute_layout).toBe("manual");
    expect(ast.entities[0].attributes[0].offset).toEqual([0, -80]);
    expect(ast.entities[0].attributes[1].pos).toEqual({ x: 150, y: 250 });
  });

  test("Should parse Portuguese layout_atributos manual", () => {
    const dsl = `
      chenER
      layout_atributos manual
      entidade Cliente
    `;

    const ast = parseDSL(dsl);
    expect(ast.config.attribute_layout).toBe("manual");
  });

  test("Should support both // and %% line comments", () => {
    const dsl = `
      chenER
      // Comentario no estilo C++/JS
      %% Comentario no estilo LaTeX/Mermaid
      entidade Cliente // Comentario inline
      // Outro comentario
    `;

    const ast = parseDSL(dsl);
    expect(ast.entities).toHaveLength(1);
    expect(ast.entities[0].id).toBe("Cliente");
  });

  test("Should parse Unicode accented identifiers and quoted multi-word names", () => {
    const dsl = `
      chenER
      notação minmax

      entidade Usuário {
        código chave
        descrição
        "Nome Completo"
        endereço composto(logradouro, número)
      }

      entidade "Item Pedido" {
        "Preço Unitário"
      }

      relacionamento "Realiza Compra"

      Usuário -- "Realiza Compra" : (1,1)
      "Realiza Compra" -- "Item Pedido" : (0,N)
    `;

    const ast = parseDSL(dsl);
    expect(ast.config.notation).toBe("heuser");
    expect(ast.entities.map((e) => e.id)).toEqual(["Usuário", "Item Pedido"]);
    expect(ast.entities[0].attributes.map((a) => a.id)).toEqual([
      "código",
      "descrição",
      "Nome Completo",
      "endereço"
    ]);
    expect(ast.entities[0].attributes[3].children.map((c) => c.id)).toEqual(["logradouro", "número"]);
    expect(ast.relationships[0].id).toBe("Realiza Compra");
    expect(ast.connections[0]).toMatchObject({ from: "Usuário", to: "Realiza Compra", cardinality: "(1,1)" });
    expect(ast.connections[1]).toMatchObject({ from: "Realiza Compra", to: "Item Pedido", cardinality: "(0,N)" });
  });
});
