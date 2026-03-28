# Data model: Fluent document builder

**Feature**: `235-fluent-document-builder`  
**Date**: 2026-03-28

The **canonical wire model** (**`JsonRenderSpecificationDocument`**, flat **`elements`**, string **`root`**, **`version`**, optional **`state`**) is **unchanged**. This document describes **builder-side** concepts added or clarified for the fluent document flow.

## Entities

### Document builder (`UiSpecificationDocumentBuilder`)

- **Version**: string (default e.g. `'0.1.0'`).
- **Root**: reference to a **`JsonRenderElementBuilder`** representing the document root, or **null** until defined via **`setRoot`** or the new **`root(..., configure)`** path (mutually consistent: last write wins or **`root`** replaces **`setRoot`** — **implementation detail** fixed in tasks; contract: exactly one root id for materialization).
- **State**: optional **`Readonly<Record<string, unknown>>`** at document level.
- **Materialized output**: **`JsonRenderSpecificationDocument | null`** — **null** when root is missing (same rule as today).

### Element builder (`JsonRenderElementBuilder`)

Unchanged logical fields (see spec **232** / existing source):

- **Identity**: **`elementId`**, **`type`** (protocol kind).
- **Facets**: props, ordered child builders, optional visible, repeat, watch, on.

### Scoped authoring (conceptual)

- **`root` scope**: Callback receives a **scope** value that can configure the root node and declare **children** via **`child`** in source order.
- **`child` scope**: Same pattern for nested nodes; each **`child`** appends one **child builder** to the parent’s ordered list.

## Relationships

- **Tree**: One root builder; children referenced only by their parent’s **`childrenSignal`** list (no sharing as multiple parents, same as today).
- **Flattening**: **`writeInto`** on the root still produces the flat **`elements`** map with post-order child registration (**unchanged**).

## Validation rules

- Structural emission only; full protocol validation remains **`validateUiSpecification`** (or equivalent) **outside** the builder, as today.

## State transitions

1. Create **`UiSpecificationDocumentBuilder`** (empty root).
2. Optionally **`setVersion` / `setState`** (order relative to **`root`** should match documented API; typically version/state anytime before **`build()`**).
3. Define root via **`setRoot(prebuilt)`** *or* **`root(id, kind, cb)`** (new path).
4. **`build()`** or **`buildSignal()`** / **`Build()`** reads current state and returns document or **null**.

## Compatibility note

Until removal: **`setRoot`** and fluent **`root`** must be defined so existing tests using **`setRoot(createElement(...))`** continue to work without surprise **null** results.
