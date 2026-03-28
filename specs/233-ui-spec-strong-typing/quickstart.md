# Quickstart: Strong typing for UI specification element types

**Feature**: `233-ui-spec-strong-typing`  
**Branch**: `233-ui-spec-strong-typing`

## Prerequisites

- Node.js and npm per root `package.json`
- Workspace clone with `specs/233-ui-spec-strong-typing/plan.md` and `research.md` read

## Build order (local)

After **@ngx-smz/ui-spec** takes a compile-time dependency on **@ngx-smz/ui-spec-render** types, always build in order:

1. `npx ng build ngx-smz-ui-spec-render --configuration development`
2. `npx ng build ngx-smz-ui-spec --configuration development`
3. `npx ng build ngx-smz-ui-spec-host --configuration development`

Then build or serve **demo/ui-spec-demo** if validating the demo (path mapping to `dist/`).

## Verify (manual)

1. **Types**: From a consumer, `createElement('id', 'Page')` type-checks; `createElement('id', 'NotAKind' as any)` is the escape hatch for tests only.
2. **Host**: A flat spec with `"type": "smz.page"` on an element should yield catalog / unsupported outcome (not treated as supported kind).
3. **Demo**: `demo/ui-spec-demo` routes that use the reference builders still run after migration to protocol kinds only.

## Tests

- `npx ng test ngx-smz-ui-spec` (Vitest via project config)
- `npx ng test ngx-smz-ui-spec-host`
- `npx ng test ngx-smz-ui-spec-render` (if normalization / validation tests change)

## Changelog and CI

- Update root **`CHANGELOG.md`** for user-visible **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render** changes.
- If **`.github/workflows/e2e-demos.yml`** build steps or `paths:` filters omit changed projects, align per constitution Principle XI.

## Next command

- `/speckit.tasks` to break the plan into implementation tasks (`tasks.md`).
