# Migração dos layouts do core para `@ngx-smz/layout`

Guia para apps que usam os layouts legados de `@ngx-smz/core` (`athena`, `new-athena`, `hephaestus`) e precisam passar para a casca de `@ngx-smz/layout` (`<app-layout>`). Complementa [`paridade-layouts.md`](./paridade-layouts.md) e a decisão 9 do [ADR 0001](./adr-0001-contrato-de-tema.md).

Escrito a partir do código do branch `feat/89-ds-4-layout` (issue #99). Os nomes abaixo são os do código; onde o código não tem o que o roteiro previa, o texto diz.

## Por que migrar, o que muda e o que não muda

Os três layouts do core ficaram fora do contrato de tema do Design System: continuam lendo as variáveis antigas (`--surface-a`, `--text-color`…) por alias e não respondem ao arquivo de tema. A casca de `@ngx-smz/layout` lê os tokens `layout.*` do tema, então cor, largura e tipografia da casca passam a ser definidas no mesmo arquivo que o resto do app. Na migração mudam o componente da casca (`<smz-ui-*-layout>` vira `<app-layout>`), a configuração (`SmzLayoutsConfig` e `NewAthenaLayout`/`AthenaLayout`/`HephaestusLayout` viram signals entregues a `configureSmzUILayout()`), o estado (NGXS vira signals em `LayoutService`), as folhas de estilo e a forma de tematizar. Não mudam as rotas do app, a chave `data.layout` das rotas, os nomes dos slots `smzTemplate`, o modelo do menu (`SmzUiMenuItem[]`) nem os demais módulos do core (formulários, tabelas, diálogos, autenticação).

No menu, os `queryParams` de um item com `routerLink` vão como parâmetros de matriz (`/query;queryType=Query;group=Piping`), como nos layouts do core, e o item só fica ativo com os mesmos parâmetros. Um item com `items: []` é item final, como um sem `items`.

### Calendário de remoção

| Quando | O que acontece |
|---|---|
| Agora (21.10) | `NewAthenaLayoutComponent`, `AthenaLayoutComponent`, `HephaestusLayoutComponent`, seus módulos, `SmzContentTheme`, `SmzContentThemes`, `ColorSchemaDefinition`, `SmzColorSchemas` e o gerenciador de tema antigo estão marcados com `@deprecated` no código. Continuam funcionando, congelados. |
| 22.0 | Os três layouts, `legacy-layout.scss`, as variáveis legadas, os 13 `smz-theme-<cor>.scss` e a opção `important: true` do preset Tailwind do core são removidos. |

Os três layouts estão marcados com `@deprecated` (JSDoc) e, em modo de desenvolvimento, escrevem um aviso no console na primeira vez em que são criados. Em produção não há aviso.

## Passo a passo

### 1. Instalar e conferir versões

```bash
npm install @ngx-smz/ui-kit @ngx-smz/core @ngx-smz/layout
```

`@ngx-smz/layout` exige `@ngx-smz/ui-kit` e `@ngx-smz/core` em `>=21.12.0 <22.0.0` desde a `21.12.0` (os três na mesma versão; na `21.11.x` o intervalo era `>=21.11.0 <22.0.0` e até a `21.10.x`, `>=21.10.0-0 <22.0.0`) e `@ngxs/store` `>=21.0.0 <22.0.0`.

Depois do `npm install` de uma versão nova das bibliotecas, reinicie o `ng serve` que estiver rodando: um servidor de desenvolvimento que já estava no ar continua servindo o JavaScript anterior da biblioteca (o CSS atualiza), o que dá resultado falso ao conferir uma correção.

### 2. Criar os signals de configuração

A casca recebe cinco signals graváveis. Crie um arquivo para cada um (os apps de vitrine usam `src/app/layout/`):

```ts
// layout/app.sidebar.ts
import { signal } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const appSidebar = signal<SmzUiMenuItem[]>([]);
```

```ts
// layout/app.topbar.ts
import { signal } from '@angular/core';
import { Topbar } from '@ngx-smz/layout';

export const appTopbar = signal<Topbar>({
  showMenuToggle: true,
  showBackButton: false,
  appName: 'Meu app',
  logoPath: { light: 'assets/layout/app/horizontal-light.svg', dark: 'assets/layout/app/horizontal-dark.svg' },
});
```

```ts
// layout/app.footer.ts
import { signal } from '@angular/core';
import { Footer } from '@ngx-smz/layout';

export const appFooter = signal<Footer>({
  leftSideText: '(v1.2.3) Minha empresa',
  rightSideImages: ['assets/layout/company/marca.svg'],
});
```

```ts
// layout/app.layout.ts e layout/app.state.ts
import { signal } from '@angular/core';
import { LayoutConfig, LayoutState } from '@ngx-smz/layout';

export const appLayout = signal<LayoutConfig>({ darkTheme: false, menuMode: 'static' });

export const appLayoutState = signal<LayoutState>({
  staticMenuDesktopInactive: false,
  overlayMenuActive: false,
  configSidebarVisible: false,
  staticMenuMobileActive: false,
  menuHoverActive: false,
});
```

### 3. Trocar o módulo do layout pelo builder

Antes, em `app.config.ts`:

```ts
importProvidersFrom([
  NgxSmzUiModule.forRoot(UiBuilder),
  // ...
  NewAthenaProviderModule.forRoot(smzAthenaConfig),   // ou HephaestusProviderModule.forRoot(...), AthenaLayoutModule.forRoot(...)
]),
```

Depois:

```ts
import { configureSmzUILayout } from '@ngx-smz/layout';

providers: [
  importProvidersFrom([NgxSmzUiModule.forRoot(UiBuilder) /* ... sem o módulo do layout */]),
  configureSmzUILayout()
    .withSidebar(appSidebar)
    .withFooter(appFooter)
    .withTopbar(appTopbar)
    .withLayout(appLayout)
    .withLayoutState(appLayoutState)
    .withMenu({ menuMode: 'horizontal', sidebarWidth: '16rem', sidebarSlimWidth: '6rem' })
    .withLoader({ type: 'cube', title: 'Carregando...', message: 'Aguarde por favor' })
    .withToast({ position: 'bottom-right' })
    .withMenuAuthorization(() => {
      const access = inject(AccessControlService);
      return (claims: string[]): boolean => access.hasClaim(claims);
    })
    .build(),
]
```

Métodos do builder (`SmzUILayoutProvisionBuilder`):

| Método | Obrigatório | Recebe |
|---|---|---|
| `withSidebar(sidebar)` | sim | `WritableSignal<SmzUiMenuItem[]>` |
| `withFooter(footer)` | sim | `WritableSignal<Footer>` |
| `withTopbar(topbar)` | sim | `WritableSignal<Topbar>` |
| `withLayout(layout)` | sim | `WritableSignal<LayoutConfig>` |
| `withLayoutState(state)` | sim | `WritableSignal<LayoutState>` |
| `withMenu(options)` | não | `{ menuMode?, sidebarWidth?, sidebarSlimWidth? }`, gravado no signal de `withLayout` |
| `withLoader(loader?)` | não | `LayoutLoader` ou signal; sem a chamada a casca não monta loader. Com ela, o loader cobre a carga inicial, o carregamento global do core (`globalIsLoading`) e o `LayoutLoaderService.show()` do app |
| `withToast(toast?)` | não | `LayoutToast` ou signal; sem a chamada a casca não monta `<ui-toast>` |
| `withAssistance(assistance?)` | não | `LayoutAssistance` ou signal; sem a chamada não há assistência |
| `withMenuAuthorization(factory)` | não | fábrica executada no bootstrap (pode usar `inject()`), devolve `(claims: string[]) => boolean` |
| `withFeatures(factory)` | não | alternativa aos `with…` granulares: devolve `SmzUILayoutConfigType[]` já montado. Não combina com eles (o builder lança erro) |
| `build()` | sim | devolve `EnvironmentProviders`; lança erro se faltar um dos cinco signals |

`provideSmzUILayout(initializers, resolveHasClaim?)` é a forma antiga e equivale a `withFeatures` + `withMenuAuthorization`.

`provideSmzLayoutLogging(() => [{ logging: appLoggingLayout }])` é opcional: liga e ajusta os logs da casca (`LoggingConfig`: `enabled`, `level`, `restrictedScopes`). Sem ele o log fica desligado e a casca funciona do mesmo jeito (até a `21.10.0-next.30`, a falta dele lançava NG0201 e a topbar não aparecia).

A chamada `.layouts(smzLayoutsConfig)` do `SmzUiBuilder` continua existindo: outras partes do core ainda leem `GlobalInjector.config.layouts` (por exemplo `LayoutUiActions.Initialize`). Nesta etapa sai só o módulo do layout; os campos de `SmzLayoutsConfig` que a casca usava passam para os signals conforme a tabela da próxima seção.

O que os layouts do core faziam ao nascer e quem faz agora:

| Antes (layout do core) | Depois |
|---|---|
| `PrimeConfigService.init()` no `smz-ui-outlet`: tradução do `SmzUiBuilder` nos textos do kit (filtro da tabela, calendário) e filtros do core | Automático desde a `21.10.0-next.31`: `NgxSmzUiModule.forRoot` chama na inicialização. Até a `next.30`, sem a chamada os textos do kit saíam em inglês ("Match All", "Add Rule"). Chamar de novo não muda nada. |
| `UiLocalizationDbActions.SetLocales`/`SetCurrent` no `smz-ui-outlet`, com `rbkUtils.uiLocalization.isEnabled` | No inicializador do app, só se o app usa `uiLocalization`. |
| `LayoutUiActions.Initialize` no componente do layout: estado NGXS `layout` (nome, logotipo, loader, toast, assistência) e `SetColorSchema`, que grava as variáveis da paleta antiga no `<html>` | Não é necessário com a casca nova. Dispare só se o app ainda lê `LayoutUiSelectors` desse estado; ele regrava as variáveis da paleta antiga. |

Inicializador completo de um app migrado (o perfil da topbar está na seção 5):

```ts
provideAppInitializer(() => {
  const store = inject(Store);

  // Só se o app monta o menu com `MenuHelperService.setMenu`/`setMenuBuild`: `appSidebar` recebe esse menu e acompanha
  // cada `rebuild()` (inclusive os de login). Sem `setMenu`, o app preenche `appSidebar`, e o bind só acrescenta o menu
  // de navegação da autorização (`rbkUtils.authorization.navigationMenu`).
  inject(MenuHelperService).bindNavigationMenuToSidebar(appSidebar);

  // Só com `rbkUtils.uiLocalization.isEnabled` (antes, o smz-ui-outlet fazia isto).
  const localization = GlobalInjector.config.rbkUtils.uiLocalization;
  if (localization?.isEnabled) {
    store.dispatch(new UiLocalizationDbActions.SetLocales(localization.locales));
    store.dispatch(new UiLocalizationDbActions.SetCurrent(localization.current));
  }

  // Não é mais preciso: `inject(PrimeConfigService).init()` (automático) nem `new LayoutUiActions.Initialize()`.
}),
```

### 4. Trocar o componente

Antes, no componente raiz:

```html
<smz-ui-new-athena-layout [menu]="menu" [profile]="profile" [notifications]="notifications">
  <ng-template smzTemplate="headerExtras"><smz-tenant-switch /></ng-template>
  <router-outlet></router-outlet>
</smz-ui-new-athena-layout>
```

Depois:

```ts
import { AppLayout } from '@ngx-smz/layout';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [AppLayout, SmzTemplateDirective, SmzTenantSwitchComponent],
  template: `
    <app-layout>
      <ng-template smzTemplate="headerExtras"><smz-tenant-switch /></ng-template>
    </app-layout>
  `,
})
export class AppComponent {}
```

`<app-layout>` não tem inputs e já contém o `<router-outlet>`: remova o `<router-outlet>` que ficava dentro do layout antigo e os imports `NewAthenaLayoutModule`, `AthenaLayoutModule` ou `HephaestusLayoutModule`.

### 5. Mover menu, perfil e notificações

- Menu: há dois caminhos, e `inject(MenuHelperService).bindNavigationMenuToSidebar(appSidebar)` serve aos dois.
  - App que monta o menu com `MenuHelperService.setMenu` ou `setMenuBuild` (como fazia com os layouts do core): chame o bind uma vez. `appSidebar` recebe o menu montado (`MenuHelperService.menu`, que já inclui o menu de navegação da autorização, sem duplicar) e é atualizado a cada `setMenu` e a cada `rebuild()`, inclusive os que o serviço dispara em `RemoteLoginSuccess` e `LocalLoginSuccess`. Com `setMenuBuild`, o menu existe a partir do primeiro `rebuild()`. Até a 21.10.0-next.35 o bind não copiava esse menu e a barra ficava vazia (ng-smz#101).
  - App que grava os itens direto (`appSidebar.set(items)`): o bind só acrescenta o menu de navegação da autorização (`rbkUtils.authorization.navigationMenu`) ao que o signal já tem, e o refaz a cada `rebuild()`.
- Perfil: os itens do antigo `[profile]` vão para `topbar.features[].menuItems`. Exemplo, em um `provideAppInitializer`:

```ts
const config = inject(SMZ_UI_LAYOUT_CONFIG);
const store = inject(Store);

config.topbar.update((state) => ({
  ...state,
  features: [{
    icon: signal('fa-solid fa-user'),
    placeholder: 'avatar-placeholder.png',
    profileMessage: 'Olá, ',
    username: store.select(AuthenticationSelectors.username),
    menuItems: [{ label: 'Sair', icon: 'fa-solid fa-right-from-bracket', command: () => store.dispatch(new AuthenticationActions.Logout(null)) }],
  }],
}));
```

- Notificações: `showNotifications: true` em `Topbar` mostra o sino do core (`smz-ui-notifications`). O sino lê `rbkUtils.notifications` e o estado `ui.notifications`; sem essa configuração do core ele não é criado.

### 6. Trocar os estilos

Veja a seção [Estilos](#estilos).

### 7. Aplicar o arquivo de tema

Veja a seção [Tema](#tema).

### 8. Conferir

Veja [Conferência por comparação de telas](#conferência-por-comparação-de-telas) e a [lista final](#lista-de-conferência).

## Configuração, campo a campo

### `SmzLayoutsConfig`

| Campo legado | Em `@ngx-smz/layout` | Observação |
|---|---|---|
| `debugMode` | sem equivalente | Os logs da casca são configurados por `provideSmzLayoutLogging(...)`. |
| `useDock` | sem equivalente | O campo é declarado mas nenhum código do core o lê. O dock em si (`<smz-ui-dock>`) era montado pelo `smz-ui-outlet`; se o app usa, monte o componente do core no componente raiz. Pendente de confirmação de uso. |
| `appLogo.horizontal.light` / `.dark` | `Topbar.logoPath.light` / `.dark` | Um formato só. Para o rodapé, `Footer.leftLogoPath`. |
| `appLogo.vertical`, `appLogo.typo`, `appLogo.icon` | sem equivalente | A casca usa um único logotipo por modo. Escolha o arquivo que serve à topbar. |
| `appName` | `Topbar.appName` | Some abaixo de 992px. |
| `footer.leftSideText` | `Footer.leftSideText` | Mesmo nome. |
| `footer.rightSideText` | `Footer.rightSideText` | Mesmo nome. |
| `footer.rightSideImages` | `Footer.rightSideImages` | Mesmo nome. |
| `footer.rightSideImageStyleClass` | `Footer.rightSideImageStyleClass` | Padrão `max-w-24`. |
| `footer.showLogo` | `Footer.leftLogoPath` (`light`/`dark`) | O logotipo aparece quando o caminho é informado. |
| `footer.showAppName` | sem equivalente | Escreva o nome em `Footer.leftSideText`. |
| (novo) | `Footer.version`, `Footer.copyright`, `Footer.rightLogoPath` | Campos que só existem na casca nova. |
| `usernameProperty` | `Topbar.features[].username` | A casca não lê o estado de autenticação: o app entrega o valor (texto, `Signal` ou `Observable`, tipo `TopbarValue<string>`). |
| `useAvatar`, `avatarProperty` | `Topbar.features[].avatar` (`Signal<string>`) e `placeholder` | Sem valor em `avatar`, a topbar mostra `icon`. |
| `profileMessage` | `Topbar.features[].profileMessage` | |
| `themes.content` | arquivo de tema (`defineSmzTheme`) e `LayoutConfig.darkTheme` | Ver [Tema](#tema). |
| `themes.schema` | tokens do arquivo de tema | Ver [Tema](#tema). |
| `themes.custom` | tokens do arquivo de tema | As variáveis do `ColorSchema` viram tokens (tabela em [Tema](#tema)). |
| `themes.forceDimmer` | sem equivalente | Não há modo "dimmed". Ajuste as superfícies do tema. |
| `themes.system` (`enabled`, `light`, `dark`) | sem equivalente pronto | O app lê `matchMedia('(prefers-color-scheme: dark)')` e grava `darkTheme` no signal de `withLayout`. |
| `toast.position` | `.withToast({ position })` | Tipo `SmzToastPosition`. Padrão `bottom-right`. |
| `loader.type` | `.withLoader({ type })` | `'cube'` ou `'square'` (`LayoutLoaderType`); não usa mais o enum `SmzLoader`. |
| `loader.title` | `.withLoader({ title })` | Padrão `Carregando...`. |
| `loader.message` | `.withLoader({ message })` | Padrão `Aguarde por favor`. |
| `loader.globalLoaderPendingTimeout` | continua no `SmzUiBuilder` do core (`layouts.loader.globalLoaderPendingTimeout`) | Quem lê é o interceptor de requisições pendentes do core, que espera esse prazo depois da última requisição antes de despachar `StopGlobalLoading`; vale também com a casca nova. Não é o `timeout` de `.withLoader()`, que é o prazo (ms) para o loader inicial se esconder sozinho. |
| `pages.notFoundTitle` | `ErrorPagesConfigService.updateConfig({ notfound: { title } })` | Ver exemplo abaixo. |
| `pages.notFoundMessage` | `notfound.message` | |
| `pages.notFoundImagePath` | `notfound.backgroundPath` | |
| `dialogs.closeAllAfterNavigate` | sem equivalente na casca | Era executado pelo `RouterDataListenerService`, que só os layouts legados instanciam. O app passa a chamar `SmzDialogsService.closeAll()` em `NavigationEnd`. |
| `assistance.isEnabled` | `.withAssistance({ isEnabled })` | A assistência só existe quando `withAssistance` é chamado. |
| `assistance.isVisible` | `LayoutAssistance.isVisible` | |
| `assistance.buttonPosition` | `LayoutAssistance.buttonPosition` | Mesmos seis valores (`left-top`… `right-bottom`). |
| `assistance.sidebarData.position` | `LayoutAssistance.position` | Só `'left'` ou `'right'`. |
| (novo) | `LayoutAssistance.icon`, `title`, `showLayoutOptions`, `component` | |
| `applicationActions.registerLogs` | sem equivalente na casca | `ApplicationActions.SetLogExtraData` e `SetLogApplicatinArea` eram disparadas pelo `RouterDataListenerService`. Se o app depende delas, dispare em `NavigationEnd`. |
| `monitoreMouseEvents` | sem equivalente | Era lido pelo `smz-ui-outlet`. |
| `_internal` | sem equivalente | Uso interno do layout `hephaestus`. |

Páginas de erro:

```ts
import { ErrorPagesConfigService, ErrorsRoutes } from '@ngx-smz/layout';

const pages = inject(ErrorPagesConfigService);
pages.updateConfig({
  notfound: { ...pages.config().notfound, title: 'Página não encontrada', message: '...', backgroundPath: 'assets/images/pages/bg-404.jpg' },
});
```

`ErrorsRoutes` traz as rotas `access`, `error` e `notfound`, já com `data.layout.mode: 'none'`.

### `NewAthenaLayout`, `AthenaLayout` e `HephaestusLayout`

| Campo legado | Layouts | Em `@ngx-smz/layout` | Observação |
|---|---|---|---|
| `menu` (`MenuType.STATIC`, `OVERLAY`, `SLIM`, `HORIZONTAL`) | os três (`HORIZONTAL` não existe no `hephaestus`) | `.withMenu({ menuMode })` ou `LayoutConfig.menuMode` | Os valores são as mesmas strings: `'static'`, `'overlay'`, `'slim'`, `'horizontal'`. |
| `sidebarState` (`SidebarState.ACTIVE` / `INACTIVE`) | os três | `LayoutState.staticMenuDesktopInactive` (menu `static`) ou `LayoutState.overlayMenuActive` (menu `overlay`) | `INACTIVE` equivale a `staticMenuDesktopInactive: true`. |
| `mobileSidebarState` | os três | `LayoutState.staticMenuMobileActive` | `ACTIVE` equivale a `true`. |
| `sidebarWidth` | os três | `.withMenu({ sidebarWidth })`, `LayoutConfig.sidebarWidth` ou o token `layout.sidebar.width` | O padrão mudou: `16rem` no legado, `20rem` no token. |
| `sidebarSlimWidth` | os três | `.withMenu({ sidebarSlimWidth })`, `LayoutConfig.sidebarSlimWidth` ou o token `layout.sidebar.slim.width` | Padrão `6rem` nos dois. |
| `enlargeTopbarLogo` | `athena`, `new-athena` | sem equivalente | O logotipo da topbar tem altura fixa. Use um arquivo de imagem adequado. |
| `hideResponsiveMenuButton` | `athena`, `new-athena` | `Topbar.showMenuToggle: false` | Esconde o botão em todas as larguras. Nos menus `slim` e `horizontal` o botão já some acima de 992px. |
| `topbarMenuIcon` (`toOpen`, `toClose`) | `hephaestus` | sem equivalente | O ícone do botão é fixo (`fa-solid fa-bars`). |
| `enableNavigationBack` | `hephaestus` | `Topbar.showBackButton` | Usa `NavigationService` da casca. |
| `hideSidebarAfterNavigationEnd` | `hephaestus` | sem opção | Passou a ser o comportamento fixo: `<app-layout>` fecha a gaveta e o overlay em todo `NavigationEnd`. |

Campos que só existem na casca nova: `LayoutConfig.showSidebar`, `LayoutConfig.darkTheme`, `LayoutConfig.preset`, `LayoutConfig.primary`, `LayoutConfig.surface` (os três últimos são usados pelo configurador), `Topbar.showConfigurator`, `Topbar.showDarkModeToggle`, `Topbar.showProfileMenu`, `Topbar.menuItems`.

### Estado e ações

O estado saiu do NGXS. Não há ações: o app lê e grava os signals.

| Legado (NGXS) | Casca nova |
|---|---|
| `UiAthenaActions.ToggleSidebar`, `ToggleMobileSidebar`, `UiHephaestusActions.*` equivalentes | `LayoutService.onMenuToggle()` |
| `UiAthenaActions.ShowSidebar`, `HideSidebar` | `LayoutService.layoutState.update(...)` nos campos de `LayoutState` |
| `UiAthenaActions.SetMenu`, `SetSidebarWidth`, `SetSidebarSlimWidth` | `LayoutService.layoutConfig.update((c) => ({ ...c, menuMode, sidebarWidth, sidebarSlimWidth }))` |
| `LayoutUiActions.SetTopbarTitle` (a partir de `data.title`) | `PageTitleService` lê `data.title` da rota mais interna; não é preciso disparar nada |
| `LayoutUiActions.NavigateBack` | `NavigationService.goBack()` |
| `LayoutUiActions.ShowConfigAssistance`, `HideConfigAssistance` | campo `isVisible` do signal entregue a `withAssistance` |
| `LayoutUiActions.SetToastPosition` | campo `position` do signal entregue a `withToast` |
| `ApplicationActions.StartGlobalLoading`, `StopGlobalLoading` (`ApplicationSelectors.globalIsLoading`) | Continuam no core e valem com a casca: com `.withLoader()`, o `<app-loader>` mostra o loader enquanto `globalIsLoading` está ligado |
| mostrar e esconder o loader por conta do app | `LayoutLoaderService.show(timeout?)` e `hide()`; `hide()` desfaz só o `show()` do app, sem esconder o loader inicial nem o do carregamento global |
| `LayoutUiActions.SetContentTheme`, `SetColorSchema` | `SmzThemeService.setTheme(...)` e `LayoutConfig.darkTheme` |

## Inputs e slots

| `<smz-ui-*-layout>` | `<app-layout>` | Observação |
|---|---|---|
| `[menu]` (`SmzUiMenuItem[]`; `SmzMenuItem[]` no `hephaestus`) | `.withSidebar(signal)` | A visibilidade por permissão sai de `.withMenuAuthorization()`. |
| `[profile]` (`SmzUiMenuItem[]`) | `Topbar.features[].menuItems` | Com `icon`, `avatar`, `username`, `profileMessage`, `tooltip`, `label`. |
| `[notifications]` (`SmzNotification[]`) | `Topbar.showNotifications: true` | A lista passada por input não tem equivalente: o sino lê o estado `ui.notifications` do core. |
| conteúdo projetado (`<router-outlet>` dentro do layout) | nenhum | `<app-layout>` tem `<router-outlet>` próprio. |
| `smzTemplate="headerExtras"` | `smzTemplate="headerExtras"` | Mesmo nome, dentro de `<app-layout>`. |
| `smzTemplate="headerExtrasLandscape"` (só `new-athena`) | `smzTemplate="headerExtrasLandscape"` | Tem precedência sobre `headerExtras` com a tela em paisagem. |
| `smzTemplate="headerExtrasPortrait"` (só `new-athena`) | `smzTemplate="headerExtrasPortrait"` | Tem precedência sobre `headerExtras` com a tela em retrato. |
| `smzTemplate="footerExtras"` | `smzTemplate="footerExtras"` | Aparece depois de `rightSideText`. |
| (novo) | `Topbar.menuItems[]` | Botões (`icon`, `label`, `tooltip`, `routerLink`, `callback`) ou um componente injetado (`component`). |

A diretiva é `SmzTemplateDirective`, de `@ngx-smz/ui-kit`. Os nomes `layout` e `content` que aparecem nos templates dos layouts legados são internos e não fazem parte da API.

Componente na topbar sem template:

```ts
export const appTopbar = signal<Topbar>({
  showMenuToggle: true,
  menuItems: [{ component: { component: SmzTenantSwitchComponent, inputs: [], outputs: [] } }],
});
```

## Dados de rota

A chave continua sendo `data.layout`. O tipo passa de `RouteLayoutData` (core) para `LayoutRouteData` (`@ngx-smz/layout`), com as mesmas propriedades:

| Propriedade | Tipo | Legado | Casca nova |
|---|---|---|---|
| `mode` | `LayoutRouteMode` | `'full'`, `'menu-only'`, `'topbar-only'`, `'none'`, `'custom'` | `'full'`, `'menu-only'`, `'topbar-only'`, `'none'`. Qualquer outro valor, inclusive `'custom'`, vale como `'full'`. |
| `hideFooter` | `boolean` | padrão `false` | padrão `false`. O rodapé só aparece em `mode: 'full'`, como antes. |
| `contentPadding` | `string` | padrão `'2em'` | sem valor, vale o espaçamento da casca; com valor, o espaçamento da casca sai e o valor entra em `.layout-main`. |
| `contentStyleClass` | `string` | classes em `.layout-content-container` (ou `.layout-content` no `hephaestus`) | classes em `.layout-main`. |

```ts
import { LayoutRouteData } from '@ngx-smz/layout';

{ path: 'mapa', component: MapaPage, data: { title: 'Mapa', layout: { mode: 'topbar-only', contentPadding: '0' } satisfies LayoutRouteData } }
```

O `data.layout` das rotas pai vale para as filhas, e a filha sobrescreve campo a campo. `data.title` é lido por `PageTitleService` e aparece na topbar. Para trocar a casca sem navegar, `RouteLayoutService.set(layout)` impõe um layout e `set(null)` devolve o controle à rota.

## Estilos

### Arquivos

| Antes | Depois | Observação |
|---|---|---|
| `@ngx-smz/layout/resources/layout/legacy-layout.scss` | `@ngx-smz/layout/resources/layout/layout.scss` | `legacy-layout.scss` só define variáveis legadas (`_legacy-common`, `_light`, `_dark`). `layout.scss` traz o CSS da casca e um subconjunto dessas variáveis (`_common`). |
| `layouts/<layout>/layout.component.scss`, `styles.scss` e os SCSS dos componentes de cada layout (em `smz-layouts`) | nada | Eram carregados pelos próprios componentes (`styleUrls`, `ViewEncapsulation.None`). Saem junto com o componente; não há import a trocar. |
| `@ngx-smz/core/resources/assets/scss/layouts/smz-theme-<cor>.scss` (13 arquivos) | arquivo de tema | Congelados, saem na 22.0. |
| `@ngx-smz/core/resources/assets/scss/styles.scss` | continua | Estilos dos módulos do core (tabelas, diálogos, formulários). Não é do layout. |
| folhas carregadas por `ThemeManagerService.createCss(...)` | `styles.scss` do app ou tokens do tema | O serviço está depreciado. |

```scss
/* antes */
@use '@ngx-smz/layout/resources/layout/legacy-layout.scss';
@use '@ngx-smz/core/resources/assets/scss/styles.scss';

/* depois */
@use '@ngx-smz/layout/resources/layout/layout.scss';
@use '@ngx-smz/core/resources/assets/scss/styles.scss';
```

Os dois arquivos podem conviver durante a migração. Remova `legacy-layout.scss` quando as três condições valerem:

1. **Core em 21.10.0-next.32 ou mais novo.** Até a next.31, o `styles.scss` do core carregava três folhas que liam variáveis legadas: o estilo de preenchimento automático dos campos (`extras/browser.scss`: `--surface-d`, `--text-color`, `--surface-f`), o realce de JSON dos diálogos (`extras/pretty-json.scss`: `--primary-color`, `--surface-400`, `--surface-900`) e `pages/app-exceptions.scss` (`--text-color-secondary`, `--primary-color`). Sem o arquivo legado, os campos preenchidos pelo navegador perdiam borda, fundo e cor do texto. A partir da next.32 as três leem os tokens `--smz-*`; nenhum outro código vivo do core lê variável legada.
2. **Nenhum layout legado do core em uso** (`smz-ui-athena-layout`, `smz-ui-new-athena-layout`, `smz-ui-hephaestus-layout` e as peças de `smz-layouts`, como o loader global). São eles que leem `--surface-d`, `--primary-color-text`, `--surface-a` e as demais centenas de vezes: os estilos estão embutidos no JavaScript do core, mas só entram na página quando o componente é criado. Contar `var(--surface-d)` no pacote compilado não diz se o app precisa do arquivo.
3. **O app não lê o vocabulário antigo**: nenhum `var(--…)` da tabela abaixo marcado com "não" no CSS do app, nenhuma classe do preset Tailwind do core que aponta para ele (`bg-surface-a`, `border-surface-d`, `text-text-color`, `bg-primary-color`, `text-primary-color-text`…) nos templates do app e nenhuma regra do app que dependa de `--content-padding`, `--inline-spacing` ou `--border-radius`. Busca sugerida no `src` do app: `var\(--(surface-[a-f0-9]|primary-color-text|surface-section|surface-ground|text-color|content-padding|inline-spacing|border-radius|gray-)` e `-(surface-[a-f]|text-color|primary-color|surface-section)\b`.

As variáveis que `layout.scss` ainda define (coluna "sim") continuam valendo sem o arquivo legado.

### Variáveis legadas e tokens

Mapa de `variables/_legacy-common.scss`. As variáveis de cor `--smz-color-*` guardam canais RGB, por isso o uso é `rgb(var(--smz-color-…))`.

| Variável legada | Valor em token | `layout.scss` ainda define? |
|---|---|---|
| `--primary-color` | `rgb(var(--smz-color-primary))` | sim |
| `--primary-contrast-color`, `--primary-color-text` | `rgb(var(--smz-color-on-primary))` | `--primary-contrast-color` sim; `--primary-color-text` não |
| `--text-color` | `rgb(var(--smz-color-fg))` | sim |
| `--text-color-secondary` | `rgb(var(--smz-color-fg-muted))` | sim |
| `--surface-border`, `--surface-d` | `rgb(var(--smz-color-line))` | `--surface-border` sim; `--surface-d` não |
| `--surface-card`, `--surface-a`, `--surface-section` | `rgb(var(--smz-color-surface-1))` | `--surface-card` sim; as outras não |
| `--surface-ground`, `--surface-b` | `rgb(var(--smz-color-surface-0))` | `--surface-ground` sim; `--surface-b` não |
| `--surface-hover`, `--surface-c` | `rgb(var(--smz-color-surface-3))` | `--surface-hover` sim; `--surface-c` não |
| `--surface-overlay`, `--surface-e`, `--surface-f` | `rgb(var(--smz-color-surface-2))` | `--surface-overlay` sim; as outras não |
| `--transition-duration`, `--element-transition-duration` | `var(--smz-duration)` | sim |
| `--content-border-radius` | `var(--smz-radius-card)` | sim |
| `--focus-ring-color` | `rgb(var(--smz-color-focus))` | sim (aponta para `--smz-layout-focus-outline-color`) |
| `--focus-ring-width`, `--focus-ring-shadow` | `2px`, `none` | sim (apontam para `--smz-layout-focus-ring-width` e `--smz-layout-focus-shadow`) |
| `--focus-ring-style`, `--focus-ring-offset` | `solid`, `2px` (fixos) | sim |
| `--focus-ring` | `0 0 0 var(--focus-ring-width) var(--focus-ring-color)` | não |
| `--maskbg` | `rgb(0 0 0 / 0.4)` | sim (aponta para `--smz-layout-mask-background`) |
| `--layout-section-transition-duration` | `0.2s` | sim (aponta para `--smz-layout-duration`) |
| `--surface-0` a `--surface-900`, `--gray-50` a `--gray-900` | escala fixa (não segue o tema) | não. Use os utilitários `surface-50`… do preset Tailwind do kit ou os semânticos. |
| `--content-padding`, `--inline-spacing`, `--border-radius` | `1.25rem`, `0.5rem`, `6px` (fixos) | não. Para raio, `var(--smz-radius-control)` ou `var(--smz-radius-card)`. |

Duas consequências:

- A casca nova não lê mais essas variáveis. Redefinir `--surface-card` ou `--text-color` no CSS do app não muda a topbar nem a sidebar; a mudança vai no arquivo de tema.
- As classes Tailwind do vocabulário antigo (`bg-surface-a`, `text-text-color`, `bg-primary-color`…), do preset do core, apontam para as variáveis legadas. Sem `legacy-layout.scss`, as que dependem de variáveis marcadas com "não" ficam sem valor. Troque-as pelos utilitários do tema do kit (`bg-ui-*`, `text-ui-*`) antes de remover o import.

### Seletores

Os seletores internos mudaram. CSS do app que sobrescrevia os antigos deixa de casar:

| Legado | Casca nova |
|---|---|
| `.layout-wrapper .topbar` | `.layout-topbar` |
| `.layout-menu-container` (`athena`, `new-athena`), `.layout-sidebar` (`hephaestus`) | `.layout-sidebar` |
| `.layout-content`, `.layout-content-container` | `.layout-main-container`, `.layout-main` |

A recomendação é não reescrever essas regras com os seletores novos, e sim passá-las para tokens `layout.*` (próxima seção).

## Tema

### De `themes.content` e `schema` para o arquivo de tema

`SmzContentTheme.*` apontava para uma folha de estilo de tema do PrimeNG e `schema` (`ColorSchemaDefinition` ou `themes.custom`) aplicava um conjunto de variáveis `--primary-color-*`. Os dois são substituídos por um arquivo de tema, criado com `defineSmzTheme` e aplicado na inicialização.

Presets disponíveis em `@ngx-smz/ui-kit` (também em `SMZ_THEME_PRESETS`, pelo nome):

| Preset | Nome | Uso |
|---|---|---|
| `smzDefaultPreset` | `default` | Visual padrão das libs: azul sobre superfícies cinza-azuladas, claro e escuro. |
| `smzLegacyPrimePreset` | `legacyPrime` | Aproxima o tema Lara azul do PrimeNG (primária mais clara, texto cinza, cantos de 6px, fundo azulado). Ponto de partida para quem quer manter a aparência antiga. Não é cópia pixel a pixel. |
| `smzAthenaPreset` | `athena` | Tema do app de vitrine Athena: primária vinho (`#970c10`). |
| `smzHephaestusPreset` | `hephaestus` | Tema do app de vitrine Hephaestus: primária âmbar com texto escuro. |

Não existe um preset por valor de `SmzContentTheme`. A equivalência é por família:

| `themes.content` | Arquivo de tema |
|---|---|
| temas claros (`tone: 'light'` em `SmzContentThemes`: `LARA_LIGHT_*`, `SAGA_*`, `NOVA*`, `MD_LIGHT_*`, `BOOTSTRAP4_LIGHT_*`, `FLUENT_LIGHT`, `TAILWIND_LIGHT`, `RHEA`…) | `extends: smzLegacyPrimePreset`, com a cor primária do tema antigo; `LayoutConfig.darkTheme: false` |
| temas escuros (`tone: 'dark'`: `LARA_DARK_*`, `ARYA_*`, `VELA_*`, `LUNA_*`, `MD_DARK_*`, `BOOTSTRAP4_DARK_*`…) | o mesmo arquivo de tema, com `LayoutConfig.darkTheme: true` |
| `CUSTOM_LIGHT`, `CUSTOM_DARK` | o tema próprio do app; os apps de vitrine usam `smzAthenaPreset` e `smzHephaestusPreset` |
| `CUSTOM_LIGHT_DIMMED`, `CUSTOM_DARK_DIMMED` | sem equivalente; ajuste `color.surface.*` no tema |

Variáveis de um `ColorSchema` (`themes.schema`, `themes.custom`):

| Variável do schema | Token |
|---|---|
| `--primary-color` | `color.primary.default` (semântico) |
| `--primary-color-text` | `color.primary.contrast` (semântico) |
| `--primary-color-menu-bg` | `layout.sidebar.background` |
| `--primary-color-menu-bg-hover` | `layout.menu.item.hover.background` |
| `--primary-color-menu-text` | `layout.menu.item.color` e `layout.menu.group.color` |
| `--primary-color-menu-text-hover` | sem equivalente (o item não muda de cor de texto sob o ponteiro) |
| `--primary-color-menu-active` | `layout.menu.item.active.color` |
| `--primary-color-loading` | `layout.preloader.spinner.color` |
| `--primary-color-loading-bg` | `layout.preloader.spinner.background` |

Antes:

```ts
import { SmzLayoutsConfig, SmzContentTheme, ColorSchemaDefinition } from '@ngx-smz/core';

export const smzLayoutsConfig: SmzLayoutsConfig = {
  // ...
  themes: {
    content: SmzContentTheme.LARA_LIGHT_BLUE,
    schema: ColorSchemaDefinition.E_LIBRA,
  },
};
```

Depois:

```ts
// app.theme.ts
import { defineSmzTheme, smzLegacyPrimePreset } from '@ngx-smz/ui-kit';

export const appTheme = defineSmzTheme({
  name: 'meu-app',
  extends: smzLegacyPrimePreset,
  semantic: {
    light: {
      color: {
        primary: { default: '#1976D2', hover: '#1565C0', active: '#0D47A1', contrast: '#ffffff' },
        focus: '#1976D2',
      },
    },
  },
  components: {
    layout: {
      sidebar: { background: '{color.primary.default}' },
      menu: {
        group: { color: '{color.primary.contrast}' },
        item: { color: '{color.primary.contrast}', active: { color: '#ffffff' } },
      },
    },
  },
});
```

```ts
// smz-ui-config-builder.ts (apps com @ngx-smz/core)
new SmzUiBuilder().setTheme(appTheme) // ...
```

Apps que usam só o kit aplicam com `provideSmzTheme(appTheme)`. Em runtime, `SmzThemeService.setTheme(...)` troca o tema e `SmzThemeService.setMode('light' | 'dark')` troca o modo. `defineSmzTheme` valida caminhos e referências contra o catálogo e lança erro se um token não existir.

O modo escuro da casca vem de `LayoutConfig.darkTheme`: `LayoutService` põe a classe `app-dark` no `<html>`, que o CSS do tema reconhece junto com `data-smz-mode='dark'`.

### Raiz do documento em 14px com escala própria

A casca aplica `html { font-size: var(--smz-layout-root-font-size) }` (token `layout.root.fontSize`), que por padrão segue `text.md` (`0.875rem`, os 14px de sempre). Um app cuja raiz é 14px e cujo tema troca a escala (por exemplo `text.md: '1rem'` com `base.rootFontSize: 14`) perdia a raiz: ela vinha de `text.md` e passava a 16px, e a tela toda crescia uns 14%. A partir da 21.10.0-next.36 o app fixa a raiz no token:

```ts
defineSmzTheme({
  base: { rootFontSize: 14 },
  semantic: { text: { md: '1rem' } },
  components: { layout: { root: { fontSize: '14px' } } },
});
```

O valor de `layout.root.fontSize` sai como está: não passa pela conversão de `base.rootFontSize` e `base.scale` (na raiz, `rem` é relativo ao tamanho inicial do navegador, não à raiz do app; converter aplicaria a raiz duas vezes). Prefira `px`. Sem o token, nada muda: a raiz segue `text.md`, com a conversão dele.

### De CSS sobre seletores internos para tokens `layout.*`

Os tokens da casca estão em `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/layout.ts` (grupos `topbar`, `sidebar`, `menu`, `footer`, `heading`, `card`, `preloader`, `assistance`, `mask`, `focus`, `floating`, além de `fontFamily` e `duration`). Cada token vira uma variável `--smz-layout-…` lida por `layout.scss`.

Exemplo 1: fundo e texto da topbar.

```scss
/* antes: CSS do app sobre seletores do layout legado */
.layout-wrapper .topbar {
  background-color: #970c10;
  color: #ffffff;
}
```

```ts
// depois: arquivo de tema
defineSmzTheme({
  extends: smzLegacyPrimePreset,
  components: {
    layout: {
      topbar: {
        background: '#970c10',
        brand: { color: '#ffffff' },     // logotipo e nome do app
        action: { color: '#ffffff', hover: { background: '#860b0f' } },  // ícones das ações
        profile: { color: '#ffffff' },   // mensagem e nome do usuário
        title: { color: '#ffffff' },     // título da página
        separator: { borderColor: '#b23a3d' },
      },
    },
  },
});
```

Não há um token único de "cor do texto da topbar": o texto está dividido em `topbar.brand.color`, `topbar.action.color` e `topbar.profile.color`. O título da página (`.layout-topbar-page-title`) tem os seus: `topbar.title.color`, `topbar.title.fontSize` e `topbar.title.fontWeight`. Os apps de vitrine `projects/athena` e `projects/hephaestus` já estão migrados e servem de exemplo completo (`src/app/app.theme.ts`, `app.config.ts`, `app.component.ts`).

Exemplo 2: largura da sidebar.

```scss
/* antes */
.layout-wrapper .layout-menu-container { width: 18rem; }
/* ou, no hephaestus */
:root { --sidebar-width: 18rem; }
```

```ts
// depois, no tema
defineSmzTheme({
  components: { layout: { sidebar: { width: '18rem', slim: { width: '5rem' } } } },
});

// ou, na configuração (sobrescreve o token)
configureSmzUILayout().withLayout(appLayout).withMenu({ sidebarWidth: '18rem', sidebarSlimWidth: '5rem' })
```

## Regras de elemento que o layout antigo impunha

Os layouts do core (`new-athena`, `athena` e `hephaestus`) carregavam a folha de estilo com `ViewEncapsulation.None`: regras de ELEMENTO (`html`, `h1`, `p`, `a`, `.card`) valiam para o documento inteiro enquanto o componente do layout existia, e somem quando ele deixa de ser criado. Na comparação de capturas de um app migrado (546 telas, ng-smz#101), quase toda diferença no corpo das páginas vinha daqui. Valores conferidos em `projects/ngx-smz-ui/src/lib/modules/smz-layouts/layouts/*/styles.scss` e, na casca nova, em `resources/layout/_core.scss`, `_typography.scss` e `_utils.scss`.

| Regra do layout antigo | O que a casca nova faz | O que o app ajusta |
|---|---|---|
| `html { font-size: 14px }` (os três) | `html { font-size: var(--smz-layout-root-font-size) }`, que segue `text.md` (`0.875rem`, 14px com a escala padrão). | Nada com o tema padrão. Com escala própria (`text.md: '1rem'`), fixe `components.layout.root.fontSize: '14px'` (seção "Raiz do documento em 14px com escala própria"). |
| `body { font-size: 14px }` (`new-athena`, `athena`) | `body` não define tamanho: herda a raiz. | Nada, se a raiz ficou em 14px. |
| `h1`…`h6 { font-weight: normal; line-height: 1.2; color: inherit }` (`new-athena`, `athena`; `hephaestus` com peso `600`) | Peso `layout.heading.fontWeight` (`700`), altura de linha `layout.heading.lineHeight` (`{text.leading}`, 1.5) e cor `layout.heading.color` (`{color.fg.default}`). Tamanhos e margens iguais aos do legado. | Para o visual do legado: `components: { layout: { heading: { fontWeight: '400', lineHeight: '1.2' } } }` (`'600'` para quem vinha do `hephaestus`). O padrão não muda, para não alterar os apps que já usam a casca. |
| `p { margin: 0 0 1rem; line-height: 1.5 }` e `p:last-child { margin-bottom: 0 }` (os três) | A mesma regra, com a altura de linha em `layout.paragraph.lineHeight` (`{text.leading}`, 1.5). | Nada com `text.leading` padrão. Se o tema muda `text.leading`, fixe `layout.paragraph.lineHeight: '1.5'` para manter os parágrafos. |
| `body a { color: var(--primary-color) }` (`new-athena`, `athena`); `a { color: #1976d2 }` (`hephaestus`) | Só `a { text-decoration: none }`: o link herda a cor do texto. Não há token de cor de link. | Se as páginas contavam com links na cor primária, ponha a regra no estilo do app (`.layout-main a { color: var(--smz-primary) }`) ou use a classe do componente (`text-ui-primary`). |
| `.card { padding: 1.5rem; margin-bottom: 1rem; border-radius: 2px; box-shadow: … }` (`new-athena`, `athena`; `hephaestus` com `1.25rem`/`2rem`/`4px`) | `.card` global em `_utils.scss`: fundo `layout.card.background`, raio `layout.card.radius`, `padding: 2rem`, `margin-bottom: 2rem` (`0` no último), sem sombra. A regra vale para qualquer elemento com a classe `card`, inclusive um `.card` próprio do app. | Fundo e raio pelos tokens. Se o app usa `card` como classe própria e não quer o espaçamento da casca, sobrescreva no estilo do app com um seletor do app (`.minha-tela .card { padding: …; margin-bottom: … }`) ou troque o nome da classe; não reescreva seletores da biblioteca. A regra da casca não foi restringida porque mudaria as telas dos apps que contam com ela. |
| Checkbox do formulário com o nome ao lado da caixa (layouts antigos e core até a `next.31`) | Igual desde a `next.34`. Na `next.32` e na `next.33` o padrão foi o nome em cima da caixa. | Quem migrou nessas versões e ajustou telas para o nome em cima: `defaults: { form: { checkbox: { labelPosition: 'above' } } }` mantém aquele visual; sem isso, vale o do legado (`'inline'`). |

## O que muda de propósito

Diferenças de comportamento conferidas no código. Não são regressões; avalie cada uma antes de comparar telas.

| Tema | Legado | Casca nova |
|---|---|---|
| Menu `slim` | No `hephaestus`, o rótulo ficava embaixo do ícone. No `athena` e no `new-athena`, só o ícone, com o rótulo em um tooltip. Submenu ao lado. | Só o ícone na barra estreita; o rótulo e o submenu aparecem ao lado do item. |
| Menu `horizontal` | Componente próprio (`smz-ui-*-horizontal-menu`). | O mesmo painel da sidebar vira uma barra logo abaixo da topbar (altura no token `layout.sidebar.horizontal.height`); os grupos da raiz abrem em painel. Abaixo de 992px vira a gaveta. |
| Ponto de quebra do menu | 1024px no `athena`/`new-athena`; 991px no `hephaestus`. | 992px, literal no SCSS (`_responsive.scss`, `_topbar.scss`) e em `LayoutService.isDesktop()`. Não é configurável. |
| Botão do menu | Sempre visível, salvo `hideResponsiveMenuButton`. | Some acima de 992px nos menus `slim` e `horizontal`, que ficam sempre à vista. |
| Largura padrão da sidebar | `16rem`. | `20rem` (token). Informe `16rem` para manter. |
| Fechar o menu ao navegar | Opcional no `hephaestus` (`hideSidebarAfterNavigationEnd`). | Sempre: gaveta e overlay fecham em `NavigationEnd`. |
| Assistência | Painel com tipo de menu, larguras da sidebar e `smz-ui-global-assistance`. | Versão reduzida: modo do menu (só `static` e `overlay`), tema escuro e um componente do app (`LayoutAssistance.component`). |
| `contentPadding` sem valor | `'2em'`. | Mantém o espaçamento da casca (`2rem` nas laterais e abaixo da topbar). |
| `mode: 'custom'` | Renderizava o template do layout sem topbar, menu nem rodapé. | Vale como `'full'`. Use `'none'` se a rota desenhava a própria casca. |
| Texto do rodapé (`leftSideText`, `rightSideText`, versão e copyright) | Peso normal (400) e `0.875rem` (classe `.copyright` do `new-athena`). | Peso `500` e `{text.md}`, os padrões dos tokens `layout.footer.fontWeight` e `layout.footer.fontSize`, que reproduzem a casca nova anterior aos tokens. Para o peso e o tamanho do legado, informe no tema `components: { layout: { footer: { fontWeight: '400', fontSize: '0.875rem' } } }`. |
| Gaveta do menu abaixo de 992px | No `new-athena` (menu horizontal), começava abaixo da topbar. | No menu `horizontal`, igual: a gaveta e a máscara começam abaixo da topbar, que segue à vista com o alternador. Nos menus `static`, `overlay` e `slim`, a gaveta ocupa a altura toda da tela, por cima da topbar. |
| Texto do perfil (`profileMessage` + nome) | Lido do estado de autenticação pelo layout. | O app entrega o valor; o texto some abaixo de 992px, junto com `appName`, o título da página e o separador. |
| Loader e toast | Montados sempre pelo `smz-ui-outlet` (toast fixo em `bottom-right`). | Só com `.withLoader()` e `.withToast()`. Não chame `withToast` se o app já tem um `<ui-toast>` próprio: cada mensagem apareceria duas vezes. |
| Outras peças do `smz-ui-outlet` | Montava também `<smz-ui-dock>`, `<smz-ui-block>`, `<smz-export-dialog>` e `<smz-ui-theme-manager>`. | A casca não monta nenhuma. Se o app usa bloqueio de tela ou o diálogo de exportação do core, coloque `<smz-ui-block>` e `<smz-export-dialog>` no componente raiz. |
| Efeitos do `RouterDataListenerService` | Fechava diálogos, registrava logs e gravava o título em cada navegação. | Só o título tem substituto (`PageTitleService`). O resto passa para o app. |
| `[notifications]` | Lista passada por input. | Sino do core, ligado por `showNotifications`. |
| Dock | `useDock` (sem leitura no código) e `<smz-ui-dock>` no outlet. | Sem equivalente por enquanto; pendente de confirmação de uso. |
| Título da página e separador na topbar | O `new-athena` não mostrava o título da rota nem o separador depois do logotipo. | Mostra `data.title` da rota e um separador vertical antes do botão voltar e do título. `Topbar.showPageTitle: false` esconde o título e `Topbar.showSeparator: false` esconde o separador; os dois valem `true` por padrão (21.10.0-next.32, ng-smz#101). |
| Título da página em maiúsculas | O `hephaestus` escrevia o título da topbar em maiúsculas. | Não há token de caixa do texto: o título sai como foi escrito. |
| Antes da primeira navegação | Os layouts só montavam a topbar depois de ler a rota. | Igual: até a primeira navegação terminar (`NavigationEnd`, ou um `NavigationCancel`/`NavigationError` sem nova navegação), a casca monta só o `router-outlet` e o loader (e o `<ui-toast>`, se configurado); topbar, menu, rodapé, assistência e os slots (`headerExtras*`, `footerExtras`) ainda não existem. Uma rota com `data.layout.mode: 'none'` (login) nunca instancia os slots. `RouteLayoutService.set(...)` encerra a espera. Com `withEnabledBlockingInitialNavigation()` a navegação inicial termina junto com o bootstrap e a tela é a mesma de antes. |
| Loader durante requisições | O `smz-ui-global-loader` do `smz-ui-outlet` aparecia enquanto `ApplicationSelectors.globalIsLoading` estava ligado: o interceptor de requisições pendentes despacha `StartGlobalLoading` para as requisições com `loadingBehavior: 'global'` (o padrão dos serviços gerados) e `StopGlobalLoading` depois da última, e tabelas, upload de arquivos e documentos também despacham. | Com `.withLoader()`, igual: a casca segue `globalIsLoading` do core, além da carga inicial (até a primeira navegação ou o `timeout`) e do `LayoutLoaderService.show()` do app (21.10.0-next.35, ng-smz#101). As fontes somam: o loader fica visível enquanto qualquer uma o pede, e `hide()` desfaz só o `show()` do app. O app não precisa mais se inscrever em `globalIsLoading` nem chamar `show()`/`hide()` por conta das requisições; remova esse contorno ao atualizar. O título e a mensagem vêm de `.withLoader()`, não do estado `layout` do core (`LayoutUiActions`). Depois da carga inicial (carregamento global ou `show()`) o fundo é a camada translúcida `layout.preloader.overlay.background` (padrão `rgb(0 0 0 / 0.5)`) sobre a página, que continua bloqueando cliques, como a camada escura do legado (que também desfocava a página: sem desfoque aqui); na carga inicial vale `layout.preloader.background`. Sem `.withLoader()` não há loader nenhum, nem para requisições. |
| Formatos de logotipo | Quatro (`horizontal`, `vertical`, `typo`, `icon`). | Um por modo (`logoPath.light`, `logoPath.dark`). A altura da imagem vem dos tokens `layout.topbar.brand.logo.minHeight` (`2rem`) e `layout.topbar.brand.logo.maxHeight` (`2.25rem`): ajuste no tema em vez de redesenhar o arquivo. |
| Seta depois do perfil | O `new-athena` mostrava uma seta (`fa-angle-down`) depois do avatar ou do ícone, indicando o menu. | Sem seta por padrão. Para mostrá-la, `showCaret: true` no recurso de perfil (`Topbar.features[]`); a seta usa a cor de `layout.topbar.profile.color` e também abre o menu (21.10.0-next.36, ng-smz#101). O ícone de perfil tem tamanho próprio, `layout.topbar.profile.icon.fontSize` (segue `layout.topbar.action.icon.fontSize`), e o avatar, `layout.topbar.avatar.size` (`2rem`). |
| Grupo aberto no menu `horizontal` | O grupo da raiz com o painel aberto ficava na cor ativa. | Só o grupo da rota ativa fica na cor ativa; o aberto segue a cor dos itens. Para o visual do legado: `components: { layout: { menu: { horizontal: { item: { open: { color: '{layout.menu.item.active.color}' } } } } } }` (21.10.0-next.36, ng-smz#101). |
| Grupos que não cabem na barra `horizontal` | Variava por layout. | A barra rola na horizontal, sem cortar nem quebrar os grupos; o foco pelo teclado rola o grupo para a vista e o painel aberto sai da barra sem corte. Espaçamentos nos tokens `layout.sidebar.horizontal.paddingX`, `layout.menu.horizontal.gap`, `layout.menu.horizontal.item.paddingX`/`paddingY`; sombra em `layout.sidebar.horizontal.shadow`; largura mínima do painel em `layout.menu.horizontal.submenu.minWidth` (21.10.0-next.36). |
| `important: true` do preset Tailwind do core | Ligado. | Continua ligado até a 22.0. A migração do layout não muda isso; utilitários seguem saindo com `!important`. |

## Conferência por comparação de telas

1. Antes de migrar, escolha um conjunto fixo de rotas: uma com `mode: 'full'`, uma de cada `mode` que o app usa, uma com `contentPadding`, uma com `hideFooter`, a página de erro e uma rota com conteúdo longo.
2. Capture a casca em cada rota nas larguras 1440, 1024, 991 e 375px (1024 e 991 pegam os dois pontos de quebra, antigo e novo), nos modos claro e escuro se o app usa os dois, com o menu fechado e aberto.
3. Migre e repita as capturas nas mesmas rotas, larguras e estados.
4. Compare par a par. Diferenças listadas em [O que muda de propósito](#o-que-muda-de-propósito) são esperadas; as demais viram ajuste de token no arquivo de tema, não CSS sobre seletor interno.

Referência do visual esperado: a galeria do Design System. Monte as rotas no app e registre as entradas do layout:

```ts
// rotas
{ path: 'design-system/gallery', loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES) }

// providers
import { SMZ_GALLERY_ENTRIES } from '@ngx-smz/core';
import { SMZ_LAYOUT_GALLERY_ENTRIES } from '@ngx-smz/layout';

{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }
```

Entradas `layout-*` (`LAYOUT_GALLERY_MANIFEST`), abertas em `design-system/gallery/<id>`:

| Entrada | Cenas |
|---|---|
| `layout-shell` | `static-inactive`, `overlay`, `overlay-active`, `no-sidebar`, `menu-horizontal`, `menu-slim`, `sidebar-width`, `content`, `preloader`, `loader`, `loader-square`, `route-full`, `route-topbar-only`, `route-menu-only`, `assistance`, `pending-navigation`, `loader-sources`, `loader-overlay` |
| `layout-topbar` | `slots`, `profile`, `notifications` |
| `layout-menu` | `horizontal`, `horizontal-open`, `slim`, `slim-hover`, `widths`, `menu-from-api` |
| `layout-footer` | `texts-and-images`, `slot` |
| `layout-errors` | `error-buttons`, `access`, `notfound`, `notfound-links` |

A galeria renderiza com o tema aplicado no app, então serve para ver o efeito de cada token `layout.*` sem navegar pelo app inteiro. O que depende da largura da viewport (menu móvel da topbar, gaveta) não aparece na galeria e precisa das capturas do app.

## Lista de conferência

- [ ] `@ngx-smz/ui-kit`, `@ngx-smz/core` e `@ngx-smz/layout` na mesma versão, `21.12.0` ou mais nova da linha 21.
- [ ] `NewAthenaProviderModule`, `AthenaLayoutModule`, `HephaestusProviderModule` e os `*LayoutModule` removidos dos providers e dos imports.
- [ ] `configureSmzUILayout()` com os cinco signals obrigatórios e `.build()`.
- [ ] `<smz-ui-*-layout>` trocado por `<app-layout>`, sem `<router-outlet>` dentro.
- [ ] Menu em `withSidebar`; perfil em `Topbar.features`; notificações em `Topbar.showNotifications`.
- [ ] Slots `headerExtras`, `headerExtrasLandscape`, `headerExtrasPortrait` e `footerExtras` movidos para dentro de `<app-layout>`.
- [ ] Todos os campos de `SmzLayoutsConfig` e do layout específico revistos pela tabela; os "sem equivalente" tratados.
- [ ] `withLoader()` e `withToast()` chamados se o app dependia do loader e do toast do `smz-ui-outlet`; `<smz-ui-block>` e `<smz-export-dialog>` no componente raiz, se usados.
- [ ] Fechamento de diálogos e registro de logs em `NavigationEnd` reimplementados, se o app dependia deles.
- [ ] `data.layout` das rotas sem `mode: 'custom'`; rotas que contavam com o padrão `'2em'` de `contentPadding` conferidas.
- [ ] `layout.scss` importado; `legacy-layout.scss` removido com core 21.10.0-next.32 ou mais novo, sem layout legado do core em uso e com a busca por variáveis e classes legadas zerada no app (seção [Arquivos](#arquivos)).
- [ ] Arquivo de tema criado (`defineSmzTheme`, com `extends` de um preset) e aplicado (`SmzUiBuilder.setTheme` ou `provideSmzTheme`).
- [ ] CSS do app sobre seletores do layout legado convertido em tokens `layout.*`.
- [ ] `SmzContentTheme`, `ColorSchemaDefinition`, `ThemeManagerService.createCss` e ações `UiAthenaActions`/`UiHephaestusActions` sem uso no app.
- [ ] Capturas antes e depois comparadas nas mesmas rotas e larguras; diferenças restantes explicadas pela seção "O que muda de propósito".
