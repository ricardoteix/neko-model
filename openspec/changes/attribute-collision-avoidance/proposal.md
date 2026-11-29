## Why

In diagrams with dense entities, relationships, or multiple attributes, automatic attribute placement currently positions attributes in radial orbits without checking if their bounding boxes intersect with neighboring entities, relationships, specializations, or other attributes. Additionally, manual offsets or fallback layouts can place attributes too close to or over their parent element, causing visual occlusion and rendering text unreadable.

This change introduces deterministic AABB (Axis-Aligned Bounding Box) collision detection and resolution to ensure attributes never overlap core nodes, parent entities, or neighboring artifacts in automatic layout modes.

## What Changes

- **Global Collision Detection**: Implement an overlap-detection pass that checks positioned attributes against all other nodes (entities, relationships, specializations, and other attributes).
- **Radial Push Separation**: When an attribute's bounding box collides with an obstacle, smoothly push the attribute outward along its radial angle or shift it to the nearest collision-free sector with configurable padding.
- **Parent Boundary Guard**: Ensure that an attribute's center and bounding box are placed strictly outside the parent's boundary plus a minimum safety clearance, preventing attributes from rendering inside their parent.
- **Composite Attribute Cluster Preservation**: When pushing composite attributes, cascade the displacement to their composite children so the cluster maintains cohesion.

## Capabilities

### New Capabilities
- `attribute-collision-avoidance`: Automatic collision resolution and radial push separation for diagram attributes to prevent overlapping entities and other nodes.

### Modified Capabilities
- None

## Impact

- `src/layout.ts`: `DagreRadialLayoutEngine` will include a post-placement collision resolution pass before edge recalculation and bounding box finalization.
- `src/types.ts`: Any optional layout configuration parameters (e.g., minimum clearance padding).
- Existing layout tests will verify non-overlapping bounds.
