# Contract: Host `action` output for named actions

**Scope**: `@ngx-smz/ui-spec-host` (e.g. `ngx-smz-ui-declarative-renderer` **action** output); aligned with **FR-004**.

## Greenfield contract (no legacy wire shapes)

The product ships with **one** host output model: **catalog-backed named actions**. Instance documents use **`name` + `params`** only; there is no separate deprecated `{ type: 'submit' | 'navigate', ... }` document format to preserve. **`SmzRendererActionEvent`** (or successor) expresses outcomes using **`actionName`** (for example `submit_form`, `navigate`, `dispatch`) and **`params`**, plus form context where applicable — semantically covering forms and routing without a parallel “legacy branch” in the type union.

## Required payload shape

1. For **catalog-backed named actions**, the host emits a variant that includes at minimum:
   - **`actionName`**: string matching the catalog registration.
   - **`params`**: object consistent with validated document params (typed per public API).
   - **Form context** when applicable: **`formId`**, **values**, **`valid`**, **`dirty`**, **`touched`**, **`validationErrors`** — same conceptual contract as **catalog** form-submission actions (e.g. **`submit_form`**), extended where multiple forms exist on one screen.
2. **Navigation** actions continue to expose a **destination** in line with catalog rules (**`to` / `url`** aliases resolved per product docs).
3. **Optional metadata**: **`nodeId`**, **`specVersion`** when available for observability and tests.

## Discoverability and testing

- Contract is part of the **public API** (exported types); changes require **CHANGELOG** and consumer updates.
- **Vitest** tests in **ui-spec-host** assert emitted payloads for representative nodes.
- **Playwright** tests in **`e2e/`** assert **observable** side effects per demo (router URL, network, store state).

## Ordering

Submit-type flows that require validation MUST **not** emit success semantics until **form validation rules** attached to the live `FormGroup` have been applied consistently with existing `applySubmitAttemptValidationFeedback` behavior (see renderer implementation — behavior preserved unless a correctness fix is documented).

## Security

Untrusted specs MUST be validated **before** render; the host contract does not introduce a second sanitization layer for trusted dev-time specs. Reference handlers apply **allowlists** for any operation that could reach the network or router (FR-006).
