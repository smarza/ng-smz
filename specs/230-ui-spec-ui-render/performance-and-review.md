# Performance expectations and stakeholder review

**Spec references**: **FR-020** (qualitative performance), **SC-008** (stakeholder responsiveness).

## Qualitative bar (**FR-020**)

For **matrix-supported** reference screens of **typical** complexity, the user experience must **not** routinely exhibit **blocking** delays clearly attributable to **`@ngx-smz/ui-spec-host`** alone. This document does **not** set fixed numeric caps in the product specification; targets can evolve with hardware and **`@ngx-smz/core`** changes.

## Optional numeric budgets (CI / engineering)

Teams **may** define **non-normative** budgets in CI or benchmarks (for example: time-to-interactive on a scripted demo, maximum node count for a smoke test). These are **implementation artifacts**, not contractual requirements from **FR-020**. When renderer support changes, update **`protocol-coverage-matrix.md`** and link it from **`CHANGELOG.md`** (**SC-005**).

## Stakeholder responsiveness review (**SC-008**)

Use this checklist after material **`ui-render`** changes to matrix-supported **demos** flows:

- [ ] **Demos** route for **ui-spec + ui-render** (`/ui-spec-ui-render`) loads without obvious stalls on a cold dev build after `ng build` of path-mapped libraries.
- [ ] **JSON** and **`Build()`** columns render without divergent “hang” behavior for the same logical screen (**FR-009**).
- [ ] Primary **submit** / **navigate** actions respond within expectations for a local dev session (no systematic multi-second freeze after interaction).
- [ ] **Keyboard** primary path remains usable for the reference composition (**FR-018**, **SC-007**); file issues for focus traps attributable to the renderer.
- [ ] **Structured outcomes** (`hostOutcome`, actions, bindings) remain observable without extra console-only debugging (**FR-010**).

Record findings in the PR or release notes when **SC-008** drives a fix or matrix update.
