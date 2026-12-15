# Playwright E2E (demos)

Os testes end-to-end rodam contra o app **`projects/demos`** (porta **4105**), que exercita as três libs publicáveis (`@ngx-smz/ui-kit`, `@ngx-smz/core`, `@ngx-smz/layout`) juntas. A configuração fica na raiz: `playwright.config.ts` (projeto `chromium-demos`).

## Pré-requisitos

- Node 22 e **pnpm** (ver `packageManager` no `package.json` da raiz).
- Dependências instaladas na raiz (`pnpm install`). O hook **`postinstall`** instala o Chromium do Playwright; se faltar, rode `pnpm run install:browsers`.
- As libs precisam existir em `dist/` (`pnpm run build:libs`). O `e2e:ui` faz isso sozinho quando falta.

## Rodar

```bash
pnpm run e2e
```

Executa `playwright test`; o `webServer` sobe `start:demos` em 4105 se ainda não estiver rodando.

```bash
pnpm run e2e:ui
```

Prepara o Chromium, builda as libs se faltarem, sobe o demos e abre a UI do Playwright. Argumentos extras passam direto (`pnpm run e2e:ui -- e2e/forms`).

```bash
pnpm run e2e:ci
```

Mesmo comportamento do gate do GitHub Actions (`CI=true`: 1 retry, 1 worker, trace em falha).

O gate do CI não usa `ng serve`: o job `build` de `e2e-demos.yml` gera o demos com a configuração `development` (a mesma do `ng serve`; o editor de tema não existe em produção) uma vez e cada shard serve esses arquivos com `scripts/serve-static.mjs`. Para reproduzir localmente:

```bash
pnpm run build:libs && pnpm exec ng build demos --configuration development
E2E_DIST=dist/demos/browser pnpm run e2e:ci          # PowerShell: $env:E2E_DIST='dist/demos/browser'; pnpm run e2e:ci
```

Para economizar minutos do Actions, o E2E (e o `ci.yml`) não roda em PR **draft**: abra o PR como draft enquanto itera e marque *Ready for review* quando quiser o gate. Antes disso, rode localmente o spec afetado (`npx playwright test e2e/<pasta> -g "<id>"`).

```bash
pnpm run lint:e2e
```

## O que a suíte cobre

| Pasta | Escopo |
|-------|--------|
| `forms/` | builders de formulário (`SmzFormInputValidatorBuilder`), componentes do ui-kit usados em forms (dialog header/size, input mask, panel toggler, select templates, timeline) e regressões pontuais |
| `dialogs/` | `SmzDialogBuilder`, validação do footer, dialog sobre drawer |
| `tables/` | `SmzTableBuilder`, filtros de coluna, multi-seleção, persistência de viewport |
| `login-return/` | retorno à rota tentada após login (`@ngx-smz/core`) |
| `documents/` | PDF do `smz-ui-document` pelo html2canvas real (`document-pdf-dark.spec.ts`): o arquivo sai igual com o app em claro e em escuro nos renderers `html2pdf` e `jspdf`, e a tela não pisca durante a exportação |
| `toast/` | `ui-toast` na página `/toast`: severidades, role e contraste, barra de progresso e pausa, ação, carregamento, repetidas, limite da pilha, posições e API do core |
| `tooltip/` | `smzTooltip` do ui-kit na página `/tooltip`: hover, foco por teclado, seta e inversão de lado, aquecimento, overflow, conteúdo rico, toque longo e contraste |
| `layout/` | rede de proteção do grid: geometria (`grid-geometry.spec.ts`) e visual (`grid-visual.spec.ts`) |
| `theme-editor/` | editor de tema do core aberto pelo demos (`theme-editor.spec.ts`: criar tema, desfazer e refazer, exportar e importar, rascunho no `localStorage`, importação recusada, aba Salvar sem File System Access API) e tema do usuário final na página `/appearance` (`end-user-theme.spec.ts`) |

Helpers de navegação em `e2e/helpers/` (`demos-forms-navigation.ts`, `demos-dialog-navigation.ts`, `demos-table-navigation.ts`, `geometry.ts`, `theme-editor.ts`).

## Como estender

1. Cada cenário vive numa página do `demos` (`/forms#<useCaseId>`, `/dialogs#<useCaseId>`, …) e é localizado por `data-testid` (`demo-forms-<useCaseId>`, `demo-dialog-<useCaseId>`, …). Os ids expostos pela lib estão em `projects/ngx-smz-ui/docs/e2e-test-ids.md`.
2. Reuse os helpers de `e2e/helpers/`; crie um `*.spec.ts` por builder ou componente.
3. Os testes do gate de merge devem ser **offline** (sem chamadas a APIs públicas).

## Rede de proteção do grid (geometria + visual) — `e2e/layout/`

Criada em ng-smz#27 para a migração do grid legado (ng-smz#26). Roda em **5 viewports** (375, 576, 768, 992 e 1200 px).

- **`grid-geometry.spec.ts`** (gate fino): mede os retângulos dos elementos de layout (colunas, contentores, campos de formulário, dialogs) e compara com `e2e/layout/__geometry__/<tela>-<viewport>-<plataforma>.json`. Os elementos são localizados pelo **caminho no DOM**, não pelas classes. Falha com desvio de **0,5 %** na posição/largura relativa ao pai ou **1 px** vertical/altura/padding.
- **`grid-visual.spec.ts`** (apoio à revisão humana): `toHaveScreenshot` com `maxDiffPixels: 0`, snapshots em `e2e/layout/__screenshots__/<nome>-<plataforma>.png`. O conteúdo do menu lateral do demos fica invisível nesses screenshots (ng-smz#94), então adicionar uma página ao menu não altera os baselines das outras.

Os baselines são **por plataforma** (`win32` gerado localmente, `linux` gerado no CI), porque a renderização de texto difere entre sistemas.

### Atualizar baselines intencionalmente

Só quando a mudança de layout é desejada e **depois de revisar o diff visual** (nunca para "fazer o CI passar").

```bash
GEOMETRY_UPDATE=1 npx playwright test e2e/layout --project=chromium-demos --update-snapshots
```

No CI (Linux): Actions → *E2E Demos (Playwright)* → *Run workflow* na branch, com **update_baselines** marcado. O job regera geometria e screenshots e commita na branch.

### Adicionar uma tela

Inclua a rota em `PAGES` ou o dialog em `DIALOGS` (`grid-geometry.spec.ts`) e gere os baselines nas duas plataformas.
