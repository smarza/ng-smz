# Feature Specification: Catalog, registry and handlers (json-render product completeness)

**Feature Branch**: `236-catalog-registry-handlers`  
**Created**: 2026-03-29  
**Status**: Draft — **target: produto final (não MVP)**  
**Input**: Concluir o produto json-render / SMZ descrito em **`projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md`** (catálogo, registry, handlers, validação, host, E2E) **e** em **`projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md`** (kinds do protocolo, `SmzControlType`, componentes `@ngx-smz/core`, layouts, paridade com exemplos genéricos em `json-render-documentation.md`). Os dois documentos juntos definem o âmbito; a implementação pode ser **faseada por tranches** (ver `plan.md` / `tasks.md`), mas o objetivo de negócio é **fechar o produto**, não um MVP limitado a validação + três handlers.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules (Principle III), **honest static contracts** without unsafe assertions or unnecessary `unknown` on known shapes (Principle XII), **@ngx-smz/ui-spec** MUST NOT reference other workspace libraries (Principle XIII), **Vitest** for unit tests, **Playwright** for E2E, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Validate specs against a single source of truth (Priority: P1)

Teams that author or generate declarative UI documents need those documents checked against a published catalog (allowed components, allowed action names, and valid parameters) so invalid combinations are caught before any screen is shown to end users.

**Why this priority**: Prevents broken or unsafe experiences in production and gives authors and automation (including AI-assisted authoring) a clear contract to follow.

**Independent Test**: Can be validated by submitting specs that are intentionally invalid (unknown action, wrong parameters, unknown element kind) and confirming they are rejected with stable, understandable issues before rendering.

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

### User Story 3 - Observable proof for each surface (Priority: P1)

Quality and release stakeholders need each major integration surface (declarative UI kinds, each supported action type, and each family of handler behavior) demonstrated in isolation and covered by automated browser-level tests so regressions are caught in continuous integration.

**Why this priority**: Reduces integration risk and keeps documentation honest as the catalog evolves; for **produto final**, esta matriz inclui **ações do §5.12.2** e **kinds/protocolo** priorizados no documento de lacunas.

**Independent Test**: Can be validated by a matrix that lists each surface, its demo entry point, and a corresponding automated browser test that fails if the observable behavior regresses.

**Acceptance Scenarios**:

1. **Given** a new catalog action or handler family introduced for end users, **When** the change is merged, **Then** there is an isolated demo and a browser-level test that exercises the happy path for that surface.
2. **Given** the project’s continuous integration pipeline, **When** it runs, **Then** the relevant browser-level tests for declarative UI are executed and failures block merging.

---

### User Story 4 - Protocol UI kinds and form parity (Priority: P1)

Teams need declarative specs to cover **form controls** and **UI surfaces** aligned with `@ngx-smz/core` / `SmzControlType` and with the **inventário de lacunas** (novos kinds ou `Input` + variantes documentadas), plus **layouts e componentes de dados** (ex.: tabela, árvore, diálogo, tabs, drawer) conforme priorização no documento de lacunas e mapeamento explícito tipo json-render genérico → kind SMZ (onde aplicável).

**Why this priority**: Without this axis, “produto final” remains incomplete even if actions and registry work — authors cannot express real SMZ / PrimeNG-backed screens declaratively.

**Independent Test**: For each **tranche** delivered, sample specs using only catalog-defined kinds render correctly, validate against the catalog, and have **demo + E2E** (or justified exception documented) for representative flows.

**Acceptance Scenarios**:

