import { drawNoteSVG } from "../note-renderer";
import {
  LogicalCardinality,
  LogicalNotation,
  LogicalRenderOptions,
  PositionedLogicalGraph,
  PositionedLogicalRelation,
  PositionedLogicalTable,
  PositionedLogicalView,
  PositionedLogicalViewDependency
} from "./types";
import { getViewBadge } from "./layout";

const LOGICAL_THEMES: Record<string, string> = {
  default: `
    :root {
      --logical-bg: #ffffff;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #1e88e5;
      --logical-header-fill: #e3f2fd;
      --logical-header-text: #0d47a1;
      --logical-row-alt: #f8fafc;
      --logical-row-divider: #e2e8f0;
      --logical-col-text: #1e293b;
      --logical-type-text: #64748b;
      --logical-pk-bg: #fef3c7;
      --logical-pk-text: #b45309;
      --logical-fk-bg: #dbeafe;
      --logical-fk-text: #1d4ed8;
      --logical-flag-text: #64748b;
      --logical-line: #37474f;
      --logical-line-text: #1e293b;
      --logical-label-bg: #ffffff;
      --logical-view-stroke: #7c3aed;
      --logical-view-header-fill: #f3e8ff;
      --logical-view-header-text: #5b21b6;
      --logical-view-badge-bg: #7c3aed;
      --logical-view-badge-text: #ffffff;
    }
  `,
  dark: `
    :root {
      --logical-bg: #121212;
      --logical-table-fill: #1e1e1e;
      --logical-table-stroke: #FF5A43;
      --logical-header-fill: #2a1d1c;
      --logical-header-text: #ffd6ce;
      --logical-row-alt: #242424;
      --logical-row-divider: #333333;
      --logical-col-text: #e2e8f0;
      --logical-type-text: #94a3b8;
      --logical-pk-bg: #451a03;
      --logical-pk-text: #fbbf24;
      --logical-fk-bg: #1e3a5f;
      --logical-fk-text: #93c5fd;
      --logical-flag-text: #94a3b8;
      --logical-line: #90a4ae;
      --logical-line-text: #e2e8f0;
      --logical-label-bg: #1e1e1e;
      --logical-view-stroke: #c084fc;
      --logical-view-header-fill: #2e1065;
      --logical-view-header-text: #f3e8ff;
      --logical-view-badge-bg: #c084fc;
      --logical-view-badge-text: #2e1065;
    }
  `,
  forest: `
    :root {
      --logical-bg: #f4f6f0;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #2e7d32;
      --logical-header-fill: #e8f5e9;
      --logical-header-text: #1b5e20;
      --logical-row-alt: #f7faf6;
      --logical-row-divider: #dce5d8;
      --logical-col-text: #263238;
      --logical-type-text: #546e7a;
      --logical-pk-bg: #fff8e1;
      --logical-pk-text: #e65100;
      --logical-fk-bg: #e8f5e9;
      --logical-fk-text: #2e7d32;
      --logical-flag-text: #607d8b;
      --logical-line: #4e342e;
      --logical-line-text: #3e2723;
      --logical-label-bg: #f4f6f0;
      --logical-view-stroke: #00796b;
      --logical-view-header-fill: #e0f2f1;
      --logical-view-header-text: #004d40;
      --logical-view-badge-bg: #00796b;
      --logical-view-badge-text: #ffffff;
    }
  `,
  neutral: `
    :root {
      --logical-bg: #ffffff;
      --logical-table-fill: #ffffff;
      --logical-table-stroke: #000000;
      --logical-header-fill: #efefef;
      --logical-header-text: #000000;
      --logical-row-alt: #fafafa;
      --logical-row-divider: #d4d4d4;
      --logical-col-text: #000000;
      --logical-type-text: #404040;
      --logical-pk-bg: #e5e5e5;
      --logical-pk-text: #000000;
      --logical-fk-bg: #e5e5e5;
      --logical-fk-text: #000000;
      --logical-flag-text: #525252;
      --logical-line: #000000;
      --logical-line-text: #000000;
      --logical-label-bg: #ffffff;
      --logical-view-stroke: #000000;
      --logical-view-header-fill: #e5e5e5;
      --logical-view-header-text: #000000;
      --logical-view-badge-bg: #000000;
      --logical-view-badge-text: #ffffff;
    }
  `
};

