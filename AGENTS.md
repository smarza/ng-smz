# AGENTS.md

## Project overview

Angular 21 workspace for three publishable libraries and the apps that exercise them:

| Project | Package | Role |
|---------|---------|------|
| `projects/ngx-smz-ui-kit` | `@ngx-smz/ui-kit` | Headless-ish UI primitives (button, dialog, inputs, table pieces…) on Angular CDK + Tailwind |
| `projects/ngx-smz-ui` | `@ngx-smz/core` | Builders (forms, dialogs, tables, menus…), NGXS state helpers, auth/route utilities |
| `projects/ngx-smz-ui-layout` | `@ngx-smz/layout` | App shell (topbar, sidebar, footer, error pages) and layout config |
| `projects/demos` | app | Component showcase that validates the three libs together; published to GitHub Pages; target of the e2e suite |
| `projects/athena`, `projects/hephaestus` | apps | Theme/layout showcases |

PrimeNG was removed; only `primeicons` remains as an icon font. `npm run check:primeng` fails on any PrimeNG import.

## Development workflow

Apps resolve `@ngx-smz/*` through TypeScript path aliases; library builds must exist in `dist/` before an app is served.

```bash
pnpm install
pnpm run build:libs        # kit -> core -> layout, development configuration
pnpm run start:demos       # http://localhost:4105
```

Watch mode: `build-watch:smz-ui-kit`, `build-watch:smz-ui`, `build-watch:smz-ui-layout` in separate terminals (or the "Run Lib Demo" task in `.vscode/tasks.json`).

Order matters: `@ngx-smz/core` depends on the kit build, `@ngx-smz/layout` depends on both.

## Quality gates

- `pnpm run lint` — ESLint 8 (`.eslintrc.js`) over the three libs, demos and e2e.
- `pnpm run test:smz-ui` — vitest unit tests of `@ngx-smz/core` (`projects/ngx-smz-ui/src/lib/**/*.spec.ts`).
- `pnpm run e2e` — Playwright against `demos` (see `e2e/README.md`).
- `pnpm run check:primeng`, `pnpm run check:legacy-grid` — regression gates.
- CI: `.github/workflows/ci.yml` (build + lint + unit tests), `e2e-demos.yml` (Playwright), `deploy-demos-pages.yml` (GitHub Pages).

## Publishing

See `docs/publishing-prerelease.md`. Scripts: `publish:kit`, `publish:core`, `publish:layout` (`scripts/publish-smz-ui.mjs`).

## Cross-session

Esta sessao e o provider de @ngx-smz/*. Ao receber `[session-bridge:request]`, siga a skill `session-bridge` (papel: provider) e responda a quem enviou.
