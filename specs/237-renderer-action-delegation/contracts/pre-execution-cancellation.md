# Contract: Pre-execution notification and cancellation

**Scope**: `@ngx-smz/ui-spec-host` — `UiDeclarativeRendererComponent` (or successor) **before** default catalog handlers run. Complements [host-action-event-contract.md](../../236-catalog-registry-handlers/contracts/host-action-event-contract.md) (post-handler / outcome emissions).

## Purpose

Satisfy **FR-002**, **FR-003**, **SC-001**, **SC-002**, **SC-003**:

1. **Observability**: Every button-originated catalog activation produces a **pre-execution** signal with stable **action identity** and **params** (and agreed context fields).
2. **Optional veto**: Integrators may call **`cancelDefault()`** (or the documented equivalent) **synchronously** in the same turn to skip the library default handler for **that** activation.
3. **Automatic default**: If **no** subscriber cancels (including when nobody subscribes), the default handler runs (**A-001b**).

## Payload requirements

1. **`actionName`**: Catalog name string (aligned with `@ngx-smz/ui-spec` catalog types).
2. **`params`**: Read-only view of resolved document params for this activation.
3. **`cancelDefault`**: Function with documented semantics:
   - Idempotent or single-shot: multiple calls have the same effect as one.
   - **Synchronous** effect: after `emit` returns, the shell **must** observe cancellation before starting the default handler.
4. **Context** (minimum agreed set): fields needed for analytics and parity with existing flows — e.g. **node id**, and when applicable **form-related** identifiers consistent with **FR-002** (exact fields finalized in implementation; must not force integrators to re-parse the raw spec for common cases).

## Ordering

For a single activation:

1. Shell builds payload and **emits** pre-execution.
2. Shell checks cancellation flag.
3. If cancelled → **do not** invoke default handler for this activation; **do not** emit post-handler `action` for this activation unless a future spec explicitly allows partial emissions (default: **no**).
4. If not cancelled → invoke registry handler.

## Subscriber expectations

- **Synchronous cancellation**: Integrators who need veto **must** call `cancelDefault()` **during** the synchronous handler execution (no `await` before cancel if veto depends on async data — that pattern is out of scope per **A-001**).
- **Errors**: Throwing from a subscriber is treated per **R6** in [research.md](../research.md) (structured failure; default handler does not run for that activation).

## Discoverability

- Types and output name are **public API**; changes require **CHANGELOG** and migration notes when breaking.
