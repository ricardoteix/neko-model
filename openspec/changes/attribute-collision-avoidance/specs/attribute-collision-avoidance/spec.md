## ADDED Requirements

### Requirement: Automatic Collision Resolution for Diagram Attributes
The layout engine SHALL detect and resolve bounding box intersections between attributes and any other diagram nodes (entities, relationships, specializations, and other attributes).

#### Scenario: Attribute does not overlap adjacent entity
- **WHEN** an attribute's initial radial position intersects the bounding box of a neighboring entity or relationship
- **THEN** the layout engine pushes the attribute outward along its radial vector until there is no overlap plus a minimum clearance padding of at least 10px

#### Scenario: Attribute does not overlap its own parent entity
- **WHEN** an attribute is positioned relative to its parent entity
- **THEN** the attribute bounding box SHALL be positioned outside the parent entity boundary with at least 10px of clearance

#### Scenario: Multiple attributes do not overlap each other
- **WHEN** multiple attributes of the same or neighboring entities occupy the same sector
- **THEN** each attribute bounding box is separated such that no two attribute bounding boxes intersect

### Requirement: Composite Attribute Cluster Separation
When a composite attribute is displaced to avoid collision, its child attributes SHALL maintain their relative offset from the composite parent.

#### Scenario: Composite attribute pushed by obstacle
- **WHEN** a composite attribute is pushed outward to resolve an obstacle collision
- **THEN** all child attributes of that composite attribute move outward by the same displacement vector
