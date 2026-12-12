import { StyleOverride } from "../types";
import { escapeNoteDSLText } from "../note-renderer";
import { LogicalAST, LogicalCardinality, LogicalColumn } from "./types";

function formatId(id: string): string {
  return /\s/.test(id) ? `"${id}"` : id;
}

function formatStyle(style?: StyleOverride | null): string {
  if (!style) return "";
  const parts: string[] = [];
  if (style.fill) parts.push(`fill: ${style.fill}`);
  if (style.stroke) parts.push(`stroke: ${style.stroke}`);
  if (style.text) parts.push(`text: ${style.text}`);
  if (style.strokeWidth) parts.push(`strokeWidth: ${style.strokeWidth}`);
  return parts.length > 0 ? ` [${parts.join(", ")}]` : "";
}

function formatLeftCardSymbol(card: LogicalCardinality): string {
  switch (card) {
    case "1":
      return "||";
    case "0..1":
      return "|o";
    case "1..N":
      return "}|";
    case "0..N":
      return "}o";
  }
}

function formatRightCardSymbol(card: LogicalCardinality): string {
  switch (card) {
    case "1":
      return "||";
    case "0..1":
      return "o|";
    case "1..N":
      return "|{";
    case "0..N":
      return "o{";
  }
}

function formatColumn(col: LogicalColumn): string {
  const constraints: string[] = [];
  if (col.isPk) constraints.push("pk");
  if (col.isFk) {
    if (col.references) {
      const refStr = col.references.column
        ? `${col.references.table}.${col.references.column}`
        : col.references.table;
      constraints.push(`fk -> ${refStr}`);
    } else {
      constraints.push("fk");
    }
  }
  if (col.isNotNull) constraints.push("not null");
  if (col.isUnique) constraints.push("unique");

  const typePart = col.dataType ? `: ${col.dataType}` : "";
  const constraintPart = constraints.length > 0 ? ` [${constraints.join(", ")}]` : "";
  return `  ${formatId(col.name)}${typePart}${constraintPart}`;
}

/**
 * Serializes a LogicalAST back into clean, formatted Logical ER DSL code.
 */
export function stringifyLogicalAST(ast: LogicalAST): string {
  const lines: string[] = [];
  lines.push("logicalER");

  if (ast.config.title && ast.config.title.trim()) {
    const escapedTitle = ast.config.title.trim().replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    lines.push(`title "${escapedTitle}"`);
  }
  if (ast.config.theme && ast.config.theme !== "default") {
    lines.push(`theme ${ast.config.theme}`);
  }
  if (ast.config.notation) {
    lines.push(`notation ${ast.config.notation}`);
  }
  if (ast.config.dialect) {
    lines.push(`dialect ${ast.config.dialect}`);
  }

  if (ast.tables.length > 0) {
    lines.push("");
    for (const table of ast.tables) {
      let header = `table ${formatId(table.id)}`;
      if (table.pos) {
        header += ` [pos: ${Math.round(table.pos.x)}, ${Math.round(table.pos.y)}]`;
      }
      header += formatStyle(table.style);

      if (table.columns.length === 0) {
        lines.push(`${header} {}`);
      } else {
        lines.push(`${header} {`);
        for (const col of table.columns) {
          lines.push(formatColumn(col));
        }
        lines.push("}");
      }
      lines.push("");
    }
  }

  if (ast.views && ast.views.length > 0) {
    if (lines[lines.length - 1] !== "") lines.push("");
    for (const view of ast.views) {
      const kw = view.materialized ? "materialized_view" : "view";
      let header = `${kw} ${formatId(view.id)}`;
      if (view.pos) {
        header += ` [pos: ${Math.round(view.pos.x)}, ${Math.round(view.pos.y)}]`;
      }
      header += formatStyle(view.style);

      const hasQuery = Boolean(view.query && view.query.trim());
      if (view.columns.length === 0 && !hasQuery) {
        lines.push(`${header} {}`);
      } else {
        lines.push(`${header} {`);
        for (const col of view.columns) {
          const typePart = col.dataType ? `: ${col.dataType}` : "";
          lines.push(`  ${formatId(col.name)}${typePart}`);
        }
        if (hasQuery && view.query) {
          lines.push(`  as: "${escapeNoteDSLText(view.query.trim())}"`);
        }
        lines.push("}");
      }
      lines.push("");
    }
  }

  if (ast.relations.length > 0) {
    if (lines[lines.length - 1] !== "") lines.push("");
    for (const rel of ast.relations) {
      const fromStr = rel.fromColumn
        ? `${formatId(rel.from)}.${formatId(rel.fromColumn)}`
        : formatId(rel.from);
      const toStr = rel.toColumn
        ? `${formatId(rel.to)}.${formatId(rel.toColumn)}`
        : formatId(rel.to);
      const leftSym = formatLeftCardSymbol(rel.fromCard);
      const lineSym = rel.identifying ? "--" : "..";
      const rightSym = formatRightCardSymbol(rel.toCard);
      const labelPart = rel.label ? ` : "${rel.label}"` : "";

      lines.push(`${fromStr} ${leftSym}${lineSym}${rightSym} ${toStr}${labelPart}`);
    }
  }

  if (ast.viewDependencies && ast.viewDependencies.length > 0) {
    if (lines[lines.length - 1] !== "") lines.push("");
    for (const dep of ast.viewDependencies) {
      lines.push(`${formatId(dep.from)} ..> ${formatId(dep.to)}`);
    }
  }

  if (ast.notes && ast.notes.length > 0) {
    if (lines[lines.length - 1] !== "") lines.push("");
    for (const note of ast.notes) {
      let line = `note ${formatId(note.id)} "${escapeNoteDSLText(note.text)}"`;
      if (note.pos) {
        line += ` [pos: ${Math.round(note.pos.x)}, ${Math.round(note.pos.y)}]`;
      }
      line += formatStyle(note.style);
      lines.push(line);
    }
  }

  if (ast.noteLinks && ast.noteLinks.length > 0) {
    if (lines[lines.length - 1] !== "") lines.push("");
    for (const link of ast.noteLinks) {
      lines.push(`${formatId(link.from)} .. ${formatId(link.to)}`);
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
