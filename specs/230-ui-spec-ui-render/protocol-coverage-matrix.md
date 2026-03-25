# Protocol coverage matrix

**Feature**: JSON-Render product stack (`@ngx-smz/ui-spec` + `@ngx-smz/ui-render`)  
**Normative reference**: `projects/ngx-smz-json-render/docs/json-render-documentation.md`  
**Version**: 0.2.0 (update in the same release when support changes, **FR-012**, **SC-005**)

## Purpose

Map normative protocol capabilities to **`@ngx-smz/ui-render`** support status and target release when not yet implemented. Rows must not remain unknown at ship (**SC-005**).

## Matrix

| Capability | Normative doc section (indicative) | ui-render support | Notes / target |
|------------|-----------------------------------|-------------------|----------------|
| Document `version` | Specs | Supported | Validated by `@ngx-smz/ui-spec`; renderer consumes normalized documents. |
| Flat `root` + `elements` tree | Spec anatomy | Supported | Converted via `normalizeSmzJsonRenderSpecInput` (`@ngx-smz/json-render`) to SMZ nodes. |
| Nested element tree | Workspace MVP / examples | Supported | Native all-`smz.*` trees render directly; protocol vocabulary (`Page`, `Card`, `Stack`, …) maps in `map-nested-specification-to-smz-tree.ts`. |
| State model / `$state` | Data binding | Partial | Checkbox default from `$bindState` in nested protocol conversion only; full binding matrix → **US3b** / matrix rows. |
| Repeat / lists | Data binding | Not supported | Explicit catalog failure when present in unsupported form (extend matrix when implemented). |
| One-way bindings | Data binding | Partial | SMZ login-style literals; expression resolution beyond MVP → **US3b**. |
| Two-way bindings | Data binding | Not supported | **US3b** (matrix). |
| Computed / expressions | Expressions | Partial | Validated by ui-spec; renderer does not evaluate all expression forms in UI yet → **US3b** for parity. |
| Visibility | Visibility | Not supported | **US3b** / future row (explicit failure if required by matrix). |
| Watchers | Watchers | Not supported | **US3b** / future row. |
| Validation (declarative) | Validation | Supported | SMZ form + declarative validators on fields (login reference). |
| Actions (user + watch-driven) | Actions | Partial | Submit + navigate actions for `smz.button` / `smz.link` on reference screen; full matrix → **US3b**. |
| Streaming partial specs | Streaming | **Excluded** (**A-005**) | Not in mandatory contract |

## Change log

| Date | Change |
|------|--------|
| 2026-03-25 | Initial skeleton for Phase 2 (**T008**) |
| 2026-03-25 | Phase 5 (**T029**): filled support column for implemented catalog + renderer path; nested protocol mapping and flat dev conversion documented. |
