# Prompt: migrar um projeto consumidor para as libs SMZ sem PrimeNG

> Cole o texto abaixo (a partir de "Contexto") numa sessão do Claude aberta no projeto consumidor.

---

## Contexto

Este projeto usa as libs `@ngx-smz/core` e `@ngx-smz/layout` (e hoje depende de PrimeNG por causa delas). A lib SMZ foi migrada para **não depender mais de PrimeNG**: os componentes foram reescritos numa nova lib, `@ngx-smz/ui-kit` (Angular CDK + Tailwind, sem componentes de terceiros). Já foram publicadas versões de teste, todas **`21.10.0-next.10`**, na dist-tag **`next`** (o `latest` continua sendo a versão antiga com PrimeNG):

- `@ngx-smz/ui-kit@next` (novo)
- `@ngx-smz/core@next`
- `@ngx-smz/layout@next`

Compatível com **Angular 21** (peers `>=21 <22`). Os builders (`SmzUiBuilder`, `SmzTableBuilder`, `SmzFormBuilder`, dialogs etc.) mantêm a API pública; o que mudou é a infraestrutura de tema/estilo e os ícones.

## Objetivo

Fazer este projeto buildar, subir e funcionar usando as libs `next`, **sem nenhuma dependência de PrimeNG** (`primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`). Trabalhe em uma branch nova. Não publique nada, não faça push e não faça commit sem eu pedir. **A funcionalidade deve permanecer exatamente a mesma** (o visual deve ficar equivalente ao anterior); a migração é de infraestrutura de UI, não de comportamento.

## Passos

### 0. Baseline "antes" (faça ANTES de mexer em qualquer coisa)
Crie uma pasta temporária **fora do código versionado** (ex.: `.migracao-visual/` — adicione ao `.git/info/exclude` ou apague no fim; não deve ir para commit) com as subpastas `antes/` e `depois/`.
1. Com o projeto ainda no estado original (PrimeNG), faça o build e suba o app.
2. Liste as telas/fluxos principais (login, layout/menu/topbar, cada página, tabelas, formulários, dialogs, toasts, tooltips, popovers/menus, árvores, upload, modo escuro se existir) e escreva essa lista em `.migracao-visual/telas.md`, com o passo a passo para chegar em cada estado (ex.: "abrir dialog de remoção: clicar na lixeira da linha").
3. Tire um screenshot de cada tela/estado (incluindo estados abertos: dialog, menu popup, dropdown, erro de validação, hover/seleção relevantes) e salve em `antes/` com nomes estáveis (`01-login.png`, `05-dialog-remover.png`...). Use sempre o mesmo tamanho de viewport (ex.: 1440x900).
4. Se o backend não estiver disponível, simule as respostas da API (ex.: stub de `window.fetch` no navegador) para alcançar as telas; registre isso em `telas.md`.
5. Anote também o comportamento funcional de cada fluxo (o que acontece ao clicar, validar, ordenar, filtrar, exportar) — será a referência para provar que nada mudou.

### 1. Dependências
- Remover do `package.json` (e do lockfile): `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`.
- Instalar (fixe a versão): `@ngx-smz/ui-kit@21.10.0-next.10 @ngx-smz/core@21.10.0-next.10 @ngx-smz/layout@21.10.0-next.10` e também `@angular/cdk` (mesma major do Angular) e `@fortawesome/fontawesome-free` (se ainda não existir).
- Rodar `npm ls primeng @primeuix/themes` (ou equivalente) e garantir que nenhum pacote ainda puxa o PrimeNG.

### 2. Código TypeScript
- Remover todos os `import ... from 'primeng/...'` e `'@primeuix/...'`. Trocar por equivalentes:
  - `providePrimeNG({...})` → **remover** (não existe mais). O tema agora é CSS (passo 3).
  - `MessageService`/`ConfirmationService` do Prime → serviços do ui-kit/core (`SmzMessageService` do `@ngx-smz/ui-kit`; para toasts use `<ui-toast>`/`SmzToastContainerComponent`). Confirmações via dialogs do core.
  - `pTemplate` → `smzTemplate="nome"` com `SmzTemplateDirective` importado no componente; `pButton`/`<p-button (onClick)>` → `<button smzButton (click)>`; `<p-menu>` → `<ui-menu>`; `<p-toggleswitch>` → `<ui-toggle-switch>`.
  - `PrimeNG` (config) → `SmzLocaleService` do `@ngx-smz/ui-kit` (`translation`, `filterMatchModeOptions`, `setTranslation`).
  - Tipos `MenuItem`, `TreeNode`, `SelectItem`, `FilterMetadata` do Prime → `SmzUiMenuItem`, `SmzUiTreeNode`, `SmzSelectItem`, tipos de filtro do `@ngx-smz/ui-kit`.
  - Componentes Prime usados direto em templates (`p-button`, `p-dropdown`/`p-select`, `p-dialog`, `p-table`, `p-calendar`/`p-datepicker`...) → equivalentes `ui-*`/`smz*` do kit (ex.: `<button smzButton>`, `<ui-select>`, `<ui-date-picker>`, `<ui-multi-select>`, `<ui-checkbox>`, `<ui-radio-button>`, `<ui-dialog>`, `<ui-popover>`, `<ui-tabs>`, `<ui-accordion>`...). A lista completa e exemplos estão em `node_modules/@ngx-smz/ui-kit` (typings) e na página `/ui-kit` do app `demos` do repositório ng-smz. Se um componente não tiver equivalente, **me avise** em vez de inventar.
