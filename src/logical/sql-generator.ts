import { LogicalAST, LogicalColumn, LogicalTable, LogicalView, SqlDialect } from "./types";
import { getViewSources, resolveViewColumn, toProjectedType } from "./view-columns";

export type { SqlDialect };

export const SQL_TYPES_BY_DIALECT: Record<SqlDialect, readonly string[]> = {
  postgresql: [
    "integer",
    "bigint",
    "smallint",
    "serial",
    "bigserial",
    "varchar(100)",
    "varchar(255)",
    "char(1)",
    "text",
    "numeric(10,2)",
    "real",
    "double precision",
    "boolean",
    "date",
    "time",
    "timestamp",
    "timestamptz",
    "uuid",
    "jsonb",
    "json",
    "bytea"
  ],
  mysql: [
    "int",
    "bigint",
    "smallint",
    "tinyint",
    "varchar(100)",
    "varchar(255)",
    "char(1)",
    "text",
    "decimal(10,2)",
    "float",
    "double",
    "boolean",
    "date",
    "time",
    "datetime",
    "timestamp",
    "json",
    "blob"
  ],
  sqlite: [
    "integer",
    "text",
    "real",
    "blob",
    "numeric"
  ]
};

/**
 * Returns the list of most common column data types for a given SQL dialect.
 */
export function getSqlTypesForDialect(dialect: SqlDialect = "postgresql"): readonly string[] {
  return SQL_TYPES_BY_DIALECT[dialect] || SQL_TYPES_BY_DIALECT.postgresql;
}

export type SqlOnDeleteAction = "NO ACTION" | "RESTRICT" | "CASCADE" | "SET NULL";

export interface SqlGenerateOptions {
  dialect?: SqlDialect;
  includeIfNotExists?: boolean;
  includeDropTables?: boolean;
  onDelete?: SqlOnDeleteAction;
}

const SQL_RESERVED_WORDS = new Set([
  "all", "alter", "and", "as", "asc", "between", "by", "case", "check", "column",
  "constraint", "create", "cross", "current", "database", "default", "delete",
  "desc", "distinct", "drop", "else", "end", "exists", "false", "foreign", "from",
  "full", "group", "having", "in", "index", "inner", "insert", "into", "is",
  "join", "key", "left", "like", "limit", "not", "null", "on", "or", "order",
  "outer", "primary", "references", "right", "schema", "select", "set", "table",
  "then", "to", "true", "union", "unique", "update", "user", "using", "values",
  "view", "when", "where", "with"
]);

function normalizeId(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function quoteIdent(ident: string, dialect: SqlDialect): string {
  const needsQuote =
    !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(ident) ||
    SQL_RESERVED_WORDS.has(ident.toLowerCase());

  if (!needsQuote) return ident;
  if (dialect === "mysql") {
    return `\`${ident.replace(/`/g, "``")}\``;
  }
  return `"${ident.replace(/"/g, '""')}"`;
}

function mapSqlType(rawType: string, dialect: SqlDialect): string {
  const trimmed = (rawType || "").trim();
  if (!trimmed) {
    return dialect === "sqlite" ? "TEXT" : "VARCHAR(100)";
  }

  const lower = trimmed.toLowerCase();
  const parenMatch = lower.match(/^([a-z0-9_]+)\s*(\([^)]+\))$/);
  const base = parenMatch ? parenMatch[1] : lower;
  const args = parenMatch ? parenMatch[2] : "";

  if (dialect === "sqlite") {
    if (["int", "integer", "bigint", "smallint", "tinyint", "serial", "bigserial", "bool", "boolean"].includes(base)) {
      return "INTEGER";
    }
    if (["decimal", "numeric", "float", "double", "real"].includes(base)) {
      return "REAL";
    }
    if (["blob", "bytea", "binary"].includes(base)) {
      return "BLOB";
    }
    return "TEXT";
  }

  if (dialect === "mysql") {
    switch (base) {
      case "int":
      case "integer":
      case "serial":
        return "INT";
      case "bigint":
      case "bigserial":
        return "BIGINT";
      case "smallint":
        return "SMALLINT";
      case "tinyint":
        return `TINYINT${args}`;
      case "boolean":
      case "bool":
        return "TINYINT(1)";
      case "varchar":
        return `VARCHAR${args || "(100)"}`;
      case "char":
        return `CHAR${args || "(1)"}`;
      case "text":
        return "TEXT";
      case "decimal":
      case "numeric":
        return `DECIMAL${args || "(10,2)"}`;
      case "float":
      case "real":
        return "FLOAT";
      case "double":
      case "double precision":
        return "DOUBLE";
      case "date":
        return "DATE";
      case "time":
        return "TIME";
      case "datetime":
        return "DATETIME";
      case "timestamp":
      case "timestamptz":
        return "TIMESTAMP";
      case "uuid":
        return "CHAR(36)";
      case "json":
      case "jsonb":
        return "JSON";
      case "blob":
      case "bytea":
        return "BLOB";
      default:
        return trimmed.toUpperCase();
    }
  }

  // PostgreSQL
  switch (base) {
    case "int":
    case "integer":
      return "INTEGER";
    case "bigint":
      return "BIGINT";
    case "smallint":
    case "tinyint":
      return "SMALLINT";
    case "serial":
      return "SERIAL";
    case "bigserial":
      return "BIGSERIAL";
    case "boolean":
    case "bool":
      return "BOOLEAN";
    case "varchar":
      return `VARCHAR${args || "(100)"}`;
    case "char":
      return `CHAR${args || "(1)"}`;
    case "text":
      return "TEXT";
    case "decimal":
    case "numeric":
      return `NUMERIC${args || "(10,2)"}`;
    case "float":
    case "real":
      return "REAL";
    case "double":
    case "double precision":
      return "DOUBLE PRECISION";
    case "date":
      return "DATE";
    case "time":
      return "TIME";
    case "datetime":
    case "timestamp":
      return "TIMESTAMP";
    case "timestamptz":
      return "TIMESTAMPTZ";
    case "uuid":
      return "UUID";
    case "json":
      return "JSON";
    case "jsonb":
      return "JSONB";
    case "bytea":
    case "blob":
      return "BYTEA";
    default:
      return trimmed.toUpperCase();
  }
}

