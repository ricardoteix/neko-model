## Context

Chen ER diagrams place entities and relationships using Dagre, then distribute attributes as radial satellites around each parent core node. However, when diagrams grow in density or when elements are placed closely along hierarchical ranks, attributes placed around one entity can overlap with another entity, relationship, specialization, or neighboring attribute.

Furthermore, in manual mode or when explicit offsets are defined, poorly chosen offsets (such as `offset: 0, 15`) can place attributes directly within the parent's boundary.

## Goals / Non-Goals

**Goals:**
- Provide a deterministic AABB collision detection and separation pass in `src/layout.ts`.
- Ensure attributes never overlap with any core nodes (entities, relationships, specializations).
- Ensure attributes never overlap with other attributes (maintaining a minimum clearance gap).
- Guard parent boundary: ensure attribute nodes are placed outside their parent's bounding box + safety margin.
- Cascade any parent-relative separation to composite attribute children.
- Maintain fast layout execution (< 5ms for diagrams with 100+ nodes).

**Non-Goals:**
- Completely replacing the Dagre hierarchical core layout engine.
- Modifying explicitly user-defined `[pos: X, Y]` coordinates (absolute manual positions are respected as user intent, though automatic elements avoid them).

## Decisions

### Decision 1: Post-Radial Iterative AABB Collision Resolution
- **Choice**: Execute an iterative AABB relaxation pass after radial placement, before edge recalculation.
- **Rationale**: Radial placement gives optimal initial angles based on connected edges. The post-radial pass only adjusts the radius $R$ outward along the vector from the parent center, preserving angle semantics while resolving any physical bounding box overlap.
- **Alternative Considered**: Global angular obstacle raycasting during angle selection. While effective for simple obstacles, it can over-constrain angles on dense nodes, whereas radial push simply pushes the attribute to the next concentric orbit.

### Decision 2: Radial Push Vector Direction
- **Choice**: When an attribute $A$ collides with obstacle $O$, it is displaced outward along the vector $\vec{v} = \text{center}(A) - \text{center}(\text{parent}(A))$. If $\vec{v}$ is degenerate (length 0), displace along the obstacle normal.
- **Rationale**: Attributes stay connected to their parent via a connector line. Pushing along the parent radial ray preserves the visual hierarchy and line aesthetics without introducing awkward kinks.

### Decision 3: Parent Clearance Guard
- **Choice**: Calculate the parent's bounding box at the attribute's angle $\theta$. If $\text{distance}(A, \text{parent}) < \text{parentRadius}(\theta) + \text{attrWidth}/2 + \text{padding}$, clamp the minimum distance to $\text{parentRadius}(\theta) + \text{attrWidth}/2 + \text{padding}$.
- **Rationale**: Preemptively guarantees that an attribute can never hide or overlap its own parent.

## Risks / Trade-offs

- **[Risk] Wide diagrams**: Pushing attributes outward on dense diagrams could expand overall canvas dimensions.
  → *Mitigation*: Only push colliding nodes by the minimal required distance plus 15px padding, prioritizing angular gaps first before orbital expansion.
- **[Risk] Infinite relaxation loop**: In extremely crowded graphs, two attributes could bounce between obstacles.
  → *Mitigation*: Limit the relaxation pass to a fixed maximum number of iterations (e.g. 10 passes).
