# Feature Specification: Catalog, registry and handlers (json-render product completeness)

**Feature Branch**: `236-catalog-registry-handlers`  
**Created**: 2026-03-29  
**Status**: Draft  
**Input**: User description: Product vision and backlog for a complete json-render–aligned SMZ stack: versioned catalog of UI kinds and named actions, validation of specs before render, rich host events (action name, parameters, form context), application-level registry mapping action names to handlers (including preference for domain commands over direct network calls from specs where a store already exists), security policies for untrusted specs, documentation, isolated demos, and end-to-end tests per surface. Source: `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md`.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules (Principle III), **honest static contracts** without unsafe assertions or unnecessary `unknown` on known shapes (Principle XII), **@ngx-smz/ui-spec** MUST NOT reference other workspace libraries (Principle XIII), **Vitest** for unit tests, **Playwright** for E2E, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Validate specs against a single source of truth (Priority: P1)

Teams that author or generate declarative UI documents need those documents checked against a published catalog (allowed components, allowed action names, and valid parameters) so invalid combinations are caught before any screen is shown to end users.

**Why this priority**: Prevents broken or unsafe experiences in production and gives authors and automation (including AI-assisted authoring) a clear contract to follow.

**Independent Test**: Can be validated by submitting specs that are intentionally invalid (unknown action, wrong parameters) and confirming they are rejected with stable, understandable issues before rendering.

**Acceptance Scenarios**:

1. **Given** a catalog that lists allowed action names and parameter shapes, **When** a spec references an action name not in that catalog, **Then** validation fails with a clear issue that identifies the problem without rendering the UI.
2. **Given** a catalog schema for an action’s parameters, **When** a spec supplies parameters that do not satisfy that schema, **Then** validation fails with a clear issue pointing to the offending parameters.
3. **Given** a spec whose elements use only catalog-defined kinds and props, **When** validation runs, **Then** the spec passes validation for element shape and props (where the catalog defines them).

---

### User Story 2 - Named actions reach application behavior safely (Priority: P1)

Product and integration teams need user-driven events (such as button presses) to carry a stable action identity and parameters through to the host so the application can execute the right side effect (navigation, domain command, export, form submission context, and similar) according to product policy, including security rules for operations triggered from declarative documents.

**Why this priority**: This is the core product promise of “catalog + registry + handlers” for real applications.

**Independent Test**: Can be validated by exercising a minimal app wiring: a declarative action fires, the host exposes enough information for the registry to choose a handler, and the observable outcome matches the scenario (navigation destination, submitted values, dispatched domain command, or export).

**Acceptance Scenarios**:

1. **Given** a registered handler for a catalog-listed action name, **When** an end user triggers that action from the rendered UI, **Then** the application runs the registered behavior and the user-visible outcome matches the scenario (for example navigation occurs, or a form submission is delivered with the expected payload and validity information).
2. **Given** product policy that prefers domain commands for side effects when a shared application model exists, **When** authors follow that policy in examples and reference materials, **Then** documentation and demos reflect that preference as the default path for application teams.
3. **Given** a policy that limits which destinations or operations are allowed from declarative documents, **When** a spec attempts an operation outside that policy, **Then** the application refuses or safely no-ops according to documented rules rather than performing an unsafe action.

---

### User Story 3 - Observable proof for each surface (Priority: P2)

Quality and release stakeholders need each major integration surface (declarative UI kinds, each supported action type, and each family of handler behavior) demonstrated in isolation and covered by automated browser-level tests so regressions are caught in continuous integration.

**Why this priority**: Reduces integration risk and keeps documentation honest as the catalog evolves.

**Independent Test**: Can be validated by a matrix that lists each surface, its demo entry point, and a corresponding automated browser test that fails if the observable behavior regresses.

**Acceptance Scenarios**:

1. **Given** a new catalog action or handler family introduced for end users, **When** the change is merged, **Then** there is an isolated demo and a browser-level test that exercises the happy path for that surface.
2. **Given** the project’s continuous integration pipeline, **When** it runs, **Then** the relevant browser-level tests for declarative UI are executed and failures block merging.

---

### Edge Cases

