import { ParseError } from "../parser";
import { DiagramNote, StyleOverride } from "../types";
import { DEFAULT_NOTE_FILL, unescapeNoteDSLText } from "../note-renderer";
import {
  LogicalAST,
  LogicalCardinality,
  LogicalColumn,
  LogicalConfig,
  LogicalNotation,
  LogicalNoteLink,
  LogicalRelation,
  LogicalTable,
  LogicalView,
  LogicalViewColumn,
  LogicalViewDependency
} from "./types";

const LOGICAL_HEADERS = new Set(["logicaler", "modelologico", "logicoer"]);

function stripComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "\\" && (inSingle || inDouble)) {
      i++; // skip the escaped character
      continue;
    }
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if ((ch === "/" && line[i + 1] === "/") || (ch === "%" && line[i + 1] === "%")) {
        return line.slice(0, i);
      }
    }
  }
  return line;
}

/** Index of the first `}` outside a quoted string, or -1. */
function findClosingBrace(text: string): number {
  let quote = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "}") {
      return i;
    }
  }
  return -1;
}

function unquote(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseMetaBracket(
  rawBracket: string
): { pos: { x: number; y: number } | null; style: StyleOverride | null } {
  let pos: { x: number; y: number } | null = null;
  let style: StyleOverride | null = null;

  const content = rawBracket.trim();
  if (!content) return { pos, style };

  const posMatch = content.match(/\bpos\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/i);
  if (posMatch) {
    pos = { x: parseFloat(posMatch[1]), y: parseFloat(posMatch[2]) };
  }

  const fillMatch = content.match(/\bfill\s*:\s*([^,\]]+)/i);
  const strokeMatch = content.match(/\bstroke\s*:\s*([^,\]]+)/i);
  const textMatch = content.match(/\btext\s*:\s*([^,\]]+)/i);
  const swMatch = content.match(/\bstrokeWidth\s*:\s*(-?\d+(?:\.\d+)?)/i);

  if (fillMatch || strokeMatch || textMatch || swMatch) {
    style = {};
    if (fillMatch) style.fill = unquote(fillMatch[1]);
    if (strokeMatch) style.stroke = unquote(strokeMatch[1]);
    if (textMatch) style.text = unquote(textMatch[1]);
    if (swMatch) style.strokeWidth = parseFloat(swMatch[1]);
  }

  return { pos, style };
}

function normalizeCardinality(token: string, lineNum: number): LogicalCardinality {
  const cleaned = token.trim().toLowerCase().replace(/\s+/g, "");
  switch (cleaned) {
    case "1":
    case "1..1":
    case "1,1":
    case "||":
      return "1";
    case "0..1":
    case "0,1":
    case "|o":
    case "o|":
      return "0..1";
    case "1..n":
    case "1,n":
    case "1..*":
    case "1,*":
    case "n":
    case "*":
    case "|{":
    case "}|":
      return "1..N";
    case "0..n":
    case "0,n":
    case "0..*":
    case "0,*":
    case "o{":
    case "}o":
      return "0..N";
    default:
      throw new ParseError(`Invalid logical cardinality "${token}"`, lineNum, 1);
  }
}

