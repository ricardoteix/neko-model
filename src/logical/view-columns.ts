import { LogicalAST, LogicalView, LogicalViewColumn } from "./types";

export interface ViewSource {
  id: string;
  kind: "table" | "view";
  columns: LogicalViewColumn[];
}

export interface ViewImportCandidate {
  name: string;
  dataType: string;
  /** Name the column gets in the view. */
  importName: string;
  alreadyImported: boolean;
}

const sameName = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

const hasColumn = (columns: LogicalViewColumn[], name: string) =>
  columns.some((c) => sameName(c.name, name));

/** Tables and upstream views linked to a view with `..>`, in link order and without repeats. */
export function getViewSources(ast: LogicalAST, viewId: string): ViewSource[] {
  const sources: ViewSource[] = [];
  for (const dep of ast.viewDependencies || []) {
    if (dep.to !== viewId || dep.from === viewId || sources.some((s) => s.id === dep.from)) continue;
    const table = ast.tables.find((t) => t.id === dep.from);
    const node = table || (ast.views || []).find((v) => v.id === dep.from);
    if (!node) continue;
    sources.push({
      id: node.id,
      kind: table ? "table" : "view",
      columns: node.columns.map((c) => ({ name: c.name, dataType: c.dataType }))
    });
  }
  return sources;
}

/** Name that disambiguates a column shared by several sources, e.g. `id_Pedido`. */
function qualifiedName(column: string, sourceId: string): string {
  return `${column}_${sourceId.replace(/\s+/g, "_")}`;
}

/**
 * Finds which source column a view column stands for: the first source with that exact
 * name, otherwise a `<column>_<source>` name created by the import.
 */
export function resolveViewColumn(
  name: string,
  sources: ViewSource[]
): { sourceId: string; column: string } | null {
  for (const src of sources) {
    const col = src.columns.find((c) => sameName(c.name, name));
    if (col) return { sourceId: src.id, column: col.name };
  }
  for (const src of sources) {
    const col = src.columns.find((c) => sameName(qualifiedName(c.name, src.id), name));
    if (col) return { sourceId: src.id, column: col.name };
  }
  return null;
}

/** Auto-increment belongs to the table; the projected value is a plain integer. */
export function toProjectedType(dataType: string): string {
  switch (dataType.trim().toLowerCase()) {
    case "serial":
      return "integer";
    case "bigserial":
      return "bigint";
    case "smallserial":
      return "smallint";
    default:
      return dataType;
  }
}

/** Lists the columns a view can import from its linked sources, grouped by source. */
export function getViewImportCandidates(
  ast: LogicalAST,
  view: LogicalView
): Array<{ source: ViewSource; columns: ViewImportCandidate[] }> {
  const sources = getViewSources(ast, view.id);
  return sources.map((source) => ({
    source,
    columns: source.columns.map((col) => {
      // Keep the plain name only when it would resolve back to this same source
      const ownsName = resolveViewColumn(col.name, sources)?.sourceId === source.id;
      const importName = ownsName ? col.name : qualifiedName(col.name, source.id);
      return {
        name: col.name,
        dataType: toProjectedType(col.dataType),
        importName,
        alreadyImported: hasColumn(view.columns, importName)
      };
    })
  }));
}

/** Adds the picked source columns to the view, skipping the ones it already has. */
export function importViewColumns(
  ast: LogicalAST,
  view: LogicalView,
  picks: Array<{ sourceId: string; column: string }>
): number {
  let added = 0;
  for (const { source, columns } of getViewImportCandidates(ast, view)) {
    for (const col of columns) {
      const picked = picks.some((p) => p.sourceId === source.id && p.column === col.name);
      if (!picked || hasColumn(view.columns, col.importName)) continue;
      view.columns.push({ name: col.importName, dataType: col.dataType });
      added++;
    }
  }
  return added;
}

/** Whether `from ..> to` is new, starts at a table or view, ends at a view, and closes no cycle. */
export function canLinkViewDependency(ast: LogicalAST, from: string, to: string): boolean {
  const views = ast.views || [];
  const deps = ast.viewDependencies || [];
  if (from === to || !views.some((v) => v.id === to)) return false;
  if (!views.some((v) => v.id === from) && !ast.tables.some((t) => t.id === from)) return false;
  if (deps.some((d) => d.from === from && d.to === to)) return false;

  // A cycle exists if `from` already reads, directly or not, from `to`
  const pending = [to];
  const seen = new Set<string>();
  while (pending.length > 0) {
    const id = pending.pop()!;
    if (id === from) return false;
    if (seen.has(id)) continue;
    seen.add(id);
    for (const d of deps) if (d.from === id) pending.push(d.to);
  }
  return true;
}

/** Points view dependencies and note links at the new ID of a renamed table or view. */
export function renameLinkedNode(ast: LogicalAST, oldId: string, newId: string): void {
  for (const link of [...(ast.viewDependencies || []), ...(ast.noteLinks || [])]) {
    if (link.from === oldId) link.from = newId;
    if (link.to === oldId) link.to = newId;
  }
}

/** Removes view dependencies and note links attached to a deleted node. */
export function removeLinkedNode(ast: LogicalAST, id: string): void {
  const keep = (l: { from: string; to: string }) => l.from !== id && l.to !== id;
  if (ast.viewDependencies) ast.viewDependencies = ast.viewDependencies.filter(keep);
  if (ast.noteLinks) ast.noteLinks = ast.noteLinks.filter(keep);
}
