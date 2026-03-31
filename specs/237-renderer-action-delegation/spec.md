# Feature Specification: Declarative renderer action delegation (observe, cancel, dispatch)

**Feature Branch**: `237-renderer-action-delegation`  
**Created**: 2026-03-31  
**Status**: Draft  
**Input**: UiDeclarativeRendererComponent must not contain action implementation logic. For every action originating from the render pipeline that reaches the host via **button activation** (`onButtonNodeActivate`), the declarative host must: (1) emit every such action as a **default, observable effect** so integrators are aware of all fired actions, with a mechanism for the integrator to **cancel** subsequent default execution of that action; (2) if not cancelled, invoke the **handler** for that action’s type. Handlers live in a **dedicated folder**, one implementation per action, resolved **without** the declarative renderer enumerating every handler (future-proof registry). **Validation** is required when a fired action has **no registered handler**, because every catalog-supported action should have a handler.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules (Principle III), **honest static contracts** without unsafe assertions or unnecessary `unknown` on known shapes (Principle XII), **@ngx-smz/ui-spec** MUST NOT reference other workspace libraries (Principle XIII), **Vitest** for unit tests, **Playwright** for E2E, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Full visibility before side effects (Priority: P1)

Integration teams need **every** catalog action triggered from a declarative button to surface as an **observable, ordered signal** before any library-defined default behavior runs, so monitors, analytics, audit logs, and cross-cutting policies can run consistently.

**Why this priority**: Without universal pre-notification, integrators cannot guarantee awareness or enforce global rules without duplicating parsing or fragile hooks.

**Independent Test**: Trigger each supported catalog action from a minimal declarative screen; assert a single pre-handler channel receives each action with stable identity and parameters before any default outcome tied to that activation.

**Acceptance Scenarios**:

1. **Given** a valid spec with a button bound to a catalog action, **When** the end user activates that button, **Then** the integration layer receives a **pre-execution** notification that includes the action identity and parameters sufficient to understand what would run next.
2. **Given** several distinct catalog actions on one screen, **When** each is triggered in sequence, **Then** each activation produces its own pre-execution notification in order, without merging or dropping events.

---

### User Story 2 - Optional veto; default is automatic execution (Priority: P1)

It is **not** mandatory for product or integration teams to **allow** each action explicitly. **By default**, after the pre-execution notification, the library **proceeds automatically** with the default handler unless the integrator **opts in** to blocking by **cancelling** that activation (for example to replace navigation with an in-app flow, defer submission, or enforce an experiment gate) **without** removing the action from the document.

**Why this priority**: Teams that do not need interception get correct behavior with no extra wiring; teams that need policy gates can still veto selectively.

**Independent Test**: (a) With **no** subscription to pre-execution (or subscription that never cancels), assert every activation still runs the default handler. (b) Subscribe and cancel a subset of triggers; assert those do **not** run the default handler while others still do.

**Acceptance Scenarios**:

1. **Given** an activation and **no** cancellation from the integrator (including when the integrator does not use the pre-execution hook at all), **When** the default phase runs, **Then** the default handler for that catalog action executes automatically.
2. **Given** a pre-execution notification for an action, **When** the integrator marks that activation as cancelled before the default phase, **Then** the default handler for that action does not run for that activation.
3. **Given** a pre-execution notification for an action, **When** the integrator observes but does **not** cancel, **Then** the default handler for that action runs as defined for that catalog action.

---

### User Story 3 - Default behavior lives outside the host shell (Priority: P1)

Maintainers need **all** default implementations of catalog actions to live **outside** the declarative renderer “shell” (the component that wires render output to outputs), organized **one action per logical unit** in a **dedicated folder**, so adding or changing an action does not grow a central switch inside that shell.

**Why this priority**: Keeps the host shell small, testable, and future-proof; aligns with catalog evolution.

**Independent Test**: Add a new catalog action and a new handler unit in the dedicated location; assert the shell does not require a new hard-coded branch listing that handler by name.

**Acceptance Scenarios**:

1. **Given** the canonical catalog of supported action names, **When** a new catalog action is added to the product, **Then** the change adds or updates exactly one handler unit in the dedicated structure and registers it in the resolution mechanism, without editing the declarative renderer shell’s dispatch table for each action name.
2. **Given** a supported catalog action with a registered handler, **When** the activation is not cancelled, **Then** the corresponding handler unit executes.

---

### User Story 4 - Missing handler is a defect, not silent failure (Priority: P2)

Quality stakeholders need **clear detection** when an action fires at runtime but **no** default handler is registered for that catalog action, because the contract is **full coverage** of catalog actions by handlers.

**Why this priority**: Prevents silent no-ops that look like success in the UI.

**Independent Test**: Simulate a catalog action name that is supported by the catalog but intentionally unregistered in the handler map; assert a defined failure mode (observable error or structured failure) rather than silent completion.

**Acceptance Scenarios**:

1. **Given** a catalog-supported action name with no registered handler, **When** that action fires and is not cancelled, **Then** the system surfaces a **defined failure** (integrator-visible) that identifies the missing handler.

---

### Edge Cases

