import { DiagramNote, StyleOverride } from "../types";

export type DiagramKind = "conceptual" | "logical";

export type LogicalCardinality = "1" | "0..1" | "1..N" | "0..N";

export type LogicalNotation = "crowsfoot" | "numeric" | "both";

export type SqlDialect = "postgresql" | "mysql" | "sqlite";

export interface LogicalColumn {
  name: string;
  dataType: string;
  isPk: boolean;
  isFk: boolean;
  isNotNull: boolean;
  isUnique: boolean;
  references?: { table: string; column?: string } | null;
}

export interface LogicalTable {
  id: string;
  columns: LogicalColumn[];
  pos?: { x: number; y: number } | null;
  style?: StyleOverride | null;
}

export interface LogicalViewColumn {
  name: string;
  dataType: string;
}

export interface LogicalView {
  id: string;
  columns: LogicalViewColumn[];
  materialized?: boolean;
  query?: string | null;
  pos?: { x: number; y: number } | null;
  style?: StyleOverride | null;
}

export interface LogicalViewDependency {
  id: string;
  from: string; // source Table or upstream View ID
  to: string;   // target View ID
}

export interface LogicalRelation {
  id: string;
  from: string;
  to: string;
  fromColumn?: string | null;
  toColumn?: string | null;
  fromCard: LogicalCardinality;
  toCard: LogicalCardinality;
  identifying: boolean; // true = solid (--), false = dashed (..)
  label?: string | null;
  style?: { stroke?: string; strokeWidth?: number } | null;
}

export interface LogicalConfig {
  title?: string;
  theme?: "default" | "dark" | "forest" | "neutral";
  notation?: LogicalNotation;
  dialect?: SqlDialect;
  [key: string]: any;
}

export interface LogicalNoteLink {
  id: string;
  from: string;
  to: string;
}

export interface LogicalAST {
  kind: "logical";
  config: LogicalConfig;
  tables: LogicalTable[];
  views?: LogicalView[];
  relations: LogicalRelation[];
  viewDependencies?: LogicalViewDependency[];
  notes?: DiagramNote[];
  noteLinks?: LogicalNoteLink[];
}

export interface PositionedLogicalNoteLink {
  id: string;
  from: string;
  to: string;
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
}

export interface PositionedLogicalNote {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  style?: StyleOverride | null;
}

export interface PositionedLogicalTable {
  id: string;
  x: number; // center X
  y: number; // center Y
  width: number;
  height: number;
  headerHeight: number;
  rowHeight: number;
  columns: LogicalColumn[];
  style?: StyleOverride | null;
}

export interface PositionedLogicalView {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  headerHeight: number;
  rowHeight: number;
  columns: LogicalViewColumn[];
  materialized: boolean;
  query?: string | null;
  style?: StyleOverride | null;
}

export interface PositionedLogicalViewDependency {
  id: string;
  from: string;
  to: string;
  startPoint: { x: number; y: number; side: "left" | "right" | "top" | "bottom" };
  endPoint: { x: number; y: number; side: "left" | "right" | "top" | "bottom" };
}

export interface PositionedLogicalRelation {
  id: string;
  from: string;
  to: string;
  fromColumn?: string | null;
  toColumn?: string | null;
  fromCard: LogicalCardinality;
  toCard: LogicalCardinality;
  identifying: boolean;
  label?: string | null;
  style?: { stroke?: string; strokeWidth?: number } | null;
  // Exact border anchor points on the source and target tables
  startPoint: { x: number; y: number; side: "left" | "right" | "top" | "bottom" };
  endPoint: { x: number; y: number; side: "left" | "right" | "top" | "bottom" };
}

export interface PositionedLogicalGraph {
  minX: number;
  minY: number;
  width: number;
  height: number;
  tables: Map<string, PositionedLogicalTable>;
  views?: Map<string, PositionedLogicalView>;
  relations: PositionedLogicalRelation[];
  viewDependencies?: PositionedLogicalViewDependency[];
  notes?: Map<string, PositionedLogicalNote>;
  noteLinks?: PositionedLogicalNoteLink[];
}

export interface LogicalRenderOptions {
  title?: string;
  theme?: "default" | "dark" | "forest" | "neutral";
  notation?: LogicalNotation;
  interactive?: boolean;
}
