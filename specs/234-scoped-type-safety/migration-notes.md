# Migration notes: 234-scoped-type-safety

Scoped static typing hardening across `demo/ui-spec-demo`, `projects/ngx-smz-ui-spec`, `projects/ngx-smz-ui-spec-host`, and `projects/ngx-smz-ui-spec-render` only. See [contracts/static-typing-scope.md](./contracts/static-typing-scope.md).

## Change clusters

### Demo reference builders (`build-login-reference-specification.ts`)

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `return built as unknown` with `unknown` return type | `JsonRenderSpecificationDocument \| null` return; return `built` from `UiSpecificationDocumentBuilder.Build()` | `Build()` already produces `JsonRenderSpecificationDocument \| null`; no compiler bypass. | **final** |

### `visible` on `JsonRenderElementNode` and `withVisible`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `unknown` without rationale | `unknown` + JSDoc pointing to `contracts/static-typing-scope.md` | Expression DSL is not yet a discriminated union in the protocol; boundary documented. | **interim** (typing only; no runtime change) |

### ui-spec tests (`builders-round-trip.spec.ts`, `validate-ui-specification.us1.spec.ts`)

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `fromJson: unknown` literal in round-trip | `satisfies JsonRenderSpecificationDocument` on the literal | Compile-time check on known-good shape. | **final** |
| JSON fixture `satisfies` in US1 spec | Kept `const spec: unknown = loginSpecPlayground` | JSON imports widen `type` strings to `string`; `satisfies JsonRenderSpecificationDocument` fails at compile time. Boundary `unknown` for `validateUiSpecification` preserved. | **final** (documented constraint) |

### ui-spec-render: `normalizeJsonRenderTreeInput`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `input as unknown as JsonRenderTreeSpec` in three branches | `isJsonRenderTreeSpec` predicate; throw when `!isPlainObject` or unsupported shape; nested path returns `input` without cast | Proves nested interchange; rejects impossible inputs early. | **final** (except recovery helper) |
| Malformed flat branch cast | `malformedFlatPassThrough` helper (single location) | Pass-through for malformed flat documents so downstream validation reports issues; see **Complexity Tracking** in [plan.md](./plan.md). | **interim** |

### ui-spec-render: `validate-spec` `collectNodesDepthFirst`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `node as unknown as JsonRenderTreeNode` | `isJsonRenderTreeNodeShape` type predicate | Structural proof before push. | **final** |

### ui-spec-render: `validate-spec.spec.ts`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `as unknown as Record<string, unknown>` on invalid fixtures | `Record<string, unknown>` variables or `Record<string, unknown>` element with `props: []` | Explicit invalid shapes without double assertion. | **final** |

### ui-spec-host: `normalizeUiRenderSpecificationInput`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `JSON.parse(...) as unknown` | `JSON.parse(JSON.stringify(input))` with return type `unknown` | Avoid redundant `as unknown`; `JSON.parse` result flows to `unknown` via return. | **final** |

### ui-spec-host: `ui-render-input.us1.spec.ts`

| Prior | Replacement | Rationale | Status |
|-------|-------------|-----------|--------|
| `as unknown` on parsed JSON | Same parse without `as unknown` | Aligns with production normalization. | **final** |

## CI

| Item | Decision |
|------|----------|
| `.github/workflows/e2e-demos.yml` | **No change** — build order, pre-build steps, and `paths:` filters unchanged for this feature. |

## CHANGELOG

| Item | Decision |
|------|----------|
| Root `CHANGELOG.md` | **No entry** — changes are internal typing discipline and comments; no user-visible public API or documented behavior change per constitution Principle VIII. |

## Scope verification (US4)

Implementation and documentation for this feature are limited to:

- `demo/`
- `projects/ngx-smz-ui-spec/`
- `projects/ngx-smz-ui-spec-host/`
- `projects/ngx-smz-ui-spec-render/`
- `specs/234-scoped-type-safety/` (including this file)

No other product roots were modified for 234-scoped-type-safety.
