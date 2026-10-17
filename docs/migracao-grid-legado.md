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

- **Base abaixo do primeiro breakpoint (21.10.0-next.3):** um template sem `extraSmall` (ex.: só `large: { row: 4 }`) recebe `col-span-12`: o campo ocupa a linha inteira até `lg`. No legado o `col` do wrapper dividia a linha com os vizinhos (em 375px davam campos de ~90px). É uma mudança de UX intencional; quem quiser dois por linha em telas médias declara `medium: { row: 6 }`.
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

## 3. Fase D: lint e CSS

- `npm run check:legacy-grid` (copie `scripts/check-legacy-grid.mjs` da lib; detecção por token, ordem/vizinhança irrelevantes) com baseline zerado no CI.
- Conferir no CSS de produção que não existe `.col-` nem `.grid{display:flex`.
- Remover estilos do app que só existiam por causa do legado (`.grid > div`, `.ui-fluid`, `p-col-12` nos campos).
