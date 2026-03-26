# Protocol coverage matrix

**Feature**: JSON-Render product stack (`@ngx-smz/ui-spec` + `@ngx-smz/ui-spec-host`)  
**Normative reference**: `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`  
**Version**: 0.2.0 (update in the same release when support changes, **FR-012**, **SC-005**)

## Purpose

Map normative protocol capabilities to **`@ngx-smz/ui-spec-host`** support status and target release when not yet implemented. Rows must not remain unknown at ship (**SC-005**).

## Interchange vs render engine (**FR-025**, **FR-026**)

- **Canonical interchange**: a single **generic** json-render protocol document (static JSON, playground export, or **`Build()`** from **`@ngx-smz/ui-spec`**). Hosts do **not** ship or translate into a **second** parallel SMZ-only JSON specification as a mandatory hand-off.
- **Internal `SmzJsonRenderSpec`**: normalized tree used **inside** **`@ngx-smz/ui-spec-render`** (and produced by **`convertValidatedUiSpecificationToSmzJsonRenderSpec`** in **`@ngx-smz/ui-spec-host`**) for layout, forms, and node dispatch. It is an implementation detail of the stack, not an additional public specification format.

## Matrix

| Capability | Normative doc section (indicative) | ui-spec-host support | Notes / target |
|------------|-----------------------------------|-------------------|----------------|
| Document `version` | Specs | Supported | Validated by `@ngx-smz/ui-spec`; renderer consumes normalized documents. |
| Flat `root` + `elements` tree | Spec anatomy | Supported | Converted via `normalizeSmzJsonRenderSpecInput` (`@ngx-smz/ui-spec-render`) to SMZ nodes. |
| Nested element tree | Workspace MVP / examples | Supported | Native all-`smz.*` trees render directly; protocol vocabulary (`Page`, `Card`, `Stack`, …) maps in `map-nested-specification-to-smz-tree.ts`. |
| State model / `$state` | Data binding | Partial | Initial values for **`$bindState`** on nested **Input** / **Checkbox** via document `state`; live one-way sync from host → spec is a **host** responsibility. |
| Repeat / lists | Data binding | Not supported | Explicit catalog failure when present in unsupported form (extend matrix when implemented). |
| One-way bindings | Data binding | Partial | Literals and **`$state`**-backed defaults where mapped; full expression evaluation → future milestones. |
| Two-way bindings | Data binding | Partial | **`$bindState`** on **Input** `value` and **Checkbox** `checked` → **`stateBindingChange`** host patches + reactive forms (**US3b**). |
| Computed / expressions | Expressions | Partial | Validated by ui-spec; renderer does not evaluate all expression forms in UI yet → future parity. |
| Visibility | Visibility | Not supported | Future row (explicit failure if required by matrix). |
| Watchers | Watchers | Not supported | Future row. |
| Validation (declarative) | Validation | Supported | SMZ form + declarative validators on fields (login reference). |
| Actions (user + watch-driven) | Actions | Partial | **Submit** + **navigate** for **`smz.button`** / **`smz.link`**; watch-driven actions not implemented. |
| Streaming partial specs | Streaming | **Excluded** (**A-005**) | Not in mandatory contract |

### Keyboard / focus (**FR-018**, **SC-007**)

For supported **ui-spec-demo** routes that use the same SMZ field + button composition as the reference login spec, primary flows are **keyboard-operable** in manual checks (Tab order reaches submit and link; Enter activates). Automated coverage: Playwright **`e2e/ui-spec-ui-render-keyboard.spec.ts`**. No WCAG conformance claim; best-effort only.

## Roadmap (tracked, not matrix rows)

Capabilities **out of scope** for the initial **`ui-spec-host`** obligation but **explicitly tracked** for planning:

| Topic | Spec | Notes |
|-------|------|--------|
| **Internationalization** | **A-008**, **FR-019** | Host-controlled literals and state today; first-class message-key resolution in renderer deferred. See **`roadmap-notes.md`**. |
| **Observability hooks** | **A-009**, **FR-021** | Beyond **FR-010** structured validation/failure visibility; optional timings/metrics/tracing TBD. See **`roadmap-notes.md`**. |

## Change log

| Date | Change |
|------|--------|
| 2026-03-25 | Initial skeleton for Phase 2 (**T008**) |
| 2026-03-25 | Phase 5 (**T029**): filled support column for implemented catalog + renderer path; nested protocol mapping and flat dev conversion documented. |
| 2026-03-25 | Phase 6 (**US3b**): two-way **`$bindState`** forwarding via **`stateBindingChange`**; host integration doc; keyboard E2E note. |
| 2026-03-25 | Phase 9: roadmap lines for **i18n** (**A-008**) and **observability** (**A-009**); **`roadmap-notes.md`**. |
| 2026-03-26 | **FR-025** / **FR-026**: interchange vs internal `SmzJsonRenderSpec`; column renamed to **ui-spec-host support**. |
