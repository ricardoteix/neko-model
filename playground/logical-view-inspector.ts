import {
  LogicalAST,
  LogicalView,
  SqlDialect,
  getSqlTypesForDialect,
  getViewImportCandidates,
  importViewColumns,
  removeLinkedNode,
  renameLinkedNode
} from "../src/index";
import { getTranslation } from "./i18n";
import { LogicalInspectorCallbacks, escapeAttr, formatDialectBadge } from "./logical-inspector";

export function renderViewInspector(
  container: HTMLElement,
  initialAst: LogicalAST,
  view: LogicalView,
  cb: LogicalInspectorCallbacks
): void {
  const t = getTranslation().inspector as any;
  const viewId = view.id;
  // The AST is replaced after every re-parse, so handlers always look the view up again
  const liveAst = () => cb.getAST() || initialAst;
  const getLiveView = () => (liveAst().views || []).find((v) => v.id === viewId);

  /** Applies a change to the live view, recording it for undo. */
  const edit = (change: (live: LogicalView, ast: LogicalAST) => void, skipInspectorUpdate = false) => {
    const live = getLiveView();
    if (!live) return;
    cb.recordState();
    change(live, liveAst());
    cb.serializeAndSync(skipInspectorUpdate);
  };

  const dialect: SqlDialect = initialAst.config.dialect || cb.dialect || "postgresql";
  const types = getSqlTypesForDialect(dialect);
  const candidates = getViewImportCandidates(initialAst, view);

  const colsHtml =
    view.columns
      .map(
        (col, idx) => `
          <div class="logical-col-card" data-col-idx="${idx}">
            <div class="logical-col-inputs">
              <input type="text" class="lcol-name" value="${escapeAttr(col.name)}" placeholder="${t.colNamePlaceholder}" />
              <input type="text" class="lcol-type" list="logical-sql-types" value="${escapeAttr(col.dataType)}" placeholder="${escapeAttr(types[0])}" />
            </div>
            <div class="logical-col-bottom view-col-bottom">
              <div class="logical-col-actions">
                <button type="button" class="logical-col-action-btn lcol-up" title="▲" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="logical-col-action-btn lcol-down" title="▼" ${idx === view.columns.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="logical-col-action-btn danger lcol-del" title="✕">✕</button>
              </div>
            </div>
          </div>`
      )
      .join("") || `<p class="empty-state" style="padding: 8px 0; margin-top: 0;">${t.noColumns}</p>`;

  const importHtml = candidates
    .map(({ source, columns }) => {
      const items = columns
        .map((col) => {
          const renamed = col.importName !== col.name ? ` → ${escapeAttr(col.importName)}` : "";
          const note = col.alreadyImported ? t.viewAlreadyImported : escapeAttr(col.dataType);
          return `
            <label class="inspector-checkbox view-import-item${col.alreadyImported ? " is-disabled" : ""}">
              <input type="checkbox" class="view-import-chk" data-source="${escapeAttr(source.id)}" data-column="${escapeAttr(col.name)}" ${col.alreadyImported ? "disabled" : ""} />
              <span class="view-import-name">${escapeAttr(col.name)}${renamed}</span>
              <span class="view-import-type">${note}</span>
            </label>`;
        })
        .join("");
      return `
          <div class="view-import-group">
            <div class="view-import-source">${source.kind === "view" ? "👁" : "⊞"} ${escapeAttr(source.id)}</div>
            ${items || `<p class="inspector-hint">${t.noColumns}</p>`}
          </div>`;
    })
    .join("");

  container.innerHTML = `
      <datalist id="logical-sql-types">${types.map((s) => `<option value="${escapeAttr(s)}"></option>`).join("")}</datalist>
      <div class="inspector-group">
        <label for="vinsp-name">${t.viewName}</label>
        <input type="text" id="vinsp-name" value="${escapeAttr(view.id)}" />
      </div>

      <div class="inspector-group">
        <label class="inspector-checkbox">
          <input type="checkbox" id="vinsp-materialized" ${view.materialized ? "checked" : ""} />
          <span>${t.viewMaterialized}</span>
        </label>
        <p class="inspector-hint">${t.viewMaterializedHint}</p>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <div class="logical-col-header-row">
          <label>${t.columns} (${view.columns.length})</label>
          <span class="dialect-pill" title="${escapeAttr(t.sqlDialectTitle)}">${formatDialectBadge(dialect)}</span>
        </div>
        <div class="logical-col-list">${colsHtml}</div>
        <button type="button" class="btn btn-sm btn-primary" id="vinsp-add-col" style="width: 100%;">${t.addColumn}</button>
        <button type="button" class="btn btn-sm" id="vinsp-import-toggle" style="width: 100%;" aria-expanded="false" ${candidates.length === 0 ? "disabled" : ""}>${t.viewImport}</button>
        ${candidates.length === 0 ? `<p class="inspector-hint">${t.viewImportNoSources}</p>` : ""}
        <div class="view-import-panel hidden" id="vinsp-import-panel">
          <label class="inspector-checkbox">
            <input type="checkbox" id="vinsp-import-all" />
            <span>${t.viewImportSelectAll}</span>
          </label>
          ${importHtml}
          <button type="button" class="btn btn-sm btn-primary" id="vinsp-import-apply" style="width: 100%;" disabled>${t.viewImportApply}</button>
        </div>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <label for="vinsp-query">${t.viewQuery}</label>
        <textarea id="vinsp-query" class="view-query-input" rows="6" spellcheck="false" placeholder="SELECT ...">${escapeAttr(view.query || "")}</textarea>
        <p class="inspector-hint">${t.viewQueryHint}</p>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <label>${t.viewStyle}</label>
        <div class="logical-style-grid">
          <label class="logical-style-item">
            <span>${t.fillColor}</span>
            <input type="color" data-style="fill" value="${escapeAttr(view.style?.fill || "#f3e8ff")}" />
          </label>
          <label class="logical-style-item">
            <span>${t.strokeColor}</span>
            <input type="color" data-style="stroke" value="${escapeAttr(view.style?.stroke || "#7c3aed")}" />
          </label>
          <label class="logical-style-item">
            <span>${t.textColor}</span>
            <input type="color" data-style="text" value="${escapeAttr(view.style?.text || "#5b21b6")}" />
          </label>
        </div>
        <button type="button" class="btn btn-sm" id="vinsp-reset-style" style="width: 100%;">${t.resetStyle}</button>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <button type="button" class="btn btn-sm btn-danger-outline" id="vinsp-delete" style="width: 100%;">${t.deleteView}</button>
    `;

  const $ = <T extends HTMLElement>(selector: string) => container.querySelector(selector) as T;

  const nameInput = $<HTMLInputElement>("#vinsp-name");
  nameInput.addEventListener("change", () => {
    const ast = liveAst();
    const nextId = nameInput.value.trim();
    // Tables and views share one namespace in SQL
    const taken = [...ast.tables, ...(ast.views || [])].some((n) => n.id === nextId);
    if (!nextId || taken) {
      nameInput.value = viewId;
      return;
    }
    edit((live) => {
      live.id = nextId;
      renameLinkedNode(ast, viewId, nextId);
      cb.onSelectView(nextId);
    });
  });

  $<HTMLInputElement>("#vinsp-materialized").addEventListener("change", (e) => {
    const checked = (e.target as HTMLInputElement).checked;
    edit((live) => {
      live.materialized = checked;
    }, true);
  });

  container.querySelectorAll<HTMLElement>(".logical-col-card").forEach((card) => {
    const idx = Number(card.dataset.colIdx);
    const inpName = card.querySelector(".lcol-name") as HTMLInputElement;
    const inpType = card.querySelector(".lcol-type") as HTMLInputElement;

    inpName.addEventListener("change", () => {
      const name = inpName.value.trim();
      if (!name) {
        inpName.value = getLiveView()?.columns[idx]?.name || "";
        return;
      }
      edit((live) => {
        live.columns[idx].name = name;
      }, true);
    });
    inpType.addEventListener("change", () => {
      edit((live) => {
        live.columns[idx].dataType = inpType.value.trim();
      }, true);
    });

    const move = (delta: number) =>
      edit((live) => {
        const [col] = live.columns.splice(idx, 1);
        live.columns.splice(idx + delta, 0, col);
      });
    card.querySelector(".lcol-up")?.addEventListener("click", () => move(-1));
    card.querySelector(".lcol-down")?.addEventListener("click", () => move(1));
    card.querySelector(".lcol-del")?.addEventListener("click", () => {
      edit((live) => {
        live.columns.splice(idx, 1);
      });
    });
  });

  $("#vinsp-add-col").addEventListener("click", () => {
    edit((live) => {
      let n = live.columns.length + 1;
      while (live.columns.some((c) => c.name === `${t.viewNewColumn}_${n}`)) n++;
      live.columns.push({ name: `${t.viewNewColumn}_${n}`, dataType: "varchar(100)" });
    });
  });

  // Import checklist
  const toggle = $<HTMLButtonElement>("#vinsp-import-toggle");
  const panel = $("#vinsp-import-panel");
  const selectAll = $<HTMLInputElement>("#vinsp-import-all");
  const apply = $<HTMLButtonElement>("#vinsp-import-apply");
  const boxes = Array.from(container.querySelectorAll<HTMLInputElement>(".view-import-chk:not(:disabled)"));
  const refreshImport = () => {
    const checked = boxes.filter((b) => b.checked).length;
    apply.disabled = checked === 0;
    selectAll.disabled = boxes.length === 0;
    selectAll.checked = checked > 0 && checked === boxes.length;
    selectAll.indeterminate = checked > 0 && checked < boxes.length;
  };
  refreshImport();
  toggle.addEventListener("click", () => {
    const isHidden = panel.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", String(!isHidden));
  });
  selectAll.addEventListener("change", () => {
    boxes.forEach((b) => {
      b.checked = selectAll.checked;
    });
    refreshImport();
  });
  boxes.forEach((b) => b.addEventListener("change", refreshImport));
  apply.addEventListener("click", () => {
    const picks = boxes
      .filter((b) => b.checked)
      .map((b) => ({ sourceId: b.dataset.source!, column: b.dataset.column! }));
    edit((live, ast) => {
      importViewColumns(ast, live, picks);
    });
  });

  // The query is saved while typing: clicking the canvas replaces the textarea before
  // "change" fires. Undo gets a single step per editing session.
  const queryInput = $<HTMLTextAreaElement>("#vinsp-query");
  let queryRecorded = false;
  queryInput.addEventListener("focus", () => {
    queryRecorded = false;
  });
  queryInput.addEventListener("input", () => {
    const live = getLiveView();
    if (!live) return;
    if (!queryRecorded) cb.recordState();
    queryRecorded = true;
    live.query = queryInput.value.trim() ? queryInput.value : null;
    cb.serializeAndSync(true);
  });

  container.querySelectorAll<HTMLInputElement>("input[data-style]").forEach((input) => {
    input.addEventListener("input", () => {
      const prop = input.dataset.style as "fill" | "stroke" | "text";
      edit((live) => {
        live.style = { ...(live.style || {}), [prop]: input.value };
      }, true);
    });
  });
  $("#vinsp-reset-style").addEventListener("click", () => {
    edit((live) => {
      live.style = null;
    });
  });

  $("#vinsp-delete").addEventListener("click", () => {
    edit((_live, ast) => {
      ast.views = (ast.views || []).filter((v) => v.id !== viewId);
      removeLinkedNode(ast, viewId);
      cb.onSelectView(null);
    });
  });
}