function parseColumnLine(rawLine: string, lineNum: number): LogicalColumn | null {
  const line = rawLine.trim().replace(/,\s*$/, "");
  if (!line) return null;

  // Extract trailing constraint block [...]
  let constraintRaw = "";
  let mainPart = line;
  const bracketIdx = line.lastIndexOf("[");
  const closeBracketIdx = line.lastIndexOf("]");
  if (bracketIdx !== -1 && closeBracketIdx > bracketIdx) {
    constraintRaw = line.slice(bracketIdx + 1, closeBracketIdx);
    mainPart = line.slice(0, bracketIdx).trim();
  }

  // Parse name and optional dataType (supports "col: varchar(100)" or "col varchar(100)" or "col")
  let name = "";
  let dataType = "";

  const colonIdx = mainPart.indexOf(":");
  if (colonIdx !== -1) {
    name = unquote(mainPart.slice(0, colonIdx).trim());
    dataType = mainPart.slice(colonIdx + 1).trim();
  } else {
    // Support quoted name or first whitespace token
    const quotedMatch = mainPart.match(/^"([^"]+)"(?:\s+(.+))?$/);
    if (quotedMatch) {
      name = quotedMatch[1];
      dataType = (quotedMatch[2] || "").trim();
    } else {
      const parts = mainPart.split(/\s+/);
      name = parts[0] || "";
      dataType = parts.slice(1).join(" ").trim();
    }
  }

  if (!name) {
    throw new ParseError(`Expected column name`, lineNum, 1);
  }

  let isPk = false;
  let isFk = false;
  let isNotNull = false;
  let isUnique = false;
  let references: { table: string; column?: string } | null = null;

  if (constraintRaw.trim()) {
    const tokens = constraintRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    for (const tok of tokens) {
      const lower = tok.toLowerCase();
      if (lower === "pk" || lower === "primary key" || lower === "chave") {
        isPk = true;
      } else if (lower === "fk" || lower === "foreign key") {
        isFk = true;
      } else if (lower.startsWith("fk")) {
        isFk = true;
        const refMatch = tok.match(/^fk\s*(?:->|ref\s*:?)\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        if (refMatch) {
          references = { table: refMatch[1], column: refMatch[2] };
        }
      } else if (lower === "nn" || lower === "not null" || lower === "nao nulo" || lower === "não nulo") {
        isNotNull = true;
      } else if (lower === "uq" || lower === "unique" || lower === "unico" || lower === "único") {
        isUnique = true;
      } else if (lower.startsWith("ref")) {
        const refMatch = tok.match(/^ref\s*(?:->|:)?\s*([A-Za-z0-9_À-ÿ]+)(?:\.([A-Za-z0-9_À-ÿ]+))?/i);
        if (refMatch) {
          isFk = true;
          references = { table: refMatch[1], column: refMatch[2] };
        }
      }
    }
  }

  return {
    name,
    dataType,
    isPk,
    isFk,
    isNotNull,
    isUnique,
    references
  };
}

function parseTableEndpoint(raw: string): { table: string; column: string | null } {
  const trimmed = raw.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return { table: unquote(trimmed), column: null };
  }
  const dotIdx = trimmed.indexOf(".");
  if (dotIdx !== -1) {
    return {
      table: unquote(trimmed.slice(0, dotIdx)),
      column: unquote(trimmed.slice(dotIdx + 1))
    };
  }
  return { table: unquote(trimmed), column: null };
}

/**
 * Parses a Logical ER DSL string into a structured LogicalAST.
 */
