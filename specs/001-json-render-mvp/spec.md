# Feature Specification: Declarative login screen (JSON render MVP)

**Feature Branch**: `001-json-render-mvp`  
**Created**: 2026-03-24  
**Status**: Draft  
**Input**: User description: "MVP for `@ngx-smz/json-render`: declarative JSON aligned with json-render concepts; render a functional login page through the shared SMZ UI layer; validate forms; emit structured actions to the host; single package scope; login reference composition (page, centered container, card, heading, form, email/password/checkbox, submit, forgot link); supported validators required/email/minLength/maxLength; actions submit and navigate only; no OpenUI, no generic third-party schema, no real auth or SSR; invalid specs must fail clearly."

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, the new **`@ngx-smz/json-render`** package, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E where user-facing flows are validated, public API documentation, and **CHANGELOG.md** updates for user-visible library changes.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer renders login from a declarative document (Priority: P1)

As an application developer, I want to supply a single declarative screen specification (for the supported login composition) and host it in my application so that the login layout (page, centered container, card, title and subtitle, form fields, primary submit, and secondary “forgot password” link) appears without my hand-writing that screen’s structure.

**Why this priority**: This is the MVP’s proof of value: end-to-end declarative rendering for the reference login scenario.

**Independent Test**: Given a valid specification document for the login composition, embedding the renderer shows the expected structure and labels; removing or swapping the specification is possible without rewriting templates for that screen.

**Acceptance Scenarios**:

1. **Given** a valid declarative specification for the login scenario, **When** the host renders it, **Then** the user sees a centered card with heading (title and optional subtitle), email field, password field, “remember me” checkbox, primary sign-in control, and a visible “forgot password” (or equivalent) secondary affordance.
2. **Given** the same specification, **When** the developer updates copy such as titles or labels via the document, **Then** those texts update in the rendered screen without code changes to the host layout.

---

### User Story 2 - End user completes the form and the host receives structured outcomes (Priority: P1)

As an end user, I want to enter email and password, optionally use “remember me,” submit the form, or use the secondary link so that my application can react using clear, structured signals—not hidden side effects inside the renderer.

**Why this priority**: The MVP must validate declarative UI plus real interaction, validation, and host-visible outcomes.

**Independent Test**: Interactions produce structured outcomes the host can log or handle in tests without the renderer performing authentication or navigation by itself.

**Acceptance Scenarios**:

1. **Given** the rendered login screen, **When** the user enters values and activates the primary submit control, **Then** the host receives a structured submit outcome that includes form identity, field values, and whether the form satisfied the declared validation rules at submit time, along with basic interaction state needed to interpret the submission (e.g. whether the user changed inputs).
2. **Given** the rendered login screen, **When** the user activates the secondary navigation affordance, **Then** the host receives a structured navigation intent with the destination declared in the specification, and the renderer does not perform navigation or authentication on its own.
3. **Given** field-level rules declared for email and password (required; email format for email), **When** the user attempts submit with invalid or empty values, **Then** validation feedback is visible in line with the product’s minimal UX expectations for the MVP, and submit outcomes reflect invalid state when applicable.

---

### User Story 3 - Developers get predictable failures for bad specifications (Priority: P2)

As a developer integrating the renderer, I want invalid or incomplete specifications to fail in a clear, diagnosable way so that I can correct the document without guessing.

**Why this priority**: A declarative system is only maintainable if bad inputs surface as actionable errors.

**Independent Test**: Representative invalid documents (missing root, duplicate identifiers, unknown node kinds, missing required properties, submit pointing to a non-existent form) each produce a distinct failure mode that a developer can trace to the specification.

**Acceptance Scenarios**:

1. **Given** a specification that violates structural or semantic rules defined for the MVP, **When** the host attempts to render, **Then** the integration fails with an outcome that identifies the problem class (not a silent blank screen).
2. **Given** a submit action that references a form identifier that does not exist in the specification, **When** rendering or interaction occurs, **Then** the failure is explicit and aligned with the agreed error behavior for the MVP.

---

### Edge Cases

