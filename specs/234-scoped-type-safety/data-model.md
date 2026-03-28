# Data model (conceptual): typing migration artifacts

This feature does not introduce a new database or persistence layer. The “entities” below are **planning artifacts** and **TypeScript contract concepts** used to classify and fix unsafe patterns.

## Unsafe pattern instance

| Field | Description |
|-------|-------------|
| **id** | Stable identifier (e.g. file path + line range or symbol name). |
| **pattern_kind** | One of: `double_assertion`, `as_any`, `as_unknown`, `explicit_unknown_on_literal`, `other_bypass`. |
| **root_cause** | One of the taxonomy tags from [spec.md](./spec.md) (e.g. missing discriminated union, placeholder typing). |
| **boundary** | Boolean: if `true`, `unknown` or loose input may be **legitimate** until narrowed (validator entry, JSON parse). |
| **remediation** | Short note: e.g. “use `satisfies`”, “add type guard”, “narrow JSON.parse”. |
| **status** | `open` / `done` / `deferred` (deferred requires Complexity Tracking row). |

## Contract surface

Types and modules that define **what a valid UI specification or render tree looks like** at compile time:

- **@ngx-smz/ui-spec**: document and element types, builders, validation issues.
- **@ngx-smz/ui-spec-render**: `JsonRenderTreeSpec`, `JsonRenderTreeNode`, protocol kinds, validators.
- **@ngx-smz/ui-spec-host**: inputs to host components and channels from spec to renderer.

Relationships: **ui-spec** defines authoring-time shapes; **ui-spec-render** defines normalized tree and validation; **host** bridges Angular inputs—types should agree at boundaries without assertions.

## Boundary

| Field | Description |
|-------|-------------|
| **location** | e.g. `validateUiSpecification`, HTTP/JSON parse, user paste. |
| **trusted** | `false` until validator runs. |
| **allowed_types** | `unknown` or wide input + explicit narrowing functions. |

## Validation issue (existing)

Re-use **@ngx-smz/ui-spec** validation issue shape for runtime messages; static typing reduces how often issues are discovered only at runtime.

## State transitions

`Unsafe pattern instance`: **open** → **done** when replaced by a compliant pattern; **deferred** only with documented interim strategy and follow-up issue.
