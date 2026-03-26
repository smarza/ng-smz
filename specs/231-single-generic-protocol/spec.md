# Feature Specification: Single generic json-render protocol (legacy removal)

**Feature Branch**: `231-single-generic-protocol`  
**Created**: 2026-03-26  
**Status**: Draft  
**Input**: User description: Remove `SmzJsonRendererComponent` completely. Support only the generic json-render protocol as defined in the workspace normative documentation (`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`). Eliminate dual-spec support, SMZ-prefixed custom interchange types, normalization bridges between competing shapes, and MVP types that contradict the official model (e.g. nested `children` where the normative document defines `elements`). Align `@ngx-smz/ui-spec`, `@ngx-smz/ui-spec-host`, and `@ngx-smz/ui-spec-render` on one canonical document model. Remove or rewrite legacy documentation that implies a separate “SMZ spec” interchange. Eliminate remaining first-MVP legacy surfaces so the stack presents a single, coherent protocol story.

## Engineering alignment *(workspace)*

When implementation touches **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-host`**, **`@ngx-smz/ui-spec-render`**, **`@ngx-smz/core`**, or shared contracts, work MUST comply with `.specify/memory/constitution.md` (ESLint zero warnings, Vitest/Playwright as applicable, **CHANGELOG.md** for user-visible library changes, CI path-mapping when **demos** or E2E consume new builds, Principle XI).

**Normative protocol document**: The json-render protocol for this product is **exactly** what is described in **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`** (including vocabulary, document shape, and binding/action rules as updated over time). No second “SMZ catalog JSON” or parallel interchange format is a supported authoring or storage artifact for consumers.

## Clarifications

### Session 2026-03-26

- **Public interchange vs internal rendering**: The **only** supported **interchange** between authors, agents, APIs, and hosts is the **generic protocol** document. Internal representations used **inside** the renderer to map protocol kinds to SMZ components are **implementation details** and MUST NOT be promoted as an alternate specification format, file format, or required conversion step for application teams.
- **MVP component removal**: The standalone renderer component shipped with the first MVP (`SmzJsonRendererComponent` / `smz-json-renderer`) MUST be removed from the public API and codebase once the single-protocol pipeline is complete; integrated demos MUST use the host/renderer path only.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - One protocol, one mental model (Priority: P1)

As a library consumer, I want **one** documented json-render specification shape—matching the normative workspace documentation—so that JSON assets, builder output, and API payloads are the **same kind of document** without hidden translation layers or “native SMZ tree” variants.

**Why this priority**: Removes integration ambiguity and duplicated maintenance; aligns AI skills and human authors on a single contract.

**Independent Test**: Given two documents that both claim to be valid inputs, reviewers can confirm they follow **one** checklist derived from **`json-render-documentation.md`** (version noted in release notes), with no secondary schema for “SMZ-only” interchange.

**Acceptance Scenarios**:

1. **Given** the normative documentation defines document structure (including how trees are expressed, e.g. **`elements`** where applicable), **When** a consumer prepares a specification, **Then** they do not need to learn a parallel vocabulary (such as alternate child arrays or SMZ-prefixed interchange node names) solely to satisfy the stack.
2. **Given** validation and builder surfaces in **`@ngx-smz/ui-spec`**, **When** they process a document, **Then** they target the **same** protocol rules as the documentation—not a divergent “MVP subset” or alternate tree encoding.
3. **Given** a host application wires the official host + render integration, **When** it passes a valid specification, **Then** no separate normalization step is required **because** the product supported two different public specification shapes (only unavoidable internal mapping to UI components may exist).

---

### User Story 2 - No orphan MVP renderer (Priority: P1)

As a maintainer, I want the old **standalone** json-render component removed so that there is **one** supported rendering entry point through the host integration, avoiding duplicate behavior and test matrices.

**Why this priority**: The legacy component duplicates orchestration already owned by the host path and confuses ownership of validation and outcomes.

**Independent Test**: Repository-wide search and package exports show **no** public export or documented primary path for the removed component; demos and docs do not reference its selector.

**Acceptance Scenarios**:

1. **Given** the published **ui-spec-render** package, **When** a consumer inspects the public API, **Then** the removed standalone renderer type is **not** part of the supported surface.
2. **Given** the demo application for the stack, **When** users navigate supported flows, **Then** they only see integration consistent with **User Story 1** (no parallel “raw json-render only” product path reintroduced).

---

### User Story 3 - Documentation matches reality (Priority: P2)

As a developer reading internal and workspace docs, I want references to **custom SMZ interchange specs**, dual shapes, or deprecated field names corrected so they do not contradict **`json-render-documentation.md`**.

**Why this priority**: Wrong docs cause repeated implementation drift; P2 because code correctness is P1.

**Independent Test**: A short audit checklist (manual or scripted where feasible) passes: no normative doc in scope still instructs authors to use legacy shapes as the primary format.

