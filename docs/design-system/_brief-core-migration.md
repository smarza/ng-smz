# Brief: migrar um lote do `@ngx-smz/core` para tokens de componente (issue #98)

Arquivo de trabalho da épica #89; não é documentação de produto.

Repo: `C:\Git\Pessoal\ng-smz` (Angular 21, branch `feat/89-ds-3-core`). O `@ngx-smz/ui-kit` já lê tokens de componente. Agora é a vez dos módulos do `@ngx-smz/core` (`projects/ngx-smz-ui`): todo valor de aparência fixo (cor em hex/rgb, variável legada `--surface-*`/`--text-color`/`--primary-color`, raio, sombra, opacidade, tamanho e peso de fonte, paleta do Tailwind como `bg-gray-100`, valor arbitrário `w-[37px]`, `!important`) passa a ler um token, **sem mudança visual**.

## Leia antes

1. `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/README.md` inteiro, incluindo a seção final "Tokens do `@ngx-smz/core` e do `@ngx-smz/layout`".
2. Um par de referência do kit: `components/listbox.ts` + `projects/ngx-smz-ui-kit/src/lib/listbox/listbox.component.ts`; e `components/helpers.ts`.
3. `projects/ngx-smz-ui-kit/src/lib/theme/catalog/semantic.ts`: caminhos dos semânticos e o valor de cada um em claro e escuro (primitivos em `primitive.ts`). Equivalências úteis das variáveis legadas, que hoje apontam para os mesmos valores: `--text-color` = `{color.fg.default}`, `--text-color-secondary`/`--text-secondary-color` = `{color.fg.muted}`, `--primary-color` = `{color.primary.default}`, `--primary-color-text` = `{color.primary.contrast}`, `--surface-border`/`--surface-d` = `{color.line.default}`, `--surface-card`/`--surface-a`/`--surface-f` = `{color.surface.1}`, `--surface-ground`/`--surface-b` = `{color.surface.0}`, `--surface-hover`/`--surface-c` = `{color.surface.3}`, `--surface-overlay`/`--surface-e` = `{color.surface.2}`. Confira a definição real em `projects/demos/src/styles.scss`, `projects/ngx-smz-ui/resources/assets/scss` e `projects/ngx-smz-ui/tailwind.preset.js` antes de assumir.
4. A entrada da galeria de cada módulo do seu lote (`projects/ngx-smz-ui/src/lib/modules/smz-design-system/gallery/entries/core/<id>.entry.ts`): é ela que a captura de tela compara e onde o teste de efeito procura cada token.

## Como fazer, por módulo (termine um antes de começar o próximo; um Write por arquivo novo)

1. Levante onde está a aparência do módulo: folhas `.css`/`.scss` do componente, a folha global em `projects/ngx-smz-ui/resources/assets/scss/`, classes em templates e nos builders (`projects/ngx-smz-ui/src/lib/builders/smz-<módulo>`), estilos inline.
2. Escreva `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/<grupo>.ts` exportando `<GRUPO_UPPER_SNAKE>_TOKENS satisfies SmzTokenGroup`, com descrição em português por token. Caminho: `<grupo>.<parte>.<estado>.<propriedade>`; a propriedade é o último segmento e tem de estar em `SMZ_COMPONENT_PROPERTIES` (`catalog.ts`).
3. Padrão de cada token = o valor de hoje. Preferência: (a) referência a semântico que dá exatamente o mesmo valor em claro; (b) referência a token de componente do kit quando a peça é a mesma coisa (por exemplo o padrão de um campo dentro de um formulário já é o token do `input`: não crie outro); (c) literal igual ao atual quando nenhum semântico reproduz o valor. Nunca referência a primitivo, nunca valor por modo.
4. Troque o valor fixo pela leitura do token:
   - em CSS/SCSS: `var(--smz-<grupo>-<parte>-…)`, só o nome, sem fallback (o lead roda o script que grava o fallback);
   - em template/builder: o utilitário Tailwind do token (`bg-ui-<grupo>-<parte>`), literal completo.
   Mantenha seletores, classes de gancho (`p-*`, `ui-*`, `smz-*`), `data-*` e a estrutura. Tire o `!important` só quando tiver certeza, lendo o CSS, de que nada disputa a declaração.
5. Não tokenize layout estrutural (display, posição, flex, grid, `width: 100%`), nem espaçamento do Tailwind (`p-2`, `gap-4`), nem o que já lê um token `--smz-*` semântico ou um utilitário `ui-*` semântico **se** não houver motivo para o tema mudar aquela parte isoladamente. Tokenize o que um tema razoavelmente quer mudar: fundos, textos, bordas, raios, sombras, alturas de linha/cabeçalho, padding de célula/cabeçalho, pesos e tamanhos de fonte, estados (hover, selecionado, desabilitado, inválido).
6. Estado ou parte que a entrada da galeria não mostra: acrescente uma **cena nova** na entrada (`@if (scene() === '…')` / novo `@case`), nunca um caso novo em cena existente (capturas congeladas). Informe o nome da cena no relatório.
7. Valide: `node scripts/check-component-tokens.mjs <grupo> [<grupo>…]` (toda classe tem token; todo token é usado por classe ou por `var()`), `npx eslint <arquivos .ts tocados>`, e `npx ngc -p projects/ngx-smz-ui/tsconfig.lib.json --noEmit --sourceMap 2>&1 | grep "<pasta do módulo>"` quando mexer em `.ts`.

## Limites

- Edite só: os arquivos dos módulos do seu lote (em `projects/ngx-smz-ui/src/lib` e `projects/ngx-smz-ui/resources/assets/scss`), os seus arquivos de token e as entradas da galeria dos seus módulos.
- Não edite: `components/index.ts`, `components/gallery-entries.ts`, `helpers.ts` (helper local no seu arquivo se precisar), `semantic.ts`, `catalog.ts`, manifestos da galeria, arquivos gerados (`tokens/*`, `themes/*`, `generated/*`), componentes do kit, módulos de outro lote, `scripts/`.
- Fora do contrato, não migrar (só anote se o seu módulo depender deles): `modules/smz-layouts/**`, `resources/assets/scss/extras/**`, `resources/assets/scss/layouts/**`.
- Precisa de um semântico novo compartilhado? Não crie: use literal e liste no relatório.
- Não corrija bug nem mude comportamento; anote.
- Não rode `npm run build:design-tokens`, `ng build`, Playwright nem comandos git que alterem estado: outros agentes trabalham na mesma árvore e o lead integra, gera e testa. Não crie subagentes.
- Heredoc no Bash corrompe barras invertidas e crases neste ambiente: crie e edite arquivos só com Write/Edit.

## Relatório final (menos de 220 palavras)

Por módulo: grupo de token, número de tokens e ids das entradas da galeria que o mostram (para `gallery-entries.ts`); cenas novas (id da entrada + nome); literais que mereciam semântico; `!important` que ficaram e por quê; o que não deu para mapear exatamente (arquivo:linha); arquivos que parecem mortos (sem uso) e deveriam ser congelados em vez de migrados.
