# ADR 0001 — Contrato de tema do Design System SMZ

- **Status:** aprovado em 2026-11-26 (fecha o M0 da épica [#89](https://github.com/smarza/ng-smz/issues/89))
- **Data:** 2026-11-26
- **Base:** [`inventario.md`](./inventario.md), [`paridade-layouts.md`](./paridade-layouts.md)

## Contexto

Os apps consumidores tematizam a lib por 48 variáveis `--smz-*` globais e, para o que não cabe nelas, por CSS de sobrescrita contra o DOM interno. O issue #89 pede que um arquivo de tema tipado seja o único contrato de aparência das três libs, com garantias verificáveis e um editor visual.

O inventário mostra três situações diferentes: o kit já está sobre tokens globais (cerca de 190 valores fixos), o layout tem uma dívida pequena (cerca de 560, metade é dado de paleta) e o core concentra 7370, dos quais 71% estão em três layouts legados e em um arquivo de classes utilitárias de cor.

## Decisões

### 1. Três camadas, cada uma só referencia a anterior

| Camada | Conteúdo | Varia por modo |
|---|---|---|
| Primitivo | paletas (`blue.50…950`), escalas de espaço, raio, sombra, fonte, duração | não |
| Semântico | papéis: superfícies, texto, borda, primária e severidades com seus estados, foco, controle, overlay | sim |
| Componente | cada parte e estado de cada componente | herda do semântico; pode ter valor por modo |

O valor padrão de todo token de componente é uma referência a um token semântico. Componente lê só token de componente.

### 2. Nomenclatura

- **Objeto de tema:** caminho em camelCase, na ordem `componente.parte.estado.propriedade`: `table.row.stripe.background`, `select.option.selected.background`, `button.fontWeight`.
- **Variável CSS:** o mesmo caminho em kebab-case com prefixo `--smz-`: `--smz-table-row-stripe-background`.
- **Semânticos:** os 48 `--smz-*` atuais são promovidos a camada semântica com os nomes que já têm. Renomear custaria uma migração em todos os apps sem ganho. O que falta entra como token novo (por exemplo `--smz-color-field`, hoje igual a `surface-1`).
- **Propriedades** usam um vocabulário fechado: `background`, `color`, `borderColor`, `borderWidth`, `radius`, `shadow`, `fontSize`, `fontWeight`, `lineHeight`, `paddingX`, `paddingY`, `gap`, `height`, `width`, `size`, `opacity`, `duration`, `offset`.
- **Estados** usam um vocabulário fechado: `hover`, `active`, `focus`, `selected`, `disabled`, `invalid`, `checked`, `open`.

### 3. Uma fonte de verdade: o catálogo de tokens

Um catálogo em TypeScript dentro do kit (`@ngx-smz/ui-kit/theme`) declara cada token com camada, tipo, descrição, valor padrão e componentes afetados. Tudo o mais é gerado dele:

- o tipo `SmzTheme` (com o JSDoc que vira autocomplete);
- o CSS do preset padrão;
- as entradas do preset Tailwind;
- o catálogo JSON e o JSON Schema publicados no pacote (M9);
- a lista que o teste de efeito por token percorre (M1) e a árvore do editor (M8).

O core e o layout registram seus tokens no mesmo catálogo. O motor fica no kit porque o core e o layout já dependem dele.

### 4. Arquivo de tema e motor

```ts
export const appTheme = defineSmzTheme({
  extends: smzPresets.default,
  primitive: { … },
  semantic: { light: { … }, dark: { … } },
  components: { button: { fontWeight: 400 } },
});
```

- `defineSmzTheme` é uma função pura, sem dependência de Angular nem de DOM. Resolve `extends`, valida referências (`'{shadow.2}'`) e devolve o tema resolvido.
- `smzThemeToCss(theme)` gera as variáveis CSS. Só emite o que difere do preset base, mais o preset em si.
- O mesmo motor roda em **runtime e em build** (pergunta 1 do issue): `provideSmzTheme(appTheme)` injeta uma `<style>` no bootstrap e permite troca ao vivo; um comando (`smz-theme build`) grava o CSS para o primeiro paint e para apps que não querem custo em runtime.
- Integração com o builder do core: `.setTheme(appTheme)` chama `provideSmzTheme`.

### 5. Cores: qualquer cor CSS válida

O contrato aceita qualquer valor de cor (`#rrggbbaa`, `rgb()`, `oklch()`, `color-mix()`). As variáveis passam a guardar a cor completa, e o preset Tailwind aplica opacidade com `color-mix(in srgb, var(--token) calc(<alpha-value> * 100%), transparent)` no lugar de `rgb(var(--token) / <alpha-value>)`.

A validar em um spike no início do M2: o comportamento do `<alpha-value>` do Tailwind v3 dentro de `color-mix` e a equivalência de pixel com o formato atual nas capturas do M1. Se não for equivalente, o plano B é manter canais internamente e gerar os dois formatos.

### 6. Como os componentes consomem tokens

Os componentes continuam em Tailwind. O preset do kit, gerado do catálogo, expõe um utilitário por token de componente, e os templates trocam o valor global ou fixo por ele. Utilitários estruturais (`flex`, `grid`, `relative`) continuam como estão.

Alternativa descartada: o kit distribuir CSS próprio, pré-compilado, sem depender do Tailwind do app. Tailwind é a direção da lib; folhas de estilo soltas não são.

Sobre `important: true` no Tailwind do consumidor (pergunta 4): depois da migração o app muda a aparência pelo arquivo de tema e não precisa mais vencer a especificidade do kit, então a opção deixa de causar o problema relatado. A documentação recomenda `important: '<seletor>'` para quem ainda precisar da opção.

### 7. O que conta como valor fixo

Entram no contrato e no gate: cor, raio, sombra, opacidade, tamanho de fonte, peso, altura de linha, duração e todo valor arbitrário.

Espaçamento e dimensão entram quando definem a densidade ou o tamanho de uma parte (altura de linha, padding de painel e de item, tamanho da caixa de checkbox, largura mínima de overlay). O espaçamento estrutural interno de um template fica fora. O gate começa relatando espaçamento sem falhar, e cada componente migrado no M3 lista explicitamente os utilitários de espaçamento que mantém.

Paletas que são dado (cores de gráfico, de gauge, do configurador) viram primitivos de paleta.

### 8. Modos, densidade, escala e escopo

- **Modos:** `light` e `dark` no semântico, com espaço para outros (`highContrast`). O seletor continua `:root[data-smz-mode='dark']`; `.app-dark` e `.dark` continuam aceitos.
- **Escala:** o tema declara `base.fontSize` (apps com raiz de 14px). Os tokens de tamanho são expressos em relação a ela, e o consumidor não recalcula `rem`.
- **Densidade:** `compact`, `normal`, `comfortable` como conjuntos de valores dos tokens de controle, selecionáveis em runtime.
- **Escopo:** diretiva `[smzTheme]` aplica um tema ou sobrescrita parcial a um contêiner. Overlays do CDK abertos a partir de um escopo recebem o mesmo escopo no painel.
- **Props padrão:** `components.<nome>.defaults` (variante, severidade, tamanho) entram no tema e chegam aos componentes por um token de injeção. Os inputs explícitos continuam vencendo.
- **Partes nomeadas:** `data-smz-part="…"` nas partes estáveis, documentadas como API, para a customização estrutural que sobrar.

### 9. Layouts legados do core

`smz-layouts/athena`, `new-athena` e `hephaestus` somam 4026 valores fixos (55% do core), e `new-athena` é quase cópia do `athena`. `@ngx-smz/layout` é o shell atual.

**Os três layouts legados não entram no contrato.** Ficam congelados, lendo as variáveis legadas por alias, são depreciados e saem na 22.0. O mesmo vale para `resources/scss/extras/colors.scss` (classes `materialize-*`) e para os 13 `smz-theme-<cor>.scss`. Com isso o M4 cai de 7370 para cerca de 1900 valores.

O app consumidor que motivou a épica usa o `new-athena` como casca, então a depreciação tem condições ([comentário no issue](https://github.com/smarza/ng-smz/issues/89#issuecomment-7201013641), análise em [`paridade-layouts.md`](./paridade-layouts.md)):

1. **Paridade antes de depreciar.** `@ngx-smz/layout` ganha no M5 o que falta em relação aos layouts do core: menu horizontal e `slim`, slots por template na topbar e no rodapé, rodapé com texto e várias imagens, notificações, loader e toast montados pela casca, layout por rota e assistência.
2. **Guia de migração** dos três layouts para `@ngx-smz/layout`, com tabela de equivalência da configuração, dos inputs, dos slots e dos arquivos de estilo, e conferência por comparação de telas.
3. **Aviso de depreciação só depois** que a paridade e o guia existirem. Até lá os layouts do core só ficam congelados.
4. Os apps de vitrine `athena` e `hephaestus` migram no M5 como prova, e ganham um preset cada no M6.
5. No M10, a troca de layout do app consumidor faz parte da validação.

### 10. Compatibilidade e depreciação

- Os `--smz-*` atuais continuam válidos: são a camada semântica.
- O motor emite as variáveis legadas (`--surface-*`, `--text-color`, `--primary-color`…) e o formato de canais como alias, durante toda a linha 21.x. Em desenvolvimento, o motor avisa quando encontra essas variáveis redefinidas pelo app.
- As classes `p-*` usadas como gancho ficam até o componente correspondente entrar no contrato e por mais uma minor; cada release lista o que entrou.
- Remoção dos aliases na 22.0 (pergunta 5), com codemod do `theme.css` para o arquivo de tema.
- Token renomeado ou removido segue semver: depreciação com aviso, remoção só em major.

### 11. Garantias

- **Regressão visual:** uma galeria de referência no app de demos, uma rota por componente, com todos os estados lado a lado (os estados de hover e foco são forçados por atributo na galeria, para a captura não depender do mouse), em claro e escuro. Playwright, baseline `linux` na CI, como em `e2e/layout`. A mesma galeria é a que o consumidor roda com o tema dele e a que o editor mostra.
- **Gate de valor fixo:** `scripts/design-system-inventory.mjs` vira `check:design-tokens`, com baseline em JSON por grupo, no molde de `check:primeng` e `check:legacy-grid`. A contagem só pode descer. Cada componente migrado zera o próprio grupo, e ao fim de cada marco a lib inteira fica em modo erro.
- **Efeito por token:** um teste percorre o catálogo, altera cada token de componente e verifica na galeria que o estilo computado de algum elemento mudou.
- **Contraste:** verificação WCAG AA dos pares texto/fundo declarados no catálogo, nos presets oficiais (teste) e no tema do app (aviso em desenvolvimento).

### 12. Formato de intercâmbio

TypeScript é o formato canônico. JSON no formato DTCG entra como importação e exportação do editor (pergunta 2), sem ser a fonte.

### 13. Tema editável por usuário final

Entra na épica (pergunta 3), como modo separado do editor de desenvolvimento:

- O editor do M8 tem dois modos. **Desenvolvimento**: todas as camadas, grava no arquivo de tema do projeto, desligado em produção por padrão. **Usuário final**: ligado explicitamente pelo builder, com permissão por claim.
- O app declara **quais tokens o usuário final pode alterar** (por exemplo só cor primária, modo, densidade e escala). O padrão é nenhum.
- O resultado é uma sobrescrita parcial aplicada sobre o tema do app pelo mesmo motor em runtime, validada contra o catálogo (token desconhecido ou fora da lista permitida é descartado).
- **Persistência** por uma interface que o app implementa (`SmzThemeStore`: ler e gravar a sobrescrita por usuário ou por tenant). A lib entrega uma implementação em `localStorage`; persistência em servidor é do app.
- O aviso de contraste da decisão 11 vale também aqui: o editor de usuário final bloqueia, ou pede confirmação, quando a combinação fica abaixo de AA.

## Refinamentos na implementação da fundação (#96)

O que a implementação ajustou em relação ao texto acima, e por quê:

- **Cores (decisões 2 e 5).** As variáveis `--smz-color-*` guardam canais RGB e os temas dos apps as definem assim; mudar o formato delas quebraria esses temas. Por isso cada cor semântica tem duas variáveis: a cor completa, que os componentes leem e que aceita qualquer valor CSS (`--smz-primary`, `--smz-surface-1`, `--smz-fg`…), e os canais com o nome de sempre (`--smz-color-primary`). No preset padrão a primeira é `rgb(var(--smz-color-primary))`, então um `theme.css` antigo continua valendo. Quando o arquivo de tema define uma cor literal, o motor atualiza as duas; quando define algo que só o navegador resolve (`color-mix`, `oklch`, `var`), só a cor completa muda e o motor avisa em desenvolvimento. Os demais tokens mantêm o nome sem exceção.
- **Opacidade no Tailwind (decisão 5).** O spike confirmou o plano A: `color-mix(in srgb, var(--token) calc(<alpha-value> * 100%), transparent)` produz os mesmos pixels do formato de canais em todas as capturas da galeria e do grid.
- **Estados forçados na galeria (decisão 11).** Hover, foco e ativo são forçados pelo protocolo do Chromium (`CSS.forcePseudoState`) no teste, e não por uma variante Tailwind. Assim a regressão visual não acrescenta CSS às libs. Na galeria aberta em um app, o estado é obtido interagindo com o componente.
- **Escopo (decisão 8).** Uma variável declarada em `:root` com `var()` chega resolvida aos descendentes. O CSS de um escopo redeclara, além do que o tema sobrescreve, tudo o que depende disso.
- **`enableThemeEditor`.** O método entra no builder junto com o editor (#100), para não existir API sem efeito.
- **Aliases legados (decisão 10).** Tornar `--surface-a…f`, `--surface-0…900` e `--gray-*` sensíveis ao modo e definir as variáveis hoje referenciadas e nunca definidas muda o visual de quem usa `legacy-layout.scss`; isso entra com a migração do core (#98) e do layout (#99), coberto pelas capturas de lá.
- **Contraste (decisão 11).** O teste encontrou um par abaixo de AA no preset atual: texto branco sobre o verde de sucesso (3,30:1). Corrigir muda a aparência, então fica registrado como exceção conhecida e é decidido no marco de presets (#99).

## Consequências

- O kit ganha um subpacote de tema sem dependência de Angular, usado também em Node (build, codemod, testes).
- O número de variáveis CSS sobe de 48 para a casa das centenas. Só as que diferem do preset são emitidas para o tema do app.
- A ordem dos marcos do issue se mantém. Com a decisão 9, o M4 fica restrito aos módulos com interface em uso, e o M5 cresce: além de pôr a casca no contrato, entrega a paridade com os layouts do core, o guia de migração e a migração dos apps de vitrine.
- O M8 passa a incluir o modo de usuário final do editor, com lista de tokens permitidos, permissão e persistência.
- O `SmzThemeService` atual e o `app.configurator` do layout passam a ser fachadas sobre o motor e são substituídos pelo editor no M8.

## Registro da aprovação (2026-11-26)

| Ponto | Decisão |
|---|---|
| Layouts legados do core (9) | depreciar, com as condições de paridade e guia de migração |
| Consumo de tokens (6) | manter Tailwind |
| Nomes `--smz-*` (2) | manter; renomear só com boa razão |
| Aliases legados (10) | remover na 22.0 |
| Tema de usuário final (13) | entra na épica |

Continua em aberto, técnico: o spike de `color-mix` da decisão 5.
