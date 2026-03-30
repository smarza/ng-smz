# Catalog & registry requirements quality checklist: Catalog, registry and handlers (json-render product completeness)

**Purpose**: Unit tests for **requirements writing**—validate clarity, completeness, and consistency of the feature spec and aligned plan artifacts (not implementation behavior).  
**Created**: 2026-03-29  
**Updated**: 2026-03-30  
**Resolved**: 2026-03-30 — Requisitos atualizados em [spec.md](../spec.md): Key Entities (catálogo, validation issue), FR-002–FR-013, FR-010, FR-004, FR-006, FR-011, SC-001–SC-008, Assumptions (observabilidade), nova secção **Normative references, engineering constraints, and exclusions** (alinhamento engineering vs SC, FR-010 vs out of scope, contratos, i18n, performance, a11y, recuperação, diálogo A/B, §5.12.2 demo vs runtime).  
**Depth**: Standard (PR / spec review)  
**Feature**: [spec.md](../spec.md) · [plan.md](../plan.md)

**Defaults applied**: No additional user focus text was provided; emphasis is on catalog validation, named actions, registry/security policy, and demo/E2E traceability.

## Requirement completeness

- [x] CHK001 Are requirements explicit about what fields constitute **catalog version identity** (e.g. id + version string) versus leaving only the phrase “versioned catalog”? [Completeness, Spec §FR-001, Key Entities — Catalog]
- [x] CHK002 Are **application-extended action names** fully specified beyond “MAY extend”—e.g. requirements for registration, validation, and documentation when apps add names not in the reference set? [Completeness, Spec §FR-011, Out of scope]
- [x] CHK003 Does the spec require a **published definition** of the v1 **minimum action family** list (dispatch, navigate, submit, etc.) as machine- or human-readable requirements, not only an implicit list in supporting docs? [Completeness, Spec §FR-011]
- [x] CHK004 Are requirements present for **how the coverage matrix** (FR-010) is identified, owned, and kept current (e.g. single index, PR rule), or is that left as an implicit process? [Completeness, Spec §FR-010] [Gap]
- [x] CHK005 Are **observability** requirements (logging, metrics, feature flags) specified with enough precision to tell what is mandatory for v1 versus optional, given Assumptions partially defer dashboards? [Completeness, Spec Assumptions — **Observability** bullet; §FR-006 vs observability]

## Requirement clarity

- [x] CHK006 Is **“actionable”** validation issues (FR-002) defined with minimum fields (code, message, location) so “actionable” is not purely subjective? [Clarity, Spec §FR-002, Key Entities — Validation issue]
- [x] CHK007 Is **“stable enough for tooling”** (FR-002) tied to explicit **stable issue codes** or an equivalent requirement, or does it rely on reader interpretation? [Clarity, Spec §FR-002]
- [x] CHK008 Are **“rich enough”** host events (FR-004) decomposed into a minimum required payload checklist (identity, params, form context, optional metadata)? [Clarity, Spec §FR-004; Plan Summary]
- [x] CHK009 Is the **registry “clear story”** (FR-005) specified in terms of outcomes (registration, resolution, errors) without prescribing implementation, yet unambiguous for integrators? [Clarity, Spec §FR-005]
- [x] CHK010 Are **allowlist** and **safe-operation** expectations (FR-006, SC-005) tied to concrete requirement objects (e.g. which operation classes must be allowlisted), or only illustrated by examples? [Clarity, Spec §FR-006, SC-005]

## Requirement consistency

- [x] CHK011 Do **FR-007** (prefer domain commands) and **FR-005** (registry covers HTTP, navigation, domain commands) align without implying every app must implement all handler families? [Consistency, Spec §FR-005–FR-007]
- [x] CHK012 Do **FR-008** (state binding vs submit) and **Edge Cases** (ordering/timing for submit) use the same vocabulary for when validation must gate submission? [Consistency, Spec §FR-008, Edge Cases]
- [x] CHK013 Does **Engineering alignment** (workspace packages) conflict with **technology-agnostic** success criteria in any way that needs an explicit “alignment section is non-functional constraint” note? [Consistency, Spec Engineering alignment vs §Success Criteria]
- [x] CHK014 Are **Assumptions** (canonical naming aliases) consistent with **FR-011** (minimum families) so readers know where alias rules apply across navigation and submit naming? [Consistency, Spec Assumptions, §FR-011]

## Acceptance criteria quality

