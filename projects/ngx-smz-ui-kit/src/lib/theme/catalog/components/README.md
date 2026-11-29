# Tokens de componente

Um arquivo por componente (`<id>.ts`, exportando `<ID>_TOKENS`), registrado em `index.ts` com a chave igual ao id da entrada na galeria em camelCase (`select-button` → `selectButton`). Modelo completo: [`button.ts`](./button.ts) e `projects/ngx-smz-ui-kit/src/lib/button/button.component.ts`.

## Como um token vira estilo

O caminho do token define tudo:

- variável CSS: `button.solid.primary.hover.background` → `--smz-button-solid-primary-hover-background` (o segmento `default` some);
- utilitário Tailwind: o **último segmento** é a propriedade (tabela `SMZ_COMPONENT_PROPERTIES` em `../catalog.ts`) e o resto vira o nome com prefixo `ui-`: `hover:bg-ui-button-solid-primary-hover`.

| Último segmento | Classe | Exemplo |
|---|---|---|
| `background` | `bg-ui-<nome>` | `select.option.selected.background` → `bg-ui-select-option-selected` |
| `color` | `text-ui-<nome>` | |
| `borderColor` | `border-ui-<nome>` (e `border-b-…`, `divide-…`) | |
| `ringColor`, `outlineColor`, `fill`, `stroke` | `ring-`, `outline-`, `fill-`, `stroke-ui-<nome>` | |
| `radius` | `rounded-ui-<nome>` | |
| `shadow` | `shadow-ui-<nome>` | |
| `padding`, `paddingX`, `paddingY` | `p-ui-<nome>`, `px-ui-<nome>-x`, `py-ui-<nome>-y` | |
| `gap`, `margin` | `gap-ui-<nome>`, `m*-ui-<nome>` | |
| `height`, `width` | `h-`/`min-h-ui-<nome>`, `w-`/`min-w-ui-<nome>` | |
| `minWidth`, `minHeight`, `maxWidth`, `maxHeight` | `min-w-ui-<nome>-min`, `min-h-ui-<nome>-min`, `max-w-ui-<nome>-max`, `max-h-ui-<nome>-max` | |
| `size` | `size-ui-<nome>-size` (também `w-`/`h-`) | |
| `fontSize` | `text-ui-<nome>-size` (leva a altura de linha do tema) | |
| `fontWeight`, `lineHeight`, `fontFamily` | `font-ui-<nome>`, `leading-ui-<nome>`, `font-ui-<nome>-family` | |
| `borderWidth`, `ringWidth` | `border-ui-<nome>-width`, `ring-ui-<nome>-width` | |
| `opacity`, `duration`, `zIndex` | `opacity-`, `duration-`, `z-ui-<nome>` | |

O preset padrão **não declara** variável de componente: o utilitário é gerado como `var(--smz-button-radius, var(--smz-radius-control))`. O tema do app só emite o que sobrescreve.

## Regras

1. **Padrão que reproduz o visual de hoje.** O valor é uma referência a semântico (`'{color.primary.default}'`, caminhos em `../semantic.ts` ou `tokens/tokens.json`), uma composição (`alpha('{color.primary.default}', 10)` para o antigo `bg-ui-primary/10`) ou um literal sem variação por modo (`'0.5rem'` para `gap-2`, `'500'` para `font-medium`). Nunca referência a primitivo, nunca valor por modo.
2. **Só o que o componente já define.** Não acrescente propriedade que hoje não tem classe (um `background` novo com padrão `transparent` muda a ordem de cascata contra classes do consumidor). Exceção: o que o issue #97 pede explicitamente.
3. **Partes e estados no caminho**: `<componente>.<parte>.<estado>.<propriedade>`, estado omitido quando é o padrão (`select.option.background`, `select.option.hover.background`, `select.option.selected.background`). Variante e severidade antes da parte quando mudam o conjunto todo (`button.solid.primary.…`).
4. **Classe literal completa** no `.ts` do componente (o Tailwind acha por scan): nada de montar nome por concatenação. Linha longa quebra com `'…' +` entre literais completos.
5. **Tokenize**: cor, raio, sombra, borda, altura/largura de controle, padding, gap, peso e tamanho de fonte, opacidade de estado, duração. **Não tokenize** layout estrutural (`flex`, `items-center`, `absolute`, `w-full`, `truncate`), nem `font-ui`.
6. **Ganchos**: acrescente `data-smz-part="<parte>"` nas partes estáveis do template e `data-state` nos estados aplicados por JS. Não remova classes que testes ou apps usam como gancho (`p-*`, `smz-*`).
7. **Zero diferença visual.** `npx playwright test e2e/design-system/gallery-visual.spec.ts -g "<id>"` não pode acusar diferença nas capturas existentes. Estado ou variante que a galeria ainda não mostra entra em **cena nova** da entrada (manifesto `scenes`), nunca em caso novo na cena `default`.
8. **Todo token tem efeito.** `npx playwright test e2e/design-system/token-effect.spec.ts -g "<id>"` falha se um token declarado não mudar nada na entrada do componente.

