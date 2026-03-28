# `@ngx-smz/ui-spec`

Generic **json-render** contracts, validation, and fluent builders whose `Build()` output is interchangeable with conformant JSON (**FR-011**).

## Peer dependency

Element `type` strings are the **json-render protocol** kinds defined in this package (`JsonRenderProtocolElementKind`, `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`, `isJsonRenderProtocolElementKind`). **`@ngx-smz/ui-spec-render`** re-exports the same symbols and adds rendering; you only need **`@ngx-smz/ui-spec`** for validation and authoring. Authoring APIs (`createElement`, builders) only accept those protocol kinds; runtime validation rejects unknown or legacy `smz.*` element types.

## Interchangeability

- **Static JSON** parsed to a plain object and **`Build()`** output MUST follow the same logical shape so hosts can feed either into **`@ngx-smz/ui-spec-host`** without adapters. See the normative protocol contract: [`specs/230-ui-spec-ui-render/contracts/ui-spec-protocol.md`](../../specs/230-ui-spec-ui-render/contracts/ui-spec-protocol.md).
- Validation is owned here; structured failures are surfaced to hosts via **`@ngx-smz/ui-spec-host`** (not console-only). See `renderer-host-channel` in the same specs folder.

## Reference fixtures (tests)

Shared sample specifications for Vitest live under:

`projects/ngx-smz-ui-spec/src/testing/fixtures/`

The **login** flat canonical sample (`login-spec-playground.json`) aligns with the demo asset `demo/ui-spec-demo/src/assets/ui-spec/login-spec-playground.json` and is used for User Story 1 interchange tests.

Curated **negative** JSON lives under `projects/ngx-smz-ui-spec/src/testing/negative-fixtures/` for structured validation error coverage (**SC-003**).

## Builders

Fluent **`JsonRenderElementBuilder`** and **`UiSpecificationDocumentBuilder`** produce **canonical** documents (`version`, string `root`, flat `elements`) with reactive **`Build()`** (`Signal`) outputs—interchangeable with conformant JSON at the renderer boundary. See `src/lib/builders/`.

On **`JsonRenderElementBuilder`**, compose trees with **`withProps`**, **`withChild`**, and optional **`withVisible`**, **`withRepeat`**, **`withWatch`**, **`withOn`** (Microsoft-style `With*` fluent naming); subtree emission into the flat registry uses **`writeInto`** (invoked by **`Build()`** and by **`UiSpecificationDocumentBuilder`**). The class and factory **`createElement`** remain the public entry points.
