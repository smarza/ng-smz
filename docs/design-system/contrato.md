# Contrato de tema

O arquivo de tema é o contrato de aparência das três bibliotecas (`@ngx-smz/ui-kit`, `@ngx-smz/core`, `@ngx-smz/layout`). O app muda cor, raio, tipografia, densidade e props padrão nesse arquivo, e não em CSS sobre seletores internos.

Este documento descreve o contrato como está no código da linha 21.10. As decisões e o histórico estão em [`adr-0001-contrato-de-tema.md`](./adr-0001-contrato-de-tema.md). Receitas prontas em [`receitas.md`](./receitas.md), lista completa de tokens em [`catalogo.md`](./catalogo.md), política de mudança em [`versionamento-tokens.md`](./versionamento-tokens.md).

## As três camadas

| Camada | Chave no arquivo de tema | Conteúdo | Varia por modo | Vira variável CSS |
|---|---|---|---|---|
| Primitivo | `primitive` | paletas (`blue.50` a `blue.950`, `slate`, `gray`…), `white`, `black`, paletas de gráfico (`chart.vivid1.1`) | não | não |
| Semântico | `semantic` | papéis: `color.primary.*`, `color.surface.0` a `3`, `color.fg.*`, `color.line.*`, `color.focus`, `font.*`, `text.*`, `control.*`, `radius.*`, `shadow.*`, `opacity.disabled`, `duration.default` | sim | sim (`--smz-primary`, `--smz-radius-control`…) |
| Componente | `components` | partes e estados de cada componente: `button.solid.primary.hover.background`, `table.row.selected.background` | herda do semântico; o tema pode dar valor por modo | sim (`--smz-button-solid-primary-hover-background`) |

Regras:

- Cada camada só referencia a mesma camada ou a anterior. Um semântico pode apontar para um primitivo (`'{blue.600}'`); um token de componente pode apontar para um semântico ou para outro token de componente (`'{color.primary.default}'`, `'{input.radius}'`). `defineSmzTheme` recusa o contrário.
- O padrão de todo token de componente é uma referência a um semântico ou um literal. Mudar um semântico muda todos os componentes que apontam para ele.
- O nome da variável CSS é o caminho em kebab-case com prefixo `--smz-`, sem o segmento `default`. Os semânticos anteriores ao contrato mantêm o nome que já tinham (`control.height.md` é `--smz-control-h`). O nome exato de cada um está em [`catalogo.md`](./catalogo.md).

Cada cor semântica tem duas variáveis: a cor completa (`--smz-primary`), que os componentes leem e que aceita qualquer cor CSS, e os canais RGB (`--smz-color-primary: 37 99 235`), mantidos como alias para temas antigos.

## O arquivo de tema

```ts
// src/app/app.theme.ts
import { defineSmzTheme } from '@ngx-smz/ui-kit';

export const appTheme = defineSmzTheme({
  name: 'meu-app',
  semantic: {
    radius: { control: '0.25rem' },                                  // vale nos dois modos
    light: { color: { primary: { default: '#7c3aed', hover: '#6d28d9', active: '#5b21b6' } } },
    dark: { color: { primary: { default: '#a78bfa', hover: '#c4b5fd', active: '#ddd6fe' } } },
  },
  components: {
    button: { fontWeight: '400' },
  },
  base: { rootFontSize: 14 },
  density: 'compact',
  defaults: {
    button: { variant: 'outlined' },
  },
});
```

`defineSmzTheme` é uma função pura, sem Angular nem DOM. Ela valida os caminhos e as referências contra o catálogo e devolve um `SmzTheme` achatado e congelado. Caminho desconhecido, referência a token inexistente, referência a uma camada posterior ou a si mesmo lançam erro com a lista dos problemas.

