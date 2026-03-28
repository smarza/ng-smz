# Feature Specification: Strong typing for UI specification element types

**Feature Branch**: `233-ui-spec-strong-typing`  
**Created**: 2026-03-28  
**Status**: Draft  
**Input**: User description: "O método createElement em json-render-element-builder recebe type como string (tipagem fraca que pode gerar specs inválidos pelos builders). Revisar todos os projetos que usam types do ui-spec e tipá-los. Levantamento no repositório, impactos da troca string→tipagem, e outros casos similares no contexto ui-spec."

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E where applicable, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## Problem statement *(context from repository survey)*

**Primary audience**: teams that maintain **@ngx-smz/ui-spec** and applications that author UI specifications in code—not end users of rendered screens.

Today, fluent builders accept an element **kind** as a free-form text value. The same conceptual identifier is also modeled as a plain text field on each element node in the specification document shape. That allows mistakes (wrong names, typos, or values outside the supported protocol) to slip through until runtime validation or rendering, which wastes time and weakens trust in generated specifications.

The workspace already defines a **canonical list of protocol element kinds** in **@ngx-smz/ui-spec-render** (used for validation and renderer dispatch). **@ngx-smz/ui-spec** document types and builders are not yet aligned with that canonical set at the type level, so authoring code does not get the same guarantees as the protocol documentation implies.

