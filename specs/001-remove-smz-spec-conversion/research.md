# Research: Remove duplicate raw-to-renderer specification mapping

Consolidates decisions for feature **001-remove-smz-spec-conversion**. Resolves technical choices for the implementation plan (no open **NEEDS CLARIFICATION** items).

---

## Single pipeline: validated protocol → render (no SMZ node rename)

- **Decision**: The host passes the **validated** canonical document into the renderer. Any helper that today returns `SmzJsonRenderSpec` via `normalizeSmzJsonRenderSpecInput` → `mapNestedSpecificationNodeToSmzNode` is **replaced** by a path that builds an internal **nested tree** (if still needed for recursion) whose node `type` values are **protocol strings** (`Form`, `Page`, …), not `smz.form`.
- **Rationale**: **FR-001–FR-003**, **FR-008**; removes duplicate taxonomy and drift between validation and templates.
- **Alternatives considered**: Keep conversion for one release behind a feature flag — **rejected** (spec: remove from supported path).

---

## Fate of `map-protocol-to-smz-tree.ts`

- **Decision**: **Remove** `mapNestedSpecificationNodeToSmzNode` and related SMZ-shaping logic from the shipping path. If **flat → nested protocol tree** helpers remain (e.g. walking `elements` + child id refs), they live in a **renamed** module (e.g. protocol-tree builders) that outputs nodes typed with **protocol** names only.
- **Rationale**: **FR-002**; file name and functions currently encode the wrong abstraction.
- **Alternatives considered**: Keep file, strip `smz.` prefix only — acceptable only as an incremental step; end state is no “smz tree” mapper.

---

## `normalizeSmzJsonRenderSpecInput` / `json-render-dev-to-smz.ts`

- **Decision**: Replace with a **protocol-normalizing** entry (rename + implementation) that: accepts canonical flat documents; optionally produces nested structure for the node host; **never** rewrites `type` to `smz.*`. Update **public-api** export name and **CHANGELOG** (breaking).
- **Rationale**: Host’s `convertValidatedUiSpecificationToSmzJsonRenderSpec` currently delegates here — host should call the new contract or pass flat spec directly if renderer accepts flat end-to-end (**FR-001**).
- **Alternatives considered**: Keep export name for compatibility — **rejected** for clarity (`Smz` in name contradicts goal); migration doc lists replacement.

---

## Replacing `SmzNodeType` / `SMZ_KNOWN_NODE_TYPES` / `isSmzNodeType`

- **Decision**: **Single catalog source of truth** shared with or derived from the same rules as **@ngx-smz/ui-spec** / protocol catalog (exact mechanism in implementation: e.g. imported const array from ui-spec, codegen, or shared `protocol-element-kinds.ts`). Renderer validation uses that list, not a parallel `SmzNodeType` union (**FR-007**, **FR-004**).
- **Rationale**: Eliminates duplicate lists (**SC-002**).
- **Alternatives considered**: `string` everywhere with runtime-only checks — possible for internal nodes; public API should still expose **typed** helpers where the repo standards require it.

---

## Host `supported-ui-render-kinds` / `isSupportedUiRenderKind`

- **Decision**: Reimplement using the **same catalog** as validation/render (**FR-009**), not `isSmzNodeType` from render.
- **Rationale**: Today couples host to render’s SMZ union; breaks when SMZ types go away.
- **Alternatives considered**: Duplicate string list in host — **rejected** (same duplication problem).

---

## Template dispatch (`smz-json-node-host.component.html`)

- **Decision**: `@case` labels use **protocol** type strings matching `json-render-documentation.md` and demo JSON (e.g. `Form` not `smz.form`) (**FR-003**).
- **Rationale**: Direct alignment with raw spec authors see.
- **Alternatives considered**: Keep internal enum mapped at template — unnecessary indirection after type union fix.

---

## Types `SmzJsonRenderSpec` / `SmzNode` naming

- **Decision**: **Rename** public-facing types to protocol-neutral names (e.g. render tree / protocol node) or re-export from **@ngx-smz/ui-spec** if a single shared tree type is introduced — exact names in tasks phase; **CHANGELOG** lists renames (**FR-010**).
- **Rationale**: Public story is “protocol spec,” not “SMZ spec” (**spec inventory table**).
- **Alternatives considered**: Keep names, document as legacy — **rejected** (confusing for consumers).

---

## Presentation: `layout-host-classes.ts` and Tailwind mapping

- **Decision**: **No removal** as part of this feature (**FR-012**, spec out-of-scope). These map **props** → presentation; orthogonal to node-type conversion.
- **Rationale**: User clarification; spec assumption on scope boundary.
- **Alternatives considered**: Merge into templates — optional future cleanup, not required here.

---

## Testing and demos

- **Decision**: Update **Vitest** suites: `convert-validated-ui-specification-to-smz-spec.spec.ts`, `json-render-dev-to-smz.spec.ts`, `bindings-actions.spec.ts`, `validate-spec` tests, any test asserting `smz.` types. Run **demos** + **Playwright** E2E if wired to declarative host (**SC-004**).
- **Rationale**: Constitution V, X; spec **FR-006**.
- **Alternatives considered**: Snapshot-only updates — insufficient; assert protocol strings and pipeline absence.

---

## Documentation

- **Decision**: **Full corpus alignment** (**FR-013**, **FR-014**, **SC-005**): systematically review and fix **package READMEs**, markdown under affected `projects/**/docs/` (including normative `json-render-documentation.md` where it still implies SMZ-internal trees or `smz.*` types as author interchange), **public JSDoc** on exports that describe integration, **workspace specs** (`specs/**`, contracts) that still present `SmzJsonRenderSpec` as the normative story, and **`.cursor/skills`** (e.g. spec-generation, builder-code) so agents and humans do not get conflicting instructions. Legacy content may remain only with explicit **historical** labeling. Record reviewed surfaces in an audit log for **SC-005**.
- **Rationale**: **SC-003** onboarding; **User Story 4**; avoid future confusion after code changes.
- **Alternatives considered**: Update only code-adjacent comments — **rejected** (spec requires library and workspace docs).

---

## Unimplemented node type at render time (**FR-015**, Clarifications 2026-03-27)

- **Decision**: **Structured failure** (host-observable outcome where applicable). Do **not** treat unimplemented types as success with a placeholder or silent skip without a failed outcome.
- **Rationale**: Spec clarification session Option A; aligns with predictable, observable behavior (**User Story 3**).
- **Alternatives considered**: Placeholder-only continuation (**B**) or silent skip (**C**) — **rejected** for this feature.