## Passo a passo

1. Leia o componente e liste as classes de aparência por parte e estado.
2. Escreva `<id>.ts` e registre em `index.ts`.
3. `npm run build:design-tokens` (regenera `tokens/*`, tipos e `themes/default.css`).
4. Troque as classes no componente.
5. `npx ng build ngx-smz-ui-kit --configuration development`, espere o `ng serve` recompilar e rode os dois testes do item 7 e 8.
6. `npm run check:design-tokens` (a contagem do componente só pode descer; `-- --update` grava a nova).

## Tokens do `@ngx-smz/core` e do `@ngx-smz/layout`

O catálogo é um só para as três libs (ADR 0001). Os grupos do core e do layout ficam neste mesmo diretório, com nome próprio que não repete um grupo do kit:

| Módulo | Arquivo / grupo | Entradas da galeria |
|---|---|---|
| `smz-tables` | `table.ts` / `table.*` | `smz-tables` |
| `standalones/easy-table` | `easy-table.ts` / `easyTable.*` | `easy-table` |
| `smz-dialogs` | `dynamic-dialog.ts` / `dynamicDialog.*` | `smz-dialogs` |
| `smz-forms` | `form.ts` / `form.*` | `smz-forms` |
| `smz-messages` | `messages.ts` / `messages.*` | `smz-messages` |
| `smz-trees` | `tree-view.ts` / `treeView.*` | `smz-trees` |
| demais módulos | nome do módulo sem `smz-`, no singular quando não colide com o kit (`card-list`, `event-timeline`, `action-menu` para `smz-cards`, `smz-timeline`, `smz-menu`) | a entrada do módulo |

Como o id da entrada na galeria difere do nome do grupo, o grupo é ligado às suas entradas em [`gallery-entries.ts`](./gallery-entries.ts) (`'table': ['smz-tables']`); o teste de efeito por token usa esse mapa.

Dois jeitos de ler o token, conforme onde está o estilo hoje:

- **Classe em template ou builder**: o mesmo utilitário Tailwind dos componentes do kit (`bg-ui-table-header`).
- **CSS ou SCSS** (folha do componente ou `resources/`): escreva `var(--smz-table-header-background)`, só o nome. `npm run build:design-tokens` reescreve cada uso com o padrão do catálogo como fallback (`var(--smz-table-header-background, var(--smz-surface-1))`) e o gate confere que está em dia. Nunca escreva o fallback à mão.

O que muda em relação ao kit:

- Cor fixa (`#e0e0e0`, `rgba(0,0,0,.1)`) vira token cujo padrão é o semântico **que reproduz o valor atual em claro**; se nenhum semântico reproduz, o padrão é o literal atual. A captura da galeria em claro não pode mudar; em escuro pode mudar quando o valor fixo simplesmente ignorava o modo (registre no relatório quais cenas mudaram).
- `!important` sai junto com a migração do seletor, desde que a captura não mude.
- Seletores `p-*`, `ui-*` e classes de gancho continuam: só os valores passam a ler tokens.