| Campo (`SmzThemeDefinition`) | Tipo | O que faz |
|---|---|---|
| `name` | `string` | Nome do tema. Sem ele, herda o do tema estendido. |
| `extends` | `SmzTheme` | Tema de que este parte. Sem ele, parte do preset padrão. |
| `primitive` | `SmzPrimitiveTheme` | Sobrescreve paletas. |
| `semantic` | `SmzThemeLayer<SmzSemanticTheme>` | Sobrescreve papéis. |
| `components` | `SmzThemeLayer<SmzComponentsTheme>` | Sobrescreve partes e estados de componentes. |
| `base` | `{ rootFontSize?: number; scale?: number }` | Tamanho da raiz e fator de escala. |
| `density` | `'compact' \| 'normal' \| 'comfortable'` | Densidade dos controles. |
| `defaults` | `Record<string, Record<string, unknown>>` | Props padrão por componente. |

Os tipos `SmzPrimitiveTheme`, `SmzSemanticTheme` e `SmzComponentsTheme` são gerados do catálogo e trazem, no JSDoc de cada campo, a descrição, o padrão e a variável CSS. O autocomplete do editor é a forma mais rápida de achar um token.

### Valores e referências

- Todo valor é uma `string` com um valor CSS: `'#7c3aed'`, `'0.25rem'`, `'600'`, `'0 1px 2px rgb(0 0 0 / 0.1)'`.
- Uma referência a outro token vai entre chaves, com o caminho sem a camada: `'{blue.600}'`, `'{color.surface.3}'`. Pode fazer parte de uma expressão: `'color-mix(in srgb, {color.primary.default} 10%, transparent)'`.
- Cor aceita qualquer formato CSS. Quando o valor é uma cor literal (`#rrggbb`, `rgb()`), o motor atualiza a cor completa e o alias em canais. Quando é algo que só o navegador resolve (`color-mix()`, `oklch()`, `var()`), só a cor completa muda, o alias em canais mantém o valor anterior e o motor avisa (no console em desenvolvimento, na saída de erro do CLI).

### `extends`

```ts
import { defineSmzTheme, smzAthenaPreset } from '@ngx-smz/ui-kit';

export const appTheme = defineSmzTheme({
  extends: smzAthenaPreset,
  components: { button: { disabled: { opacity: '0.25' } } },
});
```

O tema filho herda as sobrescritas, `base`, `density` e `defaults` do pai e aplica as próprias por cima. `extends` recebe um `SmzTheme` (o resultado de outro `defineSmzTheme` ou um preset), não um nome.

### Modos

`semantic` e `components` aceitam as chaves `light` e `dark`. O que fica fora delas vale nos dois modos; o que fica dentro vale só naquele modo.

Precedência: dentro de uma definição, o valor de `light`/`dark` vence o mesmo token na raiz da camada naquele modo, qualquer que seja a ordem das chaves; com `extends`, o que o filho define (na raiz ou em um modo) sobrescreve o pai nos modos em que vale, e o resto vem do pai.

```ts
semantic: {
  radius: { card: '0.5rem' },                         // claro e escuro
  dark: { color: { surface: { 0: '#17212f' } } },     // só escuro
}
```

O modo escuro é ativado por `data-smz-mode="dark"` no `<html>`. As classes `app-dark` e `dark` no `<html>` continuam aceitas. `SmzThemeService.setMode('dark')` marca o atributo e a classe `app-dark`.

Uma cor semântica cujo padrão muda por modo (por exemplo `color.primary.default`) e que o tema define fora de `light` e `dark` passa a ter o mesmo valor nos dois modos.

### Densidade

`density` troca a altura e o padding dos controles. Os tokens com valor por densidade são `control.height.sm`, `control.height.md`, `control.height.lg` e `control.paddingX.md`; os valores de cada nível estão em [`catalogo.md`](./catalogo.md).

Em runtime a densidade é o atributo `data-smz-density` no `<html>` (`compact` ou `comfortable`; `normal` remove o atributo). `SmzThemeService.setTheme` e `setDensity` cuidam disso.

### Escala

- `base.rootFontSize`: tamanho de fonte da raiz do app em px (padrão 16). Os tokens são desenhados em `rem` para raiz de 16px. Um app com raiz de 14px declara `rootFontSize: 14` e o motor multiplica as dimensões em `rem` por `16 / 14`, para o tamanho final em px não mudar.
- `base.scale`: fator aplicado às dimensões (padrão 1).

Os dois se combinam (`16 / rootFontSize * scale`) e valem para tokens do tipo `dimension` com valor em `rem`.

