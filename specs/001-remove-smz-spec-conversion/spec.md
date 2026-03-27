# Feature Specification: Remove duplicate raw-to-renderer specification mapping

**Feature Branch**: `001-remove-smz-spec-conversion`  
**Created**: 2026-03-27  
**Status**: Draft  
**Input**: User description: "Precisamos remover a camada extra que converte raw spec para smz spec (convertValidatedUiSpecificationToSmzJsonRenderSpec no host). O mapNestedSpecificationNodeToSmzNode e todo o restante que faz essa conversão precisa ser eliminada. É muita complexidade extra sem necessidade, uma vez que ngx-smz-ui-spec-render precisa usar o raw spec. Exemplo: em smz-json-node-host, @case ('smz.form') precisa ser @case ('Form'). Em json-render-spec.types, SmzNodeType, SMZ_KNOWN_NODE_TYPES e outras abstrações customizadas precisam acabar." **Update (same branch)**: "Revisar todas as documentações escritas para as libs nos repositórios e corrigir qualquer menção do formato que estamos a remover. Para evitar confusões futuras, as documentações devem refletir completamente o que estamos a ajustar aqui."

## Clarifications

### Session 2026-03-27

- Q: When a node type is not implemented by the renderer at render time, what is the required product behavior (error vs. skip vs. placeholder)? → A: **Fail with a structured, observable error** (Option A). No success outcome that implies the full specification rendered correctly when an unsupported node type is hit; no silent skip or placeholder-only path as the chosen policy for this feature.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## User Scenarios & Testing *(mandatory)*

**Stakeholders**: Technical leads and library integrators who judge release risk, onboarding cost, and long-term maintenance—without needing to read implementation files.

### User Story 1 - Single specification path from validation to render (Priority: P1)

A library integrator supplies a **validated UI specification** (the same shape produced by validation and described by the workspace protocol). The host forwards that document to the renderer **without** an intermediate second representation that renames nodes or duplicates structure. Rendering behavior is driven directly from that document.

**Why this priority**: Eliminates redundant mapping, reduces defect surface, and keeps “what you validated” identical to “what you render.”

**Independent Test**: Given a validated specification document accepted by the host, the renderer can be exercised end-to-end with no separate conversion step; behavior matches the protocol’s element names and nesting.

**Acceptance Scenarios**:

1. **Given** a validated UI specification tree, **When** the host passes it to the renderer, **Then** the renderer consumes that tree without transforming it into a parallel “SMZ-shaped” node taxonomy first.
2. **Given** a specification node whose type matches a protocol element name (e.g. a form container), **When** the renderer dispatches by node type, **Then** dispatch uses the protocol’s canonical name for that element (not a secondary `smz.*` or library-prefixed alias).

---

### User Story 2 - Protocol-aligned naming everywhere (Priority: P2)

Authors and maintainers can rely on **one naming scheme**: the published protocol vocabulary for element types. Documentation, examples, and renderer branching all refer to the same labels (e.g. `Form` rather than a prefixed variant).

**Why this priority**: Removes cognitive load and prevents drift between docs and runtime behavior.

**Independent Test**: Cross-check protocol documentation (or the canonical protocol contract in the repo) against renderer dispatch and public types; names align without a translation table.

**Acceptance Scenarios**:

1. **Given** a protocol-defined element type string, **When** a consumer inspects renderer-facing types or template switches, **Then** they see that same string (or a direct derivation documented as equivalent), not a parallel enum of SMZ-specific aliases.
2. **Given** a new protocol element added in a future protocol revision, **When** integrators adopt it, **Then** they do not need to update a second parallel list of “known SMZ node types” unless the protocol itself introduces a new element.

---

### User Story 3 - Safe behavior for unknown or partial nodes (Priority: P3)

When a specification contains a node type that the renderer does not implement yet, or malformed fragments after validation boundaries, the system fails in a **predictable, observable** way. For **unimplemented node types at render time**, the chosen policy is a **structured failure** (see **Clarifications**), not silent skip or a misleading “success” UI.

**Why this priority**: Removing a mapping layer must not hide errors that used to surface during conversion.

**Independent Test**: Feed controlled invalid or unknown-type nodes through the pipeline and assert documented behavior.

**Acceptance Scenarios**:

1. **Given** a node type not supported by the renderer when render runs, **When** that node is reached, **Then** the pipeline produces a **structured, observable error** (host-visible where the host exposes outcomes), and does **not** report success as if the full specification rendered correctly.

---