- **No integrator hook**: If the integrator does not subscribe to pre-execution (or never invokes cancel), activations **still** run the default handler automatically after the internal pre-execution phase completes.
- **Rapid repeated activations**: Each activation is treated independently; cancellation applies only to the activation for which it was invoked.
- **Cancellation timing**: Cancellation is a **synchronous** decision on the pre-execution channel **before** the default handler starts. If the integrator attempts to cancel after default work has begun, that attempt is **out of scope** for this feature; retroactive cancellation inside handlers is not required unless a later feature defines cooperative cancellation.
- **Non-button sources**: Any host emission of a **catalog action** with the same semantics as button-driven actions (for example **link**-originated `navigate`) **SHOULD** use the **same** two-phase observe-then-execute flow so integrators see one consistent model. If a first delivery must narrow scope, **button activation** remains the **minimum** required surface; parity for other surfaces is **P2** follow-through.
- **Integrator error during pre-execution**: Failure in integrator code (including **throw** from a subscriber) **MUST NOT** leave the system in an undefined state. Default behavior is defined in **research.md** R6 and the pre-execution contract: **treat as cancellation of the default handler** for that activation plus **structured failure** (for example `hostOutcome` with a stable issue code), so the library does not proceed to default handling with undefined state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The declarative host shell that connects render output to host outputs **MUST NOT** contain **business or implementation logic** for individual catalog actions (such as form submission orchestration, navigation resolution, HTTP calls, exports, or state patches). It **MAY** coordinate **flow only**: observe → optional cancel → dispatch to handler.
- **FR-002**: For every catalog action **triggered through button activation** in the declarative host, the system **MUST** emit a **pre-execution** notification that includes at least: **action identity** (catalog name), **parameters**, and **context** needed for integrators to understand the activation (including **form-related context** when applicable, consistent with existing host contracts).
- **FR-003**: The pre-execution notification **MUST** expose a **documented** cancellation mechanism so the integrator **who chooses to** can **prevent** the subsequent **default** handler execution for **that** activation. Integrators are **not** required to subscribe or to **approve** each action: **absence of cancellation** means the library **MUST** proceed with the default handler automatically.
- **FR-004**: When an activation is **not** cancelled, the system **MUST** invoke the **default handler** associated with that action’s type through a **resolution mechanism** that does **not** require the declarative renderer shell to maintain a **complete switch** over every catalog action name.
- **FR-005**: Default handlers **MUST** reside in a **dedicated folder** (or equivalent logical structure), with **one primary implementation unit per catalog action** (or per clearly documented alias group), so ownership and review boundaries are obvious.
- **FR-006**: If a **catalog-supported** action fires and **no** default handler is registered for it, the system **MUST** surface a **defined failure** (see User Story 4) rather than completing silently.
- **FR-007**: The canonical list of **catalog-supported action names** remains the **single source of truth** in the specification library; handler coverage **must** align with that list for **shipped** product behavior.
- **FR-008**: Automated tests **MUST** cover: pre-execution emission for **every** catalog-supported action on the **button** path (full `JSON_RENDER_CATALOG_ACTION_NAMES` matrix, aligned with **SC-001**); cancellation preventing default execution; non-cancellation running the handler; missing-handler failure mode; subscriber error during pre-execution (aligned with **research.md** R6 and the pre-execution contract).

### Key Entities

- **Action activation**: A single user-driven trigger (for example one button press) carrying catalog action name, parameters, and contextual data (form, element reference, etc.).
- **Pre-execution notification**: The integrator-facing signal emitted before default handling, with cancellation affordance.
- **Default handler**: The library-provided implementation for a catalog action type, invoked only when the activation is not cancelled.
- **Handler registry**: The resolution mechanism mapping action types to default handler units without hard-coding the full list in the declarative renderer shell.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For a fixed matrix of **all** catalog-supported actions exercised via declarative buttons, **100%** of activations produce a pre-execution notification **before** any default handler runs.
- **SC-002**: With **no** integrator cancellation (including configurations where pre-execution is not subscribed), **100%** of activations invoke the default handler.
- **SC-003**: In controlled tests, when an integrator cancels **50%** of activations for a given action, **100%** of those cancelled activations **do not** invoke the default handler, and **100%** of non-cancelled activations **do** invoke it.
- **SC-004**: Adding a **new** catalog action (with a new handler unit and registry entry) **does not** require new **action-name-specific control-flow branches** in the declarative renderer shell (the shell stays a generic observe → cancel → dispatch pipeline).
- **SC-005**: When a catalog-supported action is intentionally left without a registered handler in a test harness, **100%** of activations surface the defined failure mode (no silent success).

## Assumptions

- **A-001**: “Cancellation” is a **synchronous** decision on the pre-execution path before default handlers start.
- **A-001b**: **Automatic default execution** is the norm; integrators **do not** need to “allow” or acknowledge each action for it to run. Only an **explicit** cancel on that activation blocks the default handler.
- **A-002**: **P1** scope is **button activation**; extending the identical flow to **link** (and similar) emissions is **recommended** for consistency and may land in the same delivery or a fast follow (**P2**).
- **A-003**: Existing **public** event shapes and **CHANGELOG** expectations for consumers are preserved or migrated with a documented transition path (exact migration is an implementation detail for the planning phase).
