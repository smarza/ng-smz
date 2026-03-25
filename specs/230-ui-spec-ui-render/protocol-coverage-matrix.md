# Protocol coverage matrix

**Feature**: JSON-Render product stack (`@ngx-smz/ui-spec` + `@ngx-smz/ui-render`)  
**Normative reference**: `projects/ngx-smz-json-render/docs/json-render-documentation.md`  
**Version**: 0.1.0 (skeleton — update in the same release when support changes, **FR-012**, **SC-005**)

## Purpose

Map normative protocol capabilities to **`@ngx-smz/ui-render`** support status and target release when not yet implemented. Rows must not remain unknown at ship (**SC-005**).

## Matrix

| Capability | Normative doc section (indicative) | ui-render support | Notes / target |
|------------|-----------------------------------|-------------------|----------------|
| Document `version` | Specs | TBD | |
| Flat `root` + `elements` tree | Spec anatomy | TBD | |
| Nested element tree | Workspace MVP / examples | TBD | |
| State model / `$state` | Data binding | TBD | |
| Repeat / lists | Data binding | TBD | |
| One-way bindings | Data binding | TBD | |
| Two-way bindings | Data binding | TBD | |
| Computed / expressions | Expressions | TBD | |
| Visibility | Visibility | TBD | |
| Watchers | Watchers | TBD | |
| Validation (declarative) | Validation | TBD | |
| Actions (user + watch-driven) | Actions | TBD | |
| Streaming partial specs | Streaming | **Excluded** (**A-005**) | Not in mandatory contract |

## Change log

| Date | Change |
|------|--------|
| 2026-03-25 | Initial skeleton for Phase 2 (**T008**) |
