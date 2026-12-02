import {
  ConvertOutputFormat,
  ConvertNotation,
  ConvertRequest,
  ConvertTheme,
  decodeDslFromBase64
} from "./convert-url";
import {
  generateDiagramSql,
  renderDiagramSvg,
  stringToBase64Utf8,
  svgToPngResult,
  triggerBlobDownload
} from "./exporter";
import {
  detectDiagramKind,
  parseDSL,
  parseLogicalDSL,
  slugifyDiagramTitle
} from "../src/index";
import { getTranslation } from "./i18n";

export interface NekoConvertGlobalResult {
  status: "loading" | "ready" | "error";
  output?: ConvertOutputFormat;
  mime?: string;
  filename?: string;
  base64?: string;
  text?: string;
  width?: number;
  height?: number;
  error?: string;
}

export interface ConvertViewCallbacks {
  onOpenInEditor: (dsl: string, theme?: ConvertTheme, notation?: ConvertNotation) => void;
}

declare global {
  interface Window {
    __NEKO_CONVERT_RESULT__?: NekoConvertGlobalResult;
  }
}

let activeDownloadBlob: Blob | null = null;
let activeDownloadFilename = "neko-diagram.svg";
let activeDecodedDsl = "";
let activeTheme: ConvertTheme | undefined;
let activeNotation: ConvertNotation | undefined;
let activeCallbacks: ConvertViewCallbacks | null = null;
let initializedListeners = false;

function getConvertViewStrings() {
  const t = getTranslation() as any;
  return (
    t.convertView || {
      title: "Conversor via URL",
      loading: "Convertendo diagrama...",
      readyAuto: "Conversão concluída! O download foi iniciado automaticamente.",
      readyNoDownload: "Conversão concluída! Pronto para visualização ou download.",
      errorTitle: "Falha na conversão",
      btnDownloadAgain: "Baixar novamente",
      btnOpenEditor: "Abrir no Editor",
      btnBackEditor: "Ir para o Editor"
    }
  );
}

function getOverlayElements() {
  return {
    overlay: document.getElementById("convert-view-overlay") as HTMLDivElement | null,
    title: document.getElementById("convert-view-title") as HTMLElement | null,
    statusText: document.getElementById("convert-view-status") as HTMLElement | null,
    metaText: document.getElementById("convert-view-meta") as HTMLElement | null,
    previewBox: document.getElementById("convert-view-preview") as HTMLDivElement | null,
    outputImg: document.getElementById("convert-output-img") as HTMLImageElement | null,
    outputSvg: document.getElementById("convert-output-svg") as HTMLDivElement | null,
    outputSqlWrap: document.getElementById("convert-output-sql-wrap") as HTMLPreElement | null,
    outputSqlCode: document.getElementById("convert-output-sql") as HTMLElement | null,
    outputBase64: document.getElementById("convert-output-base64") as HTMLTextAreaElement | null,
    errorBox: document.getElementById("convert-view-error") as HTMLDivElement | null,
    errorTitle: document.getElementById("convert-view-error-title") as HTMLElement | null,
    errorMessage: document.getElementById("convert-view-error-message") as HTMLElement | null,
    btnDownload: document.getElementById("convert-view-btn-download") as HTMLButtonElement | null,
    btnDownloadLabel: document.getElementById("lbl-convert-view-download") as HTMLElement | null,
    btnOpenEditor: document.getElementById("convert-view-btn-open-editor") as HTMLButtonElement | null,
    btnOpenEditorLabel: document.getElementById("lbl-convert-view-open-editor") as HTMLElement | null
  };
}

function ensureListeners() {
  if (initializedListeners) return;
  initializedListeners = true;

  const els = getOverlayElements();

  els.btnDownload?.addEventListener("click", () => {
    if (activeDownloadBlob) {
      triggerBlobDownload(activeDownloadBlob, activeDownloadFilename);
    }
  });

  els.btnOpenEditor?.addEventListener("click", (e) => {
    e.preventDefault();
    const dslToLoad = activeDecodedDsl;
    const themeToApply = activeTheme;
    const notationToApply = activeNotation;

    hideConvertView();

    try {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.hash = "";
      if (cleanUrl.pathname.startsWith("//")) {
        cleanUrl.pathname = cleanUrl.pathname.replace(/^\/+/, "/");
      }
      window.history.replaceState(null, "", cleanUrl.toString());
    } catch {
      try {
        window.location.hash = "";
      } catch {
        // Ignore restricted history/location environments
      }
    }

    if (activeCallbacks && dslToLoad) {
      activeCallbacks.onOpenInEditor(dslToLoad, themeToApply, notationToApply);
    }
  });
}

