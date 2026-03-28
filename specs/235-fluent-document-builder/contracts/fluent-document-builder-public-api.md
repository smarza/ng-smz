# Contract: Fluent document builder public API

**Feature**: `235-fluent-document-builder`  
**Date**: 2026-03-28  
**Package**: **@ngx-smz/ui-spec** (`projects/ngx-smz-ui-spec`)

## Purpose

Define the **additive** public API for authoring a full **`JsonRenderSpecificationDocument`** in one fluent flow, while preserving the **JSON wire shape** and existing **`JsonRenderElementBuilder`** semantics (**`writeInto`**, child order).

## Document builder — new and updated members

### New: fluent root entry

| Method | Semantics |
|--------|-----------|
| `root(elementId, kind, configure)` | Creates the **root** **`JsonRenderElementBuilder`**, assigns it as the document root, and invokes **`configure`** with an **element scope** for that node. **Must** be consistent with “single root” document invariant. |

**Element scope** (exact type name TBD in implementation) **MUST** expose at least:

- The same configurators as **`JsonRenderElementBuilder`** for the current node (**`withProps`**, **`withVisible`**, **`withRepeat`**, **`withWatch`**, **`withOn`**).
- **`child(elementId, kind, configure?)`**: create and append a child in order; optional nested **`configure`** for the child scope.

### New: terminal APIs

| Method | Semantics |
|--------|-----------|
| `build(): JsonRenderSpecificationDocument \| null` | Synchronous materialization of the current document; **`null`** if root is not set. |
| `buildSignal(): Signal<JsonRenderSpecificationDocument \| null>` | Reactive view; **must** match **`build()`** at any point in time for the same builder state. |

### Deprecated

| Method | Replacement |
|--------|-------------|
| `Build(): Signal<JsonRenderSpecificationDocument \| null>` | **`buildSignal()`** (and **`build()`** when a plain value suffices). |

Deprecation **MUST** be documented in JSDoc with migration hint.

### Unchanged (retained for compatibility)

| Method | Notes |
|--------|--------|
| `setVersion(version: string)` | Still valid. |
| `setRoot(root: JsonRenderElementBuilder)` | Still valid for pre-built trees. |
| `setState(state)` | Still valid. |

## Element builder

- **`JsonRenderElementBuilder`**, **`createElement`**, **`withChild`**, **`withProps`**, etc. **remain** as today unless a separate task narrows surface.
- Fluent **`child`** on the **document-driven scope** **MUST** ultimately register **`JsonRenderElementBuilder`** instances compatible with **`writeInto`**.

## Consumer obligations

- New code **SHOULD** prefer **`root` / `child`** + **`build()`** per feature spec.
- Existing code **MAY** keep **`setRoot`** + **`createElement`** until removed in a future major (if ever).

## Verification

- **Vitest**: Same logical document from legacy construction vs fluent **`root`/`child`** path for representative trees (login + validation scenario).
- **Assertions**: Root id, **`elements`** deep equality, child ordering, nested depth, optional **`state`**, **`visible`**, **`repeat`**, **`watch`**, **`on`** fields.
- **Demo**: **ui-spec-demo** reference builder runs; manual smoke optional per workspace practice.
