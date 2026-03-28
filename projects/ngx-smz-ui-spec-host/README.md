# `@ngx-smz/ui-spec-host`

Maps **json-render** protocol documents validated by **`@ngx-smz/ui-spec`** to **`@ngx-smz/core`** components, exposes a single canonical specification input for **JSON** or **`Build()`** output (**FR-011**), and surfaces **structured** validation and interaction outcomes to hosts (**FR-010**).

**FR-025 / FR-026**: Consumers interchange **only** the generic protocol document modeled by **`@ngx-smz/ui-spec`**. The host/renderer pipeline builds an internal nested **`JsonRenderTreeSpec`** (via **`normalizeValidatedUiSpecificationToJsonRenderTree`**) for **`@ngx-smz/ui-spec-render`**; that nested tree uses **protocol** `type` strings (`Form`, `Page`, …) and is **not** a second public specification authors must publish alongside the flat canonical document.

## Consumer workflow

For a full **prompt → spec → builder → host renderer** path—package names, **`ng build`** order, **demos** URL, and parity checks—use the feature quickstart:

[`specs/230-ui-spec-ui-render/quickstart.md`](../../specs/230-ui-spec-ui-render/quickstart.md)

## Host integration

State, bindings, actions, and NGXS-aligned patterns:

[`docs/host-integration.md`](docs/host-integration.md)

## Peer dependencies

Declared in [`package.json`](package.json): **`@angular/core`**, **`@angular/forms`**, **`@ngx-smz/core`**, **`@ngx-smz/ui-spec-render`**, **`@ngx-smz/ui-spec`**.

**Legacy wire types**: Flat documents whose `elements[].type` use historical **`smz.*`** strings are **not** accepted. Interchange must use **json-render protocol** kinds (`Page`, `Form`, `Input`, …) as defined in **`@ngx-smz/ui-spec-render`**. Migrate stored JSON offline or via **`migrateLegacySmzFlatSpecification`** in **`@ngx-smz/ui-spec-render`** before expecting host validation and render.

## Protocol coverage

What the renderer supports versus **explicit failure** is tracked in:

[`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`](../../specs/230-ui-spec-ui-render/protocol-coverage-matrix.md)
