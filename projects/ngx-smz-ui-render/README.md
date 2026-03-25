# `@ngx-smz/ui-render`

Maps **json-render** protocol documents validated by **`@ngx-smz/ui-spec`** to **`@ngx-smz/core`** components, exposes a single canonical specification input for **JSON** or **`Build()`** output (**FR-011**), and surfaces **structured** validation and interaction outcomes to hosts (**FR-010**).

## Consumer workflow

For a full **prompt → spec → builder → host renderer** path—package names, **`ng build`** order, **demos** URL, and parity checks—use the feature quickstart:

[`specs/230-ui-spec-ui-render/quickstart.md`](../../specs/230-ui-spec-ui-render/quickstart.md)

## Host integration

State, bindings, actions, and NGXS-aligned patterns:

[`docs/host-integration.md`](docs/host-integration.md)

## Peer dependencies

Declared in [`package.json`](package.json): **`@angular/core`**, **`@angular/forms`**, **`@ngx-smz/core`**, **`@ngx-smz/json-render`**, **`@ngx-smz/ui-spec`**.

## Protocol coverage

What the renderer supports versus **explicit failure** is tracked in:

[`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`](../../specs/230-ui-spec-ui-render/protocol-coverage-matrix.md)
