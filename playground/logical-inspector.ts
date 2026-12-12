import { LogicalAST, LogicalCardinality, SqlDialect, getSqlTypesForDialect, removeLinkedNode, renameLinkedNode } from "../src/index";
import { renderViewDependencyInspector, renderViewInspector } from "./logical-view-inspector";
import { getTranslation } from "./i18n";

export function formatDialectBadge(dialect: SqlDialect): string {
  switch (dialect) {
    case "mysql":
      return "MySQL";
    case "sqlite":
      return "SQLite";
    default:
      return "PostgreSQL";
  }
}

export function escapeAttr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export interface LogicalInspectorCallbacks {
  getAST: () => LogicalAST | null;
  dialect: SqlDialect;
  recordState: () => void;
  serializeAndSync: (skipInspectorUpdate?: boolean) => void;
  onSelectTable: (tableId: string | null) => void;
  onSelectRelation: (relId: string | null) => void;
  onSelectView: (viewId: string | null) => void;
  renderCanvasProperties?: () => void;
}

/** What is selected on the logical canvas; at most one field is set. */
export interface LogicalSelection {
  tableId?: string | null;
  relationId?: string | null;
  viewId?: string | null;
  viewDependencyId?: string | null;
}

export function renderLogicalInspector(
  container: HTMLElement,
  initialAst: LogicalAST,
  selection: LogicalSelection,
  cb: LogicalInspectorCallbacks
): void {
  const { tableId: selectedTableId, relationId: selectedRelationId } = selection;
  const t = getTranslation().inspector as any;

  // Helper to always fetch the live AST after any re-parse
  const liveAst = () => cb.getAST() || initialAst;

  const selectedView = (initialAst.views || []).find((v) => v.id === selection.viewId);
  if (selectedView) {
    renderViewInspector(container, initialAst, selectedView, cb);
    return;
  }
  if (
    selection.viewDependencyId &&
    renderViewDependencyInspector(container, initialAst, selection.viewDependencyId, cb)
  ) {
    return;
  }

  // 1. Inspect selected Table
  if (selectedTableId) {
    const table = initialAst.tables.find((tb) => tb.id === selectedTableId);
    if (!table) {
      if (cb.renderCanvasProperties) {
        cb.renderCanvasProperties();
      } else {
        container.innerHTML = `<p class="empty-state">${t.emptyState}</p>`;
      }
      return;
    }

    const currentTableId = table.id;
    const getLiveTable = () => liveAst().tables.find((tb) => tb.id === currentTableId);

    const activeDialect: SqlDialect = initialAst.config.dialect || cb.dialect || "postgresql";
    const typeSuggestions = getSqlTypesForDialect(activeDialect);
    const datalistOptions = typeSuggestions.map((s) => `<option value="${escapeAttr(s)}"></option>`).join("");
    const typePlaceholder = typeSuggestions[0] || t.colTypePlaceholder || "varchar(100)";

    const colsHtml =
      table.columns.length === 0
        ? `<p class="empty-state" style="padding: 8px 0; margin-top: 0;">${t.noColumns || "Nenhuma coluna"}</p>`
        : table.columns
            .map((col, idx) => {
              return `
          <div class="logical-col-card" data-col-idx="${idx}">
            <div class="logical-col-inputs">
              <input type="text" class="lcol-name" value="${escapeAttr(col.name)}" placeholder="${t.colNamePlaceholder || "nome_coluna"}" />
              <input type="text" class="lcol-type" list="logical-sql-types" value="${escapeAttr(col.dataType)}" placeholder="${escapeAttr(typePlaceholder)}" />
            </div>
            <div class="logical-col-bottom">
              <div class="logical-col-flags">
                <button type="button" class="logical-flag-btn lflag-pk ${col.isPk ? "active-pk" : ""}" title="Primary Key">PK</button>
                <button type="button" class="logical-flag-btn lflag-fk ${col.isFk ? "active-fk" : ""}" title="Foreign Key">FK</button>
                <button type="button" class="logical-flag-btn lflag-nn ${col.isNotNull ? "active-nn" : ""}" title="NOT NULL">NN</button>
                <button type="button" class="logical-flag-btn lflag-uq ${col.isUnique ? "active-uq" : ""}" title="UNIQUE">UQ</button>
              </div>
              <div class="logical-col-actions">
                <button type="button" class="logical-col-action-btn lcol-up" title="▲" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="logical-col-action-btn lcol-down" title="▼" ${idx === table.columns.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="logical-col-action-btn danger lcol-del" title="✕">✕</button>
              </div>
            </div>
          </div>`;
            })
            .join("");

    const fillVal = table.style?.fill || "#e3f2fd";
    const strokeVal = table.style?.stroke || "#1e88e5";
    const textVal = table.style?.text || "#0d47a1";

    container.innerHTML = `
      <datalist id="logical-sql-types">${datalistOptions}</datalist>
      <div class="inspector-group">
        <label for="linsp-table-name">${t.tableName || "Nome da Tabela"}</label>
        <input type="text" id="linsp-table-name" value="${escapeAttr(table.id)}" />
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <div class="logical-col-header-row">
          <label>${t.columns || "Colunas"} (${table.columns.length})</label>
          <span class="dialect-pill" title="${escapeAttr(t.sqlDialectTitle || "Dialeto SQL ativo")}">${formatDialectBadge(activeDialect)}</span>
        </div>
        <div class="logical-col-list" id="linsp-col-list">
          ${colsHtml}
        </div>
        <button type="button" class="btn btn-sm btn-primary" id="linsp-add-col" style="width: 100%;">${t.addColumn || "+ Adicionar Coluna"}</button>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <label>${t.tableStyle || "Estilo da Tabela"}</label>
        <div class="logical-style-grid">
          <label class="logical-style-item">
            <span>${t.fillColor || "Cabeçalho"}</span>
            <input type="color" id="linsp-color-fill" value="${escapeAttr(fillVal)}" />
          </label>
          <label class="logical-style-item">
            <span>${t.strokeColor || "Borda"}</span>
            <input type="color" id="linsp-color-stroke" value="${escapeAttr(strokeVal)}" />
          </label>
          <label class="logical-style-item">
            <span>${t.textColor || "Título"}</span>
            <input type="color" id="linsp-color-text" value="${escapeAttr(textVal)}" />
          </label>
        </div>
        <button type="button" class="btn btn-sm" id="linsp-reset-style" style="width: 100%;">${t.resetStyle || "Resetar Cores"}</button>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <button type="button" class="btn btn-sm btn-danger-outline" id="linsp-del-table" style="width: 100%;">${t.deleteTable || "Excluir Tabela"}</button>
    `;

    // Table rename
    const nameInput = document.getElementById("linsp-table-name") as HTMLInputElement;
    nameInput?.addEventListener("change", () => {
      const ast = liveAst();
      const liveTable = getLiveTable();
      if (!liveTable) return;
      const nextId = nameInput.value.trim();
      if (!nextId || nextId === liveTable.id) return;
      // Tables and views share one namespace in SQL
      if ([...ast.tables, ...(ast.views || [])].some((n) => n.id === nextId)) {
        nameInput.value = liveTable.id;
        return;
      }
      cb.recordState();
      const oldId = liveTable.id;
      liveTable.id = nextId;
      for (const rel of ast.relations) {
        if (rel.from === oldId) rel.from = nextId;
        if (rel.to === oldId) rel.to = nextId;
      }
      renameLinkedNode(ast, oldId, nextId);
      cb.onSelectTable(nextId);
      cb.serializeAndSync(false);
    });

    // Column edits
    const colCards = container.querySelectorAll(".logical-col-card");
    colCards.forEach((card) => {
      const idx = Number((card as HTMLElement).dataset.colIdx);

      const inpName = card.querySelector(".lcol-name") as HTMLInputElement;
      const inpType = card.querySelector(".lcol-type") as HTMLInputElement;

      inpName?.addEventListener("change", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        const val = inpName.value.trim();
        if (!val) {
          inpName.value = col.name;
          return;
        }
        cb.recordState();
        col.name = val;
        cb.serializeAndSync(true);
      });

      inpType?.addEventListener("change", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        cb.recordState();
        col.dataType = inpType.value.trim();
        cb.serializeAndSync(true);
      });

      card.querySelector(".lflag-pk")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        cb.recordState();
        col.isPk = !col.isPk;
        if (col.isPk) col.isNotNull = true;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lflag-fk")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        cb.recordState();
        col.isFk = !col.isFk;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lflag-nn")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        cb.recordState();
        col.isNotNull = !col.isNotNull;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lflag-uq")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        const col = liveTable?.columns[idx];
        if (!col) return;
        cb.recordState();
        col.isUnique = !col.isUnique;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lcol-up")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        if (!liveTable || idx <= 0) return;
        cb.recordState();
        const tmp = liveTable.columns[idx - 1];
        liveTable.columns[idx - 1] = liveTable.columns[idx];
        liveTable.columns[idx] = tmp;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lcol-down")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        if (!liveTable || idx >= liveTable.columns.length - 1) return;
        cb.recordState();
        const tmp = liveTable.columns[idx + 1];
        liveTable.columns[idx + 1] = liveTable.columns[idx];
        liveTable.columns[idx] = tmp;
        cb.serializeAndSync(false);
      });

      card.querySelector(".lcol-del")?.addEventListener("click", () => {
        const liveTable = getLiveTable();
        if (!liveTable) return;
        cb.recordState();
        liveTable.columns.splice(idx, 1);
        cb.serializeAndSync(false);
      });
    });

    // Add column
    document.getElementById("linsp-add-col")?.addEventListener("click", () => {
      const liveTable = getLiveTable();
      if (!liveTable) return;
      cb.recordState();
      const nextNum = liveTable.columns.length + 1;
      liveTable.columns.push({
        name: `coluna_${nextNum}`,
        dataType: "varchar(100)",
        isPk: false,
        isFk: false,
        isNotNull: false,
        isUnique: false
      });
      cb.serializeAndSync(false);
    });

    // Colors
    const applyTableColor = (prop: "fill" | "stroke" | "text", value: string) => {
      const liveTable = getLiveTable();
      if (!liveTable) return;
      cb.recordState();
      if (!liveTable.style) liveTable.style = {};
      liveTable.style[prop] = value;
      cb.serializeAndSync(true);
    };

    (document.getElementById("linsp-color-fill") as HTMLInputElement)?.addEventListener("input", (e) => {
      applyTableColor("fill", (e.target as HTMLInputElement).value);
    });
    (document.getElementById("linsp-color-stroke") as HTMLInputElement)?.addEventListener("input", (e) => {
      applyTableColor("stroke", (e.target as HTMLInputElement).value);
    });
    (document.getElementById("linsp-color-text") as HTMLInputElement)?.addEventListener("input", (e) => {
      applyTableColor("text", (e.target as HTMLInputElement).value);
    });
    document.getElementById("linsp-reset-style")?.addEventListener("click", () => {
      const liveTable = getLiveTable();
      if (!liveTable) return;
      cb.recordState();
      liveTable.style = null;
      cb.serializeAndSync(false);
    });

    // Delete table
    document.getElementById("linsp-del-table")?.addEventListener("click", () => {
      const ast = liveAst();
      cb.recordState();
      ast.tables = ast.tables.filter((tb) => tb.id !== currentTableId);
      ast.relations = ast.relations.filter((r) => r.from !== currentTableId && r.to !== currentTableId);
      removeLinkedNode(ast, currentTableId);
      cb.onSelectTable(null);
      cb.serializeAndSync(false);
    });

    return;
  }

  // 2. Inspect selected Relation
  if (selectedRelationId) {
    const rel = initialAst.relations.find((r) => r.id === selectedRelationId);
    if (!rel) {
      container.innerHTML = `<p class="empty-state">${t.emptyState}</p>`;
      return;
    }

    const currentRelId = rel.id;
    const getLiveRel = () => liveAst().relations.find((r) => r.id === currentRelId);

    const cardOptions = (selected: LogicalCardinality) =>
      (["1", "0..1", "1..N", "0..N"] as LogicalCardinality[])
        .map((c) => {
          const labels: Record<LogicalCardinality, string> = {
            "1": "||  (1,1) — Exatamente 1",
            "0..1": "|o  (0,1) — Zero ou 1",
            "1..N": "|{  (1,n) — Um ou muitos",
            "0..N": "o{  (0,n) — Zero ou muitos"
          };
          return `<option value="${c}" ${selected === c ? "selected" : ""}>${labels[c]}</option>`;
        })
        .join("");

    container.innerHTML = `
      <div class="logical-rel-header">
        <span class="logical-rel-pill">${escapeAttr(rel.from)}</span>
        <span class="logical-rel-arrow">→</span>
        <span class="logical-rel-pill">${escapeAttr(rel.to)}</span>
      </div>

      <div class="inspector-group">
        <label for="linsp-rel-ident">${t.relationType || "Tipo de Relacionamento"}</label>
        <select id="linsp-rel-ident">
          <option value="non-identifying" ${!rel.identifying ? "selected" : ""}>${t.relationNonIdentifying || "Não-identificador (linha tracejada ╌)"}</option>
          <option value="identifying" ${rel.identifying ? "selected" : ""}>${t.relationIdentifying || "Identificador (linha sólida —)"}</option>
        </select>
        <p class="inspector-hint">${t.nonIdentifyingHint || "Identificador usa linha sólida (PK+FK); não-identificador usa linha tracejada (FK)."}</p>
      </div>

      <div class="inspector-group">
        <label for="linsp-rel-from-card">${t.fromCardinality || "Cardinalidade Origem"} (${escapeAttr(rel.from)})</label>
        <select id="linsp-rel-from-card">${cardOptions(rel.fromCard)}</select>
      </div>

      <div class="inspector-group">
        <label for="linsp-rel-to-card">${t.toCardinality || "Cardinalidade Destino"} (${escapeAttr(rel.to)})</label>
        <select id="linsp-rel-to-card">${cardOptions(rel.toCard)}</select>
      </div>

      <div class="inspector-group">
        <label for="linsp-rel-label">${t.relationLabel || "Rótulo (opcional)"}</label>
        <input type="text" id="linsp-rel-label" value="${escapeAttr(rel.label || "")}" placeholder="${t.relationLabelPlaceholder || "ex: realiza"}" />
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <button type="button" class="btn btn-sm btn-danger-outline" id="linsp-del-rel" style="width: 100%;">${t.deleteRelation || "Excluir Relacionamento"}</button>
    `;

    (document.getElementById("linsp-rel-ident") as HTMLSelectElement)?.addEventListener("change", (e) => {
      const liveRel = getLiveRel();
      if (!liveRel) return;
      cb.recordState();
      liveRel.identifying = (e.target as HTMLSelectElement).value === "identifying";
      cb.serializeAndSync(false);
    });

    (document.getElementById("linsp-rel-from-card") as HTMLSelectElement)?.addEventListener("change", (e) => {
      const liveRel = getLiveRel();
      if (!liveRel) return;
      cb.recordState();
      liveRel.fromCard = (e.target as HTMLSelectElement).value as LogicalCardinality;
      cb.serializeAndSync(false);
    });

    (document.getElementById("linsp-rel-to-card") as HTMLSelectElement)?.addEventListener("change", (e) => {
      const liveRel = getLiveRel();
      if (!liveRel) return;
      cb.recordState();
      liveRel.toCard = (e.target as HTMLSelectElement).value as LogicalCardinality;
      cb.serializeAndSync(false);
    });

    (document.getElementById("linsp-rel-label") as HTMLInputElement)?.addEventListener("change", (e) => {
      const liveRel = getLiveRel();
      if (!liveRel) return;
      cb.recordState();
      const val = (e.target as HTMLInputElement).value.trim();
      liveRel.label = val || null;
      cb.serializeAndSync(true);
    });

    document.getElementById("linsp-del-rel")?.addEventListener("click", () => {
      const ast = liveAst();
      cb.recordState();
      ast.relations = ast.relations.filter((r) => r.id !== currentRelId);
      cb.onSelectRelation(null);
      cb.serializeAndSync(false);
    });

    return;
  }

  if (cb.renderCanvasProperties) {
    cb.renderCanvasProperties();
  } else {
    container.innerHTML = `<p class="empty-state">${t.emptyState}</p>`;
  }
}
