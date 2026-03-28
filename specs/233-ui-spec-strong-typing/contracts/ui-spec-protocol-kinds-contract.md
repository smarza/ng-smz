# Contract: Protocol element kinds (ui-spec / ui-spec-host / ui-spec-render)

**Feature**: `233-ui-spec-strong-typing`  
**Date**: 2026-03-28  
**Paths**: Workspace packages **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**

## Purpose

Define the **external contract** for element `type` strings in the json-render flat `elements` map and how **supported kinds** are determined at the host boundary, after implementation of [spec.md](../spec.md).

## Canonical kind set

- **Source of truth**: `JSON_RENDER_PROTOCOL_ELEMENT_KINDS` and `JsonRenderProtocolElementKind` exported from **@ngx-smz/ui-spec-render** (`projects/ngx-smz-ui-spec-render/src/lib/catalog/json-render-protocol-element-kinds.ts`).
- **Documentation**: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (human-readable protocol).

## @ngx-smz/ui-spec (authoring)

| Export / API | Contract |
|--------------|----------|
| `JsonRenderElementNode` | `type` is `JsonRenderProtocolElementKind` (via re-export or direct use of the same type). |
| `createElement(id, type)` | Second parameter accepts **only** `JsonRenderProtocolElementKind`. |
| `JsonRenderElementBuilder` | Materialized nodes use protocol `type` only. |
| Peer dependency | Consumers MUST install compatible **@ngx-smz/ui-spec-render** (semver per package.json). |

**Breaking change**: Call sites passing arbitrary `string` must use protocol literals or migrate.

## @ngx-smz/ui-spec-host (runtime boundary)

| Export / behavior | Contract |
|-------------------|----------|
| `isSupportedUiRenderKind(type)` | Returns `true` **iff** `type` is a `JsonRenderProtocolElementKind` per **@ngx-smz/ui-spec-render** — **not** for `smz.*` legacy strings. |
| `collectUnsupportedCatalogKindIssues` | Any flat element with `type` not in the protocol set yields `UNSUPPORTED_ELEMENT_KIND` (including legacy `smz.*` if still present in payload). |

## @ngx-smz/ui-spec-render (validation / normalization)

| Area | Contract |
|------|----------|
| `isJsonRenderProtocolElementKind` | Remains the predicate for protocol membership. |
| `normalizeJsonRenderTreeInput` | After change: either protocol-only input on the default path, or legacy conversion isolated per [research.md](../research.md) — must not contradict host “protocol-only” product intent. |

## Interchange not supported

- **Legacy flat types** `smz.page`, `smz.field.email`, … are **not** valid supported kinds for host catalog or for interchange documented as “supported” by this contract. Migration: replace with protocol kinds (`Page`, `Input`, …) in stored JSON and authoring code.

## Versioning

- Treat typings and host behavior changes as **breaking** for consumers relying on `string` element types or `smz.*` acceptance; document in **CHANGELOG.md** with migration steps (**FR-006**).
