import dagre from "dagre";
import { measureNoteBox } from "./note-renderer";
import { isHeuserNotation } from "./conceptual-notation";
import {
  ChenAST,
  PositionedGraph,
  PositionedNode,
  PositionedEdge,
  LayoutOptions,
  Attribute,
  StyleOverride
} from "./types";

// Base interface for layout engines
export interface LayoutEngine {
  layout(ast: ChenAST, options: LayoutOptions): PositionedGraph;
}

// Default implementation: Dagre for core, Radial for attributes
export class DagreRadialLayoutEngine implements LayoutEngine {
  public layout(ast: ChenAST, options: LayoutOptions): PositionedGraph {
    const heuserMode = isHeuserNotation(options.conceptualNotation ?? ast.config.notation);
    const nodes = new Map<string, PositionedNode>();
    const edges: PositionedEdge[] = [];

    // 1. Initialize Dagre Graph for core elements (Entities, Relationships, Specializations)
    const g = new dagre.graphlib.Graph();
    g.setGraph({
      rankdir: "TB",
      nodesep: 120,
      edgesep: 80,
      ranksep: 120
    });
    g.setDefaultEdgeLabel(() => ({}));

    // Add Entities to core layout
    for (const ent of ast.entities) {
      g.setNode(ent.id, { width: 140, height: 60 });
    }

    // Add Relationships to core layout
    for (const rel of ast.relationships) {
      g.setNode(rel.id, { width: 100, height: 100 });
    }

    // Add Specializations to core layout
    for (const spec of ast.specializations) {
      g.setNode(spec.id, { width: 80, height: 80 });
    }

    // Add Core Edges (Entities connected to Relationships, and Specialization connections)
    // Skip connections involving Sticky Notes so Dagre doesn't distort ER ranks
    const noteIdSet = new Set((ast.notes || []).map((n) => n.id));
    for (const conn of ast.connections) {
      if (noteIdSet.has(conn.from) || noteIdSet.has(conn.to)) continue;
      if (g.hasNode(conn.from) && g.hasNode(conn.to)) {
        g.setEdge(conn.from, conn.to);
      }
    }

    for (const spec of ast.specializations) {
      if (spec.superclass) {
        g.setEdge(spec.superclass, spec.id);
      }
      for (const sub of spec.subclasses) {
        g.setEdge(spec.id, sub);
      }
    }

    // Run Dagre Layout
    dagre.layout(g);

    // Retrieve computed coordinates for core nodes
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    // Helper to register node bounding box
    const updateBounds = (x: number, y: number, w: number, h: number) => {
      minX = Math.min(minX, x - w / 2);
      minY = Math.min(minY, y - h / 2);
      maxX = Math.max(maxX, x + w / 2);
      maxY = Math.max(maxY, y + h / 2);
    };

    // Store Entities
    for (const ent of ast.entities) {
      const dNode = g.node(ent.id);
      const x = ent.pos ? ent.pos.x : dNode.x;
      const y = ent.pos ? ent.pos.y : dNode.y;
      nodes.set(ent.id, {
        id: ent.id,
        type: ent.isWeak ? "weak_entity" : "entity",
        x,
        y,
        width: 140,
        height: 60,
        label: ent.id,
        offset: ent.offset,
        style: ent.style
      });
      updateBounds(x, y, 140, 60);
    }

    // Store Relationships
    for (const rel of ast.relationships) {
      const dNode = g.node(rel.id);
      const x = rel.pos ? rel.pos.x : dNode.x;
      const y = rel.pos ? rel.pos.y : dNode.y;
      nodes.set(rel.id, {
        id: rel.id,
        type: rel.isIdentifying ? "identifying_relationship" : "relationship",
        x,
        y,
        width: 100,
        height: 100,
        label: rel.id,
        offset: rel.offset,
        style: rel.style
      });
      updateBounds(x, y, 100, 100);
    }

    // Store Specializations
    for (const spec of ast.specializations) {
      const dNode = g.node(spec.id);
      const x = spec.pos ? spec.pos.x : dNode.x;
      const y = spec.pos ? spec.pos.y : dNode.y;
      const label = spec.type === "disjoint" ? "d" : "o";
      nodes.set(spec.id, {
        id: spec.id,
        type: "specialization",
        x,
        y,
        width: 80,
        height: 80,
        label,
        offset: null,
        style: null,
        specializationType: spec.type,
        participation: spec.participation
      });
      updateBounds(x, y, 80, 80);
    }

    // Build Positioned Edges for core graph
    for (const conn of ast.connections) {
      const edgeData = g.edge(conn.from, conn.to);
      const fromNode = nodes.get(conn.from);
      const toNode = nodes.get(conn.to);

      if (fromNode && toNode) {
        // Fallback points: straight line between nodes if dagre did not provide points
        const points = edgeData?.points || [
          { x: fromNode.x, y: fromNode.y },
          { x: toNode.x, y: toNode.y }
        ];

        edges.push({
          from: conn.from,
          to: conn.to,
          points,
          cardinality: conn.cardinality,
          participation: conn.participation,
          role: conn.role,
          labelOffset: conn.labelOffset,
          style: conn.style
        });
      }
    }

    // Connect Specializations in Edges
    for (const spec of ast.specializations) {
      const superNode = nodes.get(spec.superclass);
      const specNode = nodes.get(spec.id);
      if (superNode && specNode) {
        edges.push({
          from: spec.superclass,
          to: spec.id,
          points: [
            { x: superNode.x, y: superNode.y },
            { x: specNode.x, y: specNode.y }
          ],
          cardinality: null,
          participation: spec.participation, // Can be total (double line) to specialization circle
          role: null,
          labelOffset: null,
          style: null
        });
      }

      for (const sub of spec.subclasses) {
        const subNode = nodes.get(sub);
        if (specNode && subNode) {
          edges.push({
            from: spec.id,
            to: sub,
            points: [
              { x: specNode.x, y: specNode.y },
              { x: subNode.x, y: subNode.y }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      }
    }

    // Helper to shift a node and all of its downstream connected neighbors recursively
    const shiftSubGraph = (
      startNodeId: string,
      excludeNodeId: string,
      dx: number,
      dy: number,
      compSet: Set<string>
    ) => {
      const visited = new Set<string>();
      visited.add(excludeNodeId);

      const queue = [startNodeId];
      visited.add(startNodeId);

      while (queue.length > 0) {
        const currId = queue.shift()!;
        const node = nodes.get(currId);
        if (node) {
          node.x += dx;
          node.y += dy;
        }

        // Propagate shift to neighbors (directed downstream only, constrained to current component)
        for (const edge of edges) {
          if (edge.from === currId) {
            const neighbor = edge.to;
            if (!visited.has(neighbor) && compSet.has(neighbor)) {
              // Only shift core nodes, not attribute nodes (which are placed dynamically later)
              const neighNode = nodes.get(neighbor);
              if (neighNode && neighNode.type !== "attribute") {
                visited.add(neighbor);
                queue.push(neighbor);
              }
            }
          }
        }
      }
    };

    // Identify connected components of core nodes
    const visitedCore = new Set<string>();
    const components: string[][] = [];

    for (const nodeId of nodes.keys()) {
      const node = nodes.get(nodeId)!;
      if (node.type === "attribute") continue;
      if (visitedCore.has(nodeId)) continue;

      // BFS to find all nodes in this component
      const comp: string[] = [];
      const queue = [nodeId];
      visitedCore.add(nodeId);

      while (queue.length > 0) {
        const currId = queue.shift()!;
        comp.push(currId);

        // Traverse neighbors (undirected for component traversal)
        for (const edge of edges) {
          let neighbor: string | null = null;
          if (edge.from === currId) {
            neighbor = edge.to;
          } else if (edge.to === currId) {
            neighbor = edge.from;
          }

          if (neighbor && !visitedCore.has(neighbor)) {
            const neighNode = nodes.get(neighbor);
            if (neighNode && neighNode.type !== "attribute") {
              visitedCore.add(neighbor);
              queue.push(neighbor);
            }
          }
        }
      }
      components.push(comp);
    }

    // Measure original min x of each component for sorting
    const originalMinX = new Map<string[], number>();
    for (const comp of components) {
      let minXVal = Infinity;
      for (const id of comp) {
        minXVal = Math.min(minXVal, nodes.get(id)!.x);
      }
      originalMinX.set(comp, minXVal);
    }

    // Sort components to preserve Dagre's relative horizontal order
    components.sort((a, b) => originalMinX.get(a)! - originalMinX.get(b)!);

    // Apply local layout (connection directions and overlap resolution) inside each component
    for (const comp of components) {
      const compSet = new Set(comp);

      // Check if this component has any manual position overrides
      const hasManualPos = comp.some(id => {
        const ent = ast.entities.find(e => e.id === id);
        const rel = ast.relationships.find(r => r.id === id);
        const spec = ast.specializations.find(s => s.id === id);
        return (ent && ent.pos) || (rel && rel.pos) || (spec && spec.pos);
      });

      // Apply relative connection directions (dir metadata) locally
      for (const conn of ast.connections) {
        if (conn.dir && compSet.has(conn.from) && compSet.has(conn.to)) {
          const fromNode = nodes.get(conn.from);
          const toNode = nodes.get(conn.to);
          if (fromNode && toNode) {
            // Determine layout spacing based on directions
            let spacing = 0;
            if (conn.dir === "right" || conn.dir === "left") {
              spacing = fromNode.width / 2 + toNode.width / 2 + 100;
            } else {
              spacing = fromNode.height / 2 + toNode.height / 2 + 80;
            }

            let targetX = fromNode.x;
            let targetY = fromNode.y;

            if (conn.dir === "right") {
              targetX = fromNode.x + spacing;
            } else if (conn.dir === "left") {
              targetX = fromNode.x - spacing;
            } else if (conn.dir === "down") {
              targetY = fromNode.y + spacing;
            } else if (conn.dir === "up") {
              targetY = fromNode.y - spacing;
            }

            const dx = targetX - toNode.x;
            const dy = targetY - toNode.y;

            // Apply shift to target node and propagate downstream within component
            shiftSubGraph(conn.to, conn.from, dx, dy, compSet);
          }
        }
      }

      // Resolve overlaps by pushing nodes horizontally to the right locally
      const resolveLocalOverlaps = () => {
        const margin = 35; // minimum separation margin between core node boundaries
        let resolvedAny = true;
        let iterations = 0;

        while (resolvedAny && iterations < 30) {
          resolvedAny = false;
          iterations++;

          // Get core nodes belonging to this component
          const compNodes = comp.map(id => nodes.get(id)!).filter(n => n !== undefined);

          for (let i = 0; i < compNodes.length; i++) {
            for (let j = i + 1; j < compNodes.length; j++) {
              const A = compNodes[i];
              const B = compNodes[j];

              const dx = B.x - A.x;
              const dy = B.y - A.y;

              const minXDist = A.width / 2 + B.width / 2 + margin;
              const minYDist = A.height / 2 + B.height / 2 + margin;

              const absDx = Math.abs(dx);
              const absDy = Math.abs(dy);

              if (absDx < minXDist && absDy < minYDist) {
                resolvedAny = true;

                if (B.x >= A.x) {
                  // Push B to the right
                  const shiftX = minXDist - dx;
                  shiftSubGraph(B.id, A.id, shiftX, 0, compSet);
                } else {
                  // Push A to the right
                  const shiftX = minXDist + dx;
                  shiftSubGraph(A.id, B.id, shiftX, 0, compSet);
                }
              }
            }
          }
        }
      };

      if (!hasManualPos) {
        resolveLocalOverlaps();
      }
    }

    // Position sorted components side-by-side
    let currentXOffset = 0;
    const componentSpacing = 80;

    for (let c = 0; c < components.length; c++) {
      const comp = components[c];

      // Measure current bounding box of this component
      let compMinX = Infinity;
      let compMaxX = -Infinity;
      for (const id of comp) {
        const n = nodes.get(id)!;
        compMinX = Math.min(compMinX, n.x - n.width / 2);
        compMaxX = Math.max(compMaxX, n.x + n.width / 2);
      }

      // Check if this component has any manual position overrides
      const hasManualPos = comp.some(id => {
        const ent = ast.entities.find(e => e.id === id);
        const rel = ast.relationships.find(r => r.id === id);
        const spec = ast.specializations.find(s => s.id === id);
        return (ent && ent.pos) || (rel && rel.pos) || (spec && spec.pos);
      });

      if (!hasManualPos) {
        // Calculate shift to align compMinX to currentXOffset
        const dx = currentXOffset - compMinX;
        if (dx !== 0) {
          for (const id of comp) {
            const n = nodes.get(id)!;
            n.x += dx;
          }
        }
        compMinX += dx;
        compMaxX += dx;
      }

      // Advance offset to the right of this component
      currentXOffset = compMaxX + componentSpacing;
    }

    // 2. Radial Satellite Placement for Attributes
    const attributeRadius = options.attributeRadius || 90;
    
    // Helper to position attributes around a core node
    const placeAttributes = (parentId: string, attrs: Attribute[]) => {
      if (attrs.length === 0) return;

      const parentNode = nodes.get(parentId);
      if (!parentNode) return;

      // Helper to calculate the parent node's boundary distance at a given angle
      const getParentRadiusAtAngle = (node: PositionedNode, angle: number): number => {
        const cos = Math.abs(Math.cos(angle));
        const sin = Math.abs(Math.sin(angle));
        const rx = node.width / 2;
        const ry = node.height / 2;
        
        if (node.type === "relationship" || node.type === "identifying_relationship") {
          return 1 / ((cos / rx) + (sin / ry));
        }
        return Math.min(
          cos > 0.0001 ? rx / cos : Infinity,
          sin > 0.0001 ? ry / sin : Infinity
        );
      };

      // Spacing mode
      const spacingMode = options.attribute_layout || ast.config.attribute_layout || "default";

      // Find all connection angles relative to this parent center to determine blocked sectors
      const blockedAngles: number[] = [];
      
      // Check edges connected to this parent
      for (const edge of edges) {
        if (edge.from === parentId) {
          const target = nodes.get(edge.to);
          if (target) {
            blockedAngles.push(Math.atan2(target.y - parentNode.y, target.x - parentNode.x));
          }
        } else if (edge.to === parentId) {
          const source = nodes.get(edge.from);
          if (source) {
            blockedAngles.push(Math.atan2(source.y - parentNode.y, source.x - parentNode.x));
          }
        }
      }

      // Reusable helper for composite children
      const placeCompositeChildren = (attr: Attribute, attrId: string, ax: number, ay: number, baseAngle: number) => {
        if (!attr.isComposite || attr.children.length === 0) return;
        const count = attr.children.length;
        const childRadius = count <= 3 ? 85 : Math.max(95, 70 + count * 16);
        const sizeAngle = count <= 3
          ? Math.PI * 0.7
          : Math.min(Math.PI * 1.25, Math.PI * (0.55 + count * 0.14));
        const startAngle = baseAngle - sizeAngle / 2;

        for (let c = 0; c < count; c++) {
          const child = attr.children[c];
          const childAngle = count === 1
            ? baseAngle
            : startAngle + (sizeAngle * c) / (count - 1);

          let cx = ax + childRadius * Math.cos(childAngle);
          let cy = ay + childRadius * Math.sin(childAngle);

          if (child.pos) {
            cx = child.pos.x;
            cy = child.pos.y;
          } else if (child.offset && spacingMode === "manual") {
            cx = ax + child.offset[0];
            cy = ay + child.offset[1];
          }

          const childId = `${attrId}_child_${child.id}`;

          const childWidth = Math.max(75, child.id.length * 7.5 + 15);
          nodes.set(childId, {
            id: childId,
            type: "attribute",
            x: cx,
            y: cy,
            width: childWidth,
            height: 35,
            label: child.id,
            parent: attrId,
            attributeType: "regular",
            offset: child.offset,
            style: child.style
          });
          updateBounds(cx, cy, heuserMode ? Math.max(childWidth * 2, 130) : childWidth, 35);

          edges.push({
            from: attrId,
            to: childId,
            points: [
              { x: ax, y: ay },
              { x: cx, y: cy }
            ],
            cardinality: null,
            participation: "partial",
            role: null,
            labelOffset: null,
            style: null
          });
        }
      };

      // In manual mode (or when pos is provided), separate manual coordinates from unpositioned
      const manualAttributes: { attr: Attribute; x: number; y: number }[] = [];
      const dynamicAttrs: Attribute[] = [];

      for (const attr of attrs) {
        if (attr.pos) {
          manualAttributes.push({ attr, x: attr.pos.x, y: attr.pos.y });
        } else if (attr.offset && spacingMode === "manual") {
          manualAttributes.push({
            attr,
            x: parentNode.x + attr.offset[0],
            y: parentNode.y + attr.offset[1]
          });
        } else {
          dynamicAttrs.push(attr);
        }
      }

      // Place manual attributes immediately and add their angles to blockedAngles
      for (const { attr, x: ax, y: ay } of manualAttributes) {
        const attrWidth = Math.max(80, attr.id.length * 8 + 15);
        const attrId = `${parentId}_attr_${attr.id}`;
        const attrType = attr.isKey 
          ? "key" 
          : attr.isWeakKey 
          ? "weak_key" 
          : attr.isMultivalued 
          ? "multivalued" 
          : attr.isDerived 
          ? "derived" 
          : "regular";

        nodes.set(attrId, {
          id: attrId,
          type: "attribute",
          x: ax,
          y: ay,
          width: attrWidth,
          height: 40,
          label: attr.id,
          parent: parentId,
          attributeType: attrType,
          offset: attr.offset,
          style: attr.style
        });
        const boundW = heuserMode
          ? Math.max((attr.id.length + (attr.isMultivalued ? 6 : 0)) * 8.5 + 30, attrWidth) * 2
          : attrWidth;
        updateBounds(ax, ay, boundW, 40);

        edges.push({
          from: parentId,
          to: attrId,
          points: [
            { x: parentNode.x, y: parentNode.y },
            { x: ax, y: ay }
          ],
          cardinality: null,
          participation: "partial",
          role: null,
          labelOffset: null,
          style: null
        });

        const angleFromParent = Math.atan2(ay - parentNode.y, ax - parentNode.x);
        placeCompositeChildren(attr, attrId, ax, ay, angleFromParent);
        blockedAngles.push(angleFromParent);
      }

      if (dynamicAttrs.length === 0) return;

      // Sort and normalize blocked angles to [0, 2*PI]
      const sortedAngles = blockedAngles
        .map((a) => (a < 0 ? a + 2 * Math.PI : a))
        .sort((a, b) => a - b);

      // Identify free angular sectors (gaps)
      const gaps: { start: number; end: number; size: number }[] = [];
      if (sortedAngles.length === 0) {
        // Full circle is free
        gaps.push({ start: 0, end: 2 * Math.PI, size: 2 * Math.PI });
      } else {
        for (let i = 0; i < sortedAngles.length; i++) {
          const start = sortedAngles[i];
          const end = i === sortedAngles.length - 1 ? sortedAngles[0] + 2 * Math.PI : sortedAngles[i + 1];
          const size = end - start;
          if (size > 0.05) {
            gaps.push({ start, end, size });
          }
        }
      }

      // Distribute dynamic attributes among gaps proportionally to gap size
      const totalGapSize = gaps.reduce((sum, g) => sum + g.size, 0);
      const allocatedCounts = gaps.map((gap) => {
        return Math.max(0, Math.floor((dynamicAttrs.length * gap.size) / totalGapSize));
      });

      // Adjust allocation counts to ensure sum === dynamicAttrs.length
      let allocatedSum = allocatedCounts.reduce((a, b) => a + b, 0);
      while (allocatedSum < dynamicAttrs.length) {
        let maxIdx = -1;
        let maxSize = -1;
        for (let i = 0; i < gaps.length; i++) {
          if (gaps[i].size > maxSize) {
            maxSize = gaps[i].size;
            maxIdx = i;
          }
        }
        if (maxIdx !== -1) {
          allocatedCounts[maxIdx]++;
          allocatedSum++;
        }
      }

      // Place attributes in their allocated gaps
      let attrIdx = 0;

      for (let i = 0; i < gaps.length; i++) {
        const gap = gaps[i];
        const count = allocatedCounts[i];
        if (count === 0) continue;

        const gapAttrs = dynamicAttrs.slice(attrIdx, attrIdx + count);
        attrIdx += count;

        // Partition into layers based on spacing mode
        const layers: { r: number; attrs: Attribute[] }[] = [];
        if (spacingMode === "classic") {
          const maxPerOrbit = 3;
          const numLayers = Math.ceil(gapAttrs.length / maxPerOrbit);
          for (let L = 0; L < numLayers; L++) {
            const slice = gapAttrs.slice(L * maxPerOrbit, (L + 1) * maxPerOrbit);
            layers.push({ r: attributeRadius + L * 35, attrs: slice });
          }
        } else {
          // default, manual fallback and zigzag use dynamic capacity
          let currentLayer: Attribute[] = [];
          let L = 0;
          let r = (parentNode.width / 2 + parentNode.height / 2) / 2 + 50;
          let idx = 0;
          while (idx < gapAttrs.length) {
            const capacity = Math.max(1, Math.floor((r * gap.size) / 85));
            if (currentLayer.length < capacity) {
              currentLayer.push(gapAttrs[idx]);
              idx++;
            } else {
              layers.push({ r, attrs: currentLayer });
              currentLayer = [];
              L++;
              r = attributeRadius + L * 35;
            }
          }
          if (currentLayer.length > 0) {
            layers.push({ r, attrs: currentLayer });
          }
        }

        // Project and position attributes inside each layer
        for (let L = 0; L < layers.length; L++) {
          const layer = layers[L];
          const layerCount = layer.attrs.length;
          let currentRadius = layer.r;

          for (let j = 0; j < layerCount; j++) {
            const attr = layer.attrs[j];
            
            // Calculate target angle inside the gap
            let angle = 0;
            const isFullCircle = gap.size > 6.2;
            if (spacingMode !== "classic" && isFullCircle) {
              if (sortedAngles.length === 1) {
                angle = gap.start + (2 * Math.PI * (j + 0.5)) / layerCount;
              } else {
                angle = gap.start + (2 * Math.PI * j) / layerCount;
              }
            } else {
              const margin = layerCount === 1 ? 0.0 : 0.25;
              const usableSize = gap.size - 2 * margin;
              angle = layerCount === 1 
                ? gap.start + gap.size / 2
                : gap.start + margin + (usableSize * j) / (layerCount - 1);
            }

            // Save Positioned Attribute with dynamic width to compute base radius
            const attrWidth = Math.max(80, attr.id.length * 8 + 15);

            let finalRadius = currentRadius;
            if (spacingMode !== "classic") {
              const parentBorderDist = getParentRadiusAtAngle(parentNode, angle);
              const dynamicBaseRadius = parentBorderDist + attrWidth / 2 + 10;
              finalRadius = dynamicBaseRadius + L * 35;

              if (spacingMode === "zigzag") {
                const zigzagOffset = (j % 2 === 0) ? 0 : 25;
                finalRadius += zigzagOffset;
              }
            }

            // Attribute position relative to parent center
            const ax = parentNode.x + finalRadius * Math.cos(angle);
            const ay = parentNode.y + finalRadius * Math.sin(angle);

            const attrId = `${parentId}_attr_${attr.id}`;
            const attrType = attr.isKey 
              ? "key" 
              : attr.isWeakKey 
              ? "weak_key" 
              : attr.isMultivalued 
              ? "multivalued" 
              : attr.isDerived 
              ? "derived" 
              : "regular";

            // Save Positioned Attribute with dynamic width
            nodes.set(attrId, {
              id: attrId,
              type: "attribute",
              x: ax,
              y: ay,
              width: attrWidth,
              height: 40,
              label: attr.id,
              parent: parentId,
              attributeType: attrType,
              offset: attr.offset,
              style: attr.style
            });
            const dynBoundW = heuserMode
              ? Math.max((attr.id.length + (attr.isMultivalued ? 6 : 0)) * 8.5 + 30, attrWidth) * 2
              : attrWidth;
            updateBounds(ax, ay, dynBoundW, 40);

            // Add Edge from parent to attribute
            edges.push({
              from: parentId,
              to: attrId,
              points: [
                { x: parentNode.x, y: parentNode.y },
                { x: ax, y: ay }
              ],
              cardinality: null,
              participation: "partial",
              role: null,
              labelOffset: null,
              style: null
            });

            // Handle composite children
            placeCompositeChildren(attr, attrId, ax, ay, angle);
          }
        }
      }
    };

    // Position attributes for each entity
    for (const ent of ast.entities) {
      placeAttributes(ent.id, ent.attributes);
    }

    // Position attributes for each relationship
    for (const rel of ast.relationships) {
      placeAttributes(rel.id, rel.attributes);
    }

    // Apply offset metadata translations (post-processing)
    for (const node of nodes.values()) {
      if (node.offset) {
        const spacingMode = options.attribute_layout || ast.config.attribute_layout || "default";
        const isManualAttr = node.type === "attribute" && spacingMode === "manual";
        if (!isManualAttr) {
          node.x += node.offset[0];
          node.y += node.offset[1];
          // Re-evaluate bounding boxes with offsets
          updateBounds(node.x, node.y, node.width, node.height);
        }
      }
    }

    // Recalibrate edge start/end points using final offset-adjusted node coordinates
    for (const edge of edges) {
      const fromNode = nodes.get(edge.from);
      const toNode = nodes.get(edge.to);
      if (fromNode && toNode) {
        edge.points = [
          { x: fromNode.x, y: fromNode.y },
          { x: toNode.x, y: toNode.y }
        ];
      }
    }

    // Place Sticky Notes (at manual pos or neatly beside the diagram)
    if (ast.notes && ast.notes.length > 0) {
      let autoNoteY = minY === Infinity ? 100 : minY + 40;
      const autoNoteX = maxX === -Infinity ? 200 : maxX + 140;
      for (const note of ast.notes) {
        const box = measureNoteBox(note.text);
        const x = note.pos ? note.pos.x : autoNoteX;
        const y = note.pos ? note.pos.y : autoNoteY;
        if (!note.pos) {
          autoNoteY += box.height + 24;
        }
        nodes.set(note.id, {
          id: note.id,
          type: "note",
          x,
          y,
          width: box.width,
          height: box.height,
          label: note.text,
          noteText: note.text,
          offset: null,
          style: note.style || null
        });
        updateBounds(x, y, box.width, box.height);
      }

      // Add dotted annotation connections touching any Sticky Note
      for (const conn of ast.connections) {
        if (!noteIdSet.has(conn.from) && !noteIdSet.has(conn.to)) continue;
        const fromNode = nodes.get(conn.from);
        const toNode = nodes.get(conn.to);
        if (fromNode && toNode) {
          edges.push({
            from: conn.from,
            to: conn.to,
            points: [
              { x: fromNode.x, y: fromNode.y },
              { x: toNode.x, y: toNode.y }
            ],
            cardinality: null,
            participation: "partial",
            role: conn.role || null,
            labelOffset: conn.labelOffset || null,
            style: conn.style || null
          });
        }
      }
    }

    // Normalize all coordinates so they fit snugly in a positive viewport
    const padding = 60;
    
    const hasAnyManualPos = Array.from(nodes.values()).some(n => {
      const ent = ast.entities.find(e => e.id === n.id);
      const rel = ast.relationships.find(r => r.id === n.id);
      const spec = ast.specializations.find(s => s.id === n.id);
      const note = (ast.notes || []).find(nt => nt.id === n.id);
      if ((ent && ent.pos) || (rel && rel.pos) || (spec && spec.pos) || (note && note.pos)) return true;
      if (ent && ent.attributes.some(a => a.pos || (a.children && a.children.some(c => c.pos)))) return true;
      if (rel && rel.attributes.some(a => a.pos || (a.children && a.children.some(c => c.pos)))) return true;
      return false;
    });

    const offsetX = hasAnyManualPos ? 0 : (minX === Infinity ? 0 : -minX + padding);
    const offsetY = hasAnyManualPos ? 0 : (minY === Infinity ? 0 : -minY + padding);
    const computedMinX = hasAnyManualPos
      ? (minX === Infinity ? 0 : Math.round(minX - padding))
      : 0;
    const computedMinY = hasAnyManualPos
      ? (minY === Infinity ? 0 : Math.round(minY - padding))
      : 0;
    const width = (minX === Infinity || maxX === -Infinity)
      ? 800
      : Math.round(maxX - minX + 2 * padding);
    const height = (minY === Infinity || maxY === -Infinity)
      ? 600
      : Math.round(maxY - minY + 2 * padding);

    // Shift nodes
    for (const node of nodes.values()) {
      node.x += offsetX;
      node.y += offsetY;
    }

    // Shift edge points
    for (const edge of edges) {
      for (const p of edge.points) {
        p.x += offsetX;
        p.y += offsetY;
      }
    }

    return {
      minX: computedMinX,
      minY: computedMinY,
      width,
      height,
      nodes,
      edges
    };
  }
}

// Pluggable Layout selection wrapper
export function layoutDiagram(ast: ChenAST, options: LayoutOptions = {}): PositionedGraph {
  const engineName = options.layout || ast.config.layout || "default";

  let engine: LayoutEngine;
  if (engineName === "default") {
    engine = new DagreRadialLayoutEngine();
  } else {
    // If user requests a different layout type (like force), we default to DagreRadial but log warning or fall back.
    // In the future, this allows registering new LayoutEngine subclasses dynamically.
    engine = new DagreRadialLayoutEngine();
  }

  return engine.layout(ast, options);
}