export function parseLogicalDSL(input: string): LogicalAST {
  const lines = input.split(/\r?\n/);
  const config: LogicalConfig = {};
  const tables: LogicalTable[] = [];
  const views: LogicalView[] = [];
  const relations: LogicalRelation[] = [];
  const viewDependencies: LogicalViewDependency[] = [];
  const notes: DiagramNote[] = [];
  const noteLinks: LogicalNoteLink[] = [];

  let headerFound = false;
  let i = 0;

  while (i < lines.length) {
    const lineNum = i + 1;
    const cleaned = stripComment(lines[i]).trim();
    i++;

    if (!cleaned) continue;

    // 1. Header check
    if (!headerFound) {
      const firstWord = cleaned.split(/\s+/)[0].toLowerCase();
      if (LOGICAL_HEADERS.has(firstWord)) {
        headerFound = true;
        continue;
      }
      throw new ParseError(
        `Diagram must start with 'logicalER' or 'modeloLogico' header`,
        lineNum,
        1
      );
    }

    // 2. Config directives (including bilingual diagram title)
    const titleMatch = cleaned.match(/^(title|titulo|título|name|nome)\s+(.+)$/i);
    if (
      titleMatch &&
      !/^\s*(--|\.\.|\|\||\|o|o\||\}\||\|\{|\}o|o\{)/.test(titleMatch[2]) &&
      !titleMatch[2].includes("--") &&
      !titleMatch[2].includes("..")
    ) {
      const rawTitle = unquote(titleMatch[2].trim()).trim();
      if (rawTitle) {
        config.title = rawTitle;
      }
      continue;
    }

    const configMatch = cleaned.match(/^(theme|tema|notation|notacao|notação|dialect|dialeto)\s+([a-zA-Z0-9_-]+)$/i);
    if (configMatch) {
      const key = configMatch[1].toLowerCase();
      const val = configMatch[2].toLowerCase();
      if (key === "theme" || key === "tema") {
        config.theme = val as LogicalConfig["theme"];
      } else if (key === "dialect" || key === "dialeto") {
        if (val === "postgresql" || val === "postgres" || val === "pg") {
          config.dialect = "postgresql";
        } else if (val === "mysql") {
          config.dialect = "mysql";
        } else if (val === "sqlite" || val === "sqlite3") {
          config.dialect = "sqlite";
        }
      } else {
        if (val === "crowsfoot" || val === "numeric" || val === "both") {
          config.notation = val as LogicalNotation;
        }
      }
      continue;
    }

    // 3. Table declaration
    const tableMatch = cleaned.match(/^(?:table|tabela)\s+("[^"]+"|[^\s\[{]+)(.*)$/i);
    if (tableMatch) {
      const tableId = unquote(tableMatch[1]);
      let rest = tableMatch[2].trim();

      let pos: { x: number; y: number } | null = null;
      let style: StyleOverride | null = null;

      // Extract any [pos: ...] / [fill: ...] metadata blocks before '{'
      const braceIdx = rest.indexOf("{");
      const metaPart = braceIdx !== -1 ? rest.slice(0, braceIdx) : rest;
      const bracketMatches = metaPart.match(/\[[^\]]*\]/g);
      if (bracketMatches) {
        for (const bm of bracketMatches) {
          const parsedMeta = parseMetaBracket(bm.slice(1, -1));
          if (parsedMeta.pos) pos = parsedMeta.pos;
          if (parsedMeta.style) style = { ...(style || {}), ...parsedMeta.style };
        }
      }

      const columns: LogicalColumn[] = [];

      // Check if block opens on this line or the next non-empty line
      let hasBlock = braceIdx !== -1;
      let inlineAfterBrace = hasBlock ? rest.slice(braceIdx + 1).trim() : "";

      if (!hasBlock) {
        // Peek ahead for '{'
        let peekIdx = i;
        while (peekIdx < lines.length && !stripComment(lines[peekIdx]).trim()) {
          peekIdx++;
        }
        if (peekIdx < lines.length && stripComment(lines[peekIdx]).trim().startsWith("{")) {
          hasBlock = true;
          inlineAfterBrace = stripComment(lines[peekIdx]).trim().slice(1).trim();
          i = peekIdx + 1;
        }
      }

      if (hasBlock) {
        let closed = false;

        if (inlineAfterBrace) {
          const closeIdx = inlineAfterBrace.indexOf("}");
          if (closeIdx !== -1) {
            const inner = inlineAfterBrace.slice(0, closeIdx).trim();
            if (inner) {
              const col = parseColumnLine(inner, lineNum);
              if (col) columns.push(col);
            }
            closed = true;
          } else {
            const col = parseColumnLine(inlineAfterBrace, lineNum);
            if (col) columns.push(col);
          }
        }

        while (!closed && i < lines.length) {
          const colLineNum = i + 1;
          const colCleaned = stripComment(lines[i]).trim();
          i++;

          if (!colCleaned) continue;

          if (colCleaned === "}") {
            closed = true;
            break;
          }

          const closeIdx = colCleaned.indexOf("}");
          if (closeIdx !== -1) {
            const beforeClose = colCleaned.slice(0, closeIdx).trim();
            if (beforeClose) {
              const col = parseColumnLine(beforeClose, colLineNum);
              if (col) columns.push(col);
            }
            closed = true;
            break;
          }

          const col = parseColumnLine(colCleaned, colLineNum);
          if (col) columns.push(col);
        }

        if (!closed) {
          throw new ParseError(`Unclosed table block for "${tableId}"`, lineNum, 1);
        }
      }

      tables.push({
        id: tableId,
        columns,
        pos,
        style
      });
      continue;
    }

    // 3a-view. View / Materialized View declaration (the lookahead skips links from a table named "View")
    const viewMatch = cleaned.match(
      /^(materialized_view|visao_materializada|visão_materializada|view|visao|visão)\s+(?!--|\.\.|\|\||\|o|o\||\}\||\}o|\()("[^"]+"|[^\s\[{]+)(.*)$/i
    );
    if (viewMatch) {
      const kw = viewMatch[1].toLowerCase();
      let materialized =
        kw === "materialized_view" ||
        kw === "visao_materializada" ||
        kw === "visão_materializada";
      const viewId = unquote(viewMatch[2]);
      const rest = viewMatch[3].trim();

      let pos: { x: number; y: number } | null = null;
      let style: StyleOverride | null = null;

      const braceIdx = rest.indexOf("{");
      const metaPart = braceIdx !== -1 ? rest.slice(0, braceIdx) : rest;
      const bracketMatches = metaPart.match(/\[[^\]]*\]/g);
      if (bracketMatches) {
        for (const bm of bracketMatches) {
          const innerMeta = bm.slice(1, -1);
          if (/\b(?:materialized|materializada)\b/i.test(innerMeta)) {
            materialized = true;
          }
          const parsedMeta = parseMetaBracket(innerMeta);
          if (parsedMeta.pos) pos = parsedMeta.pos;
          if (parsedMeta.style) style = { ...(style || {}), ...parsedMeta.style };
        }
      }

      const columns: LogicalViewColumn[] = [];
      let query: string | null = null;

      const parseViewEntryLine = (entryLine: string, ln: number) => {
        const trimmedEntry = entryLine.trim().replace(/,\s*$/, "");
        if (!trimmedEntry) return;
        // Only a quoted value is the SQL body; `query: text` is an ordinary column
        const asMatch = trimmedEntry.match(
          /^(?:as|sql|query)\s*:\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')$/i
        );
        if (asMatch) {
          query = unescapeNoteDSLText(asMatch[1] ?? asMatch[2] ?? "");
          return;
        }
        const col = parseColumnLine(trimmedEntry, ln);
        if (col) {
          columns.push({ name: col.name, dataType: col.dataType });
        }
      };

      let hasBlock = braceIdx !== -1;
      let inlineAfterBrace = hasBlock ? rest.slice(braceIdx + 1).trim() : "";

      if (!hasBlock) {
        let peekIdx = i;
        while (peekIdx < lines.length && !stripComment(lines[peekIdx]).trim()) {
          peekIdx++;
        }
        if (peekIdx < lines.length && stripComment(lines[peekIdx]).trim().startsWith("{")) {
          hasBlock = true;
          inlineAfterBrace = stripComment(lines[peekIdx]).trim().slice(1).trim();
          i = peekIdx + 1;
        }
      }

      if (hasBlock) {
        let closed = false;

        if (inlineAfterBrace) {
          const closeIdx = findClosingBrace(inlineAfterBrace);
          if (closeIdx !== -1) {
            const inner = inlineAfterBrace.slice(0, closeIdx).trim();
            if (inner) parseViewEntryLine(inner, lineNum);
            closed = true;
          } else {
            parseViewEntryLine(inlineAfterBrace, lineNum);
          }
        }

        while (!closed && i < lines.length) {
          const colLineNum = i + 1;
          const colCleaned = stripComment(lines[i]).trim();
          i++;

          if (!colCleaned) continue;
          if (colCleaned === "}") {
            closed = true;
            break;
          }

          const closeIdx = findClosingBrace(colCleaned);
          if (closeIdx !== -1) {
            const beforeClose = colCleaned.slice(0, closeIdx).trim();
            if (beforeClose) parseViewEntryLine(beforeClose, colLineNum);
            closed = true;
            break;
          }

          parseViewEntryLine(colCleaned, colLineNum);
        }

        if (!closed) {
          throw new ParseError(`Unclosed view block for "${viewId}"`, lineNum, 1);
        }
      }

      views.push({
        id: viewId,
        columns,
        materialized,
        query,
        pos,
        style
      });
      continue;
    }

    // 3b. Sticky note declaration: note Id "Text" [pos: x, y] [fill: #...]
    const noteMatch = cleaned.match(/^(?:note|nota)\s+(.*)$/i);
    if (noteMatch) {
      const rest = noteMatch[1].trim();
      let noteId = `Nota_${notes.length + 1}`;
      let text = "";
      let pos: { x: number; y: number } | null = null;
      let style: StyleOverride | null = null;

      // Extract quoted string literal (supporting escaped quotes & \n)
      const strMatch = rest.match(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/);
      if (strMatch) {
        const rawText = strMatch[1] !== undefined ? strMatch[1] : strMatch[2] || "";
        text = unescapeNoteDSLText(rawText);

        const beforeStr = rest.slice(0, strMatch.index!).trim();
        const afterStr = rest.slice(strMatch.index! + strMatch[0].length).trim();

        const beforeIdMatch = beforeStr.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        if (beforeIdMatch) noteId = beforeIdMatch[1];

        const metaAll = `${beforeStr} ${afterStr}`;
        const bracketMatches = metaAll.match(/\[[^\]]*\]/g);
        if (bracketMatches) {
          for (const bm of bracketMatches) {
            const parsedMeta = parseMetaBracket(bm.slice(1, -1));
            if (parsedMeta.pos) pos = parsedMeta.pos;
            if (parsedMeta.style) style = { ...(style || {}), ...parsedMeta.style };
          }
        }
      } else {
        // Fallback: note Id [pos: ...] without text
        const idMatch = rest.match(/^([A-Za-z_À-ÿ][A-Za-z0-9_À-ÿ-]*)/);
        if (idMatch) noteId = idMatch[1];
        const bracketMatches = rest.match(/\[[^\]]*\]/g);
        if (bracketMatches) {
          for (const bm of bracketMatches) {
            const parsedMeta = parseMetaBracket(bm.slice(1, -1));
            if (parsedMeta.pos) pos = parsedMeta.pos;
            if (parsedMeta.style) style = { ...(style || {}), ...parsedMeta.style };
          }
        }
      }

      notes.push({
        id: noteId,
        text,
        pos,
        style: { fill: DEFAULT_NOTE_FILL, ...(style || {}) }
      });
      continue;
    }

    // 4. Relationship declaration
    // 4a. Symbolic Crow's Foot: A ||--o{ B : "label" or A |o..|{ B
    const symbolicRe =
      /^("[^"]+"|[^\s]+)\s+(\|\||\|o|o\||\}\||\|\{|\}o|o\{)\s*(--|\.\.)\s*(\|\||\|o|o\||\|\{|\}\||o\{|\}o)\s+("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/;
    const symMatch = cleaned.match(symbolicRe);
    if (symMatch) {
      const fromEp = parseTableEndpoint(symMatch[1]);
      const fromCard = normalizeCardinality(symMatch[2], lineNum);
      const identifying = symMatch[3] === "--";
      const toCard = normalizeCardinality(symMatch[4], lineNum);
      const toEp = parseTableEndpoint(symMatch[5]);
      const label = symMatch[6] ? unquote(symMatch[6]) : null;

      relations.push({
        id: `rel_${relations.length + 1}`,
        from: fromEp.table,
        to: toEp.table,
        fromColumn: fromEp.column,
        toColumn: toEp.column,
        fromCard,
        toCard,
        identifying,
        label,
        style: null
      });
      continue;
    }

    // 4b. Numeric cardinality: A (1,1) -- (0,n) B : "label" or A (1..1) .. (0..N) B
    const numericRe =
      /^("[^"]+"|[^\s(]+)\s*\(([^)]+)\)\s*(--|\.\.)\s*\(([^)]+)\)\s*("[^"]+"|[^\s:]+)(?:\s*:\s*(.+))?$/;
    const numMatch = cleaned.match(numericRe);
    if (numMatch) {
      const fromEp = parseTableEndpoint(numMatch[1]);
      const fromCard = normalizeCardinality(numMatch[2], lineNum);
      const identifying = numMatch[3] === "--";
      const toCard = normalizeCardinality(numMatch[4], lineNum);
      const toEp = parseTableEndpoint(numMatch[5]);
      const label = numMatch[6] ? unquote(numMatch[6]) : null;

      relations.push({
        id: `rel_${relations.length + 1}`,
        from: fromEp.table,
        to: toEp.table,
        fromColumn: fromEp.column,
        toColumn: toEp.column,
        fromCard,
        toCard,
        identifying,
        label,
        style: null
      });
      continue;
    }

    // 4c-view. View dependency lineage link: Source ..> ViewName (or Source --> ViewName)
    const viewDepRe = /^("[^"]+"|\S+?)\s*(?:\.\.>|-->)\s*("[^"]+"|[^\s:]+)$/;
    const viewDepMatch = cleaned.match(viewDepRe);
    if (viewDepMatch) {
      viewDependencies.push({
        id: `vdep_${viewDependencies.length + 1}`,
        from: unquote(viewDepMatch[1]),
        to: unquote(viewDepMatch[2])
      });
      continue;
    }

    // 4c. Dotted annotation link: Nota_1 .. Tabela (or Nota_1 -- Tabela)
    const noteLinkRe = /^("[^"]+"|[^\s.]+)\s*(\.\.|--)\s*("[^"]+"|[^\s:]+)$/;
    const noteLinkMatch = cleaned.match(noteLinkRe);
    if (noteLinkMatch) {
      noteLinks.push({
        id: `nlink_${noteLinks.length + 1}`,
        from: unquote(noteLinkMatch[1]),
        to: unquote(noteLinkMatch[3])
      });
      continue;
    }

    throw new ParseError(`Unexpected statement: "${cleaned}"`, lineNum, 1);
  }

  if (!headerFound) {
    throw new ParseError(`Empty diagram: expected 'logicalER' or 'modeloLogico' header`, 1, 1);
  }

  return {
    kind: "logical",
    config,
    tables,
    views,
    relations,
    viewDependencies,
    notes,
    noteLinks
  };
}
