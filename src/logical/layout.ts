import dagre from "dagre";
import { measureNoteBox } from "../note-renderer";
import {
  LogicalAST,
  PositionedLogicalGraph,
  PositionedLogicalNote,
  PositionedLogicalNoteLink,
  PositionedLogicalRelation,
  PositionedLogicalTable
} from "./types";

const HEADER_HEIGHT = 36;
const ROW_HEIGHT = 26;
const TABLE_PADDING_BOTTOM = 8;
const MIN_TABLE_WIDTH = 220;
const CHAR_WIDTH_NAME = 7.8;
const CHAR_WIDTH_TYPE = 7.2;

function measureTableSize(table: LogicalAST["tables"][number]): { width: number; height: number } {
  const titleWidth = table.id.length * 8.6 + 44;
  let maxRowWidth = MIN_TABLE_WIDTH;

  for (const col of table.columns) {
    const keyBadgeWidth = (col.isPk ? 28 : 0) + (col.isFk ? 28 : 0) + (col.isPk || col.isFk ? 8 : 0);
    const nameWidth = col.name.length * CHAR_WIDTH_NAME;
    const typeWidth = col.dataType ? col.dataType.length * CHAR_WIDTH_TYPE + 18 : 0;
    const flagsWidth = (col.isNotNull ? 26 : 0) + (col.isUnique ? 26 : 0);
    const rowWidth = 24 + keyBadgeWidth + nameWidth + typeWidth + flagsWidth + 16;
    if (rowWidth > maxRowWidth) maxRowWidth = rowWidth;
  }

  const width = Math.ceil(Math.max(MIN_TABLE_WIDTH, titleWidth, maxRowWidth) / 10) * 10;
  const rowsCount = Math.max(1, table.columns.length);
  const height = HEADER_HEIGHT + rowsCount * ROW_HEIGHT + TABLE_PADDING_BOTTOM;
  return { width, height };
}

function pickAnchorSide(
  from: PositionedLogicalTable,
  to: PositionedLogicalTable
): { fromSide: "left" | "right" | "top" | "bottom"; toSide: "left" | "right" | "top" | "bottom" } {
  if (from.id === to.id) {
    return { fromSide: "right", toSide: "bottom" };
  }

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const horizGap = Math.abs(dx) - (from.width / 2 + to.width / 2);
  const vertGap = Math.abs(dy) - (from.height / 2 + to.height / 2);

  if (horizGap >= vertGap) {
    return dx >= 0
      ? { fromSide: "right", toSide: "left" }
      : { fromSide: "left", toSide: "right" };
  }
  return dy >= 0
    ? { fromSide: "bottom", toSide: "top" }
    : { fromSide: "top", toSide: "bottom" };
}

function computeAnchorPoint(
  table: PositionedLogicalTable,
  side: "left" | "right" | "top" | "bottom",
  slotOffset: number
): { x: number; y: number; side: "left" | "right" | "top" | "bottom" } {
  switch (side) {
    case "left":
      return { x: table.x - table.width / 2, y: table.y + slotOffset, side };
    case "right":
      return { x: table.x + table.width / 2, y: table.y + slotOffset, side };
    case "top":
      return { x: table.x + slotOffset, y: table.y - table.height / 2, side };
    case "bottom":
      return { x: table.x + slotOffset, y: table.y + table.height / 2, side };
  }
}

/**
 * Computes layout coordinates for all tables and relation anchor points in a LogicalAST.
 */
