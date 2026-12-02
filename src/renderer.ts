import { PositionedGraph, PositionedNode, PositionedEdge, RenderOptions, StyleOverride, CanonicalConceptualNotation } from "./types";
import { drawNoteSVG } from "./note-renderer";
import { normalizeConceptualNotation } from "./conceptual-notation";

// Themes definitions
const THEMES: Record<string, string> = {
  default: `
    :root {
      --chen-bg: #ffffff;
      --chen-entity-fill: #e3f2fd;
      --chen-entity-stroke: #1e88e5;
      --chen-entity-text: #0d47a1;
      --chen-weak-entity-fill: #e3f2fd;
      --chen-weak-entity-stroke: #1e88e5;
      --chen-relationship-fill: #fff3e0;
      --chen-relationship-stroke: #fb8c00;
      --chen-relationship-text: #e65100;
      --chen-ident-relationship-fill: #fff3e0;
      --chen-ident-relationship-stroke: #fb8c00;
      --chen-attribute-fill: #f1f8e9;
      --chen-attribute-stroke: #7cb342;
      --chen-attribute-key-fill: #c5e1a5;
      --chen-attribute-text: #33691e;
      --chen-line: #37474f;
      --chen-line-text: #263238;
      --chen-spec-fill: #ffffff;
      --chen-spec-stroke: #37474f;
      --chen-spec-text: #263238;
    }
  `,
  dark: `
    :root {
      --chen-bg: #121212;
      --chen-entity-fill: #1e1e1e;
      --chen-entity-stroke: #FF5A43;
      --chen-entity-text: #e0f7fa;
      --chen-weak-entity-fill: #1e1e1e;
      --chen-weak-entity-stroke: #FF5A43;
      --chen-relationship-fill: #1e1e1e;
      --chen-relationship-stroke: #ffa090;
      --chen-relationship-text: #fce4ec;
      --chen-ident-relationship-fill: #1e1e1e;
      --chen-ident-relationship-stroke: #ffa090;
      --chen-attribute-fill: #1e1e1e;
      --chen-attribute-stroke: #b388ff;
      --chen-attribute-key-fill: #7c4dff;
      --chen-attribute-text: #f3e5f5;
      --chen-line: #90a4ae;
      --chen-line-text: #cfd8dc;
      --chen-spec-fill: #1e1e1e;
      --chen-spec-stroke: #FF5A43;
      --chen-spec-text: #cfd8dc;
    }
  `,
  forest: `
    :root {
      --chen-bg: #f4f6f0;
      --chen-entity-fill: #e8f5e9;
      --chen-entity-stroke: #2e7d32;
      --chen-entity-text: #1b5e20;
      --chen-weak-entity-fill: #e8f5e9;
      --chen-weak-entity-stroke: #2e7d32;
      --chen-relationship-fill: #efebe9;
      --chen-relationship-stroke: #6d4c41;
      --chen-relationship-text: #3e2723;
      --chen-ident-relationship-fill: #efebe9;
      --chen-ident-relationship-stroke: #6d4c41;
      --chen-attribute-fill: #fcfbe3;
      --chen-attribute-stroke: #fbc02d;
      --chen-attribute-key-fill: #f0e68c;
      --chen-attribute-text: #f57f17;
      --chen-line: #4e342e;
      --chen-line-text: #3e2723;
      --chen-spec-fill: #f4f6f0;
      --chen-spec-stroke: #4e342e;
      --chen-spec-text: #3e2723;
    }
  `,
  neutral: `
    :root {
      --chen-bg: #ffffff;
      --chen-entity-fill: #ffffff;
      --chen-entity-stroke: #000000;
      --chen-entity-text: #000000;
      --chen-weak-entity-fill: #ffffff;
      --chen-weak-entity-stroke: #000000;
      --chen-relationship-fill: #ffffff;
      --chen-relationship-stroke: #000000;
      --chen-relationship-text: #000000;
      --chen-ident-relationship-fill: #ffffff;
      --chen-ident-relationship-stroke: #000000;
      --chen-attribute-fill: #ffffff;
      --chen-attribute-stroke: #000000;
      --chen-attribute-key-fill: #e0e0e0;
      --chen-attribute-text: #000000;
      --chen-line: #000000;
      --chen-line-text: #000000;
      --chen-spec-fill: #ffffff;
      --chen-spec-stroke: #000000;
      --chen-spec-text: #000000;
    }
  `
};

