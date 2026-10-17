# Guia de migração: fim do grid legado (clone do primeflex)

Épica [smarza/ng-smz#26](https://github.com/smarza/ng-smz/issues/26). A `@ngx-smz/core` deixa de publicar o CSS `prime-grid` (`.grid`, `.grid-nogutter`, `.col`, `.col-N`, `lg:col-N`, `flex-gap-N`...). A lib e os consumidores passam a usar **somente Tailwind**. Sem camada de compatibilidade.

Fases (cada uma publicada como `21.10.0-next.N` na tag `next`):

| Fase | Lib | Consumidor |
|---|---|---|
| A | rede de proteção (`e2e/layout`, `check:legacy-grid`) | baseline de geometria/visual própria |
| **B** | **API `row: N`** (este guia, seção 1) | regex nos `.ts` (seção 1) |
| C | templates internos migrados | templates do app (seção 2) |
| D | CSS removido, lint obrigatório, release | estilos residuais e lint (seção 3) |

## 1. BREAKING (21.10.0): `row: 'col-N'` vira número de colunas

### O que muda

- `SmzResponsive.row` passa a ser `SmzColumns = 1 | 2 | … | 12`. Strings (`'col-6'`) são **erro de compilação**.
- `setLayout(breakpoint, 'col-N')` e `useLayout(campo, breakpoint, 'col-N')` passam a receber o número: `setLayout('EXTRA_SMALL', 12)`.
- `horizontalAlignment` e `verticalAlignment` foram **removidos** de `SmzResponsive`/`SmzTemplate`: nunca geraram classes válidas (saía `justify-col-`), portanto nenhuma tela muda.
- `'col'` e `'col-auto'` deixam de existir; `setLayout(bp)` sem número equivale a `12`.

### Classes geradas (internas, fora da API)

| `row` no breakpoint | formulário/grupo/feature (`grid grid-cols-12 gap-4`) | dialog (`styleClass` do container) |
|---|---|---|
| `extraSmall: N` | `col-span-N` | `w-N/12` (`w-full` para 12) |
| `small: N` | `sm:col-span-N` | `sm:w-N/12` |
| `medium: N` | `md:col-span-N` | `md:w-N/12` |
| `large: N` | `lg:col-span-N` | `lg:w-N/12` |
| `extraLarge: N` | `xl:col-span-N` | `xl:w-N/12` |

Os breakpoints continuam 576/768/992/1200 px. O gutter de 1rem do legado (padding 0,5rem + margem −0,5rem) vira `gap-4`, com a **mesma largura de conteúdo** para qualquer N (`N/12·W + N/12·1rem − 1rem` nos dois modelos). Como as classes são montadas em runtime, o preset do `@ngx-smz/ui-kit` traz a `safelist` necessária; o app só precisa continuar usando `presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')]`.

- **Base abaixo do primeiro breakpoint (21.10.0-next.3):** um template sem `extraSmall` (ex.: só `large: { row: 4 }`) recebe `col-span-12`: o campo ocupa a linha inteira até `lg`. No legado o `col` do wrapper dividia a linha com os vizinhos (em 375px davam campos de ~90px). É uma mudança de UX intencional, **aprovada pelo Comercial em 17/10/2026** ("campos abaixo de 992 px como linha inteira"); quem quiser dois por linha em telas médias declara `medium: { row: 6 }`.
- **Layouts persistidos (JSON/API) com `'col-N'`:** continuam funcionando — a lib normaliza em runtime (`'col-N'`, `'N'`, `'col'`/`'col-auto'` → 12); valores inválidos são ignorados com `console.warn` em dev. O tipo público segue sendo o número.

### Passo a passo no consumidor

1. `npm i @ngx-smz/ui-kit@next @ngx-smz/core@next @ngx-smz/layout@next` (≥ `21.10.0-next.1`).
2. Nos arquivos `.ts`, substituir (regex):
   - `row:\s*'col-(\d+)'` → `row: $1`
   - `(setLayout|useLayout)\(([^()]*?)'col-(\d+)'\)` → `$1($2$3)`
3. Remover as linhas `horizontalAlignment:` e `verticalAlignment:` das configs (`formTemplates`, `groupTemplates`, `inputTemplates`, `featureTemplate`, `dialogTemplate`). Objetos de breakpoint que ficarem vazios (`extraSmall: {}`) podem ser apagados.
4. `ng build`: o tipo acusa qualquer string remanescente.
5. Rodar a suíte de baseline do app: **nenhum diff** de geometria.

Nesta fase **não** mexa em templates HTML (`grid`, `col-*`): isso é a fase C e depende do CSS legado continuar presente.

## 2. Fase C: templates (tabela de conversão)

**Antes de converter qualquer template, procure no CSS do app regras keyed nas classes legadas:**

```bash
grep -rnE "\.grid|\.grid-nogutter|\.col|\[class\*=col|\.col-[0-9]+|\.ui-fluid|\.p-col" src --include=*.scss --include=*.css
```

Cada uma delas (ex.: `.grid > div { margin-bottom: 1em }`) deixa de casar quando o template perde a classe `grid`, e o resultado é um deslocamento de conteúdo que o codemod **não pode** prever (caso real do Comercial: 14 px por seção). Porte a regra para uma classe semântica própria (`.app-row > div`) ou torne o espaçamento explícito no template (`mb-4`), e só então rode o codemod.


| Legado | Tailwind |
|---|---|
| contêiner `grid` cujos filhos são só `col-N` | `grid grid-cols-12 gap-4` |
| idem com `grid-nogutter` | `grid grid-cols-12` |
| `col-N` | `col-span-N` (+ `min-w-0` se o conteúdo puder estourar) |
| `sm:/md:/lg:/xl:col-N` | `sm:/md:/lg:/xl:col-span-N` |
| contêiner com `col` (preenche o resto) ou `col-fixed` | `flex flex-wrap gap-4` (`gap-0` se `grid-nogutter`) |
| `col` nesse contêiner | `flex-1 basis-0 min-w-0` |
| `col-fixed` | `flex-none` |
| `col-offset-N` | `col-start-(N+1)` em grid |
| `flex-gap-1/2/4` | `gap-2/4/8` no contêiner |
| `p-grid`, `p-col-*`, `p-fluid`, `ui-fluid` | remover |

Casos para revisão manual (o `check:legacy-grid --report` lista os "dinâmicos"): classes montadas em `[ngClass]`/strings TS; mistura de `col-N` com `col` solto no mesmo contêiner; colunas com fundo/borda/sombra (o padding legado ficava *dentro* da caixa e o `gap` fica *fora*); blocos que já usam `grid grid-cols-*` do Tailwind (hoje neutralizados pelo `.grid { display:flex !important }` e que passam a funcionar na fase D).

### Como o codemod decide (fase C) e os detalhes que garantem diff zero

`node scripts/migrate-grid.mjs <pasta> [--write] [--report out.json]` (copie o script para o consumidor).

- **Grid só quando é seguro**: todos os filhos com caixa são `col-N` **e** o contêiner não tem `justify-center/end/between/around` (em CSS Grid o `justify-*` não centra colunas que não somam 12). Caso contrário, flex: `col` → `flex-1` (sem `min-w-0`: o legado não encolhia abaixo do conteúdo), `col-fixed` → `flex-none`, `col-N` → `w-N/12 flex-none`.
- **Gutter do `grid` puro**: o legado dava padding 0,5rem às colunas e margem −0,5rem ao contêiner **só em cima/esquerda/direita**. Grid: `gap-4 pb-2`; flex: `-mt-2 -mx-2` + `p-2` nas colunas. Um `m-*`/`p-*` explícito do Tailwind já vencia o legado e é respeitado.
- **`flex-gap-N`**: padding N em **todos** os filhos + margem −N nos 4 lados → `-m-N` no contêiner e `p-N` em cada filho (um `gap` daria altura diferente em linhas únicas). Filhos sem atributo `class` vão para o relatório **manual** (acrescente `class="p-N"`).
- **Órfãos** (`col`/`col-N` fora de contêiner legado): `flex-1 basis-0 p-2` / `w-N/12 flex-none p-2`; em `input`/`textarea`/`select`/`smzInputText` só `py-2` (o padding horizontal vem da diretiva). `flex-none` não é adicionado se já existe `flex-1`/`grow` (o Tailwind, `important` nos presets, já vencia o `flex: 0 0 auto` legado).
- **Quem usa o pipe `setTemplateClasses` no próprio HTML** (ex.: widgets de dashboard com `[ngClass]="template | setTemplateClasses : ['row']"`): desde 21.10 o pipe gera `col-span-N`, que **só funciona dentro de `grid grid-cols-12`**. Com pai `.grid` legado (flex) as larguras saem erradas em silêncio. O codemod converte o pai para `grid grid-cols-12` (+ `gap-4` quando havia gutter) e avisa em "manual" quando o pai não é um contêiner legado reconhecível. (Achado do Comercial em `dashboard-page.component.html`.)
- **Raiz do template e `ng-template`/`ng-container`**: o pai real de um elemento pode estar noutro componente (raiz do template) ou acima de um `ng-template`. O codemod atravessa `ng-template`/`ng-container`; para a raiz ele **não sabe** se o pai é `grid-nogutter` (padding 0) e marca em "revisar": confira o pai no componente que usa esse template e remova o `p-2` se for o caso (foi o que deslocou a barra superior do Comercial em 14 px).
- **`--mark <classe>`**: acrescenta um token (ex.: `app-row`) a todo contêiner convertido, para portar as regras do app que eram keyed em `.grid` (`.grid > div` → `.app-row > div`) sem editar template por template.
- **`--own-padding a,b`**: filhos cujo CSS do app define `padding` próprio (ex.: banners `confirmation_action`) anulavam o padding do `.col`; para eles o gutter legado era só a margem negativa, e o contêiner vira `grid grid-cols-12 -mt-2 -mx-2` (sem `gap`/`pb-2`). Sem essa lista o codemod somaria 14 px. (Achado do Comercial.)
- **`flex-nowrap` junto de `grid` legado**: o `.grid` impunha `flex-wrap: wrap !important`, então um `flex-nowrap`/`flex-wrap-reverse` no mesmo elemento nunca teve efeito. O codemod o remove (e lista em "revisar"); se ficasse, ao sair o CSS legado ele "acordaria" e mudaria o layout (caso real: cabeçalho do Comercial 8 px acima em < 1200 px).
- **Dados que parecem classes**: valores em `id:`/`value:`/`key:` (ex.: opções de layout persistidas `{ id: 'col-6' }`) não são traduzidos; para proteger um arquivo inteiro, ponha o comentário `// grid-migration: skip` nele ou use `--exclude <trecho-do-caminho>`.
- **Strings TS e `[ngClass]`**: traduzidas token a token como flex/nogutter; uniões de tipo (`'col-6' | ...`) e `role="grid"` são ignoradas.
- O relatório lista `review` (classes dinâmicas no contêiner/filhos: conferir) e `manual` (o que o script não faz). Valide **sempre** com a suíte de geometria/visual antes de regravar baselines.

## 3. Fase D (21.10.0-next.5): CSS removido e lint obrigatório

A partir de `21.10.0-next.5` a `@ngx-smz/core` **não publica mais** `prime-grid/_grid.scss` nem `flex-gap-*`. Qualquer classe legada restante no app deixa de ter efeito.

1. Atualize para `>= 21.10.0-next.5` **só depois** de concluir a fase C no app (templates convertidos e baseline sem diff).
2. `npm run check:legacy-grid` com `scripts/legacy-grid-baseline.json` = `[]` no CI (copie `scripts/check-legacy-grid.mjs`; detecção por token, ordem/vizinhança irrelevantes; strings semânticas como `setWidth('col-6')` de documentos são ignoradas).
3. Confira no CSS de produção que não existe `.col-` nem `.grid{display:flex` (o script já verifica os SCSS da lib).
4. **Não remova seletores do app só porque a classe legada saiu dos templates**: confira se algum componente da lib (ou o próprio `grid grid-cols-12` do Tailwind) ainda gera a mesma classe. No Comercial, remover `.grid > div { margin-bottom: 1em }` deslocou 4 px por linha de formulário porque `.grid` continua existindo via Tailwind dentro dos cartões; a regra foi mantida (`.grid > div, .app-row > div`).
5. Remova estilos do app que só existiam por causa do legado (`.grid > div`, `.ui-fluid`, `p-col-12` nos campos) e rode a suíte de baseline: o único diff esperado são blocos que já usavam `grid grid-cols-*` do Tailwind (antes neutralizados) — valide-os como mudança intencional.
6. `grid`, `grid-cols-*`, `gap-*` do Tailwind passam a ser o jeito normal de fazer layout novo.