- A spec references multiple actions on one screen (several buttons or forms): each action is validated independently; triggering one action does not silently change validation rules for another.
- A spec is edited or generated with parameters that omit required fields for an action: validation fails before render with an issue that distinguishes “unknown action” from “bad parameters.”
- Declarative documents are not fully trusted (for example from external partners): security policy (allowlists, method and destination rules, sensitive data handling) applies before side effects run.
- Form-related actions: the host exposes whether values are valid and what validation errors exist when that is relevant to the action, without forcing authors to duplicate that logic in unstructured fields.
- Ordering and timing: submit-type flows run only after applicable validation rules are satisfied, consistent with the product’s form interaction model.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST provide a **versioned catalog** that defines allowed UI component kinds (or equivalent building blocks), their permitted properties, and the set of **named actions** with parameter expectations for each action.
- **FR-002**: The product MUST **validate** declarative UI documents against the catalog so that documents that reference unknown kinds, unknown action names, or invalid action parameters are rejected **before** rendering, with issues that are actionable for authors and stable enough for tooling (including automation) to rely on.
- **FR-003**: The product MUST support **named actions with parameters** in declarative documents (not only fixed submit/navigate shapes), including rules for how actions compose with forms (for example which actions require a form identifier and what values are passed on trigger).
- **FR-004**: The product MUST emit **host-level events** rich enough for applications to route work without re-parsing the raw document at click time, including action identity, parameters, and form context (such as identifier, values, validity, and validation errors) when applicable.
- **FR-005**: The product MUST define an **application registry** pattern that maps action names to executable behavior, with a clear story for registering handlers, resolving destinations or operations safely, and handling errors surfaced to users or declarative state.
- **FR-006**: The product MUST document **security expectations** for declarative-driven side effects (for example allowlists and safe handling of destinations and operations) and apply them in reference handler behavior shipped or documented for integrators.
- **FR-007**: The product MUST document **side-effect policy** for applications: prefer domain-style commands for most application effects when a shared model exists, and reserve direct network-style actions from declarative documents for cases where that is explicitly appropriate.
- **FR-008**: The product MUST keep **state binding and submit behavior** coherent: clear rules for when state patches apply versus when only explicit submission sends data outward, including optional success synchronization where the product defines it.
- **FR-009**: The product MUST publish **documentation and minimal examples** (minimal catalog, minimal document, minimal handler wiring) aligned with the named-action model.
- **FR-010**: The product MUST maintain a **coverage matrix** tying each supported catalog action in the reference set, each major handler family, and priority UI kinds to **isolated demos** and **browser-level tests**, updated when those surfaces change.
- **FR-011**: The product’s reference catalog for version 1 MUST include, at minimum, the following action families with documented parameter expectations: domain dispatch, navigation, form submission, direct service call from declarative documents (secondary path), data export, state update, form validation, and chained submit where the product defines it; applications MAY extend the catalog with additional names when registered and validated.

### Key Entities

- **Catalog**: The contract that lists component kinds, action names, parameter schemas, and version identity; the single validity reference for authoring and automation.
- **Declarative UI document**: The instance document (screen definition) that composes elements and references actions by name with parameters.
- **Validation issue**: A structured finding when a document violates the catalog, suitable for display in tooling and CI.
- **Host event**: The runtime notification that carries action identity, parameters, and contextual information for the application.
- **Registry entry**: The application’s binding from an action name to executable behavior subject to security and product policy.
- **Demo surface**: An isolated demonstration path for one cohesive capability used for learning and regression testing.
- **Browser-level test**: An automated test that exercises observable behavior through the same paths a user would use.

## Assumptions

- **Breaking changes** to shapes are acceptable while the libraries are pre-release, provided contracts and migration notes are updated explicitly.
- **Canonical naming** for overlapping concepts (for example navigation destination field names and submit naming variants) is unified in the catalog documentation; where legacy names exist in examples, the catalog accepts **documented aliases** rather than leaving authors guessing.
- **Modal or drawer intent** for version 1 is primarily modeled through declarative state and visibility (unless a later release adds explicit open/close actions); advanced dialog product decisions remain aligned with the separate protocol coverage document.
- **Observability** (structured logging, metrics, feature flags) is in scope as product requirements where they affect operator visibility of validation failures and action execution rates; exact dashboards are out of scope for this specification.

## Out of scope

- Exhaustive coverage of every possible domain-specific action name (for example illustrative names in generic json-render samples): those are **application extensions** once registered in the app’s catalog.
- Implementation of a specific commercial analytics product; only declarative-friendly telemetry hooks where the product chooses to include them.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: **100%** of action names in the version-1 reference catalog that are marked as product-supported have at least one **documented example** and one **browser-level test** covering the primary success path before the feature is considered complete for that action.
- **SC-002**: **100%** of handler families called out for the product (for example navigation, domain dispatch, and direct service calls from declarative documents where supported) have an **isolated demo** and a **browser-level test** proving the observable side effect before the feature is considered complete for that family.
- **SC-003**: Invalid documents fail validation **before** any end-user rendering in **at least 95%** of injected negative cases in the validation test matrix (unknown action, bad parameters, unknown kind), with each failure producing an issue that names the problem class without crashing the authoring tool chain.
- **SC-004**: Authors and integrators can take a **new team member test**: follow published minimal examples and complete wiring of one new named action end-to-end (document + catalog + handler + demo) in **under four hours** assuming familiarity with the application stack but not with this feature’s internals.
- **SC-005**: Release readiness for this theme includes **documented security rules** for declarative-driven operations and evidence (tests or checklists) that reference handlers comply with allowlist and safe-operation expectations for the scenarios covered by demos.
