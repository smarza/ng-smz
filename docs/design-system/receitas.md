# Receitas de tema

Cada receita diz o que editar no arquivo de tema para obter uma mudança de aparência. Os caminhos são tokens reais do catálogo ([`catalogo.md`](./catalogo.md)); a forma do arquivo e como aplicá-lo estão em [`contrato.md`](./contrato.md).

Convenções:

- Os trechos mostram só a parte do arquivo que a receita toca. Junte-os em um único `defineSmzTheme({ … })` em `src/app/app.theme.ts`.
- Prefira o token semântico quando a mudança vale para o app todo, e o token de componente quando vale para um componente só.
- Todo valor é uma `string`. Uma referência a outro token vai entre chaves: `'{color.surface.3}'`.
- Depois de editar, confira na galeria (`design-system/gallery/<id>`). O id de cada componente está no catálogo.

## Índice

| # | Para mudar | Edite |
|---|---|---|
| 1 | Cor primária | `semantic.color.primary.*`, `semantic.color.focus` |
| 2 | Valores do modo escuro | `semantic.dark.*`, `components.dark.*` |
| 3 | Fundo de campo e fundo de cartão | `components.input.background`, `components.card.background` |
| 4 | Raio dos cantos | `semantic.radius.*` |
| 5 | Altura dos controles | `semantic.control.height.*` |
| 6 | Densidade | `density` |
| 7 | Fonte | `semantic.font.sans`, `components.layout.fontFamily` |
| 8 | Tamanho de fonte e raiz de 14px | `semantic.text.*`, `base.rootFontSize` |
| 9 | Peso da fonte do botão | `components.button.fontWeight` |
| 10 | Variante padrão do botão | `defaults.button` |
| 11 | Botões de fechar e maximizar do diálogo | `components.dialog.action.*`, `components.dynamicDialog.action.*` |
| 12 | Botão de cancelar da confirmação e dos diálogos, botão fechar | `defaults.confirmDialog`, `defaults.dialog` |
| 13 | Cabeçalho da tabela | `components.table.header.*` |
| 14 | Linhas ímpares e pares da tabela | `components.table.row.odd.background`, `components.table.row.even.background` |
| 15 | Linha sob o ponteiro e linha selecionada | `components.table.row.hover.background`, `components.table.row.selected.*` |
| 16 | Página atual do paginador | `components.paginator.page.current.*`, `components.table.paginator.page.current.*` |
| 17 | Largura, distância e sombra dos painéis de overlay | `semantic.shadow.overlay`, `components.<componente>.panel.*` |
| 18 | Caixa do checkbox e do radio | `components.checkbox.box.*`, `components.radioButton.box.*` |
| 19 | Opacidade de desabilitado | `semantic.opacity.disabled` |
| 20 | Raio pílula | `semantic.radius.pill` |
| 21 | Topbar | `components.layout.topbar.*` |
| 22 | Sidebar e menu lateral | `components.layout.sidebar.*`, `components.layout.menu.*` |
| 23 | Toast | `components.toast.*` |
| 24 | Anel de foco | `semantic.color.focus`, `components.<componente>.focus.ringColor` |
| 25 | Tema diferente em uma área | diretiva `[smzTheme]` |
| 26 | Partir de um preset | `extends` |
| 27 | Menu popup | `components.menu.*` |
| 28 | Paleta primitiva | `primitive.<paleta>.<tom>` |
| 29 | Ligar o editor de tema em desenvolvimento | `SmzUiBuilder.enableThemeEditor()` |
| 30 | Deixar o usuário final mudar cor primária, modo, densidade e escala | `SmzUiBuilder.enableEndUserTheme()` |
| 31 | Aplicar um JSON exportado pelo editor | `npx smz-theme apply` |
| 32 | Nome do checkbox do formulário em cima ou ao lado da caixa | `defaults.form.checkbox.labelPosition` |
| 33 | Imagem e título do aviso de lista vazia | `components.dataInfo.*` |
| 34 | Altura do botão arredondado só com ícone | `components.button.<tamanho>.iconOnly.rounded.height` |
| 35 | Largura máxima do conteúdo da casca | `components.layout.content.maxWidth` |
| 36 | Padding do cabeçalho e do rodapé do diálogo do core | `components.dynamicDialog.header.padding`, `components.dynamicDialog.footer.padding` |