interface ResolvedFk {
  localColumn: string;
  refTable: string;
  refColumn: string;
}

interface GroupedFkConstraint {
  refTable: string;
  localColumns: string[];
  refColumns: string[];
}

function getTablePkCols(table: LogicalTable): LogicalColumn[] {
  const pks = table.columns.filter((c) => c.isPk);
  return pks.length > 0 ? pks : table.columns.slice(0, 1);
}

function resolveTableForeignKeys(table: LogicalTable, ast: LogicalAST): GroupedFkConstraint[] {
  const tableById = new Map<string, LogicalTable>();
  for (const t of ast.tables) {
    tableById.set(t.id, t);
  }

  const fkCols = table.columns.filter((c) => c.isFk);
  if (fkCols.length === 0) return [];

  // Candidate parent tables connected to this table via ast.relations (prefer rel.to === table.id)
  const incomingParents: LogicalTable[] = [];
  const otherPartners: LogicalTable[] = [];

  for (const rel of ast.relations) {
    if (rel.to === table.id && tableById.has(rel.from)) {
      const parent = tableById.get(rel.from)!;
      if (!incomingParents.includes(parent)) incomingParents.push(parent);
    } else if (rel.from === table.id && tableById.has(rel.to)) {
      const partner = tableById.get(rel.to)!;
      if (!otherPartners.includes(partner)) otherPartners.push(partner);
    }
  }

  const candidateParents = [...incomingParents, ...otherPartners];
  const resolved: ResolvedFk[] = [];

  for (const col of fkCols) {
    if (col.references && tableById.has(col.references.table)) {
      const refTbl = tableById.get(col.references.table)!;
      const refPks = getTablePkCols(refTbl);
      const refCol =
        col.references.column && refTbl.columns.some((c) => c.name === col.references!.column)
          ? col.references.column
          : refPks[0]?.name || col.name;

      resolved.push({
        localColumn: col.name,
        refTable: refTbl.id,
        refColumn: refCol
      });
      continue;
    }

    // Infer parent table from ast.relations + column naming
    const colNorm = normalizeId(col.name);
    let matchedTable: LogicalTable | null = null;
    let matchedCol: string | null = null;

    // 1. Exact PK name match against connected candidate parents
    for (const cand of candidateParents) {
      const pks = getTablePkCols(cand);
      const exactPk = pks.find((pk) => normalizeId(pk.name) === colNorm);
      if (exactPk) {
        matchedTable = cand;
        matchedCol = exactPk.name;
        break;
      }
    }

    // 2. Column name contains candidate table slug (e.g. id_cliente -> Cliente)
    if (!matchedTable) {
      for (const cand of candidateParents) {
        const slug = normalizeId(cand.id);
        if (slug && colNorm.includes(slug)) {
          const pks = getTablePkCols(cand);
          matchedTable = cand;
          matchedCol = pks[0]?.name || col.name;
          break;
        }
      }
    }

    // 3. Fallback if there is a single unambiguous incoming parent table
    if (!matchedTable && incomingParents.length === 1) {
      const onlyParent = incomingParents[0];
      const pks = getTablePkCols(onlyParent);
      matchedTable = onlyParent;
      matchedCol = pks[0]?.name || col.name;
    }

    // 4. Global slug match across all tables in AST (even if relation line wasn't drawn yet)
    if (!matchedTable) {
      for (const cand of ast.tables) {
        if (cand.id === table.id) continue;
        const slug = normalizeId(cand.id);
        if (slug && (colNorm === `id_${slug}` || colNorm === `${slug}_id`)) {
          const pks = getTablePkCols(cand);
          matchedTable = cand;
          matchedCol = pks[0]?.name || col.name;
          break;
        }
      }
    }

    if (matchedTable && matchedCol) {
      resolved.push({
        localColumn: col.name,
        refTable: matchedTable.id,
        refColumn: matchedCol
      });
    }
  }

  // Group composite FKs referencing the same multi-column PK parent; keep single-PK FKs separate
  const grouped: GroupedFkConstraint[] = [];
  const compositeBuckets = new Map<string, GroupedFkConstraint>();

  for (const fk of resolved) {
    const parentTbl = tableById.get(fk.refTable);
    const parentPkCount = parentTbl ? getTablePkCols(parentTbl).length : 1;

    if (parentPkCount > 1) {
      let bucket = compositeBuckets.get(fk.refTable);
      if (!bucket) {
        bucket = { refTable: fk.refTable, localColumns: [], refColumns: [] };
        compositeBuckets.set(fk.refTable, bucket);
        grouped.push(bucket);
      }
      if (!bucket.refColumns.includes(fk.refColumn)) {
        bucket.localColumns.push(fk.localColumn);
        bucket.refColumns.push(fk.refColumn);
      } else {
        // Distinct FK referencing the same column -> separate constraint
        grouped.push({
          refTable: fk.refTable,
          localColumns: [fk.localColumn],
          refColumns: [fk.refColumn]
        });
      }
    } else {
      grouped.push({
        refTable: fk.refTable,
        localColumns: [fk.localColumn],
        refColumns: [fk.refColumn]
      });
    }
  }

  return grouped;
}

