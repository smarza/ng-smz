# ngx-smz-ui

Workspace Angular 21 das libs `@ngx-smz/*`: componentes, builders e layout construídos sobre Angular CDK, NGXS e Tailwind CSS. Sem PrimeNG (só `primeicons` como fonte de ícones).

| Pacote | Fonte | O que entrega |
|--------|-------|---------------|
| [`@ngx-smz/ui-kit`](projects/ngx-smz-ui-kit/README.md) | `projects/ngx-smz-ui-kit` | Primitivos de UI (botão, dialog, inputs, select, tabela, tooltip, …), preset e `content` do Tailwind, tema CSS por tokens |
| [`@ngx-smz/core`](projects/ngx-smz-ui/README.md) | `projects/ngx-smz-ui` | Builders de formulários, dialogs, tabelas, menus e SVG; estado NGXS (auth, aplicação, database); utilitários de rota, HTTP e erros |
| [`@ngx-smz/layout`](projects/ngx-smz-ui-layout/README.md) | `projects/ngx-smz-ui-layout` | Shell de aplicação (topbar, sidebar, footer, páginas de erro) e configuração de layout |

Apps do workspace:

- **`demos`** (porta 4105): showcase que valida as três libs juntas. Publicado em <https://smarza.github.io/ng-smz/>. Alvo da suíte e2e.
- **`athena`** (4207) e **`hephaestus`** (4290): demonstrações de tema e layout.

## Instalação no consumidor

```bash
npm install @ngx-smz/ui-kit @ngx-smz/core @ngx-smz/layout
```

Peer dependencies principais: `@angular/*` 21, `@angular/cdk`, `@ngxs/store`, `@ngxs/router-plugin`, `rxjs`, `tailwindcss` 3, `moment`, `jspdf`, `html2pdf.js`, `@fortawesome/fontawesome-free`. O `npm install` lista o que faltar.

Guias para projetos consumidores em [`docs/`](docs/):

- [`migracao-grid-legado.md`](docs/migracao-grid-legado.md) — fim do grid legado (`grid`/`col-N`) a partir de 21.10; codemod e lint publicados em `@ngx-smz/core/scripts`.
- [`mapeamento-prime-para-kit.md`](docs/mapeamento-prime-para-kit.md) — componente PrimeNG → equivalente no ui-kit/core.
- [`guia-tema-tokens-e-primeflex.md`](docs/guia-tema-tokens-e-primeflex.md) — tema por tokens e migração PrimeFlex → Tailwind.
- [`agente-smz-para-consumidores.md`](docs/agente-smz-para-consumidores.md) — agente que decide se um problema é da lib ou do projeto, escreve o relatório e abre o issue aqui; instalação no Claude Code, no Cursor e no GitHub Copilot.
- [`prompt-migracao-sem-primeng.md`](docs/prompt-migracao-sem-primeng.md) — prompt para migrar um consumidor com um agente.

## Desenvolvimento

Requisitos: Node 22 e pnpm (versão em `packageManager` no `package.json`).

```bash
pnpm install
pnpm run build:libs      # kit -> core -> layout (development)
pnpm run start:demos
```

Os apps resolvem `@ngx-smz/*` por path alias e precisam das libs em `dist/`. A ordem importa: core depende do kit, layout depende de core e kit. Para desenvolvimento contínuo use `build-watch:smz-ui-kit`, `build-watch:smz-ui` e `build-watch:smz-ui-layout` em terminais separados (ou a task "Run Lib Demo" do VS Code).

### Verificações

| Comando | O que faz |
|---------|-----------|
| `pnpm run lint` | ESLint nas três libs, demos e e2e |
| `pnpm run test:smz-ui` | Testes unitários (vitest) do `@ngx-smz/core` |
| `pnpm run e2e` / `e2e:ui` / `e2e:ci` | Playwright contra o `demos` (ver [`e2e/README.md`](e2e/README.md)) |
| `pnpm run check:primeng` | Falha se houver import de PrimeNG |
| `pnpm run check:legacy-grid` | Falha se voltar classe do grid legado |
| `pnpm run check:agent-plugins` | Confere o marketplace de agentes (`plugins/`, catálogos e manifestos) |

CI: [`ci.yml`](.github/workflows/ci.yml) (build + lint + unit), [`e2e-demos.yml`](.github/workflows/e2e-demos.yml) (Playwright) e [`deploy-demos-pages.yml`](.github/workflows/deploy-demos-pages.yml) (GitHub Pages).

## Publicação

```bash
pnpm run publish:kit
pnpm run publish:core
pnpm run publish:layout
```

Detalhes (tags `next`, versões, teste no consumidor) em [`docs/publishing-prerelease.md`](docs/publishing-prerelease.md).

## Changelog

[`CHANGELOG.md`](CHANGELOG.md) na raiz indexa os changelogs por pacote: [`core`](projects/ngx-smz-ui/CHANGELOG.md), [`layout`](projects/ngx-smz-ui-layout/CHANGELOG.md). Histórico anterior à separação em [`docs/CHANGELOG-legacy-unified.md`](docs/CHANGELOG-legacy-unified.md).

## Licença

[MIT](LICENSE)
