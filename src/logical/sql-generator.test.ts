import { describe, it, expect } from "vitest";
import {
  parseLogicalDSL,
  parseDSL,
  convertConceptualToLogical,
  generateSQL,
  getSqlTypesForDialect
} from "../index";
import { DEFAULT_DIAGRAM_PT } from "../../playground/i18n";

describe("SQL DDL Generator", () => {
  const sampleLogical = parseLogicalDSL(`
    logicalER
    table Order {
      order_id: int [pk, not null]
      customer_id: int [fk, not null]
      order_date: date [not null]
      is_paid: boolean
      total: decimal(10,2)
    }
    table Customer {
      customer_id: int [pk, not null]
      name: varchar(100) [not null]
      email: varchar(150) [unique]
    }
    Customer ||..o{ Order : "places"
  `);

  it("generates dependency-ordered PostgreSQL DDL with reserved word quoting and inferred FKs", () => {
    const sql = generateSQL(sampleLogical, {
      dialect: "postgresql",
      includeIfNotExists: true,
      includeDropTables: true,
      onDelete: "CASCADE"
    });

    // DROP statements should be in reverse dependency order (Order before Customer)
    const dropOrderIdx = sql.indexOf('DROP TABLE IF EXISTS "Order" CASCADE;');
    const dropCustomerIdx = sql.indexOf("DROP TABLE IF EXISTS Customer CASCADE;");
    expect(dropOrderIdx).toBeGreaterThan(-1);
    expect(dropCustomerIdx).toBeGreaterThan(dropOrderIdx);

    // CREATE statements should be topologically ordered (Customer before Order)
    const createCustomerIdx = sql.indexOf("CREATE TABLE IF NOT EXISTS Customer (");
    const createOrderIdx = sql.indexOf('CREATE TABLE IF NOT EXISTS "Order" (');
    expect(createCustomerIdx).toBeGreaterThan(-1);
    expect(createOrderIdx).toBeGreaterThan(createCustomerIdx);

    expect(sql).toContain("is_paid BOOLEAN");
    expect(sql).toContain("total NUMERIC(10,2)");
    expect(sql).toContain("email VARCHAR(150) UNIQUE");
    expect(sql).toContain(
      "CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES Customer (customer_id) ON DELETE CASCADE"
    );
  });

  it("generates MySQL DDL with backticks, TINYINT(1), and InnoDB charset", () => {
    const sql = generateSQL(sampleLogical, {
      dialect: "mysql",
      includeIfNotExists: false
    });

    expect(sql).toContain("CREATE TABLE `Order` (");
    expect(sql).toContain("order_id INT NOT NULL");
    expect(sql).toContain("is_paid TINYINT(1)");
    expect(sql).toContain("total DECIMAL(10,2)");
    expect(sql).toContain(") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
  });

  it("generates SQLite DDL with PRAGMA foreign_keys = ON and SQLite affinities", () => {
    const sql = generateSQL(sampleLogical, { dialect: "sqlite" });

    expect(sql).toContain("PRAGMA foreign_keys = ON;");
    expect(sql).toContain("order_id INTEGER NOT NULL");
    expect(sql).toContain("name TEXT NOT NULL");
    expect(sql).toContain("total REAL");
    expect(sql).toContain("PRIMARY KEY (order_id)");
    expect(sql).toContain("FOREIGN KEY (customer_id) REFERENCES Customer (customer_id)");
  });

  it("supports composite primary keys and composite foreign keys in weak/associative tables", () => {
    const ast = parseLogicalDSL(`
      logicalER
      table Pedido {
        id_cliente: int [pk, not null]
        numero_pedido: int [pk, not null]
      }
      table ItemPedido {
        id_cliente: int [pk, fk -> Pedido.id_cliente, not null]
        numero_pedido: int [pk, fk -> Pedido.numero_pedido, not null]
        id_produto: int [pk, fk -> Produto.id_produto, not null]
        qtd: int [not null]
      }
      table Produto {
        id_produto: int [pk, not null]
        nome: varchar(100) [not null]
      }
    `);

    const sql = generateSQL(ast, { dialect: "postgresql" });
    expect(sql).toContain("CONSTRAINT pk_itempedido PRIMARY KEY (id_cliente, numero_pedido, id_produto)");
    expect(sql).toContain(
      "CONSTRAINT fk_itempedido_pedido FOREIGN KEY (id_cliente, numero_pedido) REFERENCES Pedido (id_cliente, numero_pedido)"
    );
    expect(sql).toContain(
      "CONSTRAINT fk_itempedido_produto FOREIGN KEY (id_produto) REFERENCES Produto (id_produto)"
    );
  });

  it("runs full Conceptual -> Logical -> SQL pipeline on DEFAULT_DIAGRAM_PT", () => {
    const chenAst = parseDSL(DEFAULT_DIAGRAM_PT);
    const { ast: logicalAst } = convertConceptualToLogical(chenAst, { lang: "pt-br" });
    const sql = generateSQL(logicalAst, { dialect: "postgresql" });

    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Cliente");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Pedido");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Cliente_Telefones");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Funcionario");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS Gerente");
    expect(sql).toContain("FOREIGN KEY");
    // Cliente must be created before Pedido and Cliente_Telefones
    expect(sql.indexOf("CREATE TABLE IF NOT EXISTS Cliente (")).toBeLessThan(
      sql.indexOf("CREATE TABLE IF NOT EXISTS Pedido (")
    );
    expect(sql.indexOf("CREATE TABLE IF NOT EXISTS Cliente (")).toBeLessThan(
      sql.indexOf("CREATE TABLE IF NOT EXISTS Cliente_Telefones (")
    );
  });

  it("uses ast.config.dialect by default in generateSQL and maps dialect-specific types across targets", () => {
    const mysqlAst = parseLogicalDSL(`
      logicalER
      dialect mysql
      table Event {
        id: serial [pk, not null]
        created_at: timestamptz
        payload: bytea
        flag: tinyint
      }
    `);

    const autoSql = generateSQL(mysqlAst);
    expect(autoSql).toContain("-- Generated by Neko Model (MySQL)");
    expect(autoSql).toContain("id INT NOT NULL");
    expect(autoSql).toContain("created_at TIMESTAMP");
    expect(autoSql).toContain("payload BLOB");
    expect(autoSql).toContain("flag TINYINT");

    // Explicit dialect option still overrides ast.config.dialect
    const pgOverride = generateSQL(mysqlAst, { dialect: "postgresql" });
    expect(pgOverride).toContain("-- Generated by Neko Model (PostgreSQL)");
    expect(pgOverride).toContain("id SERIAL NOT NULL");
    expect(pgOverride).toContain("created_at TIMESTAMPTZ");
    expect(pgOverride).toContain("payload BYTEA");
    expect(pgOverride).toContain("flag SMALLINT");

    const sqliteOverride = generateSQL(mysqlAst, { dialect: "sqlite" });
    expect(sqliteOverride).toContain("PRAGMA foreign_keys = ON;");
    expect(sqliteOverride).toContain("payload BLOB");
    expect(sqliteOverride).toContain("flag INTEGER");
  });

  it("returns curated dialect-specific SQL column type suggestions", () => {
    const pgTypes = getSqlTypesForDialect("postgresql");
    const mysqlTypes = getSqlTypesForDialect("mysql");
    const sqliteTypes = getSqlTypesForDialect("sqlite");

    expect(pgTypes).toContain("serial");
    expect(pgTypes).toContain("uuid");
    expect(pgTypes).toContain("jsonb");
    expect(pgTypes).toContain("timestamptz");

    expect(mysqlTypes).toContain("int");
    expect(mysqlTypes).toContain("tinyint");
    expect(mysqlTypes).toContain("datetime");
    expect(mysqlTypes).not.toContain("jsonb");

    expect(sqliteTypes).toEqual(["integer", "text", "real", "blob", "numeric"]);
  });
});
