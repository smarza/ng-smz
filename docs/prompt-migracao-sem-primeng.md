# Prompt: migrar um projeto consumidor para as libs SMZ sem PrimeNG

> Cole o texto abaixo (a partir de "Contexto") numa sessão do Claude aberta no projeto consumidor.

---

## Contexto

Este projeto usa as libs `@ngx-smz/core` e `@ngx-smz/layout` (e hoje depende de PrimeNG por causa delas). A lib SMZ foi migrada para **não depender mais de PrimeNG**: os componentes foram reescritos numa nova lib, `@ngx-smz/ui-kit` (Angular CDK + Tailwind, sem componentes de terceiros). Já foram publicadas versões de teste, todas **`21.9.0-next.2`**, na dist-tag **`next`** (o `latest` continua sendo a versão antiga com PrimeNG):

- `@ngx-smz/ui-kit@next` (novo)
- `@ngx-smz/core@next`
- `@ngx-smz/layout@next`

Compatível com **Angular 21** (peers `>=21 <22`). Os builders (`SmzUiBuilder`, `SmzTableBuilder`, `SmzFormBuilder`, dialogs etc.) mantêm a API pública; o que mudou é a infraestrutura de tema/estilo e os ícones.

## Objetivo

Fazer este projeto buildar, subir e funcionar usando as libs `next`, **sem nenhuma dependência de PrimeNG** (`primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`). Trabalhe em uma branch nova. Não publique nada e não faça push sem eu pedir.

## Passos

### 1. Dependências
- Remover do `package.json` (e do lockfile): `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui`, `primeicons`.
- Instalar: `@ngx-smz/ui-kit@next @ngx-smz/core@next @ngx-smz/layout@next` e também `@angular/cdk` (mesma major do Angular) e `@fortawesome/fontawesome-free` (se ainda não existir).
- Rodar `npm ls primeng @primeuix/themes` (ou equivalente) e garantir que nenhum pacote ainda puxa o PrimeNG.

### 2. Código TypeScript
- Remover todos os `import ... from 'primeng/...'` e `'@primeuix/...'`. Trocar por equivalentes:
  - `providePrimeNG({...})` → **remover** (não existe mais). O tema agora é CSS (passo 3).
  - `MessageService`/`ConfirmationService` do Prime → serviços do ui-kit/core (`SmzMessageService` do `@ngx-smz/ui-kit`; para toasts use `<ui-toast>`/`SmzToastContainerComponent`). Confirmações via dialogs do core.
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
  - `content`: incluir `...require('@ngx-smz/ui-kit/tailwind.content')` (Tailwind v3 ignora `content` vindo de preset).
  - O preset do kit mantém os nomes herdados (`bg-primary`, `text-color`, `text-muted-color`, `bg-surface-100`, `border-surface`, `rounded-border`) mapeados para os tokens do tema; os novos usam prefixo `ui-` (`bg-ui-primary`, `text-ui-fg`, `border-ui-line`).
- **Tema do app** (se o app tinha preset Prime com cores próprias, ex.: `definePreset(Aura, {...})`): criar um `src/theme.css` que sobrescreve os tokens do kit e adicioná-lo ao `styles` logo depois do `default.css`. Tokens são canais RGB separados por espaço:
  ```css
  :root { --smz-color-primary: 151 12 16; --smz-color-primary-hover: 134 11 15; --smz-color-primary-active: 111 9 12; --smz-color-focus: 151 12 16; }
  :root.app-dark { --smz-color-primary: 229 111 116; --smz-color-on-primary: 42 3 4; }
  ```
  Lista completa de tokens (cores, fontes, densidade, raios, sombras, motion) em `node_modules/@ngx-smz/ui-kit/themes/default.css`. O modo escuro responde a `:root.app-dark`, `:root.dark` ou `[data-smz-mode='dark']`.
- Trocar tema em runtime (ex.: cor primária escolhida pelo usuário): `SmzThemeService` do `@ngx-smz/ui-kit` (`setColors`, `setPrimaryPalette`, `reset`).
- CSS do projeto que referencie classes `.p-*` do Prime ou variáveis `--p-*` / `--primary-color` do Prime: reescrever com utilitários Tailwind ou tokens `rgb(var(--smz-color-...))`. Variáveis de layout herdadas (`--surface-border`, `--text-color`, ...) continuam existindo via `@ngx-smz/layout` (`layout.scss`).

### 4. Ícones
Trocar todo `pi pi-xxx` por Font Awesome (`fa-solid fa-xxx`; `fa-regular`/`fa-brands` quando aplicável), inclusive strings passadas aos builders (`.setIcon('pi pi-plus')`, `icon: 'pi pi-pencil'` em menus etc.). Mapeamentos mais comuns: `pi-times`→`fa-xmark`, `pi-search`→`fa-magnifying-glass`, `pi-cog`→`fa-gear`, `pi-home`→`fa-house`, `pi-exclamation-triangle`→`fa-triangle-exclamation`, `pi-exclamation-circle`→`fa-circle-exclamation`, `pi-info-circle`→`fa-circle-info`, `pi-check-circle`→`fa-circle-check`, `pi-sign-in`→`fa-right-to-bracket`, `pi-ellipsis-v`→`fa-ellipsis-vertical`, `pi-filter-slash`→`fa-filter-circle-xmark`, `pi-sort-amount-up-alt`→`fa-arrow-up-short-wide`, `pi-spin`→`fa-spin`, `pi-fw`→`fa-fw`. Demais nomes iguais (`pi-trash`→`fa-trash`, `pi-plus`→`fa-plus`...). Faça um grep final por `\bpi pi-|\bpi-[a-z]`.

### 5. Verificação
1. `grep -rE "primeng|@primeuix|primeflex|primeicons|tailwindcss-primeui|\bpi pi-" src package.json` → nada deve sobrar.
2. `ng build` (dev e produção) sem erros.
3. Subir o app e percorrer as telas principais: login, layout/menu/topbar, tabelas (ordenação, filtro, paginação, seleção, export), formulários (todos os tipos de campo, validação), dialogs, toasts, tooltips, popovers, árvores, upload. Procurar: controles sem estilo, ícones quebrados, overlays no lugar errado, modo escuro.
4. Rodar os testes/e2e existentes do projeto.

## Como reportar
- Liste: o que foi alterado, o que precisou de decisão minha, e **qualquer comportamento/visual que regrediu** ou componente sem equivalente — com arquivo, o que esperava e o que aconteceu. Esses relatos voltam para a lib (repositório `ng-smz`), então seja específico (versão, componente, passos para reproduzir, screenshot se visual).
- Se encontrar bug na lib, **não** contorne silenciosamente: relate. Correções entram numa nova versão `21.9.0-next.2` (basta reinstalar com `@next`).
