# Research: Declarative renderer action delegation

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## R1 — Pre-execution channel and synchronous cancellation

| | |
|--|--|
| **Decision** | Expose a **new** host `output()` (name TBD in implementation, e.g. `beforeCatalogAction` or `catalogActionWillExecute`) whose payload carries **`cancelDefault(): void`** (or equivalent single-shot flag). The declarative shell invokes subscribers **synchronously** in the same call stack as `onButtonNodeActivate`, then reads whether cancellation was requested **before** invoking the default handler registry. |
| **Rationale** | Spec **A-001** requires a **synchronous** veto. Angular `output()` / `OutputEmitterRef` invokes listeners synchronously when `emit` is called, so a subscriber can call `cancelDefault()` in the same turn. Document that **async** subscriber logic cannot reliably cancel unless it ran before any `await`. |
| **Alternatives considered** | **RxJS-only Subject** (adds dependency surface in host — avoid unless already standard for this component). **Async guard Promise** — rejected (violates synchronous contract). **Only app-level registry without host emit** — rejected (fails **FR-002** visibility for all actions). |

## R2 — Relationship to existing `action` output

| | |
|--|--|
| **Decision** | Keep **`action`** as the **integrator-facing** emission that represents **completed / observable catalog outcomes** (submit payload, navigate with destination, other named actions) **after** default handlers run, preserving **236** [host-action-event-contract.md](../236-catalog-registry-handlers/contracts/host-action-event-contract.md) semantics where possible. The **new** pre-execution output is strictly **before** default execution; it does not replace `action`. **CHANGELOG** documents any payload or ordering changes. |
| **Rationale** | Demos and apps already subscribe to `action`; moving all semantics to a new channel would be a large breaking change. Spec **A-003** asks for migration path, not a blind rename. |
| **Alternatives considered** | **Single unified stream** with discriminated `phase: 'before' | 'after'` — clearer in theory but breaks existing `SmzRendererActionEvent` consumers; defer unless a major release bundles it. |

## R3 — Default handler registry (future-proof, no shell switch)

| | |
|--|--|
| **Decision** | Introduce a **registry** object keyed by **catalog action name** (`JsonRenderCatalogActionName` from `@ngx-smz/ui-spec`) mapping to **handler functions**. Registration is **centralized in one module** (e.g. `default-handlers.ts` or `provideDeclarativeDefaultHandlers()`), which **imports** per-action modules from a **dedicated folder** (`handlers/submit-form.ts`, `handlers/navigate.ts`, …). The shell **only** does `const handler = registry[name];` plus missing-handler policy — **no** `switch (name)` on each action. Adding an action = new file + one line in the registry barrel (acceptable indirection; avoids editing `UiDeclarativeRendererComponent`). |
| **Rationale** | Satisfies **FR-004** / **FR-005** / **SC-004**. TypeScript can enforce **exhaustiveness** on the key set vs `JSON_RENDER_CATALOG_ACTION_NAMES` (unit test or `satisfies` + compile-time check). |
| **Alternatives considered** | **Pure dynamic import map** — unnecessary complexity for a fixed catalog. **Injector multi-token** — valid but heavier for library defaults; optional later for app overrides. |

## R4 — Missing handler failure mode

| | |
|--|--|
| **Decision** | At minimum: **structured** integrator-visible signal — e.g. emit **`hostOutcome`** with a dedicated status/issue code, and/or emit a **typed** error on `action` / dedicated `output` — **never** silent no-op. Exact shape is defined in [contracts/default-handler-registry.md](./contracts/default-handler-registry.md) and implemented with **Principle XII** honest types. |
| **Rationale** | Matches **User Story 4** and **FR-006**. |
| **Alternatives considered** | **console.error only** — not sufficient integrator visibility. **throw** in handler — risks breaking change detection; prefer structured channel. |

## R5 — `validateForm` and `stateBindingChange`

| | |
|--|--|
| **Decision** | **`validateForm`** default behavior (state patch via `stateBindingChange`) moves into the **`validateForm` handler module**; the shell does not contain validation feedback logic. **Link** `navigate` ( **`onLinkNodeActivate`** ) is **P2** per spec; **P1** implements **button** path only unless a small shared helper is trivial. |
| **Rationale** | Aligns **FR-001** with current split between `emitButtonCatalogAction` and link navigation. |
| **Alternatives considered** | **Unify button + link in one internal pipeline immediately** — scope creep; track as follow-up. |

## R6 — Integrator error during pre-execution

| | |
|--|--|
| **Decision** | **Default**: treat **thrown** errors from a subscriber as **cancellation + structured failure** (or **emit** `hostOutcome` error) so the host does not proceed to default handler with undefined state — exact choice documented in contracts. |
| **Rationale** | Spec edge case **“Integrator error during pre-execution”**. |
| **Alternatives considered** | **Swallow and continue** — risks double execution; rejected. |

## R7 — Testing strategy

| | |
|--|--|
| **Decision** | **Vitest** in `ngx-smz-ui-spec-host` for: registry exhaustiveness, shell ordering (before → cancel → no handler), representative handler unit tests. **Playwright** updates on demos if user-visible flows change. |
| **Rationale** | Constitution **Principle V**. |

---

All **NEEDS CLARIFICATION** items from the initial Technical Context are **resolved** above.