export function layoutLogicalDiagram(ast: LogicalAST): PositionedLogicalGraph {
  const g = new dagre.graphlib.Graph();
  g.setGraph({
    rankdir: "LR",
    nodesep: 80,
    ranksep: 170,
    marginx: 60,
    marginy: 60
  });
  g.setDefaultEdgeLabel(() => ({}));

  const sizes = new Map<string, { width: number; height: number }>();

  for (const table of ast.tables) {
    const size = measureTableSize(table);
    sizes.set(table.id, size);
    g.setNode(table.id, { width: size.width, height: size.height });
  }

  for (const rel of ast.relations) {
    if (sizes.has(rel.from) && sizes.has(rel.to) && rel.from !== rel.to) {
      g.setEdge(rel.from, rel.to);
    }
  }

  dagre.layout(g);

  const tables = new Map<string, PositionedLogicalTable>();
  const notes = new Map<string, PositionedLogicalNote>();
  const hasAnyManualPos =
    ast.tables.some((t) => Boolean(t.pos)) || (ast.notes || []).some((n) => Boolean(n.pos));

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const table of ast.tables) {
    const size = sizes.get(table.id)!;
    const dNode = g.node(table.id);
    const x = table.pos ? table.pos.x : dNode ? dNode.x : 200;
    const y = table.pos ? table.pos.y : dNode ? dNode.y : 160;

    minX = Math.min(minX, x - size.width / 2);
    minY = Math.min(minY, y - size.height / 2);
    maxX = Math.max(maxX, x + size.width / 2);
    maxY = Math.max(maxY, y + size.height / 2);

    tables.set(table.id, {
      id: table.id,
      x,
      y,
      width: size.width,
      height: size.height,
      headerHeight: HEADER_HEIGHT,
      rowHeight: ROW_HEIGHT,
      columns: table.columns,
      style: table.style || null
    });
  }

  // Place Sticky Notes
  if (ast.notes && ast.notes.length > 0) {
    let autoY = minY === Infinity ? 120 : minY + 40;
    const autoX = maxX === -Infinity ? 220 : maxX + 140;
    for (const note of ast.notes) {
      const box = measureNoteBox(note.text);
      const x = note.pos ? note.pos.x : autoX;
      const y = note.pos ? note.pos.y : autoY;
      if (!note.pos) autoY += box.height + 24;

      minX = Math.min(minX, x - box.width / 2);
      minY = Math.min(minY, y - box.height / 2);
      maxX = Math.max(maxX, x + box.width / 2);
      maxY = Math.max(maxY, y + box.height / 2);

      notes.set(note.id, {
        id: note.id,
        x,
        y,
        width: box.width,
        height: box.height,
        text: note.text,
        style: note.style || null
      });
    }
  }

  const padding = 70;
  const offsetX = hasAnyManualPos ? 0 : minX === Infinity ? 0 : -minX + padding;
  const offsetY = hasAnyManualPos ? 0 : minY === Infinity ? 0 : -minY + padding;

  if (offsetX !== 0 || offsetY !== 0) {
    for (const t of tables.values()) {
      t.x += offsetX;
      t.y += offsetY;
    }
    for (const n of notes.values()) {
      n.x += offsetX;
      n.y += offsetY;
    }
  }

  const computedMinX = hasAnyManualPos
    ? minX === Infinity
      ? 0
      : Math.round(minX - padding)
    : 0;
  const computedMinY = hasAnyManualPos
    ? minY === Infinity
      ? 0
      : Math.round(minY - padding)
    : 0;
  const width =
    minX === Infinity || maxX === -Infinity ? 800 : Math.round(maxX - minX + 2 * padding);
  const height =
    minY === Infinity || maxY === -Infinity ? 600 : Math.round(maxY - minY + 2 * padding);

  // Track parallel connections per table+side so endpoints spread nicely
  const sideGroups = new Map<string, number[]>();
  const pendingSides: Array<{
    rel: LogicalAST["relations"][number];
    fromTable: PositionedLogicalTable;
    toTable: PositionedLogicalTable;
    fromSide: "left" | "right" | "top" | "bottom";
    toSide: "left" | "right" | "top" | "bottom";
  }> = [];

  for (let idx = 0; idx < ast.relations.length; idx++) {
    const rel = ast.relations[idx];
    const fromTable = tables.get(rel.from);
    const toTable = tables.get(rel.to);
    if (!fromTable || !toTable) continue;

    const { fromSide, toSide } = pickAnchorSide(fromTable, toTable);
    const fromKey = `${fromTable.id}:${fromSide}`;
    const toKey = `${toTable.id}:${toSide}`;

    if (!sideGroups.has(fromKey)) sideGroups.set(fromKey, []);
    sideGroups.get(fromKey)!.push(pendingSides.length);

    if (!sideGroups.has(toKey)) sideGroups.set(toKey, []);
    sideGroups.get(toKey)!.push(pendingSides.length);

    pendingSides.push({ rel, fromTable, toTable, fromSide, toSide });
  }

  const relations: PositionedLogicalRelation[] = pendingSides.map((item, idx) => {
    const fromKey = `${item.fromTable.id}:${item.fromSide}`;
    const toKey = `${item.toTable.id}:${item.toSide}`;
    const fromList = sideGroups.get(fromKey) || [idx];
    const toList = sideGroups.get(toKey) || [idx];

    const fromPos = fromList.indexOf(idx);
    const toPos = toList.indexOf(idx);
    const fromOffset = (fromPos - (fromList.length - 1) / 2) * 22;
    const toOffset = (toPos - (toList.length - 1) / 2) * 22;

    return {
      id: item.rel.id,
      from: item.rel.from,
      to: item.rel.to,
      fromColumn: item.rel.fromColumn,
      toColumn: item.rel.toColumn,
      fromCard: item.rel.fromCard,
      toCard: item.rel.toCard,
      identifying: item.rel.identifying,
      label: item.rel.label || null,
      style: item.rel.style || null,
      startPoint: computeAnchorPoint(item.fromTable, item.fromSide, fromOffset),
      endPoint: computeAnchorPoint(item.toTable, item.toSide, toOffset)
    };
  });

  // Compute border-to-border anchor points for dotted note annotation links
  const noteLinks: PositionedLogicalNoteLink[] = [];
  for (const link of ast.noteLinks || []) {
    const fromBox = tables.get(link.from) || notes.get(link.from);
    const toBox = tables.get(link.to) || notes.get(link.to);
    if (!fromBox || !toBox) continue;

    const dx = toBox.x - fromBox.x;
    const dy = toBox.y - fromBox.y;
    const horizGap = Math.abs(dx) - (fromBox.width / 2 + toBox.width / 2);
    const vertGap = Math.abs(dy) - (fromBox.height / 2 + toBox.height / 2);

    let startPoint: { x: number; y: number };
    let endPoint: { x: number; y: number };

    if (horizGap >= vertGap) {
      startPoint = { x: fromBox.x + (dx >= 0 ? fromBox.width / 2 : -fromBox.width / 2), y: fromBox.y };
      endPoint = { x: toBox.x + (dx >= 0 ? -toBox.width / 2 : toBox.width / 2), y: toBox.y };
    } else {
      startPoint = { x: fromBox.x, y: fromBox.y + (dy >= 0 ? fromBox.height / 2 : -fromBox.height / 2) };
      endPoint = { x: toBox.x, y: toBox.y + (dy >= 0 ? -toBox.height / 2 : toBox.height / 2) };
    }

    noteLinks.push({
      id: link.id,
      from: link.from,
      to: link.to,
      startPoint,
      endPoint
    });
  }

  return {
    minX: computedMinX,
    minY: computedMinY,
    width,
    height,
    tables,
    relations,
    notes,
    noteLinks
  };
}