const LOGICAL_BASE_STYLES = `
  svg.logical-er-diagram {
    background-color: var(--logical-bg);
    font-family: 'Outfit', 'Inter', 'Segoe UI', Roboto, sans-serif;
  }
  svg.logical-er-diagram.interactive {
    background-color: transparent !important;
  }
  .logical-table-card {
    fill: var(--logical-table-fill);
    stroke: var(--logical-table-stroke);
    stroke-width: 1.8px;
  }
  .logical-table-header {
    fill: var(--logical-header-fill);
  }
  .logical-table-header-line {
    stroke: var(--logical-table-stroke);
    stroke-width: 1.4px;
  }
  .logical-table-title {
    fill: var(--logical-header-text);
    font-size: 13px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-view-card {
    fill: var(--logical-table-fill);
    stroke: var(--logical-view-stroke);
    stroke-width: 1.8px;
    stroke-dasharray: 6 3;
  }
  .logical-view-header {
    fill: var(--logical-view-header-fill);
  }
  .logical-view-header-line {
    stroke: var(--logical-view-stroke);
    stroke-width: 1.4px;
    stroke-dasharray: 6 3;
  }
  .logical-view-title {
    fill: var(--logical-view-header-text);
    font-size: 13px;
    font-weight: 700;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-view-icon {
    fill: none;
    stroke: var(--logical-view-header-text);
    stroke-width: 1.5px;
  }
  .logical-view-badge-bg {
    fill: var(--logical-view-badge-bg);
  }
  .logical-view-badge-text {
    fill: var(--logical-view-badge-text);
    font-size: 9.5px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-view-dep-path {
    fill: none;
    stroke: var(--logical-view-stroke);
    stroke-width: 1.8px;
    stroke-dasharray: 5 4;
  }
  .logical-view-dep-arrow {
    fill: var(--logical-bg);
    stroke: var(--logical-view-stroke);
    stroke-width: 1.8px;
    stroke-linejoin: round;
  }
  .logical-row-alt {
    fill: var(--logical-row-alt);
  }
  .logical-row-divider {
    stroke: var(--logical-row-divider);
    stroke-width: 1px;
  }
  .logical-col-name {
    fill: var(--logical-col-text);
    font-size: 12px;
    font-weight: 500;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-col-name.is-pk {
    font-weight: 700;
    text-decoration: underline;
  }
  .logical-col-type {
    fill: var(--logical-type-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 11px;
    text-anchor: end;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-badge-pk-bg {
    fill: var(--logical-pk-bg);
  }
  .logical-badge-pk-text {
    fill: var(--logical-pk-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-badge-fk-bg {
    fill: var(--logical-fk-bg);
  }
  .logical-badge-fk-text {
    fill: var(--logical-fk-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-flag-text {
    fill: var(--logical-flag-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 9px;
    font-weight: 600;
    text-anchor: end;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-empty-cols {
    fill: var(--logical-type-text);
    font-size: 11px;
    font-style: italic;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .logical-edge-path {
    fill: none;
    stroke: var(--logical-line);
    stroke-width: 1.8px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .logical-edge-path.non-identifying {
    stroke-dasharray: 6 4;
  }
  .logical-edge-hit {
    fill: none;
    stroke: transparent;
    stroke-width: 14px;
    cursor: pointer;
  }
  .logical-note-link {
    stroke: var(--logical-line);
    stroke-width: 1.6px;
    stroke-dasharray: 4 4;
    stroke-linecap: round;
    fill: none;
    opacity: 0.78;
  }
  .edge-group.selected .logical-note-link {
    stroke: #FF5A43 !important;
    stroke-width: 2.6px !important;
    opacity: 1 !important;
  }
  .logical-crowsfoot-stroke {
    fill: none;
    stroke: var(--logical-line);
    stroke-width: 1.8px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .logical-crowsfoot-circle {
    fill: var(--logical-label-bg);
    stroke: var(--logical-line);
    stroke-width: 1.8px;
  }
  .diagram-title-text {
    fill: var(--logical-header-text);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .diagram-title-underline {
    stroke: var(--logical-table-stroke);
    stroke-width: 2px;
    stroke-linecap: round;
    opacity: 0.45;
  }
  .logical-card-label {
    fill: var(--logical-line-text);
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    paint-order: stroke;
    stroke: var(--logical-label-bg);
    stroke-width: 4px;
    stroke-linejoin: round;
    user-select: none;
  }
  .logical-rel-label {
    fill: var(--logical-line-text);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    paint-order: stroke;
    stroke: var(--logical-label-bg);
    stroke-width: 5px;
    stroke-linejoin: round;
    user-select: none;
  }
  .node-group.interactive {
    cursor: move;
  }
  .node-group.interactive.selected .logical-table-card,
  .node-group.interactive.selected .logical-view-card,
  .node-group.interactive.selected .diagram-note-body {
    stroke: #FF5A43 !important;
    stroke-width: 3px !important;
  }
  .edge-group.selected .logical-edge-path,
  .edge-group.selected .logical-view-dep-path,
  .edge-group.selected .logical-view-dep-arrow,
  .edge-group.selected .logical-crowsfoot-stroke {
    stroke: #FF5A43 !important;
    stroke-width: 2.6px !important;
  }
  .edge-group.selected .logical-crowsfoot-circle {
    stroke: #FF5A43 !important;
  }
  .node-group.interactive .conn-port {
    fill: #ffffff;
    stroke: #FF5A43;
    stroke-width: 1.5px;
    opacity: 0;
    transition: opacity 0.15s ease;
    cursor: crosshair;
  }
  .node-group.interactive:hover .conn-port,
  .node-group.interactive .conn-port:hover {
    opacity: 0.9;
  }
`;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatNumericCardinality(card: LogicalCardinality): string {
  switch (card) {
    case "1":
      return "(1,1)";
    case "0..1":
      return "(0,1)";
    case "1..N":
      return "(1,n)";
    case "0..N":
      return "(0,n)";
  }
}