1. **Given** a prioritized kind or control variant from the gap analysis, **When** it is marked product-supported in the catalog, **Then** validation, renderer mapping to SMZ controls, and host behavior are defined and documented.
2. **Given** a generic json-render example type from `json-render-documentation.md`, **When** the product defines a mapping, **Then** either it maps to a supported SMZ kind/alias or validation fails with a **clear, stable** issue (no silent drop).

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
- **FR-002**: The product MUST **validate** declarative UI documents against the catalog so that documents that reference unknown kinds, unknown action names, or invalid action parameters are rejected **before** rendering, with issues that are actionable for authors and stable enough for tooling (including automation) to rely on. **Stability** is satisfied by **stable issue codes** in the validation library (aligned with Key Entities — Validation issue), not ad hoc strings alone.
- **FR-003**: The product MUST support **only** the **catalog named-action** wire shape in declarative documents: each action reference uses **`name`** (registered in the catalog) and **`params`** (validated per catalog entry), including **documented aliases** where the catalog defines them (for example `submitForm` / `submit_form`, `navigate` destination fields). There is **no** parallel legacy wire format (such as a discriminated `type: 'submit' | 'navigate'` without catalog names). Rules for how actions compose with forms (for example which actions require a form identifier and what values are passed on trigger) apply on top of that model. On screens with **multiple actions or multiple forms**, each action is validated **independently**; triggering one action does not change validation rules for another (see Edge Cases).
- **FR-004**: The product MUST emit **host-level events** rich enough for applications to route work without re-parsing the raw document at click time. At minimum each event carries: **action identity** (name), **parameters** (object), **form context** when applicable (identifier, values, validity, validation errors), and **optional metadata** the product defines for routing (for example source element id).
- **FR-005**: The product MUST define an **application registry** pattern that maps action names to executable behavior, with a clear story for registering handlers, resolving destinations or operations safely, and **surfacing outcomes**: on failure or partial success, behavior MUST be defined as **user-visible feedback**, **safe no-op**, and/or **updates to declarative/host state** as documented per action (not only an internal “error handled” without integrator-visible rules).
- **FR-006**: The product MUST document **security expectations** for declarative-driven side effects and apply them in reference handler behavior shipped or documented for integrators. Documentation MUST cover, where applicable: **HTTP method allowlists**, **URL/destination allowlists** for navigation and outbound calls, **handling of sensitive fields** in logs and payloads, and **mitigation of unsafe outbound targets** (for example **SSRF** resistance via host-controlled allowlists for `apiCall` and similar reference handlers).
- **FR-007**: The product MUST document **side-effect policy** for applications: prefer domain-style commands for most application effects when a shared model exists, and reserve direct network-style actions from declarative documents for cases where that is explicitly appropriate.
- **FR-008**: The product MUST keep **state binding and submit behavior** coherent: clear rules for when state patches apply versus when only explicit submission sends data outward, including optional success synchronization where the product defines it.
- **FR-009**: The product MUST publish **documentation and minimal examples** (minimal catalog, minimal document, minimal handler wiring) aligned with the named-action model.
- **FR-010**: The product MUST maintain a **coverage matrix** tying each supported catalog action in the reference set, each major handler family, and priority UI kinds to **isolated demos** and **browser-level tests**, updated when those surfaces change. The **authoritative matrix** lives in `catalog-registry-handler-product.md` (§8.2 and related); **ownership**: changes that introduce or retire a reference action, handler family, or priority kind **MUST** update the matrix in the same merge train as the code or documentation change. **Scope**: the matrix lists **reference** and **product-supported** surfaces; **domain-specific** illustrative action names (Out of scope) are not required to have matrix rows.
- **FR-011**: The product’s reference catalog for version 1 MUST include, at minimum, the following **action families** (capability groupings) with documented parameter expectations: domain dispatch, navigation, form submission, direct service call from declarative documents (secondary path), data export, state update, form validation, and chained submit where the product defines it. Applications MAY extend the catalog with additional names when **registered in the application** and **validated** against the app’s catalog schema; such extensions MUST be documented in application developer materials (not necessarily in the shipped reference matrix). **FR-012** names the concrete **core action names** (§5.12.2) that implement these families for the **shipped reference catalog**—“families” and “core actions” are intentionally distinct: families describe capability; core actions are the canonical named entries.
- **FR-012**: The product MUST **implement end-to-end** (validação + eventos de host + registry/handlers de referência + demo + teste de browser, salvo exceção documentada) **todas as ações do núcleo §5.12.2** do documento de produto: `dispatch`, `navigate` (com alias `url`/`to` documentado), `submit_form`, `apiCall`, `export_data`, `setState`, `validateForm`, e alias `submitForm` / `submit_form` conforme decisão única no catálogo.
- **FR-013**: Where **`watch`**, **`validateForm` → `submitForm` chaining**, or **cascaded `setState`** are required by json-render semantics, the runtime (renderer + host + internal handlers or registry) MUST expose behavior consistent with `catalog-registry-handler-product.md` §5.12.5 and documented catalog semantics. **Spec-local summary** (detail remains in the product doc): **`watch`** drives reactive updates from field changes; **chaining** means `validateForm` outcomes gate a subsequent `submitForm` / `submit_form` when both apply; **cascaded `setState`** applies ordered state patches without conflicting ordering rules.
- **FR-014**: The product MUST expand **protocol element kinds and/or `Input` variants** so that **SmzControlType** and form patterns in `json-render-protocol-coverage-gap.md` §2 are covered according to the **approved tranche plan** (no remaining “em falta” for in-scope types at product completion).
- **FR-015**: The product MUST add **declarative kinds or thin wrappers** for **data and shell surfaces** prioritized in `json-render-protocol-coverage-gap.md` §3–§5 (e.g. table, tree, dialog, drawer, tabs, chart as prioritized — exact minimum set tracked in `tasks.md` tranches), each with catalog schema, renderer mapping via `@ngx-smz/core` components, and matrix coverage where product-supported.
- **FR-016**: The product MUST deliver **explicit mapping** (documentation + validator behavior) from **generic json-render example types** to SMZ kinds or controlled rejection, per `json-render-protocol-coverage-gap.md` §6.
- **FR-017**: Optional catalog actions **`log_event` / `analytics`** MUST either be implemented with the same demo/E2E bar as other reference actions or explicitly **excluded** in documentation with rationale (no ambiguous “maybe later” in the reference matrix).