- Para tudo que for só configuração via builders do SMZ, nada muda.

### 3. Tema e estilos (substitui o tema do PrimeNG)
- `angular.json` → `styles` (nesta ordem, antes do `styles.scss` do app):
  - `node_modules/@ngx-smz/ui-kit/themes/default.css` (tema base; ou um tema próprio — ver abaixo)
  - `node_modules/@angular/cdk/overlay-prebuilt.css`
- Fonte de ícones: importar o CSS do Font Awesome (a core traz `resources/assets/scss/fontawesome-free.scss`, ou use `@fortawesome/fontawesome-free/css/all.min.css`). Remover qualquer import de `primeicons`.
- **Tailwind (v3)** — `tailwind.config.js`:
  - remover `plugins: [PrimeUI]` / `tailwindcss-primeui`;
  - `presets`: manter o preset da core e **adicionar** `require('@ngx-smz/ui-kit/tailwind.preset.js')`;
  - `content`: incluir `...require('@ngx-smz/ui-kit/tailwind.content')` (Tailwind v3 ignora `content` vindo de preset). Isso exige `next.3` ou superior (nas anteriores o `require` falha com "subpath is not defined by exports");
  - se o `tailwind.config.js` for ESM (`"type": "module"` no `package.json`, `export default`), `require` não existe: use `import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);`;
  - **escalas `primary-50..950` e `surface-0..950`**: antes vinham do `tailwindcss-primeui`; o preset do kit só traz `primary` (DEFAULT) e uma escala `surface` fixa (slate). Se o app usa classes como `bg-primary-950`, `border-surface-800`, `text-primary-300` com paleta própria, reestenda essas escalas em `theme.extend.colors`. Sugestão que preserva opacidade (`/50`): definir no `theme.css` variáveis em canais RGB (`--app-primary-500-rgb: 66 200 122`) e mapear `500: 'rgb(var(--app-primary-500-rgb) / <alpha-value>)'`. Faça `grep -rhoE "(primary|surface)-[0-9]+" src` para saber o que o app realmente usa;
  - remova também a ordem de camadas do Prime em `tailwind.css` (`@layer tailwind-base, primeng, tailwind-utilities`), deixando só `@tailwind base; @tailwind components; @tailwind utilities;`.
  - O preset do kit mantém os nomes herdados (`bg-primary`, `text-color`, `text-muted-color`, `bg-surface-100`, `border-surface`, `rounded-border`) mapeados para os tokens do tema; os novos usam prefixo `ui-` (`bg-ui-primary`, `text-ui-fg`, `border-ui-line`).
- **Tema do app** (se o app tinha preset Prime com cores próprias, ex.: `definePreset(Aura, {...})`): criar um `src/theme.css` que sobrescreve os tokens do kit e adicioná-lo ao `styles` logo depois do `default.css`. Tokens são canais RGB separados por espaço:
  ```css
  :root { --smz-color-primary: 151 12 16; --smz-color-primary-hover: 134 11 15; --smz-color-primary-active: 111 9 12; --smz-color-focus: 151 12 16; }
  :root.app-dark { --smz-color-primary: 229 111 116; --smz-color-on-primary: 42 3 4; }
  ```
  Lista completa de tokens (cores, fontes, densidade, raios, sombras, motion) em `node_modules/@ngx-smz/ui-kit/themes/default.css`. O modo escuro responde a `:root.app-dark`, `:root.dark` ou `[data-smz-mode='dark']`.
- Trocar tema em runtime (ex.: cor primária escolhida pelo usuário): `SmzThemeService` do `@ngx-smz/ui-kit` (`setColors`, `setPrimaryPalette`, `reset`).
- **Preset do Prime do app** (`definePreset(Aura, ...)`, `design-tokens`): o preset some, mas o CSS próprio do app costuma depender das variáveis `--p-*` que ele gerava (`--p-surface-800`, `--p-primary-color`, `--p-content-border-radius`, tokens `extend` customizados...). Faça `grep -rnE "var\(--p-" src tailwind.config.js` e defina cada uma no `theme.css` (de preferência renomeando para um prefixo do app, ex.: `--app-*`), com os mesmos valores que o preset resolvia.
- CSS do projeto que referencie classes `.p-*` do Prime ou variáveis `--primary-color` do Prime: reescrever com utilitários Tailwind ou tokens `rgb(var(--smz-color-...))`. **Não apague `.p-*` às cegas**: a tabela do core continua emitindo `.p-datatable*`, então overrides de tabela seguem valendo; já `.p-button`, `.p-inputtext`, `.p-select`, `.p-card` etc. não existem mais (botões agora são `button[smzButton]`). Confira o DOM no navegador antes de decidir. Remova também overrides que existiam só por causa do PrimeFlex (ex.: `.grid { display: flex !important }` e os `!important` que o contornavam). Variáveis de layout herdadas (`--surface-border`, `--text-color`, ...) continuam existindo via `@ngx-smz/layout` (`layout.scss`).