function getSideNormal(side: "left" | "right" | "top" | "bottom"): { ux: number; uy: number } {
  switch (side) {
    case "left":
      return { ux: -1, uy: 0 };
    case "right":
      return { ux: 1, uy: 0 };
    case "top":
      return { ux: 0, uy: -1 };
    case "bottom":
      return { ux: 0, uy: 1 };
  }
}

function drawCrowsFootSymbol(
  pt: { x: number; y: number; side: "left" | "right" | "top" | "bottom" },
  card: LogicalCardinality
): string {
  const { ux, uy } = getSideNormal(pt.side);
  // Perpendicular vector
  const nx = -uy;
  const ny = ux;
  const p = (dist: number, perp: number) => ({
    x: Number((pt.x + ux * dist + nx * perp).toFixed(1)),
    y: Number((pt.y + uy * dist + ny * perp).toFixed(1))
  });

  const tick = (dist: number, halfLen = 7) => {
    const a = p(dist, -halfLen);
    const b = p(dist, halfLen);
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="logical-crowsfoot-stroke" />`;
  };

  const circle = (dist: number, r = 4.5) => {
    const c = p(dist, 0);
    return `<circle cx="${c.x}" cy="${c.y}" r="${r}" class="logical-crowsfoot-circle" />`;
  };

  const foot = (fanDist = 13, halfSpread = 7.5) => {
    const apex = p(fanDist, 0);
    const top = p(1, -halfSpread);
    const bot = p(1, halfSpread);
    return `<path d="M ${top.x} ${top.y} L ${apex.x} ${apex.y} L ${bot.x} ${bot.y}" class="logical-crowsfoot-stroke" />`;
  };

  switch (card) {
    case "1":
      return `${tick(7, 7)}\n    ${tick(13, 7)}`;
    case "0..1":
      return `${tick(7, 7)}\n    ${circle(16.5, 4.5)}`;
    case "1..N":
      return `${foot(13, 7.5)}\n    ${tick(16, 7)}`;
    case "0..N":
      return `${foot(13, 7.5)}\n    ${circle(20, 4.5)}`;
  }
}

function drawNumericCardLabel(
  pt: { x: number; y: number; side: "left" | "right" | "top" | "bottom" },
  card: LogicalCardinality,
  hasCrowsFoot: boolean
): string {
  const { ux, uy } = getSideNormal(pt.side);
  const dist = hasCrowsFoot ? 34 : 24;
  // Offset neatly perpendicular to stub so it doesn't sit on top of the line
  const offsetX = ux !== 0 ? ux * dist : 22;
  const offsetY = uy !== 0 ? uy * dist : -13;
  const lx = Number((pt.x + offsetX).toFixed(1));
  const ly = Number((pt.y + offsetY).toFixed(1));

  return `<text x="${lx}" y="${ly}" class="logical-card-label">${formatNumericCardinality(card)}</text>`;
}

type AnchorPoint = { x: number; y: number; side: "left" | "right" | "top" | "bottom" };

/** Orthogonal path between two card anchors, plus the point where a label fits. */
function routeEdge(
  s: AnchorPoint,
  e: AnchorPoint,
  isSelfLoop: boolean
): { d: string; midX: number; midY: number } {
  const sNorm = getSideNormal(s.side);
  const eNorm = getSideNormal(e.side);
  const stub = 28;

  const s1 = { x: s.x + sNorm.ux * stub, y: s.y + sNorm.uy * stub };
  const e1 = { x: e.x + eNorm.ux * stub, y: e.y + eNorm.uy * stub };

  let d: string;
  let midX: number;
  let midY: number;

  if (isSelfLoop) {
    // Self-relation loop cleanly around bottom-right corner
    const cornerX = s1.x + 24;
    const cornerY = e1.y + 24;
    d = `M ${s.x} ${s.y} L ${cornerX} ${s.y} L ${cornerX} ${cornerY} L ${e.x} ${cornerY} L ${e.x} ${e.y}`;
    midX = cornerX;
    midY = (s.y + cornerY) / 2;
  } else if (
    (s.side === "left" || s.side === "right") &&
    (e.side === "left" || e.side === "right")
  ) {
    const mx = Number(((s1.x + e1.x) / 2).toFixed(1));
    d = `M ${s.x} ${s.y} L ${s1.x} ${s1.y} L ${mx} ${s1.y} L ${mx} ${e1.y} L ${e1.x} ${e1.y} L ${e.x} ${e.y}`;
    midX = mx;
    midY = (s1.y + e1.y) / 2;
  } else if (
    (s.side === "top" || s.side === "bottom") &&
    (e.side === "top" || e.side === "bottom")
  ) {
    const my = Number(((s1.y + e1.y) / 2).toFixed(1));
    d = `M ${s.x} ${s.y} L ${s1.x} ${s1.y} L ${s1.x} ${my} L ${e1.x} ${my} L ${e1.x} ${e1.y} L ${e.x} ${e.y}`;
    midX = (s1.x + e1.x) / 2;
    midY = my;
  } else {
    d = `M ${s.x} ${s.y} L ${s1.x} ${s1.y} L ${e1.x} ${e1.y} L ${e.x} ${e.y}`;
    midX = (s1.x + e1.x) / 2;
    midY = (s1.y + e1.y) / 2;
  }

  return { d, midX, midY };
}

export function renderLogicalRelationInner(
  rel: PositionedLogicalRelation,
  notation: LogicalNotation
): string {
  const s = rel.startPoint;
  const e = rel.endPoint;
  const { d, midX, midY } = routeEdge(s, e, rel.from === rel.to);

  const showCrowsFoot = notation === "crowsfoot" || notation === "both";
  const showNumeric = notation === "numeric" || notation === "both";

  const dashedClass = rel.identifying ? "" : " non-identifying";
  let parts = `    <path d="${d}" class="logical-edge-hit" />\n`;
  parts += `    <path d="${d}" class="logical-edge-path${dashedClass}" />\n`;

  if (showCrowsFoot) {
    parts += `    ${drawCrowsFootSymbol(s, rel.fromCard)}\n`;
    parts += `    ${drawCrowsFootSymbol(e, rel.toCard)}\n`;
  }

  if (showNumeric) {
    parts += `    ${drawNumericCardLabel(s, rel.fromCard, showCrowsFoot)}\n`;
    parts += `    ${drawNumericCardLabel(e, rel.toCard, showCrowsFoot)}\n`;
  }

  if (rel.label) {
    parts += `    <text x="${midX.toFixed(1)}" y="${(midY - 8).toFixed(1)}" class="logical-rel-label">${escapeXml(rel.label)}</text>\n`;
  }

  return parts;
}

function drawLogicalRelation(
  rel: PositionedLogicalRelation,
  notation: LogicalNotation
): string {
  let parts = `  <g class="edge-group logical-edge" data-id="${escapeXml(rel.id)}" data-from="${escapeXml(rel.from)}" data-to="${escapeXml(rel.to)}">\n`;
  parts += renderLogicalRelationInner(rel, notation);
  parts += `  </g>\n`;
  return parts;
}

/** Inner markup of a `Source ..> View` arrow; also used to redraw it while dragging. */
export function renderLogicalViewDependencyInner(dep: PositionedLogicalViewDependency): string {
  const e = dep.endPoint;
  const { ux, uy } = getSideNormal(e.side);
  const len = 12;
  const half = 6;
  // The line stops at the arrow base; the hit area runs up to the card
  const base = { x: e.x + ux * len, y: e.y + uy * len, side: e.side };
  const hit = routeEdge(dep.startPoint, e, false).d;
  const { d } = routeEdge(dep.startPoint, base, false);
  const a = `${base.x - uy * half} ${base.y + ux * half}`;
  const b = `${base.x + uy * half} ${base.y - ux * half}`;

  return (
    `    <path d="${hit}" class="logical-edge-hit" />\n` +
    `    <path d="${d}" class="logical-view-dep-path" />\n` +
    `    <path d="M ${a} L ${e.x} ${e.y} L ${b} Z" class="logical-view-dep-arrow" />\n`
  );
}

function drawConnectionPorts(box: { x: number; y: number; width: number; height: number }): string {
  const left = box.x - box.width / 2;
  const top = box.y - box.height / 2;
  return (
    `    <circle cx="${box.x}" cy="${top}" r="6" class="conn-port port-top" data-port="top" />\n` +
    `    <circle cx="${left + box.width}" cy="${box.y}" r="6" class="conn-port port-right" data-port="right" />\n` +
    `    <circle cx="${box.x}" cy="${top + box.height}" r="6" class="conn-port port-bottom" data-port="bottom" />\n` +
    `    <circle cx="${left}" cy="${box.y}" r="6" class="conn-port port-left" data-port="left" />\n`
  );
}

/** Rounded-top header strip shared by table and view cards. */
function headerStripPath(left: number, top: number, w: number, hh: number, r: number): string {
  return `M ${left + r} ${top} L ${left + w - r} ${top} Q ${left + w} ${top} ${left + w} ${top + r} L ${left + w} ${top + hh} L ${left} ${top + hh} L ${left} ${top + r} Q ${left} ${top} ${left + r} ${top} Z`;
}

function drawLogicalView(view: PositionedLogicalView, interactive: boolean): string {
  const left = view.x - view.width / 2;
  const top = view.y - view.height / 2;
  const w = view.width;
  const h = view.height;
  const hh = view.headerHeight;
  const rh = view.rowHeight;
  const r = 10;
  const midY = top + hh / 2;

  const styleAttr = (prop: string, value?: string | null) =>
    value ? ` style="${prop}: ${escapeXml(value)};"` : "";
  const strokeAttr = styleAttr("stroke", view.style?.stroke);
  const badge = getViewBadge(view.materialized);
  const badgeX = left + w - 10 - badge.width;

  let out = `  <g id="node_${escapeXml(view.id)}" class="node-group${interactive ? " interactive" : ""}" data-id="${escapeXml(view.id)}" data-type="view">\n`;
  // Fill without stroke first, so the dashed border is drawn only once
  out += `    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="${r}" class="logical-view-card" style="stroke: none;" />\n`;
  out += `    <path d="${headerStripPath(left, top, w, hh, r)}" class="logical-view-header"${styleAttr("fill", view.style?.fill)} />\n`;
  out += `    <line x1="${left}" y1="${top + hh}" x2="${left + w}" y2="${top + hh}" class="logical-view-header-line"${strokeAttr} />\n`;
  // Eye icon
  const iconAttr = styleAttr("stroke", view.style?.text);
  out += `    <path d="M ${left + 10} ${midY} Q ${left + 18} ${midY - 9} ${left + 26} ${midY} Q ${left + 18} ${midY + 9} ${left + 10} ${midY} Z" class="logical-view-icon"${iconAttr} />\n`;
  out += `    <circle cx="${left + 18}" cy="${midY}" r="2.2" class="logical-view-icon"${iconAttr} />\n`;
  out += `    <text x="${left + 34}" y="${midY + 1}" class="logical-view-title"${styleAttr("fill", view.style?.text)}>${escapeXml(view.id)}</text>\n`;
  out += `    <rect x="${badgeX}" y="${midY - 8}" width="${badge.width}" height="16" rx="8" class="logical-view-badge-bg" />\n`;
  out += `    <text x="${badgeX + badge.width / 2}" y="${midY + 0.5}" class="logical-view-badge-text">${badge.label}</text>\n`;

  if (view.columns.length === 0) {
    out += `    <text x="${view.x}" y="${top + hh + rh / 2}" class="logical-empty-cols">(sem colunas)</text>\n`;
  }
  view.columns.forEach((col, idx) => {
    const rowTop = top + hh + idx * rh;
    const rowMidY = rowTop + rh / 2 + 0.5;
    if (idx % 2 === 1) {
      out += `    <rect x="${left + 1.5}" y="${rowTop}" width="${w - 3}" height="${rh}" class="logical-row-alt" />\n`;
    }
    if (idx > 0) {
      out += `    <line x1="${left + 1}" y1="${rowTop}" x2="${left + w - 1}" y2="${rowTop}" class="logical-row-divider" />\n`;
    }
    out += `    <text x="${left + 10}" y="${rowMidY}" class="logical-col-name">${escapeXml(col.name)}</text>\n`;
    if (col.dataType) {
      out += `    <text x="${left + w - 10}" y="${rowMidY}" class="logical-col-type">${escapeXml(col.dataType)}</text>\n`;
    }
  });

  const borderStyle = `fill: none;${view.style?.stroke ? ` stroke: ${escapeXml(view.style.stroke)};` : ""}`;
  out += `    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="${r}" class="logical-view-card" style="${borderStyle}" />\n`;

  if (interactive) out += drawConnectionPorts(view);
  return out + `  </g>\n`;
}

function drawLogicalTable(table: PositionedLogicalTable, interactive: boolean): string {
  const left = table.x - table.width / 2;
  const top = table.y - table.height / 2;
  const w = table.width;
  const h = table.height;
  const hh = table.headerHeight;
  const rh = table.rowHeight;
  const r = 6;

  const customStroke = table.style?.stroke ? `stroke: ${table.style.stroke};` : "";
  const customHeaderFill = table.style?.fill ? `fill: ${table.style.fill};` : "";
  const customTitleColor = table.style?.text ? `fill: ${table.style.text};` : "";

  const gAttr = `class="node-group${interactive ? " interactive" : ""}" data-id="${escapeXml(table.id)}" data-type="table"`;

  // Header rounded top corners path
  const headerPath = headerStripPath(left, top, w, hh, r);

  let out = `  <g id="node_${escapeXml(table.id)}" ${gAttr}>\n`;
  // Outer card background
  out += `    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="${r}" class="logical-table-card" ${customStroke ? `style="${customStroke}"` : ""} />\n`;
  // Header strip
  out += `    <path d="${headerPath}" class="logical-table-header" ${customHeaderFill ? `style="${customHeaderFill}"` : ""} />\n`;
  // Re-stroke card border cleanly over header corners
  out += `    <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="${r}" fill="none" class="logical-table-card" ${customStroke ? `style="${customStroke}"` : ""} />\n`;
  // Header bottom divider
  out += `    <line x1="${left}" y1="${top + hh}" x2="${left + w}" y2="${top + hh}" class="logical-table-header-line" ${customStroke ? `style="${customStroke}"` : ""} />\n`;
  // Title
  out += `    <text x="${table.x}" y="${top + hh / 2 + 1}" class="logical-table-title" ${customTitleColor ? `style="${customTitleColor}"` : ""}>${escapeXml(table.id)}</text>\n`;

  if (table.columns.length === 0) {
    out += `    <text x="${table.x}" y="${top + hh + rh / 2}" class="logical-empty-cols">(sem colunas)</text>\n`;
  } else {
    table.columns.forEach((col, idx) => {
      const rowTop = top + hh + idx * rh;
      const rowMidY = rowTop + rh / 2 + 0.5;

      if (idx % 2 === 1) {
        out += `    <rect x="${left + 1.5}" y="${rowTop}" width="${w - 3}" height="${rh}" class="logical-row-alt" />\n`;
      }
      if (idx > 0) {
        out += `    <line x1="${left + 1}" y1="${rowTop}" x2="${left + w - 1}" y2="${rowTop}" class="logical-row-divider" />\n`;
      }

      let cursorX = left + 10;

      if (col.isPk) {
        out += `    <rect x="${cursorX}" y="${rowMidY - 8}" width="24" height="16" rx="3" class="logical-badge-pk-bg" />\n`;
        out += `    <text x="${cursorX + 12}" y="${rowMidY + 0.5}" class="logical-badge-pk-text">PK</text>\n`;
        cursorX += 28;
      }

      if (col.isFk) {
        out += `    <rect x="${cursorX}" y="${rowMidY - 8}" width="24" height="16" rx="3" class="logical-badge-fk-bg" />\n`;
        out += `    <text x="${cursorX + 12}" y="${rowMidY + 0.5}" class="logical-badge-fk-text">FK</text>\n`;
        cursorX += 28;
      }

      if (col.isPk || col.isFk) {
        cursorX += 2;
      }

      const nameClass = col.isPk ? "logical-col-name is-pk" : "logical-col-name";
      out += `    <text x="${cursorX}" y="${rowMidY}" class="${nameClass}">${escapeXml(col.name)}</text>\n`;

      // Right side: flags (NN / UQ) + dataType
      let rightX = left + w - 10;
      const flags: string[] = [];
      if (col.isNotNull) flags.push("NN");
      if (col.isUnique) flags.push("UQ");

      if (flags.length > 0) {
        const flagStr = flags.join(" ");
        out += `    <text x="${rightX}" y="${rowMidY}" class="logical-flag-text">${flagStr}</text>\n`;
        rightX -= flagStr.length * 6.5 + 8;
      }

      if (col.dataType) {
        out += `    <text x="${rightX}" y="${rowMidY}" class="logical-col-type">${escapeXml(col.dataType)}</text>\n`;
      }
    });
  }

  if (interactive) out += drawConnectionPorts(table);

  out += `  </g>\n`;
  return out;
}

/**
 * Renders a PositionedLogicalGraph into a standalone SVG string.
 */
export function renderLogicalSVG(
  graph: PositionedLogicalGraph,
  options: LogicalRenderOptions = {}
): string {
  const themeName = options.theme || "default";
  const themeCSS = LOGICAL_THEMES[themeName] || LOGICAL_THEMES.default;
  const notation: LogicalNotation = options.notation || "both";
  const interactive = Boolean(options.interactive);
  const interactiveClass = interactive ? " interactive" : "";
  const cleanTitle = interactive ? "" : (options.title?.trim() || "");

  const titleBand = cleanTitle ? 52 : 0;
  const approxTitleW = cleanTitle ? cleanTitle.length * 10.5 + 80 : 0;
  const effWidth = Math.max(graph.width, approxTitleW);
  const effMinX = effWidth > graph.width ? graph.minX - (effWidth - graph.width) / 2 : graph.minX;
  const effMinY = graph.minY - titleBand;
  const effHeight = graph.height + titleBand;

  let output = `<svg class="logical-er-diagram${interactiveClass}" xmlns="http://www.w3.org/2000/svg" viewBox="${effMinX} ${effMinY} ${effWidth} ${effHeight}" width="100%" height="100%">\n`;
  output += `  <style>\n${themeCSS}\n${LOGICAL_BASE_STYLES}\n  </style>\n\n`;

  if (cleanTitle) {
    const cx = effMinX + effWidth / 2;
    const ty = effMinY + 26;
    const lineHalf = Math.min(Math.max(cleanTitle.length * 4.8, 36), 160);
    output += `  <g class="diagram-title-group" data-role="diagram-title">\n`;
    output += `    <text x="${cx}" y="${ty}" class="diagram-title-text">${escapeXml(cleanTitle)}</text>\n`;
    output += `    <line x1="${cx - lineHalf}" y1="${ty + 14}" x2="${cx + lineHalf}" y2="${ty + 14}" class="diagram-title-underline" />\n`;
    output += `  </g>\n\n`;
  }

  // Draw relations behind tables
  for (const rel of graph.relations) {
    output += drawLogicalRelation(rel, notation);
  }

  // Draw view lineage arrows
  for (const dep of graph.viewDependencies || []) {
    output += `  <g class="edge-group logical-view-dep-edge" data-edge-kind="view-dep" data-id="${escapeXml(dep.id)}" data-from="${escapeXml(dep.from)}" data-to="${escapeXml(dep.to)}">\n`;
    output += renderLogicalViewDependencyInner(dep);
    output += `  </g>\n`;
  }

  // Draw dotted note annotation links
  if (graph.noteLinks) {
    for (const link of graph.noteLinks) {
      output += `  <g class="edge-group logical-note-edge" data-edge-kind="note-link" data-id="${escapeXml(link.id)}" data-from="${escapeXml(link.from)}" data-to="${escapeXml(link.to)}">\n`;
      output += `    <line x1="${link.startPoint.x}" y1="${link.startPoint.y}" x2="${link.endPoint.x}" y2="${link.endPoint.y}" class="logical-edge-hit" />\n`;
      output += `    <line x1="${link.startPoint.x}" y1="${link.startPoint.y}" x2="${link.endPoint.x}" y2="${link.endPoint.y}" class="logical-note-link" />\n`;
      output += `  </g>\n`;
    }
  }

  // Draw tables on top
  for (const table of graph.tables.values()) {
    output += drawLogicalTable(table, interactive);
  }

  for (const view of graph.views?.values() || []) {
    output += drawLogicalView(view, interactive);
  }

  // Draw sticky notes
  if (graph.notes) {
    for (const note of graph.notes.values()) {
      output += drawNoteSVG(note, interactive);
    }
  }

  output += `</svg>`;
  return output;
}
