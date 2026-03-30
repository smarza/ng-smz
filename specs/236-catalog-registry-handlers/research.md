# Research: Catalog, registry and handlers (236-catalog-registry-handlers)

Consolidates Phase 0 decisions for the implementation plan. All items that were candidates for **NEEDS CLARIFICATION** in Technical Context are resolved here.

**Scope update (produto final)**: A feature passou a cobrir **dois documentos de produto** — [catalog-registry-handler-product.md](../../projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md) (ações, registry, host, E2E) e [json-render-protocol-coverage-gap.md](../../projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md) (kinds, `SmzControlType`, superfícies SMZ, layouts). A entrega é **faseada por tranches** em `tasks.md` (Phases 6–9), com **definition of done** em `spec.md` (**FR-012–FR-017**, **SC-006–SC-008**).

---

## 1. Catalog artifact format

**Decision**: Maintain a **first-class catalog model in TypeScript** inside `@ngx-smz/ui-spec` (version id, component entries, action entries with parameter expectations), plus **runtime validation** of instance documents against that model. Optionally publish **JSON Schema** or a serialized form for **CI lint** and **non-TypeScript** consumers as a follow-on, not a blocker for the core library path.

**Rationale**: Aligns with existing `validate-ui-specification.ts`, `validate-json-render-protocol.ts`, and Principle XII (honest contracts at build time). Keeps validation logic co-located with protocol types without adding workspace dependencies to **ui-spec**.

**Alternatives considered**:

- **Zod-only catalog**: Strong runtime validation; adds dependency surface and duplicate source of truth unless generated from one canonical definition.
- **JSON Schema as sole source**: Good for interchange; slower to evolve in-repo without codegen to TypeScript for strict API surfaces.

---

## 2. Named `action` shape in the declarative document

**Decision**: Use **only** a **named action** shape in instance documents: **`name`** (string registered in the catalog) and **`params`** (object validated per catalog entry). The product is **pre-release / greenfield**: there is **no** requirement to accept or migrate from an older fixed `{ type: 'submit' | 'navigate', ... }` wire format.

**Rationale**: Matches json-render conceptual model and FR-003; enables `dispatch`, `apiCall`, `submit_form`, etc., with typed params without maintaining parallel legacy shapes.

**Alternatives considered**:

- **Discriminated union only by `type`**: Does not scale to open-ended app extensions; catalog-by-name is more flexible.

---

## 3. Stable validation issue codes

**Decision**: Introduce or extend a **small stable vocabulary** of issue codes (for example `UNKNOWN_ACTION`, `ACTION_PARAMS`, `UNKNOWN_KIND`) used by `validateUiSpecification` and surfaced through `hostOutcome` / tooling.

**Rationale**: FR-002 and SC-003 require automation and authors to rely on classification; aligns with existing `UiSpecificationValidationIssue` direction.

**Alternatives considered**: Opaque string messages only — rejected as insufficient for CI and agents.

---

## 4. Host event shape (`action` output)

**Decision**: **`SmzRendererActionEvent`** (or successor) carries **`actionName`**, **`params`**, optional **form context** (`formId`, `value`, `valid`, `validationErrors`), and optional **origin metadata** (`nodeId`, spec version) as defined in contracts. Form submission and navigation are expressed as **catalog action names** (e.g. `submit_form`, `navigate`) and params, not as a separate legacy-only event branch.

**Rationale**: FR-004; host must route without re-walking the raw document; single coherent model for demos and integrators.

**Alternatives considered**: Single untyped payload — rejected (violates Principle XII).

---

## 5. Registry placement

**Decision**: **Application-layer** registry (injectable token or module-provided map): `actionName → handler`. Reference implementations and demos live under **`demo/ui-spec-demo`** (or a dedicated demo route per surface), not inside `@ngx-smz/ui-spec`.

**Rationale**: FR-005 is integrator policy; **Principle XIII** forbids **ui-spec** from depending on Angular router, HttpClient, or NGXS. Libraries may export **types** and **optional helpers** that accept injected dependencies.

**Alternatives considered**: Global registry inside **ui-spec-render** — rejected (side effects and app policy belong in the app).

---

## 6. Security for declarative-driven HTTP or navigation

**Decision**: Document and implement **allowlists** (hosts, paths, HTTP methods) in **reference handlers** and demo wiring; reject or no-op when the spec requests out-of-policy operations. Untrusted JSON must be validated **before** render (existing security note in host contracts).

**Rationale**: FR-006; aligns with catalog-registry-handler-product §5.6.

**Alternatives considered**: Sandbox VM for handlers — out of scope and unnecessary for Angular app integration.

---

## 7. Side-effect policy (`dispatch` vs direct HTTP)

**Decision**: Document **prefer `dispatch`** (domain commands through the application store) for most effects; **`apiCall`** (or equivalent) only when appropriate. Demos illustrate both with clear labels.

**Rationale**: FR-007 and product doc policy.

---

## 8. Demos and E2E matrix

**Decision**: Add or extend **isolated routes** in `demo/ui-spec-demo` and **Playwright** specs under repository root `e2e/`, with naming like `ui-spec-registry-*.spec.ts` per product doc §8. Ensure **CI** (e.g. `.github/workflows/e2e-demos.yml`) builds path-mapped libs in dependency order.

**Rationale**: FR-010, SC-001–SC-002; Principle XI.

---

## 9. Modal / drawer vs state-only (v1)

**Decision**: **No dedicated `open_dialog` action in v1** unless scope expands; use **declarative state + visibility** per spec Assumptions.

**Rationale**: Avoids scope creep; dialog kinds tracked in `json-render-protocol-coverage-gap.md`.

---

## Open questions for implementation tasks (not blocking plan)

- Exact **alias** rules for `navigate` (`url` vs `to`) and `submitForm` vs `submit_form` — capture in protocol docs and validator as one coherent table.
- Whether **telemetry** actions (`log_event`) ship in v1 or later.
