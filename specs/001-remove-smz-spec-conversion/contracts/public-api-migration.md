# Contract: Public API migration (@ngx-smz/ui-spec-host, @ngx-smz/ui-spec-render)

**Feature**: `001-remove-smz-spec-conversion`  
**Audience**: Library consumers upgrading across the breaking change.

## Purpose

Inventory **expected** breaking changes aligned with **FR-005**, **FR-010**, and `research.md`. Exact final symbol names are finalized during implementation; this contract captures **categories** of removals/replacements.

---

## @ngx-smz/ui-spec-host

| Current surface (indicative) | Expected change |
|------------------------------|-----------------|
| `convertValidatedUiSpecificationToSmzJsonRenderSpec` | **Remove** or replace with a function that does **not** imply SMZ tree conversion (e.g. pass-through or protocol-only normalize). Callers use validated spec → renderer directly. |
| `isSupportedUiRenderKind` | **Keep** behavior; **implementation** must use **protocol catalog**, not `isSmzNodeType` from render (**FR-009**). |
| `UiDeclarativeRendererComponent` | **Behavior** change: internal wiring drops SMZ conversion; **selector/API** may stay if unchanged. |

**JSDoc**: Update host `public-api.ts` comments that still say “maps to SMZ components” where inaccurate.

---

## @ngx-smz/ui-spec-render

| Current surface (indicative) | Expected change |
|------------------------------|-----------------|
| `SmzJsonRenderSpec`, `SmzNode`, `SmzNodeType` | **Rename** or replace with protocol-neutral types (**research**: tree naming). |
| `SMZ_KNOWN_NODE_TYPES`, `isSmzNodeType` | **Remove** as parallel catalog; replace with shared protocol catalog access (**FR-007**). |
| `normalizeSmzJsonRenderSpecInput` | **Rename** + new implementation without `mapNestedSpecificationNodeToSmzNode`; document input/output as **protocol** tree or supported shape. |
| `SmzNodeRegistry`, `smzNodeRegistry` | **Rename** symbols if “Smz” prefix is removed from public story (optional follow-up in same feature if churn is acceptable). |
| `SmzJsonNodeHostComponent` | **Class** may remain; **template** `@case` values switch to protocol names (**FR-003**). Selector name is a separate optional rename. |

---

## Cross-package

- **Imports**: Any file importing `isSmzNodeType` from **@ngx-smz/ui-spec-render** for catalog checks (e.g. host `supported-ui-render-kinds`) must switch to the **unified catalog** helper.

---

## Documentation deliverables

- Root **CHANGELOG.md** entries per package (**Principle VIII**).
- Update **this feature’s** `quickstart.md` verification steps after implementation.