const BASE_STYLES = `
  svg.chen-er-diagram {
    background-color: var(--chen-bg);
    font-family: 'Outfit', 'Inter', 'Segoe UI', Roboto, sans-serif;
  }
  svg.chen-er-diagram.interactive {
    background-color: transparent !important;
  }
  .chen-text {
    font-size: 13px;
    font-weight: 500;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .chen-entity {
    fill: var(--chen-entity-fill);
    stroke: var(--chen-entity-stroke);
    stroke-width: 2px;
  }
  .chen-entity-text {
    fill: var(--chen-entity-text);
    font-weight: 600;
  }
  .chen-weak-entity-outer {
    fill: var(--chen-weak-entity-fill);
    stroke: var(--chen-weak-entity-stroke);
    stroke-width: 2px;
  }
  .chen-weak-entity-inner {
    fill: none;
    stroke: var(--chen-weak-entity-stroke);
    stroke-width: 1.5px;
  }
  .chen-relationship {
    fill: var(--chen-relationship-fill);
    stroke: var(--chen-relationship-stroke);
    stroke-width: 2px;
  }
  .chen-relationship-text {
    fill: var(--chen-relationship-text);
    font-weight: 600;
  }
  .chen-ident-relationship-outer {
    fill: var(--chen-ident-relationship-fill);
    stroke: var(--chen-ident-relationship-stroke);
    stroke-width: 2px;
  }
  .chen-ident-relationship-inner {
    fill: none;
    stroke: var(--chen-ident-relationship-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute-key {
    fill: var(--chen-attribute-key-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.8px;
  }
  .chen-attribute-text {
    fill: var(--chen-attribute-text);
  }
  .chen-attribute-key-text {
    fill: var(--chen-attribute-text);
    font-weight: 700;
  }
  .chen-attribute-dashed-ellipse {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
    stroke-dasharray: 4,3;
  }
  .chen-attribute-double-outer {
    fill: var(--chen-attribute-fill);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.5px;
  }
  .chen-attribute-double-inner {
    fill: none;
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1px;
  }
  .chen-line {
    stroke: var(--chen-line);
    stroke-width: 1.5px;
    fill: none;
  }
  .chen-note-link {
    stroke: var(--chen-line);
    stroke-width: 1.6px;
    stroke-dasharray: 4 4;
    stroke-linecap: round;
    fill: none;
    opacity: 0.78;
  }
  .chen-note-link-hit {
    stroke: transparent;
    stroke-width: 14px;
    cursor: pointer;
    fill: none;
  }
  .chen-line-text {
    fill: var(--chen-line-text);
    font-size: 11px;
    font-weight: 600;
  }
  .chen-spec-triangle {
    fill: var(--chen-spec-fill);
    stroke: var(--chen-spec-stroke);
    stroke-width: 2px;
  }
  .chen-spec-circle {
    fill: var(--chen-spec-fill);
    stroke: var(--chen-spec-stroke);
    stroke-width: 2px;
  }
  .chen-spec-subset-arc {
    fill: none;
    stroke: var(--chen-line);
    stroke-width: 1.6px;
    stroke-linecap: round;
  }
  .chen-spec-text {
    fill: var(--chen-spec-text);
    font-size: 14px;
    font-weight: bold;
  }
  .heuser-attr-circle {
    fill: var(--chen-bg);
    stroke: var(--chen-attribute-stroke);
    stroke-width: 1.8px;
  }
  .heuser-attr-key {
    fill: var(--chen-line);
    stroke: var(--chen-line);
    stroke-width: 1.8px;
  }
  .heuser-attr-partial-fill {
    fill: var(--chen-line);
  }
  .heuser-attr-label {
    fill: var(--chen-attribute-text);
    font-size: 12.5px;
    font-weight: 500;
    dominant-baseline: middle;
    user-select: none;
  }
  .heuser-attr-key-label {
    fill: var(--chen-attribute-text);
    font-size: 12.5px;
    font-weight: 700;
    dominant-baseline: middle;
    user-select: none;
  }
  .heuser-attr-multivalued-card {
    fill: var(--chen-line-text);
    font-size: 11px;
    font-weight: 600;
  }
  .heuser-derived-stem {
    stroke-dasharray: 4,3;
  }
  .heuser-ident-marker {
    fill: var(--chen-line);
    stroke: var(--chen-bg);
    stroke-width: 1.2px;
  }
  .heuser-attr-hit {
    fill: transparent;
    stroke: none;
  }
  .edge-group.lint-error .chen-line {
    stroke: #ef4444 !important;
    stroke-width: 2.5px !important;
  }
  .edge-group.lint-warning .chen-line {
    stroke: #f59e0b !important;
    stroke-width: 2.5px !important;
  }
  .diagram-title-text {
    fill: var(--chen-entity-text);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    text-anchor: middle;
    dominant-baseline: middle;
    user-select: none;
  }
  .diagram-title-underline {
    stroke: var(--chen-entity-stroke);
    stroke-width: 2px;
    stroke-linecap: round;
    opacity: 0.45;
  }

  /* Interactive Mode Styles */
  .node-group.interactive {
    cursor: move;
  }
  .node-group.interactive:active {
    cursor: move;
  }
  .node-group.interactive.selected .chen-entity,
  .node-group.interactive.selected .chen-weak-entity-outer,
  .node-group.interactive.selected .chen-relationship,
  .node-group.interactive.selected .chen-ident-relationship-outer,
  .node-group.interactive.selected .chen-spec-triangle,
  .node-group.interactive.selected .chen-spec-circle,
  .node-group.interactive.selected .chen-attribute,
  .node-group.interactive.selected .chen-attribute-key,
  .node-group.interactive.selected .chen-attribute-double-outer,
  .node-group.interactive.selected .chen-attribute-dashed-ellipse,
  .node-group.interactive.selected .heuser-attr-circle,
  .node-group.interactive.selected .diagram-note-body {
    stroke: #FF5A43 !important;
    stroke-width: 3px !important;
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
    opacity: 0.8;
  }
`;

