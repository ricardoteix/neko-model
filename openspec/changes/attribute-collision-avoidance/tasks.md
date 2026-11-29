## 1. Parent Clearance Guard

- [ ] 1.1 Implement parent boundary distance validation in `src/layout.ts` to ensure attribute centers never sit inside the parent entity or relationship boundary
- [ ] 1.2 Clamp minimum radial distance to parent radius + half attribute size + padding

## 2. Iterative AABB Collision Resolution

- [ ] 2.1 Implement AABB bounding box intersection helper between attributes and core nodes/other attributes in `src/layout.ts`
- [ ] 2.2 Implement radial push separation pass along vector from parent center with clearance padding
- [ ] 2.3 Cascade displacement to composite child attributes when their composite parent attribute is pushed
- [ ] 2.4 Recalculate diagram bounds and connector lines after collision displacement

## 3. Testing & Verification

- [ ] 3.1 Add unit tests in `src/layout.test.ts` verifying that attributes never collide with neighboring entities or their own parent
- [ ] 3.2 Verify existing test suite passes (`npm test`) and playground builds cleanly (`npm run build`)