### 4. Ícones
Trocar todo `pi pi-xxx` por Font Awesome (`fa-solid fa-xxx`; `fa-regular`/`fa-brands` quando aplicável), inclusive strings passadas aos builders (`.setIcon('pi pi-plus')`, `icon: 'pi pi-pencil'` em menus etc.). Mapeamentos mais comuns: `pi-times`→`fa-xmark`, `pi-search`→`fa-magnifying-glass`, `pi-cog`→`fa-gear`, `pi-home`→`fa-house`, `pi-exclamation-triangle`→`fa-triangle-exclamation`, `pi-exclamation-circle`→`fa-circle-exclamation`, `pi-info-circle`→`fa-circle-info`, `pi-check-circle`→`fa-circle-check`, `pi-sign-in`→`fa-right-to-bracket`, `pi-ellipsis-v`→`fa-ellipsis-vertical`, `pi-filter-slash`→`fa-filter-circle-xmark`, `pi-sort-amount-up-alt`→`fa-arrow-up-short-wide`, `pi-spin`→`fa-spin`, `pi-fw`→`fa-fw`. Demais nomes iguais (`pi-trash`→`fa-trash`, `pi-plus`→`fa-plus`...). Faça um grep final por `\bpi pi-|\bpi-[a-z]`.

### 5. Verificação
1. `grep -rE "primeng|@primeuix|primeflex|primeicons|tailwindcss-primeui|\bpi pi-" src package.json tailwind.config.js angular.json` → nada deve sobrar (cuidado com falsos positivos de nomes próprios que contenham `pi-`; confira o contexto).
2. `npm ls primeng @primeuix/themes` vazio; `ng build` em **dev e produção** sem erros; `npm run lint` se existir.
3. Subir o app e percorrer as telas principais: login, layout/menu/topbar, tabelas (ordenação, filtro, paginação, seleção, export), formulários (todos os tipos de campo, validação), **dialogs do core (`SmzDialogBuilder`)**, menus popup, toggles, toasts, tooltips, popovers, árvores, upload. Procurar: controles sem estilo, ícones quebrados, overlays no lugar errado, painéis sem fundo/borda, modo escuro. O `ng build` **não** detecta nada disso; só abrindo o app. Sem backend, simule a API (stub de `fetch`) para chegar às telas.
4. Rodar os testes/e2e existentes do projeto.

### 6. Comparação visual e funcional antes × depois
1. Repita **exatamente** os passos de `telas.md` (mesmo viewport, mesmos dados simulados) e salve os screenshots em `.migracao-visual/depois/` com os mesmos nomes de `antes/`.
2. Compare cada par. Diferenças irrelevantes (anti-aliasing, glifo de ícone equivalente) são aceitáveis; **não** são aceitáveis: perda de fundo/borda/sombra, espaçamento ou alinhamento diferente, cor diferente, ícone ausente, overlay/popup mal posicionado, componente com tamanho diferente.
3. Compare também o **comportamento**: cada fluxo anotado no passo 0 deve produzir o mesmo resultado (ordenar, filtrar, exportar, validar, abrir/fechar dialog, ações de linha...). Qualquer diferença funcional é regressão e deve ser corrigida ou reportada, nunca aceita em silêncio.
4. Para cada divergência: corrija no app se for do projeto (CSS/uso do componente) ou reporte se for da lib (ver abaixo). Refaça os screenshots afetados até ficarem equivalentes.
5. Gere `.migracao-visual/comparativo.md` com uma tabela tela × (antes, depois, status: igual / diferença aceita / regressão) e mostre-a a mim. Ao final **apague a pasta `.migracao-visual/`** (ou mantenha fora do git) — ela não deve entrar em commit.

## Como reportar
- Liste: o que foi alterado (incluindo o resultado do passo 6, com o `comparativo.md`), o que precisou de decisão minha, e **qualquer comportamento/visual que regrediu** ou componente sem equivalente — com arquivo, o que esperava e o que aconteceu. Esses relatos voltam para a lib (repositório `ng-smz`), então seja específico (versão, componente, passos para reproduzir, screenshot se visual).
- Se encontrar bug na lib, **não** contorne silenciosamente: relate. Correções entram numa nova versão `next` (basta reinstalar a versão indicada). Para cada problema, diga se é do projeto ou da lib; um exemplo recorrente de bug de lib é componente do core que ainda emite classes `p-*` sem CSS correspondente (ex.: dialogs sem fundo). Não faça commit nem push sem eu pedir.
- Mapeamento Prime → kit para templates com componentes Prime direto: `docs/mapeamento-prime-para-kit.md`.