/** Orders items after their parents, keeping declaration order. Items in a cycle go last. */
function topologicalSort<T extends { id: string }>(
  items: T[],
  getParentIds: (item: T) => string[]
): T[] {
  const itemById = new Map<string, T>();
  const inDegree = new Map<string, number>();
  const dependents = new Map<string, Set<string>>();

  for (const item of items) {
    itemById.set(item.id, item);
    inDegree.set(item.id, 0);
    dependents.set(item.id, new Set());
  }

  for (const item of items) {
    for (const parentId of new Set(getParentIds(item))) {
      if (parentId === item.id || !itemById.has(parentId)) continue; // ignore self-references
      dependents.get(parentId)!.add(item.id);
      inDegree.set(item.id, (inDegree.get(item.id) || 0) + 1);
    }
  }

  const queue = items.filter((item) => inDegree.get(item.id) === 0).map((item) => item.id);
  const ordered: T[] = [];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const id = queue.shift()!;
    visited.add(id);
    ordered.push(itemById.get(id)!);

    for (const childId of dependents.get(id) || []) {
      const nextDeg = (inDegree.get(childId) || 1) - 1;
      inDegree.set(childId, nextDeg);
      if (nextDeg === 0) {
        queue.push(childId);
      }
    }
  }

  // Append any remaining items involved in circular references
  return [...ordered, ...items.filter((item) => !visited.has(item.id))];
}

/** Finds the `ON` condition between two tables from a foreign key in either direction. */
function findJoinCondition(
  a: string,
  b: string,
  fkMap: Map<string, GroupedFkConstraint[]>,
  dialect: SqlDialect
): string | null {
  for (const [child, parent] of [
    [a, b],
    [b, a]
  ]) {
    const fk = (fkMap.get(child) || []).find((f) => f.refTable === parent);
    if (fk) {
      return fk.localColumns
        .map(
          (col, i) =>
            `${quoteIdent(child, dialect)}.${quoteIdent(col, dialect)} = ` +
            `${quoteIdent(parent, dialect)}.${quoteIdent(fk.refColumns[i], dialect)}`
        )
        .join(" AND ");
    }
  }
  return null;
}

