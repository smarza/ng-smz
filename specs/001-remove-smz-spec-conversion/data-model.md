# Data model: Remove duplicate raw-to-renderer specification mapping

Conceptual entities for **001-remove-smz-spec-conversion**. Normative **on-the-wire** element semantics and `props` remain defined in **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`**.

---

## 1. Validated canonical protocol document (input to host/render)

**Purpose**: Same as today: flat `root` (element id) + `elements` map + optional `state`, after **validation** passes.

**Relationships**:

- **Root** id references a key in `elements`.
- Each element has **`type`** (protocol string), **`props`**, **`children`** (child ids), plus optional binding/visibility per doc.

**Rules** (**FR-008**):

- `type` values are **never** rewritten to `smz.*` during the render pipeline.
- Field-level validation rules unchanged unless implementation moves catalog (see §3).

---

## 2. Internal render tree (implementation shape)

**Purpose**: Optional **nested** structure used by recursive components (e.g. node host children), built **only** from the validated document.

**Fields** (conceptual — exact TypeScript names to be renamed in implementation):

| Field | Description |
|-------|-------------|
| **id** | Element id (string). |
| **type** | Protocol element type string (same as in flat `elements`). |
| **props** | Pass-through from protocol (including styles/layout per doc). |
| **children** | Nested child nodes **or** id references — **implementation choice** as long as it preserves protocol `type` and ordering (**FR-011**). |

**State transition**:

- **Before**: Tree built via `mapNestedSpecificationNodeToSmzNode` produced `smz.*` types.
- **After**: Tree nodes use **protocol** types only; no parallel SMZ taxonomy.

---

## 3. Protocol element catalog (single source of truth)

**Purpose**: The set of allowed or supported **`type`** strings for validation, registry dispatch, and host “supported kind” checks (**FR-007**, **FR-009**).

**Relationships**:

- **Replaces** renderer-local `SmzNodeType` / `SMZ_KNOWN_NODE_TYPES` as the authoritative list.
- **May** live in **@ngx-smz/ui-spec** or a shared module imported by host + render.

**Rules**:

- One list (or generated equivalent) to satisfy **SC-002** (no duplicate competing lists).

---

## 4. Presentation mapping (unchanged role)

**Purpose**: Map **raw `props`** (including layout/style tokens per documentation) to concrete CSS/Tailwind classes — e.g. **`layout-host-classes.ts`**.

**Relationships**:

- **Not** a second specification format; **not** removed by this feature (**FR-012**).

---

## 5. Removed / deprecated conceptual artifacts

| Artifact | Lifecycle |
|----------|-----------|
| Intermediate **SMZ-prefixed** node `type` strings (`smz.form`, …) as **required** render input | **Removed** from pipeline. |
| `convertValidatedUiSpecificationToSmzJsonRenderSpec` as **public** conversion API | **Removed or replaced** with pass-through / protocol normalize only (**FR-010**). |
| `SmzNodeType` union as **parallel** catalog | **Removed** from public API in favor of §3. |

---

## 6. Host outcome / validation issues

**Purpose**: Existing structured validation and host outcomes (**UiRenderHostOutcome**, etc.) **remain**; payloads reference **protocol** element ids and types, not SMZ-only labels.

**Rules**:

- Invalid `type` strings use the unified catalog messages where validation runs first.
- **Unimplemented node type at render** (**FR-015**): If dispatch reaches a type the renderer does not implement, the outcome MUST be a **structured failure** (not a success path that masks incomplete support). Align with **Clarifications** session 2026-03-27.