- [x] CHK015 Is **SC-003’s** “**95%** of injected negative cases” tied to a defined **population** of negative cases (matrix size, sampling), or is the denominator left implicit? [Measurability, Spec §SC-003 — includes minimum one case per problem class; Vitest suite is authoritative per **tasks.md** T007–T008]
- [x] CHK016 Is **SC-004** (“under **four hours**”) anchored to prerequisites, tooling, and what “complete wiring” includes so the metric is reproducible across reviewers? [Measurability, Spec §SC-004]
- [x] CHK017 Does **SC-001–SC-002** define what **“product-supported”** and **“handler families called out”** mean at spec level, or do those labels rely on external backlog judgment only? [Measurability, Spec §SC-001–SC-002] [Ambiguity]
- [x] CHK018 Is **SC-005** evidence (“tests or checklists”) explicit about **minimum acceptable** evidence types for release gate consistency? [Measurability, Spec §SC-005]

## Scenario coverage

- [x] CHK019 Are **primary** scenarios (invalid spec, valid spec, registered handler, policy refusal) each mapped from **User Stories** to **FR** IDs without orphan requirements? [Coverage, Spec User Scenarios & §Requirements]
- [x] CHK020 Are **alternate** paths (e.g. app-only catalog extensions, secondary direct-service-call path per FR-007) reflected in user stories or only in functional requirements? [Coverage, Spec §FR-007, §FR-011]
- [x] CHK021 Are **release / CI** expectations (browser-level tests block merge) stated as product requirements with enough ownership detail, or only as User Story 3 acceptance? [Coverage, Spec User Story 3, Plan Technical Context]

## Edge case coverage

- [x] CHK022 Are **multi-action / multi-form** edge cases reflected in **FR** text, or only in the Edge Cases narrative? [Coverage, Spec Edge Cases vs §FR-003–FR-004]
- [x] CHK023 Is the **untrusted declarative document** case (partners) fully covered by **security requirements** (FR-006) and **validation-before-render** (FR-002), or is a gap left for “trusted app vs untrusted spec” boundaries? [Edge case, Spec Edge Cases, §FR-002, §FR-006]
- [x] CHK024 Are **handler failure** and **partial success** outcomes (user-visible vs state) specified under FR-005, or only implied by “handling errors”? [Edge case, Spec §FR-005] [Gap]

## Non-functional requirements

- [x] CHK025 Are **security** expectations for declarative-driven operations specified with enough breadth (SSRF, method allowlists, sensitive params) for reviewers to assess completeness without reading external docs only? [NFR completeness, Spec §FR-006, SC-005]
- [x] CHK026 Are **accessibility** or **keyboard/focus** requirements for declarative actions called out where relevant, or intentionally excluded with rationale? [NFR, Gap vs product doc themes; Spec Out of scope]
- [x] CHK027 Is **performance** of validation (e.g. acceptable latency class for CI vs author feedback) specified as a requirement, or explicitly deferred? [NFR, Plan Technical Context “Performance Goals” vs Spec] [Gap]

## Dependencies & assumptions

- [x] CHK028 Is the **dependency** on the separate **protocol coverage / dialog** document explicit enough that scope boundaries won’t be disputed when modal behavior is needed? [Dependency, Spec Assumptions, Out of scope]
- [x] CHK029 Are **breaking-change** assumptions (pre-release) linked to **consumer communication** requirements (migration notes) with acceptance criteria, or only Assumptions text? [Assumption traceability, Spec Assumptions]
- [x] CHK030 Does the **plan** ([plan.md](../plan.md)) introduce **technical dependencies** (packages, workflows) that should be mirrored as **traceable constraints** in the spec, or is dual-maintenance acknowledged? [Dependency, Plan §Technical Context vs Spec]

## Ambiguities & conflicts

- [x] CHK031 Is the term **“reference catalog”** (SC-001) unambiguous versus **application-extended** catalogs in FR-011? [Ambiguity, Spec §FR-011, §SC-001]
- [x] CHK032 Could **FR-010** (matrix of demos/tests) conflict with **Out of scope** (domain-specific actions) without explicit rules for “priority UI kinds” coverage? [Conflict risk, Spec §FR-010, Out of scope]
- [x] CHK033 Are **open items** in companion research/plan (e.g. alias tables, optional telemetry actions) captured as spec **Assumptions** or **out of scope**, or do they risk silent scope creep? [Ambiguity, Plan Phase outputs; research.md referenced in AVAILABLE_DOCS]

## Protocol coverage & product completeness (FR-012–FR-017, US4, SC-006–SC-008)

