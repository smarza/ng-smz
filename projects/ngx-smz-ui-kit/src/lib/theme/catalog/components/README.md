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
| `minWidth`, `maxWidth`, `maxHeight` | `min-w-ui-<nome>-min`, `max-w-ui-<nome>-max`, `max-h-ui-<nome>-max` | |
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