## 1. Cor primária

Edite `semantic.color.primary` (`default`, `hover`, `active`, `contrast`) e `semantic.color.focus`. `contrast` é o texto sobre a primária: confira o contraste AA do par.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    light: {
      color: {
        primary: { default: '#7c3aed', hover: '#6d28d9', active: '#5b21b6', contrast: '#ffffff' },
        focus: '#7c3aed',
      },
    },
    dark: {
      color: {
        primary: { default: '#a78bfa', hover: '#c4b5fd', active: '#ddd6fe', contrast: '#1e1b4b' },
        focus: '#a78bfa',
      },
    },
  },
});
```

Com uma paleta do catálogo, use referências: `default: '{violet.600}'`.

## 2. Valores do modo escuro

Tudo o que está dentro de `dark` vale só no modo escuro. Serve para `semantic` e para `components`.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    dark: {
      color: {
        surface: { 0: '#0b1220', 1: '#111a2c', 2: '#18233a', 3: '#22304d' },
        line: { default: '#22304d', strong: '#31436a' },
      },
    },
  },
  components: {
    dark: { card: { shadow: 'none' } },
  },
});
```

## 3. Fundo de campo e fundo de cartão

Os dois apontam para `color.surface.1` por padrão. Para separá-los, edite os tokens de componente. Os campos compostos (select, multi-select, date-picker, auto-complete, input-number, input-mask, password, tree-select) apontam para `input.background`, então mudam junto.

```ts
export const appTheme = defineSmzTheme({
  components: {
    input: { background: '{color.surface.0}' },
    card: { background: '{color.surface.1}' },
  },
});
```

Não existe um token semântico de fundo de campo (`color.field`, citado no ADR): o ponto único é `components.input.background`.

## 4. Raio dos cantos

`radius.control` vale para botão, campo e item de lista; `radius.card` para cartões e painéis; `radius.overlay` para painel de select, menu e diálogo.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    radius: { control: '0.25rem', card: '0.5rem', overlay: '0.5rem' },
  },
});
```

Para um componente só: `components: { button: { radius: '0' } }`.

## 5. Altura dos controles

`control.height.sm`, `md` e `lg` definem a altura de botões e campos em cada tamanho. `control.paddingX.*` define o padding horizontal.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    control: {
      height: { sm: '1.75rem', md: '2.25rem', lg: '2.75rem' },
      paddingX: { md: '0.875rem' },
    },
  },
});
```

## 6. Densidade

`density` troca altura e padding dos controles para os valores `compact` ou `comfortable` do catálogo, sem redefinir cada token.

```ts
export const appTheme = defineSmzTheme({
  density: 'compact',
});
```

Em runtime: `inject(SmzThemeService).setDensity('comfortable')`. Com densidade diferente de `normal`, o bloco de densidade do CSS vence os valores de `control.height.*` e `control.paddingX.md` definidos no tema (receita 5); use uma das duas formas.

## 7. Fonte

`font.sans` é a família dos componentes. A casca do `@ngx-smz/layout` aplica `layout.fontFamily` no `body` (padrão `'Lato', sans-serif`). Carregar o arquivo da fonte continua sendo tarefa do app.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    font: { sans: "'Inter', system-ui, sans-serif" },
  },
  components: {
    layout: { fontFamily: '{font.sans}' },
  },
});
```

## 8. Tamanho de fonte e raiz de 14px

`text.xs` a `text.xl` são a escala de tamanhos; `text.leading` é a altura de linha. Um app cuja raiz não é 16px declara `base.rootFontSize` e o motor converte as dimensões em `rem`.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    text: { md: '0.9375rem' },
  },
  base: { rootFontSize: 14, scale: 1 },
});
```