### Props padrão (`defaults`)

`defaults` define o valor de inputs que o app não informou. O input explícito no template sempre vence.

| Chave | Props lidas | Padrão do componente |
|---|---|---|
| `button` | `severity`, `variant`, `size`, `rounded` | `'primary'`, `'solid'`, `'md'`, `false` |
| `badge` | `severity` | `'primary'` |
| `tag` | `severity`, `rounded` | `'primary'`, `false` |
| `input` | `size` | `'md'` |
| `message` | `severity` | `'info'` |
| `selectButton` | `size` | `'md'` |
| `confirmDialog` | `rejectSeverity`, `rejectVariant`, `acceptSeverity` | `'secondary'`, `'outlined'`, `'primary'` |
| `dialog` | `closeButtonVariant`, `cancelButtonVariant`, `cancelButtonSeverity` | `'text'`, `'outlined'`, sem padrão (vale a severidade padrão do botão) |
| `form.checkbox` | `labelPosition`: onde fica o nome de um checkbox avulso do formulário do `@ngx-smz/core` (`SmzFormBuilder`, definições de UI do servidor) | `'inline'` (ao lado da caixa); `'above'` põe o nome em cima |

`defaults` não é validado contra o catálogo: uma chave que nenhum componente lê é ignorada sem erro. A tabela acima é a lista do que o código lê hoje.

Em `dialog`:

- `closeButtonVariant` (`'text'` ou `'outlined'`) vale para o botão fechar do `ui-dialog` e da moldura do `SmzDialogService` (usada também pelo `SmzConfirmationService`). A borda da variante `outlined` lê o token `dialog.header.borderColor`, o mesmo do divisor do cabeçalho.
- `cancelButtonVariant` (`'solid'`, `'outlined'` ou `'text'`) e `cancelButtonSeverity` valem para o botão Cancelar dos diálogos do `@ngx-smz/core` (`SmzDialogBuilder`). Um `builtInButtons.cancelClass` definido no builder de botões (`.cancel().setClass(...)`), em um preset ou em `SmzUiBuilder.setDialogsConfigManually` decide a aparência sozinho, e o tema não é consultado.

Em `form.checkbox`:

- `labelPosition` vale para todos os checkboxes avulsos do formulário (não para o grupo de checkbox). O nome aparece uma vez só, com o `*` de obrigatório e os ícones de ajuda e aviso; a mensagem de validação fica embaixo nas duas posições. Um valor desconhecido é ignorado.
- O campo vence o tema: `hideLabel()` põe o nome ao lado da caixa; `useLabel(texto)` põe o nome em cima e o texto próprio ao lado; `setLabelPosition('inline' | 'above')` (propriedade `labelPosition` do controle) escolhe a posição só daquele campo. Precedência: `useLabel`, `hideLabel`, `labelPosition` do campo, tema, `'inline'`.

Ordem de precedência, da maior para a menor: input explícito, `SMZ_COMPONENT_DEFAULTS` (fornecido por `provideSmzTheme`), `smzSetComponentDefaults` (chamado pelo builder do core), constante do componente.

## Como aplicar

O preset padrão é sempre a base. Inclua `themes/default.css` nos estilos do app e o preset Tailwind do kit, como descrito no README do pacote:

```json
"styles": ["node_modules/@ngx-smz/ui-kit/themes/default.css", "src/styles.scss"]
```

O tema do app é aplicado por cima, em runtime, em build, ou nos dois.

### Em runtime

Com o builder do `@ngx-smz/core`:

```ts
import { SmzUiBuilder } from '@ngx-smz/core';
import { appTheme } from './app.theme';

export const smzConfig = new SmzUiBuilder()
  .setTheme(appTheme)
  // …
  .build();
```

`NgxSmzUiModule.forRoot(builder)` chama `provideSmzTheme` com esse tema. `setTheme` aceita o tema pronto ou a definição.

Sem o core, direto no kit:

```ts
import { provideSmzTheme } from '@ngx-smz/ui-kit';

bootstrapApplication(App, { providers: [provideSmzTheme(appTheme)] });
```

