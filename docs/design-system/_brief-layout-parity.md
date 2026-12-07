# Brief: paridade do `@ngx-smz/layout` com os layouts do core (issue #99)

Arquivo de trabalho da épica #89; não é documentação de produto e não entra em commit.

Repo: `C:\Git\Pessoal\ng-smz` (Angular 21, branch `feat/89-ds-4-layout`). A casca nova é `projects/ngx-smz-ui-layout` (`<app-layout>`, configurada por `configureSmzUILayout()` em `src/lib/config/provide.ts`, estado em signals no `LayoutService`). Os três layouts antigos ficam em `projects/ngx-smz-ui/src/lib/modules/smz-layouts/layouts/{athena,new-athena,hephaestus}` e são a referência de comportamento: leia neles como o recurso funciona hoje e reproduza o comportamento na casca nova. Não edite os layouts antigos.

A lista completa do que falta está em `docs/design-system/paridade-layouts.md`. Cada worker recebe um recorte dela.

## Regras

1. **Aditivo e sem mudança de padrão.** Todo recurso novo nasce desligado ou com o padrão igual ao comportamento atual. Um app que não mexe na configuração renderiza exatamente como hoje: as capturas existentes da galeria (`e2e/design-system/__screenshots__`) não podem mudar.
2. **Configuração pelo builder.** Recurso novo = campo novo nos modelos de `src/lib/config/config.ts` e método ou opção no builder de `src/lib/config/provide.ts`, com JSDoc em português. Siga os nomes e o estilo que já estão lá.
3. **Aparência só por token.** Nada de cor, raio, sombra, fonte, opacidade ou duração fixos, nem em SCSS nem em classe. Tokens novos em `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/layout.ts` (grupo `layout`, já existe: leia o arquivo e o `components/README.md` do mesmo diretório). Em SCSS escreva `var(--smz-layout-…)` sem fallback (o lead roda o script que grava o fallback). Em template use o utilitário do token (`bg-ui-layout-…`). Espaçamento e tamanho (`padding`, `margin`, `width`, `p-2`, `gap-4`) não precisam de token, mas largura que o app queira ajustar (sidebar, menu slim) deve ter.
   Utilitários semânticos que já existem: `text-ui-xs`/`text-ui-md`/`text-ui-xl` (acrescente `leading-4`/`leading-5`/`leading-7`), `bg-ui-surface-1`, `text-ui-fg`, `text-ui-fg-muted`, `border-ui-line`, `text-ui-primary`, `bg-ui-primary`, `rounded-control`, `rounded-card`, `rounded-pill`, `opacity-ui-disabled`, `duration-ui`.
   Confira com `node scripts/design-system-inventory.mjs` (tabela `@ngx-smz/layout`, dívida tem de continuar zero) e `node scripts/check-component-tokens.mjs layout`.
4. **Galeria.** Cada recurso novo aparece em uma **cena nova** da entrada correspondente em `projects/ngx-smz-ui-layout/src/lib/gallery/` (entradas em `entries/`, cenas declaradas em `layout.manifest.ts`, dados em `layout-gallery.fixtures.ts`, palco em `layout-gallery-stage.component.ts`). Nunca mude o que uma cena existente renderiza. Todo token novo precisa mudar a renderização de alguma cena das entradas `layout-shell`, `layout-topbar`, `layout-menu` ou `layout-footer`.
5. **Arquivos compartilhados entre os workers** (`src/lib/config/config.ts`, `src/lib/config/provide.ts`, `src/lib/layout/component/app.layout.ts`, `src/lib/layout/service/layout.service.ts`, `src/public-api.ts`, `components/layout.ts` do catálogo, `layout.manifest.ts`, `layout-gallery.fixtures.ts`, `layout-gallery-stage.component.ts`): outros workers estão editando ao mesmo tempo. Nesses arquivos use **só Edit com trechos pequenos e ancorados, nunca Write**, releia o arquivo imediatamente antes de cada edição e acrescente o seu bloco sem reordenar nem reformatar o resto. Os arquivos que são só seus estão na sua tarefa.
6. **Sem build nem teste de navegador.** Não rode `npm run build*`, Playwright nem nada que escreva em `dist/`. Pode rodar `npx eslint <arquivos>`, os dois scripts do item 3 e `npx ngc -p projects/ngx-smz-ui-layout/tsconfig.lib.json --noEmit` (se o erro estiver em arquivo de outro worker, ignore e diga no relatório).
7. Código, comentários e textos de interface em português, como o entorno. Sem `any` novo. Componentes standalone, signals e `ChangeDetectionStrategy.OnPush` como no resto da lib. Não commite. Não crie subagentes. Grave cada arquivo assim que estiver pronto.

## Relatório final (menos de 200 palavras)

Arquivos criados e alterados; campos e métodos novos de configuração; tokens novos; cenas novas (entrada + cena); o que não deu para reproduzir igual ao layout antigo e por quê; erros de compilação que ficaram.
