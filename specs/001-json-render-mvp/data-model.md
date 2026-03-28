# Data model: @ngx-smz/ui-spec-render MVP

Derived from [spec.md](./spec.md) and [especificacao_json-render.md](../../especificacao_json-render.md) (reference JSON). This document is the canonical **shape** for planning and implementation; field names may be adjusted in code if **contracts** stay aligned.

## 1. Screen specification (`SmzJsonRenderSpec`)

| Field | Type | Required | Rules |
|-------|------|----------|--------|
| `version` | `string` | Yes | Semver string; MVP expects `"0.1.0"` or compatible. |
| `root` | `SmzNode` | Yes | Single tree root; must be validatable in one pass. |

## 2. Node (`SmzNode`)

| Field | Type | Required | Rules |
|-------|------|----------|--------|
| `id` | `string` | Yes | **Unique** across entire spec (**FR-002**, **FR-010**). |
| `type` | `SmzNodeType` | Yes | Must be in MVP catalog (**FR-003**). |
| `props` | `object` | No | Type-specific; see §4. |
| `children` | `SmzNode[]` | No | Only where composition allowed for that `type`. |

## 3. Node type catalog (MVP)

Union of string literals (illustrative):

- **Layout / page**: `smz.page`, `smz.centered-container`, `smz.stack`
- **Content**: `smz.card`, `smz.heading`, `smz.text`
- **Form**: `smz.form`
- **Fields**: `smz.field.email`, `smz.field.password`, `smz.field.checkbox`
- **Actions**: `smz.button`, `smz.link`

## 4. Props by type (summary)

| Type | Required props | Notes |
|------|----------------|--------|
| `smz.page` | — | Optional `title` (string). |
| `smz.centered-container` | — | — |
| `smz.stack` | — | Vertical stack MVP. |
| `smz.card` | — | Optional `variant`. |
| `smz.heading` | `title` (string) | Optional `subtitle`. |
| `smz.text` | — | Body copy per planning. |
| `smz.form` | `formId` (string) | **Referenced by submit** actions. |
| `smz.field.*` | `name`, `label` | Optional `placeholder`, `validators`. For **`smz.field.checkbox`**, optional **`defaultValue`** (`boolean`) sets the control’s initial checked state (**FR-006** declarable default); omit or `false` means unchecked unless the spec says otherwise. |
| `smz.button` | `label`, `action` | `action.type === 'submit'` requires `formId` matching a form. |
| `smz.link` | `label`, `action` | `action.type === 'navigate'` requires **`to`** (app-relative). |

### Validators (`SmzValidatorsConfig`)

| Field | Type | Maps to |
|-------|------|--------|
| `required` | `boolean` | Validators.required |
| `email` | `boolean` | Validators.email |
| `minLength` | `number` | Validators.minLength(n) |
| `maxLength` | `number` | Validators.maxLength(n) |

Reference login defaults (**FR-006**): email — required + email; password — required; remember-me optional boolean with initial checked state from optional **`defaultValue`** on the checkbox field when present.

## 5. Actions (declarative)

### Submit

| Field | Type | Required |
|-------|------|----------|
| `type` | `'submit'` | Yes |
| `formId` | `string` | Yes — must reference existing `smz.form` (**FR-010**). |

### Navigate

| Field | Type | Required |
|-------|------|----------|
| `type` | `'navigate'` | Yes |
| `to` | `string` | Yes — **app-relative path only** (**FR-009**); MUST match [contracts/json-render-public-api.md](./contracts/json-render-public-api.md) §5 (non-empty, starts with `/`, not `//`, no dangerous schemes). |

## 6. Runtime entities (Angular)

| Entity | Responsibility |
|--------|----------------|
| `FormGroup` map | Keyed by `formId`; holds controls for fields under each `smz.form`. |
| `SmzRenderContext` | Holds form map, `dispatchAction`, children resolver, optional parent reference. |
| Validation state | Latest structural/semantic errors for `specificationInvalid` output. |

## 7. Emitted payloads (host)

### Submit event

| Field | Description |
|-------|-------------|
| `type` | `'submit'` |
| `formId` | Declared form id |
| `value` | Plain object of field names → values |
| `valid` | Form validity at submit |
| `dirty`, `touched` | From `FormGroup` / controls |

### Navigate event

| Field | Description |
|-------|-------------|
| `type` | `'navigate'` |
| `to` | App-relative path (validated) |

### Specification validation errors

Array of items with at least: **error code**, **human-readable message**, optional **`nodeId`** / path — exact shape in [contracts](./contracts/json-render-public-api.md).

## 8. State transitions

1. **`spec` input** → validate → if invalid: emit validation errors, skip happy UI; if valid: build/rebuild trees and `FormGroup`s.
2. **User submit** → emit submit payload (valid or not per **FR-008**).
3. **User link** → emit navigate payload.
4. **Spec replace** (**FR-015**) → same as (1); tear down old form state when ids/forms change.