`provideSmzTheme` fornece `SMZ_THEME`, fornece as props padrão (`SMZ_COMPONENT_DEFAULTS`) e, na inicialização, chama `SmzThemeService.setTheme`. O serviço grava no `<head>` uma folha `<style id="smz-theme">` só com as variáveis que diferem do preset padrão e marca a densidade no `<html>`.

`SmzThemeService` em runtime:

| Membro | Uso |
|---|---|
| `setTheme(theme)` | Troca o tema inteiro (tema pronto ou definição). |
| `patch(definition)` | Aplica uma alteração sobre o tema atual. |
| `setMode('light' \| 'dark')` | Troca o modo. |
| `setDensity(density)`, `setScale(scale)` | Trocam densidade e escala sobre o tema atual. |
| `theme`, `mode` | Signals com o tema e o modo aplicados. |
| `resolve(path, mode?)` | Valor literal de um token, com as referências resolvidas. Serve para canvas e para primitivos, que não são variáveis CSS. |
| `isDark()` | Lê o modo do `<html>`. |
| `setColors`, `setPrimaryPalette`, `setVariable`, `reset` | Atalhos anteriores ao contrato. Escrevem variáveis no `style` do `<html>`, que vencem o tema. Prefira o arquivo de tema. |

### Em build (CLI `smz-theme`)

O CSS aplicado em runtime entra depois do primeiro paint. Para ter o tema já no primeiro paint, gere o CSS e inclua-o nos estilos, depois de `default.css`:

```bash
npx smz-theme build src/app/app.theme.ts --out src/theme.generated.css
```

O CLI tem três comandos: `build`, `migrate` e `apply`. Opções de `build`:

| Opção | Efeito |
|---|---|
| `--out <arquivo>` | Grava o CSS no arquivo. Sem ela, escreve na saída padrão. |
| `--export <nome>` | Nome do export do tema no módulo. Sem ela, usa o primeiro export que for um tema. |
| `--full` | Emite todas as variáveis, e não só as que diferem do preset padrão. |
| `--scope <seletor>` | Aplica o tema a um contêiner em vez de `:root`. |

A entrada é um módulo (`.ts`, `.js`, `.mjs`, `.cjs`) que exporta o resultado de `defineSmzTheme`, ou um `.json` com o mesmo objeto (validável por `tokens/theme.schema.json`). Para módulos o CLI usa o `esbuild` do projeto, que o Angular CLI já instala.

Limites atuais do CLI:

- O import de `@ngx-smz/ui-kit` é trocado por `tokens/theme-engine.cjs`, que contém o catálogo, o motor e os presets. Um arquivo de tema com `extends: smzAthenaPreset` compila com o preset aplicado.
- Em `.json`, `extends` é o nome de um preset: `"default"`, `"legacyPrime"`, `"athena"` ou `"hephaestus"`.
- O CSS gerado não carrega `defaults` nem a densidade. As props padrão dependem de `provideSmzTheme` (ou do builder). A densidade, sem o serviço, é o atributo `data-smz-density` no `<html>`.
- Não há comando para validar, listar tokens ou comparar versões. Para validar, rode `build` (ele falha com a lista de problemas). Para comparar versões, veja [`versionamento-tokens.md`](./versionamento-tokens.md).

`smz-theme apply <tema.json> <app.theme.ts> [--out arquivo]` aplica ao arquivo de tema o JSON que o editor de tema exporta:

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

`overrides` é obrigatório: caminho do token (sem a chave da camada) para um texto, que vale nos dois modos, ou para `{ light?, dark? }`. `name`, `density` e `base.scale` são opcionais. Todo caminho é conferido contra o catálogo, e nada é gravado se houver problema. O arquivo de tema não é executado, é lido: precisa ter uma única chamada `defineSmzTheme({ … })` com objeto literal (textos, números, booleanos, objetos, constantes literais de topo e `extends` com um identificador). Spread, chamadas, arrays e templates com `${…}` são recusados. Só o objeto é reescrito, e os comentários de dentro dele se perdem.

Runtime e build combinam: o CSS de build cobre o primeiro paint e o provider entrega as props padrão e a troca ao vivo.

## Escopo: `[smzTheme]`

A diretiva `SmzThemeDirective` aplica um tema, ou uma sobrescrita parcial, a um contêiner e a tudo dentro dele.

