# Catalog & registry requirements quality checklist: Catalog, registry and handlers (json-render product completeness)

**Purpose**: Unit tests for **requirements writing**—validate clarity, completeness, and consistency of the feature spec and aligned plan artifacts (not implementation behavior).  
**Created**: 2026-03-29  
**Depth**: Standard (PR / spec review)  
**Feature**: [spec.md](../spec.md) · [plan.md](../plan.md)

**Defaults applied**: No additional user focus text was provided; emphasis is on catalog validation, named actions, registry/security policy, and demo/E2E traceability.

## Requirement completeness

- [ ] CHK001 Are requirements explicit about what fields constitute **catalog version identity** (e.g. id + version string) versus leaving only the phrase “versioned catalog”? [Completeness, Spec §FR-001, Key Entities — Catalog]
- [ ] CHK002 Are **application-extended action names** fully specified beyond “MAY extend”—e.g. requirements for registration, validation, and documentation when apps add names not in the reference set? [Completeness, Spec §FR-011, Out of scope]
- [ ] CHK003 Does the spec require a **published definition** of the v1 **minimum action family** list (dispatch, navigate, submit, etc.) as machine- or human-readable requirements, not only an implicit list in supporting docs? [Completeness, Spec §FR-011]
- [ ] CHK004 Are requirements present for **how the coverage matrix** (FR-010) is identified, owned, and kept current (e.g. single index, PR rule), or is that left as an implicit process? [Completeness, Spec §FR-010] [Gap]
- [ ] CHK005 Are **observability** requirements (logging, metrics, feature flags) specified with enough precision to tell what is mandatory for v1 versus optional, given Assumptions partially defer dashboards? [Completeness, Spec Assumptions — **Observability** bullet; §FR-006 vs observability]

## Requirement clarity

- [ ] CHK006 Is **“actionable”** validation issues (FR-002) defined with minimum fields (code, message, location) so “actionable” is not purely subjective? [Clarity, Spec §FR-002, Key Entities — Validation issue]
- [ ] CHK007 Is **“stable enough for tooling”** (FR-002) tied to explicit **stable issue codes** or an equivalent requirement, or does it rely on reader interpretation? [Clarity, Spec §FR-002]
- [ ] CHK008 Are **“rich enough”** host events (FR-004) decomposed into a minimum required payload checklist (identity, params, form context, optional metadata)? [Clarity, Spec §FR-004; Plan Summary]
- [ ] CHK009 Is the **registry “clear story”** (FR-005) specified in terms of outcomes (registration, resolution, errors) without prescribing implementation, yet unambiguous for integrators? [Clarity, Spec §FR-005]
- [ ] CHK010 Are **allowlist** and **safe-operation** expectations (FR-006, SC-005) tied to concrete requirement objects (e.g. which operation classes must be allowlisted), or only illustrated by examples? [Clarity, Spec §FR-006, SC-005]

## Requirement consistency

- [ ] CHK011 Do **FR-007** (prefer domain commands) and **FR-005** (registry covers HTTP, navigation, domain commands) align without implying every app must implement all handler families? [Consistency, Spec §FR-005–FR-007]
- [ ] CHK012 Do **FR-008** (state binding vs submit) and **Edge Cases** (ordering/timing for submit) use the same vocabulary for when validation must gate submission? [Consistency, Spec §FR-008, Edge Cases]
- [ ] CHK013 Does **Engineering alignment** (workspace packages) conflict with **technology-agnostic** success criteria in any way that needs an explicit “alignment section is non-functional constraint” note? [Consistency, Spec Engineering alignment vs §Success Criteria]
- [ ] CHK014 Are **Assumptions** (canonical naming aliases) consistent with **FR-011** (minimum families) so readers know where alias rules apply across navigation and submit naming? [Consistency, Spec Assumptions, §FR-011]

## Acceptance criteria quality

- [ ] CHK015 Is **SC-003’s** “**95%** of injected negative cases” tied to a defined **population** of negative cases (matrix size, sampling), or is the denominator left implicit? [Measurability, Spec §SC-003 — includes minimum one case per problem class; Vitest suite is authoritative per **tasks.md** T007–T008]
- [ ] CHK016 Is **SC-004** (“under **four hours**”) anchored to prerequisites, tooling, and what “complete wiring” includes so the metric is reproducible across reviewers? [Measurability, Spec §SC-004]
- [ ] CHK017 Does **SC-001–SC-002** define what **“product-supported”** and **“handler families called out”** mean at spec level, or do those labels rely on external backlog judgment only? [Measurability, Spec §SC-001–SC-002] [Ambiguity]
- [ ] CHK018 Is **SC-005** evidence (“tests or checklists”) explicit about **minimum acceptable** evidence types for release gate consistency? [Measurability, Spec §SC-005]

