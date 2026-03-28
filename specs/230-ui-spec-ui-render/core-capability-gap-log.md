# Core capability gap log

**Feature**: JSON-Render product stack (`@ngx-smz/ui-spec` + `@ngx-smz/ui-spec-host`)  
**Related**: **FR-016**, **SC-006**, **A-006**

## Purpose

Register gaps in **`@ngx-smz/core`** (or related SMZ packages) that affect protocol modeling or renderer behavior. Each entry that influenced implementation must have a **recorded decision** at release (**SC-006**).

## Entries

| What | Blocked need | Options | Decision | Risk | Follow-up |
|------|----------------|---------|----------|------|-----------|
| **SmzFormBuilder** requires global SMZ config | `collectFormModelsFromSpecRoot` builds both SMZ and reactive forms; SMZ path needs **NgxSmzUi** context | (a) Always use renderer in **NgxSmzUi** hosts; (b) use **`createFormGroupFromFormSubtree`** only when tests need forms without SMZ | **(a)** for production; **(b)** allowed in **Vitest** for binding wiring without bootstrapping **NgxSmzUi** | Low | None |
| **appendEmailFieldToSmzForm** ignores string `defaultValue` | SMZ fluent builder may not mirror **`defaultValue`** on text fields the same way as **`FormControl`** | Extend **json-render** form factory vs. patch only reactive form | **Reactive** **`FormControl`** reads **`defaultValue`** for email/password (**US3b**); SMZ builder path unchanged | Visual initial value might lag until control syncs | Revisit if SMZ form builder must show seeded text before first CD |

## Change log

| Date | Change |
|------|--------|
| 2026-03-25 | Initial skeleton for Phase 2 (**T009**) |
| 2026-03-25 | **US3b**: logged SMZ vs. reactive **defaultValue** behavior (**T035**) |