### User Story 4 - Documentation matches the single-path story (Priority: P2)

Maintainers, integrators, and contributors reading **any** published or workspace-facing documentation for the affected libraries find **one** consistent story: the **validated canonical protocol** (raw spec) flows to render **without** a separate “SMZ interchange” or `smz.*` node vocabulary as a required step. Outdated phrases that describe the removed intermediate format, second on-disk shapes, or SMZ-only type catalogs are **corrected or removed** so future readers are not misled.

**Why this priority**: Code and docs must not contradict each other; stale docs cause repeated mistakes and bad authoring patterns.

**Independent Test**: A documentation audit checklist is completed for each agreed documentation surface (see **FR-013**); spot checks show no remaining primary narrative that instructs authors to depend on the removed conversion layer or SMZ-prefixed element types where the protocol uses canonical names.

**Acceptance Scenarios**:

1. **Given** package README files, `docs/` markdown under library projects, and JSDoc on **public** APIs that described the old pipeline, **When** the feature is done, **Then** they describe the validated protocol → renderer path (and migration from old exports where applicable), not the removed format as current truth.
2. **Given** workspace materials (e.g. feature specs, contracts, Cursor skills) that referenced internal `SmzJsonRenderSpec` or SMZ-only interchange as the normative authoring story, **When** reviewed, **Then** they are updated or explicitly marked historical so the canonical protocol doc remains the single vocabulary reference.

---

### Edge Cases

- Specifications that previously relied on implicit renaming during conversion must still render correctly once the host passes the raw validated tree (regression parity).
- Nested children and repeated elements must preserve order and parent/child relationships without an intermediate copy step.
- Public API consumers that imported SMZ-specific node type enums or constants need a **documented migration**: use protocol-level names or shared protocol types instead.
- **Canonical flat documents** (`root` + `elements` map): the stack may still need a **structural** step (flat → nested tree) for rendering, but that step MUST NOT rename protocol element types to `smz.*` or introduce a parallel `SmzNode` taxonomy when the protocol already defines names such as `Form`.
- **Bindings and state**: behavior for `state`, actions, and bindings must remain correct after the mapper is removed (no loss of wiring that previously depended on converted nodes).
- **Dev/import bridges**: any path that today accepts json-render.dev or dual-shape input and funnels through the same `smz` conversion must be updated or retired so there is no hidden second pipeline.
- **Documentation drift**: a mention of “SMZ spec” or “convert to SmzJsonRenderSpec” in a **comment** or **example** that is not updated is as harmful as a stale README—audit includes examples, diagrams, and migration sidebars.
- **Unsupported node type at render**: must surface as **structured failure** per clarification session—not silent omission or placeholder-as-success without a failed outcome.

### Surfaces to align (workspace inventory)

The following areas are **in scope** for planning and acceptance unless explicitly deferred; they were identified by tracing the current conversion and type surface:

| Area | Why it matters |
|------|----------------|
| Host renderer entry | Stops calling a “validated → SMZ nested spec” helper; passes the validated document (or a protocol-only normalized form) straight into the render package. |
| `normalizeSmzJsonRenderSpecInput` (or successor) | Today centralizes flat/nested handling and reaches `mapNestedSpecificationNodeToSmzNode`; must become protocol-only or be inlined/replaced without `smz.*` typing. |
| `map-protocol-to-smz-tree` | Entire module purpose is SMZ shaping; eliminated or reduced to non-renaming helpers if any logic remains. |
| `validateSpec` / catalog checks | Uses “known SMZ node types” today; must validate against **protocol/catalog** identifiers instead of a duplicate `SmzNodeType` list. |
| `node-registry`, field node helpers | Dispatch and “is this a field?” logic must key off protocol types, not `SmzNodeType`. |
| Node host template (`@switch` / `@case`) | Every branch must use protocol element names (e.g. `Form`), not `smz.form`. |
| Host `supported-ui-render-kinds` (and similar) | Must not depend on `isSmzNodeType` from the render package for catalog membership. |
| **Public API** (`@ngx-smz/ui-spec-host`, `@ngx-smz/ui-spec-render`) | Remove or replace exports: `convertValidatedUiSpecificationToSmzJsonRenderSpec`, `SmzNodeType`, `SMZ_KNOWN_NODE_TYPES`, `isSmzNodeType`, `normalizeSmzJsonRenderSpecInput` — with migration notes. |
| Types `SmzJsonRenderSpec` / `SmzNode` | Either renamed to protocol-neutral names or replaced by protocol tree types so the public story is “protocol spec,” not “SMZ spec.” |
| Tests and integration specs | Unit tests tied to conversion; host integration tests that build `smzSpec` via the converter; must be updated to the new contract. |
| Workspace docs and older specs | References to “internal `SmzJsonRenderSpec`” and MVP `SmzNodeType` contracts must be updated so documentation matches the single-shape story. |
| **Library package documentation** (`README`, `projects/*/docs/**/*.md`, normative `json-render-documentation.md`) | Must be **audited end-to-end**: any description of a **required** conversion from validated protocol to an SMZ-prefixed or SMZ-only tree, or of `smz.*` **element types** as the author-facing interchange, must be **replaced** with the single-path and protocol vocabulary story (**FR-013**). |
| **Public JSDoc** on exported symbols | Must not document removed exports or the old pipeline as the supported integration path; must point to protocol types and migration notes where breaking. |
| **Cursor skills / `.cursor`** (e.g. spec-generation, builder-code) | Must instruct agents and humans using the **same** canonical protocol and vocabulary as runtime—no parallel “SMZ json-render spec” authoring rules that conflict with this feature. |
| Layout and style mapping (`layout-host-classes.ts` and similar) | **Explicitly retained.** These map **raw protocol `props`** (including layout and styling as described in `json-render-documentation.md`) to concrete presentation needs (e.g. Tailwind classes). This is **not** the same concern as removing the intermediate **node-type** conversion (`smz.form` → …); it is expected presentation logic. |

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The host MUST pass the **validated UI specification** document (post-validation) to the renderer as the **sole** structural input for building the UI tree—no mandatory intermediate conversion to a parallel “SMZ JSON render” representation.
- **FR-002**: All mapping functions whose sole purpose is translating validated specification nodes into SMZ-prefixed or SMZ-specific node shapes (including nested mapping helpers) MUST be removed from the supported render path so they are not required for normal operation.
- **FR-003**: The renderer MUST branch on **protocol element type names** (canonical strings from the workspace UI specification / json-render protocol), not on secondary aliases such as `smz.<name>` when the protocol uses `Name` (e.g. `Form`).
- **FR-004**: Renderer-facing type helpers that duplicate the protocol’s element inventory (e.g. custom “known node types” lists parallel to the protocol) MUST be eliminated in favor of protocol-aligned identifiers or generated protocol contracts, unless a small unavoidable runtime guard remains (documented in assumptions).
- **FR-005**: After the change, **library consumers** MUST have a clear story: either the public API exposes protocol-aligned types only, or a short migration note lists removed exports and replacements.
- **FR-006**: Automated tests and at least one consumer demo MUST still demonstrate a full render path for representative screens (forms, layout, lists) without the removed conversion layer.
- **FR-007**: **Validation** MUST classify element `type` values using the **same protocol/catalog source of truth** used for rendering, not a renderer-local duplicate union (`SmzNodeType` / `SMZ_KNOWN_NODE_TYPES`).
- **FR-008**: Any **structural** normalization that remains (e.g. flat `elements` + `root` → tree) MUST preserve protocol type strings and MUST NOT be a second catalog that rewrites names to `smz.*`.
- **FR-009**: **Host-side** helpers that decide whether an element kind is supported for UI render MUST align with the protocol catalog without depending on removed `isSmzNodeType` exports, unless replaced by an equivalent protocol-level helper.
- **FR-010**: **Public exports** that exposed conversion or SMZ-only types MUST be removed, renamed, or replaced with protocol-aligned symbols, with **CHANGELOG** and migration notes listing each breaking change.
- **FR-011**: **Supported capability parity**: all element kinds and behaviors that the libraries supported **before** this change MUST remain supported **after** the change—the difference is that they are driven from the **raw / validated protocol spec** end-to-end, not from a second internal SMZ-shaped type line.
- **FR-012**: **Styling and layout in `props`**: per the json-render documentation, authors describe styling (and related layout intent) in **node `props`**. The renderer MAY continue to use dedicated helpers (e.g. centralized Tailwind class strings and mappers such as `layout-host-classes.ts`) to translate those **raw `props`** into the actual classes applied in the DOM. That layer is **presentation mapping**, not duplicate protocol taxonomy, and MUST remain available unless a future spec explicitly replaces it.
- **FR-013**: **Repository documentation audit**: All **user-facing** documentation for the affected published libraries (including but not limited to package READMEs, markdown under `projects/ngx-smz-ui-spec-render/docs/`, `projects/ngx-smz-ui-spec-host/` and related packages as touched by the change, and **public** JSDoc that describes integration) MUST be **reviewed and updated** so that:
  - **No** primary instruction remains that depends on the **removed** intermediate format or on `smz.*` **element type** strings as the authoring interchange when the protocol defines canonical names (e.g. `Form`).
  - **Normative** protocol content stays consistent with **`json-render-documentation.md`** (or is explicitly consolidated there) for vocabulary and document shape.
  - **Historical** content, if retained for traceability, MUST be labeled as superseded and MUST NOT read as the current integration path without a clear “legacy” disclaimer.
