# Research: Single generic json-render protocol

Consolidates decisions for feature **231-single-generic-protocol**. All items below resolve **Technical Context** unknowns from `plan.md`.

---

## Normative document as single source of truth

- **Decision**: Treat `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` as the only normative definition of interchange vocabulary, document shape (including flat `root` + `elements` maps where documented), bindings, actions, and visibility rules for this product.
- **Rationale**: Feature spec **FR-001** and clarifications require one mental model for authors, agents, APIs, and hosts; the workspace already maintains this doc as the protocol reference.
- **Alternatives considered**: Maintaining a second “SMZ catalog JSON” or nested-only MVP shape as a peer format — **rejected** per spec (dual interchange retired).

---

## Removal of standalone MVP renderer

- **Decision**: Delete `SmzJsonRendererComponent` (`smz-json-renderer`), its module wiring, `public-api` exports, and dedicated Vitest specs; re-home any still-needed regression guarantees through the **host + render** pipeline and existing validation tests.
- **Rationale**: **FR-005** / User Story 2 — one supported rendering entry point; avoids duplicate orchestration and matrices.
- **Alternatives considered**: Deprecate but keep exported — **rejected** (spec requires removal from public API and codebase).

---

## Public interchange vs internal catalog mapping

- **Decision**: The only **interchange** artifact is the generic protocol document. Types and helpers that map protocol element kinds to SMZ components remain **implementation details** inside `@ngx-smz/ui-spec-render` (and related packages), not documented as a second file format or required conversion for app teams.
- **Rationale**: Clarification in spec; **FR-004**.
- **Alternatives considered**: Exporting “native SMZ tree” types as a supported authoring format — **rejected**.

---

## Tree shape: `elements` + keyed `children` vs nested `SmzNode.children`

- **Decision**: Align public TypeScript contracts and validators with the normative **flat** model: string `root` id, `elements` record, element nodes whose `children` are **child id references** (as in `json-render-documentation.md`), not a parallel nested-only tree promoted as interchange. Remove or internalize MVP types such as `SmzJsonRenderSpec` / `SmzNode` with nested `children?: SmzNode[]` from **public** interchange surfaces where they contradict the doc (**FR-007**).
- **Rationale**: Spec explicitly calls out nested `children` as legacy when the normative model uses `elements`; current `json-render-spec.types.ts` still describes nested SMZ-native trees.
- **Alternatives considered**: Keep nested builders as the primary authoring API — **rejected** for interchange; optional internal adapters only if still required briefly during migration (must not reintroduce a second public story — **FR-006**).

---

## Host document shape detection (`flat` | `native_nested` | `protocol_nested`)

- **Decision**: After consolidation, **collapse** multi-shape detection and normalization bridges so hosts accept **one** canonical protocol document shape; remove `detectUiSpecificationDocumentShape` split if no longer needed, or reduce to internal diagnostics only (**FR-003**, **FR-006**).
- **Rationale**: `ui-specification-document-shape.ts` currently distinguishes three shapes; dual paths conflict with “one checklist” (**SC-001**).
- **Alternatives considered**: Keep detection for backward compatibility — only if migration notes justify a temporary period; default path is removal of multi-public-shape support.

---

## Import / dev bridges (`json-render-dev-to-smz.ts`)

- **Decision**: Remove or strictly internalize conversion from json-render.dev samples to SMZ-native trees if that conversion exists solely to feed removed APIs or alternate interchange; any retained helper must not be documented as a required authoring pipeline (**FR-006**).
- **Rationale**: Current file documents “Native SmzJsonRenderSpec” and bridges dev `elements` documents — overlaps with retired dual-format story.
- **Alternatives considered**: Keep as public utility for demos — acceptable only if input/output are both the **same** canonical protocol, not a second persisted format.

---

## Documentation and skills

- **Decision**: Update workspace docs, Cursor skills (`spec-generation`, `builder-code`), and prompts so they reference only the generic protocol and `json-render-documentation.md`; mark archived specs **historical** where they remain (**FR-008**, User Story 3).
- **Rationale**: **SC-003** — docs must not instruct legacy shapes as primary.
- **Alternatives considered**: Leave old docs untouched — **rejected**.

---

## Versioning and consumers

- **Decision**: Treat removal of `SmzJsonRendererComponent` and narrowing of public types as **breaking** where applicable; record in root **CHANGELOG.md** per constitution Principle VIII and spec **A-001**; validate **demos** and E2E per Principle XI after path-mapped builds.
- **Rationale**: Constitution + spec assumptions.
- **Alternatives considered**: Silent minor bump without changelog — **rejected**.

---

## Testing strategy

- **Decision**: **Vitest** for unit/render validation; **Playwright** for demo/E2E flows touching the stack; ensure negative cases still produce structured, host-observable validation failures (**SC-004**, **SC-005**).
- **Rationale**: Constitution Principles V and X; spec success criteria.
- **Alternatives considered**: Rely only on removed component tests — **rejected**; coverage moves to host path and shared validators.
