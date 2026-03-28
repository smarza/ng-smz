# Contract: Validated specification → render pipeline

**Feature**: `001-remove-smz-spec-conversion`  
**Normative protocol**: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`

## Purpose

Define the **allowed** data flow from a **validated** UI specification document to interactive UI, after removal of the SMZ intermediate node conversion (**FR-001**, **FR-002**).

## Preconditions

- Input document has passed **validation** (`validateSpec` / host resolution) per workspace rules.
- Document uses **canonical** flat shape (`root` + `elements`) unless the implementation explicitly supports an additional shape **documented** in this contract in a later revision.

## Pipeline guarantees

1. **No mandatory SMZ rename step**: Host MUST NOT require callers to invoke a separate **“validated → SMZ json-render spec”** conversion that changes element `type` strings to `smz.*` before render.

2. **Protocol type preservation**: From validation through template dispatch, element **`type`** values remain **protocol catalog strings** (e.g. `Form`, `Page`) as defined in the normative documentation.

3. **Structural normalization**: If the renderer still builds a **nested** tree from flat `elements`, that step MUST be **transparent** with respect to `type` (no aliasing to `smz.*`) — **FR-008**.

4. **Bindings and state**: `state`, actions, and bindings attached to protocol nodes MUST remain wired after pipeline changes — spec edge case on bindings.

5. **Presentation layer**: Mapping from **`props`** to CSS/Tailwind (including `layout-host-classes.ts`) is **allowed** and **out of scope** for removal in this feature — **FR-012**.

## Observability

- Validation failures and unsupported kinds continue to surface through existing **host-observable** channels; behavior MUST remain **predictable** for unknown types (**User Story 3**).

## Unimplemented node types (**FR-015**)

- If rendering encounters a **catalog-known or reachable** node type that is **not implemented** by the renderer (defensive gap or future catalog drift), the system MUST return a **structured, observable error** (e.g. host failure outcome), **not** a success result that implies the specification rendered completely.
- **Silent skip** and **placeholder-only success** without a failed outcome are **out of scope** as acceptable behaviors for this feature (spec **Clarifications** 2026-03-27).

## Consumer-facing documentation

- **CHANGELOG** and **public-api-migration.md** list removed entry points and renamed types.