## Scenario coverage

- [ ] CHK019 Are **primary** scenarios (invalid spec, valid spec, registered handler, policy refusal) each mapped from **User Stories** to **FR** IDs without orphan requirements? [Coverage, Spec User Scenarios & §Requirements]
- [ ] CHK020 Are **alternate** paths (e.g. app-only catalog extensions, secondary direct-service-call path per FR-007) reflected in user stories or only in functional requirements? [Coverage, Spec §FR-007, §FR-011]
- [ ] CHK021 Are **release / CI** expectations (browser-level tests block merge) stated as product requirements with enough ownership detail, or only as User Story 3 acceptance? [Coverage, Spec User Story 3, Plan Technical Context]

## Edge case coverage

- [ ] CHK022 Are **multi-action / multi-form** edge cases reflected in **FR** text, or only in the Edge Cases narrative? [Coverage, Spec Edge Cases vs §FR-003–FR-004]
- [ ] CHK023 Is the **untrusted declarative document** case (partners) fully covered by **security requirements** (FR-006) and **validation-before-render** (FR-002), or is a gap left for “trusted app vs untrusted spec” boundaries? [Edge case, Spec Edge Cases, §FR-002, §FR-006]
- [ ] CHK024 Are **handler failure** and **partial success** outcomes (user-visible vs state) specified under FR-005, or only implied by “handling errors”? [Edge case, Spec §FR-005] [Gap]

## Non-functional requirements

- [ ] CHK025 Are **security** expectations for declarative-driven operations specified with enough breadth (SSRF, method allowlists, sensitive params) for reviewers to assess completeness without reading external docs only? [NFR completeness, Spec §FR-006, SC-005]
- [ ] CHK026 Are **accessibility** or **keyboard/focus** requirements for declarative actions called out where relevant, or intentionally excluded with rationale? [NFR, Gap vs product doc themes; Spec Out of scope]
- [ ] CHK027 Is **performance** of validation (e.g. acceptable latency class for CI vs author feedback) specified as a requirement, or explicitly deferred? [NFR, Plan Technical Context “Performance Goals” vs Spec] [Gap]

## Dependencies & assumptions

- [ ] CHK028 Is the **dependency** on the separate **protocol coverage / dialog** document explicit enough that scope boundaries won’t be disputed when modal behavior is needed? [Dependency, Spec Assumptions, Out of scope]
- [ ] CHK029 Are **breaking-change** assumptions (pre-release) linked to **consumer communication** requirements (migration notes) with acceptance criteria, or only Assumptions text? [Assumption traceability, Spec Assumptions]
- [ ] CHK030 Does the **plan** ([plan.md](../plan.md)) introduce **technical dependencies** (packages, workflows) that should be mirrored as **traceable constraints** in the spec, or is dual-maintenance acknowledged? [Dependency, Plan §Technical Context vs Spec]

## Ambiguities & conflicts

- [ ] CHK031 Is the term **“reference catalog”** (SC-001) unambiguous versus **application-extended** catalogs in FR-011? [Ambiguity, Spec §FR-011, §SC-001]
- [ ] CHK032 Could **FR-010** (matrix of demos/tests) conflict with **Out of scope** (domain-specific actions) without explicit rules for “priority UI kinds” coverage? [Conflict risk, Spec §FR-010, Out of scope]
- [ ] CHK033 Are **open items** in companion research/plan (e.g. alias tables, optional telemetry actions) captured as spec **Assumptions** or **out of scope**, or do they risk silent scope creep? [Ambiguity, Plan Phase outputs; research.md referenced in AVAILABLE_DOCS]

## SC-004 evidence (tasks.md **T130**)

Record after rehearsing the published walkthrough (minimal catalog + document + handler + demo for **one** new named action). Target: **under four hours** for someone familiar with the app stack but not this feature’s internals ([spec.md §SC-004](../spec.md)).

| Field | Value |
|-------|--------|
| Walkthrough location(s) (paths or URLs) | |
| Rehearsal date | |
| Reviewer | |
| Wall-clock elapsed | |

## Notes

- Use this checklist when reviewing **spec.md** updates before **/speckit.tasks** or release planning.
- Items reference the **feature spec** unless noted as [plan.md].