export function hideConvertView(): void {
  const { overlay } = getOverlayElements();
  if (overlay) {
    overlay.classList.add("hidden");
  }
}

export function applyConvertViewI18n(): void {
  const els = getOverlayElements();
  const s = getConvertViewStrings();
  if (els.title) els.title.textContent = s.title;
  if (els.errorTitle) els.errorTitle.textContent = s.errorTitle;
  if (els.btnDownloadLabel) els.btnDownloadLabel.textContent = s.btnDownloadAgain;
  if (els.btnOpenEditorLabel) {
    els.btnOpenEditorLabel.textContent = activeDecodedDsl ? s.btnOpenEditor : s.btnBackEditor;
  }
}

function resetPreview(els: ReturnType<typeof getOverlayElements>) {
  els.outputImg?.classList.add("hidden");
  if (els.outputImg) els.outputImg.removeAttribute("src");
  els.outputSvg?.classList.add("hidden");
  if (els.outputSvg) els.outputSvg.innerHTML = "";
  els.outputSqlWrap?.classList.add("hidden");
  if (els.outputSqlCode) els.outputSqlCode.textContent = "";
  if (els.outputBase64) els.outputBase64.value = "";
  els.errorBox?.classList.add("hidden");
  els.previewBox?.classList.remove("hidden");
}

function showConvertError(els: ReturnType<typeof getOverlayElements>, message: string) {
  const s = getConvertViewStrings();
  activeDownloadBlob = null;

  if (els.overlay) {
    els.overlay.dataset.status = "error";
    els.overlay.removeAttribute("data-output");
    els.overlay.removeAttribute("data-mime");
    els.overlay.removeAttribute("data-filename");
  }
  if (els.statusText) els.statusText.textContent = s.errorTitle;
  if (els.metaText) els.metaText.textContent = "";
  els.previewBox?.classList.add("hidden");
  els.errorBox?.classList.remove("hidden");
  if (els.errorTitle) els.errorTitle.textContent = s.errorTitle;
  if (els.errorMessage) els.errorMessage.textContent = message;
  if (els.btnDownload) els.btnDownload.classList.add("hidden");
  if (els.btnOpenEditorLabel) {
    els.btnOpenEditorLabel.textContent = activeDecodedDsl ? s.btnOpenEditor : s.btnBackEditor;
  }

  window.__NEKO_CONVERT_RESULT__ = {
    status: "error",
    error: message
  };
}

/**
 * Executes a `#/convert` request, renders preview + deterministic DOM/JS contract,
 * and triggers automatic file download when `req.download` is true.
 */