**Legacy `smz.*` wire types in @ngx-smz/ui-spec-host (survey)**: The host currently treats certain historical `smz.*` element type strings as supported alongside the json-render protocol kinds. That is **no longer desired**. The stack MUST align on a **single** interchange: the **raw json-render protocol** only, as documented for this workspace (e.g. `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and the canonical kind list). Host and catalog boundaries MUST NOT retain parallel acceptance of legacy `smz.*` types once this work is complete.

**Repository impact (survey)**:

- **@ngx-smz/ui-spec**: The public element factory and builders accept element kind as unconstrained text; each element node in the document model also uses plain text for `type`. This is the primary change surface for authoring-time safety.
- **Consumers**: the UI specification demo app (reference builders for login and API error layouts) and library unit tests that construct elements through the public API must be updated to use the stricter model once exposed.
- **@ngx-smz/ui-spec-render / @ngx-smz/ui-spec-host**: Protocol kind names and validation are already centralized in **@ngx-smz/ui-spec-render**; the host must **drop** legacy `smz.*` acceptance and validate only protocol kinds. Work MUST avoid divergent duplicate lists: the authoritative protocol kind set MUST have a single definition consumed by specification authoring types and by render/host validation.
- **Data loaded from outside the app** (e.g. JSON over the network): remains unstructured at compile time; runtime validation MUST reject non-protocol element kinds at the host boundary (including legacy `smz.*` strings), consistent with FR-007. Broader “compile-time” guarantees for deserialized payloads stay optional unless extended in planning.

**Related “stringly-typed” areas** (acknowledged; not required in this feature unless pulled into scope by planning):

- Element **props**, **watch**, and **on** maps use open-ended keys and values because they vary by component and binding style.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Safe authoring of element trees (Priority: P1)

As a developer building UI specifications with the fluent builder, I want element kinds to be constrained to the supported protocol set so that I cannot accidentally insert an unsupported or misspelled kind while writing or refactoring code.

**Why this priority**: Prevents the most common class of invalid specs at the source and matches the protocol the renderer already implements.

**Independent Test**: In a consumer project that uses the updated API, attempting to pass a value outside the allowed set fails during development before execution, and valid kinds still produce documents that validate and render as today.

**Acceptance Scenarios**:

1. **Given** a project using the specification builder, **When** the developer specifies an element kind that belongs to the canonical protocol, **Then** the builder accepts it and the resulting document structure is unchanged from today for equivalent inputs.
2. **Given** the same project, **When** the developer specifies a kind that is not part of the canonical protocol (e.g. typo or invented name), **Then** authoring fails during development before execution, with a clear indication of the mistake.

---

### User Story 2 - One protocol, no drift (Priority: P2)

As a maintainer of the SMZ stack, I want the list of allowed element kinds for specification authoring to stay aligned with the list used by validation and rendering so that documentation, types, and runtime behavior never disagree.

**Why this priority**: Duplicated lists inevitably drift and cause surprise failures in production.

**Independent Test**: A change that adds or renames a protocol kind is reflected in authoring types and in validation/render behavior from a single definition (or an auditable generation step), verified by review or automated check.

**Acceptance Scenarios**:

1. **Given** a new protocol kind is added to the canonical set, **When** the change is merged, **Then** builders and document typings expose that kind without a separate manual copy-paste list in **@ngx-smz/ui-spec** that could fall out of date.

---

### User Story 3 - Consumers keep working (Priority: P2)

As a consumer of **@ngx-smz/ui-spec** (demos, internal tests), I want migration from unconstrained text to constrained kinds to be straightforward so that existing valid screens require only mechanical updates, not redesign.

**Why this priority**: Reduces adoption cost and avoids blocking releases.

**Independent Test**: Reference builders and tests that only use valid protocol kinds compile and behave as before after updating to the new signatures or helpers.

**Acceptance Scenarios**:

1. **Given** demo code that builds a known-good screen with only protocol kinds, **When** it is updated to the new typing approach, **Then** builds succeed and the rendered result matches the prior behavior.

---

### User Story 4 - Protocol-only host (Priority: P2)

As an integrator using **@ngx-smz/ui-spec-host**, I want the host to accept only json-render protocol element kinds so that documents are not silently treated as valid when they use obsolete `smz.*` wire types that the product no longer supports.

**Why this priority**: Aligns runtime behavior with the documented protocol and removes a second, undocumented dialect at the boundary.

**Independent Test**: A specification whose elements use only protocol kinds behaves as today; a specification that still uses `smz.*` type strings is rejected (or fails validation) at the host according to FR-007, with migration guidance from FR-006.

**Acceptance Scenarios**:

1. **Given** a document using only canonical protocol `type` values, **When** it is passed through the host catalog check, **Then** it is treated as supported when those kinds are in the protocol list.
2. **Given** a document that uses legacy `smz.*` element types, **When** it is passed through the same host boundary, **Then** it is not accepted as valid UI-render input (no silent compatibility path for those types).

---

### Edge Cases

- Documents or fragments deserialized from external JSON may still contain unknown type strings; static typing alone does not prove payloads correct—runtime validation at the host MUST still enforce the protocol-only rule (FR-007).
- Callers with persisted assets that still use `smz.*` must migrate element `type` values to protocol kinds before expecting host render; automatic conversion is not assumed in this specification (may be a separate tool or one-time migration in planning).
- If the protocol gains optional or experimental kinds, the contract MUST clarify whether they are included in the authoring union at the same time they become supported for rendering.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Authoring APIs that create elements (including the fluent element factory and the element builder entry points) MUST only accept element kinds that correspond to the **canonical json-render protocol** supported by this workspace for new specifications.
- **FR-002**: The document shape used for elements in **@ngx-smz/ui-spec** MUST represent element `type` using the same canonical kind model as FR-001 for code-authored trees, so that materialized nodes are consistent with builder input.
- **FR-003**: The workspace MUST NOT maintain two unrelated sources of truth for protocol element kind names; **@ngx-smz/ui-spec** MUST consume or derive its authoring types from the same canonical definition used by **@ngx-smz/ui-spec-render** (and **@ngx-smz/ui-spec-host** after removal of legacy acceptance), or an equivalent single-generated source, without unverified duplication.
- **FR-004**: All in-repo TypeScript call sites that construct elements via the public builder API MUST be updated so that they compile against the stricter model; any remaining string-based construction MUST be limited to explicitly supported interop cases (e.g. tests of invalid input or deserialization) and documented.
- **FR-005**: Runtime validation of specifications loaded from external data MUST enforce the same protocol-only element kinds as authoring APIs; validation MUST NOT treat legacy `smz.*` types as supported at the host boundary.
- **FR-006**: Public API and migration notes MUST explain how consumers replace unconstrained strings with the canonical kind model, how to migrate any persisted content off `smz.*` types, and how external payloads are rejected when they are not protocol-conformant.
- **FR-007**: **@ngx-smz/ui-spec-host** (and any exported “supported kind” or catalog guard used for UI render) MUST recognize only json-render protocol element kinds for element `type` (per workspace documentation); legacy `smz.*` wire types MUST NOT be accepted as valid supported kinds. Any constants, sets, or helpers used only for legacy compatibility MUST be removed or reduced to tests/migration tooling outside the supported host path, as agreed in planning.

### Key Entities

- **Protocol element kind**: The name of a supported json-render element in the SMZ stack (e.g. page, layout, form controls), as defined by the single canonical list shared with validation and rendering.
- **Element node**: One entry in the flat `elements` map, including its kind, optional props, child references, visibility, repeat configuration, and event wiring.
- **Authoring surface**: TypeScript APIs and types used by developers to build specifications in code (as opposed to raw JSON loaded at runtime).

## Out of scope *(for this specification)*

- Enumerating every possible **prop** key or **event** name with static types (large surface, component-specific).
- Building a standalone migration utility for external repositories’ stored JSON (FR-006 may document manual steps; a dedicated tool is optional follow-up unless planning pulls it in).
- Automatic bulk rewrite of stored JSON assets outside this repository without integrator review.

## Assumptions

- The canonical protocol kind list in **@ngx-smz/ui-spec-render** is the intended long-term source of truth for “which strings are valid element kinds” for new work.
- In-repo demos and tests do not rely on rendering documents that use `smz.*` element types; any such usage found during implementation must be migrated to protocol kinds.
- Consumers that intentionally construct invalid trees for tests will use patterns still allowed by the stricter API (e.g. test helpers or controlled casts) as decided during planning.
- Demos and tests identified in the repository survey remain representative validation targets unless a plan narrows the list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For in-repo authoring code covered by the migration, invalid element kinds that previously could only be caught later are rejected during development before execution, measured by the inability to assign a non-protocol kind through the primary builder API without an explicit escape hatch.
- **SC-002**: After the change, there is a single auditable link between the protocol kind list used for rendering/validation and the kind model used in **@ngx-smz/ui-spec** authoring types (no silent second list).
- **SC-003**: Existing demo and library test scenarios that use only valid protocol kinds continue to produce equivalent functional outcomes (same visible structure and behavior) after migration, verified by build success and existing or updated automated checks where available.
- **SC-004**: Maintainer effort to add or rename a protocol kind in the future is not doubled (no mandatory parallel edit in a disconnected string list in **@ngx-smz/ui-spec**), verified by process or tooling agreed in planning.
- **SC-005**: **@ngx-smz/ui-spec-host** no longer lists or accepts legacy `smz.*` element types as supported UI-render kinds; behavior and documentation match “protocol only,” verified by removal of legacy branches from the supported-kind path and by tests or checks agreed in planning.