## 9. Peso da fonte do botão

```ts
export const appTheme = defineSmzTheme({
  components: {
    button: { fontWeight: '400' },
  },
});
```

## 10. Variante padrão do botão

`defaults.button` define o valor dos inputs `severity`, `variant`, `size` e `rounded` quando o template não os informa. Não é token: chega aos componentes por `provideSmzTheme` ou pelo builder do core, não pelo CSS.

```ts
export const appTheme = defineSmzTheme({
  defaults: {
    button: { variant: 'outlined', size: 'sm' },
  },
});
```

## 11. Botões de fechar e maximizar do diálogo

Os botões do cabeçalho do diálogo do kit leem `dialog.action.*`. O diálogo do core (`smz-dialogs`) lê `dynamicDialog.action.*`, cujos padrões apontam para os do kit; `size` e `hover.color` só existem no grupo do core.

```ts
export const appTheme = defineSmzTheme({
  components: {
    dialog: {
      action: {
        radius: '{radius.control}',
        color: '{color.fg.default}',
        hover: { background: '{color.surface.3}' },
      },
    },
    dynamicDialog: {
      action: { size: '2.25rem', hover: { color: '{color.danger.default}' } },
    },
  },
});
```

## 12. Botão de cancelar da confirmação e dos diálogos, botão fechar

A confirmação do kit (`SmzConfirmationService`) lê `defaults.confirmDialog`: `rejectSeverity`, `rejectVariant`, `acceptSeverity`.

```ts
export const appTheme = defineSmzTheme({
  defaults: {
    confirmDialog: { rejectVariant: 'text', rejectSeverity: 'secondary', acceptSeverity: 'danger' },
  },
});
```

O botão Cancelar dos diálogos do core (`SmzDialogBuilder`) e o botão fechar do diálogo do kit leem `defaults.dialog`:

```ts
export const appTheme = defineSmzTheme({
  defaults: {
    dialog: { cancelButtonVariant: 'text', cancelButtonSeverity: 'secondary', closeButtonVariant: 'outlined' },
  },
  components: {
    dialog: { header: { borderColor: '{color.line.strong}' } },
  },
});
```

- `cancelButtonVariant`: `'solid'`, `'outlined'` (padrão) ou `'text'`. `cancelButtonSeverity` não tem padrão: sem ele vale a severidade padrão do botão (`defaults.button.severity`).
- `closeButtonVariant`: `'text'` (padrão, só o ícone) ou `'outlined'` (com borda, na cor de `dialog.header.borderColor`, a mesma do divisor do cabeçalho). Vale para o `ui-dialog` e para a moldura do `SmzDialogService`, que o `SmzConfirmationService` usa. O botão fechar do diálogo do core (`smz-dialogs`) não lê esta chave: ele segue `dynamicDialog.action.*` (receita 11).
- Um `builtInButtons.cancelClass` definido em `SmzUiBuilder.setDialogsConfigManually`, em um preset ou por diálogo (`.buttons().cancel().setClass('p-button-text')`) decide a aparência do Cancelar sozinho. Para o tema valer, remova o `cancelClass` da configuração do app.

Cenas na galeria: `/design-system/gallery/smz-dialogs?scene=cancel-theme` e `/design-system/gallery/dialog?scene=close-outlined`.

## 13. Cabeçalho da tabela

```ts
export const appTheme = defineSmzTheme({
  components: {
    table: {
      header: {
        background: '{color.surface.3}',
        color: '{color.fg.muted}',
        fontWeight: '700',
        borderColor: '{color.line.strong}',
        sorted: { background: '{color.surface.3}', color: '{color.primary.default}' },
      },
    },
  },
});
```

