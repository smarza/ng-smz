# Contract: JsonRender element builder public API (rename)

**Feature**: `232-fluent-json-render-builder`  
**Date**: 2026-03-28  
**Package**: **@ngx-smz/ui-spec** (`projects/ngx-smz-ui-spec`)

## Purpose

Define the **breaking** mapping from **old** public method names to **new** names for **`JsonRenderElementBuilder`** and the document builder’s tree emission hook. **Emitted JSON document shape** (canonical protocol) is **unchanged**.

## Element builder — method renames

| Old (remove) | New (use) | Notes |
|--------------|-----------|--------|
| `setProps(props)` | `props(props)` | Same parameter type. |
| `appendChild(child)` | `child(child)` | Same parameter type. |
| `setVisible(visible)` | `visible(visible)` | Same parameter type. |
| `setRepeat(repeat)` | `repeat(repeat)` | Same parameter type. |
| `setWatch(watch)` | `watch(watch)` | Same parameter type. |
| `setOn(on)` | `on(on)` | Same parameter type. |
| `materializeSubtreeInto(elements)` | `writeInto(elements)` | Same signature semantics: mutates `elements` map. |
| `materializeFlat(childIds)` | *(not public)* | Becomes **private** implementation detail; external callers must not rely on it. |

### Unchanged

- **`elementId`** (property), constructor-injected **type** (via factory), **`Build()`** signature and meaning.
- **`createJsonRenderElement`**, **`JsonRenderElementBuilder`** class name — **unchanged** in this contract unless a follow-up task explicitly changes exports.

## Document builder — call-site update

| Location | Change |
|----------|--------|
| `UiSpecificationDocumentBuilder.Build()` | Replace `rootBuilder.materializeSubtreeInto(elements)` with `rootBuilder.writeInto(elements)` (final name must match implementation). |

### Unchanged in this contract

- **`setVersion`**, **`setRoot`**, **`setState`**, **`Build()`** on **`UiSpecificationDocumentBuilder`**.

## Consumer obligations

- All TypeScript call sites using old names **must** migrate; there is **no** runtime deprecation shim in this contract (single coordinated rename per **spec** edge-case note).

## Verification

- **Vitest**: builder round-trip test produces the same logical document before/after renames when inputs are unchanged.  
- **Manual/demo**: **ui-spec-demo** login + validation error reference builders run without behavioral regression.
