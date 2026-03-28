# Contract: JsonRender element builder public API (rename)

**Feature**: `232-fluent-json-render-builder`  
**Date**: 2026-03-28  
**Package**: **@ngx-smz/ui-spec** (`projects/ngx-smz-ui-spec`)

## Purpose

Define the **breaking** mapping from **old** public names to **current** names for **`JsonRenderElementBuilder`**, the factory, and the document builder’s tree emission hook. **Emitted JSON document shape** (canonical protocol) is **unchanged**.

## Element builder — method names (current API)

Fluent methods follow **Microsoft-style `With*` naming** for configurators.

| Previous (remove) | Current (use) | Notes |
|-------------------|---------------|--------|
| `setProps(props)` | `withProps(elementProps)` | Same semantics. |
| `appendChild(child)` | `withChild(childBuilder)` | Same semantics. |
| `setVisible(visible)` | `withVisible(visible)` | Same semantics. |
| `setRepeat(repeat)` | `withRepeat(repeat)` | Same semantics. |
| `setWatch(watch)` | `withWatch(watch)` | Same semantics. |
| `setOn(on)` | `withOn(eventHandlers)` | Same semantics. |
| `props` / `child` / … (short names) | `withProps` / `withChild` / … | Prefer **`with*`** per naming guideline. |
| `materializeSubtreeInto(elements)` | `writeInto(elements)` | Same signature semantics: mutates `elements` map. |
| `materializeFlat(childIds)` | *(not public)* | **Private** implementation detail. |

### Factory

| Previous (remove) | Current (use) |
|-------------------|----------------|
| `createJsonRenderElement(id, type)` | `createElement(id, type)` |

### Unchanged (class / members)

- **`JsonRenderElementBuilder`** class name.
- **`elementId`** (property), constructor-injected **type** (via factory), **`Build()`** signature and meaning.

## Document builder — call-site update

| Location | Change |
|----------|--------|
| `UiSpecificationDocumentBuilder.Build()` | Root builder calls **`writeInto(elements)`** (not `materializeSubtreeInto`). |

### Unchanged in this contract

- **`setVersion`**, **`setRoot`**, **`setState`**, **`Build()`** on **`UiSpecificationDocumentBuilder`**.

## Consumer obligations

- All TypeScript call sites using old names **must** migrate; there is **no** runtime deprecation shim in this contract (single coordinated rename per **spec** edge-case note).

## Verification

- **Vitest**: builder round-trip test produces the same logical document before/after renames when inputs are unchanged.  
- **Manual/demo**: **ui-spec-demo** login + validation error reference builders run without behavioral regression.