`table.*` vale para as tabelas do core (`smz-tables`, entrada `smz-tables` da galeria). A `easy-table` tem grupo próprio: `components.easyTable.header.background`.

## 14. Linhas ímpares e pares da tabela

```ts
export const appTheme = defineSmzTheme({
  components: {
    table: {
      row: {
        odd: { background: '{color.surface.1}' },
        even: { background: '{color.surface.0}' },
      },
    },
  },
});
```

Na `easy-table`: `components.easyTable.row.odd.background` e `components.easyTable.row.even.background`.

## 15. Linha sob o ponteiro e linha selecionada

```ts
export const appTheme = defineSmzTheme({
  components: {
    table: {
      row: {
        hover: { background: 'color-mix(in srgb, {color.primary.default} 6%, transparent)' },
        selected: {
          background: 'color-mix(in srgb, {color.primary.default} 20%, transparent)',
          color: '{color.fg.default}',
        },
      },
    },
  },
});
```

## 16. Página atual do paginador

O paginador do kit e o paginador da tabela do core têm grupos separados, com os mesmos padrões.

```ts
export const appTheme = defineSmzTheme({
  components: {
    paginator: {
      page: { current: { background: '{color.primary.default}', color: '{color.primary.contrast}', fontWeight: '600' } },
    },
    table: {
      paginator: {
        page: { current: { background: '{color.primary.default}', color: '{color.primary.contrast}', fontWeight: '600' } },
      },
    },
  },
});
```

Na `easy-table`: `components.easyTable.paginator.page.current.*` (`background`, `color`, `borderColor`).

## 17. Largura, distância e sombra dos painéis de overlay

Sombra e raio de todos os overlays vêm dos semânticos `shadow.overlay` e `radius.overlay`. A distância entre o gatilho e o painel e a largura são tokens de cada componente:

| Componente | Distância | Largura / altura | Sombra |
|---|---|---|---|
| select | `select.panel.offset` | `select.panel.maxHeight` | `select.panel.shadow` |
| multi-select | `multiSelect.panel.offset` | | `multiSelect.panel.shadow` |
| auto-complete | `autoComplete.panel.offset` | | |
| tree-select | `treeSelect.panel.offset` | | |
| date-picker | `datePicker.panel.offset` | `datePicker.panel.width` | |
| popover | `popover.offset` | | `popover.shadow` |
| menu | `menu.popup.offset` | `menu.minWidth` | `menu.popup.shadow` |
| filtro de coluna da tabela | | `table.filter.panel.minWidth` | `table.filter.panel.shadow` |
| painel ancorado do core | `dynamicDialog.overlayPanel.offset` | | `dynamicDialog.overlayPanel.shadow` |
| tooltip | | `tooltip.maxWidth` | `tooltip.shadow` |

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    shadow: { overlay: '0 4px 12px rgb(0 0 0 / 0.16)' },
  },
  components: {
    select: { panel: { offset: '8px', maxHeight: '24rem' } },
    datePicker: { panel: { width: '20rem' } },
    menu: { minWidth: '14rem' },
  },
});
```

O painel do select acompanha a largura do campo; não há token de largura para ele.

## 18. Caixa do checkbox e do radio

```ts
export const appTheme = defineSmzTheme({
  components: {
    checkbox: {
      box: {
        size: '1.125rem',
        radius: '0.125rem',
        borderColor: '{color.fg.muted}',
        checked: { background: '{color.success.default}', borderColor: '{color.success.default}', color: '{color.success.contrast}' },
      },
      icon: { size: '0.75rem' },
    },
    radioButton: {
      box: { size: '1.125rem', checked: { borderColor: '{color.success.default}' } },
      dot: { size: '0.5rem', background: '{color.success.default}' },
    },
  },
});
```

A caixa de seleção de linha da tabela do core é separada: `components.table.checkbox.*` e `components.table.radio.*`.

## 19. Opacidade de desabilitado

`opacity.disabled` vale para todos os controles que apontam para ele (botão, campo, checkbox, radio, opção de select).

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    opacity: { disabled: '0.4' },
  },
  components: {
    button: { disabled: { opacity: '0.25' } },
  },
});
```

