# @ngx-smz/core

Camada de aplicação para Angular 21 sobre `@ngx-smz/ui-kit`: builders de formulários, dialogs, tabelas, menus, árvores e SVG; estado NGXS (autenticação, aplicação, database); utilitários de rota (guards, retorno à rota tentada), HTTP (interceptors, `fixDates`), erros globais, título e breadcrumb.

## Instalação

```bash
npm install @ngx-smz/ui-kit @ngx-smz/core
```

Peer dependencies: `@angular/*` 21, `@angular/cdk`, `@ngxs/store`, `@ngxs/router-plugin`, `tailwindcss` 3, `moment`, `jspdf`, `html2pdf.js`, `@fortawesome/fontawesome-free`.

Assets publicados em `resources/` (scss, fontes, imagens, locales). Copie-os no `angular.json`:

```json
{ "glob": "**/*", "input": "node_modules/@ngx-smz/core/resources", "output": "/" }
```

## Scripts publicados

- `node node_modules/@ngx-smz/core/scripts/migrate-grid.mjs` — codemod do grid legado (`grid`/`col-N`) para Tailwind.
- `node node_modules/@ngx-smz/core/scripts/check-legacy-grid.mjs` — catraca que falha se classes legadas voltarem.

Guia: [`docs/migracao-grid-legado.md`](https://github.com/smarza/ng-smz/blob/main/docs/migracao-grid-legado.md).

## Documentação

- [`docs/e2e-test-ids.md`](docs/e2e-test-ids.md) — contrato de `data-testid` de dialogs e tabelas para testes E2E.
- [`docs/cascading-column-filters.md`](docs/cascading-column-filters.md) — filtros de coluna correlacionados em `smz-ui-table`.
- [`eventos-do-form.md`](eventos-do-form.md) — saídas do `smz-form-group` (`statusChanges` e afins).

## Encontrou algo estranho?

Antes de contornar a lib no app, descubra de quem é a correção. O plugin `smz` (Claude Code, Cursor e GitHub Copilot) faz a triagem, escreve o relatório e abre o issue: [guia de instalação e uso](https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md).

## Fonte e changelog

Código em `projects/ngx-smz-ui` no repositório [smarza/ng-smz](https://github.com/smarza/ng-smz). Mudanças em [`CHANGELOG.md`](CHANGELOG.md).
