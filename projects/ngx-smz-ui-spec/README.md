# `@ngx-smz/ui-spec`

Generic **json-render** contracts, validation, and (in later phases) fluent builders whose `Build()` output is interchangeable with conformant JSON (**FR-011**).

## Interchangeability

- **Static JSON** parsed to a plain object and **`Build()`** output MUST follow the same logical shape so hosts can feed either into **`@ngx-smz/ui-render`** without adapters. See the normative protocol contract: [`specs/230-ui-spec-ui-render/contracts/ui-spec-protocol.md`](../../specs/230-ui-spec-ui-render/contracts/ui-spec-protocol.md).
- Validation is owned here; structured failures are surfaced to hosts via **`@ngx-smz/ui-render`** (not console-only). See `renderer-host-channel` in the same specs folder.

## Reference fixtures (tests)

Shared sample specifications for Vitest live under:

`projects/ngx-smz-ui-spec/src/testing/fixtures/`

The **login** nested-tree sample (`login-spec-playground.json`) matches the demos asset `projects/demos/src/assets/json-render/login-spec.json` and is used for User Story 1 interchange tests.