## 20. Raio pílula

`radius.pill` é o raio de botão `rounded`, tag `rounded`, badge, trilho do switch e botões do paginador.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    radius: { pill: '0.75rem' },
  },
});
```

Para um componente só: `components: { badge: { radius: '0.25rem' }, tag: { rounded: { radius: '0.5rem' } } }`.

## 21. Topbar

Tokens da casca do `@ngx-smz/layout` (`<app-layout>`). Não valem para os layouts legados do core.

```ts
export const appTheme = defineSmzTheme({
  components: {
    layout: {
      topbar: {
        height: '3.5rem',
        background: '#970c10',
        brand: { color: '{white}' },
        title: { color: '{white}' },
        separator: { borderColor: 'rgb(255 255 255 / 0.16)' },
        action: { color: '{white}', hover: { background: 'rgb(255 255 255 / 0.16)' } },
        profile: { color: '{white}' },
      },
    },
    notifications: { bell: { color: '{white}' } },
  },
});
```

Exemplo completo: `projects/athena/src/app/app.theme.ts`.

## 22. Sidebar e menu lateral

```ts
export const appTheme = defineSmzTheme({
  components: {
    layout: {
      sidebar: { width: '16rem', background: '{color.surface.1}', radius: '0' },
      menu: {
        group: { color: '{color.fg.muted}', fontWeight: '600' },
        item: {
          color: '{color.fg.default}',
          radius: '{radius.control}',
          hover: { background: '{color.surface.3}' },
          active: { color: '{color.primary.default}', fontWeight: '600' },
        },
      },
    },
  },
});
```

A barra do menu horizontal e a gaveta em telas pequenas leem os mesmos tokens `layout.sidebar.*` e `layout.menu.*`. Largura do menu slim: `layout.sidebar.slim.width`; altura da barra horizontal: `layout.sidebar.horizontal.height`.

## 23. Toast

Largura, raio e sombra são gerais; cada severidade (`primary`, `secondary`, `danger`, `success`, `warning`) tem fundo, borda e cor sólida do ícone.

```ts
export const appTheme = defineSmzTheme({
  components: {
    toast: {
      width: '28rem',
      card: { radius: '{radius.control}', shadow: '{shadow.overlay}' },
      summary: { fontWeight: '700' },
      success: {
        background: '{color.surface.2}',
        borderColor: '{color.success.default}',
        solid: { background: '{color.success.default}', color: '{color.success.contrast}' },
      },
    },
  },
});
```

Tempo de vida, limite da pilha e agrupamento não são tokens: ficam em `SmzUiBuilder.setToastDefaults`.

## 24. Anel de foco

`color.focus` é a cor do anel de foco de todos os componentes do kit e da casca.

```ts
export const appTheme = defineSmzTheme({
  semantic: {
    color: { focus: '#f59e0b' },
  },
  components: {
    input: { focus: { borderColor: '{color.primary.default}', ringColor: '{color.primary.default}' } },
    layout: { focus: { ringWidth: '3px' } },
  },
});
```

A espessura do anel só é token na casca (`layout.focus.ringWidth`). Nos componentes do kit ela é fixa.

## 25. Tema diferente em uma área

A diretiva `[smzTheme]` aplica uma sobrescrita a um contêiner e aos overlays abertos a partir dele.

```ts
import { Component } from '@angular/core';
import { SmzThemeDefinition, SmzThemeDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-painel-lateral',
  imports: [SmzThemeDirective],
  template: `
    <aside [smzTheme]="theme" smzThemeMode="dark" smzThemeDensity="compact">
      <ng-content />
    </aside>
  `,
})
export class PainelLateralComponent {
  protected readonly theme: SmzThemeDefinition = {
    semantic: { radius: { control: '0' }, color: { primary: { default: '{emerald.500}', hover: '{emerald.400}', active: '{emerald.300}' } } },
  };
}
```

Em build, o equivalente é `npx smz-theme build src/app/painel.theme.ts --scope '.painel-lateral' --out src/painel.theme.css`.

## 26. Partir de um preset

```ts
import { defineSmzTheme, smzLegacyPrimePreset } from '@ngx-smz/ui-kit';