- **FR-014**: **Workspace developer artifacts** (specs under `specs/`, internal plan/research/contracts for this feature, and **Cursor skills** under `.cursor/skills/` that mention json-render / ui-spec) MUST be updated so they do not **contradict** the single-path pipeline or reinstate the removed format as recommended practice.
- **FR-015**: If render encounters a node type **not implemented** by the renderer, the system MUST **fail with a structured, observable error** (aligned with host outcome channels where applicable). **Silent skip** of the node or **placeholder-only** rendering **without** a failed outcome is **not** an acceptable substitute for this feature’s product behavior.

### Key Entities

- **Validated UI specification**: The structured document output of validation that describes pages, regions, and controls using protocol element types and properties.
- **Protocol element type**: The canonical name of a construct in the published UI specification protocol (e.g. names for layout, forms, actions).
- **Renderer dispatch**: The mechanism that selects a template or component implementation based on the element type string in each node.
- **Documentation corpus (feature scope)**: The set of markdown, README, and public JSDoc strings maintained for affected libraries plus agreed workspace specs/skills that describe how to author or integrate UI specifications.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For a benchmark suite of representative specifications (covering at least layout, form, and interactive controls), **100%** render without invoking a removed conversion entry point (verified by absence of the conversion API from the host’s hot path and by test coverage).
- **SC-002**: **Zero** documented duplicate “known types” lists maintained solely for the renderer that conflict with the protocol’s element names (measured by review checklist: single source of truth for element names).
- **SC-003**: Onboarding time for a new contributor to explain the data path from “validated spec” to “on screen UI” is reduced to **one** sentence: “validated spec → renderer,” without an intermediate taxonomy (qualitative review after documentation update).
- **SC-004**: Regressions: existing demo or E2E scenarios that rendered before the change still pass, or failures are tracked with explicit protocol or migration updates.
- **SC-005**: **Documentation consistency**: **100%** of items on the documentation audit checklist derived from **FR-013** and **FR-014** are completed (updated, removed, or explicitly marked historical with a pointer to current guidance); a short **audit log** note (e.g. in the feature plan or checklist) lists surfaces reviewed so the review is reproducible.

## Assumptions

- The workspace already defines a **single canonical protocol** for UI specification; validation output is authoritative for structure and element types.
- Some protocol-facing types may remain in shared packages; the goal is to **remove SMZ-specific parallel enums and conversion**, not to duplicate the entire protocol schema inside the renderer package.
- Breaking changes to public exports are acceptable if **CHANGELOG** and migration notes are updated per constitution.
- **Clarification (scope boundary)**: Removing the **intermediate SMZ node representation** (renamed types such as `smz.*`, duplicate `SmzNode` trees) does **not** mean removing **presentation** logic that interprets **raw protocol data**: e.g. mapping documented `props` to Tailwind or host wrapper classes is aligned with the protocol docs and remains the right place to centralize “how raw spec becomes pixels.”
- **Unsupported node types (2026-03-27 clarification)**: Validation should reject unknown types where the catalog is authoritative; if a node type is **unimplemented** at render time despite passing earlier checks, behavior is **structured failure**, not silent degradation—see **FR-015**.

## Out of scope

- Redesigning the validation rules or the protocol schema itself (unless a minimal rename is required for alignment).
- Performance optimization unrelated to removing the conversion layer.
- Rewriting unrelated demo features; only **compatibility** with the new single-path pipeline is required.
- Replacing or deleting **layout/style host class helpers** solely because this feature removes SMZ node conversion—they address a different problem (props → CSS) and stay unless a separate UX or design spec says otherwise.
- **Copy-editing** unrelated marketing or non-technical pages outside the affected libraries and agreed workspace docs; **in scope** is any doc that describes **UI spec interchange, types, or integration** for **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, and tightly coupled **@ngx-smz/ui-spec** surfaces changed by this feature.