/** Builds a runnable `SELECT` for a view without a query, from its columns and linked sources. */
function synthesizeViewSelect(
  view: LogicalView,
  ast: LogicalAST,
  fkMap: Map<string, GroupedFkConstraint[]>,
  dialect: SqlDialect
): { comments: string[]; select: string } {
  const sources = getViewSources(ast, view.id);
  const comments: string[] = [];

  const projection = view.columns.map((col) => {
    const alias = quoteIdent(col.name, dialect);
    const match = resolveViewColumn(col.name, sources);
    if (!match) {
      // A bare NULL would turn the column into text in PostgreSQL
      const value =
        dialect === "postgresql"
          ? `CAST(NULL AS ${mapSqlType(toProjectedType(col.dataType), dialect)})`
          : "NULL";
      return `${value} AS ${alias}`;
    }
    const ref = `${quoteIdent(match.sourceId, dialect)}.${quoteIdent(match.column, dialect)}`;
    return match.column === col.name ? ref : `${ref} AS ${alias}`;
  });

  if (sources.length === 0) {
    return { comments, select: `SELECT\n  ${projection.join(",\n  ") || "1 AS placeholder"}` };
  }

  const first = quoteIdent(sources[0].id, dialect);
  const from = [`FROM ${first}`];
  const joined = [sources[0].id];
  const pending = sources.slice(1).map((s) => s.id);

  while (pending.length > 0) {
    let nextIdx = -1;
    let condition: string | null = null;
    for (let i = 0; i < pending.length && !condition; i++) {
      for (const done of joined) {
        condition = findJoinCondition(pending[i], done, fkMap, dialect);
        if (condition) {
          nextIdx = i;
          break;
        }
      }
    }
    const [next] = pending.splice(Math.max(nextIdx, 0), 1);
    if (condition) {
      from.push(`JOIN ${quoteIdent(next, dialect)} ON ${condition}`);
    } else {
      comments.push(
        `-- Review: no foreign key links ${next} to the other sources of ${view.id}; replace the CROSS JOIN with the right join condition.`
      );
      from.push(`CROSS JOIN ${quoteIdent(next, dialect)}`);
    }
    joined.push(next);
  }

  // With several sources, a bare * could repeat column names, which views reject
  const columns = projection.join(",\n  ") || (sources.length > 1 ? `${first}.*` : "*");
  return { comments, select: `SELECT\n  ${columns}\n${from.join("\n")}` };
}

function buildCreateView(
  view: LogicalView,
  ast: LogicalAST,
  fkMap: Map<string, GroupedFkConstraint[]>,
  dialect: SqlDialect,
  includeIfNotExists: boolean
): string[] {
  const lines: string[] = [];
  const nativeMaterialized = Boolean(view.materialized) && dialect === "postgresql";

  if (view.materialized && !nativeMaterialized) {
    const dialectName = dialect === "mysql" ? "MySQL" : "SQLite";
    lines.push(`-- Note: ${dialectName} has no materialized views; ${view.id} is created as a regular view.`);
  }

  let select = (view.query || "").trim().replace(/[\s;]+$/, "");
  if (!select) {
    const synthesized = synthesizeViewSelect(view, ast, fkMap, dialect);
    lines.push(...synthesized.comments);
    select = synthesized.select;
  }

  const orReplace = includeIfNotExists ? "OR REPLACE " : "";
  const ifNotExists = includeIfNotExists ? "IF NOT EXISTS " : "";
  const create = nativeMaterialized
    ? `CREATE MATERIALIZED VIEW ${ifNotExists}`
    : dialect === "sqlite"
      ? `CREATE VIEW ${ifNotExists}`
      : `CREATE ${orReplace}VIEW `;
  lines.push(`${create}${quoteIdent(view.id, dialect)} AS`);

  // A trailing line comment in the user's query would swallow the semicolon
  const lastLine = select.slice(select.lastIndexOf("\n") + 1);
  lines.push(`${select}${/--|#/.test(lastLine) ? "\n" : ""};`);
  return lines;
}

/**
 * Generates executable SQL DDL (`CREATE TABLE` and `CREATE VIEW`) from a LogicalAST.
 */
