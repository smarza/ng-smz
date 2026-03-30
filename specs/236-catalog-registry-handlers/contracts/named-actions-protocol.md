# Contract: Named actions in declarative documents

**Scope**: `@ngx-smz/ui-spec` validation and document shape; aligned with **FR-001–FR-003**, **FR-011**.

## Responsibilities

1. **Catalog** lists every **action `name`** that may appear on supported controls, with a defined **parameter object** shape per name.
2. **Instance documents** reference actions only via catalog-registered names; **unknown names** produce validation issues with code **`UNKNOWN_ACTION`** (or successor stable code documented in validation types).
3. **Parameter mismatch** (missing required keys, wrong types) produces **`ACTION_PARAMS`** (or split into finer codes if documented).
4. **Composition with forms**: Catalog or protocol documentation states which actions require **`formId`** (or equivalent) and how **form context** is supplied at runtime (not duplicated as ad hoc JSON fields outside the schema).

## Non-goals

- Executing handlers (application **registry** only).
- Defining HTTP URLs or store actions inside **ui-spec** — only **names and params** as data.

## Aliases

When the **catalog** defines **synonyms** for the same logical action or parameter keys (e.g. navigation destination field naming, `submitForm` vs `submit_form`), the **validator** MUST accept the **documented alias set** and normalize internally for validation so authors see one coherent error space. Aliases are **catalog policy**, not support for withdrawn document shapes.

## Versioning

Breaking changes to action shapes require **catalogVersion** bump and **CHANGELOG** / migration notes (spec Assumptions allow pre-release breaks with explicit contract updates).