```ts
import { SmzThemeDirective } from '@ngx-smz/ui-kit';

@Component({
  imports: [SmzThemeDirective],
  template: `
    <section [smzTheme]="{ semantic: { radius: { control: '0' } } }" smzThemeMode="dark" smzThemeDensity="compact">
      …
    </section>
  `,
})
```

| Input | Tipo | Efeito |
|---|---|---|
| `smzTheme` (obrigatório) | `SmzTheme \| SmzThemeDefinition \| null` | Tema do escopo. |
| `smzThemeMode` | `'light' \| 'dark'` | Força o modo dentro do escopo: o escopo declara os valores desse modo e vence o modo do app nos dois sentidos. Uma definição parcial sem `extends` parte então do tema do app. Sem ele, o escopo segue o modo da raiz. |
| `smzThemeDensity` | `'compact' \| 'normal' \| 'comfortable'` | Densidade dentro do escopo. |

- Uma definição parcial parte do preset padrão. O escopo só redeclara o que ela muda (e as variáveis que dependem disso), então o restante continua vindo do tema do app pela cascata. Para partir explicitamente do tema do app, use `defineSmzTheme({ extends: appTheme, … })`.
- Os overlays do kit (select, menu, diálogo, tooltip) abertos a partir do escopo herdam o tema, o modo e a densidade dele, embora sejam renderizados fora do contêiner.
- O equivalente em build é `smz-theme build … --scope '<seletor>'`.

## Presets

Presets são temas prontos exportados pelo kit. Um app usa um deles direto (`.setTheme(smzAthenaPreset)`) ou parte dele com `extends`.

| Export | Nome em `SMZ_THEME_PRESETS` | Visual |
|---|---|---|
| `smzDefaultPreset` | `default` | Padrão das libs: azul sobre superfícies cinza-azuladas. É o próprio catálogo, sem sobrescritas. |
| `smzLegacyPrimePreset` | `legacyPrime` | Aproxima o tema Lara azul do PrimeNG usado com `ngx-smz-ui@17`: cantos de 6px, texto cinza. |
| `smzAthenaPreset` | `athena` | Primária vinho. |
| `smzHephaestusPreset` | `hephaestus` | Primária âmbar com texto escuro sobre ela. |

`SMZ_THEME_PRESETS` é o mapa por nome, para um seletor de tema.

## Conferir o resultado

A galeria de referência mostra cada componente em todas as variantes e estados, com o tema do app aplicado. Monte as rotas no app:

```ts
{ path: 'design-system/gallery', loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES) }
```