### Key Entities

- **Catalog**: The contract that lists component kinds, action names, parameter schemas, and **version identity**. Version identity MUST be explicit for tooling: at minimum a stable **catalog id** (or product id) and a **version string** (for example semantic version or monotonic release label) that together identify the contract snapshot authors validate against.
- **Declarative UI document**: The instance document (screen definition) that composes elements and references actions by name with parameters.
- **Validation issue**: A structured finding when a document violates the catalog, suitable for display in tooling and CI. Each issue MUST include at minimum: a **stable issue code** (see library types and `tasks.md` T002), a **human-readable message**, and **location** in the document (path, element id, or equivalent pointer) so the finding is actionable without guesswork. **Normative detail for codes** is **FR-002**; this entity names the fields authors and tools consume.
- **Host event**: The runtime notification that carries action identity, parameters, and contextual information for the application.
- **Registry entry**: The application’s binding from an action name to executable behavior subject to security and product policy.
- **Demo surface**: An isolated demonstration path for one cohesive capability used for learning and regression testing.
- **Browser-level test**: An automated test that exercises observable behavior through the same paths a user would use.

## Assumptions

- **Breaking changes** to shapes are acceptable while the libraries are pre-release, provided contracts and migration notes are updated explicitly.
- **Canonical naming** for overlapping concepts (for example navigation destination field names and submit naming variants) is unified in the catalog documentation; **documented aliases** are part of the catalog contract (not compatibility with withdrawn shapes), so authors and tooling have a single coherent model.
- **Dialog / drawer / modal**: for **produto final**, o produto MUST escolher e documentar **Opção A** (só `setState` + visibilidade) **ou** **Opção B** (`open_dialog` / `close_dialog` e/ou kinds `Dialog`/`Drawer` no protocolo) conforme `catalog-registry-handler-product.md` §5.12.3 e `json-render-protocol-coverage-gap.md`; a decisão fecha o desenho antes de congelar a v1 do catálogo.
- **Observability**: For v1, **mandatory** deliverables are **documentation** of where validation failures and action execution surface (for example host callbacks, demo logging hooks, and what integrators can log) so operators are not blind to failures and spikes. **Out of scope** for this specification: shipping a full metrics stack, hosted dashboards, or a commercial analytics backend; **feature flags** and product analytics pipelines are likewise **out of scope** unless implemented as optional app concerns outside **@ngx-smz/ui-spec**. **Optional** in implementation: structured console or application logging in **demos** for validation/action paths when it helps local debugging—without requiring new workspace dependencies in **@ngx-smz/ui-spec** (Principle XIII).
- **Tranches**: full UI inventory in the gap document is large; **delivery order** is defined in `tasks.md` (forms → dados/layouts → mapeamento genérico), but the **definition of done** for this feature is **complete product** for the agreed tranches, not an MVP subset.

