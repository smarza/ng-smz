# Quickstart: validate 234-scoped-type-safety locally

## Scope paths

- `demo/ui-spec-demo/`
- `projects/ngx-smz-ui-spec/`
- `projects/ngx-smz-ui-spec-host/`
- `projects/ngx-smz-ui-spec-render/`

## Build order (path-mapped `dist/`)

Respect peer/import order (constitution **XI**). Typical sequence:

1. `npx ng build ngx-smz-ui-spec-render --configuration development`
2. `npx ng build ngx-smz-ui-spec --configuration development`
3. `npx ng build ngx-smz-ui-spec-host --configuration development`
4. `npx ng build ui-spec-demo --configuration development` (or `npm run start:ui-spec-demo` after builds for dev)

If `ngx-smz-ui-spec` does not depend on render at compile time, step order may match `angular.json` / actual imports—adjust if the plan’s tasks change dependencies.

## Commands (from repository root)

| Goal | Command |
|------|---------|
| Unit tests (ui-spec) | `npm run test:ui-spec` |
| Unit tests (render) | `npm run test:ui-spec-render` |
| Unit tests (host) | `npm run test:ui-spec-host` |
| Lint scoped demo | `npm run lint:ui-spec-demo` |
| Lint libraries | `npm run lint:ui-spec`, `lint:ui-spec-render`, `lint:ui-spec-host` |
| Demo dev server | `npm run start:ui-spec-demo` (port **4106** per root `package.json`) |

## Regression checks

- After typing changes: all three library test scripts exit **0**; demo **build** succeeds.
- Manually smoke-test demo routes that render reference specs if those files were edited.
- Re-run ripgrep for `as unknown as`, ` as any`, and review `: unknown` only where [contracts/static-typing-scope.md](./contracts/static-typing-scope.md) allows.