Cada componente fica em `design-system/gallery/<id>`. O id de cada grupo de tokens está na coluna Galeria de [`catalogo.md`](./catalogo.md). As entradas da casca (`layout-*`) precisam de um provider adicional, descrito em [`migracao-layout.md`](./migracao-layout.md#conferência-por-comparação-de-telas).

## Editor de tema e tema do usuário final

As duas funções ficam no `@ngx-smz/core` e escrevem no mesmo contrato: tokens do catálogo, densidade e escala.

### Editor de tema (desenvolvimento)

```ts
new SmzUiBuilder().setTheme(appTheme).enableThemeEditor({ themeFile: 'src/app/app.theme.ts' })
```

Sem o builder: `provideSmzThemeEditor(options)` nos providers do bootstrap. Opções (`SmzThemeEditorOptions`):

| Opção | Padrão | Efeito |
|---|---|---|
| `allowInProduction` | `false` | Mantém o editor em build de produção. Sem ela o editor só existe em modo de desenvolvimento. |
| `storageKey` | nome da aplicação, ou `app` | Sufixo da chave do rascunho no `localStorage` (`smz-theme-editor:draft:v1:<sufixo>`). |
| `themeFile` | `src/app/app.theme.ts` | Caminho do arquivo de tema mostrado no cabeçalho e no comando `smz-theme apply`. |
| `themeExport` | `appTheme` | Nome da constante do arquivo de tema gerado. |
| `restoreDraft` | `true` | Reaplica o rascunho guardado quando o app inicia. |

O painel abre pelo botão da topbar do `@ngx-smz/layout` (`Topbar.showThemeEditor`) ou por um `<button smzThemeEditorButton>` em qualquer cabeçalho do app; por código, `inject(SmzThemeEditorLauncher)`. O botão se esconde quando o editor não está ligado. O código do editor é carregado sob demanda.

Abas do painel: Tokens, Inspetor, Paleta, Contraste, Alterações, Histórico, Presets, Importar e exportar, Salvar. O rascunho é a diferença contra o tema com que o app iniciou (`overrides` por token e por modo, `density`, `scale`).

| Formato | Exporta | Importa |
|---|---|---|
| Arquivo de tema em TypeScript (`defineSmzTheme({ … })` só com o que mudou) | sim | sim (o texto do arquivo, ou o objeto em JSON) |
| JSON do `smz-theme apply` (`{ name?, overrides, density?, base? }`) | sim | sim |
| Design Tokens (DTCG): grupos com `$type` e `$value`; valores por modo em `$extensions['smz.modes']` | sim | sim |
| Variáveis CSS (`--smz-*`) | sim | não |

A importação confere cada token contra o catálogo: token desconhecido é descartado com aviso; referência inexistente, valor de tipo errado ou entrada ilegível recusam o arquivo inteiro.

A aba Salvar grava direto no arquivo de tema pela File System Access API (Chromium, em contexto seguro). Onde ela não existe, o painel entrega o `tema.json` e o comando `npx smz-theme apply tema.json src/app/app.theme.ts`.

### Tema do usuário final

```ts
new SmzUiBuilder()
  .setTheme(appTheme)
  .enableEndUserTheme({ tokens: ['color.primary.default', 'mode', 'density', 'scale'], claim: 'CHANGE_APPEARANCE' })
```

Sem o builder: `provideSmzEndUserTheme(options)`. Opções (`SmzEndUserThemeOptions`):

| Opção | Padrão | Efeito |
|---|---|---|
| `tokens` | obrigatório | O que o usuário pode mudar: caminhos de token e as configurações `'mode'`, `'density'` e `'scale'`. O resto é descartado, também quando vem do armazenamento. |
| `claim` | nenhum (todo usuário) | Claim, ou lista (basta um), exigido para ver o painel e ter as preferências aplicadas. Conferido pelos seletores de autorização do core; o app pode trocar a checagem fornecendo `SMZ_END_USER_THEME_ACCESS`. |
| `store` | `localStorage` | Um `SmzThemeStore` (`load`, `save`, `clear`, todos com `Promise`) para guardar as preferências em outro lugar, por exemplo na API do app. |
| `contrastPolicy` | `'confirm'` | O que fazer com uma cor que deixa um par de texto e fundo abaixo de WCAG AA: `'block'` recusa, `'confirm'` pede confirmação e oferece o tom mais próximo que passa. |
| `storageKey` | nome da aplicação, ou `app` | Sufixo da chave do armazenamento padrão (`smz-theme:user:v1:<sufixo>`). |

O painel é o componente `<smz-end-user-theme-panel />` (`SmzEndUserThemePanelComponent`, inputs `header`, `closable` e `colors`, output `closed`). Ele é só o conteúdo: coloque em um diálogo, gaveta ou página do app. Não renderiza nada para quem não tem o claim. As preferências são aplicadas quando o app inicia.

## O que está no contrato

- Os tokens listados em [`catalogo.md`](./catalogo.md) e publicados em `@ngx-smz/ui-kit/tokens/tokens.json`: caminho, variável CSS e valor padrão.
- A forma do arquivo de tema (`SmzThemeDefinition`) e o JSON Schema `tokens/theme.schema.json`.
- `defineSmzTheme`, `smzThemeToCss`, `provideSmzTheme`, `SmzThemeService`, `SmzThemeDirective`, os presets e os comandos `smz-theme build`, `migrate` e `apply`.
- O formato JSON de `smz-theme apply` e as opções de `enableThemeEditor` (`SmzThemeEditorOptions`) e de `enableEndUserTheme` (`SmzEndUserThemeOptions`, `SmzThemeStore`).
- As chaves de `defaults` da tabela acima.
- Os atributos `data-smz-mode` e `data-smz-density`.

## O que não está no contrato

| Item | Situação |
|---|---|
| Layouts `athena`, `new-athena` e `hephaestus` do core (`smz-layouts`) | Congelados e depreciados. Leem as variáveis legadas por alias e não respondem ao arquivo de tema. Saem na 22.0. Migração em [`migracao-layout.md`](./migracao-layout.md). |
| `resources/scss/extras/colors.scss` (classes `materialize-*`) e os 13 `smz-theme-<cor>.scss` | Congelados, saem na 22.0. |
| Variáveis legadas (`--surface-*`, `--text-color`, `--primary-color`…) | Alias dos tokens, definidos pelas folhas `legacy-layout.scss` e `layout.scss` (mapa em [`migracao-layout.md`](./migracao-layout.md#variáveis-legadas-e-tokens)). Saem na 22.0. |
| Canais RGB `--smz-color-*` | Alias que o motor mantém em sincronia com cada cor semântica durante a linha 21.x. Saem na 22.0. |
| Classes `p-*` usadas como gancho | Mantidas por compatibilidade; não são API de aparência. |
| Estrutura interna do DOM e classes Tailwind dos templates | Podem mudar em qualquer versão. Não escreva CSS contra elas. |
| Espaçamento estrutural dos templates (`flex`, `gap` interno que não define densidade) | Fora do contrato. |
| Grupo `access` (páginas de `smz-access`) | Tem tokens, mas não tem entrada na galeria nem captura. |

A aparência do próprio painel do editor de tema tem tokens (`themeEditor.*`), mas a estrutura das abas não é API.

Já existem, para quem migra: o codemod `smz-theme migrate <theme.css>` (gera o arquivo de tema a partir das variáveis `--smz-*` antigas), `smz-theme migrate --overrides <folha>` (sugere o token para cada seletor interno que o app sobrescrevia, a partir de `tokens/migration-map.json`), `smz-theme apply <tema.json> <app.theme.ts>` (aplica ao arquivo de tema o JSON exportado pelo editor de tema: `overrides`, `name`, `density` e `base.scale`) e, em modo de desenvolvimento, um aviso único no console listando as variáveis legadas que o app ainda define ou lê e os seletores internos das libs que as folhas do app sobrescrevem.

## Contraste

O catálogo declara os pares de texto e fundo que precisam de contraste WCAG AA (4,5:1):

| Texto | Fundo |
|---|---|
| `color.primary.contrast` | `color.primary.default` |
| `color.danger.contrast` | `color.danger.default` |
| `color.success.contrast` | `color.success.default` |
| `color.warning.contrast` | `color.warning.default` |
| `color.fg.default` | `color.surface.1` |
| `color.fg.muted` | `color.surface.1` |

Regra: ao mudar uma cor de um desses pares, mude ou confira a outra. Trocar `color.primary.default` sem rever `color.primary.contrast` é a causa mais comum de texto ilegível em botão.

Os quatro presets são testados nesses pares, em claro e escuro (`presets.spec.ts`). Exceções conhecidas, registradas no teste: texto branco sobre o verde de sucesso (3,30:1, em todos os presets) e texto branco sobre o azul do `legacyPrime` no modo claro (3,68:1).

Em modo de desenvolvimento, ao aplicar um tema o kit avisa no console cada par de texto e fundo declarado no catálogo que o tema do app deixou abaixo de AA (o que o preset padrão já traz não entra no aviso). Para conferir por código, por exemplo em um teste do app, use as funções exportadas pelo kit:

```ts
import { SMZ_CONTRAST_AA, smzContrastRatio, smzLiteralTokenValue, smzParseColor } from '@ngx-smz/ui-kit';

const text = smzParseColor(smzLiteralTokenValue(appTheme, 'color.primary.contrast', 'light'));
const background = smzParseColor(smzLiteralTokenValue(appTheme, 'color.primary.default', 'light'));
const ok = text != null && background != null && smzContrastRatio(text, background) >= SMZ_CONTRAST_AA;
```

`smzParseColor` devolve `null` para cores que só o navegador resolve (`oklch()`, `color-mix()`); nesses casos confira no navegador.