## Out of scope

- Exhaustive coverage of every possible **domain-specific** action name (for example illustrative names in generic json-render samples): those are **application extensions** once registered in the app’s catalog.
- Implementation of a specific commercial analytics backend; optional **`log_event`** is in scope only as a **declarative hook** if FR-017 selects implementation.
- **Módulos SMZ de nicho** listados em `json-render-protocol-coverage-gap.md` §3 (ex.: Excel dedicado, certos standalones) ficam fora **salvo** inclusão explícita numa tranche em `tasks.md`.
- **Full WCAG / accessibility conformance** as a standalone deliverable of this feature: keyboard and focus behavior follow **@ngx-smz/core** / PrimeNG defaults unless extended in product documentation; explicit accessibility acceptance criteria for declarative UI may be added in a future revision.

## Normative references, engineering constraints, and exclusions

- **Engineering alignment** (workspace packages, Vitest, Playwright, ESLint) is a **non-functional implementation constraint** for this repository. **Success criteria** (SC-001–SC-008) remain **outcome-based** (documentation, demos, browser-level tests) and do not restate framework names, so reviewers treat the alignment block as **binding for implementation** without conflicting with technology-agnostic acceptance wording.
- **`plan.md`**: Describes **where** work lands in the monorepo; **`spec.md`** and **product docs** linked by FR/SC define **what** must ship. If a discrepancy appears, **spec.md** and `catalog-registry-handler-product.md` / gap doc take precedence for scope until reconciled. **`catalog-registry-handler-product.md` §4 / §5.1** state the greenfield **action** wire (`name` + `params` only) versus interim code paths — must stay aligned with **FR-003**.
- **Contracts** (`specs/236-catalog-registry-handlers/contracts/`): **Normative** for wire-level and behavioral details that elaborate **FR-003**, **FR-004**, and **FR-005** (named actions, host events, registry). Where a contract detail conflicts with a **scope** statement in this spec, **this spec** wins; where it elaborates **interchange** without contradicting scope, **contracts** govern until merged into a single document.
- **Trusted vs untrusted specs**: The **application** is responsible for **trust boundaries** (for example only loading specs from trusted sources). This spec requires **validation before render** and **security policy before side effects** (Edge Cases, FR-002, FR-006); it does not mandate a particular **authentication** model for external partners.
- **Performance**: Validation MUST run **before** end-user rendering of invalid documents. **Numeric latency** targets for author feedback or CI runs are **not** specified for v1 beyond “standard interactive expectations” as in `plan.md`.
- **Internationalization**: Message catalogs, localized validation message text, and locale-specific **export_data** formats are **out of scope for v1** of this specification unless supplied by the host application; examples and reference tooling may use a **single default** developer language.
- **Author and CI recovery**: After a **validation failure**, the expected path is **edit the document and re-submit** (or re-run CI); no additional **recovery workflow** is specified beyond normal development iteration.
- **Dialog / drawer Option A vs B** (Assumptions): The decision is **closed for catalog v1 freeze** when the chosen option is **documented** in `catalog-registry-handler-product.md` and `json-render-protocol-coverage-gap.md`, **validator and catalog behavior** align with that choice, and the **coverage matrix** reflects the resulting modal/drawer story.
- **§5.12.2 core actions — reference handler vs runtime**: Per **SC-006**, each core action has a **reference handler in the demo** and/or **library/host/runtime behavior** documented such that integrators know whether registration is required; **combined demos** are allowed when documented; **browser-level tests** remain required per SC-006 except where a **documented exception** for purely internal runtime exists (same exception rules as **FR-010** / matrix).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: **100%** of action names in the version-1 **reference catalog** that are marked **product-supported** have at least one **documented example** and one **browser-level test** covering the primary success path before the feature is considered complete for that action. **Product-supported** means: the action appears in the shipped reference catalog for v1 as intended for end-user use and is **not** marked excluded or deferred in the coverage matrix (`catalog-registry-handler-product.md` §8.2). **Reference catalog** means the catalog artifact shipped with the product for integrators; it excludes ad hoc **application-only** extension names unless explicitly promoted to reference.
- **SC-002**: **100%** of **handler families** called out for the product have an **isolated demo** and a **browser-level test** proving the observable side effect before the feature is considered complete for that family. **Handler families called out** means the rows or groupings explicitly listed in the coverage matrix (for example HTTP, Router, NGXS/dispatch, export) in `catalog-registry-handler-product.md` §8.2, not every possible app-specific handler.
- **SC-003**: Invalid documents fail validation **before** any end-user rendering in **at least 95%** of injected negative cases in the validation test matrix (unknown action, bad parameters, unknown kind), with each failure producing an issue that names the problem class without crashing the authoring tool chain. The matrix MUST include **at least one** representative injected negative per problem class (unknown action name, invalid action parameters, unknown element kind); additional cases are added until the suite meets the 95% bar. The authoritative list of cases and counts lives with the Vitest validation suite (see `tasks.md` T007–T008).
- **SC-004**: Authors and integrators can take a **new team member test**: follow published minimal examples and complete wiring of one new named action end-to-end (document + catalog + handler + demo) in **under four hours** assuming familiarity with the application stack but not with this feature’s internals. **Reproducibility**: the walkthrough path, prerequisites (clone, install, run demo, toolchain versions as in repo docs), and definition of **complete wiring** are published in `quickstart.md` and/or `demo/ui-spec-demo/README.md` per `tasks.md` **T130**; reviewers measure wall-clock time on that path.
- **SC-005**: Release readiness for this theme includes **documented security rules** for declarative-driven operations and evidence that reference handlers comply with allowlist and safe-operation expectations for the scenarios covered by demos. **Minimum evidence** for the release gate: (1) written rules in product/integration docs covering allowlists and unsafe-operation refusal; (2) **either** automated tests **or** an explicit security review checklist signed for the demo scenarios, demonstrating refusal or no-op for out-of-policy operations where applicable.
- **SC-006**: **100%** of **§5.12.2 core actions** (`dispatch` through `submitForm` / `submit_form`) have a **reference handler or internal runtime**, a **dedicated demo** (or a documented combined demo), and a **browser-level test** before the product is considered complete.
- **SC-007**: For each **approved protocol/kind tranche** in `tasks.md`, **at least 90%** of tranche items have **example spec + validation + render**; any exception is listed in writing with rationale. **Denominator**: the **count of task lines** in that tranche’s section in `tasks.md` (each Txxx item is one unit). **Numerator**: items for which example spec, validation behavior, and render path exist per the task definition. **Operational rules** (what counts as done per `Txxx`, tranche scope) are in **`tasks.md`** section **“SC-007: Per-tranche completion (90% bar)”**.
- **SC-008**: **`json-render-protocol-coverage-gap.md`** is updated (checkboxes / tables) when **in-scope** gaps are closed in code, keeping the living backlog aligned with the repository. **Ownership**: the **PR that merges** a change closing an in-scope gap MUST update the gap doc **in the same PR or an immediate follow-up**; the **feature owner** (or delegate) ensures checkbox parity before release. **Process**: no separate role beyond normal code review—reviewers verify gap doc movement with substantive protocol/kind changes.
