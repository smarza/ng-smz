# E2E backlog (demos forms)

Remaining **forms** demo use cases from `projects/demos/src/app/pages/demos/forms/forms-use-cases.ts` not covered by the MVP suite (`e2e/forms/mvp-forms.spec.ts`), ordered by suggested priority.

## High priority (builder risk / common usage)

1. `calendar` — date validation and optional vs required calendars
2. `dropdown` — required dropdown, filter
3. `linked-dropdown` / `linked-multiselect` — dependent options
4. `color-picker`, `currency`, `number` — typed inputs and formatting
5. `radio-group`, `switch` — selection patterns

## Medium priority

6. `label-help-tooltip-popover` — label help and popover (if stable for automation)
7. List / CRUD demos under forms (e.g. list dialog / inline patterns referenced in catalog) — only after confirming offline-safe behavior

## Lower priority / specialized

8. Remaining niche demos in `FORMS_USE_CASES` not listed above
9. Cross-page flows (navigation from sidebar + fragment) beyond `/forms`

When adding tests, update `SCENARIO_MAP.md` for new MVP scenarios and trim this backlog accordingly.
