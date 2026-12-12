import { StyleOverride } from "./types";

export const DEFAULT_NOTE_FILL = "#fef9c3";
export const DEFAULT_NOTE_STROKE = "#d97706";

const MIN_NOTE_WIDTH = 160;
const MAX_LINE_CHARS = 30;
const CHAR_WIDTH = 7.4;
const LINE_HEIGHT = 18;
const PADDING_X = 14;
const PADDING_Y = 14;
const FOLD_SIZE = 14;

export function escapeNoteDSLText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, "\\n");
}

export function unescapeNoteDSLText(raw: string): string {
  // Single pass, so an escaped backslash followed by "n" is not read as a line break
  return raw.replace(/\\([n"'\\])/g, (_, ch: string) => (ch === "n" ? "\n" : ch));
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapNoteLines(text: string): string[] {
  const rawParagraphs = (text || "").replace(/\r\n/g, "\n").split("\n");
  const lines: string[] = [];

  for (const para of rawParagraphs) {
    if (!para) {
      lines.push("");
      continue;
    }
    if (para.length <= MAX_LINE_CHARS) {
      lines.push(para);
      continue;
    }

    const words = para.split(/\s+/);
    let current = "";
    for (const word of words) {
      if (!current) {
        if (word.length > MAX_LINE_CHARS) {
          for (let i = 0; i < word.length; i += MAX_LINE_CHARS) {
            lines.push(word.slice(i, i + MAX_LINE_CHARS));
          }
        } else {
          current = word;
        }
      } else if ((current + " " + word).length <= MAX_LINE_CHARS) {
        current += " " + word;
      } else {
        lines.push(current);
        if (word.length > MAX_LINE_CHARS) {
          for (let i = 0; i < word.length; i += MAX_LINE_CHARS) {
            lines.push(word.slice(i, i + MAX_LINE_CHARS));
          }
          current = "";
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines.length > 0 ? lines : [""];
}

export function measureNoteBox(text: string): { width: number; height: number; lines: string[] } {
  const lines = wrapNoteLines(text);
  const longestLen = lines.reduce((max, l) => Math.max(max, l.length), 0);
  const width = Math.max(
    MIN_NOTE_WIDTH,
    Math.ceil((longestLen * CHAR_WIDTH + PADDING_X * 2 + FOLD_SIZE) / 10) * 10
  );
  const height = Math.max(64, lines.length * LINE_HEIGHT + PADDING_Y * 2);
  return { width, height, lines };
}

function parseHexColor(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, "");
  if (cleaned.length === 3) {
    return [
      parseInt(cleaned[0] + cleaned[0], 16),
      parseInt(cleaned[1] + cleaned[1], 16),
      parseInt(cleaned[2] + cleaned[2], 16)
    ];
  }
  if (cleaned.length === 6) {
    return [
      parseInt(cleaned.slice(0, 2), 16),
      parseInt(cleaned.slice(2, 4), 16),
      parseInt(cleaned.slice(4, 6), 16)
    ];
  }
  return null;
}

function deriveNoteColors(style?: StyleOverride | null): {
  fill: string;
  stroke: string;
  foldFill: string;
  textColor: string;
} {
  const fill = style?.fill || DEFAULT_NOTE_FILL;
  const rgb = parseHexColor(fill);

  if (!rgb) {
    return {
      fill,
      stroke: style?.stroke || DEFAULT_NOTE_STROKE,
      foldFill: "rgba(0,0,0,0.08)",
      textColor: style?.text || "#422006"
    };
  }

  const [r, g, b] = rgb;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const isDark = luminance < 0.52;

  const darken = (factor: number) =>
    `rgb(${Math.max(0, Math.round(r * factor))}, ${Math.max(0, Math.round(g * factor))}, ${Math.max(0, Math.round(b * factor))})`;
  const lighten = (amt: number) =>
    `rgb(${Math.min(255, Math.round(r + (255 - r) * amt))}, ${Math.min(255, Math.round(g + (255 - g) * amt))}, ${Math.min(255, Math.round(b + (255 - b) * amt))})`;

  return {
    fill,
    stroke: style?.stroke || (isDark ? lighten(0.28) : darken(0.76)),
    foldFill: isDark ? lighten(0.16) : darken(0.88),
    textColor: style?.text || (isDark ? "#f8fafc" : "#292524")
  };
}

export interface DrawNoteParams {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  style?: StyleOverride | null;
}

/**
 * Renders a folded-corner sticky note SVG group usable in both Conceptual and Logical diagrams.
 */
export function drawNoteSVG(note: DrawNoteParams, interactive = false): string {
  const { lines } = measureNoteBox(note.text);
  const left = note.x - note.width / 2;
  const top = note.y - note.height / 2;
  const right = left + note.width;
  const bottom = top + note.height;
  const f = FOLD_SIZE;

  const { fill, stroke, foldFill, textColor } = deriveNoteColors(note.style);

  const bodyPath = `M ${left} ${top} L ${right - f} ${top} L ${right} ${top + f} L ${right} ${bottom} L ${left} ${bottom} Z`;
  const foldPath = `M ${right - f} ${top} L ${right - f} ${top + f} L ${right} ${top + f} Z`;

  const gAttr = `class="node-group note-node${interactive ? " interactive" : ""}" data-id="${escapeXml(note.id)}" data-type="note"`;

  let out = `  <g id="node_${escapeXml(note.id)}" ${gAttr}>\n`;
  out += `    <path d="${bodyPath}" class="diagram-note-body" style="fill: ${fill}; stroke: ${stroke}; stroke-width: 1.5px; stroke-linejoin: round;" />\n`;
  out += `    <path d="${foldPath}" class="diagram-note-fold" style="fill: ${foldFill}; stroke: ${stroke}; stroke-width: 1.2px; stroke-linejoin: round;" />\n`;

  const startY = top + PADDING_Y + LINE_HEIGHT / 2;
  lines.forEach((line, idx) => {
    const ly = Number((startY + idx * LINE_HEIGHT).toFixed(1));
    out += `    <text x="${left + PADDING_X}" y="${ly}" class="diagram-note-text" style="fill: ${textColor}; font-size: 12px; font-weight: 500; text-anchor: start; dominant-baseline: middle; user-select: none;">${escapeXml(line)}</text>\n`;
  });

  if (interactive) {
    out += `    <circle cx="${note.x}" cy="${top}" r="6" class="conn-port port-top" data-port="top" />\n`;
    out += `    <circle cx="${right}" cy="${note.y}" r="6" class="conn-port port-right" data-port="right" />\n`;
    out += `    <circle cx="${note.x}" cy="${bottom}" r="6" class="conn-port port-bottom" data-port="bottom" />\n`;
    out += `    <circle cx="${left}" cy="${note.y}" r="6" class="conn-port port-left" data-port="left" />\n`;
  }

  out += `  </g>\n`;
  return out;
}
