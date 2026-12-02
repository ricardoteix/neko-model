import { Attribute, ChenAST, Connection, Entity, Relationship } from "../types";
import { isHeuserNotation, parseMinMaxCardinality } from "../conceptual-notation";
import {
  LogicalAST,
  LogicalCardinality,
  LogicalColumn,
  LogicalNotation,
  LogicalRelation,
  LogicalTable
} from "./types";

export type SpecializationStrategy = "super-and-sub" | "single-table" | "table-per-subclass";

export interface ConversionOptions {
  specializationStrategy?: SpecializationStrategy;
  includeDerived?: boolean;
  notation?: LogicalNotation;
  lang?: "pt-br" | "en";
}

export interface ConversionSummary {
  totalTables: number;
  entityTablesCount: number;
  weakTablesCount: number;
  associativeTablesCount: number;
  multivaluedTablesCount: number;
  relationsCount: number;
  omittedDerivedCount: number;
  specializationsCount: number;
  notes: string[];
}

export interface ConversionResult {
  ast: LogicalAST;
  summary: ConversionSummary;
}

function normalizeStr(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function toSlug(s: string): string {
  return normalizeStr(s).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
}

function capitalize(s: string): string {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Heuristically infers a practical SQL data type from an attribute name and key role.
 */
export function inferSqlType(attrName: string, isKey = false): string {
  const n = normalizeStr(attrName);

  // Explicit string-based identifiers even when used as keys
  if (/(^|_)cpf($|_)/.test(n)) return "varchar(14)";
  if (/(^|_)cnpj($|_)/.test(n)) return "varchar(18)";
  if (/(^|_)cep($|_)|(^|_)zip($|_)/.test(n)) return "varchar(10)";
  if (/(^|_)ssn($|_)/.test(n)) return "varchar(11)";
  if (/(^|_)email($|_)|e_mail/.test(n)) return "varchar(150)";
  if (/(^|_)telefone|(^|_)phone|celular|whatsapp/.test(n)) return "varchar(20)";
  if (/(^|_)uf($|_)|(^|_)sigla($|_)/.test(n)) return "char(2)";
  if (/(^|_)placa($|_)|(^|_)sku($|_)|(^|_)isbn($|_)|crm|license/.test(n)) return "varchar(30)";

  if (isKey) {
    return "int";
  }

  // Date & Time
  if (/(timestamp|datetime|data_hora|criado_em|atualizado_em|created_at|updated_at)/.test(n)) {
    return "timestamp";
  }
  if (/(^|_)hora($|_)|(^|_)time($|_)/.test(n)) {
    return "time";
  }
  if (/(^|_)data($|_)|date|nascimento|birth|validade|vencimento|dt_/.test(n)) {
    return "date";
  }

  // Monetary & decimal numbers
  if (/(preco|price|valor|value|salario|salary|total|taxa|fee|custo|cost|peso|weight|altura|height|desconto|discount|nota|grade|saldo|balance|amount)/.test(n)) {
    return "decimal(10,2)";
  }

  // Integers & counts
  if (/(^|_)id($|_)|_id$|^id_|codigo|code|numero|num_|_no$|qtd|quant|qty|idade|age|ano|year|estoque|stock|nivel|level|ordem|order_num|carga_horaria/.test(n)) {
    return "int";
  }

  // Booleans
  if (/(ativo|active|^is_|^eh_|^has_|flag|habilitado|enabled|confirmado|pago|paid|concluido|disponivel|available)/.test(n)) {
    return "boolean";
  }

  // Long text
  if (/(descricao|description|obs|observacao|biografia|bio|comentario|comment|conteudo|content|texto|text|resumo|summary|diagnostico|diagnosis|historico|notas|notes)/.test(n)) {
    return "text";
  }

  return "varchar(100)";
}

function isManyCardinality(card: string | null): boolean {
  if (!card) return false;
  const minMax = parseMinMaxCardinality(card);
  if (minMax) {
    return minMax.max !== "1";
  }
  const c = card.trim().toLowerCase();
  if (c === "1" || c === "0..1" || c === "1..1" || c === "0,1" || c === "1,1" || c === "one") {
    return false;
  }
  return /[nm*]/.test(c) || c.includes("many") || /^(\d+)\.\.[2-9]/.test(c);
}

function makeFkColumnName(
  sourceTableId: string,
  pkColName: string,
  lang: "pt-br" | "en",
  disambiguator?: string
): string {
  const sourceSlug = toSlug(sourceTableId);
  const pkNorm = normalizeStr(pkColName);
  let base: string;

  if (pkNorm === "id") {
    base = lang === "pt-br" ? `id_${sourceSlug}` : `${sourceSlug}_id`;
  } else if (pkNorm.includes(sourceSlug)) {
    base = pkColName;
  } else {
    base = `${pkColName}_${sourceSlug}`;
  }

  if (disambiguator) {
    const disSlug = toSlug(disambiguator);
    return `${base}_${disSlug}`;
  }
  return base;
}

function ensureUniqueColumnName(table: LogicalTable, desired: string): string {
  const existing = new Set(table.columns.map((c) => c.name.toLowerCase()));
  if (!existing.has(desired.toLowerCase())) return desired;
  let counter = 2;
  while (existing.has(`${desired}_${counter}`.toLowerCase())) {
    counter++;
  }
  return `${desired}_${counter}`;
}

function addColumnIfMissing(table: LogicalTable, col: LogicalColumn): void {
  const existing = table.columns.find((c) => c.name.toLowerCase() === col.name.toLowerCase());
  if (existing) {
    if (col.isPk) existing.isPk = true;
    if (col.isFk) existing.isFk = true;
    if (col.isNotNull) existing.isNotNull = true;
    if (col.isUnique) existing.isUnique = true;
    if (col.references && !existing.references) existing.references = col.references;
    return;
  }
  table.columns.push(col);
}

function getPrimaryKeyColumns(table: LogicalTable): LogicalColumn[] {
  const pks = table.columns.filter((c) => c.isPk);
  if (pks.length > 0) return pks;
  return table.columns.length > 0 ? [table.columns[0]] : [];
}

/**
 * Converts a Conceptual Chen ER AST into a Relational Logical ER AST using
 * classical ER-to-Relational mapping rules (Elmasri & Navathe / Heuser).
 */
export function convertConceptualToLogical(
  chenAst: ChenAST,
  options: ConversionOptions = {}
): ConversionResult {
  const strategy: SpecializationStrategy = options.specializationStrategy || "super-and-sub";
  const includeDerived = Boolean(options.includeDerived);
  const notation: LogicalNotation = options.notation || "both";
  const lang: "pt-br" | "en" = options.lang || "pt-br";

  const tablesMap = new Map<string, LogicalTable>();
  const relations: LogicalRelation[] = [];
  const multivaluedQueue: Array<{ ownerId: string; attr: Attribute }> = [];
  const tableRedirectMap = new Map<string, string>();
  const notes: string[] = [];

  const summary: ConversionSummary = {
    totalTables: 0,
    entityTablesCount: 0,
    weakTablesCount: 0,
    associativeTablesCount: 0,
    multivaluedTablesCount: 0,
    relationsCount: 0,
    omittedDerivedCount: 0,
    specializationsCount: chenAst.specializations.length,
    notes
  };

  const resolveTableId = (entityId: string): string => {
    let cur = entityId;
    const visited = new Set<string>();
    while (tableRedirectMap.has(cur) && !visited.has(cur)) {
      visited.add(cur);
      cur = tableRedirectMap.get(cur)!;
    }
    return cur;
  };

  const nextRelId = () => `rel_${relations.length + 1}`;

  const isMinMaxMode = isHeuserNotation(chenAst.config.notation);

  function getEffectiveParticipation(
    epConn: Connection,
    oppositeConn?: Connection
  ): "partial" | "total" {
    if (oppositeConn) {
      const oppParsed = parseMinMaxCardinality(oppositeConn.cardinality);
      if (oppParsed && (isMinMaxMode || epConn.participation === "partial")) {
        return oppParsed.min >= 1 ? "total" : "partial";
      }
    } else {
      const ownParsed = parseMinMaxCardinality(epConn.cardinality);
      if (ownParsed && (isMinMaxMode || epConn.participation === "partial")) {
        return ownParsed.min >= 1 ? "total" : "partial";
      }
    }
    return epConn.participation;
  }

  const flattenAttributes = (
    attrs: Attribute[],
    targetTable: LogicalTable,
    ownerEntityId: string | null,
    prefix = "",
    forceNullable = false,
    allowKeys = true
  ) => {
    for (const attr of attrs) {
      if (attr.isDerived && !includeDerived) {
        summary.omittedDerivedCount++;
        continue;
      }

      if (attr.isMultivalued && ownerEntityId) {
        multivaluedQueue.push({ ownerId: ownerEntityId, attr });
        continue;
      }

      const colName = prefix ? `${prefix}_${attr.id}` : attr.id;

      if (attr.isComposite && attr.children && attr.children.length > 0) {
        flattenAttributes(
          attr.children,
          targetTable,
          ownerEntityId,
          colName,
          forceNullable,
          allowKeys
        );
        continue;
      }

      const isKey = allowKeys && (attr.isKey || attr.isWeakKey);
      addColumnIfMissing(targetTable, {
        name: colName,
        dataType: inferSqlType(colName, isKey),
        isPk: isKey,
        isFk: false,
        isNotNull: isKey && !forceNullable,
        isUnique: false
      });
    }
  };

  // Identify all subclass entities so we don't synthesize bogus surrogate PKs for them
  const subclassIds = new Set<string>();
  for (const spec of chenAst.specializations) {
    for (const sub of spec.subclasses) {
      subclassIds.add(sub);
    }
  }

  const entityMap = new Map<string, Entity>();
  for (const ent of chenAst.entities) {
    entityMap.set(ent.id, ent);
  }

  // Step 1: Map Strong and Weak Entities to initial Tables
  for (const ent of chenAst.entities) {
    const table: LogicalTable = {
      id: ent.id,
      columns: [],
      pos: null,
      style: ent.style ? { ...ent.style } : null
    };

    flattenAttributes(ent.attributes, table, ent.id, "", false, true);

    // Synthesize surrogate PK for strong non-subclass entities without an explicit key
    if (!ent.isWeak && !subclassIds.has(ent.id) && !table.columns.some((c) => c.isPk)) {
      const slug = toSlug(ent.id);
      const syntheticPk = lang === "pt-br" ? `id_${slug}` : `${slug}_id`;
      table.columns.unshift({
        name: syntheticPk,
        dataType: "int",
        isPk: true,
        isFk: false,
        isNotNull: true,
        isUnique: false
      });
      notes.push(
        lang === "pt-br"
          ? `Chave primária sintética "${syntheticPk}" adicionada à tabela "${ent.id}".`
          : `Synthetic primary key "${syntheticPk}" added to table "${ent.id}".`
      );
    }

    tablesMap.set(ent.id, table);
    if (ent.isWeak) summary.weakTablesCount++;
    else summary.entityTablesCount++;
  }

  // Helper to collect connections belonging to a relationship
  interface RelEndpoint {
    entityId: string;
    conn: Connection;
  }

  const getRelationshipEndpoints = (relId: string): RelEndpoint[] => {
    const eps: RelEndpoint[] = [];
    for (const c of chenAst.connections) {
      if (c.from === relId && entityMap.has(c.to)) {
        eps.push({ entityId: c.to, conn: c });
      } else if (c.to === relId && entityMap.has(c.from)) {
        eps.push({ entityId: c.from, conn: c });
      }
    }
    return eps;
  };

  // Step 2: Map Identifying Relationships & Weak Entities (owner PK migrates as PK + FK)
  const handledRelIds = new Set<string>();

  // Run multiple passes to support chained weak entities
  for (let pass = 0; pass < Math.max(1, chenAst.relationships.length); pass++) {
    let progressed = false;
    for (const rel of chenAst.relationships) {
      if (handledRelIds.has(rel.id)) continue;
      const eps = getRelationshipEndpoints(rel.id);
      if (eps.length !== 2) continue;

      const entA = entityMap.get(eps[0].entityId)!;
      const entB = entityMap.get(eps[1].entityId)!;
      const isWeakPair =
        (entA.isWeak && !entB.isWeak) ||
        (!entA.isWeak && entB.isWeak) ||
        (rel.isIdentifying && (entA.isWeak || entB.isWeak));

      if (!isWeakPair && !rel.isIdentifying) continue;

      // Determine owner vs weak side
      let ownerEp = eps[0];
      let weakEp = eps[1];
      if (entA.isWeak && !entB.isWeak) {
        ownerEp = eps[1];
        weakEp = eps[0];
      } else if (!entA.isWeak && entB.isWeak) {
        ownerEp = eps[0];
        weakEp = eps[1];
      } else {
        // Both same kind but identifying relationship: side with "1" is owner
        if (isManyCardinality(eps[0].conn.cardinality) && !isManyCardinality(eps[1].conn.cardinality)) {
          ownerEp = eps[1];
          weakEp = eps[0];
        }
      }

      const ownerTable = tablesMap.get(ownerEp.entityId);
      const weakTable = tablesMap.get(weakEp.entityId);
      if (!ownerTable || !weakTable) continue;

      const ownerPks = getPrimaryKeyColumns(ownerTable);
      if (ownerPks.length === 0) continue;

      // Prepend owner PK(s) as PK + FK on weak table
      const fkCols: LogicalColumn[] = ownerPks.map((pk) => ({
        name: makeFkColumnName(ownerTable.id, pk.name, lang),
        dataType: pk.dataType || "int",
        isPk: true,
        isFk: true,
        isNotNull: true,
        isUnique: false,
        references: { table: ownerTable.id, column: pk.name }
      }));

      for (let i = fkCols.length - 1; i >= 0; i--) {
        const existingIdx = weakTable.columns.findIndex(
          (c) => c.name.toLowerCase() === fkCols[i].name.toLowerCase()
        );
        if (existingIdx !== -1) {
          weakTable.columns[existingIdx].isPk = true;
          weakTable.columns[existingIdx].isFk = true;
          weakTable.columns[existingIdx].isNotNull = true;
          weakTable.columns[existingIdx].references = fkCols[i].references;
        } else {
          weakTable.columns.unshift(fkCols[i]);
        }
      }

      // Migrate relationship attributes into weak entity table
      flattenAttributes(rel.attributes, weakTable, weakTable.id, "", false, false);

      const toMany = isManyCardinality(weakEp.conn.cardinality) || !isManyCardinality(ownerEp.conn.cardinality);
      const ownerPart = getEffectiveParticipation(ownerEp.conn, weakEp.conn);
      const toCard: LogicalCardinality = toMany
        ? ownerPart === "total"
          ? "1..N"
          : "0..N"
        : ownerPart === "total"
          ? "1"
          : "0..1";

      relations.push({
        id: nextRelId(),
        from: ownerTable.id,
        to: weakTable.id,
        fromCard: "1",
        toCard,
        identifying: true,
        label: rel.id,
        style: null
      });

      handledRelIds.add(rel.id);
      progressed = true;
    }
    if (!progressed) break;
  }

  // Step 3: Map Specializations / Generalizations
  for (const spec of chenAst.specializations) {
    const superTable = tablesMap.get(spec.superclass);
    if (!superTable || spec.subclasses.length === 0) continue;

    const superPks = getPrimaryKeyColumns(superTable);

    if (strategy === "super-and-sub") {
      for (const subId of spec.subclasses) {
        const subTable = tablesMap.get(subId);
        if (!subTable) continue;

        for (let i = superPks.length - 1; i >= 0; i--) {
          const pk = superPks[i];
          const fkCol: LogicalColumn = {
            name: pk.name,
            dataType: pk.dataType || "int",
            isPk: true,
            isFk: true,
            isNotNull: true,
            isUnique: false,
            references: { table: superTable.id, column: pk.name }
          };
          const existing = subTable.columns.find((c) => c.name.toLowerCase() === fkCol.name.toLowerCase());
          if (existing) {
            existing.isPk = true;
            existing.isFk = true;
            existing.isNotNull = true;
            existing.references = fkCol.references;
          } else {
            subTable.columns.unshift(fkCol);
          }
        }

        relations.push({
          id: nextRelId(),
          from: superTable.id,
          to: subTable.id,
          fromCard: "1",
          toCard: "0..1",
          identifying: true,
          label: spec.id || (lang === "pt-br" ? "é um" : "is a"),
          style: null
        });
      }
    } else if (strategy === "single-table") {
      const superSlug = toSlug(superTable.id);
      if (spec.type === "disjoint") {
        const discName = lang === "pt-br" ? `tipo_${superSlug}` : `${superSlug}_type`;
        addColumnIfMissing(superTable, {
          name: discName,
          dataType: "varchar(50)",
          isPk: false,
          isFk: false,
          isNotNull: spec.participation === "total",
          isUnique: false
        });
      } else {
        for (const subId of spec.subclasses) {
          const subSlug = toSlug(subId);
          const flagName = lang === "pt-br" ? `eh_${subSlug}` : `is_${subSlug}`;
          addColumnIfMissing(superTable, {
            name: flagName,
            dataType: "boolean",
            isPk: false,
            isFk: false,
            isNotNull: true,
            isUnique: false
          });
        }
      }

      for (const subId of spec.subclasses) {
        const subTable = tablesMap.get(subId);
        if (!subTable) continue;
        for (const col of subTable.columns) {
          if (col.isPk) continue;
          addColumnIfMissing(superTable, {
            ...col,
            isPk: false,
            isNotNull: false
          });
        }
        tablesMap.delete(subId);
        tableRedirectMap.set(subId, superTable.id);
      }
    } else if (strategy === "table-per-subclass") {
      for (const subId of spec.subclasses) {
        const subTable = tablesMap.get(subId);
        if (!subTable) continue;

        // Prepend superclass columns into each subclass table
        const inheritedCols = superTable.columns.map((c) => ({ ...c }));
        for (let i = inheritedCols.length - 1; i >= 0; i--) {
          const col = inheritedCols[i];
          if (!subTable.columns.some((c) => c.name.toLowerCase() === col.name.toLowerCase())) {
            subTable.columns.unshift(col);
          }
        }
      }

      // Check if superclass participates in any external relationship
      const superHasExternalRels = chenAst.connections.some(
        (c) =>
          (c.from === superTable.id || c.to === superTable.id) &&
          c.from !== spec.id &&
          c.to !== spec.id
      );

      if (spec.participation === "total" && !superHasExternalRels) {
        tablesMap.delete(superTable.id);
        notes.push(
          lang === "pt-br"
            ? `Especialização total "${spec.id}": atributos de "${superTable.id}" distribuídos nas subclasses.`
            : `Total specialization "${spec.id}": attributes of "${superTable.id}" pushed down to subclasses.`
        );
      } else {
        // Keep superclass and connect subclasses cleanly
        for (const subId of spec.subclasses) {
          const subTable = tablesMap.get(subId);
          if (!subTable) continue;
          for (const pk of superPks) {
            const c = subTable.columns.find((col) => col.name.toLowerCase() === pk.name.toLowerCase());
            if (c) {
              c.isFk = true;
              c.references = { table: superTable.id, column: pk.name };
            }
          }
          relations.push({
            id: nextRelId(),
            from: superTable.id,
            to: subTable.id,
            fromCard: "1",
            toCard: "0..1",
            identifying: true,
            label: spec.id,
            style: null
          });
        }
      }
    }
  }

  // Step 4: Map Remaining Relationships (1:1, 1:N, N:M, Recursive, N-ary)
  for (const rel of chenAst.relationships) {
    if (handledRelIds.has(rel.id)) continue;

    const rawEps = getRelationshipEndpoints(rel.id);
    if (rawEps.length === 0) continue;

    // Resolve redirects (e.g., single-table specialization)
    const eps = rawEps
      .map((ep) => ({
        entityId: resolveTableId(ep.entityId),
        conn: ep.conn
      }))
      .filter((ep) => tablesMap.has(ep.entityId));

    if (eps.length < 2) continue;

    const isBinary = eps.length === 2;
    const manyA = isManyCardinality(eps[0].conn.cardinality);
    const manyB = isBinary ? isManyCardinality(eps[1].conn.cardinality) : true;

    // 4A. N-ary (3+ entities) OR Binary N:M -> Associative Table
    if (!isBinary || (manyA && manyB)) {
      let assocName = rel.id;
      if (tablesMap.has(assocName)) {
        assocName = `${rel.id}_Assoc`;
      }

      const assocTable: LogicalTable = {
        id: assocName,
        columns: [],
        pos: null,
        style: rel.style ? { ...rel.style } : null
      };

      const entityOccurrences = new Map<string, number>();

      for (const ep of eps) {
        const targetTable = tablesMap.get(ep.entityId)!;
        const occ = (entityOccurrences.get(ep.entityId) || 0) + 1;
        entityOccurrences.set(ep.entityId, occ);

        const isDuplicateEntity = eps.filter((x) => x.entityId === ep.entityId).length > 1;
        const disambiguator = isDuplicateEntity ? ep.conn.role || String(occ) : undefined;

        const pks = getPrimaryKeyColumns(targetTable);
        for (const pk of pks) {
          const fkName = ensureUniqueColumnName(
            assocTable,
            makeFkColumnName(targetTable.id, pk.name, lang, disambiguator)
          );
          assocTable.columns.push({
            name: fkName,
            dataType: pk.dataType || "int",
            isPk: true,
            isFk: true,
            isNotNull: true,
            isUnique: false,
            references: { table: targetTable.id, column: pk.name }
          });
        }

        const oppConn = isBinary ? eps[ep === eps[0] ? 1 : 0].conn : undefined;
        const epPart = getEffectiveParticipation(ep.conn, oppConn);
        const toCard: LogicalCardinality = epPart === "total" ? "1..N" : "0..N";
        relations.push({
          id: nextRelId(),
          from: targetTable.id,
          to: assocTable.id,
          fromCard: "1",
          toCard,
          identifying: true,
          label: ep.conn.role || null,
          style: null
        });
      }

      // Add relationship attributes to associative table
      flattenAttributes(rel.attributes, assocTable, assocTable.id, "", false, false);

      tablesMap.set(assocTable.id, assocTable);
      summary.associativeTablesCount++;
      handledRelIds.add(rel.id);
      continue;
    }

    // 4B. Binary 1:N (or N:1)
    if (manyA !== manyB) {
      const oneEp = manyA ? eps[1] : eps[0];
      const manyEp = manyA ? eps[0] : eps[1];

      const oneTable = tablesMap.get(oneEp.entityId)!;
      const manyTable = tablesMap.get(manyEp.entityId)!;
      const isRecursive = oneTable.id === manyTable.id;

      const manyPart = getEffectiveParticipation(manyEp.conn, oneEp.conn);
      const onePart = getEffectiveParticipation(oneEp.conn, manyEp.conn);

      const onePks = getPrimaryKeyColumns(oneTable);
      for (const pk of onePks) {
        const disamb = isRecursive
          ? oneEp.conn.role || manyEp.conn.role || (lang === "pt-br" ? "pai" : "parent")
          : undefined;
        const desiredName = makeFkColumnName(oneTable.id, pk.name, lang, disamb);
        const finalName = isRecursive
          ? ensureUniqueColumnName(manyTable, desiredName)
          : desiredName;

        addColumnIfMissing(manyTable, {
          name: finalName,
          dataType: pk.dataType || "int",
          isPk: false,
          isFk: true,
          isNotNull: manyPart === "total" && !isRecursive,
          isUnique: false,
          references: { table: oneTable.id, column: pk.name }
        });
      }

      // Migrate relationship attributes to the N-side table
      flattenAttributes(rel.attributes, manyTable, manyTable.id, "", false, false);

      const fromCard: LogicalCardinality =
        manyPart === "total" && !isRecursive ? "1" : "0..1";
      const toCard: LogicalCardinality = onePart === "total" ? "1..N" : "0..N";

      relations.push({
        id: nextRelId(),
        from: oneTable.id,
        to: manyTable.id,
        fromCard,
        toCard,
        identifying: false,
        label: rel.id,
        style: null
      });

      handledRelIds.add(rel.id);
      continue;
    }

    // 4C. Binary 1:1
    // Prefer placing FK on the side with total participation
    const part0 = getEffectiveParticipation(eps[0].conn, eps[1].conn);
    const part1 = getEffectiveParticipation(eps[1].conn, eps[0].conn);
    let refEp = eps[0];
    let fkEp = eps[1];
    let refPart = part0;
    let fkPart = part1;
    if (part0 === "total" && part1 !== "total") {
      refEp = eps[1];
      fkEp = eps[0];
      refPart = part1;
      fkPart = part0;
    }

    const refTable = tablesMap.get(refEp.entityId)!;
    const fkTable = tablesMap.get(fkEp.entityId)!;
    const isRecursive = refTable.id === fkTable.id;

    const refPks = getPrimaryKeyColumns(refTable);
    for (const pk of refPks) {
      const disamb = isRecursive ? fkEp.conn.role || (lang === "pt-br" ? "ref" : "ref") : undefined;
      const desiredName = makeFkColumnName(refTable.id, pk.name, lang, disamb);
      const finalName = isRecursive ? ensureUniqueColumnName(fkTable, desiredName) : desiredName;

      addColumnIfMissing(fkTable, {
        name: finalName,
        dataType: pk.dataType || "int",
        isPk: false,
        isFk: true,
        isNotNull: fkPart === "total" && !isRecursive,
        isUnique: true,
        references: { table: refTable.id, column: pk.name }
      });
    }

    flattenAttributes(rel.attributes, fkTable, fkTable.id, "", false, false);

    const fromCard: LogicalCardinality =
      fkPart === "total" && !isRecursive ? "1" : "0..1";
    const toCard: LogicalCardinality = refPart === "total" ? "1" : "0..1";

    relations.push({
      id: nextRelId(),
      from: refTable.id,
      to: fkTable.id,
      fromCard,
      toCard,
      identifying: false,
      label: rel.id,
      style: null
    });

    handledRelIds.add(rel.id);
  }

  // Step 5: Map Multivalued Attributes into Auxiliary Tables
  for (const item of multivaluedQueue) {
    const resolvedOwnerId = resolveTableId(item.ownerId);
    const ownerTable = tablesMap.get(resolvedOwnerId);
    if (!ownerTable) continue;

    let auxTableName = `${ownerTable.id}_${capitalize(item.attr.id)}`;
    if (tablesMap.has(auxTableName)) {
      auxTableName = `${auxTableName}_Multi`;
    }

    const auxTable: LogicalTable = {
      id: auxTableName,
      columns: [],
      pos: null,
      style: null
    };

    const ownerPks = getPrimaryKeyColumns(ownerTable);
    for (const pk of ownerPks) {
      auxTable.columns.push({
        name: makeFkColumnName(ownerTable.id, pk.name, lang),
        dataType: pk.dataType || "int",
        isPk: true,
        isFk: true,
        isNotNull: true,
        isUnique: false,
        references: { table: ownerTable.id, column: pk.name }
      });
    }

    if (item.attr.isComposite && item.attr.children && item.attr.children.length > 0) {
      for (const child of item.attr.children) {
        addColumnIfMissing(auxTable, {
          name: child.id,
          dataType: inferSqlType(child.id, false),
          isPk: true,
          isFk: false,
          isNotNull: true,
          isUnique: false
        });
      }
    } else {
      addColumnIfMissing(auxTable, {
        name: item.attr.id,
        dataType: inferSqlType(item.attr.id, false),
        isPk: true,
        isFk: false,
        isNotNull: true,
        isUnique: false
      });
    }

    tablesMap.set(auxTable.id, auxTable);
    relations.push({
      id: nextRelId(),
      from: ownerTable.id,
      to: auxTable.id,
      fromCard: "1",
      toCard: "0..N",
      identifying: true,
      label: item.attr.id,
      style: null
    });
    summary.multivaluedTablesCount++;
  }

  const tables = Array.from(tablesMap.values());
  summary.totalTables = tables.length;
  summary.relationsCount = relations.length;

  const noteIds = new Set((chenAst.notes || []).map((n) => n.id));
  const noteLinks = chenAst.connections
    .filter((c) => noteIds.has(c.from) || noteIds.has(c.to))
    .map((c, idx) => ({
      id: `nlink_${idx + 1}`,
      from: noteIds.has(c.from) ? c.from : resolveTableId(c.from),
      to: noteIds.has(c.to) ? c.to : resolveTableId(c.to)
    }))
    .filter((l) => (noteIds.has(l.from) || tablesMap.has(l.from)) && (noteIds.has(l.to) || tablesMap.has(l.to)));

  const ast: LogicalAST = {
    kind: "logical",
    config: {
      ...(chenAst.config.title ? { title: chenAst.config.title } : {}),
      theme: chenAst.config.theme || "default",
      notation
    },
    tables,
    relations,
    notes: (chenAst.notes || []).map((n) => ({
      id: n.id,
      text: n.text,
      pos: null,
      style: n.style ? { ...n.style } : null
    })),
    noteLinks
  };

  return { ast, summary };
}
