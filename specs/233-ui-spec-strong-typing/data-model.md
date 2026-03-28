# Data model: Strong typing for UI specification element types

**Feature**: `233-ui-spec-strong-typing`  
**Date**: 2026-03-28  
**Spec**: [spec.md](./spec.md)

## Entities

### Protocol element kind

| Field | Description | Validation |
|-------|-------------|------------|
| Value | One of the string literals in `JSON_RENDER_PROTOCOL_ELEMENT_KINDS` (**@ngx-smz/ui-spec-render**) | Must match json-render protocol documentation for this workspace; extensible only by changing that canonical list |

**Relationships**: Appears as `type` on each **element node**; drives renderer dispatch and host catalog checks.

---

### Element node (`JsonRenderElementNode`)

| Field | Type (after change) | Notes |
|-------|---------------------|--------|
| `type` | `JsonRenderProtocolElementKind` | Previously unconstrained `string`; must align with FR-002 |
| `props` | optional `Readonly<Record<string, unknown>>` | Unchanged; out of scope for strong enum typing |
| `children` | optional `readonly string[]` | Child ids into flat `elements` map |
| `visible` | optional `unknown` | Unchanged |
| `repeat` | optional `JsonRenderRepeatConfig` | Unchanged |
| `watch` | optional `Readonly<Record<string, unknown>>` | Unchanged |
| `on` | optional `Readonly<Record<string, unknown>>` | Unchanged |

**Validation rules**

- **Authoring**: Builders and factories only emit `type` ∈ protocol set.
- **Runtime**: `validateUiSpecification` / host catalog continue to validate payloads; unknown `type` strings from JSON are **invalid** relative to the protocol model until narrowed or fixed.

---

### Specification document (`JsonRenderSpecificationDocument`)

| Field | Description |
|-------|-------------|
| `root` | Element id string |
| `elements` | Map of id → **element node** |
| `state` | Optional; unchanged |

**Consistency rule**: Every `elements[id].type` MUST be a protocol kind for conformant documents (**FR-002**).

---

### Host catalog support (conceptual)

| Check | Input | Output |
|-------|--------|--------|
| Supported element kind for UI render | `elementType: string` from flat `elements[].type` | `true` only if protocol kind; **`smz.*` MUST NOT** yield `true` after this feature (**FR-007**) |

**State transitions**: N/A (pure functions).

---

## Deprecated / removed (conceptual)

- **Legacy wire types** `smz.page`, `smz.form`, … as **supported** kinds at the host catalog boundary — **removed** from the supported-kind set (**SC-005**).
- Any host-only set parallel to `JSON_RENDER_PROTOCOL_ELEMENT_KINDS` for “extra” allowed strings — **removed** where it duplicates legacy compatibility.
