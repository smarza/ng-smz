# Contract: @ngx-smz/ui-spec-render public API (MVP)

> **Historical (2026-03-26)** — MVP-era contract. The standalone `SmzJsonRendererComponent` path and nested-only interchange assumptions here are **not** current product requirements. See `specs/231-single-generic-protocol/contracts/canonical-json-render-protocol.md` and `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` for the supported generic protocol and host + render integration.

**Version**: MVP 0.1 (aligned with spec **FR-001**–**FR-015**)  
**Consumers**: Angular applications that depend on **`@ngx-smz/ui-spec-render`** and **`@ngx-smz/core`** (peer).

## 1. Primary component

### `SmzJsonRendererComponent` (name may be prefixed per implementation)

**Selector**: `smz-json-renderer` (illustrative)

**Inputs**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `spec` | `SmzJsonRenderSpec` | Yes | Declarative screen document; may change at runtime (**FR-015**). |

**Outputs**

| Name | Type | Description |
|------|------|-------------|
| `action` | `SmzRendererActionEvent` | User-driven **submit** or **navigate** (**FR-007**–**FR-009**). |
| `specificationInvalid` | `SmzSpecificationValidationIssue[]` | Structured errors when spec fails validation (**FR-011**); emit whenever validation fails after a `spec` update. |

**Behavior**

- On invalid `spec`, **do not** present the normal login UI as successful; emit **`specificationInvalid`** with at least one issue (**FR-011**).
- On valid `spec`, emit **empty** or **clear** validation output (exact “clear” semantics: implementation MUST document whether empty array means valid).
- **No** automatic navigation or authentication (**FR-007**).

## 2. Types (exported)

Minimum exported types (names illustrative):

- `SmzJsonRenderSpec`
- `SmzNode`, `SmzNodeType`
- `SmzActionDefinition` (`submit` | `navigate`)
- `SmzRendererActionEvent` (`SmzSubmitActionEvent` | `SmzNavigateActionEvent`)
- `SmzSpecificationValidationIssue` — fields at minimum:
  - `code: string` — stable machine-readable code (e.g. `DUPLICATE_NODE_ID`, `UNKNOWN_NODE_TYPE`, `INVALID_NAVIGATE_TARGET`, `FORM_NOT_FOUND`).
  - `message: string` — human-readable explanation.
  - `nodeId?: string` — when applicable.

## 3. Submit event payload

```typescript
// Illustrative contract — actual exports use explicit types in the package.
interface SmzSubmitActionEvent {
  type: 'submit';
  formId: string;
  value: Record<string, unknown>;
  valid: boolean;
  dirty: boolean;
  touched: boolean;
}
```

## 4. Navigate event payload

```typescript
interface SmzNavigateActionEvent {
  type: 'navigate';
  to: string; // app-relative, validated
}
```

## 5. App-relative path rule (`navigate.to`)

**MUST** satisfy all:

- Non-empty string.
- Starts with `/`.
- Does **not** start with `//`.
- Does **not** match scheme patterns: no `:` before host part in a way that implies `http:`, `https:`, `javascript:`, etc. (implementation uses explicit denylist + path allowlist).

**Examples**: `/forgot-password` — **valid**. `https://evil.com` — **invalid** (failed at spec validation).

## 6. Non-goals (public API)

- No export of PrimeNG modules, components, or tokens (**FR-004**).
- No OpenUI adapters (**FR-013**).
- No SSR APIs (**FR-013**).

## 7. Versioning

Initial release: **0.x** until API stabilizes; **semver** for breaking changes to exported types or component IO.