export function generateSQL(ast: LogicalAST, options: SqlGenerateOptions = {}): string {
  const dialect: SqlDialect = options.dialect || ast.config.dialect || "postgresql";
  const includeIfNotExists = options.includeIfNotExists ?? true;
  const includeDropTables = options.includeDropTables ?? false;
  const onDelete: SqlOnDeleteAction = options.onDelete || "NO ACTION";

  const dialectTitle =
    dialect === "postgresql" ? "PostgreSQL" : dialect === "mysql" ? "MySQL" : "SQLite";

  const lines: string[] = [];
  lines.push(`-- Generated by Neko Model (${dialectTitle})`);

  const views = ast.views || [];
  if (ast.tables.length === 0 && views.length === 0) {
    lines.push("-- No tables defined in diagram.");
    return lines.join("\n") + "\n";
  }

  if (dialect === "sqlite") {
    lines.push("");
    lines.push("PRAGMA foreign_keys = ON;");
  }

  const fkMap = new Map<string, GroupedFkConstraint[]>();
  for (const table of ast.tables) {
    fkMap.set(table.id, resolveTableForeignKeys(table, ast));
  }

  const orderedTables = topologicalSort(ast.tables, (t) =>
    (fkMap.get(t.id) || []).map((fk) => fk.refTable)
  );
  const orderedViews = topologicalSort(views, (v) =>
    (ast.viewDependencies || []).filter((d) => d.to === v.id).map((d) => d.from)
  );

  if (includeDropTables) {
    lines.push("");
    // Views read from tables, so they are dropped first
    for (const view of [...orderedViews].reverse()) {
      const isPg = dialect === "postgresql";
      const kind = view.materialized && isPg ? "MATERIALIZED VIEW" : "VIEW";
      lines.push(`DROP ${kind} IF EXISTS ${quoteIdent(view.id, dialect)}${isPg ? " CASCADE" : ""};`);
    }
    const reversed = [...orderedTables].reverse();
    for (const table of reversed) {
      const qTable = quoteIdent(table.id, dialect);
      const cascade = dialect === "postgresql" ? " CASCADE" : "";
      lines.push(`DROP TABLE IF EXISTS ${qTable}${cascade};`);
    }
  }

  for (const table of orderedTables) {
    lines.push("");
    const qTable = quoteIdent(table.id, dialect);
    const ifNotExistsClause = includeIfNotExists ? "IF NOT EXISTS " : "";
    lines.push(`CREATE TABLE ${ifNotExistsClause}${qTable} (`);

    const defs: string[] = [];

    for (const col of table.columns) {
      const qCol = quoteIdent(col.name, dialect);
      const sqlType = mapSqlType(col.dataType, dialect);
      const modifiers: string[] = [];
      if (col.isNotNull || col.isPk) modifiers.push("NOT NULL");
      if (col.isUnique && !col.isPk) modifiers.push("UNIQUE");
      const modStr = modifiers.length > 0 ? ` ${modifiers.join(" ")}` : "";
      defs.push(`  ${qCol} ${sqlType}${modStr}`);
    }

    const pkCols = table.columns.filter((c) => c.isPk);
    if (pkCols.length > 0) {
      const pkList = pkCols.map((c) => quoteIdent(c.name, dialect)).join(", ");
      const pkName = `pk_${normalizeId(table.id)}`;
      if (dialect === "sqlite") {
        defs.push(`  PRIMARY KEY (${pkList})`);
      } else {
        defs.push(`  CONSTRAINT ${quoteIdent(pkName, dialect)} PRIMARY KEY (${pkList})`);
      }
    }

    const fks = fkMap.get(table.id) || [];
    const usedFkNames = new Set<string>();
    for (const fk of fks) {
      const localList = fk.localColumns.map((c) => quoteIdent(c, dialect)).join(", ");
      const refList = fk.refColumns.map((c) => quoteIdent(c, dialect)).join(", ");
      const qRefTable = quoteIdent(fk.refTable, dialect);
      const onDeleteClause = onDelete !== "NO ACTION" ? ` ON DELETE ${onDelete}` : "";

      if (dialect === "sqlite") {
        defs.push(`  FOREIGN KEY (${localList}) REFERENCES ${qRefTable} (${refList})${onDeleteClause}`);
      } else {
        let fkName = `fk_${normalizeId(table.id)}_${normalizeId(fk.refTable)}`;
        if (usedFkNames.has(fkName)) {
          fkName = `fk_${normalizeId(table.id)}_${normalizeId(fk.localColumns[0])}`;
        }
        let suffix = 2;
        const baseFkName = fkName;
        while (usedFkNames.has(fkName)) {
          fkName = `${baseFkName}_${suffix++}`;
        }
        usedFkNames.add(fkName);

        defs.push(
          `  CONSTRAINT ${quoteIdent(fkName, dialect)} FOREIGN KEY (${localList}) REFERENCES ${qRefTable} (${refList})${onDeleteClause}`
        );
      }
    }

    lines.push(defs.join(",\n"));

    if (dialect === "mysql") {
      lines.push(") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
    } else {
      lines.push(");");
    }
  }

  for (const view of orderedViews) {
    lines.push("", ...buildCreateView(view, ast, fkMap, dialect, includeIfNotExists));
  }

  return lines.join("\n") + "\n";
}