export async function runConvertRoute(
  req: ConvertRequest,
  callbacks: ConvertViewCallbacks
): Promise<void> {
  activeCallbacks = callbacks;
  ensureListeners();

  const els = getOverlayElements();
  if (!els.overlay) return;

  const s = getConvertViewStrings();
  activeDownloadBlob = null;
  activeDecodedDsl = "";
  activeTheme = req.theme;
  activeNotation = req.notation;

  applyConvertViewI18n();
  resetPreview(els);

  els.overlay.classList.remove("hidden");
  els.overlay.dataset.status = "loading";
  els.overlay.dataset.output = req.output;
  if (els.statusText) els.statusText.textContent = s.loading;
  if (els.metaText) els.metaText.textContent = "";
  if (els.btnDownload) els.btnDownload.classList.add("hidden");

  window.__NEKO_CONVERT_RESULT__ = {
    status: "loading",
    output: req.output
  };

  try {
    if (req.parseError) {
      throw new Error(req.parseError);
    }

    const dsl = decodeDslFromBase64(req.rawIn);
    if (!dsl.trim()) {
      throw new Error("Decoded DSL content is empty.");
    }
    activeDecodedDsl = dsl;
    if (els.btnOpenEditorLabel) els.btnOpenEditorLabel.textContent = s.btnOpenEditor;

    // Derive default filename from diagram's inline title when `?filename=` wasn't customized
    let resolvedBaseFilename = req.filename;
    if (resolvedBaseFilename === "neko-diagram") {
      try {
        const dKind = detectDiagramKind(dsl);
        const parsedTitle =
          dKind === "logical"
            ? parseLogicalDSL(dsl).config.title
            : parseDSL(dsl).config.title;
        if (parsedTitle && parsedTitle.trim()) {
          resolvedBaseFilename = slugifyDiagramTitle(parsedTitle, "neko-diagram");
        }
      } catch {
        // Keep fallback filename on parse errors
      }
    }

    if (req.output === "sql") {
      const { sql, dialect: effectiveDialect } = generateDiagramSql(
        dsl,
        req.dialectExplicit ? req.dialect : undefined
      );
      const mime = "text/sql";
      const fullFilename = `${resolvedBaseFilename}-${effectiveDialect}.sql`;
      const blob = new Blob([sql], { type: "text/sql;charset=utf-8" });
      const base64 = stringToBase64Utf8(sql);

      activeDownloadBlob = blob;
      activeDownloadFilename = fullFilename;

      if (els.outputSqlCode) els.outputSqlCode.textContent = sql;
      els.outputSqlWrap?.classList.remove("hidden");
      if (els.outputBase64) els.outputBase64.value = base64;

      els.overlay.dataset.status = "ready";
      els.overlay.dataset.output = "sql";
      els.overlay.dataset.mime = mime;
      els.overlay.dataset.filename = fullFilename;

      if (els.statusText) els.statusText.textContent = req.download ? s.readyAuto : s.readyNoDownload;
      if (els.metaText) els.metaText.textContent = `${fullFilename} · SQL (${effectiveDialect})`;
      if (els.btnDownload) els.btnDownload.classList.remove("hidden");

      window.__NEKO_CONVERT_RESULT__ = {
        status: "ready",
        output: "sql",
        mime,
        filename: fullFilename,
        base64,
        text: sql
      };

      if (req.download) {
        triggerBlobDownload(blob, fullFilename);
      }
      return;
    }

    const { svg, effectiveTheme } = renderDiagramSvg(dsl, {
      theme: req.theme,
      notation: req.notation
    });

    if (req.output === "svg") {
      const mime = "image/svg+xml";
      const fullFilename = `${resolvedBaseFilename}.svg`;
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const base64 = stringToBase64Utf8(svg);

      activeDownloadBlob = blob;
      activeDownloadFilename = fullFilename;

      if (els.outputSvg) els.outputSvg.innerHTML = svg;
      els.outputSvg?.classList.remove("hidden");
      if (els.outputBase64) els.outputBase64.value = base64;

      els.overlay.dataset.status = "ready";
      els.overlay.dataset.output = "svg";
      els.overlay.dataset.mime = mime;
      els.overlay.dataset.filename = fullFilename;

      if (els.statusText) els.statusText.textContent = req.download ? s.readyAuto : s.readyNoDownload;
      if (els.metaText) els.metaText.textContent = `${fullFilename} · SVG · ${effectiveTheme}`;
      if (els.btnDownload) els.btnDownload.classList.remove("hidden");

      window.__NEKO_CONVERT_RESULT__ = {
        status: "ready",
        output: "svg",
        mime,
        filename: fullFilename,
        base64,
        text: svg
      };

      if (req.download) {
        triggerBlobDownload(blob, fullFilename);
      }
      return;
    }

    // PNG output
    const png = await svgToPngResult(svg, effectiveTheme, req.scale);
    const mime = "image/png";
    const fullFilename = `${resolvedBaseFilename}.png`;

    activeDownloadBlob = png.blob;
    activeDownloadFilename = fullFilename;

    if (els.outputImg) {
      els.outputImg.src = png.dataUrl;
      els.outputImg.classList.remove("hidden");
    }
    if (els.outputBase64) els.outputBase64.value = png.base64;

    els.overlay.dataset.status = "ready";
    els.overlay.dataset.output = "png";
    els.overlay.dataset.mime = mime;
    els.overlay.dataset.filename = fullFilename;

    if (els.statusText) els.statusText.textContent = req.download ? s.readyAuto : s.readyNoDownload;
    if (els.metaText) {
      els.metaText.textContent = `${fullFilename} · PNG ${png.width}×${png.height}px (${req.scale}x) · ${effectiveTheme}`;
    }
    if (els.btnDownload) els.btnDownload.classList.remove("hidden");

    window.__NEKO_CONVERT_RESULT__ = {
      status: "ready",
      output: "png",
      mime,
      filename: fullFilename,
      base64: png.base64,
      width: png.width,
      height: png.height
    };

    if (req.download) {
      triggerBlobDownload(png.blob, fullFilename);
    }
  } catch (err: any) {
    showConvertError(els, err?.message || String(err));
  }
}