export const appTheme = defineSmzTheme({
  name: 'meu-app',
  extends: smzLegacyPrimePreset,
  semantic: {
    radius: { control: '4px' },
  },
});
```

Presets disponíveis: `smzDefaultPreset`, `smzLegacyPrimePreset`, `smzAthenaPreset`, `smzHephaestusPreset`. Atenção: `smz-theme build` não carrega os presets e compila um tema assim como se partisse do padrão; aplique-o em runtime (`provideSmzTheme` ou `SmzUiBuilder.setTheme`). Detalhes em [`contrato.md`](./contrato.md#em-build-cli-smz-theme).

## 27. Menu popup

Tokens do menu do kit (`menu.*`). O menu lateral da casca é a receita 22.

```ts
export const appTheme = defineSmzTheme({
  components: {
    menu: {
      padding: '0.5rem',
      radius: '{radius.control}',
      item: { paddingY: '0.375rem', fontSize: '{text.sm}', hover: { background: '{color.surface.3}' } },
      group: { color: '{color.fg.subtle}', fontWeight: '700' },
    },
  },
});
```

## 28. Paleta primitiva

Mudar um tom de uma paleta muda todos os semânticos que o referenciam. Serve para ajustar a marca sem redefinir cada papel, e para as paletas de gráfico do `@ngx-smz/core`.

```ts
export const appTheme = defineSmzTheme({
  primitive: {
    blue: { 600: '#1d4ed8', 700: '#1e40af', 800: '#1e3a8a' },
    chart: { vivid1: { 1: '#0ea5e9' } },
  },
});
```

Primitivos não viram variável CSS. Para ler um deles em código (canvas, gráfico), use `inject(SmzThemeService).resolve('chart.vivid1.1')`.

## 29. Ligar o editor de tema em desenvolvimento

```ts
// configuração do app (SmzUiBuilder)
new SmzUiBuilder()
  .setTheme(appTheme)
  .enableThemeEditor({ themeFile: 'src/app/app.theme.ts' })
```

Com a casca do `@ngx-smz/layout`, mostre o botão na topbar (opção `showThemeEditor` do objeto `Topbar` entregue à casca):

```ts
export const appTopbar = signal<Topbar>({ showThemeEditor: true /* … */ });
```

Em um layout legado ou em um cabeçalho do próprio app, use o botão do core (`SmzThemeEditorButtonComponent`):

```html
<button smzThemeEditorButton class="…classes das ações do cabeçalho…"></button>
```

App sem o `SmzUiBuilder`: `provideSmzThemeEditor({ themeFile: 'src/app/app.theme.ts' })` nos providers do bootstrap.

O editor não existe em build de produção, a menos que a opção `allowInProduction: true` seja passada. O rascunho fica no `localStorage` e volta ao recarregar (`restoreDraft: false` desliga). O `<app-configurator>` do layout é um atalho depreciado deste editor.

## 30. Deixar o usuário final mudar cor primária, modo, densidade e escala

```ts
new SmzUiBuilder()
  .setTheme(appTheme)
  .enableEndUserTheme({
    tokens: ['color.primary.default', 'mode', 'density', 'scale'],
    claim: 'CHANGE_APPEARANCE', // opcional: sem ele, todo usuário
  })