/** Renders the inspector of a `Source ..> View` link. Returns false if the link no longer exists. */
export function renderViewDependencyInspector(
  container: HTMLElement,
  initialAst: LogicalAST,
  dependencyId: string,
  cb: LogicalInspectorCallbacks
): boolean {
  const dep = (initialAst.viewDependencies || []).find((d) => d.id === dependencyId);
  if (!dep) return false;
  const t = getTranslation().inspector as any;

  container.innerHTML = `
      <div class="logical-rel-header">
        <span class="logical-rel-pill">${escapeAttr(dep.from)}</span>
        <span class="logical-rel-arrow">..&gt;</span>
        <span class="logical-rel-pill">${escapeAttr(dep.to)}</span>
      </div>
      <p class="inspector-hint">${t.viewDependencyHint}</p>
      <button type="button" class="btn btn-sm btn-danger-outline" id="vinsp-delete-dep" style="width: 100%;">${t.deleteLink || "Excluir Conexão"}</button>
    `;
  container.querySelector("#vinsp-delete-dep")?.addEventListener("click", () => {
    const ast = cb.getAST() || initialAst;
    cb.recordState();
    ast.viewDependencies = (ast.viewDependencies || []).filter((d) => d.id !== dependencyId);
    cb.onSelectView(null);
    cb.serializeAndSync(false);
  });
  return true;
}
