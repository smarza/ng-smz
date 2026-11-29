# Guia de migração: fim do grid legado (clone do primeflex) em projetos consumidores

Épica [smarza/ng-smz#26](https://github.com/smarza/ng-smz/issues/26). A partir de `@ngx-smz/core` **21.10.0-next.5**, a lib **não publica mais** o CSS `prime-grid` (`.grid`, `.grid-nogutter`, `.col`, `.col-N`, `sm:/md:/lg:/xl:col-N`, `.col-offset-N`, `.col-fixed`) nem as classes `flex-gap-1/2/4`. Lib e consumidores usam **somente Tailwind**. Não há camada de compatibilidade.

Este guia foi escrito e revisado durante a migração do primeiro consumidor (app Comercial, smarza/Varejo_2026#15: 139 arquivos, 4 PRs, suíte de 455 capturas). Tudo o que está aqui foi aprendido com diferenças medidas, não com leitura de código.

## 0. Resumo executivo

| Ordem | O quê | Versão mínima | Critério para avançar |
|---|---|---|---|
| **A** | Rede de proteção do app (geometria + visual em 5 viewports) — seção 1 | a que o app já usa | suíte determinística, zero diff contra si mesma |
| **B** | API `row: N` nos `.ts` — seção 2 | `21.10.0-next.3` ou superior (até `next.4`) | build verde, suíte sem movimento de conteúdo |
| **C** | Templates HTML/strings com o codemod — seção 3 | `21.10.0-next.4` (CSS legado ainda presente) | `check:legacy-grid` = 0 arquivos, suíte sem movimento de conteúdo |
| **D** | Subir para `≥ 21.10.0-next.7`, limpar CSS do app, lint no CI — seção 4 | `21.10.0-next.7` | suíte sem movimento de conteúdo, CSS de produção sem seletor legado |

Nunca pule a ordem: a fase C depende do CSS legado continuar presente (`next.4`), e `≥ next.5` quebra qualquer classe legada que tenha sobrado.

**Ferramentas** (publicadas dentro do pacote a partir de `21.10.0-next.8`; antes, copie de `scripts/` no repositório da lib):

```bash
node node_modules/@ngx-smz/core/scripts/migrate-grid.mjs src --report relatorio.json          # dry-run
node node_modules/@ngx-smz/core/scripts/migrate-grid.mjs src --write [--mark app-row] [--own-padding a,b] [--exclude trecho]
node node_modules/@ngx-smz/core/scripts/check-legacy-grid.mjs --report                         # inventário
node node_modules/@ngx-smz/core/scripts/check-legacy-grid.mjs [--update] [--baseline scripts/legacy-grid-baseline.json]
```

**O que muda de verdade para quem usa a lib**

- `row: 'col-N'` → `row: N` (tipo `SmzColumns`, 1–12). `setLayout`/`useLayout` recebem o número. `horizontalAlignment`/`verticalAlignment` removidos (nunca funcionaram).
- Templates do app: `grid`/`col-*` deixam de existir; o codemod converte com a mesma geometria.
- `grid`, `grid-cols-*`, `gap-*` do Tailwind passam a funcionar sem `!important` (antes eram neutralizados por `.grid { display:flex !important }`).
- Duas mudanças de UX intencionais, aprovadas pelo Comercial: campo sem `extraSmall` no template ocupa a linha inteira abaixo do primeiro breakpoint declarado; blocos que já usavam `grid grid-cols-*` do Tailwind passam a ser grids de verdade.

### Pré-requisitos do app

- `tailwind.config.js` com `presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')]` (a `safelist` das classes geradas em runtime — `col-span-*`, `w-N/12` — vem daí) e `content` cobrindo `@ngx-smz/core` e `@ngx-smz/layout` em `node_modules` além de `...require('@ngx-smz/ui-kit/tailwind.content')`. `screens` 576/768/992/1200 (iguais ao legado).
- Peers: core e layout exigem `@ngx-smz/ui-kit >= 21.10.0-0` (prerelease só casa com a própria linha; `npm i --save-exact` das três libs na **mesma** versão).
- Raiz tipográfica do app importa para a leitura dos números deste guia: o Comercial usa `html { font-size: 14px }`, então `0.5rem = 7px` e `1rem = 14px`.

## 1. Fase A — rede de proteção do app (obrigatória antes de qualquer mudança)

O app provavelmente não tem testes visuais. Crie-os antes; é o que transforma "acho que está igual" em "455 capturas, 0 diferenças". Receita que funcionou:

1. **Playwright** (`devDependency`), login por variáveis de ambiente (nunca credenciais no repo), API/banco de desenvolvimento.
2. **Telas**: todas as rotas principais + dialogs com `SmzForm` (abertos, maximizados e restaurados) + páginas de detalhe com todas as seções expandidas + menus/filtros/menu de linha abertos. **Inclua o cabeçalho** (não corte o topo): foi onde apareceram duas regressões.
3. **5 viewports**: 375, 576, 768, 992 e 1200 px (altura 900). São os breakpoints do legado e do Tailwind; o comportamento muda em cada um.
4. **Gate de geometria por conteúdo** (o que decide): para cada folha visível (`input`, `textarea`, `select`, `button`, `a`, `label`, `h1–h3`, `[role=menuitem]`, checkbox/switch; ignore `tbody` e paginador, que variam com os dados), grave o retângulo em px e compare com **tolerância de 4 px** (2–4 px = "a classificar", mais = falha). 16 px deixou passar um deslocamento real de 7 px.
5. **Identidade dos elementos por caminho estrutural de tags** (`tag:n` entre irmãos do mesmo tipo, a partir do `body`, encurtado em `data-testid` únicos), **nunca por classe nem por `id`** (as classes `grid`/`col` vão mudar; `id`s repetem em formulários). Um exemplo pronto está em `e2e/helpers/geometry.ts` no repositório da lib.
6. **Screenshots** como apoio (máscara em regiões de dados, limiar de % de pixels), não como gate.
7. **Determinismo**: meça até duas leituras seguidas iguais (animações do CDK, dados assíncronos), `networkidle` + espera fixa por tela, cache do Vite limpo e dev server reiniciado a cada troca de versão da lib (o pré-bundle antigo fica servido).
8. **Teste negativo** da suíte: adultere uma largura e uma linha no baseline e confirme que o check reprova.
9. Grave o baseline na versão atual, rode o check duas vezes seguidas: tem de dar zero. Só então comece a fase B.

Como classificar diferenças nas fases seguintes:

| Diferença | É… | O que fazer |
|---|---|---|
| Caixa de um **wrapper** mudou (x/largura do contêiner, padding 8→0, margem negativa sumiu) e todo o conteúdo dentro está no mesmo lugar | esperada | regravar baseline com revisão visual |
| Qualquer **folha** (input, botão, texto, link) se moveu ≥ 2 px | regressão até prova em contrário | achar a causa (seção 5) antes de regravar |
| Bloco que já usava `grid grid-cols-*` do Tailwind mudou | intencional (fase D) | validar visualmente e regravar |
| Campo com template só em `lg`/`xl` ocupa a linha em telas menores | intencional (fase B), aprovada | regravar; quem quiser dois por linha declara `medium: { row: 6 }` |

## 2. Fase B — API `row: N` (BREAKING, `21.10.0-next.1`; use `≥ next.3`)

### O que muda

- `SmzResponsive.row` passa a ser `SmzColumns = 1 | 2 | … | 12`. Strings (`'col-6'`) são **erro de compilação**.
- `setLayout(breakpoint, 'col-N')` e `useLayout(campo, breakpoint, 'col-N')` recebem o número: `setLayout('EXTRA_SMALL', 12)`; sem número equivale a `12`.
- `horizontalAlignment` e `verticalAlignment` **removidos** (o pipe gerava `justify-col-`, que não existe; nenhuma tela muda).
- **Base abaixo do primeiro breakpoint (`next.3`)**: template sem `extraSmall` (ex.: só `large: { row: 4 }`) recebe `col-span-12`. No legado, o `col` do wrapper dividia a linha com os vizinhos (em 375 px davam campos de ~90 px). Mudança de UX intencional, aprovada pelo Comercial.
- **Layouts persistidos em JSON/API** (`'col-12'`, `'col'`, `'col-auto'`, `'12'`) continuam funcionando: a lib normaliza em runtime e ignora valores inválidos com `console.warn` em dev (sem `col-span-NaN`). O tipo público segue sendo o número; modelos **locais** do app que guardem essas strings não devem ser convertidos (ver `grid-migration: skip` na seção 3).
- Quem usa o pipe `setTemplateClasses` no **próprio HTML**: ele passa a gerar `col-span-N`, que só funciona dentro de `grid grid-cols-12`. Com pai `.grid` legado as larguras saem erradas em silêncio — converta o pai já na fase B (`grid grid-cols-12` + `gap-4` se havia gutter).

### Classes geradas (internas)

| `row` no breakpoint | formulário/grupo/feature (`grid grid-cols-12 gap-4`) | dialog (`styleClass` do container) |
|---|---|---|
| `extraSmall: N` | `col-span-N` | `w-N/12` (`w-full` para 12) |
| `small: N` | `sm:col-span-N` | `sm:w-N/12` |
| `medium: N` | `md:col-span-N` | `md:w-N/12` |
| `large: N` | `lg:col-span-N` | `lg:w-N/12` |
| `extraLarge: N` | `xl:col-span-N` | `xl:w-N/12` |

O gutter de 1rem do legado (padding 0,5rem + margem −0,5rem) vira `gap-4`, com a **mesma largura de conteúdo** para qualquer N (`N/12·W + N/12·1rem − 1rem` nos dois modelos).

### Passo a passo

1. `npm i --save-exact @ngx-smz/ui-kit@21.10.0-next.4 @ngx-smz/core@21.10.0-next.4 @ngx-smz/layout@21.10.0-next.4` (ou `next.3`; **não** `≥ next.5` ainda).
2. Nos `.ts`, regex: `row:\s*'col-(\d+)'` → `row: $1` e `(setLayout|useLayout)\(([^()]*?)'col-(\d+)'\)` → `$1($2$3)`.
3. Remover `horizontalAlignment:`/`verticalAlignment:` das configs (`formTemplates`, `groupTemplates`, `inputTemplates`, `featureTemplate`, `dialogTemplate`); apagar objetos de breakpoint vazios.
4. `ng build` (o tipo acusa strings restantes), lint, `check:legacy-grid --report` (os `row: 'col-N'` saem do inventário).
5. Suíte: nenhum movimento de conteúdo. Nesta fase **não** mexa em HTML.

## 3. Fase C — templates e strings (codemod)

### Antes de rodar: CSS do app keyed em classes legadas

```bash
grep -rnE "\.grid|\.grid-nogutter|\.col|\[class\*=col|\.col-[0-9]+|\.ui-fluid|\.p-col" src --include=*.scss --include=*.css
```

Cada regra dessas (ex.: `.app_panel__section .grid > div { margin-bottom: 1em }`) deixa de casar quando o template perde a classe, e o conteúdo se move (14 px por seção no Comercial). Porte-a para uma classe própria e use `--mark <classe>` no codemod para marcar todos os contêineres convertidos (`.grid > div, .app-row > div`). Faça o mesmo levantamento para filhos com **padding próprio** no CSS do app (banners, cartões): eles anulavam o padding do `.col` e entram em `--own-padding a,b`.

### Tabela de conversão (o que o codemod faz)

| Legado | Tailwind |
|---|---|
| contêiner `grid` cujos filhos com caixa são **todos** `col-N` e sem `justify-center/end/between/around` | `grid grid-cols-12 gap-4 pb-2` (`pb-2` reproduz a borda inferior que o legado não compensava) |
| idem com `grid-nogutter` | `grid grid-cols-12` |
| `col-N` em grid | `col-span-N min-w-0` |
| `sm:/md:/lg:/xl:col-N` | mesmo prefixo + `col-span-N` |
| `col-offset-N` em grid | `col-start-(N+1)` |
| contêiner com `col`/`col-fixed`, ou com `justify-*`, ou sem colunas | `flex flex-wrap` (+ `-mt-2 -mx-2` se era `grid` com gutter) |
| `col` em flex | `flex-1` (**sem** `min-w-0`: o legado não encolhia abaixo do conteúdo) |
| `col-fixed` | `flex-none` |
| `col-N` em flex | `w-N/12 flex-none` (+ `p-2` se gutter) |
| `flex-gap-1/2/4` | `-m-1/2/4` no contêiner + `p-1/2/4` em **cada** filho (um `gap` muda a altura de linhas únicas) |
| `flex-nowrap`/`flex-wrap-reverse` junto de `grid` | removidos (o `.grid` impunha `flex-wrap: wrap !important`; se ficassem, "acordariam" na fase D) |
| `col`/`col-N` órfãos (fora de contêiner legado) | `flex-1 basis-0 p-2` / `w-N/12 flex-none p-2` (`py-2` em `input`/`textarea`/`select`/`smzInputText`) |
| `grid-nogutter` sozinho | `m-0` |
| `p-grid`, `p-col-*`, `p-fluid`, `ui-fluid` | removidos |
| strings TS e literais em `[ngClass]` | traduzidas token a token; uniões de tipo, `role="grid"`, comentários, comparações e valores em `id:`/`value:`/`key:` são ignorados |

Detalhes que garantem diff zero (todos aprendidos com regressões medidas):

- **Raiz do template e `ng-template`/`ng-container`**: o codemod atravessa `ng-template`/`ng-container` para achar o pai real; para a **raiz** do template o pai está noutro componente e ele marca em "revisar" — se o pai for `grid-nogutter`, remova o `p-2` (foi o que deslocou a barra superior do Comercial em 14 px).
- `flex-none` não entra quando já existe `flex-1`/`grow` (o Tailwind, `important` nos presets, já vencia o `flex: 0 0 auto` do `.col-N`).
- Um `m-*`/`p-*` explícito do Tailwind já vencia o legado e é respeitado.
- `// grid-migration: skip` em qualquer lugar do arquivo (ou `--exclude <trecho>`) o protege por inteiro — use em modelos que guardam `'col-N'` como dado.
- O relatório tem `converted`, `orphans`, `strings`, `review` (classes dinâmicas, raízes, `flex-nowrap` removido) e `manual` (filhos de `flex-gap-N` sem `class`, pais não reconhecíveis de `setTemplateClasses`, contêineres sem filhos no template). Trate os manuais à mão.

### Execução

1. Dry-run com `--report` e leia o resumo (contêineres por modo, órfãos, strings, revisar, manuais).
2. `--write` em **lotes por feature** (branch/stash por lote), começando pelo código legado isolado; a cada lote: build, lint, `check:legacy-grid --report`, suíte. Só avance com zero movimento de conteúdo.
3. Itens "manual": `class="p-N"` em filhos de `flex-gap-N`; template literals; pais de `setTemplateClasses`.
4. Ao final: `check:legacy-grid --report` sem arquivos (exceto strings semânticas, que ele já ignora), suíte completa limpa.

## 4. Fase D — CSS legado fora e lint obrigatório (`≥ 21.10.0-next.7`)

1. Só depois da fase C concluída: `npm i --save-exact @ngx-smz/*@21.10.0-next.7` (não use `next.5`/`next.6`: `next.6` ainda tinha o cabeçalho athena/new-athena deslocado em < 1200 px). Reinicie o dev server e limpe `.angular/cache`.
2. `scripts/legacy-grid-baseline.json` = `[]` e `check:legacy-grid` no CI do app.
3. **Não remova seletores do app só porque a classe legada saiu dos templates**: `.grid` continua sendo gerado por componentes da lib e pelo próprio `grid grid-cols-12` do Tailwind (no Comercial, remover `.grid > div` deslocou 4 px por linha de formulário). Remova só o que ficou morto (`.ui-fluid`, `p-col-12` nos campos, regras de `.col-*`).
4. CSS de produção (`ng build --configuration production`): nenhuma ocorrência de `.col-`, `.grid-nogutter`, `.flex-gap-`, `.p-col`, `.ui-g`; o único `.grid` é `.grid{display:grid!important}` do Tailwind.
5. Suíte completa, **sem** recortar o cabeçalho: zero movimento de conteúdo; os únicos diffs aceitáveis são os blocos `grid grid-cols-*` do Tailwind que passaram a funcionar.
6. A partir daqui, `grid`, `grid-cols-*`, `gap-*` do Tailwind são o jeito normal de fazer layout novo.

## 5. Sintoma → causa → correção (regressões reais encontradas e como foram resolvidas)

| Sintoma na suíte | Causa | Correção |
|---|---|---|
| `col-span-NaN` nas classes; widgets com largura errada | layout persistido como `'col-12'` e lib `next.1/next.2` | lib `≥ next.3` normaliza em runtime |
| Campos com 1/12 da largura abaixo de `lg` | template só com `large`, sem base | lib `≥ next.3` (base `col-span-12`); `medium: { row: 6 }` se quiser dois por linha |
| Cluster do usuário na barra superior ~1rem à esquerda | `p-2` posto pelo codemod em raiz de template cujo pai (noutro componente) era `grid-nogutter` | lib `≥ next.6`; no app, conferir os itens "revisar" de raiz |
| Conteúdo sobe 1em por seção em páginas de detalhe | regra do app `.grid > div { margin-bottom: 1em }` deixou de casar | portar para `.app-row > div` + `--mark app-row` |
| Conteúdo desce 14/21 px após banners; botões 7 px à esquerda | filho com `padding` próprio no CSS do app recebia `gap-4 pb-2` | `--own-padding confirmation_action,info_action` → `grid grid-cols-12 -mt-2 -mx-2` |
| Cabeçalho ~8 px acima em < 1200 px após a fase D | `flex-nowrap` que o `.grid` legado anulava passou a valer | lib `≥ next.7`; codemod remove o token; no app, `grep 'flex flex-wrap[^"]*flex-nowrap'` |
| Caption de tabela passou de 2 linhas para 1 | `col` convertido com `min-w-0` | sem `min-w-0` em `col` (codemod atual) |
| `grid grid-cols-*` neutralizado antes da fase D | `.grid { display:flex !important }` legado | a partir de `next.1` a regra legada é `.grid:where(:not([class*="grid-cols-"]))`; some na fase D |
| Larguras erradas em widgets que usam `setTemplateClasses` no HTML | pai `.grid` legado é flex, pipe gera `col-span-N` | pai `grid grid-cols-12` (+ `gap-4`); codemod converte quando reconhece o pai |

## 6. Referências

- Exemplo completo de migração: smarza/Varejo_2026 PRs #31 (suíte), #32 (B), #33 (C), #34 (D); épica smarza/Varejo_2026#15.
- Lib: `CHANGELOG.md` (seções BREAKING de `21.10.0-next.1` e `next.5`), `e2e/helpers/geometry.ts` (padrão de geometria por caminho no DOM), `scripts/legacy-grid-migration-report*.json` (relatórios da própria lib).
- Pendências conhecidas fora da migração: cabeçalho athena/new-athena em < 1200 px (centralização e estouro em 375 px, pré-existentes) — smarza/ng-smz#51.