// Helper to construct custom element style overrides
function getCustomStyle(override: StyleOverride | null, defaultClass: string): string {
  if (!override) return "";
  let styles = "";
  if (override.fill) styles += `fill: ${override.fill};`;
  if (override.stroke) styles += `stroke: ${override.stroke};`;
  if (override.text) styles += `color: ${override.text};`; // color mapped to text class via style
  return styles ? `style="${styles}"` : "";
}

// Helper to get text color override
function getTextStyleOverride(override: StyleOverride | null): string {
  if (override && override.text) {
    return `style="fill: ${override.text};"`;
  }
  return "";
}

function escapeXmlText(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderSVG(graph: PositionedGraph, options: RenderOptions = {}): string {
  const themeName = options.theme || "default";
  const themeCSS = THEMES[themeName] || THEMES.default;
  const school: CanonicalConceptualNotation = normalizeConceptualNotation(options.conceptualNotation);
  const lang: "pt-br" | "en" = options.lang || "pt-br";
  const cleanTitle = options.interactive ? "" : (options.title?.trim() || "");

  const baseMinX = graph.minX ?? 0;
  const baseMinY = graph.minY ?? 0;
  const titleBand = cleanTitle ? 52 : 0;
  const approxTitleW = cleanTitle ? cleanTitle.length * 10.5 + 80 : 0;
  const effWidth = Math.max(graph.width, approxTitleW);
  const effMinX = effWidth > graph.width ? baseMinX - (effWidth - graph.width) / 2 : baseMinX;
  const effMinY = baseMinY - titleBand;
  const effHeight = graph.height + titleBand;

  const interactiveClass = options.interactive ? " interactive" : "";
  let output = `<svg class="chen-er-diagram${interactiveClass}" data-notation="${school}" xmlns="http://www.w3.org/2000/svg" viewBox="${effMinX} ${effMinY} ${effWidth} ${effHeight}" width="100%" height="100%">\n`;
  
  // Inject stylesheets
  output += `  <style>\n${themeCSS}\n${BASE_STYLES}\n  </style>\n\n`;

  // Inject defs and arrowhead markers
  output += `  <defs>\n`;
  output += `    <marker id="chen-arrow" viewBox="0 0 10 10" refX="42" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">\n`;
  output += `      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chen-line)" />\n`;
  output += `    </marker>\n`;
  output += `  </defs>\n\n`;

  // Render optional diagram title centered cleanly above diagram shapes
  if (cleanTitle) {
    const cx = effMinX + effWidth / 2;
    const ty = effMinY + 26;
    const lineHalf = Math.min(Math.max(cleanTitle.length * 4.8, 36), 160);
    output += `  <g class="diagram-title-group" data-role="diagram-title">\n`;
    output += `    <text x="${cx}" y="${ty}" class="diagram-title-text">${escapeXmlText(cleanTitle)}</text>\n`;
    output += `    <line x1="${cx - lineHalf}" y1="${ty + 14}" x2="${cx + lineHalf}" y2="${ty + 14}" class="diagram-title-underline" />\n`;
    output += `  </g>\n\n`;
  }

  // Draw connection edges first so they lay behind node boxes
  for (const edge of graph.edges) {
    output += drawEdge(edge, graph.nodes, school);
  }

  // Draw node shapes
  for (const node of graph.nodes.values()) {
    output += drawNode(node, graph.nodes, school, lang, options.interactive || false);
  }

  output += `</svg>`;
  return output;
}

function drawInteractivePorts(node: PositionedNode, interactive: boolean): string {
  if (!interactive || node.type === "attribute") return "";
  const x = node.x;
  const y = node.y;
  const w = node.width;
  const h = node.height;
  return `    <circle cx="${x}" cy="${y - h / 2}" r="6" class="conn-port port-top" data-port="top" />
    <circle cx="${x + w / 2}" cy="${y}" r="6" class="conn-port port-right" data-port="right" />
    <circle cx="${x}" cy="${y + h / 2}" r="6" class="conn-port port-bottom" data-port="bottom" />
    <circle cx="${x - w / 2}" cy="${y}" r="6" class="conn-port port-left" data-port="left" />\n`;
}

function drawHeuserAttribute(
  node: PositionedNode,
  nodes: Map<string, PositionedNode>,
  gAttr: string,
  styleAttr: string,
  textStyleAttr: string
): string {
  const { x, y, label } = node;
  const r = 6;
  const parentNode = node.parent ? nodes.get(node.parent) : null;
  const dx = parentNode ? x - parentNode.x : 1;
  const placeLeft = dx < -10;
  const anchor = placeLeft ? "end" : "start";
  const tx = placeLeft ? x - (r + 5) : x + (r + 5);
  const multivaluedSuffix = node.attributeType === "multivalued"
    ? `<tspan class="heuser-attr-multivalued-card"> (1,n)</tspan>`
    : "";
  const approxTextW = Math.max(24, (label.length + (node.attributeType === "multivalued" ? 6 : 0)) * 7.2);
  const hitX = placeLeft ? tx - approxTextW - 4 : x - r - 4;
  const hitW = approxTextW + r * 2 + 13;
  const hitY = y - 12;
  const hitH = 24;

  let circleMarkup = "";
  let labelClass = "heuser-attr-label";

  if (node.attributeType === "key") {
    circleMarkup = `    <circle cx="${x}" cy="${y}" r="${r}" class="heuser-attr-circle heuser-attr-key" ${styleAttr} />`;
    labelClass = "heuser-attr-key-label";
  } else if (node.attributeType === "weak_key") {
    circleMarkup = `    <circle cx="${x}" cy="${y}" r="${r}" class="heuser-attr-circle" ${styleAttr} />
    <path d="M ${x} ${y - r} A ${r} ${r} 0 0 0 ${x} ${y + r} Z" class="heuser-attr-partial-fill" />`;
    labelClass = "heuser-attr-key-label";
  } else {
    circleMarkup = `    <circle cx="${x}" cy="${y}" r="${r}" class="heuser-attr-circle" ${styleAttr} />`;
  }

  return `  <g id="node_${node.id}" ${gAttr}>
    <rect x="${hitX}" y="${hitY}" width="${hitW}" height="${hitH}" class="heuser-attr-hit" />
${circleMarkup}
    <text x="${tx}" y="${y}" text-anchor="${anchor}" class="${labelClass}" ${textStyleAttr}>${label}${multivaluedSuffix}</text>
  </g>\n`;
}

function drawNode(
  node: PositionedNode,
  nodes: Map<string, PositionedNode>,
  school: CanonicalConceptualNotation,
  lang: "pt-br" | "en",
  interactive: boolean = false
): string {
  const x = node.x;
  const y = node.y;
  const w = node.width;
  const h = node.height;
  const label = node.label;
  const styleAttr = getCustomStyle(node.style, "");
  const textStyleAttr = getTextStyleOverride(node.style);
  const isHeuser = school === "heuser";

  const gAttr = `class="node-group${interactive ? " interactive" : ""}" data-id="${node.id}" data-type="${node.type}"`;
  const ports = drawInteractivePorts(node, interactive);

  switch (node.type) {
    case "entity":
      return `  <g id="node_${node.id}" ${gAttr}>
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" class="chen-entity" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-entity-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
  
    case "weak_entity":
      if (isHeuser) {
        // Heuser (brModelo): single-border rectangle (identifying dependence shown on relationship edge & partial key)
        return `  <g id="node_${node.id}" ${gAttr}>
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" class="chen-entity" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-entity-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      }
      return `  <g id="node_${node.id}" ${gAttr}>
    <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" class="chen-weak-entity-outer" ${styleAttr} />
    <rect x="${x - w / 2 + 4}" y="${y - h / 2 + 4}" width="${w - 8}" height="${h - 8}" rx="2" class="chen-weak-entity-inner" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-entity-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
  
    case "relationship":
      const pStr = `${x},${y - h / 2}  ${x + w / 2},${y}  ${x},${y + h / 2}  ${x - w / 2},${y}`;
      return `  <g id="node_${node.id}" ${gAttr}>
    <polygon points="${pStr}" class="chen-relationship" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-relationship-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
  
    case "identifying_relationship":
      const outerP = `${x},${y - h / 2}  ${x + w / 2},${y}  ${x},${y + h / 2}  ${x - w / 2},${y}`;
      if (isHeuser) {
        // Heuser (brModelo): single-border diamond (identifying marker rendered on weak-entity edge)
        return `  <g id="node_${node.id}" ${gAttr}>
    <polygon points="${outerP}" class="chen-relationship" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-relationship-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      }
      const innerP = `${x},${y - h / 2 + 6}  ${x + w / 2 - 6},${y}  ${x},${y + h / 2 - 6}  ${x - w / 2 + 6},${y}`;
      return `  <g id="node_${node.id}" ${gAttr}>
    <polygon points="${outerP}" class="chen-ident-relationship-outer" ${styleAttr} />
    <polygon points="${innerP}" class="chen-ident-relationship-inner" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-relationship-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
  
    case "specialization":
      if (isHeuser) {
        // Heuser (brModelo): triangle with (t, e)/(p, c) in PT-BR or (t, d)/(p, o) in EN
        const triPoints = `${x},${y - h / 2}  ${x + w / 2},${y + h / 2}  ${x - w / 2},${y + h / 2}`;
        const p = node.participation === "total" ? "t" : "p";
        const s =
          lang === "en"
            ? node.specializationType === "overlapping"
              ? "o"
              : "d"
            : node.specializationType === "overlapping"
            ? "c"
            : "e";
        const shorthand = `(${p}, ${s})`;
        return `  <g id="node_${node.id}" ${gAttr}>
    <polygon points="${triPoints}" class="chen-spec-triangle" />
    <text x="${x}" y="${y + 13}" class="chen-text chen-spec-text">${shorthand}</text>
    ${ports}  </g>\n`;
      }
      // Peter Chen / Elmasri & Navathe: circle with d (disjoint) or o (overlapping)
      const specLetter = node.specializationType === "overlapping" ? "o" : "d";
      const specR = 18;
      return `  <g id="node_${node.id}" ${gAttr}>
    <circle cx="${x}" cy="${y}" r="${specR}" class="chen-spec-circle" />
    <text x="${x}" y="${y}" class="chen-text chen-spec-text">${specLetter}</text>
    ${ports}  </g>\n`;
  
    case "attribute":
      if (isHeuser) {
        return drawHeuserAttribute(node, nodes, gAttr, styleAttr, textStyleAttr);
      }

      const rx = w / 2;
      const ry = h / 2;
  
      if (node.attributeType === "key") {
        return `  <g id="node_${node.id}" ${gAttr}>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="chen-attribute-key" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-attribute-key-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      } else if (node.attributeType === "weak_key") {
        // SVG text-decoration does not support dashed underlines easily.
        // We draw an ellipse and standard text, then add a manual dashed line below the text.
        const fontSize = 13;
        const approxWidth = label.length * fontSize * 0.55;
        const ly = y + fontSize / 2 + 1;
        const lx1 = x - approxWidth / 2;
        const lx2 = x + approxWidth / 2;
        const strokeColor = node.style?.text || "var(--chen-attribute-text)";
  
        return `  <g id="node_${node.id}" ${gAttr}>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="chen-attribute" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-attribute-text" ${textStyleAttr}>${label}</text>
    <line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${strokeColor}" stroke-width="1.5" stroke-dasharray="3,2" />
    ${ports}  </g>\n`;
      } else if (node.attributeType === "derived") {
        return `  <g id="node_${node.id}" ${gAttr}>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="chen-attribute-dashed-ellipse" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-attribute-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      } else if (node.attributeType === "multivalued") {
        return `  <g id="node_${node.id}" ${gAttr}>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="chen-attribute-double-outer" ${styleAttr} />
    <ellipse cx="${x}" cy="${y}" rx="${rx - 4}" ry="${ry - 4}" class="chen-attribute-double-inner" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-attribute-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      } else {
        // Regular Attribute
        return `  <g id="node_${node.id}" ${gAttr}>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="chen-attribute" ${styleAttr} />
    <text x="${x}" y="${y}" class="chen-text chen-attribute-text" ${textStyleAttr}>${label}</text>
    ${ports}  </g>\n`;
      }

    case "note":
      return drawNoteSVG(
        {
          id: node.id,
          x: node.x,
          y: node.y,
          width: node.width,
          height: node.height,
          text: node.noteText ?? node.label,
          style: node.style
        },
        interactive
      );

    default:
      return "";
  }
}

function drawEdge(
  edge: PositionedEdge,
  nodes: Map<string, PositionedNode>,
  school: CanonicalConceptualNotation
): string {
  const p1 = edge.points[0];
  const p2 = edge.points[edge.points.length - 1];
  const fromNode = nodes.get(edge.from);
  const toNode = nodes.get(edge.to);
  const isHeuser = school === "heuser";

  if (fromNode?.type === "note" || toNode?.type === "note") {
    return `  <g class="edge-group note-edge" data-from="${edge.from}" data-to="${edge.to}">
    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="chen-note-link-hit" />
    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="chen-note-link" />
  </g>\n`;
  }
  
  const isDouble = !isHeuser && edge.participation === "total";
  
  let lineStrokeOverride = "";
  if (edge.style && edge.style.stroke) {
    lineStrokeOverride = `style="stroke: ${edge.style.stroke};"`;
  }

  // Heuser derived attribute stem uses dashed line
  const isHeuserDerivedStem =
    isHeuser && toNode?.type === "attribute" && toNode.attributeType === "derived";
  const lineClass = isHeuserDerivedStem ? "chen-line heuser-derived-stem" : "chen-line";

  // Draw arrow marker for Heuser superclass -> specialization triangle (Chen uses circle without arrow)
  const isToSpec = toNode && toNode.type === "specialization";
  const isFromSpec = fromNode && fromNode.type === "specialization";
  const markerAttr = isHeuser && isToSpec ? `marker-end="url(#chen-arrow)"` : "";

  let linesStr = "";

  if (!isDouble) {
    linesStr = `    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="${lineClass}" ${markerAttr} ${lineStrokeOverride} />`;
  } else {
    // Total participation: render parallel lines offset by normal vector
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    
    if (len > 0) {
      const nx = -dy / len;
      const ny = dx / len;
      const offset = 2.5; // space between double lines
      
      const lx1 = p1.x + nx * offset;
      const ly1 = p1.y + ny * offset;
      const lx2 = p2.x + nx * offset;
      const ly2 = p2.y + ny * offset;
      
      const rx1 = p1.x - nx * offset;
      const ry1 = p1.y - ny * offset;
      const rx2 = p2.x - nx * offset;
      const ry2 = p2.y - ny * offset;
      
      linesStr = `    <line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" class="${lineClass}" ${markerAttr} ${lineStrokeOverride} />
    <line x1="${rx1}" y1="${ry1}" x2="${rx2}" y2="${ry2}" class="${lineClass}" ${markerAttr} ${lineStrokeOverride} />`;
    } else {
      linesStr = `    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="${lineClass}" ${markerAttr} ${lineStrokeOverride} />`;
    }
  }

  // Chen/Elmasri specialization subset arc (⊂) on specialization -> subclass edge
  let decorationStr = "";
  if (!isHeuser && isFromSpec && toNode) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const angleDeg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
    // Semicircle opening toward the superclass (p1) along the edge axis
    decorationStr += `\n    <path d="M -5,-7 A 7,7 0 0 1 -5,7" transform="translate(${mx},${my}) rotate(${angleDeg})" class="chen-spec-subset-arc" />`;
  }

  // Heuser identifying relationship marker on the edge connecting an identifying relationship to a weak entity
  const isHeuserIdentEdge =
    isHeuser &&
    ((fromNode?.type === "identifying_relationship" && toNode?.type === "weak_entity") ||
      (toNode?.type === "identifying_relationship" && fromNode?.type === "weak_entity"));
  if (isHeuserIdentEdge && fromNode && toNode) {
    const weakIsTo = toNode.type === "weak_entity";
    const startPt = weakIsTo ? p1 : p2;
    const weakPt = weakIsTo ? p2 : p1;
    const dx = weakPt.x - startPt.x;
    const dy = weakPt.y - startPt.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len > 20) {
      // Position the identifying dot cleanly between the diamond and the weak entity border
      const t = 0.62;
      const ix = startPt.x + dx * t;
      const iy = startPt.y + dy * t;
      decorationStr += `\n    <circle cx="${ix}" cy="${iy}" r="4.5" class="heuser-ident-marker" />`;
    }
  }

  // Draw Cardinality/Role Label if present
  let labelStr = "";
  const displayLabel =
    edge.cardinality && edge.role
      ? `${edge.cardinality} (${edge.role})`
      : edge.cardinality || edge.role;
  if (displayLabel) {
    // Find midpoint
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    
    // Perpendicular vector for text label placement offset
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    
    let lx = mx;
    let ly = my;

    if (len > 0) {
      const nx = -dy / len;
      const ny = dx / len;
      const push = 12; // distance to push label from connection line
      lx += nx * push;
      ly += ny * push;
    }

    // Apply manual label offsets
    if (edge.labelOffset) {
      lx += edge.labelOffset[0];
      ly += edge.labelOffset[1];
    }

    labelStr = `\n    <text x="${lx}" y="${ly}" class="chen-text chen-line-text">${displayLabel}</text>`;
  }

  return `  <g id="edge_${edge.from}_to_${edge.to}" class="edge-group" data-from="${edge.from}" data-to="${edge.to}">
${linesStr}${decorationStr}${labelStr}
  </g>\n`;
}
