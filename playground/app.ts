import {
  render,
  parseDSL,
  stringifyAST,
  layoutDiagram,
  detectDiagramKind,
  parseLogicalDSL,
  stringifyLogicalAST,
  layoutLogicalDiagram,
  renderLogicalRelationInner,
  renderLogicalViewDependencyInner,
  canLinkViewDependency,
  removeLinkedNode,
  convertConceptualToLogical,
  convertConceptualNotation,
  slugifyDiagramTitle,
  normalizeConceptualNotation,
  isHeuserNotation,
  parseMinMaxCardinality,
  formatMinMaxCardinality,
  summarizeConceptualConversion,
  validateConceptualDiagram,
  applyConceptualDiagnosticFix,
  normalizeConceptualDiagram,
  ConceptualDiagnostic,
  ConceptualNotation,
  CanonicalConceptualNotation,
  SpecializationStrategy,
  generateSQL,
  SqlDialect,
  SqlOnDeleteAction,
  DEFAULT_NOTE_FILL,
  DiagramNote,
  DiagramKind,
  LogicalAST,
  LogicalNotation
} from "../src/index";
import { StyleOverride, Attribute } from "../src/types";
import {
  initLanguage,
  getLanguage,
  setLanguage,
  getTranslation,
  DEFAULT_DIAGRAM_PT,
  DEFAULT_DIAGRAM_EN,
  MINIMAL_HEADER_PT,
  MINIMAL_HEADER_EN,
  MINIMAL_LOGICAL_PT,
  MINIMAL_LOGICAL_EN,
  STARTER_LOGICAL_PT,
  STARTER_LOGICAL_EN
} from "./i18n";
import { HELP_ITEMS, HelpCategory, HelpItem } from "./help-examples";
import { renderLogicalInspector } from "./logical-inspector";
import { parseConvertHash, buildConvertUrl, ConvertTheme } from "./convert-url";
import { renderDiagramSvg, svgToPngResult, triggerBlobDownload } from "./exporter";
import { runConvertRoute, hideConvertView, applyConvertViewI18n } from "./convert-view";
import {
  MIN_ZOOM,
  MAX_ZOOM,
  WHEEL_ZOOM_STEP,
  BUTTON_ZOOM_STEP,
  computeZoomAtPoint,
  formatZoomPercent
} from "./viewport-zoom";
import { EditorView, basicSetup } from "codemirror";
import { Compartment } from "@codemirror/state";
import { getNekoEditorExtensions } from "./neko-lang";

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY_SKIP_WELCOME = "neko_model_skip_welcome";
  const STORAGE_KEY_THEME = "neko_model_theme";
  const STORAGE_KEY_SPACING = "neko_model_spacing";
  const STORAGE_KEY_GRID_COLOR = "neko_model_grid_color";
  const STORAGE_KEY_CANVAS_MODE = "neko_model_canvas_mode";
  const STORAGE_KEY_LOGICAL_NOTATION = "neko_model_logical_notation";
  const STORAGE_KEY_SQL_DIALECT = "neko_model_sql_dialect";

  const btnMenu = document.getElementById("btn-menu") as HTMLButtonElement;
  const hamburgerMenu = document.getElementById("hamburger-menu") as HTMLDivElement;
  const btnMenuExportSvg = document.getElementById("btn-menu-export-svg") as HTMLButtonElement;
  const btnMenuExportPng = document.getElementById("btn-menu-export-png") as HTMLButtonElement;
  const btnMenuCopyLinkPng = document.getElementById("btn-menu-copy-link-png") as HTMLButtonElement;
  const btnMenuCopyLinkSvg = document.getElementById("btn-menu-copy-link-svg") as HTMLButtonElement;
  const menuPreferencesToggle = document.getElementById("menu-preferences-toggle") as HTMLDivElement;
  const menuPreferencesContent = document.getElementById("menu-preferences-content") as HTMLDivElement;
  const canvasModeSelect = document.getElementById("canvas-mode-select") as HTMLSelectElement;
  let canvasMode: "free" | "autofit" = (localStorage.getItem(STORAGE_KEY_CANVAS_MODE) as any) || "free";
  const logicalNotationSelect = document.getElementById("logical-notation-select") as HTMLSelectElement;
  let logicalNotation: LogicalNotation = (localStorage.getItem(STORAGE_KEY_LOGICAL_NOTATION) as LogicalNotation) || "both";
  const savedSqlDialectInit = localStorage.getItem(STORAGE_KEY_SQL_DIALECT);
  let sqlDialect: SqlDialect =
    savedSqlDialectInit === "postgresql" || savedSqlDialectInit === "mysql" || savedSqlDialectInit === "sqlite"
      ? savedSqlDialectInit
      : "postgresql";
  const prefRowSpacing = document.getElementById("pref-row-spacing") as HTMLDivElement;
  const prefRowLogicalNotation = document.getElementById("pref-row-logical-notation") as HTMLDivElement;
  const diagramModeBadge = document.getElementById("diagram-mode-badge") as HTMLSpanElement;
  const diagramModeIcon = document.getElementById("diagram-mode-icon") as HTMLSpanElement;
  const diagramModeLabel = document.getElementById("diagram-mode-label") as HTMLSpanElement;
  const btnConvertLogical = document.getElementById("btn-convert-logical") as HTMLButtonElement;
  const convertLogicalModal = document.getElementById("convert-logical-modal") as HTMLDivElement;
  const convertSpecGroup = document.getElementById("convert-spec-group") as HTMLDivElement;
  const convertSpecStrategy = document.getElementById("convert-spec-strategy") as HTMLSelectElement;
  const convertChkDerived = document.getElementById("convert-chk-derived") as HTMLInputElement;
  const convertStatTables = document.getElementById("convert-stat-tables") as HTMLElement;
  const convertStatAssoc = document.getElementById("convert-stat-assoc") as HTMLElement;
  const convertStatMulti = document.getElementById("convert-stat-multi") as HTMLElement;
  const convertStatRels = document.getElementById("convert-stat-rels") as HTMLElement;
  const convertTablesPreview = document.getElementById("convert-tables-preview") as HTMLDivElement;
  const convertNotesList = document.getElementById("convert-notes-list") as HTMLUListElement;
  const convertBtnClose = document.getElementById("convert-btn-close") as HTMLButtonElement;
  const convertBtnCancel = document.getElementById("convert-btn-cancel") as HTMLButtonElement;
  const convertBtnConfirm = document.getElementById("convert-btn-confirm") as HTMLButtonElement;

  const btnExportSql = document.getElementById("btn-export-sql") as HTMLButtonElement;
  const btnMenuExportSql = document.getElementById("btn-menu-export-sql") as HTMLButtonElement;
  const exportSqlModal = document.getElementById("export-sql-modal") as HTMLDivElement;
  const linterWidget = document.getElementById("conceptual-linter-widget") as HTMLDivElement | null;
  const linterBadge = document.getElementById("conceptual-linter-badge") as HTMLButtonElement | null;
  const linterBadgeIcon = document.getElementById("conceptual-linter-badge-icon") as HTMLSpanElement | null;
  const linterBadgeText = document.getElementById("conceptual-linter-badge-text") as HTMLSpanElement | null;
  const linterPopover = document.getElementById("conceptual-linter-popover") as HTMLDivElement | null;
  const linterPopoverTitle = document.getElementById("conceptual-linter-popover-title") as HTMLSpanElement | null;
  const linterNormalizeBtn = document.getElementById("conceptual-linter-normalize-btn") as HTMLButtonElement | null;
  const linterList = document.getElementById("conceptual-linter-list") as HTMLDivElement | null;
  const notationConvertModal = document.getElementById("notation-convert-modal") as HTMLDivElement | null;
  const notationModalTitle = document.getElementById("notation-modal-title") as HTMLElement | null;
  const notationModalSubtitle = document.getElementById("notation-modal-subtitle") as HTMLElement | null;
  const notationModalSummaryList = document.getElementById("notation-modal-summary-list") as HTMLUListElement | null;
  const notationModalUndoHint = document.getElementById("notation-modal-undo-hint") as HTMLElement | null;
  const notationModalClose = document.getElementById("notation-modal-close") as HTMLButtonElement | null;
  const notationModalCancel = document.getElementById("notation-modal-cancel") as HTMLButtonElement | null;
  const notationModalConfirm = document.getElementById("notation-modal-confirm") as HTMLButtonElement | null;
  let pendingNotationTarget: CanonicalConceptualNotation | null = null;
  let latestConceptualDiagnostics: ConceptualDiagnostic[] = [];
  const headerFileNameInput = document.getElementById("header-file-name") as HTMLInputElement | null;
  const fileStatusIndicator = document.getElementById("file-status-indicator") as HTMLDivElement | null;
  let importedFileBaseName: string | null = null;

  function getDefaultModelBaseName(): string {
    if (diagramKind === "logical") {
      return getLanguage() === "pt-br" ? "modelo-logico" : "logical-model";
    }
    return getLanguage() === "pt-br" ? "diagrama" : "diagram";
  }

  function getActiveDiagramTitle(): string {
    return (parsedAST?.config?.title || "").trim();
  }

  function getActiveExportSlug(): string {
    const title = getActiveDiagramTitle();
    const fallback = getDefaultModelBaseName();
    return slugifyDiagramTitle(title || importedFileBaseName, fallback);
  }

  function resizeHeaderTitleInput() {
    if (!headerFileNameInput) return;
    const len = Math.max(8, Math.min(28, (headerFileNameInput.value || "").length + 2));
    headerFileNameInput.style.width = `${len}ch`;
  }

  function syncModelNameUI() {
    const title = getActiveDiagramTitle();
    const displayBase = title || importedFileBaseName || getDefaultModelBaseName();
    const slugFile = `${getActiveExportSlug()}.nkm`;

    if (headerFileNameInput && document.activeElement !== headerFileNameInput) {
      headerFileNameInput.value = displayBase;
      resizeHeaderTitleInput();
    }
    if (fileStatusIndicator) {
      const hint = (getTranslation().inspector as any)?.headerRenameTitle || "Clique para renomear o modelo";
      fileStatusIndicator.title = `${hint} (${slugFile})`;
    }
    const editorFileName = document.getElementById("editor-file-name");
    if (editorFileName) {
      editorFileName.textContent = slugFile;
    }
    document.title = title ? `${title} — Neko Model` : "Neko Model — Playground";
  }

  function applyModelTitle(rawName: string, skipInspectorUpdate = false) {
    if (!parsedAST) return;
    const cleaned = rawName.trim().replace(/\.nkm$/i, "").trim();
    const defaultBase = getDefaultModelBaseName();
    const currentTitle = getActiveDiagramTitle();
    const nextTitle = cleaned && cleaned !== defaultBase ? cleaned : "";

    if (nextTitle === currentTitle && !importedFileBaseName) {
      syncModelNameUI();
      return;
    }

    recordState();
    importedFileBaseName = null;
    if (!parsedAST.config) parsedAST.config = {};
    if (nextTitle) {
      parsedAST.config.title = nextTitle;
    } else {
      delete parsedAST.config.title;
    }
    serializeAndSync(skipInspectorUpdate);
  }

  if (headerFileNameInput) {
    headerFileNameInput.addEventListener("input", () => {
      resizeHeaderTitleInput();
    });
    headerFileNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        headerFileNameInput.blur();
      } else if (e.key === "Escape") {
        e.preventDefault();
        headerFileNameInput.value = getActiveDiagramTitle() || importedFileBaseName || getDefaultModelBaseName();
        resizeHeaderTitleInput();
        headerFileNameInput.blur();
      }
    });
    headerFileNameInput.addEventListener("blur", () => {
      applyModelTitle(headerFileNameInput.value, false);
    });
  }
  const sqlDialectSelect = document.getElementById("sql-dialect-select") as HTMLSelectElement;
  const sqlOnDeleteSelect = document.getElementById("sql-ondelete-select") as HTMLSelectElement;
  const sqlChkIfNotExists = document.getElementById("sql-chk-ifnotexists") as HTMLInputElement;
  const sqlChkDrop = document.getElementById("sql-chk-drop") as HTMLInputElement;
  const sqlCodeOutput = document.getElementById("sql-code-output") as HTMLElement;
  const sqlBtnCopy = document.getElementById("sql-btn-copy") as HTMLButtonElement;
  const sqlBtnDownload = document.getElementById("sql-btn-download") as HTMLButtonElement;
  const sqlBtnClose = document.getElementById("sql-btn-close") as HTMLButtonElement;
  const sqlBtnDone = document.getElementById("sql-btn-done") as HTMLButtonElement;

  const inputGridColor = document.getElementById("input-grid-color") as HTMLInputElement;
  const btnGridSubtle = document.getElementById("btn-grid-subtle") as HTMLButtonElement;
  const btnGridDefault = document.getElementById("btn-grid-default") as HTMLButtonElement;
  const btnGridContrast = document.getElementById("btn-grid-contrast") as HTMLButtonElement;
  const btnGridReset = document.getElementById("btn-grid-reset") as HTMLButtonElement;

  const APP_VERSION = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "1.5.0";

  const btnAbout = document.getElementById("btn-about") as HTMLButtonElement;
  const toolboxVersionBadge = document.getElementById("toolbox-version-badge") as HTMLButtonElement;
  const aboutModal = document.getElementById("about-modal") as HTMLDivElement;
  const aboutBtnClose = document.getElementById("about-btn-close") as HTMLButtonElement;
  const aboutBtnDone = document.getElementById("about-btn-done") as HTMLButtonElement;

  const langSelect = document.getElementById("lang-select") as HTMLSelectElement;
  const editorContainer = document.getElementById("dsl-editor") as HTMLDivElement;
  const preview = document.getElementById("canvas-preview") as HTMLDivElement;
  const themeSelect = document.getElementById("theme-select") as HTMLSelectElement;
  const spacingSelect = document.getElementById("spacing-select") as HTMLSelectElement;
  const btnNew = document.getElementById("btn-new") as HTMLButtonElement;
  const btnNewLogical = document.getElementById("btn-new-logical") as HTMLButtonElement;
  const btnCopy = document.getElementById("btn-copy") as HTMLButtonElement;
  const btnOpenNkm = document.getElementById("btn-open-nkm") as HTMLButtonElement;
  const inputOpenNkm = document.getElementById("input-open-nkm") as HTMLInputElement;
  const btnExportNkm = document.getElementById("btn-export-nkm") as HTMLButtonElement;
  const btnExportImg = document.getElementById("btn-export-img") as HTMLButtonElement;
  const exportDropdownMenu = document.getElementById("export-dropdown-menu") as HTMLDivElement;
  const btnExportSvg = document.getElementById("btn-export-svg") as HTMLButtonElement;
  const btnExportPng = document.getElementById("btn-export-png") as HTMLButtonElement;
  const btnCopyLinkPng = document.getElementById("btn-copy-link-png") as HTMLButtonElement;
  const btnCopyLinkSvg = document.getElementById("btn-copy-link-svg") as HTMLButtonElement;
  
  const btnZoomIn = document.getElementById("btn-zoom-in") as HTMLButtonElement;
  const btnZoomOut = document.getElementById("btn-zoom-out") as HTMLButtonElement;
  const btnZoomReset = document.getElementById("btn-zoom-reset") as HTMLButtonElement;
  
  const btnAlignH = document.getElementById("btn-align-h") as HTMLButtonElement;
  const btnAlignV = document.getElementById("btn-align-v") as HTMLButtonElement;
  
  const btnUndo = document.getElementById("btn-undo") as HTMLButtonElement;
  const btnRedo = document.getElementById("btn-redo") as HTMLButtonElement;
  const chkSnap = document.getElementById("chk-snap") as HTMLInputElement;
  const selectSnapSize = document.getElementById("select-snap-size") as HTMLSelectElement;
  
  const btnToggleEditor = document.getElementById("btn-toggle-editor") as HTMLButtonElement;
  const editorPanel = document.getElementById("editor-panel") as HTMLElement;
  const inspectorContent = document.getElementById("inspector-content") as HTMLDivElement;
  const errorFooter = document.getElementById("error-footer") as HTMLElement;
  const btnCloseError = document.getElementById("btn-close-error") as HTMLButtonElement;
  const errorMessage = document.getElementById("error-message") as HTMLElement;

  const btnHelp = document.getElementById("btn-help") as HTMLButtonElement;
  const helpDrawer = document.getElementById("help-drawer") as HTMLElement;
  const btnCloseHelp = document.getElementById("btn-close-help") as HTMLButtonElement;
  const helpSearchInput = document.getElementById("help-search-input") as HTMLInputElement;
  const btnClearSearch = document.getElementById("btn-clear-search") as HTMLButtonElement;
  const helpCategoriesBar = document.getElementById("help-categories-bar") as HTMLDivElement;
  const helpDrawerBody = document.getElementById("help-drawer-body") as HTMLDivElement;
  let activeHelpCategory: HelpCategory = "all";
  let helpSearchQuery = "";

  const confirmReplaceModal = document.getElementById("confirm-replace-modal") as HTMLDivElement;
  const modalReplaceTitle = document.getElementById("modal-replace-title") as HTMLElement;
  const modalReplaceMessage = document.getElementById("modal-replace-message") as HTMLElement;
  const modalChkDontAsk = document.getElementById("modal-chk-dont-ask") as HTMLInputElement;
  const modalLblDontAsk = document.getElementById("modal-lbl-dont-ask") as HTMLElement;
  const modalBtnClose = document.getElementById("modal-btn-close") as HTMLButtonElement;
  const modalBtnCancel = document.getElementById("modal-btn-cancel") as HTMLButtonElement;
  const modalBtnConfirm = document.getElementById("modal-btn-confirm") as HTMLButtonElement;

  const welcomeModal = document.getElementById("welcome-modal") as HTMLDivElement;
  const welcomeModalTitle = document.getElementById("welcome-modal-title") as HTMLElement;
  const welcomeModalSubtitle = document.getElementById("welcome-modal-subtitle") as HTMLElement;
  const welcomeBtnClose = document.getElementById("welcome-btn-close") as HTMLButtonElement;
  const welcomeCardBlank = document.getElementById("welcome-card-blank") as HTMLButtonElement;
  const welcomeCardLogicalBlank = document.getElementById("welcome-card-logical-blank") as HTMLButtonElement;
  const welcomeCardEntity = document.getElementById("welcome-card-entity") as HTMLButtonElement;
  const welcomeCardRel = document.getElementById("welcome-card-rel") as HTMLButtonElement;
  const welcomeCardLogicalExample = document.getElementById("welcome-card-logical-example") as HTMLButtonElement;
  const welcomeCardMore = document.getElementById("welcome-card-more") as HTMLButtonElement;
  const welcomeCardBlankTitle = document.getElementById("welcome-card-blank-title") as HTMLElement;
  const welcomeCardBlankDesc = document.getElementById("welcome-card-blank-desc") as HTMLElement;
  const welcomeCardLogicalBlankTitle = document.getElementById("welcome-card-logical-blank-title") as HTMLElement;
  const welcomeCardLogicalBlankDesc = document.getElementById("welcome-card-logical-blank-desc") as HTMLElement;
  const welcomeCardEntityTitle = document.getElementById("welcome-card-entity-title") as HTMLElement;
  const welcomeCardEntityDesc = document.getElementById("welcome-card-entity-desc") as HTMLElement;
  const welcomeCardRelTitle = document.getElementById("welcome-card-rel-title") as HTMLElement;
  const welcomeCardRelDesc = document.getElementById("welcome-card-rel-desc") as HTMLElement;
  const welcomeCardLogicalExampleTitle = document.getElementById("welcome-card-logical-example-title") as HTMLElement;
  const welcomeCardLogicalExampleDesc = document.getElementById("welcome-card-logical-example-desc") as HTMLElement;
  const welcomeCardMoreTitle = document.getElementById("welcome-card-more-title") as HTMLElement;
  const welcomeCardMoreDesc = document.getElementById("welcome-card-more-desc") as HTMLElement;
  const welcomeChkDontShow = document.getElementById("welcome-chk-dont-show") as HTMLInputElement;
  const welcomeLblDontShow = document.getElementById("welcome-lbl-dont-show") as HTMLElement;
  const welcomeBtnStart = document.getElementById("welcome-btn-start") as HTMLButtonElement;

  let debounceTimer: ReturnType<typeof setTimeout> | null = null;
  let isProgrammaticEditorUpdate = false;
  const themeCompartment = new Compartment();
  const isDarkInit = document.body.classList.contains("dark") || themeSelect?.value === "dark";

  const cmEditor = new EditorView({
    parent: editorContainer,
    extensions: [
      basicSetup,
      themeCompartment.of(getNekoEditorExtensions(isDarkInit)),
      EditorView.updateListener.of((update) => {
        if (update.docChanged && !isProgrammaticEditorUpdate) {
          if (debounceTimer) clearTimeout(debounceTimer);
          debounceTimer = setTimeout(compileDiagram, 250);
        }
      })
    ]
  });

  const editor = {
    get value(): string {
      return cmEditor.state.doc.toString();
    },
    set value(newVal: string) {
      if (cmEditor.state.doc.toString() === newVal) return;
      isProgrammaticEditorUpdate = true;
      try {
        cmEditor.dispatch({
          changes: { from: 0, to: cmEditor.state.doc.length, insert: newVal }
        });
      } finally {
        isProgrammaticEditorUpdate = false;
      }
    }
  };
  
  // Viewport Transform State (Panning and Zooming)
  let currentZoom = 1.0;
  let panX = 0;
  let panY = 0;
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let isSpacePressed = false;

  // Undo/Redo Stacks
  const undoStack: string[] = [];
  const redoStack: string[] = [];

  // Visual Editor State
  let diagramKind: DiagramKind = "conceptual";
  let activeTool = "select";
  let selectedId: string | null = null;
  let selectedType: string | null = null;
  const selectedIds = new Set<string>();
  let selectedEdge: { from: string; to: string } | null = null;
  let selectedRelationId: string | null = null;
  let selectedViewDepId: string | null = null;
  let selectedNoteLinkId: string | null = null;
  let parsedAST: any = null;

  function logicalNodeType(id: string): "table" | "view" | "note" {
    const ast = parsedAST as LogicalAST;
    if ((ast.notes || []).some((n) => n.id === id)) return "note";
    return (ast.views || []).some((v) => v.id === id) ? "view" : "table";
  }

  function syncDiagramModeUI() {
    const tHeader = getTranslation().header as any;
    const isLogical = diagramKind === "logical";

    if (diagramModeBadge) {
      diagramModeBadge.classList.toggle("mode-conceptual", !isLogical);
      diagramModeBadge.classList.toggle("mode-logical", isLogical);
    }
    if (diagramModeIcon) {
      diagramModeIcon.textContent = isLogical ? "🗃️" : "🔷";
    }
    if (diagramModeLabel) {
      diagramModeLabel.textContent = isLogical
        ? tHeader.modeLogical || "Lógico"
        : tHeader.modeConceptual || "Conceitual";
    }

    document.querySelectorAll(".conceptual-tool").forEach((el) => {
      el.classList.toggle("hidden", isLogical);
    });
    document.querySelectorAll(".logical-tool").forEach((el) => {
      el.classList.toggle("hidden", !isLogical);
    });

    if (prefRowSpacing) {
      prefRowSpacing.classList.toggle("hidden", isLogical);
    }
    if (prefRowLogicalNotation) {
      prefRowLogicalNotation.classList.toggle("hidden", !isLogical);
    }
    if (btnConvertLogical) {
      btnConvertLogical.classList.toggle("hidden", isLogical);
    }
    if (btnExportSql) {
      btnExportSql.classList.toggle("hidden", !isLogical);
    }
    if (btnMenuExportSql) {
      btnMenuExportSql.classList.toggle("hidden", !isLogical);
    }

    // Reset active tool to select if current tool is hidden in this mode
    const invalidInLogical = isLogical && ["entity", "relationship", "specialization", "attribute"].includes(activeTool);
    const invalidInConceptual = !isLogical && ["table", "view"].includes(activeTool);
    if (invalidInLogical || invalidInConceptual) {
      activeTool = "select";
      document.querySelectorAll(".tool-btn").forEach((b) => b.classList.remove("active"));
      document.querySelector('[data-tool="select"]')?.classList.add("active");
      preview.style.cursor = "default";
      preview.parentElement?.classList.remove("tool-pan");
    }
  }

  function findAttributeByNodeId(nodeId: string): { 
    attr: Attribute; 
    parentEntityOrRel: any; 
    parentAttr?: Attribute;
    parentNodeId: string; 
  } | null {
    if (!parsedAST) return null;
    for (const ent of parsedAST.entities) {
      for (const attr of ent.attributes) {
        const fullId = `${ent.id}_attr_${attr.id}`;
        if (nodeId === fullId || nodeId === attr.id) {
          return { attr, parentEntityOrRel: ent, parentNodeId: ent.id };
        }
        if (attr.children) {
          for (const child of attr.children) {
            const childFullId = `${fullId}_child_${child.id}`;
            if (nodeId === childFullId || nodeId === child.id) {
              return { attr: child, parentEntityOrRel: ent, parentAttr: attr, parentNodeId: fullId };
            }
          }
        }
      }
    }
    for (const rel of parsedAST.relationships) {
      for (const attr of rel.attributes) {
        const fullId = `${rel.id}_attr_${attr.id}`;
        if (nodeId === fullId || nodeId === attr.id) {
          return { attr, parentEntityOrRel: rel, parentNodeId: rel.id };
        }
        if (attr.children) {
          for (const child of attr.children) {
            const childFullId = `${fullId}_child_${child.id}`;
            if (nodeId === childFullId || nodeId === child.id) {
              return { attr: child, parentEntityOrRel: rel, parentAttr: attr, parentNodeId: fullId };
            }
          }
        }
      }
    }
    return null;
  }

  // Collect all descendant attribute IDs for any parent nodes in rootIds
  function getDescendantAttributeIds(rootIds: Set<string>): Set<string> {
    const descendants = new Set<string>();
    if (!parsedAST) return descendants;

    function addAttrDescendants(prefixId: string, attr: any) {
      const fullAttrId = `${prefixId}_attr_${attr.id}`;
      descendants.add(fullAttrId);
      if (attr.children && Array.isArray(attr.children)) {
        for (const child of attr.children) {
          descendants.add(`${fullAttrId}_child_${child.id}`);
        }
      }
    }

    for (const ent of parsedAST.entities || []) {
      if (rootIds.has(ent.id)) {
        for (const attr of ent.attributes || []) {
          addAttrDescendants(ent.id, attr);
        }
      } else {
        for (const attr of ent.attributes || []) {
          const fullAttrId = `${ent.id}_attr_${attr.id}`;
          if (rootIds.has(fullAttrId) || rootIds.has(attr.id)) {
            if (attr.children && Array.isArray(attr.children)) {
              for (const child of attr.children) {
                descendants.add(`${fullAttrId}_child_${child.id}`);
              }
            }
          }
        }
      }
    }

    for (const rel of parsedAST.relationships || []) {
      if (rootIds.has(rel.id)) {
        for (const attr of rel.attributes || []) {
          addAttrDescendants(rel.id, attr);
        }
      } else {
        for (const attr of rel.attributes || []) {
          const fullAttrId = `${rel.id}_attr_${attr.id}`;
          if (rootIds.has(fullAttrId) || rootIds.has(attr.id)) {
            if (attr.children && Array.isArray(attr.children)) {
              for (const child of attr.children) {
                descendants.add(`${fullAttrId}_child_${child.id}`);
              }
            }
          }
        }
      }
    }

    return descendants;
  }

  // Marquee Selection State
  let isMarquee = false;
  let marqueeStartPt = { x: 0, y: 0 };
  let marqueeRectEl: SVGRectElement | null = null;
  let marqueeInitialSelectedIds = new Set<string>();

  // Multi-drag State
  interface DraggedNodeInfo {
    id: string;
    group: SVGGElement;
    initialX: number;
    initialY: number;
    type: string;
    parent?: string;
    initialOffset?: [number, number] | null;
    isSatellite?: boolean;
  }
  let draggedNodes: DraggedNodeInfo[] = [];

  interface DraggedEdgeInfo {
    element: SVGLineElement;
    from: string;
    to: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    isFromDragged: boolean;
    isToDragged: boolean;
    isInternal: boolean;
  }
  let multiDraggedLines: DraggedEdgeInfo[] = [];

  interface DraggedTextInfo {
    element: SVGTextElement;
    from: string;
    to: string;
    initialX: number;
    initialY: number;
    isInternal: boolean;
    isFromDragged: boolean;
  }
  let multiDraggedTexts: DraggedTextInfo[] = [];

  let isDragging = false;
  let dragId = "";
  let dragType = "";
  let dragStartX = 0;
  let dragStartY = 0;
  let currentDx = 0;
  let currentDy = 0;

  // Connection Drawing Variables
  let isDrawingLink = false;
  let linkSourceId = "";
  let guideLine: SVGLineElement | null = null;

  let gridSize = 20;

  function updateGridVisual() {
    const gridBg = document.querySelector(".grid-background") as HTMLElement;
    if (!gridBg) return;
    if (chkSnap && chkSnap.checked) {
      gridBg.style.display = "block";
      const scaledSize = gridSize * currentZoom;
      gridBg.style.backgroundSize = `${scaledSize}px ${scaledSize}px`;
      gridBg.style.backgroundPosition = `${panX}px ${panY}px`;
    } else {
      gridBg.style.display = "none";
    }
  }

  // 1. Undo/Redo state recorders
  function recordState() {
    if (undoStack.length === 0 || undoStack[undoStack.length - 1] !== editor.value) {
      undoStack.push(editor.value);
      if (undoStack.length > 50) undoStack.shift();
      redoStack.length = 0; // Clear redo on new action
      updateUndoRedoButtons();
    }
  }

  function updateUndoRedoButtons() {
    if (btnUndo) btnUndo.disabled = undoStack.length === 0;
    if (btnRedo) btnRedo.disabled = redoStack.length === 0;
  }

  function undo() {
    if (undoStack.length > 0) {
      redoStack.push(editor.value);
      editor.value = undoStack.pop()!;
      compileDiagram();
      updateUndoRedoButtons();
    }
  }

  function redo() {
    if (redoStack.length > 0) {
      undoStack.push(editor.value);
      editor.value = redoStack.pop()!;
      compileDiagram();
      updateUndoRedoButtons();
    }
  }

  // Bind undo/redo keyboard actions
  document.addEventListener("keydown", (e) => {
    const target = e.target as HTMLElement;
    if (target.nodeName === "INPUT" || target.nodeName === "TEXTAREA" || target.isContentEditable) {
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undo();
    }
    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))) {
      e.preventDefault();
      redo();
    }
  });

  if (btnUndo) btnUndo.addEventListener("click", undo);
  if (btnRedo) btnRedo.addEventListener("click", redo);

  // Apply snapping if option checked
  function snapVal(val: number): number {
    if (chkSnap && chkSnap.checked) {
      return Math.round(val / gridSize) * gridSize;
    }
    return Math.round(val);
  }

  // 2. Compile and Render the diagram
  function compileDiagram(skipInspectorUpdate = false) {
    const code = editor.value;
    const theme = themeSelect.value as any;
    const attribute_layout = spacingSelect.value as any;

    try {
      const detectedKind = detectDiagramKind(code);
      if (detectedKind !== diagramKind) {
        diagramKind = detectedKind;
        selectedId = null;
        selectedType = null;
        selectedEdge = null;
        selectedRelationId = null;
        selectedViewDepId = null;
        selectedNoteLinkId = null;
        selectedIds.clear();
      }
      syncDiagramModeUI();

      // Parse AST to keep visual state in sync
      if (diagramKind === "logical") {
        parsedAST = parseLogicalDSL(code);
        const astDialect = (parsedAST as LogicalAST).config.dialect;
        if (astDialect && astDialect !== sqlDialect) {
          sqlDialect = astDialect;
          localStorage.setItem(STORAGE_KEY_SQL_DIALECT, sqlDialect);
        }
        if (sqlDialectSelect) {
          sqlDialectSelect.value = astDialect || sqlDialect;
        }
      } else {
        parsedAST = parseDSL(code);
      }

      // Render to SVG in interactive mode
      const svg = render(code, {
        theme,
        attribute_layout,
        notation: logicalNotation,
        lang: getLanguage() as "pt-br" | "en",
        interactive: true
      });
      
      // Update DOM
      preview.innerHTML = svg;
      const svgEl = preview.querySelector("svg");
      if (svgEl) {
        svgEl.style.backgroundColor = "transparent";
      }
      
      // Wrap canvas content in viewport `<g>` group for panning and zooming
      wrapSVGViewport();

      // Configure SVG viewBox according to canvasMode
      updateCanvasViewport();

      // Hide error footer on success
      errorFooter.classList.add("hidden");
      
      // Add zoom state to newly rendered SVG
      applyTransform();
      
      // Sync spacingSelect dropdown if specified in Conceptual AST
      if (diagramKind === "conceptual" && parsedAST && parsedAST.config && parsedAST.config.attribute_layout) {
        spacingSelect.value = parsedAST.config.attribute_layout;
      }

      // Bind event listeners to new SVG elements
      bindCanvasEvents();

      // Highlight selected node if any
      updateVisualSelection();

      // Run semantic conceptual school linter & highlight offending edges
      updateConceptualLinterUI();

      // Keep header model name, editor filename badge, and tab title synced with AST
      syncModelNameUI();

      if (!skipInspectorUpdate) {
        renderInspector();
      }
    } catch (err: any) {
      // Show compiler error in the drawer
      errorMessage.textContent = err.message || String(err);
      errorFooter.classList.remove("hidden");
    }
  }

  // Wrap SVG shapes inside a dedicated viewport group for matrix translations
  function wrapSVGViewport() {
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;

    let viewportG = svgEl.querySelector("#viewport-g");
    if (!viewportG) {
      viewportG = document.createElementNS("http://www.w3.org/2000/svg", "g");
      viewportG.setAttribute("id", "viewport-g");
      
      const children = Array.from(svgEl.childNodes);
      children.forEach(child => {
        if (child.nodeName !== "style" && child.nodeName !== "defs" && !(child as Element).classList?.contains("conn-guide-line")) {
          viewportG!.appendChild(child);
        }
      });
      svgEl.appendChild(viewportG);
    }
  }

  // Adjust interactive SVG viewBox according to current canvasMode (Livre 1:1 vs Auto-ajustar clamped to 1.0x)
  function updateCanvasViewport() {
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;
    const cWidth = preview.clientWidth || 1000;
    const cHeight = preview.clientHeight || 700;

    if (canvasMode === "free") {
      svgEl.setAttribute("viewBox", `0 0 ${cWidth} ${cHeight}`);
    } else {
      if (!parsedAST) return;
      let diagWidth = 800;
      let diagHeight = 600;
      let minX = 0;
      let minY = 0;

      if (diagramKind === "logical") {
        const lGraph = layoutLogicalDiagram(parsedAST as LogicalAST);
        diagWidth = lGraph.width || 800;
        diagHeight = lGraph.height || 600;
        minX = lGraph.minX ?? 0;
        minY = lGraph.minY ?? 0;
      } else {
        const attribute_layout = spacingSelect.value as any;
        const graph = layoutDiagram(parsedAST, { layout: (parsedAST.config as any)?.layout || "default", attribute_layout });
        diagWidth = graph.width || 800;
        diagHeight = graph.height || 600;
        minX = graph.minX ?? 0;
        minY = graph.minY ?? 0;
      }

      if (diagWidth <= cWidth && diagHeight <= cHeight) {
        const ox = Math.round(minX - (cWidth - diagWidth) / 2);
        const oy = Math.round(minY - (cHeight - diagHeight) / 2);
        svgEl.setAttribute("viewBox", `${ox} ${oy} ${cWidth} ${cHeight}`);
      } else {
        svgEl.setAttribute("viewBox", `${minX} ${minY} ${diagWidth} ${diagHeight}`);
      }
    }
  }

  // Generate DSL from updated AST
  function serializeAndSync(skipInspectorUpdate = false) {
    if (!parsedAST) return;

    if (diagramKind === "logical") {
      const logicalAst = parsedAST as LogicalAST;
      logicalAst.config.notation = logicalNotation;
      const newCode = stringifyLogicalAST(logicalAst);
      editor.value = newCode;
      compileDiagram(skipInspectorUpdate);
      return;
    }

    const newCode = stringifyAST(parsedAST);
    
    // Maintain theme/layout configurations in DSL
    const lines = newCode.split("\n");
    if (lines[0] === "chenER") {
      const layoutVal = spacingSelect.value;
      if (layoutVal && !newCode.includes("attribute_layout") && !newCode.includes("layout_atributos")) {
        const isPt = getLanguage() === "pt-br";
        lines.splice(1, 0, isPt ? `layout_atributos ${layoutVal}` : `attribute_layout ${layoutVal}`);
      }
    }
    
    editor.value = lines.join("\n");
    compileDiagram(skipInspectorUpdate);
  }

  function updateBodyThemeClass() {
    const val = themeSelect.value;
    document.body.classList.remove("dark", "forest", "neutral");
    if (val !== "default") {
      document.body.classList.add(val);
    }
    const isDark = val === "dark";
    cmEditor.dispatch({
      effects: themeCompartment.reconfigure(getNekoEditorExtensions(isDark))
    });
  }

  // Restore saved theme
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
  if (savedTheme && ["default", "dark", "forest", "neutral"].includes(savedTheme)) {
    themeSelect.value = savedTheme;
  }
  updateBodyThemeClass();

  themeSelect.addEventListener("change", () => {
    updateBodyThemeClass();
    localStorage.setItem(STORAGE_KEY_THEME, themeSelect.value);
    compileDiagram();
  });

  // Restore saved spacing
  const savedSpacing = localStorage.getItem(STORAGE_KEY_SPACING);
  if (savedSpacing && ["manual", "default", "zigzag", "classic"].includes(savedSpacing)) {
    spacingSelect.value = savedSpacing;
  }

  spacingSelect.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY_SPACING, spacingSelect.value);
    if (parsedAST) {
      parsedAST.config.attribute_layout = spacingSelect.value;
      serializeAndSync();
    } else {
      compileDiagram();
    }
  });

  // Grid Color customization logic
  function applyGridColor(color: string | null) {
    if (color) {
      document.documentElement.style.setProperty("--grid-line-color", color);
      localStorage.setItem(STORAGE_KEY_GRID_COLOR, color);
      if (inputGridColor && color.startsWith("#")) {
        inputGridColor.value = color;
      }
      const canvasGridColorInput = document.getElementById("canvas-grid-color") as HTMLInputElement | null;
      if (canvasGridColorInput && color.startsWith("#")) {
        canvasGridColorInput.value = color;
      }
    } else {
      document.documentElement.style.removeProperty("--grid-line-color");
      localStorage.removeItem(STORAGE_KEY_GRID_COLOR);
    }
  }

  const savedGridColor = localStorage.getItem(STORAGE_KEY_GRID_COLOR);
  if (savedGridColor) {
    applyGridColor(savedGridColor);
  }

  inputGridColor?.addEventListener("input", () => {
    applyGridColor(inputGridColor.value);
  });

  btnGridSubtle?.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark") || 
                   document.body.classList.contains("forest") || 
                   document.body.classList.contains("neutral");
    applyGridColor(isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 30, 54, 0.10)");
  });

  btnGridDefault?.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark") || 
                   document.body.classList.contains("forest") || 
                   document.body.classList.contains("neutral");
    applyGridColor(isDark ? "rgba(255, 255, 255, 0.18)" : "rgba(15, 30, 54, 0.22)");
  });

  btnGridContrast?.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark") || 
                   document.body.classList.contains("forest") || 
                   document.body.classList.contains("neutral");
    applyGridColor(isDark ? "rgba(255, 255, 255, 0.40)" : "rgba(15, 30, 54, 0.45)");
  });

  btnGridReset?.addEventListener("click", () => {
    applyGridColor(null);
  });

  // Canvas Viewport Mode logic
  if (canvasModeSelect) {
    canvasModeSelect.value = canvasMode;
    canvasModeSelect.addEventListener("change", () => {
      canvasMode = canvasModeSelect.value as "free" | "autofit";
      localStorage.setItem(STORAGE_KEY_CANVAS_MODE, canvasMode);
      updateCanvasViewport();
      if (!hasElementSelection()) renderCanvasInspector();
    });
  }

  // Logical Notation Preference logic
  if (logicalNotationSelect) {
    logicalNotationSelect.value = logicalNotation;
    logicalNotationSelect.addEventListener("change", () => {
      logicalNotation = logicalNotationSelect.value as LogicalNotation;
      localStorage.setItem(STORAGE_KEY_LOGICAL_NOTATION, logicalNotation);
      if (diagramKind === "logical" && parsedAST) {
        parsedAST.config.notation = logicalNotation;
        serializeAndSync(false);
      } else {
        compileDiagram(false);
      }
    });
  }

  // Handle preview container resizing to update viewport viewBox
  if (typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(() => {
      updateCanvasViewport();
    });
    resizeObserver.observe(preview);
  }

  if (selectSnapSize) {
    selectSnapSize.addEventListener("change", () => {
      gridSize = parseInt(selectSnapSize.value) || 20;
      updateGridVisual();
      if (!hasElementSelection()) renderCanvasInspector();
    });
  }

  if (chkSnap) {
    chkSnap.addEventListener("change", () => {
      updateGridVisual();
      if (!hasElementSelection()) renderCanvasInspector();
    });
  }

  // Close/Minimize Error overlay panel
  if (btnCloseError) {
    btnCloseError.addEventListener("click", () => {
      errorFooter.classList.add("hidden");
    });
  }

  function updateToggleEditorButton() {
    if (!btnToggleEditor || !editorPanel) return;
    const t = getTranslation();
    const isCollapsed = editorPanel.classList.contains("collapsed");
    const edT = t.editor as any;
    btnToggleEditor.textContent = isCollapsed 
      ? (edT.showCode || edT.toggle || "Código") 
      : (edT.hideCode || "Ocultar Código");
    btnToggleEditor.title = isCollapsed
      ? (edT.showCodeTitle || "Exibir Código")
      : (edT.hideCodeTitle || "Ocultar Código");
  }

  // Toggle Code Editor Panel
  btnToggleEditor.addEventListener("click", () => {
    editorPanel.classList.toggle("collapsed");
    updateToggleEditorButton();
  });

  // Toolbox actions
  const toolBtns = document.querySelectorAll(".tool-btn");
  toolBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      toolBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeTool = btn.getAttribute("data-tool") || "select";
      
      if (activeTool === "pan") {
        preview.style.cursor = "grab";
        preview.parentElement?.classList.add("tool-pan");
      } else if (activeTool === "select") {
        preview.style.cursor = "default";
        preview.parentElement?.classList.remove("tool-pan");
      } else {
        preview.style.cursor = "crosshair";
        preview.parentElement?.classList.remove("tool-pan");
      }

      // Reset selected states if adding new items
      if (activeTool !== "select" && activeTool !== "pan") {
        clearSelection();
      }
    });
  });

  // Spacebar and Tool Keyboard Shortcuts
  window.addEventListener("keydown", (e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.nodeName === "INPUT" || target.nodeName === "TEXTAREA" || target.isContentEditable) {
      return;
    }

    if (e.code === "Space" && !isSpacePressed) {
      isSpacePressed = true;
      preview.style.cursor = "grab";
      preview.parentElement?.classList.add("tool-pan");
      e.preventDefault();
    } else if (e.key === "h" || e.key === "H") {
      toolBtns.forEach(b => b.classList.remove("active"));
      const panBtn = document.querySelector('[data-tool="pan"]') as HTMLButtonElement;
      if (panBtn) panBtn.classList.add("active");
      activeTool = "pan";
      preview.style.cursor = "grab";
      preview.parentElement?.classList.add("tool-pan");
    } else if (e.key === "v" || e.key === "V" || e.key === "Escape") {
      toolBtns.forEach(b => b.classList.remove("active"));
      const selectBtn = document.querySelector('[data-tool="select"]') as HTMLButtonElement;
      if (selectBtn) selectBtn.classList.add("active");
      activeTool = "select";
      preview.style.cursor = "default";
      preview.parentElement?.classList.remove("tool-pan");
      
      if (isDrawingLink && guideLine) {
        guideLine.remove();
        guideLine = null;
        isDrawingLink = false;
      }
      if (isMarquee && marqueeRectEl) {
        marqueeRectEl.remove();
        marqueeRectEl = null;
        isMarquee = false;
      }
      isDragging = false;
      if (e.key === "Escape") {
        if (aboutModal && !aboutModal.classList.contains("hidden")) {
          closeAboutModal();
          return;
        }
        if (hamburgerMenu && !hamburgerMenu.classList.contains("hidden")) {
          toggleHamburgerMenu(false);
          return;
        }
        if (welcomeModal && !welcomeModal.classList.contains("hidden")) {
          closeWelcomeModal();
          return;
        }
        if (confirmReplaceModal && !confirmReplaceModal.classList.contains("hidden")) {
          closeConfirmReplaceModal();
          return;
        }
        if (convertLogicalModal && !convertLogicalModal.classList.contains("hidden")) {
          closeConvertModal();
          return;
        }
        if (exportSqlModal && !exportSqlModal.classList.contains("hidden")) {
          closeSqlModal();
          return;
        }
        if (notationConvertModal && !notationConvertModal.classList.contains("hidden")) {
          closeNotationConvertModal(true);
          return;
        }
        if (linterPopover && !linterPopover.classList.contains("hidden")) {
          toggleLinterPopover(false);
          return;
        }
        if (helpDrawer && helpDrawer.classList.contains("open")) {
          toggleHelpDrawer(false);
        }
        clearSelection();
      }
    }
  });

  window.addEventListener("keyup", (e: KeyboardEvent) => {
    if (e.code === "Space" && isSpacePressed) {
      isSpacePressed = false;
      if (activeTool !== "pan") {
        preview.style.cursor = "default";
        preview.parentElement?.classList.remove("tool-pan");
      }
    }
  });

  // Keyboard Delete / Backspace key triggers visual deletions
  window.addEventListener("keydown", (e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.nodeName === "INPUT" || target.nodeName === "TEXTAREA" || target.isContentEditable) {
      return;
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      if (diagramKind === "logical" && parsedAST) {
        const logicalAst = parsedAST as LogicalAST;
        if (selectedIds.size > 0) {
          recordState();
          selectedIds.forEach((id) => {
            logicalAst.tables = logicalAst.tables.filter((tb) => tb.id !== id);
            logicalAst.views = (logicalAst.views || []).filter((v) => v.id !== id);
            logicalAst.relations = logicalAst.relations.filter((r) => r.from !== id && r.to !== id);
            if (logicalAst.notes) {
              logicalAst.notes = logicalAst.notes.filter((n) => n.id !== id);
            }
            removeLinkedNode(logicalAst, id);
          });
          clearSelection();
          serializeAndSync();
          e.preventDefault();
          return;
        } else if (selectedRelationId) {
          recordState();
          logicalAst.relations = logicalAst.relations.filter((r) => r.id !== selectedRelationId);
          clearSelection();
          serializeAndSync();
          e.preventDefault();
          return;
        } else if (selectedViewDepId) {
          recordState();
          logicalAst.viewDependencies = (logicalAst.viewDependencies || []).filter((d) => d.id !== selectedViewDepId);
          clearSelection();
          serializeAndSync();
          e.preventDefault();
          return;
        } else if (selectedNoteLinkId) {
          recordState();
          logicalAst.noteLinks = (logicalAst.noteLinks || []).filter((l) => l.id !== selectedNoteLinkId);
          clearSelection();
          serializeAndSync();
          e.preventDefault();
          return;
        }
      }

      if (selectedIds.size > 0) {
        recordState();
        selectedIds.forEach(id => {
          const ent = parsedAST.entities.find((x: any) => x.id === id);
          const rel = parsedAST.relationships.find((x: any) => x.id === id);
          const spec = parsedAST.specializations.find((x: any) => x.id === id);
          
          if (ent) {
            parsedAST.entities = parsedAST.entities.filter((x: any) => x.id !== id);
            parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== id && c.to !== id);
            parsedAST.specializations = parsedAST.specializations.filter((s: any) => s.superclass !== id && !s.subclasses.includes(id));
          } else if (rel) {
            parsedAST.relationships = parsedAST.relationships.filter((x: any) => x.id !== id);
            parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== id && c.to !== id);
          } else if (spec) {
            parsedAST.specializations = parsedAST.specializations.filter((s: any) => s.id !== id);
            parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== id && c.to !== id);
          } else if (parsedAST.notes && parsedAST.notes.some((n: DiagramNote) => n.id === id)) {
            parsedAST.notes = parsedAST.notes.filter((n: DiagramNote) => n.id !== id);
            parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== id && c.to !== id);
          } else {
            const attrInfo = findAttributeByNodeId(id);
            if (attrInfo) {
              if (attrInfo.parentAttr && attrInfo.parentAttr.children) {
                attrInfo.parentAttr.children = attrInfo.parentAttr.children.filter((c: any) => c.id !== attrInfo.attr.id);
              } else if (attrInfo.parentEntityOrRel && attrInfo.parentEntityOrRel.attributes) {
                attrInfo.parentEntityOrRel.attributes = attrInfo.parentEntityOrRel.attributes.filter((a: any) => a.id !== attrInfo.attr.id);
              }
            }
          }
        });
        clearSelection();
        serializeAndSync();
        e.preventDefault();
      } else if (selectedEdge) {
        recordState();
        parsedAST.connections = parsedAST.connections.filter((c: any) => !(c.from === selectedEdge?.from && c.to === selectedEdge?.to));
        clearSelection();
        serializeAndSync();
        e.preventDefault();
      }
    }
  });

  // Clear selections
  function clearSelection() {
    selectedId = null;
    selectedType = null;
    selectedEdge = null;
    selectedRelationId = null;
    selectedViewDepId = null;
    selectedNoteLinkId = null;
    selectedIds.clear();
    updateVisualSelection();
    renderInspector();
  }

  function updateVisualSelection() {
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;

    svgEl.querySelectorAll(".node-group").forEach(g => {
      const id = g.getAttribute("data-id");
      if (id && selectedIds.has(id)) {
        g.classList.add("selected");
      } else {
        g.classList.remove("selected");
      }
    });

    svgEl.querySelectorAll(".edge-group").forEach(g => {
      if (diagramKind === "logical") {
        const edgeKind = g.getAttribute("data-edge-kind");
        const relId = g.getAttribute("data-id");
        if (edgeKind === "note-link") {
          g.classList.toggle("selected", Boolean(selectedNoteLinkId && relId === selectedNoteLinkId));
        } else if (edgeKind === "view-dep") {
          g.classList.toggle("selected", Boolean(selectedViewDepId && relId === selectedViewDepId));
        } else {
          g.classList.toggle("selected", Boolean(selectedRelationId && relId === selectedRelationId));
        }
        return;
      }

      const from = g.getAttribute("data-from");
      const to = g.getAttribute("data-to");
      if (selectedEdge && selectedEdge.from === from && selectedEdge.to === to) {
        g.querySelectorAll("line").forEach(l => {
          if (l.classList.contains("chen-note-link-hit")) return;
          l.style.stroke = "#FF5A43";
          l.style.strokeWidth = "3px";
        });
      } else {
        g.querySelectorAll("line").forEach(l => {
          l.style.stroke = "";
          l.style.strokeWidth = "";
        });
      }
    });
  }

  // Store initial coordinates of lines and labels connected to all dragged nodes in selectedIds
  function storeInitialConnectedLineCoordinatesForSelection(nodeIds: Set<string>) {
    multiDraggedLines = [];
    multiDraggedTexts = [];
    
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;

    const seenEdges = new Set<SVGElement>();

    nodeIds.forEach(nodeId => {
      const edges = svgEl.querySelectorAll(`.edge-group[data-from="${nodeId}"], .edge-group[data-to="${nodeId}"]`);
      
      edges.forEach(edgeGroup => {
        // Logical relational edges use <path> + Crow's Foot glyphs and are re-routed cleanly in updateLogicalEdgesDuringDrag
        if (edgeGroup.classList.contains("logical-edge")) return;
        if (seenEdges.has(edgeGroup as SVGElement)) return;
        seenEdges.add(edgeGroup as SVGElement);

        const from = edgeGroup.getAttribute("data-from") || "";
        const to = edgeGroup.getAttribute("data-to") || "";
        const isFromDragged = nodeIds.has(from);
        const isToDragged = nodeIds.has(to);
        const isInternal = isFromDragged && isToDragged;
        
        edgeGroup.querySelectorAll("line").forEach((line: SVGLineElement) => {
          multiDraggedLines.push({
            element: line,
            from,
            to,
            x1: parseFloat(line.getAttribute("x1") || "0"),
            y1: parseFloat(line.getAttribute("y1") || "0"),
            x2: parseFloat(line.getAttribute("x2") || "0"),
            y2: parseFloat(line.getAttribute("y2") || "0"),
            isFromDragged,
            isToDragged,
            isInternal
          });
        });
        
        edgeGroup.querySelectorAll("text").forEach((text: SVGTextElement) => {
          const x = parseFloat(text.getAttribute("x") || "0");
          const y = parseFloat(text.getAttribute("y") || "0");
          multiDraggedTexts.push({
            element: text,
            from,
            to,
            initialX: x,
            initialY: y,
            isInternal,
            isFromDragged
          });
        });
      });
    });
  }

  let dragLogicalBaseGraph: ReturnType<typeof layoutLogicalDiagram> | null = null;

  // Re-route Logical relation edges (paths + Crow's Foot + numeric labels) cleanly in real time while dragging tables
  function updateLogicalEdgesDuringDrag(dx: number, dy: number) {
    if (diagramKind !== "logical" || !parsedAST || !dragLogicalBaseGraph) return;
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;

    const draggedMap = new Map<string, { x: number; y: number }>();
    for (const dn of draggedNodes) {
      draggedMap.set(dn.id, { x: dn.initialX + dx, y: dn.initialY + dy });
    }

    // Build a lightweight temporary LogicalAST with current dragged positions so layoutLogicalDiagram computes exact anchor sides & slots
    const logicalAst = parsedAST as LogicalAST;
    const tempAst: LogicalAST = {
      ...logicalAst,
      tables: logicalAst.tables.map((t) => {
        const moved = draggedMap.get(t.id);
        const basePos = dragLogicalBaseGraph!.tables.get(t.id);
        return {
          ...t,
          pos: moved
            ? { x: moved.x, y: moved.y }
            : basePos
              ? { x: basePos.x, y: basePos.y }
              : t.pos
        };
      }),
      views: (logicalAst.views || []).map((v) => {
        const moved = draggedMap.get(v.id);
        const basePos = dragLogicalBaseGraph!.views?.get(v.id);
        return { ...v, pos: moved || (basePos ? { x: basePos.x, y: basePos.y } : v.pos) };
      }),
      notes: (logicalAst.notes || []).map((n) => {
        const moved = draggedMap.get(n.id);
        const basePos = dragLogicalBaseGraph!.notes?.get(n.id);
        return {
          ...n,
          pos: moved
            ? { x: moved.x, y: moved.y }
            : basePos
              ? { x: basePos.x, y: basePos.y }
              : n.pos
        };
      })
    };

    const tempGraph = layoutLogicalDiagram(tempAst);

    for (const rel of tempGraph.relations) {
      if (!draggedMap.has(rel.from) && !draggedMap.has(rel.to)) continue;
      const edgeGroup = svgEl.querySelector(`.edge-group.logical-edge[data-id="${rel.id}"]`);
      if (edgeGroup) {
        edgeGroup.innerHTML = renderLogicalRelationInner(rel, logicalNotation);
      }
    }

    for (const dep of tempGraph.viewDependencies || []) {
      if (!draggedMap.has(dep.from) && !draggedMap.has(dep.to)) continue;
      const depGroup = svgEl.querySelector(`.edge-group.logical-view-dep-edge[data-id="${dep.id}"]`);
      if (depGroup) depGroup.innerHTML = renderLogicalViewDependencyInner(dep);
    }

    for (const link of tempGraph.noteLinks || []) {
      if (!draggedMap.has(link.from) && !draggedMap.has(link.to)) continue;
      const linkGroup = svgEl.querySelector(`.edge-group.logical-note-edge[data-id="${link.id}"]`);
      if (linkGroup) {
        linkGroup.querySelectorAll("line").forEach((l) => {
          l.setAttribute("x1", link.startPoint.x.toString());
          l.setAttribute("y1", link.startPoint.y.toString());
          l.setAttribute("x2", link.endPoint.x.toString());
          l.setAttribute("y2", link.endPoint.y.toString());
        });
      }
    }
  }

  // Update line and label positions during mousemove drag
  function updateConnectedLinesDuringDrag(dx: number, dy: number) {
    if (diagramKind === "logical") {
      updateLogicalEdgesDuringDrag(dx, dy);
      return;
    }

    for (const dl of multiDraggedLines) {
      if (dl.isInternal) {
        dl.element.setAttribute("x1", (dl.x1 + dx).toString());
        dl.element.setAttribute("y1", (dl.y1 + dy).toString());
        dl.element.setAttribute("x2", (dl.x2 + dx).toString());
        dl.element.setAttribute("y2", (dl.y2 + dy).toString());
      } else if (dl.isFromDragged) {
        dl.element.setAttribute("x1", (dl.x1 + dx).toString());
        dl.element.setAttribute("y1", (dl.y1 + dy).toString());
      } else if (dl.isToDragged) {
        dl.element.setAttribute("x2", (dl.x2 + dx).toString());
        dl.element.setAttribute("y2", (dl.y2 + dy).toString());
      }
    }
    
    for (const dt of multiDraggedTexts) {
      if (dt.isInternal) {
        dt.element.setAttribute("x", (dt.initialX + dx).toString());
        dt.element.setAttribute("y", (dt.initialY + dy).toString());
      } else {
        dt.element.setAttribute("x", (dt.initialX + dx / 2).toString());
        dt.element.setAttribute("y", (dt.initialY + dy / 2).toString());
      }
    }
  }

  // SVG coordinate transformation accounting for zoom and pan levels
  function getSVGPoint(e: MouseEvent): { x: number; y: number } {
    const target = preview.querySelector("#viewport-g") || preview.querySelector("svg");
    if (!target) return { x: 0, y: 0 };
    
    const svgEl = preview.querySelector("svg")!;
    const pt = svgEl.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    
    const svgPoint = pt.matrixTransform((target as SVGGraphicsElement).getScreenCTM()!.inverse());
    return { x: svgPoint.x, y: svgPoint.y };
  }

  // Calculate a smart initial offset for newly created attributes to freeze in manual mode
  function computeInitialAttributeOffset(parent: any, ast: any): [number, number] {
    const graph = layoutDiagram(ast);
    const parentNode = graph.nodes.get(parent.id);
    if (!parentNode) return [0, -85];

    const occupiedAngles: number[] = [];

    // Edges connected to parent
    for (const edge of graph.edges) {
      if (edge.from === parent.id) {
        const target = graph.nodes.get(edge.to);
        if (target) occupiedAngles.push(Math.atan2(target.y - parentNode.y, target.x - parentNode.x));
      } else if (edge.to === parent.id) {
        const source = graph.nodes.get(edge.from);
        if (source) occupiedAngles.push(Math.atan2(source.y - parentNode.y, source.x - parentNode.x));
      }
    }

    // Existing attributes of parent
    if (parent.attributes) {
      for (const a of parent.attributes) {
        const attrNode = graph.nodes.get(`${parent.id}_attr_${a.id}`);
        if (attrNode) {
          occupiedAngles.push(Math.atan2(attrNode.y - parentNode.y, attrNode.x - parentNode.x));
        } else if (a.offset) {
          occupiedAngles.push(Math.atan2(a.offset[1], a.offset[0]));
        }
      }
    }

    // Normalize occupied angles to [0, 2*PI]
    const sorted = occupiedAngles.map(a => a < 0 ? a + 2 * Math.PI : a).sort((a, b) => a - b);
    let bestAngle = -Math.PI / 2; // Default upwards

    if (sorted.length === 0) {
      bestAngle = -Math.PI / 2;
    } else {
      let maxGap = 0;
      for (let i = 0; i < sorted.length; i++) {
        const start = sorted[i];
        const end = i === sorted.length - 1 ? sorted[0] + 2 * Math.PI : sorted[i + 1];
        const gap = end - start;
        if (gap > maxGap) {
          maxGap = gap;
          bestAngle = start + gap / 2;
        }
      }
    }

    const baseR = (parentNode.width / 2 + parentNode.height / 2) / 2 + 55;
    const dx = Math.round(baseR * Math.cos(bestAngle));
    const dy = Math.round(baseR * Math.sin(bestAngle));
    return [dx, dy];
  }

  // Bind Mouse & Drag Events to SVG Canvas Elements
  function bindCanvasEvents() {
    const svgEl = preview.querySelector("svg");
    if (!svgEl) return;

    // Canvas click (to add new nodes)
    svgEl.addEventListener("mousedown", (e: MouseEvent) => {
      const target = e.target as SVGElement;
      
      // If clicking inside a node or connection port, let their handlers handle it
      if (target.closest(".node-group") || target.closest(".edge-group")) {
        return;
      }

      if (activeTool !== "select" && activeTool !== "pan") {
        recordState();
        const pt = getSVGPoint(e);
        const uniqueNum = Date.now().toString().slice(-4);
        const finalX = snapVal(pt.x);
        const finalY = snapVal(pt.y);
        
        if (activeTool === "note") {
          const isPt = getLanguage() === "pt-br";
          const tInsp = getTranslation().inspector as any;
          const newNoteId = `${isPt ? "Nota" : "Note"}_${uniqueNum}`;
          if (!parsedAST.notes) parsedAST.notes = [];
          parsedAST.notes.push({
            id: newNoteId,
            text: tInsp.noteDefaultText || (isPt ? "Nova anotação" : "New note"),
            pos: { x: finalX, y: finalY },
            style: { fill: DEFAULT_NOTE_FILL }
          });
          selectedIds.clear();
          selectedIds.add(newNoteId);
          selectedId = newNoteId;
          selectedType = "note";
          selectedEdge = null;
          selectedRelationId = null;
          selectedViewDepId = null;
          selectedNoteLinkId = null;
          setTimeout(() => {
            const ta = document.getElementById("note-text-input") as HTMLTextAreaElement | null;
            if (ta) {
              ta.focus();
              ta.select();
            }
          }, 0);
        } else if (activeTool === "table" && diagramKind === "logical") {
          const isPt = getLanguage() === "pt-br";
          const newTableId = `${isPt ? "Tabela" : "Table"}_${uniqueNum}`;
          (parsedAST as LogicalAST).tables.push({
            id: newTableId,
            columns: [
              {
                name: "id",
                dataType: "int",
                isPk: true,
                isFk: false,
                isNotNull: true,
                isUnique: false
              }
            ],
            pos: { x: finalX, y: finalY },
            style: null
          });
          selectedIds.clear();
          selectedIds.add(newTableId);
          selectedId = newTableId;
          selectedType = "table";
          selectedRelationId = null;
          selectedViewDepId = null;
        } else if (activeTool === "view" && diagramKind === "logical") {
          const logicalAst = parsedAST as LogicalAST;
          const views = logicalAst.views || (logicalAst.views = []);
          const usedIds = new Set([...logicalAst.tables, ...views].map((n) => n.id));
          let num = 1;
          while (usedIds.has(`vw_${num}`)) num++;
          const newViewId = `vw_${num}`;
          views.push({ id: newViewId, columns: [], pos: { x: finalX, y: finalY } });
          selectedIds.clear();
          selectedIds.add(newViewId);
          selectedId = newViewId;
          selectedType = "view";
          selectedRelationId = null;
          selectedNoteLinkId = null;
          selectedViewDepId = null;
        } else if (activeTool === "entity") {
          parsedAST.entities.push({
            id: `Entity_${uniqueNum}`,
            isWeak: false,
            attributes: [],
            offset: null,
            style: null,
            pos: { x: finalX, y: finalY }
          });
        } else if (activeTool === "relationship") {
          parsedAST.relationships.push({
            id: `Rel_${uniqueNum}`,
            isIdentifying: false,
            attributes: [],
            offset: null,
            style: null,
            pos: { x: finalX, y: finalY }
          });
        } else if (activeTool === "specialization") {
          parsedAST.specializations.push({
            id: `Spec_${uniqueNum}`,
            type: "disjoint",
            participation: "total",
            superclass: "",
            subclasses: [],
            pos: { x: finalX, y: finalY }
          });
        }
        
        // Reset tool to selection
        toolBtns.forEach(b => b.classList.remove("active"));
        const selectBtn = document.querySelector('[data-tool="select"]') as HTMLButtonElement;
        if (selectBtn) selectBtn.classList.add("active");
        activeTool = "select";
        preview.style.cursor = "default";
        preview.parentElement?.classList.remove("tool-pan");

        serializeAndSync();
      } else if (activeTool === "pan" || isSpacePressed || e.button === 1) {
        // Handle canvas background drag panning initialization
        isPanning = true;
        panStartX = e.clientX - panX;
        panStartY = e.clientY - panY;
        preview.parentElement?.classList.add("is-panning");
        preview.style.cursor = "grabbing";
        e.preventDefault();
      } else if (activeTool === "select") {
        // Start Marquee Selection Box
        isMarquee = true;
        const pt = getSVGPoint(e);
        marqueeStartPt = pt;
        marqueeInitialSelectedIds = e.shiftKey ? new Set(selectedIds) : new Set();

        if (!e.shiftKey) {
          selectedIds.clear();
          selectedId = null;
          selectedType = null;
          updateVisualSelection();
          renderInspector();
        }

        marqueeRectEl = document.createElementNS("http://www.w3.org/2000/svg", "rect") as SVGRectElement;
        marqueeRectEl.setAttribute("class", "selection-marquee");
        marqueeRectEl.setAttribute("x", pt.x.toString());
        marqueeRectEl.setAttribute("y", pt.y.toString());
        marqueeRectEl.setAttribute("width", "0");
        marqueeRectEl.setAttribute("height", "0");

        const container = svgEl.querySelector("#viewport-g") || svgEl;
        container.appendChild(marqueeRectEl);
        e.preventDefault();
      }
    });

    // Node drag and drop + click inspect
    svgEl.querySelectorAll(".node-group").forEach(g => {
      const nodeGroup = g as SVGGElement;
      const id = nodeGroup.getAttribute("data-id") || "";
      const type = nodeGroup.getAttribute("data-type") || "";

      nodeGroup.addEventListener("mousedown", (e: MouseEvent) => {
        e.stopPropagation();
        const target = e.target as SVGElement;
        
        // If in Pan tool or spacebar held, allow canvas panning even when clicking nodes
        if (activeTool === "pan" || isSpacePressed || e.button === 1) {
          isPanning = true;
          panStartX = e.clientX - panX;
          panStartY = e.clientY - panY;
          preview.parentElement?.classList.add("is-panning");
          preview.style.cursor = "grabbing";
          e.preventDefault();
          return;
        }

        // Check if clicking on connection port handle
        if (target.classList.contains("conn-port")) {
          isDrawingLink = true;
          linkSourceId = id;
          
          const pt = getSVGPoint(e);
          guideLine = document.createElementNS("http://www.w3.org/2000/svg", "line") as SVGLineElement;
          guideLine.setAttribute("x1", pt.x.toString());
          guideLine.setAttribute("y1", pt.y.toString());
          guideLine.setAttribute("x2", pt.x.toString());
          guideLine.setAttribute("y2", pt.y.toString());
          guideLine.setAttribute("class", "conn-guide-line");
          
          const container = svgEl.querySelector("#viewport-g") || svgEl;
          container.appendChild(guideLine);
          return;
        }

        // Selection & Dragging initialization
        if (activeTool === "select") {
          const isCtrl = e.ctrlKey || e.metaKey;
          if (isCtrl) {
            if (selectedIds.has(id)) {
              selectedIds.delete(id);
              if (selectedId === id) {
                if (selectedIds.size > 0) {
                  selectedId = Array.from(selectedIds)[selectedIds.size - 1];
                  if (diagramKind === "logical") {
                    selectedType = logicalNodeType(selectedId);
                  } else {
                    const ent = parsedAST.entities.find((x: any) => x.id === selectedId);
                    const rel = parsedAST.relationships.find((x: any) => x.id === selectedId);
                    const spec = parsedAST.specializations.find((x: any) => x.id === selectedId);
                    const note = (parsedAST.notes || []).find((x: DiagramNote) => x.id === selectedId);
                    if (ent) selectedType = "entity";
                    else if (rel) selectedType = "relationship";
                    else if (spec) selectedType = "specialization";
                    else if (note) selectedType = "note";
                    else selectedType = selectedId.includes("_attr_") ? "attribute" : null;
                  }
                } else {
                  selectedId = null;
                  selectedType = null;
                }
              }
            } else {
              selectedIds.add(id);
              selectedId = id;
              selectedType = type;
            }
          } else {
            // If clicking on a node that is NOT in the selection, clear and select it.
            // If clicking on a node that IS ALREADY in the selection, KEEP multi-selection intact!
            if (!selectedIds.has(id)) {
              selectedIds.clear();
              selectedIds.add(id);
              selectedId = id;
              selectedType = type;
            }
          }
          selectedEdge = null;
          selectedRelationId = null;
          selectedViewDepId = null;
          selectedNoteLinkId = null;
          updateVisualSelection();
          renderInspector();

          // Initialize group dragging
          if (selectedIds.size > 0) {
            isDragging = true;
            dragId = id;
            dragType = type;
            const startPt = getSVGPoint(e);
            dragStartX = startPt.x;
            dragStartY = startPt.y;
            currentDx = 0;
            currentDy = 0;

            draggedNodes = [];
            if (diagramKind === "logical") {
              const lGraph = layoutLogicalDiagram(parsedAST as LogicalAST);
              dragLogicalBaseGraph = lGraph;
              selectedIds.forEach((sId) => {
                const nodeEl = svgEl.querySelector(`.node-group[data-id="${sId}"]`) as SVGGElement;
                const tablePos = lGraph.tables.get(sId);
                const pos = tablePos || lGraph.views?.get(sId) || lGraph.notes?.get(sId);
                if (nodeEl && pos) {
                  draggedNodes.push({
                    id: sId,
                    group: nodeEl,
                    initialX: pos.x,
                    initialY: pos.y,
                    type: logicalNodeType(sId),
                    initialOffset: null,
                    isSatellite: false
                  });
                }
              });
              multiDraggedLines = [];
              multiDraggedTexts = [];
            } else {
              const graph = layoutDiagram(parsedAST);
              
              // Collect satellite attributes attached to dragged parents for smooth real-time cascade
              const satelliteIds = getDescendantAttributeIds(selectedIds);
              const allNodesToDrag = new Set(selectedIds);
              satelliteIds.forEach(satId => allNodesToDrag.add(satId));

              allNodesToDrag.forEach(sId => {
                const nodeEl = svgEl.querySelector(`.node-group[data-id="${sId}"]`) as SVGGElement;
                const nodePos = graph.nodes.get(sId);
                if (nodeEl && nodePos) {
                  let initialOffset: [number, number] | null = null;
                  if (nodePos.type === "attribute") {
                    const attrInfo = findAttributeByNodeId(sId);
                    if (attrInfo && attrInfo.attr.offset) {
                      initialOffset = [attrInfo.attr.offset[0], attrInfo.attr.offset[1]];
                    }
                  }
                  draggedNodes.push({
                    id: sId,
                    group: nodeEl,
                    initialX: nodePos.x,
                    initialY: nodePos.y,
                    type: nodePos.type,
                    parent: nodePos.parent,
                    initialOffset,
                    isSatellite: !selectedIds.has(sId)
                  });
                }
              });

              storeInitialConnectedLineCoordinatesForSelection(allNodesToDrag);
            }
          }
        } else if (activeTool === "attribute" && type === "attribute") {
          // Clicking an existing attribute with the Attribute tool makes it composite and adds 1 sub-attribute
          const attrInfo = findAttributeByNodeId(id);
          if (attrInfo) {
            const targetAttr = attrInfo.parentAttr || attrInfo.attr;
            recordState();
            targetAttr.isKey = false;
            targetAttr.isWeakKey = false;
            targetAttr.isMultivalued = false;
            targetAttr.isDerived = false;
            targetAttr.isComposite = true;
            if (!targetAttr.children) targetAttr.children = [];
            targetAttr.children.push(createChildAttribute(targetAttr));
            serializeAndSync();
          }
        } else if (activeTool === "attribute" && type !== "specialization" && type !== "note") {
          // Add attribute tool click on Entity or Relationship
          recordState();
          const uniqueNum = Date.now().toString().slice(-3);
          const parent = parsedAST.entities.find((x: any) => x.id === id) || 
                         parsedAST.relationships.find((x: any) => x.id === id);
          if (parent) {
            const initialOffset = computeInitialAttributeOffset(parent, parsedAST);
            parent.attributes.push({
              id: `attr_${uniqueNum}`,
              isKey: false,
              isWeakKey: false,
              isMultivalued: false,
              isDerived: false,
              isComposite: false,
              children: [],
              offset: initialOffset,
              style: null
            });
            serializeAndSync();
          }
        }
      });
    });

    // Connection edge click inspect
    svgEl.querySelectorAll(".edge-group").forEach(g => {
      const edgeGroup = g as SVGGElement;
      const from = edgeGroup.getAttribute("data-from") || "";
      const to = edgeGroup.getAttribute("data-to") || "";
      const relId = edgeGroup.getAttribute("data-id") || "";
      const edgeKind = edgeGroup.getAttribute("data-edge-kind") || "";

      edgeGroup.addEventListener("mousedown", (e: MouseEvent) => {
        e.stopPropagation();
        selectedIds.clear();
        selectedId = null;
        selectedType = null;
        if (diagramKind === "logical") {
          if (edgeKind === "note-link") {
            selectedNoteLinkId = relId;
            selectedRelationId = null;
            selectedViewDepId = null;
          } else if (edgeKind === "view-dep") {
            selectedViewDepId = relId;
            selectedRelationId = null;
            selectedNoteLinkId = null;
          } else {
            selectedRelationId = relId;
            selectedViewDepId = null;
            selectedNoteLinkId = null;
          }
          selectedEdge = null;
        } else {
          selectedEdge = { from, to };
          selectedRelationId = null;
          selectedViewDepId = null;
          selectedNoteLinkId = null;
        }
        updateVisualSelection();
        renderInspector();
      });
    });
  }

  // Global mouse move Listener for drag translations and link guide lines
  window.addEventListener("mousemove", (e: MouseEvent) => {
    if (isDragging && draggedNodes.length > 0) {
      const currentPt = getSVGPoint(e);
      const rawDx = currentPt.x - dragStartX;
      const rawDy = currentPt.y - dragStartY;
      
      const anchorNode = draggedNodes.find(n => n.id === dragId) || draggedNodes[0];
      if (anchorNode) {
        const rawX = anchorNode.initialX + rawDx;
        const rawY = anchorNode.initialY + rawDy;
        const snappedX = snapVal(rawX);
        const snappedY = snapVal(rawY);
        
        currentDx = snappedX - anchorNode.initialX;
        currentDy = snappedY - anchorNode.initialY;
      } else {
        currentDx = snapVal(rawDx);
        currentDy = snapVal(rawDy);
      }
      
      for (const dn of draggedNodes) {
        dn.group.setAttribute("transform", `translate(${currentDx}, ${currentDy})`);
      }
      updateConnectedLinesDuringDrag(currentDx, currentDy);
    }
    
    if (isMarquee && marqueeRectEl) {
      const pt = getSVGPoint(e);
      const minX = Math.min(marqueeStartPt.x, pt.x);
      const minY = Math.min(marqueeStartPt.y, pt.y);
      const width = Math.abs(pt.x - marqueeStartPt.x);
      const height = Math.abs(pt.y - marqueeStartPt.y);

      marqueeRectEl.setAttribute("x", minX.toString());
      marqueeRectEl.setAttribute("y", minY.toString());
      marqueeRectEl.setAttribute("width", width.toString());
      marqueeRectEl.setAttribute("height", height.toString());

      // Check intersections with node bounding boxes
      const newSelected = new Set(marqueeInitialSelectedIds);

      if (diagramKind === "logical") {
        const lGraph = layoutLogicalDiagram(parsedAST as LogicalAST);
        for (const node of [
          ...lGraph.tables.values(),
          ...(lGraph.views?.values() || []),
          ...(lGraph.notes?.values() || [])
        ]) {
          const nodeMinX = node.x - node.width / 2;
          const nodeMaxX = node.x + node.width / 2;
          const nodeMinY = node.y - node.height / 2;
          const nodeMaxY = node.y + node.height / 2;
          const intersects = !(nodeMaxX < minX || nodeMinX > minX + width || nodeMaxY < minY || nodeMinY > minY + height);
          if (intersects) newSelected.add(node.id);
        }
        selectedIds.clear();
        newSelected.forEach(id => selectedIds.add(id));
        if (selectedIds.size > 0 && (!selectedId || !selectedIds.has(selectedId))) {
          selectedId = Array.from(selectedIds)[0];
          selectedType = logicalNodeType(selectedId);
        }
      } else {
        const graph = layoutDiagram(parsedAST);
        graph.nodes.forEach((node, id) => {
          const nodeMinX = node.x - node.width / 2;
          const nodeMaxX = node.x + node.width / 2;
          const nodeMinY = node.y - node.height / 2;
          const nodeMaxY = node.y + node.height / 2;

          const intersects = !(nodeMaxX < minX || nodeMinX > minX + width || nodeMaxY < minY || nodeMinY > minY + height);
          if (intersects) {
            newSelected.add(id);
          }
        });

        selectedIds.clear();
        newSelected.forEach(id => selectedIds.add(id));
        if (selectedIds.size > 0 && (!selectedId || !selectedIds.has(selectedId))) {
          selectedId = Array.from(selectedIds)[0];
          const n = graph.nodes.get(selectedId);
          selectedType = n ? n.type : null;
        }
      }
      updateVisualSelection();
    }

    if (isDrawingLink && guideLine) {
      const pt = getSVGPoint(e);
      guideLine.setAttribute("x2", pt.x.toString());
      guideLine.setAttribute("y2", pt.y.toString());
    }

    if (isPanning) {
      panX = e.clientX - panStartX;
      panY = e.clientY - panStartY;
      applyTransform();
    }
  });

  // Global mouse up Listener to finalize drags and links
  window.addEventListener("mouseup", (e: MouseEvent) => {
    if (isDragging && draggedNodes.length > 0) {
      isDragging = false;
      for (const dn of draggedNodes) {
        dn.group.removeAttribute("transform");
      }
      
      if (Math.abs(currentDx) > 1 || Math.abs(currentDy) > 1) {
        recordState();

        if (diagramKind === "logical") {
          const logicalAst = parsedAST as LogicalAST;
          for (const dn of draggedNodes) {
            const finalX = snapVal(dn.initialX + currentDx);
            const finalY = snapVal(dn.initialY + currentDy);
            const tbl = logicalAst.tables.find((tb) => tb.id === dn.id);
            if (tbl) tbl.pos = { x: finalX, y: finalY };
            const vw = (logicalAst.views || []).find((v) => v.id === dn.id);
            if (vw) vw.pos = { x: finalX, y: finalY };
            const nt = (logicalAst.notes || []).find((n) => n.id === dn.id);
            if (nt) nt.pos = { x: finalX, y: finalY };
          }
          serializeAndSync();
          draggedNodes = [];
          dragLogicalBaseGraph = null;
          return;
        }
        
        // Track moved parents to avoid double-offsetting child attributes
        const movedParentIds = new Set(draggedNodes.map(n => n.id));
        const currentGraph = layoutDiagram(parsedAST);

        for (const dn of draggedNodes) {
          const finalX = snapVal(dn.initialX + currentDx);
          const finalY = snapVal(dn.initialY + currentDy);

          // Update position in AST
          const ent = parsedAST.entities.find((n: any) => n.id === dn.id);
          if (ent) ent.pos = { x: finalX, y: finalY };

          const rel = parsedAST.relationships.find((n: any) => n.id === dn.id);
          if (rel) rel.pos = { x: finalX, y: finalY };

          const spec = parsedAST.specializations.find((n: any) => n.id === dn.id);
          if (spec) spec.pos = { x: finalX, y: finalY };

          const nt = (parsedAST.notes || []).find((n: DiagramNote) => n.id === dn.id);
          if (nt) nt.pos = { x: finalX, y: finalY };

          // Handle attribute dragging
          if (dn.type === "attribute") {
            const attrInfo = findAttributeByNodeId(dn.id);
            if (attrInfo) {
              const { attr, parentNodeId } = attrInfo;
              if (dn.isSatellite) {
                // If the attribute was dragged as a satellite of its parent:
                if (attr.pos) {
                  attr.pos = {
                    x: Math.round(dn.initialX + currentDx),
                    y: Math.round(dn.initialY + currentDy)
                  };
                }
                // If relative offset or dynamic placement, parent moved, so relative offset remains unchanged
              } else {
                // Attribute was directly dragged
                if (attr.pos) {
                  attr.pos = { x: finalX, y: finalY };
                } else if (!movedParentIds.has(parentNodeId)) {
                  const parentNode = currentGraph.nodes.get(parentNodeId);
                  const pX = parentNode ? parentNode.x : 0;
                  const pY = parentNode ? parentNode.y : 0;
                  attr.offset = [
                    Math.round(finalX - pX),
                    Math.round(finalY - pY)
                  ];
                }
              }
            }
          }
        }

        serializeAndSync();
      }
      draggedNodes = [];
    }

    if (isMarquee && marqueeRectEl) {
      marqueeRectEl.remove();
      marqueeRectEl = null;
      isMarquee = false;
      renderInspector();
    }

    if (isDrawingLink && guideLine) {
      guideLine.remove();
      guideLine = null;
      isDrawingLink = false;

      const targetEl = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
      const targetGroup = targetEl ? targetEl.closest(".node-group") : null;
      
      if (targetGroup) {
        const targetId = targetGroup.getAttribute("data-id") || "";
        
        // View lineage: a table is always the source, whatever the drag direction
        let viewLink: { from: string; to: string } | null = null;
        if (targetId && targetId !== linkSourceId && diagramKind === "logical") {
          const sourceType = logicalNodeType(linkSourceId);
          const targetType = logicalNodeType(targetId);
          if (sourceType !== "note" && targetType !== "note" && (sourceType === "view" || targetType === "view")) {
            viewLink =
              targetType === "view"
                ? { from: linkSourceId, to: targetId }
                : { from: targetId, to: linkSourceId };
          }
        }

        if (viewLink) {
          const logicalAst = parsedAST as LogicalAST;
          if (canLinkViewDependency(logicalAst, viewLink.from, viewLink.to)) {
            recordState();
            const deps = logicalAst.viewDependencies || (logicalAst.viewDependencies = []);
            const newDepId = `vdep_${deps.length + 1}`;
            deps.push({ id: newDepId, ...viewLink });
            selectedIds.clear();
            selectedId = null;
            selectedType = null;
            selectedRelationId = null;
            selectedNoteLinkId = null;
            selectedViewDepId = newDepId;
            serializeAndSync();
          }
        } else if (targetId && targetId !== linkSourceId) {
          recordState();
          if (diagramKind === "logical") {
            const logicalAst = parsedAST as LogicalAST;
            const sourceIsNote = (logicalAst.notes || []).some((n) => n.id === linkSourceId);
            const targetIsNote = (logicalAst.notes || []).some((n) => n.id === targetId);

            if (sourceIsNote || targetIsNote) {
              // Dotted annotation link (no FK column created)
              if (!logicalAst.noteLinks) logicalAst.noteLinks = [];
              const alreadyLinked = logicalAst.noteLinks.some(
                (l) =>
                  (l.from === linkSourceId && l.to === targetId) ||
                  (l.from === targetId && l.to === linkSourceId)
              );
              if (!alreadyLinked) {
                const newLinkId = `nlink_${logicalAst.noteLinks.length + 1}`;
                logicalAst.noteLinks.push({
                  id: newLinkId,
                  from: linkSourceId,
                  to: targetId
                });
                selectedIds.clear();
                selectedId = null;
                selectedType = null;
                selectedRelationId = null;
                selectedViewDepId = null;
                selectedNoteLinkId = newLinkId;
              }
              serializeAndSync();
            } else {
              const sourceTable = logicalAst.tables.find((tb) => tb.id === linkSourceId);
              const targetTable = logicalAst.tables.find((tb) => tb.id === targetId);

              if (sourceTable && targetTable) {
                // Automatically create FK column on target table based on source table's PK
                const sourcePk = sourceTable.columns.find((c) => c.isPk);
                const isPt = getLanguage() === "pt-br";
                const sourceSlug = sourceTable.id.toLowerCase().replace(/\s+/g, "_");
                const fkColName =
                  sourcePk && sourcePk.name.toLowerCase() !== "id"
                    ? sourcePk.name
                    : isPt
                      ? `id_${sourceSlug}`
                      : `${sourceSlug}_id`;
                const fkColType = sourcePk?.dataType || "int";

                const alreadyHasFk = targetTable.columns.some(
                  (c) => c.name.toLowerCase() === fkColName.toLowerCase()
                );
                if (!alreadyHasFk) {
                  targetTable.columns.push({
                    name: fkColName,
                    dataType: fkColType,
                    isPk: false,
                    isFk: true,
                    isNotNull: false,
                    isUnique: false,
                    references: { table: sourceTable.id, column: sourcePk?.name }
                  });
                }

                const newRelId = `rel_${logicalAst.relations.length + 1}`;
                logicalAst.relations.push({
                  id: newRelId,
                  from: linkSourceId,
                  to: targetId,
                  fromCard: "1",
                  toCard: "0..N",
                  identifying: false,
                  label: null,
                  style: null
                });

                selectedIds.clear();
                selectedId = null;
                selectedType = null;
                selectedNoteLinkId = null;
                selectedRelationId = newRelId;
                selectedViewDepId = null;
              }
              serializeAndSync();
            }
          } else {
            // Append connection link
            const relIds = new Set((parsedAST.relationships || []).map((r: any) => r.id));
            const noteIds = new Set((parsedAST.notes || []).map((n: any) => n.id));
            const isNoteConn = noteIds.has(linkSourceId) || noteIds.has(targetId);
            const relId = !isNoteConn
              ? relIds.has(linkSourceId)
                ? linkSourceId
                : relIds.has(targetId)
                  ? targetId
                  : null
              : null;

            let initialCard: string | null = null;
            if (relId && isHeuserNotation(parsedAST.config?.notation)) {
              const existingRelConns = (parsedAST.connections || []).filter(
                (c: any) =>
                  !noteIds.has(c.from) &&
                  !noteIds.has(c.to) &&
                  (c.from === relId || c.to === relId)
              ).length;
              initialCard = existingRelConns === 0 ? "(1,1)" : "(0,N)";
            }

            parsedAST.connections.push({
              from: linkSourceId,
              to: targetId,
              cardinality: initialCard,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            });
            serializeAndSync();
          }
        }
      }
    }

    if (isPanning) {
      isPanning = false;
      preview.parentElement?.classList.remove("is-panning");
      if (activeTool === "pan" || isSpacePressed) {
        preview.style.cursor = "grab";
      } else {
        preview.style.cursor = "default";
      }
    }
  });

  // 4. Render Properties Inspector
  function applyI18n() {
    const t = getTranslation();
    const lang = getLanguage();

    if (langSelect) langSelect.value = lang;

    // Header
    const lblLang = document.getElementById("lbl-lang-select");
    if (lblLang) lblLang.textContent = t.header.langLabel;

    const lblTheme = document.getElementById("lbl-theme-select");
    if (lblTheme) lblTheme.textContent = t.header.themeLabel;

    const optDefault = document.getElementById("opt-theme-default");
    if (optDefault) optDefault.textContent = t.header.themeDefault;
    const optDark = document.getElementById("opt-theme-dark");
    if (optDark) optDark.textContent = t.header.themeDark;
    const optForest = document.getElementById("opt-theme-forest");
    if (optForest) optForest.textContent = t.header.themeForest;
    const optNeutral = document.getElementById("opt-theme-neutral");
    if (optNeutral) optNeutral.textContent = t.header.themeNeutral;

    const lblSpacing = document.getElementById("lbl-spacing-select");
    if (lblSpacing) lblSpacing.textContent = t.header.spacingLabel;
    const optSpManual = document.getElementById("opt-spacing-manual");
    if (optSpManual) optSpManual.textContent = (t.header as any).spacingManual || "Manual (Padrão)";
    const optSpDefault = document.getElementById("opt-spacing-default");
    if (optSpDefault) optSpDefault.textContent = t.header.spacingDefault;
    const optSpZigzag = document.getElementById("opt-spacing-zigzag");
    if (optSpZigzag) optSpZigzag.textContent = t.header.spacingZigzag;
    const optSpClassic = document.getElementById("opt-spacing-classic");
    if (optSpClassic) optSpClassic.textContent = t.header.spacingClassic;

    const lblBtnNew = document.getElementById("lbl-btn-new");
    if (lblBtnNew) lblBtnNew.textContent = (t.header as any).newDiagram || "Novo Conceitual";
    if (btnNew) btnNew.title = (t.header as any).newDiagramTitle || "Novo Diagrama Conceitual";

    const lblBtnNewLogical = document.getElementById("lbl-btn-new-logical");
    if (lblBtnNewLogical) lblBtnNewLogical.textContent = (t.header as any).newLogical || "Novo Lógico";
    if (btnNewLogical) btnNewLogical.title = (t.header as any).newLogicalTitle || "Novo Diagrama Lógico";

    const lblLogicalNotation = document.getElementById("lbl-logical-notation");
    if (lblLogicalNotation) lblLogicalNotation.textContent = (t.header as any).logicalNotationLabel || "Notação Lógica:";
    const optNotBoth = document.getElementById("opt-notation-both");
    if (optNotBoth) optNotBoth.textContent = (t.header as any).notationBoth || "Ambos (Pé-de-Galinha + (0,n))";
    const optNotCrows = document.getElementById("opt-notation-crowsfoot");
    if (optNotCrows) optNotCrows.textContent = (t.header as any).notationCrowsfoot || "Pé-de-Galinha (Crow's Foot)";
    const optNotNum = document.getElementById("opt-notation-numeric");
    if (optNotNum) optNotNum.textContent = (t.header as any).notationNumeric || "Numérica (1,1) / (0,n)";

    const lblBtnConvertLogical = document.getElementById("lbl-btn-convert-logical");
    if (lblBtnConvertLogical) lblBtnConvertLogical.textContent = (t.header as any).generateLogical || "Gerar Lógico";
    if (btnConvertLogical) btnConvertLogical.title = (t.header as any).generateLogicalTitle || "Converter para Modelo Lógico";

    const cT = (t as any).convertModal;
    if (cT) {
      const cTitle = document.getElementById("convert-modal-title");
      if (cTitle) cTitle.textContent = cT.title;
      const cSub = document.getElementById("convert-modal-subtitle");
      if (cSub) cSub.textContent = cT.subtitle;
      const cSpecLbl = document.getElementById("lbl-convert-spec-strategy");
      if (cSpecLbl) cSpecLbl.textContent = cT.specStrategyLabel;
      const cOptSuper = document.getElementById("opt-spec-super-sub");
      if (cOptSuper) cOptSuper.textContent = cT.specSuperAndSub;
      const cOptSingle = document.getElementById("opt-spec-single");
      if (cOptSingle) cOptSingle.textContent = cT.specSingleTable;
      const cOptPerSub = document.getElementById("opt-spec-per-sub");
      if (cOptPerSub) cOptPerSub.textContent = cT.specTablePerSub;
      const cDerLbl = document.getElementById("lbl-convert-derived");
      if (cDerLbl) cDerLbl.textContent = cT.includeDerivedLabel;
      const cDerHint = document.getElementById("lbl-convert-derived-hint");
      if (cDerHint) cDerHint.textContent = cT.includeDerivedHint;
      const cPrevTitle = document.getElementById("lbl-convert-preview-title");
      if (cPrevTitle) cPrevTitle.textContent = cT.previewTitle;
      const cStatT = document.getElementById("lbl-stat-tables");
      if (cStatT) cStatT.textContent = cT.statTables;
      const cStatA = document.getElementById("lbl-stat-assoc");
      if (cStatA) cStatA.textContent = cT.statAssoc;
      const cStatM = document.getElementById("lbl-stat-multi");
      if (cStatM) cStatM.textContent = cT.statMulti;
      const cStatR = document.getElementById("lbl-stat-rels");
      if (cStatR) cStatR.textContent = cT.statRelations;
      const cUndoHint = document.getElementById("lbl-convert-undo-hint");
      if (cUndoHint) cUndoHint.textContent = cT.undoHint;
      if (convertBtnCancel) convertBtnCancel.textContent = cT.btnCancel;
      if (convertBtnConfirm) convertBtnConfirm.textContent = cT.btnConfirm;
    }

    const lblBtnExportSql = document.getElementById("lbl-btn-export-sql");
    if (lblBtnExportSql) lblBtnExportSql.textContent = (t.header as any).exportSql || "Exportar SQL";
    if (btnExportSql) btnExportSql.title = (t.header as any).exportSqlTitle || "Exportar SQL DDL";
    const lblMenuExportSql = document.getElementById("lbl-menu-export-sql");
    if (lblMenuExportSql) lblMenuExportSql.textContent = (t.header as any).exportSql || "Exportar SQL";
    if (btnMenuExportSql) btnMenuExportSql.title = (t.header as any).exportSqlTitle || "Exportar SQL DDL";

    const sT = (t as any).sqlModal;
    if (sT) {
      const sTitle = document.getElementById("sql-modal-title");
      if (sTitle) sTitle.textContent = sT.title;
      const sSub = document.getElementById("sql-modal-subtitle");
      if (sSub) sSub.textContent = sT.subtitle;
      const sDialLbl = document.getElementById("lbl-sql-dialect");
      if (sDialLbl) sDialLbl.textContent = sT.dialectLabel;
      const sOdLbl = document.getElementById("lbl-sql-ondelete");
      if (sOdLbl) sOdLbl.textContent = sT.onDeleteLabel;
      const sOdNone = document.getElementById("opt-ondelete-none");
      if (sOdNone) sOdNone.textContent = sT.onDeleteNone;
      const sIneLbl = document.getElementById("lbl-sql-ifnotexists");
      if (sIneLbl) sIneLbl.textContent = sT.ifNotExistsLabel;
      const sDropLbl = document.getElementById("lbl-sql-drop");
      if (sDropLbl) sDropLbl.textContent = sT.dropTablesLabel;
      const sCopyLbl = document.getElementById("lbl-sql-btn-copy");
      if (sCopyLbl) sCopyLbl.textContent = sT.btnCopy;
      const sDownLbl = document.getElementById("lbl-sql-btn-download");
      if (sDownLbl) sDownLbl.textContent = sT.btnDownload;
      if (sqlBtnDone) sqlBtnDone.textContent = sT.btnClose;
    }

    const lblBtnCopy = document.getElementById("lbl-btn-copy");
    if (lblBtnCopy) lblBtnCopy.textContent = t.header.copyCode;
    if (btnCopy) btnCopy.title = t.header.copyCode;

    const lblBtnOpenNkm = document.getElementById("lbl-btn-open-nkm");
    if (lblBtnOpenNkm) lblBtnOpenNkm.textContent = (t.header as any).openNkm || "Abrir .nkm";
    if (btnOpenNkm) btnOpenNkm.title = (t.header as any).openNkmTitle || "Abrir arquivo .nkm";

    const lblBtnExportNkm = document.getElementById("lbl-btn-export-nkm");
    if (lblBtnExportNkm) lblBtnExportNkm.textContent = t.header.exportNkm;
    if (btnExportNkm) btnExportNkm.title = t.header.exportNkm;

    const lblExportImg = document.getElementById("lbl-export-img");
    if (lblExportImg) lblExportImg.textContent = (t.header as any).exportImage || "Exportar Imagem";
    if (btnExportImg) btnExportImg.title = (t.header as any).exportImage || "Exportar Imagem";

    const lblExportSvg = document.getElementById("lbl-export-svg");
    if (lblExportSvg) lblExportSvg.textContent = t.header.exportSvg;
    if (btnExportSvg) btnExportSvg.title = t.header.exportSvg;

    const lblExportPng = document.getElementById("lbl-export-png");
    if (lblExportPng) lblExportPng.textContent = (t.header as any).exportPng || "Exportar PNG";
    if (btnExportPng) btnExportPng.title = (t.header as any).exportPng || "Exportar PNG";

    const lblCopyLinkPng = document.getElementById("lbl-copy-link-png");
    if (lblCopyLinkPng) lblCopyLinkPng.textContent = (t.header as any).copyLinkPng || "Copiar link PNG";
    if (btnCopyLinkPng) btnCopyLinkPng.title = (t.header as any).copyLinkPngTitle || "Copiar link PNG";

    const lblCopyLinkSvg = document.getElementById("lbl-copy-link-svg");
    if (lblCopyLinkSvg) lblCopyLinkSvg.textContent = (t.header as any).copyLinkSvg || "Copiar link SVG";
    if (btnCopyLinkSvg) btnCopyLinkSvg.title = (t.header as any).copyLinkSvgTitle || "Copiar link SVG";

    applyConvertViewI18n();

    const lblBtnHelp = document.getElementById("lbl-btn-help");
    if (lblBtnHelp) lblBtnHelp.textContent = (t.header as any).help || "Guia & Exemplos";
    if (btnHelp) btnHelp.title = (t.header as any).helpTitle || "Guia de Conceitos e Exemplos (Chen ER)";

    // Hamburger Menu
    const mT = (t as any).menu;
    if (mT) {
      if (btnMenu) {
        btnMenu.title = mT.buttonTitle;
        btnMenu.setAttribute("aria-label", mT.buttonTitle);
      }
      const menuLblFile = document.getElementById("menu-lbl-file");
      if (menuLblFile) menuLblFile.textContent = mT.fileSection;
      const menuLblExport = document.getElementById("menu-lbl-export");
      if (menuLblExport) menuLblExport.textContent = mT.exportSection;
      const menuLblPref = document.getElementById("menu-lbl-preferences");
      if (menuLblPref) menuLblPref.textContent = mT.preferencesSection;
      const lblGridCol = document.getElementById("lbl-grid-color");
      if (lblGridCol) lblGridCol.textContent = mT.gridColorLabel;
      const btnGridSubtleEl = document.getElementById("btn-grid-subtle");
      if (btnGridSubtleEl) btnGridSubtleEl.textContent = mT.gridPresetSubtle;
      const btnGridDefEl = document.getElementById("btn-grid-default");
      if (btnGridDefEl) btnGridDefEl.textContent = mT.gridPresetDefault;
      const btnGridContrEl = document.getElementById("btn-grid-contrast");
      if (btnGridContrEl) btnGridContrEl.textContent = mT.gridPresetContrast;
      const btnGridResEl = document.getElementById("btn-grid-reset");
      if (btnGridResEl) btnGridResEl.title = mT.gridReset;
      const lblCanvasMode = document.getElementById("lbl-canvas-mode");
      if (lblCanvasMode) lblCanvasMode.textContent = (t.header as any).canvasModeLabel || "Enquadramento:";
      const optModeFree = document.getElementById("opt-mode-free");
      if (optModeFree) optModeFree.textContent = (t.header as any).canvasModeFree || "Livre 1:1 (Padrão)";
      const optModeAutofit = document.getElementById("opt-mode-autofit");
      if (optModeAutofit) optModeAutofit.textContent = (t.header as any).canvasModeAutofit || "Auto-ajustar (Fit)";
      const lblMenuExportSvg = document.getElementById("lbl-menu-export-svg");
      if (lblMenuExportSvg) lblMenuExportSvg.textContent = t.header.exportSvg;
      const lblMenuExportPng = document.getElementById("lbl-menu-export-png");
      if (lblMenuExportPng) lblMenuExportPng.textContent = (t.header as any).exportPng || "Exportar PNG";
      const lblMenuCopyLinkPng = document.getElementById("lbl-menu-copy-link-png");
      if (lblMenuCopyLinkPng) lblMenuCopyLinkPng.textContent = (t.header as any).copyLinkPng || "Copiar link PNG";
      if (btnMenuCopyLinkPng) btnMenuCopyLinkPng.title = (t.header as any).copyLinkPngTitle || "Copiar link PNG";
      const lblMenuCopyLinkSvg = document.getElementById("lbl-menu-copy-link-svg");
      if (lblMenuCopyLinkSvg) lblMenuCopyLinkSvg.textContent = (t.header as any).copyLinkSvg || "Copiar link SVG";
      if (btnMenuCopyLinkSvg) btnMenuCopyLinkSvg.title = (t.header as any).copyLinkSvgTitle || "Copiar link SVG";
      const lblBtnAbout = document.getElementById("lbl-btn-about");
      if (lblBtnAbout) lblBtnAbout.textContent = mT.aboutBtn;
      if (btnAbout) btnAbout.title = mT.aboutTitle;
    }

    // About Modal
    const aT = (t as any).aboutModal;
    if (aT) {
      const aboutTitle = document.getElementById("about-modal-title");
      if (aboutTitle) aboutTitle.textContent = aT.title;
      const aboutSub = document.getElementById("about-modal-subtitle");
      if (aboutSub) aboutSub.textContent = aT.subtitle;
      const aboutVers = document.getElementById("about-version-tag");
      if (aboutVers) aboutVers.textContent = `${aT.versionPrefix || "Versão"} ${APP_VERSION}`;
      if (toolboxVersionBadge) {
        toolboxVersionBadge.textContent = `v${APP_VERSION}`;
        toolboxVersionBadge.title = mT?.aboutTitle || aT.title;
      }
      const aboutDesc = document.getElementById("about-desc-text");
      if (aboutDesc) aboutDesc.textContent = aT.description;
      const f1 = document.getElementById("about-feature-1");
      if (f1) f1.textContent = aT.feature1;
      const f2 = document.getElementById("about-feature-2");
      if (f2) f2.textContent = aT.feature2;
      const f3 = document.getElementById("about-feature-3");
      if (f3) f3.textContent = aT.feature3;
      const f4 = document.getElementById("about-feature-4");
      if (f4) f4.textContent = aT.feature4;
      const aboutGh = document.getElementById("lbl-about-github");
      if (aboutGh) aboutGh.textContent = aT.github;
      const aboutLic = document.getElementById("lbl-about-license");
      if (aboutLic) aboutLic.textContent = aT.license;
      if (aboutBtnDone) aboutBtnDone.textContent = aT.close;
      if (aboutBtnClose) aboutBtnClose.title = (t as any).help?.closeTitle || "Fechar (Esc)";
    }

    // Help & Examples Drawer
    const lblHelpTitle = document.getElementById("lbl-help-title");
    if (lblHelpTitle) lblHelpTitle.textContent = (t as any).help?.title || "Guia & Exemplos";
    const lblHelpSubtitle = document.getElementById("lbl-help-subtitle");
    if (lblHelpSubtitle) lblHelpSubtitle.textContent = (t as any).help?.subtitle || "Aprenda a notação Chen e carregue modelos prontos";
    if (helpSearchInput) helpSearchInput.placeholder = (t as any).help?.searchPlaceholder || "Filtrar por conceito, atributo, relação...";
    if (btnCloseHelp) btnCloseHelp.title = (t as any).help?.closeTitle || "Fechar (Esc)";

    const catChipAll = document.getElementById("cat-chip-all");
    if (catChipAll) catChipAll.textContent = (t as any).help?.allCategories || "Todos";
    const catChipLogical = document.getElementById("cat-chip-logical");
    if (catChipLogical) catChipLogical.textContent = (t as any).help?.catLogical || "Modelo Lógico";
    const catChipEntities = document.getElementById("cat-chip-entities");
    if (catChipEntities) catChipEntities.textContent = (t as any).help?.catEntities || "Entidades & Atributos";
    const catChipRels = document.getElementById("cat-chip-relationships");
    if (catChipRels) catChipRels.textContent = (t as any).help?.catRelationships || "Relacionamentos";
    const catChipPart = document.getElementById("cat-chip-participation");
    if (catChipPart) catChipPart.textContent = (t as any).help?.catParticipation || "Participação";
    const catChipSpec = document.getElementById("cat-chip-specialization");
    if (catChipSpec) catChipSpec.textContent = (t as any).help?.catSpecialization || "Especialização";
    const catChipMini = document.getElementById("cat-chip-miniworlds");
    if (catChipMini) catChipMini.textContent = (t as any).help?.catMiniworlds || "Minimundos";

    // Confirm Replace Modal
    if (modalReplaceTitle) modalReplaceTitle.textContent = (t as any).help?.modalConfirmTitle || "Substituir Diagrama Atual?";
    if (modalReplaceMessage) modalReplaceMessage.textContent = (t as any).help?.modalConfirmMessage || "Você já possui código no editor. Ao carregar este exemplo, o conteúdo atual será substituído pelo novo modelo (você poderá usar Ctrl+Z para desfazer).";
    if (modalLblDontAsk) modalLblDontAsk.textContent = (t as any).help?.modalDontAskAgain || "Não perguntar novamente nesta sessão";
    if (modalBtnConfirm) modalBtnConfirm.textContent = (t as any).help?.modalBtnConfirm || "Substituir";
    if (modalBtnCancel) modalBtnCancel.textContent = (t as any).help?.modalBtnCancel || "Cancelar";
    if (modalBtnClose) modalBtnClose.title = (t as any).help?.closeTitle || "Fechar (Esc)";

    // Welcome Onboarding Modal
    const wT = (t as any).welcome;
    if (wT) {
      if (welcomeModalTitle) welcomeModalTitle.textContent = wT.title;
      if (welcomeModalSubtitle) welcomeModalSubtitle.textContent = wT.subtitle;
      if (welcomeBtnClose) welcomeBtnClose.title = wT.closeTitle;
      if (welcomeCardBlankTitle) welcomeCardBlankTitle.textContent = wT.cardBlankTitle;
      if (welcomeCardBlankDesc) welcomeCardBlankDesc.textContent = wT.cardBlankDesc;
      if (welcomeCardLogicalBlankTitle) welcomeCardLogicalBlankTitle.textContent = wT.cardLogicalBlankTitle;
      if (welcomeCardLogicalBlankDesc) welcomeCardLogicalBlankDesc.textContent = wT.cardLogicalBlankDesc;
      if (welcomeCardEntityTitle) welcomeCardEntityTitle.textContent = wT.cardEntityTitle;
      if (welcomeCardEntityDesc) welcomeCardEntityDesc.textContent = wT.cardEntityDesc;
      if (welcomeCardRelTitle) welcomeCardRelTitle.textContent = wT.cardEntityTitle || wT.cardRelTitle;
      if (welcomeCardRelDesc) welcomeCardRelDesc.textContent = wT.cardRelDesc;
      if (welcomeCardLogicalExampleTitle) welcomeCardLogicalExampleTitle.textContent = wT.cardLogicalExampleTitle;
      if (welcomeCardLogicalExampleDesc) welcomeCardLogicalExampleDesc.textContent = wT.cardLogicalExampleDesc;
      if (welcomeCardMoreTitle) welcomeCardMoreTitle.textContent = wT.cardMoreTitle;
      if (welcomeCardMoreDesc) welcomeCardMoreDesc.textContent = wT.cardMoreDesc;
      if (welcomeLblDontShow) welcomeLblDontShow.textContent = wT.dontShowAgain;
      if (welcomeBtnStart) welcomeBtnStart.textContent = wT.startBtn;
    }

    // Toolbox
    const toolboxTitle = document.getElementById("toolbox-title");
    if (toolboxTitle) toolboxTitle.textContent = t.toolbox.title;

    const toolBtnSelect = document.getElementById("tool-btn-select");
    if (toolBtnSelect) toolBtnSelect.title = t.toolbox.selectTitle;
    const toolLblSelect = document.getElementById("tool-lbl-select");
    if (toolLblSelect) toolLblSelect.textContent = t.toolbox.select;

    const toolBtnPan = document.getElementById("tool-btn-pan");
    if (toolBtnPan) toolBtnPan.title = (t.toolbox as any).panTitle || "Ferramenta de Mover / Pan (H)";
    const toolLblPan = document.getElementById("tool-lbl-pan");
    if (toolLblPan) toolLblPan.textContent = (t.toolbox as any).pan || "Mover";

    const toolBtnEntity = document.getElementById("tool-btn-entity");
    if (toolBtnEntity) toolBtnEntity.title = t.toolbox.entityTitle;
    const toolLblEntity = document.getElementById("tool-lbl-entity");
    if (toolLblEntity) toolLblEntity.textContent = t.toolbox.entity;

    const toolBtnRel = document.getElementById("tool-btn-relationship");
    if (toolBtnRel) toolBtnRel.title = t.toolbox.relTitle;
    const toolLblRel = document.getElementById("tool-lbl-relationship");
    if (toolLblRel) toolLblRel.textContent = t.toolbox.rel;

    const toolBtnSpec = document.getElementById("tool-btn-specialization");
    if (toolBtnSpec) toolBtnSpec.title = t.toolbox.specTitle;
    const toolLblSpec = document.getElementById("tool-lbl-specialization");
    if (toolLblSpec) toolLblSpec.textContent = t.toolbox.spec;

    const toolBtnAttr = document.getElementById("tool-btn-attribute");
    if (toolBtnAttr) toolBtnAttr.title = t.toolbox.attrTitle;
    const toolLblAttr = document.getElementById("tool-lbl-attribute");
    if (toolLblAttr) toolLblAttr.textContent = t.toolbox.attr;

    const toolBtnTable = document.getElementById("tool-btn-table");
    if (toolBtnTable) toolBtnTable.title = (t.toolbox as any).tableTitle || "Adicionar Tabela";
    const toolLblTable = document.getElementById("tool-lbl-table");
    if (toolLblTable) toolLblTable.textContent = (t.toolbox as any).table || "Tabela";

    const toolBtnView = document.getElementById("tool-btn-view");
    if (toolBtnView) toolBtnView.title = (t.toolbox as any).viewTitle;
    const toolLblView = document.getElementById("tool-lbl-view");
    if (toolLblView) toolLblView.textContent = (t.toolbox as any).view;

    const toolBtnNote = document.getElementById("tool-btn-note");
    if (toolBtnNote) toolBtnNote.title = (t.toolbox as any).noteTitle || "Adicionar Nota / Anotação";
    const toolLblNote = document.getElementById("tool-lbl-note");
    if (toolLblNote) toolLblNote.textContent = (t.toolbox as any).note || "Nota";

    syncDiagramModeUI();

    // Editor
    const editorTitle = document.getElementById("editor-title");
    if (editorTitle) editorTitle.textContent = t.editor.title;
    syncModelNameUI();

    // Visualizer actions
    const visualizerTitle = document.getElementById("visualizer-title");
    if (visualizerTitle) visualizerTitle.textContent = t.visualizer.title;
    if (btnUndo) btnUndo.title = t.visualizer.undoTitle;
    if (btnRedo) btnRedo.title = t.visualizer.redoTitle;
    if (btnZoomOut) btnZoomOut.title = t.visualizer.zoomOutTitle;
    if (btnZoomIn) btnZoomIn.title = t.visualizer.zoomInTitle;
    if (btnZoomReset) {
      btnZoomReset.textContent = formatZoomPercent(currentZoom);
      btnZoomReset.title = (t.visualizer as any).zoomResetTitle || `${t.visualizer.zoomReset} (100%)`;
    }
    if (btnAlignH) {
      btnAlignH.textContent = t.visualizer.alignH;
      btnAlignH.title = t.visualizer.alignHTitle;
    }
    if (btnAlignV) {
      btnAlignV.textContent = t.visualizer.alignV;
      btnAlignV.title = t.visualizer.alignVTitle;
    }
    const lblSnap = document.getElementById("lbl-snap");
    if (lblSnap) lblSnap.textContent = t.visualizer.snap;
    updateToggleEditorButton();

    // Inspector
    const inspectorTitle = document.getElementById("inspector-title");
    if (inspectorTitle) inspectorTitle.textContent = t.inspector.title;
    const inspectorEmptyState = document.getElementById("inspector-empty-state");
    if (inspectorEmptyState) inspectorEmptyState.textContent = t.inspector.emptyState;

    renderInspector();
    renderHelpItems();
  }

  function hasElementSelection(): boolean {
    return Boolean(selectedId || selectedEdge || selectedRelationId || selectedNoteLinkId || selectedViewDepId);
  }

  function setSqlDialect(nextDialect: SqlDialect, persistToAst = true) {
    sqlDialect = nextDialect;
    localStorage.setItem(STORAGE_KEY_SQL_DIALECT, nextDialect);
    if (sqlDialectSelect) {
      sqlDialectSelect.value = nextDialect;
    }
    if (persistToAst && diagramKind === "logical" && parsedAST) {
      const logicalAst = parsedAST as LogicalAST;
      if (logicalAst.config.dialect !== nextDialect) {
        recordState();
        logicalAst.config.dialect = nextDialect;
        serializeAndSync(false);
        return;
      }
    }
    renderInspector();
  }

  function renderCanvasInspector() {
    const tAll = getTranslation() as any;
    const t = tAll.inspector as any;
    const hT = tAll.header as any;
    const mT = tAll.menu as any;
    const isLogical = diagramKind === "logical";

    // Build diagram summary pills
    const stats: string[] = [];
    if (isLogical && parsedAST) {
      const lAst = parsedAST as LogicalAST;
      stats.push(`${lAst.tables.length} ${t.canvasSummaryTables || "tabelas"}`);
      if ((lAst.views?.length || 0) > 0) {
        stats.push(`${lAst.views!.length} ${t.canvasSummaryViews}`);
      }
      stats.push(`${lAst.relations.length} ${t.canvasSummaryRelations || "relac."}`);
      if ((lAst.notes?.length || 0) > 0) {
        stats.push(`${lAst.notes!.length} ${t.canvasSummaryNotes || "notas"}`);
      }
    } else if (parsedAST) {
      stats.push(`${parsedAST.entities?.length || 0} ${t.canvasSummaryEntities || "entidades"}`);
      stats.push(`${parsedAST.relationships?.length || 0} ${t.canvasSummaryRelations || "relac."}`);
      if ((parsedAST.specializations?.length || 0) > 0) {
        stats.push(`${parsedAST.specializations.length} ${t.canvasSummarySpecs || "espec."}`);
      }
      if ((parsedAST.notes?.length || 0) > 0) {
        stats.push(`${parsedAST.notes.length} ${t.canvasSummaryNotes || "notas"}`);
      }
    }

    const activeDialect: SqlDialect =
      (isLogical && (parsedAST as LogicalAST | null)?.config?.dialect) || sqlDialect;
    const currentTheme = themeSelect?.value || "default";
    const currentSpacing = spacingSelect?.value || "manual";
    const currentSnapChecked = Boolean(chkSnap?.checked);
    const currentSnapVal = selectSnapSize?.value || String(gridSize);
    const currentGridHex = inputGridColor?.value || "#0f1e36";

    const modeBadgeText = isLogical
      ? `🗃️ ${hT.modeLogical || "Lógico"}`
      : `🔷 ${hT.modeConceptual || "Conceitual"}`;

    const statsHtml = stats
      .map((s) => `<span class="canvas-stat-pill">${escapeHtml(s)}</span>`)
      .join("");

    const activeConceptualNotation: CanonicalConceptualNotation = !isLogical
      ? normalizeConceptualNotation(parsedAST?.config?.notation)
      : "chen";

    const modeSpecificHtml = isLogical
      ? `
        <div class="inspector-group">
          <label for="canvas-sql-dialect-select">${t.canvasSqlDialect || "Dialeto SQL"}</label>
          <select id="canvas-sql-dialect-select">
            <option value="postgresql" ${activeDialect === "postgresql" ? "selected" : ""}>PostgreSQL</option>
            <option value="mysql" ${activeDialect === "mysql" ? "selected" : ""}>MySQL</option>
            <option value="sqlite" ${activeDialect === "sqlite" ? "selected" : ""}>SQLite</option>
          </select>
          <p class="inspector-hint">${escapeHtml(t.canvasSqlDialectHint || "Usado ao exportar SQL e nas sugestões de tipos das colunas (troca não destrutiva).")}</p>
        </div>

        <div class="inspector-group">
          <label for="canvas-notation-select">${(hT.logicalNotationLabel || "Notação Lógica:").replace(/:$/, "")}</label>
          <select id="canvas-notation-select">
            <option value="both" ${logicalNotation === "both" ? "selected" : ""}>${escapeHtml(hT.notationBoth || "Ambos (Pé-de-Galinha + (0,n))")}</option>
            <option value="crowsfoot" ${logicalNotation === "crowsfoot" ? "selected" : ""}>${escapeHtml(hT.notationCrowsfoot || "Pé-de-Galinha (Crow's Foot)")}</option>
            <option value="numeric" ${logicalNotation === "numeric" ? "selected" : ""}>${escapeHtml(hT.notationNumeric || "Numérica (1,1) / (0,n)")}</option>
          </select>
        </div>
      `
      : `
        <div class="inspector-group">
          <label for="canvas-conceptual-notation-select">${escapeHtml(t.conceptualNotationLabel || "Escola Conceitual")}</label>
          <select id="canvas-conceptual-notation-select">
            <option value="heuser" ${activeConceptualNotation === "heuser" ? "selected" : ""}>${escapeHtml(t.conceptualNotationHeuser || "Carlos Alberto Heuser (brModelo)")}</option>
            <option value="chen" ${activeConceptualNotation === "chen" ? "selected" : ""}>${escapeHtml(t.conceptualNotationChen || "Peter Chen (Elmasri & Navathe)")}</option>
          </select>
          <p class="inspector-hint">${escapeHtml(t.conceptualNotationHint || "Alternar abre confirmação e converte o diagrama inteiro para evitar híbridos (Ctrl+Z desfaz).")}</p>
        </div>

        <div class="inspector-group">
          <label for="canvas-spacing-select">${(hT.spacingLabel || "Espaçamento de Atributos:").replace(/:$/, "")}</label>
          <select id="canvas-spacing-select">
            <option value="manual" ${currentSpacing === "manual" ? "selected" : ""}>${escapeHtml(hT.spacingManual || "Manual (Padrão)")}</option>
            <option value="default" ${currentSpacing === "default" ? "selected" : ""}>${escapeHtml(hT.spacingDefault || "Dinâmico")}</option>
            <option value="zigzag" ${currentSpacing === "zigzag" ? "selected" : ""}>${escapeHtml(hT.spacingZigzag || "Zigue-zague Alternado")}</option>
            <option value="classic" ${currentSpacing === "classic" ? "selected" : ""}>${escapeHtml(hT.spacingClassic || "Clássico (Legado)")}</option>
          </select>
        </div>
      `;

    const currentModelTitle = getActiveDiagramTitle();

    inspectorContent.innerHTML = `
      <div class="canvas-inspector-header">
        <div class="canvas-inspector-title-row">
          <span class="canvas-inspector-title">${escapeHtml(t.canvasTitle || "Canvas & Diagrama")}</span>
          <span class="dialect-pill">${modeBadgeText}</span>
        </div>
        <div class="canvas-summary-stats">${statsHtml}</div>
      </div>

      <div class="inspector-group">
        <label for="canvas-model-name-input">${escapeHtml(t.canvasModelNameLabel || "Nome do Modelo")}</label>
        <input type="text" id="canvas-model-name-input" value="${escapeAttr(currentModelTitle)}" placeholder="${escapeAttr(t.canvasModelNamePlaceholder || "ex: Sistema de Biblioteca")}" />
        <p class="inspector-hint">${escapeHtml(t.canvasModelNameHint || "Salvo no código (title), desenhado na imagem e usado nos arquivos baixados.")}</p>
      </div>

      ${modeSpecificHtml}

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <label for="canvas-theme-select">${(hT.themeLabel || "Tema:").replace(/:$/, "")}</label>
        <select id="canvas-theme-select">
          <option value="default" ${currentTheme === "default" ? "selected" : ""}>${escapeHtml(hT.themeDefault || "Padrão (Claro)")}</option>
          <option value="dark" ${currentTheme === "dark" ? "selected" : ""}>${escapeHtml(hT.themeDark || "Modo Escuro")}</option>
          <option value="forest" ${currentTheme === "forest" ? "selected" : ""}>${escapeHtml(hT.themeForest || "Verde Floresta")}</option>
          <option value="neutral" ${currentTheme === "neutral" ? "selected" : ""}>${escapeHtml(hT.themeNeutral || "Neutro (P&B)")}</option>
        </select>
      </div>

      <div class="inspector-group">
        <label for="canvas-mode-inspector-select">${(hT.canvasModeLabel || "Enquadramento:").replace(/:$/, "")}</label>
        <select id="canvas-mode-inspector-select">
          <option value="free" ${canvasMode === "free" ? "selected" : ""}>${escapeHtml(hT.canvasModeFree || "Livre 1:1 (Padrão)")}</option>
          <option value="autofit" ${canvasMode === "autofit" ? "selected" : ""}>${escapeHtml(hT.canvasModeAutofit || "Auto-ajustar (Fit)")}</option>
        </select>
      </div>

      <div class="tool-divider" style="margin: 2px 0;"></div>

      <div class="inspector-group">
        <label>${escapeHtml(t.canvasGridSection || "Grade")}</label>
        <div class="canvas-grid-row">
          <label class="inspector-checkbox">
            <input type="checkbox" id="canvas-chk-snap" ${currentSnapChecked ? "checked" : ""} />
            <span>${escapeHtml(t.canvasShowGrid || "Exibir grade")}</span>
          </label>
          <select id="canvas-snap-size" title="${escapeAttr(t.canvasGridSize || "Tamanho")}">
            <option value="5" ${currentSnapVal === "5" ? "selected" : ""}>5px</option>
            <option value="10" ${currentSnapVal === "10" ? "selected" : ""}>10px</option>
            <option value="20" ${currentSnapVal === "20" ? "selected" : ""}>20px</option>
            <option value="40" ${currentSnapVal === "40" ? "selected" : ""}>40px</option>
          </select>
        </div>

        <div class="canvas-grid-row" style="margin-top: 6px;">
          <span style="font-size: 12px; color: var(--color-muted);">${escapeHtml((mT?.gridColorLabel || "Cor da Grade:").replace(/:$/, ""))}</span>
          <div class="grid-color-picker-wrapper">
            <input type="color" id="canvas-grid-color" value="${escapeAttr(currentGridHex)}" />
          </div>
        </div>

        <div class="grid-color-presets" style="margin-top: 4px;">
          <button type="button" class="grid-preset-btn" id="canvas-grid-subtle">${escapeHtml(mT?.gridPresetSubtle || "Sutil")}</button>
          <button type="button" class="grid-preset-btn" id="canvas-grid-default">${escapeHtml(mT?.gridPresetDefault || "Padrão")}</button>
          <button type="button" class="grid-preset-btn" id="canvas-grid-contrast">${escapeHtml(mT?.gridPresetContrast || "Contraste")}</button>
          <button type="button" class="grid-preset-btn grid-preset-reset" id="canvas-grid-reset" title="${escapeAttr(mT?.gridReset || "Padrão do Tema")}">↺</button>
        </div>
      </div>

      <p class="canvas-inspector-tip">${escapeHtml(t.canvasTip || t.emptyState)}</p>
    `;

    // Bind Canvas Inspector controls
    const canvasModelNameInput = document.getElementById("canvas-model-name-input") as HTMLInputElement | null;
    if (canvasModelNameInput) {
      let modelTitleRecorded = false;
      canvasModelNameInput.addEventListener("input", () => {
        if (!parsedAST) return;
        if (!modelTitleRecorded) {
          recordState();
          modelTitleRecorded = true;
        }
        importedFileBaseName = null;
        if (!parsedAST.config) parsedAST.config = {};
        const cleaned = canvasModelNameInput.value.trim();
        if (cleaned) {
          parsedAST.config.title = cleaned;
        } else {
          delete parsedAST.config.title;
        }
        serializeAndSync(true);
      });
      canvasModelNameInput.addEventListener("blur", () => {
        modelTitleRecorded = false;
      });
    }

    (document.getElementById("canvas-sql-dialect-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      setSqlDialect((e.target as HTMLSelectElement).value as SqlDialect, true);
    });

    (document.getElementById("canvas-notation-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value as LogicalNotation;
      if (logicalNotationSelect) {
        logicalNotationSelect.value = val;
        logicalNotationSelect.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-conceptual-notation-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      if (diagramKind !== "conceptual" || !parsedAST) return;
      const target = normalizeConceptualNotation((e.target as HTMLSelectElement).value);
      const current = normalizeConceptualNotation(parsedAST?.config?.notation);
      if (target === current) return;
      openNotationConvertModal(target);
    });

    (document.getElementById("canvas-spacing-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value;
      if (spacingSelect) {
        spacingSelect.value = val;
        spacingSelect.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-theme-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value;
      if (themeSelect) {
        themeSelect.value = val;
        themeSelect.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-mode-inspector-select") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value as "free" | "autofit";
      if (canvasModeSelect) {
        canvasModeSelect.value = val;
        canvasModeSelect.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-chk-snap") as HTMLInputElement | null)?.addEventListener("change", (e) => {
      const checked = (e.target as HTMLInputElement).checked;
      if (chkSnap) {
        chkSnap.checked = checked;
        chkSnap.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-snap-size") as HTMLSelectElement | null)?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value;
      if (selectSnapSize) {
        selectSnapSize.value = val;
        selectSnapSize.dispatchEvent(new Event("change"));
      }
    });

    (document.getElementById("canvas-grid-color") as HTMLInputElement | null)?.addEventListener("input", (e) => {
      applyGridColor((e.target as HTMLInputElement).value);
    });

    document.getElementById("canvas-grid-subtle")?.addEventListener("click", () => btnGridSubtle?.click());
    document.getElementById("canvas-grid-default")?.addEventListener("click", () => btnGridDefault?.click());
    document.getElementById("canvas-grid-contrast")?.addEventListener("click", () => btnGridContrast?.click());
    document.getElementById("canvas-grid-reset")?.addEventListener("click", () => btnGridReset?.click());
  }

  function escapeAttr(str: string): string {
    return str
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function createChildAttribute(parentAttr: Attribute): Attribute {
    const existing = new Set((parentAttr.children || []).map((c) => c.id.toLowerCase()));
    let n = (parentAttr.children?.length || 0) + 1;
    while (existing.has(`sub_${n}`)) n++;
    return {
      id: `sub_${n}`,
      isKey: false,
      isWeakKey: false,
      isMultivalued: false,
      isDerived: false,
      isComposite: false,
      children: [],
      offset: null,
      style: null
    };
  }

  function buildOwnerAttributesSectionHTML(attrs: Attribute[], allowKeys: boolean, t: any): string {
    const attributesHTML = attrs
      .map((a: Attribute, idx: number) => {
        const subAttrsHTML = a.isComposite
          ? `
            <div class="composite-subattrs-box">
              <span class="composite-subattrs-label">${escapeHtml(t.subAttributes || "Sub-atributos")} (${a.children?.length || 0})</span>
              ${(a.children || [])
                .map(
                  (child, cIdx) => `
                <div class="composite-subattr-row">
                  <input type="text" class="subattr-name-input" data-attr-idx="${idx}" data-child-idx="${cIdx}" value="${escapeAttr(child.id)}" placeholder="${escapeAttr(t.subAttrPlaceholder || "ex: rua, cidade")}" />
                  <button type="button" class="btn btn-sm btn-delete-subattr" data-attr-idx="${idx}" data-child-idx="${cIdx}" style="color: var(--error); border-color: rgba(239,68,68,0.3); background: rgba(239,68,68,0.05);">✕</button>
                </div>`
                )
                .join("")}
              <button type="button" class="btn btn-sm btn-add-subattr" data-attr-idx="${idx}" style="width: 100%;">${escapeHtml(t.addSubAttribute || "+ Sub-atributo")}</button>
            </div>
          `
          : "";

        return `
          <div class="inspector-group" style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 8px; background: rgba(255,255,255,0.01);">
            <div class="inspector-row">
              <input type="text" class="attr-name-input" data-index="${idx}" value="${escapeAttr(a.id)}" style="flex: 1;" />
              <button type="button" class="btn btn-sm btn-delete-attr" data-index="${idx}" style="color: var(--error); border-color: rgba(239,68,68,0.3); background: rgba(239,68,68,0.05);">✕</button>
            </div>
            ${
              allowKeys
                ? `
            <label class="inspector-checkbox">
              <input type="checkbox" class="attr-key-checkbox" data-index="${idx}" ${a.isKey ? "checked" : ""} /> ${t.primaryKey}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" class="attr-weak-checkbox" data-index="${idx}" ${a.isWeakKey ? "checked" : ""} /> ${t.partialKey}
            </label>`
                : ""
            }
            <label class="inspector-checkbox">
              <input type="checkbox" class="attr-multi-checkbox" data-index="${idx}" ${a.isMultivalued ? "checked" : ""} /> ${t.multivalued}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" class="attr-derived-checkbox" data-index="${idx}" ${a.isDerived ? "checked" : ""} /> ${t.derived}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" class="attr-composite-checkbox" data-index="${idx}" ${a.isComposite ? "checked" : ""} /> ${t.composite || "Composto (⑂)"}
            </label>
            ${subAttrsHTML}
          </div>
        `;
      })
      .join("");

    return `
      <div class="inspector-group">
        <label>${t.attributes} (${attrs.length})</label>
        <div id="inspector-attrs" style="max-height: 280px; overflow-y: auto; margin-bottom: 8px;">
          ${attributesHTML || `<p style="font-size: 12px; color: var(--color-muted); text-align: center; margin: 10px 0;">${t.noAttributes}</p>`}
        </div>
        <button type="button" id="btn-add-attr-panel" class="btn btn-sm btn-primary">${t.addAttribute}</button>
      </div>
    `;
  }

  function bindOwnerAttributesSectionEvents(getLiveOwner: () => any) {
    document.getElementById("btn-add-attr-panel")?.addEventListener("click", () => {
      const liveOwner = getLiveOwner();
      if (!liveOwner) return;
      recordState();
      const uniqueNum = Date.now().toString().slice(-3);
      const initialOffset = computeInitialAttributeOffset(liveOwner, parsedAST);
      liveOwner.attributes.push({
        id: `attr_${uniqueNum}`,
        isKey: false,
        isWeakKey: false,
        isMultivalued: false,
        isDerived: false,
        isComposite: false,
        children: [],
        offset: initialOffset,
        style: null
      });
      serializeAndSync();
    });

    inspectorContent.querySelectorAll(".attr-name-input").forEach((input) => {
      let attrNameRecorded = false;
      input.addEventListener("input", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const newName = (e.target as HTMLInputElement).value.trim();
        if (newName && liveOwner.attributes[idx] && liveOwner.attributes[idx].id !== newName) {
          if (!attrNameRecorded) {
            recordState();
            attrNameRecorded = true;
          }
          liveOwner.attributes[idx].id = newName;
          serializeAndSync(true);
        }
      });
      input.addEventListener("blur", () => {
        attrNameRecorded = false;
      });
    });

    inspectorContent.querySelectorAll(".attr-key-checkbox").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const target = liveOwner.attributes[idx];
        if (!target) return;
        recordState();
        target.isKey = (e.target as HTMLInputElement).checked;
        if (target.isKey) {
          target.isWeakKey = false;
          target.isMultivalued = false;
          target.isDerived = false;
          target.isComposite = false;
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".attr-weak-checkbox").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const target = liveOwner.attributes[idx];
        if (!target) return;
        recordState();
        target.isWeakKey = (e.target as HTMLInputElement).checked;
        if (target.isWeakKey) {
          target.isKey = false;
          target.isMultivalued = false;
          target.isDerived = false;
          target.isComposite = false;
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".attr-multi-checkbox").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const target = liveOwner.attributes[idx];
        if (!target) return;
        recordState();
        target.isMultivalued = (e.target as HTMLInputElement).checked;
        if (target.isMultivalued) {
          target.isKey = false;
          target.isWeakKey = false;
          target.isDerived = false;
          target.isComposite = false;
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".attr-derived-checkbox").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const target = liveOwner.attributes[idx];
        if (!target) return;
        recordState();
        target.isDerived = (e.target as HTMLInputElement).checked;
        if (target.isDerived) {
          target.isKey = false;
          target.isWeakKey = false;
          target.isMultivalued = false;
          target.isComposite = false;
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".attr-composite-checkbox").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const idx = parseInt((e.target as HTMLInputElement).getAttribute("data-index") || "0");
        const target = liveOwner.attributes[idx];
        if (!target) return;
        recordState();
        target.isComposite = (e.target as HTMLInputElement).checked;
        if (target.isComposite) {
          target.isKey = false;
          target.isWeakKey = false;
          target.isMultivalued = false;
          target.isDerived = false;
          if (!target.children || target.children.length === 0) {
            target.children = [createChildAttribute(target)];
          }
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".subattr-name-input").forEach((input) => {
      let subRecorded = false;
      input.addEventListener("input", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const el = e.target as HTMLInputElement;
        const attrIdx = parseInt(el.getAttribute("data-attr-idx") || "0");
        const childIdx = parseInt(el.getAttribute("data-child-idx") || "0");
        const child = liveOwner.attributes[attrIdx]?.children?.[childIdx];
        const newName = el.value.trim();
        if (child && newName && child.id !== newName) {
          if (!subRecorded) {
            recordState();
            subRecorded = true;
          }
          child.id = newName;
          serializeAndSync(true);
        }
      });
      input.addEventListener("blur", () => {
        subRecorded = false;
      });
    });

    inspectorContent.querySelectorAll(".btn-add-subattr").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const attrIdx = parseInt((e.target as HTMLButtonElement).getAttribute("data-attr-idx") || "0");
        const target = liveOwner.attributes[attrIdx];
        if (!target) return;
        recordState();
        target.isComposite = true;
        if (!target.children) target.children = [];
        target.children.push(createChildAttribute(target));
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".btn-delete-subattr").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        const el = e.target as HTMLButtonElement;
        const attrIdx = parseInt(el.getAttribute("data-attr-idx") || "0");
        const childIdx = parseInt(el.getAttribute("data-child-idx") || "0");
        const target = liveOwner.attributes[attrIdx];
        if (!target || !target.children) return;
        recordState();
        target.children.splice(childIdx, 1);
        if (target.children.length === 0) {
          target.isComposite = false;
        }
        serializeAndSync();
      });
    });

    inspectorContent.querySelectorAll(".btn-delete-attr").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const liveOwner = getLiveOwner();
        if (!liveOwner) return;
        recordState();
        const idx = parseInt((e.target as HTMLButtonElement).getAttribute("data-index") || "0");
        liveOwner.attributes.splice(idx, 1);
        serializeAndSync();
      });
    });
  }

  function renderInspector() {
    inspectorContent.innerHTML = "";
    const t = getTranslation().inspector as any;

    // Shared Inspector for Sticky Notes (works identically in Conceptual & Logical modes)
    if (selectedId && selectedType === "note" && parsedAST) {
      const currentNoteId = selectedId;
      const getLiveNote = (): DiagramNote | undefined =>
        ((parsedAST?.notes || []) as DiagramNote[]).find((n) => n.id === currentNoteId);
      const note = getLiveNote();
      if (!note) {
        inspectorContent.innerHTML = `<p class="empty-state">${t.emptyState}</p>`;
        return;
      }

      const currentFill = note.style?.fill || DEFAULT_NOTE_FILL;
      const noteSwatches = [
        { hex: "#fef9c3", label: "Amarelo Claro" },
        { hex: "#dbeafe", label: "Azul Claro" },
        { hex: "#dcfce7", label: "Verde Menta" },
        { hex: "#fce7f3", label: "Rosa Claro" },
        { hex: "#ede9fe", label: "Lavanda" }
      ];

      const swatchesHtml = noteSwatches
        .map(
          (sw) =>
            `<button type="button" class="note-swatch-btn ${currentFill.toLowerCase() === sw.hex ? "active" : ""}" data-color="${sw.hex}" style="background-color: ${sw.hex};" title="${sw.label}"></button>`
        )
        .join("");

      inspectorContent.innerHTML = `
        <div class="inspector-group">
          <label for="note-text-input">${t.noteText || "Texto da Anotação"}</label>
          <textarea id="note-text-input" rows="5" placeholder="${escapeHtml(t.noteTextPlaceholder || "Escreva sua anotação aqui...")}">${escapeHtml(note.text)}</textarea>
        </div>

        <div class="inspector-group">
          <label for="note-fill-input">${t.noteBgColor || "Cor de Fundo"}</label>
          <div class="note-color-row">
            <input type="color" id="note-fill-input" value="${escapeHtml(currentFill)}" />
            <div class="note-swatches">${swatchesHtml}</div>
          </div>
        </div>

        <div class="tool-divider" style="margin: 2px 0;"></div>

        <button type="button" class="btn btn-sm btn-danger-outline" id="btn-delete-note" style="width: 100%;">${t.deleteNote || "Excluir Nota"}</button>
      `;

      const txtInput = document.getElementById("note-text-input") as HTMLTextAreaElement;
      let noteTextRecorded = false;
      txtInput?.addEventListener("input", () => {
        const liveNote = getLiveNote();
        if (!liveNote) return;
        if (!noteTextRecorded) {
          recordState();
          noteTextRecorded = true;
        }
        liveNote.text = txtInput.value;
        serializeAndSync(true);
      });
      txtInput?.addEventListener("blur", () => {
        noteTextRecorded = false;
      });

      const fillInput = document.getElementById("note-fill-input") as HTMLInputElement;
      const applyNoteFill = (hex: string, refreshInspector: boolean) => {
        const liveNote = getLiveNote();
        if (!liveNote) return;
        recordState();
        liveNote.style = { ...(liveNote.style || {}), fill: hex };
        if (fillInput) fillInput.value = hex;
        serializeAndSync(!refreshInspector);
      };

      fillInput?.addEventListener("input", () => {
        applyNoteFill(fillInput.value, false);
      });

      inspectorContent.querySelectorAll(".note-swatch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hex = (btn as HTMLElement).dataset.color;
          if (hex) applyNoteFill(hex, true);
        });
      });

      document.getElementById("btn-delete-note")?.addEventListener("click", () => {
        if (!parsedAST?.notes) return;
        recordState();
        parsedAST.notes = (parsedAST.notes as DiagramNote[]).filter((n) => n.id !== currentNoteId);
        if (diagramKind === "logical") {
          const lAst = parsedAST as LogicalAST;
          if (lAst.noteLinks) {
            lAst.noteLinks = lAst.noteLinks.filter((l) => l.from !== currentNoteId && l.to !== currentNoteId);
          }
        } else if (parsedAST.connections) {
          parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== currentNoteId && c.to !== currentNoteId);
        }
        clearSelection();
        serializeAndSync(false);
      });

      return;
    }

    // Shared Inspector for Dotted Note Links (both Logical & Conceptual)
    if (diagramKind === "logical" && selectedNoteLinkId && parsedAST) {
      const lAst = parsedAST as LogicalAST;
      const link = (lAst.noteLinks || []).find((l) => l.id === selectedNoteLinkId);
      if (link) {
        const currentLinkId = link.id;
        inspectorContent.innerHTML = `
          <div class="logical-rel-header">
            <span class="logical-rel-pill">${escapeHtml(link.from)}</span>
            <span class="logical-rel-arrow">⋯</span>
            <span class="logical-rel-pill">${escapeHtml(link.to)}</span>
          </div>
          <button type="button" class="btn btn-sm btn-danger-outline" id="btn-delete-note-link" style="width: 100%;">${t.deleteLink || "Excluir Conexão"}</button>
        `;
        document.getElementById("btn-delete-note-link")?.addEventListener("click", () => {
          recordState();
          const liveAst = parsedAST as LogicalAST;
          liveAst.noteLinks = (liveAst.noteLinks || []).filter((l) => l.id !== currentLinkId);
          clearSelection();
          serializeAndSync(false);
        });
        return;
      }
    }

    if (diagramKind === "conceptual" && selectedEdge && parsedAST) {
      const noteIds = new Set(((parsedAST.notes || []) as DiagramNote[]).map((n) => n.id));
      if (noteIds.has(selectedEdge.from) || noteIds.has(selectedEdge.to)) {
        const fromId = selectedEdge.from;
        const toId = selectedEdge.to;
        inspectorContent.innerHTML = `
          <div class="logical-rel-header">
            <span class="logical-rel-pill">${escapeHtml(fromId)}</span>
            <span class="logical-rel-arrow">⋯</span>
            <span class="logical-rel-pill">${escapeHtml(toId)}</span>
          </div>
          <button type="button" class="btn btn-sm btn-danger-outline" id="btn-delete-note-link" style="width: 100%;">${t.deleteLink || "Excluir Conexão"}</button>
        `;
        document.getElementById("btn-delete-note-link")?.addEventListener("click", () => {
          recordState();
          parsedAST.connections = parsedAST.connections.filter(
            (c: any) => !(c.from === fromId && c.to === toId)
          );
          clearSelection();
          serializeAndSync(false);
        });
        return;
      }
    }

    if (diagramKind === "logical" && parsedAST) {
      renderLogicalInspector(
        inspectorContent,
        parsedAST as LogicalAST,
        {
          tableId: selectedType === "table" ? selectedId : null,
          relationId: selectedRelationId,
          viewId: selectedType === "view" ? selectedId : null,
          viewDependencyId: selectedViewDepId
        },
        {
          getAST: () => parsedAST as LogicalAST,
          dialect: (parsedAST as LogicalAST).config.dialect || sqlDialect,
          recordState,
          serializeAndSync,
          renderCanvasProperties: renderCanvasInspector,
          onSelectTable: (tableId) => {
            selectedIds.clear();
            if (tableId) {
              selectedIds.add(tableId);
              selectedId = tableId;
              selectedType = "table";
            } else {
              selectedId = null;
              selectedType = null;
            }
            selectedRelationId = null;
            selectedViewDepId = null;
          },
          onSelectView: (viewId) => {
            selectedIds.clear();
            if (viewId) selectedIds.add(viewId);
            selectedId = viewId;
            selectedType = viewId ? "view" : null;
            selectedRelationId = null;
            selectedViewDepId = null;
          },
          onSelectRelation: (relId) => {
            selectedIds.clear();
            selectedId = null;
            selectedType = null;
            selectedRelationId = relId;
            selectedViewDepId = null;
          }
        }
      );
      return;
    }

    // A. Inspector for Nodes (Entity, Relationship, Specialization, Attribute)
    if (selectedId && selectedType) {
      if (selectedType === "entity" || selectedType === "weak_entity") {
        let currentEntityId = selectedId;
        const getLiveEntity = () => parsedAST?.entities?.find((e: any) => e.id === currentEntityId);
        const ent = getLiveEntity();
        if (!ent) return;

        inspectorContent.innerHTML = `
          <div class="inspector-group">
            <label>${t.name}</label>
            <input type="text" id="node-name" value="${escapeAttr(ent.id)}" />
          </div>
          <div class="inspector-group">
            <label class="inspector-checkbox">
              <input type="checkbox" id="entity-weak-chk" ${ent.isWeak ? "checked" : ""} /> ${t.weakEntity}
            </label>
          </div>
          <div class="tool-divider" style="margin: 10px 0;"></div>
          ${buildOwnerAttributesSectionHTML(ent.attributes || [], true, t)}
          <div class="tool-divider" style="margin: 15px 0;"></div>
          <button id="btn-delete-node" class="btn btn-sm" style="color: var(--error); border-color: rgba(239,68,68,0.4); background: rgba(239,68,68,0.05); width: 100%;">${t.deleteEntity}</button>
        `;

        // Bind events for Entity Inspector (always query live parsedAST to prevent stale references)
        const nameInput = document.getElementById("node-name") as HTMLInputElement;
        let entityNameRecorded = false;
        nameInput.addEventListener("input", () => {
          const liveEnt = getLiveEntity();
          if (!liveEnt) return;
          const oldId = liveEnt.id;
          const newId = nameInput.value.trim();
          if (!newId || newId === oldId) return;
          if (parsedAST.entities.some((e: any) => e !== liveEnt && e.id === newId)) return;

          if (!entityNameRecorded) {
            recordState();
            entityNameRecorded = true;
          }
          liveEnt.id = newId;
          parsedAST.connections.forEach((c: any) => {
            if (c.from === oldId) c.from = newId;
            if (c.to === oldId) c.to = newId;
          });
          parsedAST.specializations.forEach((s: any) => {
            if (s.superclass === oldId) s.superclass = newId;
            const subIdx = s.subclasses.indexOf(oldId);
            if (subIdx !== -1) s.subclasses[subIdx] = newId;
          });
          selectedIds.delete(oldId);
          selectedIds.add(newId);
          currentEntityId = newId;
          selectedId = newId;
          serializeAndSync(true); // Skip rebuilding properties to maintain keyboard focus
        });
        nameInput.addEventListener("blur", () => {
          entityNameRecorded = false;
        });

        const weakChk = document.getElementById("entity-weak-chk") as HTMLInputElement;
        weakChk.addEventListener("change", () => {
          const liveEnt = getLiveEntity();
          if (!liveEnt) return;
          recordState();
          liveEnt.isWeak = weakChk.checked;
          selectedType = liveEnt.isWeak ? "weak_entity" : "entity";
          serializeAndSync();
        });

        bindOwnerAttributesSectionEvents(getLiveEntity);

        document.getElementById("btn-delete-node")?.addEventListener("click", () => {
          recordState();
          parsedAST.entities = parsedAST.entities.filter((e: any) => e.id !== currentEntityId);
          parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== currentEntityId && c.to !== currentEntityId);
          parsedAST.specializations = parsedAST.specializations.filter((s: any) => s.superclass !== currentEntityId && !s.subclasses.includes(currentEntityId));
          clearSelection();
          serializeAndSync();
        });
      }

      if (selectedType === "relationship" || selectedType === "identifying_relationship") {
        let currentRelId = selectedId;
        const getLiveRel = () => parsedAST?.relationships?.find((r: any) => r.id === currentRelId);
        const rel = getLiveRel();
        if (!rel) return;

        inspectorContent.innerHTML = `
          <div class="inspector-group">
            <label>${t.name}</label>
            <input type="text" id="node-name" value="${escapeAttr(rel.id)}" />
          </div>
          <div class="inspector-group">
            <label class="inspector-checkbox">
              <input type="checkbox" id="rel-ident-chk" ${rel.isIdentifying ? "checked" : ""} /> ${t.identifyingRel}
            </label>
          </div>
          <div class="tool-divider" style="margin: 10px 0;"></div>
          ${buildOwnerAttributesSectionHTML(rel.attributes || [], false, t)}
          <div class="tool-divider" style="margin: 15px 0;"></div>
          <button id="btn-delete-node" class="btn btn-sm" style="color: var(--error); border-color: rgba(239,68,68,0.4); background: rgba(239,68,68,0.05); width: 100%;">${t.deleteRelationship}</button>
        `;

        const nameInput = document.getElementById("node-name") as HTMLInputElement;
        let relNameRecorded = false;
        nameInput.addEventListener("input", () => {
          const liveRel = getLiveRel();
          if (!liveRel) return;
          const oldId = liveRel.id;
          const newId = nameInput.value.trim();
          if (!newId || newId === oldId) return;
          if (parsedAST.relationships.some((r: any) => r !== liveRel && r.id === newId)) return;

          if (!relNameRecorded) {
            recordState();
            relNameRecorded = true;
          }
          liveRel.id = newId;
          parsedAST.connections.forEach((c: any) => {
            if (c.from === oldId) c.from = newId;
            if (c.to === oldId) c.to = newId;
          });
          selectedIds.delete(oldId);
          selectedIds.add(newId);
          currentRelId = newId;
          selectedId = newId;
          serializeAndSync(true);
        });
        nameInput.addEventListener("blur", () => {
          relNameRecorded = false;
        });

        const identChk = document.getElementById("rel-ident-chk") as HTMLInputElement;
        identChk.addEventListener("change", () => {
          const liveRel = getLiveRel();
          if (!liveRel) return;
          recordState();
          liveRel.isIdentifying = identChk.checked;
          selectedType = liveRel.isIdentifying ? "identifying_relationship" : "relationship";
          serializeAndSync();
        });

        bindOwnerAttributesSectionEvents(getLiveRel);

        document.getElementById("btn-delete-node")?.addEventListener("click", () => {
          recordState();
          parsedAST.relationships = parsedAST.relationships.filter((r: any) => r.id !== currentRelId);
          parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== currentRelId && c.to !== currentRelId);
          clearSelection();
          serializeAndSync();
        });
      }

      if (selectedType === "specialization") {
        let currentSpecId = selectedId;
        const getLiveSpec = () => parsedAST?.specializations?.find((s: any) => s.id === currentSpecId);
        const spec = getLiveSpec();
        if (!spec) return;

        // Superclass list dropdown
        const hasSuperclass = !!spec.superclass;
        const emptySelected = !hasSuperclass ? "selected" : "";
        const superclassOptions = `
          <option value="" ${emptySelected}>${t.none}</option>
          ${parsedAST.entities.map((ent: any) => {
            const isSelected = ent.id === spec.superclass ? "selected" : "";
            return `<option value="${escapeAttr(ent.id)}" ${isSelected}>${escapeHtml(ent.id)}</option>`;
          }).join("")}
        `;

        // Subclass checkboxes
        const subclassChecklist = parsedAST.entities.map((ent: any) => {
          if (ent.id === spec.superclass) return "";
          const isChecked = spec.subclasses.includes(ent.id) ? "checked" : "";
          return `
            <label class="inspector-checkbox">
              <input type="checkbox" class="spec-subclass-chk" value="${escapeAttr(ent.id)}" ${isChecked} /> ${escapeHtml(ent.id)}
            </label>
          `;
        }).join("");

        inspectorContent.innerHTML = `
          <div class="inspector-group">
            <label>${t.name}</label>
            <input type="text" id="node-name" value="${escapeAttr(spec.id)}" />
          </div>
          <div class="inspector-group">
            <label>${t.disjunctionConstraint}</label>
            <select id="spec-type-select">
              <option value="disjoint" ${spec.type === "disjoint" ? "selected" : ""}>${t.disjoint}</option>
              <option value="overlapping" ${spec.type === "overlapping" ? "selected" : ""}>${t.overlapping}</option>
            </select>
          </div>
          <div class="inspector-group">
            <label>${t.participation}</label>
            <select id="spec-part-select">
              <option value="partial" ${spec.participation === "partial" ? "selected" : ""}>${t.partial}</option>
              <option value="total" ${spec.participation === "total" ? "selected" : ""}>${t.total}</option>
            </select>
          </div>
          <div class="inspector-group">
            <label>${t.superclass}</label>
            <select id="spec-superclass-select">
              ${superclassOptions}
            </select>
          </div>
          <div class="inspector-group">
            <label>${t.subclasses}</label>
            <div style="max-height: 120px; overflow-y: auto; padding: 6px; border: 1px solid var(--border-color); border-radius: 6px; background: rgba(0,0,0,0.15)">
              ${subclassChecklist || `<p style="font-size:12px; color:var(--color-muted)">${t.noEntitiesAvailable}</p>`}
            </div>
          </div>
          <div class="tool-divider" style="margin: 15px 0;"></div>
          <button id="btn-delete-node" class="btn btn-sm" style="color: var(--error); border-color: rgba(239,68,68,0.4); background: rgba(239,68,68,0.05); width: 100%;">${t.deleteSpecialization}</button>
        `;

        const nameInput = document.getElementById("node-name") as HTMLInputElement;
        let specNameRecorded = false;
        nameInput.addEventListener("input", () => {
          const liveSpec = getLiveSpec();
          if (!liveSpec) return;
          const oldId = liveSpec.id;
          const newId = nameInput.value.trim();
          if (!newId || newId === oldId) return;
          if (parsedAST.specializations.some((s: any) => s !== liveSpec && s.id === newId)) return;

          if (!specNameRecorded) {
            recordState();
            specNameRecorded = true;
          }
          liveSpec.id = newId;
          parsedAST.connections.forEach((c: any) => {
            if (c.from === oldId) c.from = newId;
            if (c.to === oldId) c.to = newId;
          });
          selectedIds.delete(oldId);
          selectedIds.add(newId);
          currentSpecId = newId;
          selectedId = newId;
          serializeAndSync(true);
        });
        nameInput.addEventListener("blur", () => {
          specNameRecorded = false;
        });

        document.getElementById("spec-type-select")?.addEventListener("change", (e) => {
          const liveSpec = getLiveSpec();
          if (!liveSpec) return;
          recordState();
          liveSpec.type = (e.target as HTMLSelectElement).value;
          serializeAndSync();
        });

        document.getElementById("spec-part-select")?.addEventListener("change", (e) => {
          const liveSpec = getLiveSpec();
          if (!liveSpec) return;
          recordState();
          liveSpec.participation = (e.target as HTMLSelectElement).value;
          serializeAndSync();
        });

        document.getElementById("spec-superclass-select")?.addEventListener("change", (e) => {
          const liveSpec = getLiveSpec();
          if (!liveSpec) return;
          recordState();
          liveSpec.superclass = (e.target as HTMLSelectElement).value;
          // Clean subclasses checklist (superclass cannot be subclass)
          liveSpec.subclasses = liveSpec.subclasses.filter((sub: string) => sub !== liveSpec.superclass);
          serializeAndSync();
        });

        inspectorContent.querySelectorAll(".spec-subclass-chk").forEach(chk => {
          chk.addEventListener("change", () => {
            const liveSpec = getLiveSpec();
            if (!liveSpec) return;
            recordState();
            const updatedSubs: string[] = [];
            inspectorContent.querySelectorAll(".spec-subclass-chk").forEach(c => {
              if ((c as HTMLInputElement).checked) {
                updatedSubs.push((c as HTMLInputElement).value);
              }
            });
            liveSpec.subclasses = updatedSubs;
            serializeAndSync();
          });
        });

        document.getElementById("btn-delete-node")?.addEventListener("click", () => {
          recordState();
          parsedAST.specializations = parsedAST.specializations.filter((s: any) => s.id !== currentSpecId);
          parsedAST.connections = parsedAST.connections.filter((c: any) => c.from !== currentSpecId && c.to !== currentSpecId);
          clearSelection();
          serializeAndSync();
        });
      }

      if (selectedType === "attribute") {
        let currentAttrNodeId = selectedId;
        const getLiveAttrInfo = () => findAttributeByNodeId(currentAttrNodeId);
        const attrInfo = getLiveAttrInfo();
        if (!attrInfo) return;
        const attr = attrInfo.attr;
        const isChildAttr = Boolean(attrInfo.parentAttr);
        const isEntityOwner = parsedAST?.entities?.some((e: any) => e === attrInfo.parentEntityOrRel);

        const subAttrsSection =
          !isChildAttr && attr.isComposite
            ? `
          <div class="composite-subattrs-box">
            <span class="composite-subattrs-label">${escapeHtml(t.subAttributes || "Sub-atributos")} (${attr.children?.length || 0})</span>
            ${(attr.children || [])
              .map(
                (child, cIdx) => `
              <div class="composite-subattr-row">
                <input type="text" class="attr-sub-name-input" data-child-idx="${cIdx}" value="${escapeAttr(child.id)}" placeholder="${escapeAttr(t.subAttrPlaceholder || "ex: rua, cidade")}" />
                <button type="button" class="btn btn-sm btn-del-attr-sub" data-child-idx="${cIdx}" style="color: var(--error); border-color: rgba(239,68,68,0.3); background: rgba(239,68,68,0.05);">✕</button>
              </div>`
              )
              .join("")}
            <button type="button" id="btn-add-attr-sub" class="btn btn-sm" style="width: 100%;">${escapeHtml(t.addSubAttribute || "+ Sub-atributo")}</button>
          </div>
        `
            : "";

        const constraintsHtml = isChildAttr
          ? ""
          : `
          <div class="inspector-group">
            <label>${t.constraints}</label>
            ${
              isEntityOwner
                ? `
            <label class="inspector-checkbox">
              <input type="checkbox" id="attr-key-chk" ${attr.isKey ? "checked" : ""} /> ${t.primaryKey}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" id="attr-weak-chk" ${attr.isWeakKey ? "checked" : ""} /> ${t.partialKey}
            </label>`
                : ""
            }
            <label class="inspector-checkbox">
              <input type="checkbox" id="attr-multi-chk" ${attr.isMultivalued ? "checked" : ""} /> ${t.multivalued}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" id="attr-derived-chk" ${attr.isDerived ? "checked" : ""} /> ${t.derived}
            </label>
            <label class="inspector-checkbox">
              <input type="checkbox" id="attr-composite-chk" ${attr.isComposite ? "checked" : ""} /> ${t.composite || "Composto (⑂)"}
            </label>
            ${subAttrsSection}
          </div>
        `;

        inspectorContent.innerHTML = `
          <div class="inspector-group">
            <label>${t.name}</label>
            <input type="text" id="node-name" value="${escapeAttr(attr.id)}" />
          </div>
          ${constraintsHtml}
          <div class="tool-divider" style="margin: 15px 0;"></div>
          <button id="btn-delete-node" class="btn btn-sm" style="color: var(--error); border-color: rgba(239,68,68,0.4); background: rgba(239,68,68,0.05); width: 100%;">${isChildAttr ? (t.deleteSubAttribute || t.deleteAttribute) : t.deleteAttribute}</button>
        `;

        const nameInput = document.getElementById("node-name") as HTMLInputElement;
        let attrNameRecorded = false;
        nameInput.addEventListener("input", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          const newName = nameInput.value.trim();
          if (!newName || newName === liveInfo.attr.id) return;

          if (!attrNameRecorded) {
            recordState();
            attrNameRecorded = true;
          }
          liveInfo.attr.id = newName;
          const nextNodeId = liveInfo.parentAttr
            ? `${liveInfo.parentNodeId}_child_${newName}`
            : `${liveInfo.parentNodeId}_attr_${newName}`;
          selectedIds.delete(currentAttrNodeId);
          selectedIds.add(nextNodeId);
          currentAttrNodeId = nextNodeId;
          selectedId = nextNodeId;
          serializeAndSync(true);
        });
        nameInput.addEventListener("blur", () => {
          attrNameRecorded = false;
        });

        const keyChk = document.getElementById("attr-key-chk") as HTMLInputElement | null;
        keyChk?.addEventListener("change", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isKey = keyChk.checked;
          if (liveInfo.attr.isKey) {
            liveInfo.attr.isWeakKey = false;
            liveInfo.attr.isMultivalued = false;
            liveInfo.attr.isDerived = false;
            liveInfo.attr.isComposite = false;
          }
          serializeAndSync();
        });

        const weakChk = document.getElementById("attr-weak-chk") as HTMLInputElement | null;
        weakChk?.addEventListener("change", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isWeakKey = weakChk.checked;
          if (liveInfo.attr.isWeakKey) {
            liveInfo.attr.isKey = false;
            liveInfo.attr.isMultivalued = false;
            liveInfo.attr.isDerived = false;
            liveInfo.attr.isComposite = false;
          }
          serializeAndSync();
        });

        const multiChk = document.getElementById("attr-multi-chk") as HTMLInputElement | null;
        multiChk?.addEventListener("change", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isMultivalued = multiChk.checked;
          if (liveInfo.attr.isMultivalued) {
            liveInfo.attr.isKey = false;
            liveInfo.attr.isWeakKey = false;
            liveInfo.attr.isDerived = false;
            liveInfo.attr.isComposite = false;
          }
          serializeAndSync();
        });

        const derivedChk = document.getElementById("attr-derived-chk") as HTMLInputElement | null;
        derivedChk?.addEventListener("change", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isDerived = derivedChk.checked;
          if (liveInfo.attr.isDerived) {
            liveInfo.attr.isKey = false;
            liveInfo.attr.isWeakKey = false;
            liveInfo.attr.isMultivalued = false;
            liveInfo.attr.isComposite = false;
          }
          serializeAndSync();
        });

        const compositeChk = document.getElementById("attr-composite-chk") as HTMLInputElement | null;
        compositeChk?.addEventListener("change", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isComposite = compositeChk.checked;
          if (liveInfo.attr.isComposite) {
            liveInfo.attr.isKey = false;
            liveInfo.attr.isWeakKey = false;
            liveInfo.attr.isMultivalued = false;
            liveInfo.attr.isDerived = false;
            if (!liveInfo.attr.children || liveInfo.attr.children.length === 0) {
              liveInfo.attr.children = [createChildAttribute(liveInfo.attr)];
            }
          }
          serializeAndSync();
        });

        inspectorContent.querySelectorAll(".attr-sub-name-input").forEach((input) => {
          let subRec = false;
          input.addEventListener("input", (e) => {
            const liveInfo = getLiveAttrInfo();
            if (!liveInfo) return;
            const el = e.target as HTMLInputElement;
            const cIdx = parseInt(el.getAttribute("data-child-idx") || "0");
            const child = liveInfo.attr.children?.[cIdx];
            const newName = el.value.trim();
            if (child && newName && child.id !== newName) {
              if (!subRec) {
                recordState();
                subRec = true;
              }
              child.id = newName;
              serializeAndSync(true);
            }
          });
          input.addEventListener("blur", () => {
            subRec = false;
          });
        });

        document.getElementById("btn-add-attr-sub")?.addEventListener("click", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          liveInfo.attr.isComposite = true;
          if (!liveInfo.attr.children) liveInfo.attr.children = [];
          liveInfo.attr.children.push(createChildAttribute(liveInfo.attr));
          serializeAndSync();
        });

        inspectorContent.querySelectorAll(".btn-del-attr-sub").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            const liveInfo = getLiveAttrInfo();
            if (!liveInfo || !liveInfo.attr.children) return;
            const cIdx = parseInt((e.target as HTMLButtonElement).getAttribute("data-child-idx") || "0");
            recordState();
            liveInfo.attr.children.splice(cIdx, 1);
            if (liveInfo.attr.children.length === 0) {
              liveInfo.attr.isComposite = false;
            }
            serializeAndSync();
          });
        });

        document.getElementById("btn-delete-node")?.addEventListener("click", () => {
          const liveInfo = getLiveAttrInfo();
          if (!liveInfo) return;
          recordState();
          if (liveInfo.parentAttr && liveInfo.parentAttr.children) {
            liveInfo.parentAttr.children = liveInfo.parentAttr.children.filter((c: any) => c.id !== liveInfo.attr.id);
            if (liveInfo.parentAttr.children.length === 0) {
              liveInfo.parentAttr.isComposite = false;
            }
          } else if (liveInfo.parentEntityOrRel && liveInfo.parentEntityOrRel.attributes) {
            liveInfo.parentEntityOrRel.attributes = liveInfo.parentEntityOrRel.attributes.filter((a: any) => a.id !== liveInfo.attr.id);
          }
          clearSelection();
          serializeAndSync();
        });
      }
    } else if (selectedEdge) {
      // B. Inspector for Connections (Edges)
      const edgeFrom = selectedEdge.from;
      const edgeTo = selectedEdge.to;
      const getLiveConn = () =>
        parsedAST?.connections?.find((c: any) => c.from === edgeFrom && c.to === edgeTo);
      const conn = getLiveConn();
      if (!conn) return;

      const isHeuserMode = isHeuserNotation(parsedAST?.config?.notation);
      const currentCard = conn.cardinality || "";
      const currentRole = conn.role || "";
      const normalizedCurrent = currentCard.replace(/\s+/g, "").toUpperCase();
      const parsedMM = parseMinMaxCardinality(currentCard);

      const heuserPresets = ["(0,1)", "(1,1)", "(0,N)", "(1,N)"];
      const chenPresets = ["1", "N", "M"];

      const cardControlsHtml = isHeuserMode
        ? `
          <div class="inspector-group">
            <label>${escapeHtml(t.minmaxPresetsLabel || "Cardinalidade (min, max)")}</label>
            <div class="minmax-presets-grid">
              ${heuserPresets
                .map(
                  (p) =>
                    `<button type="button" class="minmax-preset-btn ${normalizedCurrent === p ? "active" : ""}" data-card="${p}">${p}</button>`
                )
                .join("")}
            </div>
            <div class="minmax-inputs-row">
              <label class="mini-field">
                <span>${escapeHtml(t.minmaxMinLabel || "Mínimo")}</span>
                <input type="text" id="conn-minmax-min" value="${escapeAttr(parsedMM ? String(parsedMM.min) : "")}" placeholder="0 ou 1" />
              </label>
              <label class="mini-field">
                <span>${escapeHtml(t.minmaxMaxLabel || "Máximo")}</span>
                <input type="text" id="conn-minmax-max" value="${escapeAttr(parsedMM ? parsedMM.max : "")}" placeholder="1 ou N" />
              </label>
            </div>
          </div>
        `
        : `
          <div class="inspector-group">
            <label>${escapeHtml(t.chenPresetsLabel || "Cardinalidade (Chen)")}</label>
            <div class="chen-presets-grid">
              ${chenPresets
                .map(
                  (p) =>
                    `<button type="button" class="minmax-preset-btn chen-card-preset ${normalizedCurrent === p ? "active" : ""}" data-card="${p}">${p}</button>`
                )
                .join("")}
            </div>
            <input type="text" id="conn-chen-card" value="${escapeAttr(currentCard)}" placeholder="1, N, M" />
          </div>
          <div class="inspector-group">
            <label>${t.participation}</label>
            <select id="conn-part-select">
              <option value="partial" ${conn.participation === "partial" ? "selected" : ""}>${t.partial}</option>
              <option value="total" ${conn.participation === "total" ? "selected" : ""}>${t.total}</option>
            </select>
          </div>
        `;

      inspectorContent.innerHTML = `
        ${cardControlsHtml}
        <div class="inspector-group">
          <label for="conn-role">${escapeHtml(t.roleLabel || "Papel / Role (opcional)")}</label>
          <input type="text" id="conn-role" value="${escapeAttr(currentRole)}" placeholder="${escapeAttr(t.rolePlaceholder || "ex: gerente, subordinado")}" />
        </div>
        <div class="inspector-group">
          <label>${t.layoutDirection}</label>
          <select id="conn-dir-select">
            <option value="" ${!conn.dir ? "selected" : ""}>${t.dirNone}</option>
            <option value="right" ${conn.dir === "right" ? "selected" : ""}>${t.dirRight}</option>
            <option value="left" ${conn.dir === "left" ? "selected" : ""}>${t.dirLeft}</option>
            <option value="down" ${conn.dir === "down" ? "selected" : ""}>${t.dirDown}</option>
            <option value="up" ${conn.dir === "up" ? "selected" : ""}>${t.dirUp}</option>
          </select>
        </div>
        <div class="tool-divider" style="margin: 15px 0;"></div>
        <button id="btn-delete-edge" class="btn btn-sm" style="color: var(--error); border-color: rgba(239,68,68,0.4); background: rgba(239,68,68,0.05); width: 100%;">${t.deleteLink}</button>
      `;

      // Bind Heuser & Chen cardinality preset buttons
      inspectorContent.querySelectorAll(".minmax-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const liveConn = getLiveConn();
          const val = btn.getAttribute("data-card");
          if (!liveConn || !val) return;
          recordState();
          liveConn.cardinality = val;
          if (isHeuserMode) {
            liveConn.participation = "partial";
          }
          serializeAndSync(false);
        });
      });

      // Heuser structured Min & Max inputs
      const minInput = document.getElementById("conn-minmax-min") as HTMLInputElement | null;
      const maxInput = document.getElementById("conn-minmax-max") as HTMLInputElement | null;
      let connCardRecorded = false;
      const syncHeuserMinMaxInputs = () => {
        const liveConn = getLiveConn();
        if (!liveConn || !minInput || !maxInput) return;
        const rawMin = minInput.value.trim();
        const rawMax = maxInput.value.trim();
        if (!connCardRecorded) {
          recordState();
          connCardRecorded = true;
        }
        if (!rawMin && !rawMax) {
          liveConn.cardinality = null;
        } else {
          const numMin = /^\d+$/.test(rawMin) ? parseInt(rawMin, 10) : 0;
          const cleanMax = /^(\d+|[nNmM*])$/.test(rawMax) ? rawMax : "N";
          liveConn.cardinality = formatMinMaxCardinality(numMin, cleanMax);
          liveConn.participation = "partial";
        }
        inspectorContent.querySelectorAll(".minmax-preset-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-card") === liveConn.cardinality);
        });
        serializeAndSync(true);
      };
      minInput?.addEventListener("input", syncHeuserMinMaxInputs);
      maxInput?.addEventListener("input", syncHeuserMinMaxInputs);
      minInput?.addEventListener("blur", () => { connCardRecorded = false; });
      maxInput?.addEventListener("blur", () => { connCardRecorded = false; });

      // Chen simple cardinality input (blocks (min,max) pairs to prevent hybrids)
      const chenCardInput = document.getElementById("conn-chen-card") as HTMLInputElement | null;
      chenCardInput?.addEventListener("input", () => {
        const liveConn = getLiveConn();
        if (!liveConn) return;
        const val = chenCardInput.value.trim();
        if (!connCardRecorded) {
          recordState();
          connCardRecorded = true;
        }
        if (val === "") {
          liveConn.cardinality = null;
        } else if (/^(\d+|[nNmM])$/.test(val)) {
          liveConn.cardinality = val.toUpperCase();
        }
        inspectorContent.querySelectorAll(".chen-card-preset").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-card") === liveConn.cardinality);
        });
        serializeAndSync(true);
      });
      chenCardInput?.addEventListener("blur", () => { connCardRecorded = false; });

      // Dedicated Role input (never conflicts with cardinality)
      const roleInput = document.getElementById("conn-role") as HTMLInputElement | null;
      let connRoleRecorded = false;
      roleInput?.addEventListener("input", () => {
        const liveConn = getLiveConn();
        if (!liveConn) return;
        if (!connRoleRecorded) {
          recordState();
          connRoleRecorded = true;
        }
        const val = roleInput.value.trim();
        liveConn.role = val === "" ? null : val;
        serializeAndSync(true);
      });
      roleInput?.addEventListener("blur", () => { connRoleRecorded = false; });

      document.getElementById("conn-part-select")?.addEventListener("change", (e) => {
        const liveConn = getLiveConn();
        if (!liveConn) return;
        recordState();
        liveConn.participation = (e.target as HTMLSelectElement).value;
        serializeAndSync();
      });

      document.getElementById("conn-dir-select")?.addEventListener("change", (e) => {
        const liveConn = getLiveConn();
        if (!liveConn) return;
        recordState();
        const val = (e.target as HTMLSelectElement).value;
        liveConn.dir = val === "" ? null : val;
        serializeAndSync();
      });

      document.getElementById("btn-delete-edge")?.addEventListener("click", () => {
        recordState();
        parsedAST.connections = parsedAST.connections.filter((c: any) => !(c.from === edgeFrom && c.to === edgeTo));
        clearSelection();
        serializeAndSync();
      });
    } else {
      renderCanvasInspector();
    }
  }

  // 5. Transform Viewport (Zoom and Panning)
  function getParentSVGPoint(clientX: number, clientY: number): { x: number; y: number } {
    const svgEl = preview.querySelector("svg") as SVGSVGElement | null;
    if (svgEl) {
      const ctm = svgEl.getScreenCTM();
      if (ctm) {
        const pt = svgEl.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        const svgPt = pt.matrixTransform(ctm.inverse());
        return { x: svgPt.x, y: svgPt.y };
      }
    }
    const rect = preview.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function applyTransform() {
    const viewportG = preview.querySelector("#viewport-g");
    if (viewportG) {
      viewportG.setAttribute("transform", `translate(${panX}, ${panY}) scale(${currentZoom})`);
    }
    if (btnZoomReset) {
      btnZoomReset.textContent = formatZoomPercent(currentZoom);
    }
    updateGridVisual();
  }

  function zoomAtClientPoint(targetZoom: number, clientX: number, clientY: number) {
    const pivot = getParentSVGPoint(clientX, clientY);
    const next = computeZoomAtPoint({
      currentZoom,
      panX,
      panY,
      targetZoom,
      pivotX: pivot.x,
      pivotY: pivot.y,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM
    });
    currentZoom = next.zoom;
    panX = next.panX;
    panY = next.panY;
    applyTransform();
  }

  function zoomAtViewportCenter(delta: number) {
    const rect = preview.getBoundingClientRect();
    zoomAtClientPoint(currentZoom + delta, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  btnZoomIn.addEventListener("click", () => {
    zoomAtViewportCenter(BUTTON_ZOOM_STEP);
  });

  btnZoomOut.addEventListener("click", () => {
    zoomAtViewportCenter(-BUTTON_ZOOM_STEP);
  });

  btnZoomReset.addEventListener("click", () => {
    currentZoom = 1.0;
    panX = 0;
    panY = 0;
    applyTransform();
  });

  // Mouse wheel zoom listener (Cursor-Anchored Linear Scroll Zoom)
  preview.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? WHEEL_ZOOM_STEP : -WHEEL_ZOOM_STEP;
    zoomAtClientPoint(currentZoom + delta, e.clientX, e.clientY);
  }, { passive: false });

  // Copy code to clipboard
  btnCopy?.addEventListener("click", () => {
    navigator.clipboard.writeText(editor.value).then(() => {
      const lblBtnCopy = document.getElementById("lbl-btn-copy");
      const originalText = lblBtnCopy ? lblBtnCopy.textContent : "Copiar Código";
      if (lblBtnCopy) lblBtnCopy.textContent = getTranslation().header.copied;
      btnCopy.classList.add("btn-primary");
      
      setTimeout(() => {
        if (lblBtnCopy) lblBtnCopy.textContent = originalText;
        btnCopy.classList.remove("btn-primary");
      }, 1500);
    });
  });

  // Open / Import diagram DSL code from local .nkm file
  function loadFileContent(file: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content === "string") {
        recordState();
        importedFileBaseName = file.name.replace(/\.[^.]+$/, "") || null;
        editor.value = content;
        compileDiagram();
      }
    };
    reader.onerror = () => {
      alert("Falha ao ler o arquivo selecionado.");
    };
    reader.readAsText(file);
  }

  btnOpenNkm?.addEventListener("click", () => {
    inputOpenNkm?.click();
  });

  inputOpenNkm?.addEventListener("change", () => {
    if (inputOpenNkm.files && inputOpenNkm.files.length > 0) {
      loadFileContent(inputOpenNkm.files[0]);
      inputOpenNkm.value = ""; // allow reopening same file if modified externally
    }
  });

  // Drag-and-drop support on editor panel for .nkm files
  if (editorPanel) {
    editorPanel.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.stopPropagation();
    });

    editorPanel.addEventListener("drop", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.name.endsWith(".nkm") || file.name.endsWith(".txt") || file.type.includes("text")) {
          loadFileContent(file);
        }
      }
    });
  }

  // Export diagram DSL code as .nkm file download
  btnExportNkm?.addEventListener("click", () => {
    try {
      const code = editor.value;
      const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${getActiveExportSlug()}.nkm`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err: any) {
      alert("Failed to export .nkm: " + err.message);
    }
  });

  // Toggle export dropdown menu
  btnExportImg?.addEventListener("click", (e) => {
    e.stopPropagation();
    exportDropdownMenu?.classList.toggle("hidden");
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!exportDropdownMenu?.classList.contains("hidden")) {
      const target = e.target as HTMLElement;
      if (!target.closest("#dropdown-export-wrapper")) {
        exportDropdownMenu?.classList.add("hidden");
      }
    }
  });

  // Export diagram as static SVG file download
  btnExportSvg?.addEventListener("click", () => {
    exportDropdownMenu?.classList.add("hidden");
    try {
      const code = editor.value;
      const theme = themeSelect.value as any;
      const attribute_layout = spacingSelect.value as any;
      const { svg } = renderDiagramSvg(code, { theme, attribute_layout, notation: logicalNotation, lang: getLanguage() as "pt-br" | "en" });
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      triggerBlobDownload(blob, `${getActiveExportSlug()}.svg`);
    } catch (err: any) {
      alert("Failed to export SVG: " + err.message);
    }
  });

  // Export diagram as high-resolution PNG file download
  btnExportPng?.addEventListener("click", async () => {
    exportDropdownMenu?.classList.add("hidden");
    try {
      const code = editor.value;
      const theme = themeSelect.value as any;
      const attribute_layout = spacingSelect.value as any;
      const { svg, effectiveTheme } = renderDiagramSvg(code, { theme, attribute_layout, notation: logicalNotation, lang: getLanguage() as "pt-br" | "en" });
      const png = await svgToPngResult(svg, effectiveTheme, 2);
      triggerBlobDownload(png.blob, `${getActiveExportSlug()}.png`);
    } catch (err: any) {
      alert("Failed to export PNG: " + err.message);
    }
  });

  // Copy direct conversion URL (#/convert?in=...&output=PNG|SVG)
  function copyConvertLink(output: "png" | "svg") {
    exportDropdownMenu?.classList.add("hidden");
    const baseUrl = window.location.origin + window.location.pathname + window.location.search;
    const url = buildConvertUrl(baseUrl, editor.value, {
      output,
      theme: themeSelect.value as ConvertTheme,
      notation: diagramKind === "logical" ? logicalNotation : undefined,
      filename: getActiveExportSlug()
    });
    navigator.clipboard.writeText(url).then(() => {
      const lblExportImg = document.getElementById("lbl-export-img");
      const copiedText = (getTranslation().header as any).linkCopied || "Link copiado!";
      const originalText = lblExportImg?.textContent || (getTranslation().header as any).exportImage || "Exportar Imagem";
      if (lblExportImg) lblExportImg.textContent = `✓ ${copiedText}`;
      setTimeout(() => {
        if (lblExportImg) lblExportImg.textContent = originalText;
      }, 1800);
    });
  }

  btnCopyLinkPng?.addEventListener("click", () => copyConvertLink("png"));
  btnCopyLinkSvg?.addEventListener("click", () => copyConvertLink("svg"));

  // Hamburger Menu toggle and actions
  function toggleHamburgerMenu(show?: boolean) {
    if (!hamburgerMenu) return;
    const shouldShow = show !== undefined ? show : hamburgerMenu.classList.contains("hidden");
    if (shouldShow) {
      hamburgerMenu.classList.remove("hidden");
      btnMenu?.setAttribute("aria-expanded", "true");
    } else {
      hamburgerMenu.classList.add("hidden");
      btnMenu?.setAttribute("aria-expanded", "false");
    }
  }

  btnMenu?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleHamburgerMenu();
  });

  // Close hamburger menu when clicking outside
  document.addEventListener("click", (e) => {
    if (hamburgerMenu && !hamburgerMenu.classList.contains("hidden")) {
      const target = e.target as HTMLElement;
      if (!target.closest("#hamburger-wrapper") && !target.closest("#about-modal")) {
        toggleHamburgerMenu(false);
      }
    }
  });

  // Toggle Preferences Accordion
  menuPreferencesToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    menuPreferencesContent?.classList.toggle("hidden");
    menuPreferencesToggle?.classList.toggle("collapsed");
  });

  // Close hamburger menu on action item clicks
  const menuActionButtons = [
    btnNew, btnNewLogical, btnOpenNkm, btnExportNkm, btnMenuExportSql, btnCopy,
    btnMenuExportSvg, btnMenuExportPng, btnMenuCopyLinkPng, btnMenuCopyLinkSvg
  ];
  menuActionButtons.forEach((btn) => {
    btn?.addEventListener("click", () => {
      toggleHamburgerMenu(false);
    });
  });

  // Menu image export buttons
  btnMenuExportSvg?.addEventListener("click", () => {
    btnExportSvg?.click();
  });

  btnMenuExportPng?.addEventListener("click", () => {
    btnExportPng?.click();
  });

  btnMenuCopyLinkPng?.addEventListener("click", () => {
    copyConvertLink("png");
  });

  btnMenuCopyLinkSvg?.addEventListener("click", () => {
    copyConvertLink("svg");
  });

  // About Modal
  function openAboutModal() {
    toggleHamburgerMenu(false);
    aboutModal?.classList.remove("hidden");
  }

  function closeAboutModal() {
    aboutModal?.classList.add("hidden");
  }

  btnAbout?.addEventListener("click", () => {
    openAboutModal();
  });

  toolboxVersionBadge?.addEventListener("click", () => {
    openAboutModal();
  });

  aboutBtnClose?.addEventListener("click", () => {
    closeAboutModal();
  });

  aboutBtnDone?.addEventListener("click", () => {
    closeAboutModal();
  });

  aboutModal?.addEventListener("click", (e) => {
    if (e.target === aboutModal) {
      closeAboutModal();
    }
  });

  // Convert Conceptual -> Logical Modal logic
  function closeConvertModal() {
    convertLogicalModal?.classList.add("hidden");
  }

  function updateConvertPreview() {
    if (diagramKind !== "conceptual" || !parsedAST) return;
    const cT = (getTranslation() as any).convertModal;
    const strategy = (convertSpecStrategy?.value as SpecializationStrategy) || "super-and-sub";
    const includeDerived = Boolean(convertChkDerived?.checked);

    const hasSpecs = Array.isArray(parsedAST.specializations) && parsedAST.specializations.length > 0;
    if (convertSpecGroup) {
      convertSpecGroup.style.opacity = hasSpecs ? "1" : "0.6";
    }

    const result = convertConceptualToLogical(parsedAST, {
      specializationStrategy: strategy,
      includeDerived,
      notation: logicalNotation,
      lang: getLanguage()
    });

    if (convertStatTables) convertStatTables.textContent = String(result.summary.totalTables);
    if (convertStatAssoc) convertStatAssoc.textContent = String(result.summary.associativeTablesCount);
    if (convertStatMulti) convertStatMulti.textContent = String(result.summary.multivaluedTablesCount);
    if (convertStatRels) convertStatRels.textContent = String(result.summary.relationsCount);

    if (convertTablesPreview) {
      if (result.ast.tables.length === 0) {
        convertTablesPreview.innerHTML = `<span style="color: var(--error);">${cT?.emptyConceptualWarning || "Adicione ao menos uma entidade antes de converter."}</span>`;
      } else {
        const chips = result.ast.tables
          .map((tb) => `<span class="convert-table-chip">${escapeHtml(tb.id)} (${tb.columns.length})</span>`)
          .join("");
        convertTablesPreview.innerHTML = `<span style="width: 100%; font-size: 11px;">${cT?.tablesGeneratedLabel || "Tabelas que serão geradas:"}</span>${chips}`;
      }
    }

    if (convertNotesList) {
      if (result.summary.notes.length > 0) {
        convertNotesList.innerHTML = result.summary.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("");
        convertNotesList.classList.remove("hidden");
      } else {
        convertNotesList.innerHTML = "";
        convertNotesList.classList.add("hidden");
      }
    }

    if (convertBtnConfirm) {
      convertBtnConfirm.disabled = result.ast.tables.length === 0;
    }
  }

  function openConvertModal() {
    if (diagramKind !== "conceptual" || !parsedAST) return;
    updateConvertPreview();
    convertLogicalModal?.classList.remove("hidden");
  }

  btnConvertLogical?.addEventListener("click", () => {
    openConvertModal();
  });

  convertSpecStrategy?.addEventListener("change", () => {
    updateConvertPreview();
  });

  convertChkDerived?.addEventListener("change", () => {
    updateConvertPreview();
  });

  convertBtnClose?.addEventListener("click", () => closeConvertModal());
  convertBtnCancel?.addEventListener("click", () => closeConvertModal());
  convertLogicalModal?.addEventListener("click", (e) => {
    if (e.target === convertLogicalModal) closeConvertModal();
  });

  convertBtnConfirm?.addEventListener("click", () => {
    if (diagramKind !== "conceptual" || !parsedAST) return;
    const strategy = (convertSpecStrategy?.value as SpecializationStrategy) || "super-and-sub";
    const includeDerived = Boolean(convertChkDerived?.checked);

    const result = convertConceptualToLogical(parsedAST, {
      specializationStrategy: strategy,
      includeDerived,
      notation: logicalNotation,
      lang: getLanguage()
    });

    if (result.ast.tables.length === 0) return;

    recordState();
    currentZoom = 1.0;
    panX = 0;
    panY = 0;
    editor.value = stringifyLogicalAST(result.ast);
    compileDiagram();
    syncModelNameUI();

    closeConvertModal();
  });

  // ===========================================================================
  // Conceptual School Linter Widget & School Conversion Confirmation Modal
  // ===========================================================================
  function formatI18nTemplate(tpl: string, params?: Record<string, string | number>): string {
    if (!params) return tpl;
    let out = tpl;
    for (const [k, v] of Object.entries(params)) {
      out = out.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
    return out;
  }

  function formatDiagnosticMessage(diag: ConceptualDiagnostic): string {
    const t = getTranslation().inspector as any;
    const key = `lint_${diag.code}`;
    const tpl = t?.[key];
    if (typeof tpl === "string") {
      return formatI18nTemplate(tpl, diag.params);
    }
    return diag.message;
  }

  function toggleLinterPopover(force?: boolean) {
    if (!linterPopover || !linterBadge) return;
    const shouldOpen = typeof force === "boolean" ? force : linterPopover.classList.contains("hidden");
    linterPopover.classList.toggle("hidden", !shouldOpen);
    linterBadge.setAttribute("aria-expanded", String(shouldOpen));
  }

  function updateConceptualLinterUI() {
    if (!linterWidget || !linterBadge || !linterBadgeIcon || !linterBadgeText || !linterList) return;

    // Clear previous lint highlights on SVG edges
    preview.querySelectorAll(".edge-group.lint-error, .edge-group.lint-warning").forEach((el) => {
      el.classList.remove("lint-error", "lint-warning");
    });

    if (diagramKind !== "conceptual" || !parsedAST) {
      latestConceptualDiagnostics = [];
      linterWidget.classList.add("hidden");
      toggleLinterPopover(false);
      return;
    }

    linterWidget.classList.remove("hidden");
    const diags = validateConceptualDiagram(parsedAST);
    latestConceptualDiagnostics = diags;

    const t = getTranslation().inspector as any;
    const errorCount = diags.filter((d) => d.severity === "error").length;
    const totalCount = diags.length;

    linterBadge.classList.remove("linter-ok", "linter-warning", "linter-error");
    if (totalCount === 0) {
      linterBadge.classList.add("linter-ok");
      linterBadgeIcon.textContent = "✓";
      linterBadgeText.textContent = t?.linterConsistent || "Notação consistente";
    } else if (errorCount > 0) {
      linterBadge.classList.add("linter-error");
      linterBadgeIcon.textContent = "✕";
      const tpl = errorCount === 1
        ? (t?.linterErrorsSingular || "1 erro de notação")
        : (t?.linterErrorsPlural || "{n} erros de notação");
      linterBadgeText.textContent = formatI18nTemplate(tpl, { n: errorCount });
    } else {
      linterBadge.classList.add("linter-warning");
      linterBadgeIcon.textContent = "⚠";
      const tpl = totalCount === 1
        ? (t?.linterIssuesSingular || "1 aviso de notação")
        : (t?.linterIssuesPlural || "{n} avisos de notação");
      linterBadgeText.textContent = formatI18nTemplate(tpl, { n: totalCount });
    }

    if (linterPopoverTitle) {
      linterPopoverTitle.textContent = t?.linterPopoverTitle || "Validação de Escola Conceitual";
    }
    if (linterNormalizeBtn) {
      linterNormalizeBtn.textContent = t?.linterNormalizeAll || "Normalizar tudo";
      linterNormalizeBtn.classList.toggle("hidden", totalCount === 0);
    }

    // Highlight offending edges directly on the canvas
    for (const d of diags) {
      if (d.target.kind === "connection") {
        const edgeEl = preview.querySelector(
          `.edge-group[data-from="${CSS.escape(d.target.from)}"][data-to="${CSS.escape(d.target.to)}"]`
        );
        if (edgeEl) {
          edgeEl.classList.add(d.severity === "error" ? "lint-error" : "lint-warning");
        }
      }
    }

    // Populate diagnostic list
    if (totalCount === 0) {
      linterList.innerHTML = `<div class="linter-empty-state">${escapeHtml(t?.linterAllClean || "Nenhum híbrido ou contradição encontrado neste diagrama.")}</div>`;
      return;
    }

    const fixLabel = escapeHtml(t?.linterFixBtn || "Corrigir");
    linterList.innerHTML = diags
      .map(
        (d, idx) => `
          <div class="linter-item severity-${d.severity}" data-diag-idx="${idx}">
            <div class="linter-item-msg">${escapeHtml(formatDiagnosticMessage(d))}</div>
            <button type="button" class="linter-item-fix" data-fix-idx="${idx}">${fixLabel}</button>
          </div>
        `
      )
      .join("");

    linterList.querySelectorAll(".linter-item").forEach((row) => {
      row.addEventListener("click", (e) => {
        const targetEl = e.target as HTMLElement;
        if (targetEl.closest(".linter-item-fix")) return;
        const idx = parseInt(row.getAttribute("data-diag-idx") || "-1", 10);
        const diag = latestConceptualDiagnostics[idx];
        if (!diag || diag.target.kind !== "connection") return;
        selectedId = null;
        selectedType = null;
        selectedIds.clear();
        selectedEdge = { from: diag.target.from, to: diag.target.to };
        updateVisualSelection();
        renderInspector();
      });
    });

    linterList.querySelectorAll(".linter-item-fix").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (diagramKind !== "conceptual" || !parsedAST) return;
        const idx = parseInt((btn as HTMLElement).getAttribute("data-fix-idx") || "-1", 10);
        const diag = latestConceptualDiagnostics[idx];
        if (!diag) return;
        recordState();
        applyConceptualDiagnosticFix(parsedAST, diag);
        serializeAndSync(false);
      });
    });
  }

  linterBadge?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLinterPopover();
  });

  linterNormalizeBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (diagramKind !== "conceptual" || !parsedAST) return;
    recordState();
    normalizeConceptualDiagram(parsedAST);
    serializeAndSync(false);
  });

  document.addEventListener("click", (e) => {
    if (
      linterPopover &&
      !linterPopover.classList.contains("hidden") &&
      linterWidget &&
      !linterWidget.contains(e.target as Node)
    ) {
      toggleLinterPopover(false);
    }
  });

  function openNotationConvertModal(target: CanonicalConceptualNotation) {
    if (!notationConvertModal || !parsedAST || diagramKind !== "conceptual") return;
    pendingNotationTarget = target;
    const summary = summarizeConceptualConversion(parsedAST, target);
    const t = getTranslation().inspector as any;

    if (notationModalTitle) {
      notationModalTitle.textContent =
        target === "heuser"
          ? (t?.notationModalTitleToHeuser || "Converter Escola: Peter Chen → Carlos A. Heuser")
          : (t?.notationModalTitleToChen || "Converter Escola: Carlos A. Heuser → Peter Chen");
    }
    if (notationModalSubtitle) {
      notationModalSubtitle.textContent =
        t?.notationModalSubtitle || "O diagrama inteiro será adaptado para manter consistência visual e semântica.";
    }
    if (notationModalUndoHint) {
      notationModalUndoHint.textContent = `ℹ️ ${t?.notationModalUndoHint || "Você pode desfazer a qualquer momento com Ctrl+Z."}`;
    }
    if (notationModalCancel) {
      notationModalCancel.textContent = t?.notationModalCancel || "Cancelar";
    }
    if (notationModalConfirm) {
      notationModalConfirm.textContent = t?.notationModalConfirm || "Converter Diagrama";
    }

    const bullets: string[] = [];
    if (target === "heuser") {
      if (summary.doubleLineConnections > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryDoubleToSingle || "{n} linha(s) dupla(s) (==) → linha simples (--) com mínimo 1", { n: summary.doubleLineConnections }));
      }
      if (summary.cardinalitiesToConvert > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryCardsToHeuser || "{n} cardinalidade(s) (1/N) → formato look-across (min, max)", { n: summary.cardinalitiesToConvert }));
      }
      if (summary.attributeCount > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryAttrsToHeuser || "{n} atributo(s) → estilo Heuser (círculos ● / ○ / ◐)", { n: summary.attributeCount }));
      }
      if (summary.specializationCount > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummarySpecToHeuser || "{n} especialização(ões) → triângulo Heuser (t, e) / (p, c)", { n: summary.specializationCount }));
      }
      const weakTotal = summary.weakEntityCount + summary.identifyingRelationshipCount;
      if (weakTotal > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryWeakToHeuser || "{n} entidade(s) fraca(s) / rel. identificador → borda simples + marcador identificador Heuser", { n: weakTotal }));
      }
    } else {
      if (summary.cardinalitiesToConvert > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryCardsToChen || "{n} cardinalidade(s) (min, max) → Chen (1/N) + participação (-- / ==)", { n: summary.cardinalitiesToConvert }));
      }
      if (summary.attributeCount > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryAttrsToChen || "{n} atributo(s) → estilo Chen (elipses ovais)", { n: summary.attributeCount }));
      }
      if (summary.specializationCount > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummarySpecToChen || "{n} especialização(ões) → círculo Chen/Elmasri (d / o) com arcos ⊂", { n: summary.specializationCount }));
      }
      const weakTotal = summary.weakEntityCount + summary.identifyingRelationshipCount;
      if (weakTotal > 0) {
        bullets.push(formatI18nTemplate(t?.notationSummaryWeakToChen || "{n} entidade(s) fraca(s) / rel. identificador → retângulo e losango duplos de Chen", { n: weakTotal }));
      }
    }

    if (bullets.length === 0) {
      bullets.push(t?.notationSummaryEmpty || "O cabeçalho de notação será atualizado para a nova escola conceitual.");
    }

    if (notationModalSummaryList) {
      notationModalSummaryList.innerHTML = bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
    }

    notationConvertModal.classList.remove("hidden");
  }

  function closeNotationConvertModal(revertSelect = false) {
    if (!notationConvertModal) return;
    notationConvertModal.classList.add("hidden");
    pendingNotationTarget = null;
    if (revertSelect && diagramKind === "conceptual") {
      const sel = document.getElementById("canvas-conceptual-notation-select") as HTMLSelectElement | null;
      if (sel) {
        sel.value = normalizeConceptualNotation(parsedAST?.config?.notation);
      }
    }
  }

  notationModalClose?.addEventListener("click", () => closeNotationConvertModal(true));
  notationModalCancel?.addEventListener("click", () => closeNotationConvertModal(true));
  notationConvertModal?.addEventListener("click", (e) => {
    if (e.target === notationConvertModal) closeNotationConvertModal(true);
  });
  notationModalConfirm?.addEventListener("click", () => {
    if (!pendingNotationTarget || diagramKind !== "conceptual" || !parsedAST) {
      closeNotationConvertModal(false);
      return;
    }
    const target = pendingNotationTarget;
    closeNotationConvertModal(false);
    recordState();
    convertConceptualNotation(parsedAST, target);
    serializeAndSync(false);
  });

  // Export SQL DDL Modal logic
  if (sqlDialectSelect) {
    sqlDialectSelect.value = sqlDialect;
  }

  let latestGeneratedSql = "";

  function closeSqlModal() {
    exportSqlModal?.classList.add("hidden");
  }

  function updateSqlPreview() {
    if (diagramKind !== "logical" || !parsedAST) return;
    const dialect = (sqlDialectSelect?.value as SqlDialect) || sqlDialect || "postgresql";
    const onDelete = (sqlOnDeleteSelect?.value as SqlOnDeleteAction) || "NO ACTION";
    const includeIfNotExists = Boolean(sqlChkIfNotExists?.checked);
    const includeDropTables = Boolean(sqlChkDrop?.checked);

    latestGeneratedSql = generateSQL(parsedAST as LogicalAST, {
      dialect,
      onDelete,
      includeIfNotExists,
      includeDropTables
    });

    if (sqlCodeOutput) {
      sqlCodeOutput.textContent = latestGeneratedSql;
    }
  }

  function openSqlModal() {
    if (diagramKind !== "logical" || !parsedAST) return;
    toggleHamburgerMenu(false);
    const activeDialect = (parsedAST as LogicalAST).config.dialect || sqlDialect;
    if (sqlDialectSelect) {
      sqlDialectSelect.value = activeDialect;
    }
    updateSqlPreview();
    exportSqlModal?.classList.remove("hidden");
  }

  btnExportSql?.addEventListener("click", () => openSqlModal());
  btnMenuExportSql?.addEventListener("click", () => openSqlModal());

  sqlDialectSelect?.addEventListener("change", () => {
    setSqlDialect(sqlDialectSelect.value as SqlDialect, true);
    updateSqlPreview();
  });
  sqlOnDeleteSelect?.addEventListener("change", () => updateSqlPreview());
  sqlChkIfNotExists?.addEventListener("change", () => updateSqlPreview());
  sqlChkDrop?.addEventListener("change", () => updateSqlPreview());

  sqlBtnClose?.addEventListener("click", () => closeSqlModal());
  sqlBtnDone?.addEventListener("click", () => closeSqlModal());
  exportSqlModal?.addEventListener("click", (e) => {
    if (e.target === exportSqlModal) closeSqlModal();
  });

  sqlBtnCopy?.addEventListener("click", () => {
    if (!latestGeneratedSql) return;
    navigator.clipboard.writeText(latestGeneratedSql).then(() => {
      const sT = (getTranslation() as any).sqlModal;
      const lbl = document.getElementById("lbl-sql-btn-copy");
      const orig = lbl?.textContent || sT?.btnCopy || "Copiar SQL";
      if (lbl) lbl.textContent = sT?.copied || "SQL Copiado!";
      sqlBtnCopy.classList.add("btn-primary");
      setTimeout(() => {
        if (lbl) lbl.textContent = orig;
        sqlBtnCopy.classList.remove("btn-primary");
      }, 1500);
    });
  });

  sqlBtnDownload?.addEventListener("click", () => {
    if (!latestGeneratedSql) return;
    const dialect = sqlDialectSelect?.value || "postgresql";
    const blob = new Blob([latestGeneratedSql], { type: "text/sql;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${getActiveExportSlug()}-${dialect}.sql`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });

  // Draggable Splitter Handle logic
  // Alignment logic for selected nodes
  function alignSelectedNodes(direction: "horizontal" | "vertical") {
    if (selectedIds.size < 2 || !parsedAST) return;

    recordState();

    if (diagramKind === "logical") {
      const logicalAst = parsedAST as LogicalAST;
      const lGraph = layoutLogicalDiagram(logicalAst);
      const selectedList = Array.from(selectedIds);
      const refPos = lGraph.tables.get(selectedList[0]) || lGraph.views?.get(selectedList[0]) || lGraph.notes?.get(selectedList[0]);
      if (!refPos) return;
      const alignValue = direction === "horizontal" ? refPos.y : refPos.x;

      selectedList.forEach((id) => {
        const curPos = lGraph.tables.get(id) || lGraph.views?.get(id) || lGraph.notes?.get(id);
        const tbl = [...logicalAst.tables, ...(logicalAst.views || [])].find((n) => n.id === id);
        const nt = (logicalAst.notes || []).find((n) => n.id === id);
        if (!curPos) return;
        if (tbl) {
          if (!tbl.pos) tbl.pos = { x: curPos.x, y: curPos.y };
          if (direction === "horizontal") tbl.pos.y = snapVal(alignValue);
          else tbl.pos.x = snapVal(alignValue);
        }
        if (nt) {
          if (!nt.pos) nt.pos = { x: curPos.x, y: curPos.y };
          if (direction === "horizontal") nt.pos.y = snapVal(alignValue);
          else nt.pos.x = snapVal(alignValue);
        }
      });

      serializeAndSync();
      return;
    }

    const graph = layoutDiagram(parsedAST);
    const selectedList = Array.from(selectedIds);
    const referenceNodeId = selectedList[0];
    const referencePos = graph.nodes.get(referenceNodeId);
    if (!referencePos) return;

    const alignValue = direction === "horizontal" ? referencePos.y : referencePos.x;

    selectedList.forEach(id => {
      const currentPos = graph.nodes.get(id);
      if (!currentPos) return;

      const ent = parsedAST.entities.find((n: any) => n.id === id);
      if (ent) {
        if (!ent.pos) ent.pos = { x: currentPos.x, y: currentPos.y };
        if (direction === "horizontal") ent.pos.y = snapVal(alignValue);
        else ent.pos.x = snapVal(alignValue);
      }

      const rel = parsedAST.relationships.find((n: any) => n.id === id);
      if (rel) {
        if (!rel.pos) rel.pos = { x: currentPos.x, y: currentPos.y };
        if (direction === "horizontal") rel.pos.y = snapVal(alignValue);
        else rel.pos.x = snapVal(alignValue);
      }

      const spec = parsedAST.specializations.find((n: any) => n.id === id);
      if (spec) {
        if (!spec.pos) spec.pos = { x: currentPos.x, y: currentPos.y };
        if (direction === "horizontal") spec.pos.y = snapVal(alignValue);
        else spec.pos.x = snapVal(alignValue);
      }

      const nt = (parsedAST.notes || []).find((n: DiagramNote) => n.id === id);
      if (nt) {
        if (!nt.pos) nt.pos = { x: currentPos.x, y: currentPos.y };
        if (direction === "horizontal") nt.pos.y = snapVal(alignValue);
        else nt.pos.x = snapVal(alignValue);
      }
    });

    serializeAndSync();
  }

  if (btnAlignH) {
    btnAlignH.addEventListener("click", () => alignSelectedNodes("horizontal"));
  }
  if (btnAlignV) {
    btnAlignV.addEventListener("click", () => alignSelectedNodes("vertical"));
  }

  const splitter = document.getElementById("workspace-splitter") as HTMLDivElement;
  if (splitter && editorPanel) {
    let isSplitterDragging = false;
    
    splitter.addEventListener("mousedown", (e) => {
      isSplitterDragging = true;
      splitter.classList.add("dragging");
      document.body.style.cursor = "col-resize";
      e.preventDefault();
    });

    window.addEventListener("mousemove", (e) => {
      if (!isSplitterDragging) return;
      const workspace = document.querySelector(".workspace") as HTMLElement;
      if (workspace) {
        const rect = workspace.getBoundingClientRect();
        const offsetLeft = e.clientX - rect.left;
        const newWidth = Math.max(200, Math.min(800, offsetLeft));
        editorPanel.style.flex = `0 0 ${newWidth}px`;
      }
    });

    window.addEventListener("mouseup", () => {
      if (isSplitterDragging) {
        isSplitterDragging = false;
        splitter.classList.remove("dragging");
        document.body.style.cursor = "";
      }
    });
  }

  // 5. Help & Examples Drawer
  function escapeHtml(str: string): string {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function toggleHelpDrawer(open?: boolean) {
    if (!helpDrawer) return;
    const shouldOpen = open !== undefined ? open : !helpDrawer.classList.contains("open");
    if (shouldOpen) {
      helpDrawer.classList.add("open");
      btnHelp?.classList.add("active");
      renderHelpItems();
    } else {
      helpDrawer.classList.remove("open");
      btnHelp?.classList.remove("active");
    }
  }

  const SESSION_KEY_SKIP_CONFIRM = "neko_model_skip_replace_confirm";
  let pendingModalConfirmCallback: (() => void) | null = null;

  function openConfirmReplaceModal(onConfirm: () => void) {
    if (!confirmReplaceModal) {
      onConfirm();
      return;
    }
    pendingModalConfirmCallback = onConfirm;
    if (modalChkDontAsk) modalChkDontAsk.checked = false;
    confirmReplaceModal.classList.remove("hidden");
  }

  function closeConfirmReplaceModal() {
    if (!confirmReplaceModal) return;
    confirmReplaceModal.classList.add("hidden");
    pendingModalConfirmCallback = null;
  }

  function applyExampleCode(item: HelpItem) {
    const lang = getLanguage();
    recordState();
    editor.value = item.code[lang] || item.code["pt-br"];
    compileDiagram();
  }

  function loadExampleIntoEditor(item: HelpItem) {
    const currentCode = editor.value.trim();
    const isEmpty = !currentCode;
    const skipConfirm = sessionStorage.getItem(SESSION_KEY_SKIP_CONFIRM) === "true";

    if (isEmpty || skipConfirm) {
      applyExampleCode(item);
      return;
    }

    openConfirmReplaceModal(() => {
      applyExampleCode(item);
    });
  }

  function openBlankDiagram() {
    const lang = getLanguage();
    const minimalHeader = lang === "pt-br" ? MINIMAL_HEADER_PT : MINIMAL_HEADER_EN;
    const currentCode = editor.value.trim();
    const isEmptyOrMinimal = !currentCode || currentCode === MINIMAL_HEADER_PT.trim() || currentCode === MINIMAL_HEADER_EN.trim();
    const skipConfirm = sessionStorage.getItem(SESSION_KEY_SKIP_CONFIRM) === "true";

    const doReset = () => {
      recordState();
      importedFileBaseName = null;
      editor.value = minimalHeader;
      compileDiagram();
      syncModelNameUI();
    };

    if (isEmptyOrMinimal || skipConfirm) {
      doReset();
      return;
    }

    openConfirmReplaceModal(doReset);
  }

  function openBlankLogicalDiagram() {
    const lang = getLanguage();
    const minimalLogical = lang === "pt-br" ? MINIMAL_LOGICAL_PT : MINIMAL_LOGICAL_EN;
    const currentCode = editor.value.trim();
    const isEmptyOrMinimal =
      !currentCode ||
      currentCode === MINIMAL_HEADER_PT.trim() ||
      currentCode === MINIMAL_HEADER_EN.trim() ||
      currentCode === MINIMAL_LOGICAL_PT.trim() ||
      currentCode === MINIMAL_LOGICAL_EN.trim();
    const skipConfirm = sessionStorage.getItem(SESSION_KEY_SKIP_CONFIRM) === "true";

    const doReset = () => {
      recordState();
      importedFileBaseName = null;
      editor.value = minimalLogical;
      compileDiagram();
      syncModelNameUI();
    };

    if (isEmptyOrMinimal || skipConfirm) {
      doReset();
      return;
    }

    openConfirmReplaceModal(doReset);
  }

  if (btnNew) {
    btnNew.addEventListener("click", () => {
      openBlankDiagram();
    });
  }

  if (btnNewLogical) {
    btnNewLogical.addEventListener("click", () => {
      openBlankLogicalDiagram();
    });
  }

  function renderHelpItems() {
    if (!helpDrawerBody) return;
    const lang = getLanguage();
    const t = getTranslation() as any;
    const query = helpSearchQuery.trim().toLowerCase();

    const filtered = HELP_ITEMS.filter((item) => {
      if (activeHelpCategory !== "all" && item.category !== activeHelpCategory) {
        return false;
      }
      if (!query) return true;
      const title = (item.title[lang] || "").toLowerCase();
      const concept = (item.concept[lang] || "").toLowerCase();
      const notation = (item.notation[lang] || "").toLowerCase();
      const code = (item.code[lang] || "").toLowerCase();
      const badge = (item.badge[lang] || "").toLowerCase();
      return (
        title.includes(query) ||
        concept.includes(query) ||
        notation.includes(query) ||
        code.includes(query) ||
        badge.includes(query)
      );
    });

    if (filtered.length === 0) {
      helpDrawerBody.innerHTML = `
        <div class="help-empty-message">
          ${t.help?.noResults || "Nenhum exemplo encontrado para essa busca."}
        </div>
      `;
      return;
    }

    helpDrawerBody.innerHTML = "";

    for (const item of filtered) {
      const card = document.createElement("div");
      card.className = "help-card";
      card.dataset.id = item.id;

      const header = document.createElement("div");
      header.className = "help-card-header";
      header.innerHTML = `
        <span class="help-card-badge">${escapeHtml(item.badge[lang] || item.badge["pt-br"])}</span>
      `;

      const title = document.createElement("h3");
      title.className = "help-card-title";
      title.textContent = item.title[lang] || item.title["pt-br"];

      const concept = document.createElement("p");
      concept.className = "help-card-concept";
      concept.textContent = item.concept[lang] || item.concept["pt-br"];

      const notation = document.createElement("div");
      notation.className = "help-card-notation";
      notation.innerHTML = `
        <span class="help-card-notation-icon">📌</span>
        <span><strong>${t.help?.chenNotation || "Notação Chen:"}</strong> ${escapeHtml(item.notation[lang] || item.notation["pt-br"])}</span>
      `;

      const codeContainer = document.createElement("div");
      codeContainer.className = "help-card-code-container";
      const pre = document.createElement("pre");
      pre.className = "help-card-code";
      pre.textContent = item.code[lang] || item.code["pt-br"];
      codeContainer.appendChild(pre);

      const actions = document.createElement("div");
      actions.className = "help-card-actions";

      const btnLoad = document.createElement("button");
      btnLoad.className = "btn btn-primary";
      btnLoad.innerHTML = `<span>📥</span> ${t.help?.loadExample || "Carregar no Editor"}`;
      btnLoad.addEventListener("click", () => {
        loadExampleIntoEditor(item);
      });

      const btnCopyCode = document.createElement("button");
      btnCopyCode.className = "btn";
      btnCopyCode.innerHTML = `<span>📋</span> ${t.help?.copyCode || "Copiar Código"}`;
      btnCopyCode.addEventListener("click", () => {
        const snippet = item.code[lang] || item.code["pt-br"];
        navigator.clipboard.writeText(snippet).then(() => {
          btnCopyCode.innerHTML = `<span>✓</span> ${t.help?.copied || "Copiado!"}`;
          setTimeout(() => {
            btnCopyCode.innerHTML = `<span>📋</span> ${t.help?.copyCode || "Copiar Código"}`;
          }, 2000);
        });
      });

      actions.appendChild(btnLoad);
      actions.appendChild(btnCopyCode);

      card.appendChild(header);
      card.appendChild(title);
      card.appendChild(concept);
      card.appendChild(notation);
      card.appendChild(codeContainer);
      card.appendChild(actions);

      helpDrawerBody.appendChild(card);
    }
  }

  if (btnHelp) {
    btnHelp.addEventListener("click", () => {
      toggleHelpDrawer();
    });
  }

  if (btnCloseHelp) {
    btnCloseHelp.addEventListener("click", () => {
      toggleHelpDrawer(false);
    });
  }

  if (helpSearchInput) {
    helpSearchInput.addEventListener("input", () => {
      helpSearchQuery = helpSearchInput.value;
      if (btnClearSearch) {
        if (helpSearchQuery) {
          btnClearSearch.classList.remove("hidden");
        } else {
          btnClearSearch.classList.add("hidden");
        }
      }
      renderHelpItems();
    });
  }

  if (btnClearSearch) {
    btnClearSearch.addEventListener("click", () => {
      if (helpSearchInput) helpSearchInput.value = "";
      helpSearchQuery = "";
      btnClearSearch.classList.add("hidden");
      renderHelpItems();
      helpSearchInput?.focus();
    });
  }

  if (helpCategoriesBar) {
    const chips = helpCategoriesBar.querySelectorAll(".help-cat-chip");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeHelpCategory = (chip.getAttribute("data-cat") as HelpCategory) || "all";
        renderHelpItems();
      });
    });
  }

  // Modal Event Listeners
  if (modalBtnConfirm) {
    modalBtnConfirm.addEventListener("click", () => {
      if (modalChkDontAsk?.checked) {
        sessionStorage.setItem(SESSION_KEY_SKIP_CONFIRM, "true");
      }
      const cb = pendingModalConfirmCallback;
      closeConfirmReplaceModal();
      if (cb) cb();
    });
  }

  if (modalBtnCancel) {
    modalBtnCancel.addEventListener("click", () => {
      closeConfirmReplaceModal();
    });
  }

  if (modalBtnClose) {
    modalBtnClose.addEventListener("click", () => {
      closeConfirmReplaceModal();
    });
  }

  if (confirmReplaceModal) {
    confirmReplaceModal.addEventListener("click", (e) => {
      if (e.target === confirmReplaceModal) {
        closeConfirmReplaceModal();
      }
    });
  }

  // Welcome Onboarding Modal
  function closeWelcomeModal() {
    if (!welcomeModal) return;
    if (welcomeChkDontShow?.checked) {
      localStorage.setItem(STORAGE_KEY_SKIP_WELCOME, "true");
    }
    welcomeModal.classList.add("hidden");
  }

  function applyStarterTemplate(code: string) {
    recordState();
    editor.value = code;
    compileDiagram();
    closeWelcomeModal();
  }

  if (welcomeCardBlank) {
    welcomeCardBlank.addEventListener("click", () => {
      const lang = getLanguage();
      applyStarterTemplate(lang === "pt-br" ? MINIMAL_HEADER_PT : MINIMAL_HEADER_EN);
    });
  }

  if (welcomeCardLogicalBlank) {
    welcomeCardLogicalBlank.addEventListener("click", () => {
      const lang = getLanguage();
      applyStarterTemplate(lang === "pt-br" ? MINIMAL_LOGICAL_PT : MINIMAL_LOGICAL_EN);
    });
  }

  if (welcomeCardLogicalExample) {
    welcomeCardLogicalExample.addEventListener("click", () => {
      const lang = getLanguage();
      applyStarterTemplate(lang === "pt-br" ? STARTER_LOGICAL_PT : STARTER_LOGICAL_EN);
    });
  }

  if (welcomeCardEntity) {
    welcomeCardEntity.addEventListener("click", () => {
      const lang = getLanguage();
      const item = HELP_ITEMS.find((i) => i.id === "strong-entity");
      if (item) {
        applyStarterTemplate(item.code[lang] || item.code["pt-br"]);
      }
    });
  }

  if (welcomeCardRel) {
    welcomeCardRel.addEventListener("click", () => {
      const lang = getLanguage();
      const item = HELP_ITEMS.find((i) => i.id === "rel-one-to-many");
      if (item) {
        applyStarterTemplate(item.code[lang] || item.code["pt-br"]);
      }
    });
  }

  if (welcomeCardMore) {
    welcomeCardMore.addEventListener("click", () => {
      closeWelcomeModal();
      toggleHelpDrawer(true);
    });
  }

  if (welcomeBtnClose) {
    welcomeBtnClose.addEventListener("click", () => {
      closeWelcomeModal();
    });
  }

  if (welcomeBtnStart) {
    welcomeBtnStart.addEventListener("click", () => {
      closeWelcomeModal();
    });
  }

  if (welcomeModal) {
    welcomeModal.addEventListener("click", (e) => {
      if (e.target === welcomeModal) {
        closeWelcomeModal();
      }
    });
  }

  // Language Initialization
  const currentLang = initLanguage();
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener("change", () => {
      const newLang = langSelect.value as "pt-br" | "en";
      const oldLang = getLanguage();
      setLanguage(newLang);
      applyI18n();

      // If the editor still has the initial starter diagram of the other language, switch it
      const currentCode = editor.value.trim();
      const isPtInitial = currentCode === MINIMAL_HEADER_PT.trim() || currentCode === DEFAULT_DIAGRAM_PT.trim() || !currentCode;
      const isEnInitial = currentCode === MINIMAL_HEADER_EN.trim() || currentCode === DEFAULT_DIAGRAM_EN.trim() || !currentCode;
      if (oldLang === "pt-br" && isPtInitial) {
        editor.value = MINIMAL_HEADER_EN;
        compileDiagram();
      } else if (oldLang === "en" && isEnInitial) {
        editor.value = MINIMAL_HEADER_PT;
        compileDiagram();
      } else {
        compileDiagram();
      }
    });
  }

  // Load starter diagram if editor is empty
  if (!editor.value.trim()) {
    editor.value = currentLang === "pt-br" ? MINIMAL_HEADER_PT : MINIMAL_HEADER_EN;
  }

  applyI18n();

  // Handle #/convert?in=<base64>&output=PNG|SVG|SQL hash route
  function handleHashRoute(): boolean {
    const req = parseConvertHash(window.location.hash);
    if (!req) {
      hideConvertView();
      return false;
    }

    // Suppress welcome modal when entering via direct conversion link
    welcomeModal?.classList.add("hidden");

    void runConvertRoute(req, {
      onOpenInEditor: (dsl, theme, notation) => {
        if (theme && themeSelect) {
          themeSelect.value = theme;
          updateBodyThemeClass();
          localStorage.setItem(STORAGE_KEY_THEME, theme);
        }
        if (notation && logicalNotationSelect) {
          logicalNotation = notation;
          logicalNotationSelect.value = notation;
          localStorage.setItem(STORAGE_KEY_LOGICAL_NOTATION, notation);
        }
        recordState();
        currentZoom = 1.0;
        panX = 0;
        panY = 0;
        editor.value = dsl;
        compileDiagram();
      }
    });
    return true;
  }

  window.addEventListener("hashchange", () => {
    handleHashRoute();
  });

  const isConvertRoute = handleHashRoute();

  // Show welcome modal if not skipped and not on #/convert route
  const skipWelcome = localStorage.getItem(STORAGE_KEY_SKIP_WELCOME) === "true";
  if (!isConvertRoute && !skipWelcome && welcomeModal) {
    welcomeModal.classList.remove("hidden");
  }

  // Set initial cursor state
  preview.style.cursor = "default";
  preview.parentElement?.classList.remove("tool-pan", "is-panning");

  // Initial grid visual state
  updateGridVisual();

  // Initial compile run
  compileDiagram();
});
