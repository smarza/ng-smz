# @ngx-smz/ui-kit

Primitivos de UI para Angular 21 construídos sobre Angular CDK e Tailwind CSS: botão, dialog, inputs (texto, máscara, número, select, multiselect, calendário), checkbox, radio, toggle, tabela, tooltip, badge, tag, skeleton, progress bar, mensagens, ícones, entre outros.

Serve de base para `@ngx-smz/core` e `@ngx-smz/layout`, mas pode ser usado sozinho.

## Instalação

```bash
npm install @ngx-smz/ui-kit
```

Peer dependencies: `@angular/*` 21, `@angular/cdk`, `rxjs`, `tailwindcss` 3.

## Tailwind

Inclua o preset e o `content` do pacote no `tailwind.config.js` do app:

```js
module.exports = {
  presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')],
  content: [
    './src/**/*.{html,ts}',
    ...require('@ngx-smz/ui-kit/tailwind.content.js'),
  ],
};
```

E o tema por tokens (`angular.json` → `styles`):

```json
"node_modules/@ngx-smz/ui-kit/themes/default.css"
```

## Encontrou algo estranho?

Antes de contornar a lib no app, descubra de quem é a correção. O plugin `smz` (Claude Code, Cursor e GitHub Copilot) faz a triagem, escreve o relatório e abre o issue: [guia de instalação e uso](https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md).

## Fonte e changelog

Código em `projects/ngx-smz-ui-kit` no repositório [smarza/ng-smz](https://github.com/smarza/ng-smz). Mudanças em [`CHANGELOG.md`](https://github.com/smarza/ng-smz/blob/main/CHANGELOG.md).
