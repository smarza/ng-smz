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
- `pnpm run check:agent-plugins` — agent marketplace gate (see "Agent marketplace").
- CI: `.github/workflows/ci.yml` (build + lint + unit tests), `e2e-demos.yml` (Playwright), `deploy-demos-pages.yml` (GitHub Pages).
- Merge a PR only when it has at least one completed check and every check is green. A PR with no checks is not green: GitHub reports it as `CLEAN` when Actions did not run (outage, disabled workflow). `ci.yml` runs on every pull request, so a PR without checks means Actions did not run. The ruleset "Main Protection" (`main` and `staging`) requires the checks `libs` (`ci.yml`) and `e2e-result` (`e2e-demos.yml`, green when the shards passed or were not needed); GitHub itself blocks the merge while they are missing. When Actions is down, follow "Quando o GitHub Actions não roda" in `docs/publishing-prerelease.md` (smarza/ng-smz#132).

## Design System

The theme file (`defineSmzTheme`) is the only appearance contract of the three libraries. Components read design tokens; they never hold a fixed colour, radius, shadow, font size or weight. Docs: `docs/design-system/` (`contrato.md`, `receitas.md`, `versionamento-tokens.md`, `catalogo.md`, `adr-0001-contrato-de-tema.md`).

### Where things live

| What | Path |
|---|---|
| Token catalog (source of truth, one catalog for the three libs) | `projects/ngx-smz-ui-kit/src/lib/theme/catalog/` (`primitive.ts`, `semantic.ts`, `components/<id>.ts`, registered in `components/index.ts`) |
| Rules for component tokens | `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/README.md` |
| Group to gallery entry map (core and layout groups) | `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/gallery-entries.ts` |
| Engine, service, directive, presets | `projects/ngx-smz-ui-kit/src/lib/theme/` (`engine/`, `theme.service.ts`, `theme.directive.ts`, `provide-theme.ts`, `presets/index.ts`) |
| Generated artifacts, committed, never edited by hand | `projects/ngx-smz-ui-kit/tokens/*`, `projects/ngx-smz-ui-kit/themes/default.css`, `projects/ngx-smz-ui-kit/src/lib/theme/generated/theme-types.ts`, `docs/design-system/catalogo.md` |
| CLI published with the kit | `projects/ngx-smz-ui-kit/bin/smz-theme.mjs` (commands: `build`, `migrate`, `apply`) |
| Agent docs published with the kit | `projects/ngx-smz-ui-kit/AI.md`, `projects/ngx-smz-ui-kit/llms.txt` |
| Reference gallery | `projects/ngx-smz-ui/src/lib/modules/smz-design-system/gallery/` (rules in its `README.md`); layout entries in `@ngx-smz/layout`; served by demos at `/design-system/gallery/<id>` |
| Visual and token tests | `e2e/design-system/` (`gallery-visual.spec.ts`, `preset-visual.spec.ts`, `token-effect.spec.ts`), baselines in `e2e/design-system/__screenshots__/` |
| Hard-coded value baseline | `scripts/design-tokens-baseline.json` |

### Add or change a token

1. Read `catalog/components/README.md` first. It defines naming (`<component>.<part>.<state>.<property>`), the closed list of property names (`SMZ_COMPONENT_PROPERTIES` in `catalog/catalog.ts`) and how a path becomes a CSS variable and a Tailwind utility.
2. Edit `catalog/components/<id>.ts` (or `semantic.ts`, `primitive.ts`). A new component file must be registered in `components/index.ts`. A core or layout group whose gallery entry id differs from the group name must be added to `gallery-entries.ts`.
3. Make the default reproduce the current look: a reference to a semantic token, or a literal. A component token never references a primitive and never has a per-mode value.
4. Regenerate: `pnpm run build:design-tokens` (artifacts, CSS fallbacks and `docs/design-system/catalogo.md`).
5. Use the token in the component: the generated Tailwind utility as a complete literal class (`bg-ui-table-header`), or in CSS/SCSS `var(--smz-table-header-background)` with no fallback (step 4 writes the fallback).
6. Show the token in the gallery. A new state or variant goes in a new scene of the entry, never in the `default` scene.
7. Run the gates below.
8. Record the change in the CHANGELOG of the package that owns the component, citing the token path. Renaming or removing a token, renaming a CSS variable, or visibly changing a default is breaking: follow `docs/design-system/versionamento-tokens.md` (deprecate with `$deprecated`, remove only in a major).

### Gates

Run after any change to the catalog, to a component's appearance classes, or to styles that read `--smz-*`:

```bash
pnpm run check:design-tokens-generated   # generated artifacts match the catalog
pnpm run check:component-tokens          # every ui-* class has a token and every component token is used
pnpm run check:design-tokens             # hard-coded style values per group may only go down
pnpm run test:smz-ui-kit                 # theme engine, presets, contrast (vitest)
```

- `check:design-tokens` fails when a group's count rises. When a count goes down, record it with `node scripts/design-system-inventory.mjs --update`. Never raise the baseline to make the gate pass.
- `check:component-tokens` accepts component ids to check a subset: `node scripts/check-component-tokens.mjs select tabs`.
- CI runs the first three and `test:smz-ui-kit` in `.github/workflows/ci.yml`.

### Gallery and visual tests

The tests run against demos (port 4105). Build the libraries first (`pnpm run build:libs`); after a library change, rebuild that library before running a test.

```bash
npx playwright test e2e/design-system/gallery-visual.spec.ts -g "<id>"   # one capture per gallery scene, light and dark
npx playwright test e2e/design-system/token-effect.spec.ts -g "<id>"     # every declared token changes some computed style
npx playwright test e2e/design-system/preset-visual.spec.ts             # selected scenes under each non-default preset
```

- `<id>` is the gallery entry id (`button`, `select`, `smz-tables`, `layout-topbar`).
- `token-effect` fails for a token that no gallery scene exercises: add the state to the gallery, do not delete the test case.
- Hover, focus and active are forced by the test through the Chromium protocol. Do not add CSS or classes to the libraries to fake a state.

### Baseline rules

- A diff in an existing capture is a regression. Fix the code. Do not update the baseline to make the test pass.
- Add baselines only for a new entry or scene: `npx playwright test e2e/design-system/gallery-visual.spec.ts --update-snapshots=missing` (same flag for `preset-visual.spec.ts`).
- Replace an existing baseline only for an intended visual change, after reviewing the diff image, and say so in the PR and the CHANGELOG. An intended change of a default under the default preset is a breaking token change.
- Baselines are per platform: `*-win32.png` is generated locally, `*-linux.png` in CI. For Linux, run the workflow "E2E Demos (Playwright)" on the branch with `update_baselines` checked; `baseline_dirs` defaults to `e2e/layout e2e/design-system`, and the job commits the files. Never hand-edit or copy a PNG between platforms.
- Gallery entries use fixed data: no current date, random values or network.

### Do not

- Do not hard-code a colour, radius, shadow, opacity, font size, weight or duration in a template, builder or stylesheet of the three libraries. Add or reuse a token.
- Do not edit generated files (`tokens/*`, `themes/default.css`, `generated/theme-types.ts`, `docs/design-system/catalogo.md`).
- Do not write the `var(--smz-…, fallback)` fallback by hand.
- Do not build a Tailwind class name by concatenation; Tailwind finds classes by scanning literals.
- Do not remove hook classes (`p-*`, `smz-*`) or `data-smz-part` attributes that apps and tests rely on.
- Do not add tokens or fixes to the frozen legacy code: `smz-layouts/athena`, `new-athena`, `hephaestus`, `resources/scss/extras/colors.scss`, the `smz-theme-<cor>.scss` files. They are out of the contract and leave in 22.0.

## Agent marketplace

The repository is also the agent marketplace `ng-smz`, installed by consumer apps in Claude Code, Cursor and GitHub Copilot. Developer guide: `docs/agente-smz-para-consumidores.md`.

| What | Path |
|---|---|
| Catalogs, one per client, same content | `.claude-plugin/marketplace.json`, `.cursor-plugin/marketplace.json`, `.github/plugin/marketplace.json` |
| Plugin `smz` | `plugins/smz/` (three `plugin.json`, `agents/<name>.agent.md`, `skills/<name>/SKILL.md` with `references/` and `scripts/`) |
| Triage criteria (library or app) | `plugins/smz/skills/smz-triagem/references/criterios.md`, `sinais-de-contorno.md` |
| Report template read by the issue script and by the label workflow | `plugins/smz/skills/smz-relatorio/references/modelo-relatorio.md` |
| Labels from the `smz-report:v1` block | `.github/workflows/issue-labels.yml` |

- Skill and agent text is Portuguese. Scripts are Node with no dependencies and run in the consumer app, never in this repository.
- A skill links only to files inside `plugins/smz`: only the plugin folder is distributed.
- Skills point to the `AI.md` installed in the app (`node_modules/@ngx-smz/<pkg>/`). Do not copy library knowledge into a skill.
- The section titles and the `smz-report:v1` block of the report template are a contract with `abrir-issue.mjs`, `issue-labels.yml` and `.github/ISSUE_TEMPLATE/`. Change them together.
- Any change to the plugin bumps `version` in the three `plugin.json` and in the three catalog entries. Run `pnpm run check:agent-plugins`.
- The "Workarounds and reporting" section of the three `AI.md` repeats the triage rule for agents without the plugin. Keep it consistent with `criterios.md`.

## Publishing

See `docs/publishing-prerelease.md`. Scripts: `publish:kit`, `publish:core`, `publish:layout` (`scripts/publish-smz-ui.mjs`).

## Cross-session

Esta sessao e o provider de @ngx-smz/*. Ao receber `[session-bridge:request]`, siga a skill `session-bridge` (papel: provider) e responda a quem enviou.