- **Malformed or non-object root**: Rendering must not proceed as if successful; the developer receives a clear failure.
- **Duplicate node identifiers**: The specification must be rejected or failed according to the uniqueness rule.
- **Unknown or unsupported node kinds**: Must be rejected with a clear failure (no partial silent fallback).
- **Missing required properties** (e.g. field name, action on buttons/links): Must surface as validation failures with enough context to fix the document.
- **Empty or whitespace-only inputs**: Behavior follows declared validators; required fields block valid submit outcomes as defined.
- **Very long input values**: Handled according to declared min/max length rules when present; otherwise follows normal field behavior without crashing the renderer.
- **Host responsibility**: The renderer does not call remote APIs, perform real authentication, or navigate automatically; the host must tolerate receiving navigation or submit intents without implementing them during tests.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST provide a way for a host application to render a **login reference screen** entirely from a **declarative specification document** that conforms to the **SMZ schema for this MVP**, without relying on a separate universal third-party schema or OpenUI importers.
- **FR-002**: The declarative model MUST represent the screen as a tree of **nodes**, each with a stable identifier, a **type** chosen from the MVP catalog, optional properties, and optional child nodes where composition is allowed.
- **FR-003**: The MVP catalog MUST include, at minimum, node kinds for: page; centered container; stack; card; heading; text; form; email field; password field; checkbox field; primary button; text link—sufficient to compose the reference login layout.
- **FR-004**: Visual and behavioral realization MUST go through the **shared SMZ UI building blocks** (the same family of components used by the SMZ libraries); the renderer MUST NOT expose underlying third-party widget libraries as its public integration contract.
- **FR-005**: For each form in the specification, the implementation MUST create and bind **form state** that supports the MVP validation rules: **required**, **email**, **minLength**, and **maxLength**, applied according to declarations on fields.
- **FR-006**: For the reference login scenario, email MUST be required and email-shaped; password MUST be required; “remember me” MUST be optional with a declarable default.
- **FR-007**: User-facing actions in the MVP MUST be limited to **submit** (associated with a declared form) and **navigate** (declared target); the renderer MUST emit corresponding structured outcomes to the host and MUST NOT perform authentication, remote calls, session persistence, or automatic navigation by default.
- **FR-008**: Submit outcomes MUST include the target form identity, collected field values, whether validation passed, and the basic interaction flags needed to interpret the submission at the host.
- **FR-009**: Navigation outcomes MUST include the declared navigation target; the host decides whether and how to navigate.
- **FR-010**: Before rendering, the implementation MUST validate the specification for: presence of a root; unique node identifiers; known node kinds; required properties per kind; coherent actions (including submit referencing an existing form). Failures MUST be explicit and diagnosable.
- **FR-011**: The MVP MUST ship as **one deliverable package** for this capability (no mandatory split into multiple packages for consumers).
- **FR-012**: The following remain **out of scope** for this MVP: tables, dialogs, wizards, remote datasources, async option loading, complex conditional UI, advanced expressions, streaming or LLM integration, OpenUI import, visual schema builders, arbitrary extensible catalogs, server-side rendering of the renderer, automatic state persistence, real authentication, async validation, social login, MFA, captcha, registration, or real password recovery flows.

### Key Entities

- **Screen specification**: Versioned document containing a root node and defining the entire declarative screen for the MVP.
- **Node**: One UI element in the tree; has identifier, type, optional properties, optional children; subject to catalog and composition rules.
- **Form definition**: Declarative grouping of fields and submit affordances; referenced by identifier for submit actions.
- **Validation declaration**: Per-field rules (required, email, min/max length) attached to fields as supported by the MVP.
- **User outcome**: Structured submit or navigation signal emitted to the host, carrying payloads defined for the MVP (values, validity, navigation target).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A developer can integrate the reference login screen using only the declarative document and host wiring (no hand-authored layout for that screen), and complete a first successful render in one working session when following project documentation.
- **SC-002**: In usability testing or structured walkthroughs, **at least 90%** of participants asked to complete the login task (valid email format, password, submit) succeed on the **first attempt** without assistance unrelated to credentials.
- **SC-003**: **100%** of categorized invalid specification samples prepared for release testing (duplicate ids, unknown type, missing required prop, bad submit target) produce a **documented, non-silent failure** observable in development or test runs.
- **SC-004**: For valid specifications, **100%** of primary submit and secondary navigation attempts in controlled acceptance checks emit exactly one corresponding structured outcome to the host (no duplicate or dropped events in the happy path).
- **SC-005**: Stakeholder review confirms the MVP does **not** claim support for any item listed as out of scope in **FR-012** (scope boundary check).

### Assumptions

- “Shared SMZ UI building blocks” refers to the same conceptual layer as the SMZ component libraries used across this workspace; exact module names belong to planning.
- The reference login composition and JSON shape are as described in the source product brief; minor ordering of fields is acceptable if user-visible parity remains.
- First-session integration time in **SC-001** assumes familiarity with SMZ applications and access to documented examples.