- [x] CHK034 Are requirements for **§5.12.2 core action names** (including `navigate` aliases and `submitForm` / `submit_form`) stated as a **reviewable closed set** in the feature spec, or is completeness delegated solely to `catalog-registry-handler-product.md` §5.12.2 without a spec-level checklist? [Completeness, Spec §FR-012, SC-006]
- [x] CHK035 For **FR-013**, are **watch**, **validateForm → submitForm chaining**, and **cascaded setState** described with enough **spec-local** cues that reviewers can spot gaps, or is understanding fully delegated to `catalog-registry-handler-product.md` §5.12.5? [Clarity, Spec §FR-013]
- [x] CHK036 Is **“approved tranche plan”** for **FR-014** anchored in **spec-level** acceptance (what a tranche is, what “done” means per tranche), or only discoverable from `tasks.md` phases? [Traceability, Spec §FR-014, SC-007]
- [x] CHK037 Is the **minimum** set of **data and shell** declarative surfaces for **FR-015** **bounded or discoverable** from the spec alone, or only via cross-reference to `json-render-protocol-coverage-gap.md` §3–§5? [Completeness, Spec §FR-015]
- [x] CHK038 Are **generic json-render → SMZ** mapping outcomes **objectively verifiable** (map vs controlled rejection; no silent drop), per **FR-016**? [Measurability, Spec §FR-016]
- [x] CHK039 Is **FR-017** expressed so **optional** `log_event` / `analytics` has **no ambiguous third state** (either same demo/E2E bar as other reference actions or documented exclusion with rationale)? [Clarity, Spec §FR-017]
- [x] CHK040 Is **SC-007’s** **90%** threshold defined with an explicit **denominator** (e.g. tranche rows, gap-doc lines, task IDs) in the spec, or only implied by `tasks.md`? [Measurability, Spec §SC-007]
- [x] CHK041 Is **SC-008** (keeping `json-render-protocol-coverage-gap.md` aligned when in-scope gaps close) stated with **ownership** (who updates, when), or only as an outcome? [Completeness, Spec §SC-008] [Gap]
- [x] CHK042 Does the **Dialog / drawer Option A vs B** assumption include **measurable “decision complete”** criteria for **catalog v1 freeze**, beyond narrative in Assumptions? [Measurability, Spec Assumptions — Dialog / drawer]
- [x] CHK043 Are **User Story 4** requirements **consistent** with **SC-006–SC-008** on what “complete” means across **actions**, **kinds**, and **living gap doc**? [Consistency, Spec US4, SC-006–SC-008]

## Handlers, demos, and exception narratives

- [x] CHK044 Are **“reference handler”** versus **internal runtime** responsibilities for **§5.12.2** actions **unambiguous** in requirements so integrators know what must be app-registered vs shipped as runtime behavior? [Clarity, Spec §FR-005, §FR-012, SC-006]
- [x] CHK045 Are **documented exceptions** to **isolated demo + browser-level test** (where an action is purely internal) **consistent** between **FR-010** and **SC-006**? [Consistency, Spec §FR-010, SC-006]
- [x] CHK046 Are **multi-action** and **multi-form** composition rules **traced** from **Edge Cases** into **FR-003** with aligned vocabulary (independent validation per action)? [Consistency, Spec Edge Cases, §FR-003]

## Coverage gaps & cross-artifact traceability

- [x] CHK047 Are **locale / i18n** expectations for validation messages, **export_data** formats, or numeric displays **in scope, out of scope, or left unspecified**? [Gap]
- [x] CHK048 Are **post-failure recovery** expectations for authors or CI (e.g. after validation failure, re-submission workflow) **documented** or **explicitly excluded**? [Gap, Exception flow]
- [x] CHK049 Does **FR-011** (minimum action **families**) **align** with **FR-012** (§5.12.2 **core actions**) without **terminology drift** (“families” vs “core actions”) that could confuse acceptance? [Consistency, Spec §FR-011, §FR-012]
- [x] CHK050 Is the relationship of **`specs/236-catalog-registry-handlers/contracts/`** to the normative spec (binding vs informative guidance) **stated** for reviewers? [Traceability, Spec §FR-003–FR-005, contracts/] [Gap]

## SC-004 evidence (tasks.md **T130**)

Record after rehearsing the published walkthrough (minimal catalog + document + handler + demo for **one** new named action). Target: **under four hours** for someone familiar with the app stack but not with this feature’s internals ([spec.md §SC-004](../spec.md)).

**Nota**: Preencher a tabela quando **T130** estiver concluído (walkthrough publicado e ensaio cronometrado). A resolução do checklist em 2026-03-30 cobre os **requisitos** de SC-004; a **evidência** de tempo continua a ser um artefacto operacional.

| Field | Value |
|-------|--------|
| Walkthrough location(s) (paths or URLs) | |
| Rehearsal date | |
| Reviewer | |
| Wall-clock elapsed | |

## Notes

- Use this checklist when reviewing **spec.md** updates before **/speckit.tasks** or release planning.
- Items reference the **feature spec** unless noted as [plan.md].
- **2026-03-30**: Checklist items marked **resolved** against [spec.md](../spec.md) as documented in **Resolved** above; re-open individual items if `spec.md` is revised materially.
