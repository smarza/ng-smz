# Data model: Fluent JsonRender element builder

**Feature**: `232-fluent-json-render-builder`  
**Date**: 2026-03-28

This feature is a **rename/refactor** of the builder API; the **canonical json-render document model** (flat `elements`, string `root`, `version`, optional `state`) is **unchanged**. Below describes **builder-side state** only, for clarity when reviewing code.

## Entities

### Element builder (instance)

- **Identity**: `elementId` (string), logical **`type`** (string, constructor argument).
- **Mutable facets** (each backed by an Angular `signal` today):
  - **Props**: `Record<string, unknown>` — maps to element **`props`** when non-empty.
  - **Children**: ordered list of **child builders** — maps to **`children`** as ordered **child ids** after materialization.
  - **Visible**: optional binding value — maps to **`visible`** when set.
  - **Repeat**: optional repeat config — maps to **`repeat`**.
  - **Watch**: optional watch map — maps to **`watch`**.
  - **On**: optional handler map — maps to **`on`**.
- **Derived**: **`Build()`** exposes a reactive view of the materialized **root node** (`JsonRenderElementNode`).

### Document builder (instance)

- **Version** string.
- **Root**: reference to one **`JsonRenderElementBuilder`** (or null until set).
- **State**: optional top-level **state** object for the document.
- **Derived**: **`Build()`** exposes **`JsonRenderSpecificationDocument | null`** (null until root is set), with **`root`** as the root element **id** and **`elements`** populated by flattening the tree (via root’s subtree write/emit).

## Relationships

- **Tree**: Parent **child** list holds references to **child builders**; no shared builders as multiple parents (same as today).
- **Flattening**: Post-order visit assigns **child ids** before parent entries in the **`elements`** map (**FR-002** / protocol **FR-002**, **FR-011** in builder docs).

## Validation rules

- **Unchanged** from existing validation: builder does not validate protocol constraints beyond structural emission; **validateUiSpecification** remains the gate for full documents.

## State transitions

- Renames do not introduce new transitions; only **public method identifiers** invoked at each step change.