```

Coloque o painel onde o usuário chega, por exemplo em um diálogo aberto pelo menu de perfil (importe `SmzEndUserThemePanelComponent` de `@ngx-smz/core`):

```html
<smz-end-user-theme-panel closable (closed)="fechar()" />
```

Só o que está em `tokens` pode ser alterado e guardado. As preferências ficam no `localStorage` por padrão; para acompanharem o usuário entre dispositivos, passe um `store` que implemente `SmzThemeStore`:

```ts
const store: SmzThemeStore = {
  load: () => firstValueFrom(http.get<SmzEndUserThemePreferences | null>('/api/me/theme')),
  save: (preferences) => firstValueFrom(http.put<void>('/api/me/theme', preferences)),
  clear: () => firstValueFrom(http.delete<void>('/api/me/theme')),
};
```

Uma cor que deixa texto e fundo abaixo de WCAG AA pede confirmação (`contrastPolicy: 'confirm'`, padrão) ou é recusada (`'block'`). App sem o `SmzUiBuilder`: `provideSmzEndUserTheme({ tokens: [...] })`.

## 31. Aplicar um JSON exportado pelo editor

No editor, aba "Importar e exportar", exporte o JSON do `smz-theme apply` (ou use a aba "Salvar" em um navegador sem a File System Access API: ela entrega o `tema.json` e o comando). Depois:

```bash
npx smz-theme apply tema.json src/app/app.theme.ts
```

```json
{
  "name": "meu-app",
  "overrides": {
    "radius.control": "0.25rem",
    "color.primary.default": { "light": "#7c3aed", "dark": "#a78bfa" }
  },
  "density": "compact",
  "base": { "scale": 1 }
}
```

O comando reescreve só o objeto de `defineSmzTheme({ … })` do arquivo de tema (`--out <arquivo>` grava em outro arquivo). Os comentários de dentro do objeto se perdem. Ele recusa, sem gravar, um caminho que não está no catálogo e um arquivo de tema com spread, chamadas, arrays ou templates com `${…}` dentro do objeto.

## 32. Nome do checkbox do formulário em cima ou ao lado da caixa

O checkbox avulso do formulário do core mostra o nome do campo uma vez só, ao lado da caixa (`[x] Usar autenticação do windows *`), como no app legado. Para todos os formulários do app, inclusive os que vêm de definições de UI do servidor, sem builder por campo:

```ts
export const appTheme = defineSmzTheme({
  defaults: {
    form: { checkbox: { labelPosition: 'above' } },
  },
});
```

- `'inline'` (padrão): nome ao lado da caixa. `'above'`: nome em cima, como os demais campos, e nada ao lado da caixa.
- O `*` de obrigatório e os ícones de ajuda (`withHelp`) e de aviso acompanham o nome nas duas posições; a mensagem de validação fica embaixo.
- Por campo, o builder vence o tema: `.hideLabel()` (nome ao lado da caixa), `.useLabel('Quero receber por e-mail')` (nome em cima e o texto próprio ao lado), `.setLabelPosition('above')` ou `'inline'`. Numa definição de UI, a propriedade `labelPosition` do controle faz o mesmo que `setLabelPosition`.
- Não vale para o grupo de checkbox (`checkboxGroup`), que já tem o nome em cima e um rótulo por opção.

Cena na galeria: `/design-system/gallery/smz-forms?scene=checkbox-label`.

## 33. Imagem e título do aviso de lista vazia

O `smz-data-info` (avulso, no estado vazio do `smz-ui-table` com `emptyFeedback` e na árvore) lê `dataInfo.*`:

```ts
export const appTheme = defineSmzTheme({
  components: {
    dataInfo: {
      image: { maxWidth: '130px' },
      title: { fontSize: '1.7rem' },
    },
  },
});
```

- `image.maxWidth`: padrão `250px`. A imagem continua com 60% da largura do aviso até esse limite.
- `title.fontSize`: padrão `{layout.heading.h3.fontSize}`, o tamanho do `h3` da casca. A regra (`smz-data-info h3`) tem especificidade baixa: vence a regra `h3` da casca, mas uma regra do app com classe sobre o `h3` ainda vence o token. O peso e a cor seguem os títulos da casca (`layout.heading.*`).

Cenas na galeria: `/design-system/gallery/smz-data-info` e `?scene=title` (o título fora da regra de `h3` do app de demonstração).

## 34. Altura do botão arredondado só com ícone

`button.<tamanho>.iconOnly.height` vale para o botão só com ícone quadrado. O arredondado (`rounded`) lê `button.<tamanho>.iconOnly.rounded.height`, cujo padrão é a altura do quadrado. A largura dos dois continua em `button.<tamanho>.iconOnly.width`.

```ts
export const appTheme = defineSmzTheme({
  components: {
    button: {
      md: { iconOnly: { rounded: { height: '2rem' } } },
    },
  },
});
```

Cena na galeria: `/design-system/gallery/button?scene=icon-only-rounded`.

## 35. Largura máxima do conteúdo da casca

Por padrão o conteúdo das páginas do `<app-layout>` (`@ngx-smz/layout`) ocupa a largura inteira da área de conteúdo, em qualquer resolução (`layout.content.maxWidth` vale `none`). Para conteúdo centralizado com largura máxima:

```ts
export const appTheme = defineSmzTheme({
  components: {
    layout: {
      content: { maxWidth: '1504px' },
    },
  },
});
```

Sem arquivo de tema, o equivalente em CSS: `:root { --smz-layout-content-max-width: 1504px; }`. Com `'none'` o limite sai.

O limite vale em qualquer largura de tela, em todos os modos de menu (centraliza no espaço ao lado ou abaixo do menu) e com o `contentPadding` por rota, que continua em `.layout-main`, dentro do limite. Até a 21.11.0 a casca fixava o conteúdo em `1504px` centralizados só a partir de 1960px de viewport, sem token; `maxWidth: '1504px'` dá um resultado parecido, agora em qualquer largura. Cena na galeria: `/design-system/gallery/layout-shell?scene=content-max-width`.

## 36. Padding do cabeçalho e do rodapé do diálogo do core

Os diálogos do `SmzDialogsService` (`@ngx-smz/core`) têm `behaviors.contentPadding` (padrão `1.5em` no builder). Sem tema, o cabeçalho usa esse valor no topo e nas laterais, com base 0, e o rodapé nas laterais e na base, com topo 0. Definido no tema, `dynamicDialog.header.padding` manda em todos os lados do cabeçalho, base incluída, e `dynamicDialog.footer.padding` nas laterais e na base do rodapé; `contentPadding` continua valendo para o conteúdo. Com o cabeçalho pintado, dê padding também à base para o título ficar centrado na faixa:

```ts
export const appTheme = defineSmzTheme({
  components: {
    dynamicDialog: {
      header: { padding: '0.75rem 1rem', background: '{color.primary.default}', color: '{color.primary.contrast}' },
      action: { color: '{color.primary.contrast}' },
    },
  },
});
```

O token vale quando o app o define, no arquivo de tema, num tema por escopo (`[smzTheme]`) ou por `SmzThemeService.setVariable`. Com `base.rootFontSize` ou `base.scale` próprios, o motor guarda o padrão convertido em `--smz-dynamic-dialog-header-padding-default` (e `-footer-padding-default`), que não vence o `contentPadding` do diálogo. `dynamicDialog.footer.padding` aceita um valor só (`1rem`): o topo do rodapé é sempre 0, e a forma abreviada (`0.75rem 1rem`) invalida o padding do rodapé.

Cenas na galeria: `/design-system/gallery/smz-dialogs?scene=header-token` e, com raiz de 14px, `?scene=root-font-14`.

## Quando não há token

Se a mudança desejada não tem token no catálogo, não escreva CSS contra as classes ou a estrutura interna do componente: elas mudam sem aviso. Abra um issue pedindo o token, com o componente, a parte e o estado. Para estrutura, as partes estáveis dos componentes trazem o atributo `data-smz-part`.
