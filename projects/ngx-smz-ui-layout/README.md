# @ngx-smz/layout

Shell de aplicação para Angular 21: layout com topbar, sidebar (menu com visibilidade por claims), footer, configurador flutuante de tema e páginas de erro (`access`, `error`, `notfound`). Depende de `@ngx-smz/ui-kit` e `@ngx-smz/core`.

## Instalação

```bash
npm install @ngx-smz/ui-kit @ngx-smz/core @ngx-smz/layout
```

Estilos do layout publicados em `resources/layout/` (`layout.scss`; `legacy-layout.scss` para os layouts athena/new-athena):

```scss
@use '@ngx-smz/layout/resources/layout/layout.scss';
```

## Encontrou algo estranho?

Antes de contornar a lib no app, descubra de quem é a correção. O plugin `smz` (Claude Code, Cursor e GitHub Copilot) faz a triagem, escreve o relatório e abre o issue: [guia de instalação e uso](https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md).

## Fonte e changelog

Código em `projects/ngx-smz-ui-layout` no repositório [smarza/ng-smz](https://github.com/smarza/ng-smz). Mudanças em [`CHANGELOG.md`](CHANGELOG.md).
