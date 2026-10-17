# Playwright E2E (demos + ui-spec-demo + e2e-builder-harness)

End-to-end tests target three Angular apps: **`projects/demos`** (forms catalog on **4105**), **`demo/ui-spec-demo`** (ui-spec / UI render on **4106**), and **`projects/e2e-builder-harness`** (minimal builder-driven host on **4107**). Configuration lives at the repo root: `playwright.config.ts`.

## Prerequisites

- Node and **pnpm** (see root `package.json` / `packageManager`)
- Dependencies from the repository root (`pnpm install` or `npm install`). The **`postinstall`** hook installs Playwright **Chromium** into the local browser cache. Re-run manually with `pnpm run install:browsers` (or `npm run install:browsers`) if the browser is missing.
- GitHub Actions E2E still runs `playwright install chromium` explicitly; `postinstall` skips browser download when `CI=true` so deploy jobs do not pull Chromium.

## Run tests

```bash
pnpm run e2e
```

This runs `playwright test`, which starts the three dev servers via `webServer` (`start:demos` **4105**, `start:ui-spec-demo` **4106**, `start:e2e-builder-harness` **4107**) unless they are already running locally.

### Playwright UI

```bash
pnpm run e2e:ui
```

(`npm run e2e:ui` also works.) One command prepares Chromium, builds workspace libraries into `dist/` if they are missing, starts the three demo apps, then opens the UI. Extra Playwright args pass through (`npm run e2e:ui -- --project=chromium-demos`).

### CI parity

Same as GitHub Actions merge gate (retries, reporters):

```bash
pnpm run e2e:ci
```

(`CI=true` is set by the script; Playwright config uses it for retries and trace/screenshot policy.)

### Debug a single file

Exemplo (UI spec):

```bash
pnpm exec playwright test e2e/ui-spec-protocol-forms.spec.ts --project=chromium-ui-spec-demo --debug
```

Para novos testes de forms por builder, usa o ficheiro `*.spec.ts` correspondente (ver [`e2e/COVERAGE.md`](COVERAGE.md)) e o projeto `chromium-demos` ou `chromium-harness` conforme o `testMatch` em `playwright.config.ts`.

### Lint E2E TypeScript

```bash
pnpm run lint:e2e
```

## Extend scenarios

1. Add or reuse helpers under `e2e/helpers/` (`demos-forms-navigation.ts` / `demos-dialog-navigation.ts` / `demos-table-navigation.ts` for **demos**, `harness-forms-navigation.ts` for **e2e-builder-harness**).
2. For new **form** E2E, one **`*.spec.ts` per builder class** (see `e2e/COVERAGE.md`); host scenarios in the harness or demos and extend `harness-form-scenarios` / `forms-use-cases` as needed. Tick **`[x]`** in `e2e/COVERAGE.md` when the test exists; `e2e/COVERAGE-DETAILS.md` for routes only.
3. Follow naming and traceability in `specs/223-playwright-demo-e2e/contracts/e2e-scenario-contract.md`.
4. Keep merge-blocking tests **offline-safe** (no public-internet API calls); see feature spec FR-011.
5. For **@ngx-smz/core** form E2E, update the checklists in **`e2e/COVERAGE.md`**; long-form tables and routes live in **`e2e/COVERAGE-DETAILS.md`**. Stubs: `e2e/SCENARIO_MAP.md` and `e2e/BACKLOG.md` point to `COVERAGE.md`.

## Related docs

- **Coverage status (checklists):** `e2e/COVERAGE.md`
- **Details (routes, matrix, file list):** `e2e/COVERAGE-DETAILS.md`
- Feature spec and contracts: `specs/223-playwright-demo-e2e/`
- Redirect: `e2e/SCENARIO_MAP.md` → `e2e/COVERAGE.md`
- Redirect: `e2e/BACKLOG.md` → `e2e/COVERAGE.md`

## Rede de proteção do grid (geometria + visual) — `e2e/layout/`

Criada em ng-smz#27 para a migração do grid legado (ng-smz#26). Roda no projeto `chromium-demos`, em **5 viewports** (375, 576, 768, 992 e 1200 px, os breakpoints do grid legado e do Tailwind).

- **`grid-geometry.spec.ts`** (gate fino): mede os retângulos dos elementos de layout (colunas, contentores, campos de formulário, dialogs) e compara com `e2e/layout/__geometry__/<tela>-<viewport>-<plataforma>.json`. Os elementos são localizados pelo **caminho no DOM**, não pelas classes, para o baseline continuar válido quando `grid`/`col-*` forem trocadas. Falha com desvio de **0,5 %** na posição/largura relativa ao pai ou **1 px** vertical/altura/padding.
- **`grid-visual.spec.ts`** (apoio à revisão humana): `toHaveScreenshot` com `maxDiffPixels: 0`, snapshots em `e2e/layout/__screenshots__/<nome>-<plataforma>.png`.

Os baselines são **por plataforma** (`win32` gerado localmente, `linux` gerado no CI), porque a renderização de texto difere entre sistemas.

### Atualizar baselines intencionalmente

Só quando a mudança de layout é desejada e **depois de revisar o diff visual** (nunca para "fazer o CI passar").

```bash
GEOMETRY_UPDATE=1 npx playwright test e2e/layout --project=chromium-demos --update-snapshots
```

No CI (Linux): Actions → *E2E Demos (Playwright)* → *Run workflow* na branch, com **update_baselines** marcado. O job regera geometria e screenshots e commita na branch; o PR passa a mostrar as imagens alteradas para revisão.

### Adicionar uma tela

Inclua a rota em `PAGES` ou o dialog em `DIALOGS` (`grid-geometry.spec.ts`) e gere os baselines nas duas plataformas.