**Acceptance Scenarios**:

1. **Given** feature and package docs in scope for this change, **When** they describe the specification model, **Then** they refer to the **generic protocol** and the normative doc, not a parallel “SMZ JSON spec” as a required artifact.
2. **Given** archived historical specs (e.g. closed MVP feature folders), **When** they remain in the repository, **Then** they are clearly marked **historical** or updated so they cannot be mistaken for current product requirements.

---

### Edge Cases

- **Gradual migration**: If external consumers still depended on removed APIs, migration notes MUST describe how to achieve the same outcomes with the single-protocol + host path (without restoring dual interchange).
- **Documentation drift**: When **`json-render-documentation.md`** is updated, contracts in **`@ngx-smz/ui-spec`** MUST be updated in the same release train or the gap MUST be explicitly tracked with a dated note—no silent divergence.
- **Invalid documents**: Rejection behavior for non-conformant documents MUST remain structured and host-observable (consistent with existing host channel expectations), not “best effort” silent rendering.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST treat **`json-render-documentation.md`** in this workspace as the **single** normative definition of the json-render **protocol** for interchange (structure, bindings, actions, and vocabulary as documented there).
- **FR-002**: **`@ngx-smz/ui-spec`** MUST model, validate, and expose builders for that **same** protocol only; it MUST NOT require or promote a second public document encoding (including SMZ-prefixed interchange trees or MVP-only shapes) as a peer interchange format.
- **FR-003**: **`@ngx-smz/ui-spec-host`** MUST accept **only** canonical protocol documents aligned with **FR-001**; it MUST NOT require hosts to convert between “generic” and “SMZ-native” **public** specification formats.
- **FR-004**: **`@ngx-smz/ui-spec-render`** MUST map protocol constructs to SMZ presentation **without** exposing a mandatory parallel “SMZ specification JSON” interchange; internal mapping types MUST remain implementation details, not documented as an alternate authoring format.
- **FR-005**: The standalone MVP renderer component **`SmzJsonRendererComponent`** (selector and public export) MUST be **removed** from the codebase and public API; any behavior still required for regression confidence MUST be covered through the supported host + render pipeline and existing test strategies.
- **FR-006**: Legacy bridges whose sole purpose is reconciling **multiple** public specification shapes (for example normalizing between incompatible authoring encodings) MUST be **removed** once **FR-001–FR-004** are satisfied, or reduced to clearly internal, non-exported helpers that do not reintroduce a second interchange story.
- **FR-007**: Type and contract names in public surfaces MUST align with the normative document terminology (including tree composition rules such as **`elements`** where the normative doc defines them); legacy field names that contradict the normative doc MUST be eliminated from public contracts or clearly deprecated with migration, with preference for removal in this effort.
- **FR-008**: Workspace documentation, skills, and prompts that describe the product MUST NOT present a **required** “SMZ-only” specification interchange or dual-path authoring model; they MUST be updated to describe **one** protocol consistent with **FR-001**.
- **FR-009**: Demos and E2E flows that validate the stack MUST exercise **only** the single-protocol + host integration; they MUST NOT depend on removed APIs or legacy selectors.

### Key Entities

- **Protocol document (canonical)**: The json-render UI specification value—authored as JSON, produced by builders, or fetched remotely—that conforms to **`json-render-documentation.md`**.
- **Legacy interchange (deprecated)**: Any previously supported parallel encoding (including SMZ-prefixed node vocabularies or alternate child-container fields promoted as interchange) that this feature retires.
- **Catalog mapping**: The internal association from protocol kinds to SMZ components—**not** a second public specification format.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: **100%** of published **@ngx-smz/ui-spec** / **host** / **render** API entry points relevant to specification input can be traced to **one** protocol story in review (no dual “generic vs SMZ JSON” requirement for the same screen).
- **SC-002**: **100%** of identified legacy standalone renderer symbols and exports targeted for removal are absent from public API listings and application usage in this repository.
- **SC-003**: **100%** of in-scope documentation pages audited for this feature either match **FR-008** or carry an explicit **historical** banner and pointer to the normative doc.
- **SC-004**: Existing merge-blocking automated tests (unit and E2E in scope) pass after the change, or are updated **only** to reflect the single-protocol behavior without reintroducing legacy paths.
- **SC-005**: A representative **negative** test set still yields **structured, diagnosable** failures for invalid protocol documents (no misleading “success” UI for invalid input).

## Assumptions

- **A-001**: Removing the MVP standalone renderer is **intentionally breaking** for any external consumer that imported it; semantic versioning and **CHANGELOG** entries will reflect that.
- **A-002**: Some **internal** types may retain SMZ-oriented names for component mapping, provided they are **not** documented as the interchange format and are not required knowledge for application authors.
- **A-003**: Where the normative documentation itself is found to be inconsistent internally, the team will **fix the documentation** or open a tracked follow-up rather than encoding competing shapes in code.
