# Building the app shell with `@ngx-smz/layout`

Instructions for an AI agent that must set up or change the application shell (topbar, sidebar menu, footer, loader, toast, error pages) of an Angular 21 app that uses `@ngx-smz/layout`. Everything referenced here ships in the npm package. Paths are relative to `node_modules/@ngx-smz/layout/`. Public types: `types/ngx-smz-layout.d.ts`. JSDoc comments in the types are partly in Portuguese.

## What the package is

One standalone shell component, `<app-layout>` (`AppLayout`), configured by five writable signals that the app owns, plus optional loader, toast and assistance panel, per-route layout data and three error pages. It renders its own `<router-outlet>`: every routed page appears inside it.

- Peer dependencies: `@ngx-smz/ui-kit` and `@ngx-smz/core` `>=21.12.0 <22.0.0`, `@ngxs/store` `>=21.0.0 <22.0.0`. Keep the three `@ngx-smz/*` packages on the same version.
- Appearance comes from the theme file of `@ngx-smz/ui-kit` (tokens `layout.*`). See "Theming" below and `../ui-kit/AI.md`.
- The app configuration of `@ngx-smz/core` (`SmzUiBuilder`, `NgxSmzUiModule.forRoot`) is described in `../core/AI.md`.

## Setup

### 1. Styles

`resources/layout/layout.scss` holds the shell CSS. Add it to the `styles` array of `angular.json`, after the kit theme CSS and before the app's own stylesheet:

```json
"styles": [
  "node_modules/@ngx-smz/ui-kit/themes/default.css",
  "node_modules/@ngx-smz/layout/resources/layout/layout.scss",
  "node_modules/@ngx-smz/core/resources/assets/scss/fontawesome-free.scss",
  "node_modules/@ngx-smz/core/resources/assets/scss/styles.scss",
  "src/styles.scss"
]
```

- `themes/default.css` (kit): token variables. Required.
- `fontawesome-free.scss` (core): the shell icons are Font Awesome classes (`fa-solid fa-bars`). Skip it only if the app loads Font Awesome 6 another way.
- `styles.scss` (core): styles of the core modules (tables, dialogs, forms), not of the shell.
- The package `README.md` shows the same file as `@use '@ngx-smz/layout/resources/layout/layout.scss';` inside the app's `styles.scss`. The `exports` map of `package.json` does not list `./resources/*`; if the Sass import fails to resolve, use the `angular.json` path above.

Other files in `resources/layout/`:

- `legacy-layout.scss`: only the legacy variables (`--surface-a`, `--text-color`…) for apps still migrating from the core layouts. It is removed in 22.0. The new shell does not read them.
- `gallery-stage.scss`: shell styles scoped to the design-system gallery stage, for an app that shows the gallery without using `<app-layout>`. Not for normal apps.

### 2. Tailwind

The shell templates use Tailwind utilities generated from tokens (`max-h-ui-layout-topbar-brand-logo-max`, `rounded-ui-layout-topbar-avatar`). Wire the kit preset as in `../ui-kit/README.md` and add this package to `content` yourself: the package ships no `tailwind.content.js`.

```js
// tailwind.config.js
module.exports = {
  presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')],
  content: [
    'src/**/*.{html,ts}',
    ...require('@ngx-smz/ui-kit/tailwind.content.js'),
    'node_modules/@ngx-smz/layout/fesm2022/**/*.mjs',
    'node_modules/@ngx-smz/core/fesm2022/**/*.mjs',
  ],
};
```

### 3. Providers

`configureSmzUILayout()` returns a `SmzUILayoutProvisionBuilder`. Finish it with `.build()`, which returns `EnvironmentProviders`.

| Method | Required | Takes |
|---|---|---|
| `withSidebar(signal)` | yes | `WritableSignal<SmzUiMenuItem[]>` (`SmzUiMenuItem` from `@ngx-smz/ui-kit`) |
| `withTopbar(signal)` | yes | `WritableSignal<Topbar>` |
| `withFooter(signal)` | yes | `WritableSignal<Footer>` |
| `withLayout(signal)` | yes | `WritableSignal<LayoutConfig>` |
| `withLayoutState(signal)` | yes | `WritableSignal<LayoutState>` |
| `withMenu(options)` | no | `{ menuMode?, sidebarWidth?, sidebarSlimWidth? }`, merged into the `withLayout` signal at `build()` |
| `withLoader(loader?)` | no | `LayoutLoader` or a writable signal of it. Without the call no loader is mounted |
| `withToast(toast?)` | no | `LayoutToast` (`{ position?: SmzToastPosition }`, default `bottom-right`) or a signal. Without the call no toast is mounted |
| `withAssistance(assistance?)` | no | `LayoutAssistance` or a signal. Without the call there is no assistance button |
| `withMenuAuthorization(factory)` | no | Factory run at bootstrap in an injection context (may call `inject()`), returning `(claims: string[]) => boolean` |
| `withFeatures(factory)` | no | Alternative to the granular calls: returns `SmzUILayoutConfigType[]`. Cannot be combined with them (throws) |

`build()` throws `configureSmzUILayout(): provide layout signals or call .withFeatures(...). Missing: ...` when one of the five required signals is missing. `provideSmzUILayout(initializers, resolveHasClaim?)` is the older form, equal to `withFeatures` plus `withMenuAuthorization`; prefer the builder in new code.

`provideSmzLayoutLogging(() => [{ logging: signal<LoggingConfig>({ enabled: true, level: 'debug' }) }])` is optional and only turns on the shell's console logs (`LoggingConfig`: `enabled`, `production?`, `level?`, `restrictedScopes?`). Without it logging is off and the shell works the same.

### 4. Shell component

Put `<app-layout>` in the root component. It has no inputs. Do not add a `<router-outlet>`: the shell has its own.

## Complete minimal example

```ts
// src/app/layout/app.layout-signals.ts
import { signal } from '@angular/core';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { Footer, LayoutConfig, LayoutState, Topbar } from '@ngx-smz/layout';

export const appSidebar = signal<SmzUiMenuItem[]>([
  { label: 'Home', icon: 'fa-solid fa-house', routerLink: ['/home'] },
  { label: 'Admin', items: [
    { label: 'Users', icon: 'fa-solid fa-users', routerLink: ['/admin/users'], claims: ['MANAGE_USERS'] },
  ] },
]);
export const appTopbar = signal<Topbar>({
  showMenuToggle: true,
  showBackButton: false,
  appName: 'My app',
  logoPath: { light: 'assets/logo-light.svg', dark: 'assets/logo-dark.svg' },
  showDarkModeToggle: true,
  showThemeEditor: true,
});
export const appFooter = signal<Footer>({ copyright: '© My company', version: '1.0.0' });
export const appLayout = signal<LayoutConfig>({ darkTheme: false, menuMode: 'static' });
export const appLayoutState = signal<LayoutState>({
  staticMenuDesktopInactive: false, overlayMenuActive: false, configSidebarVisible: false,
  staticMenuMobileActive: false, menuHoverActive: false,
});
```

```ts
// src/app/app.config.ts
import { ApplicationConfig, importProvidersFrom, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { NgxsModule } from '@ngxs/store';
import { AccessControlService, NgxSmzUiModule, buildState } from '@ngx-smz/core';
import { configureSmzUILayout } from '@ngx-smz/layout';
import { UiBuilder } from './globals/smz-ui-config-builder';   // the app's SmzUiBuilder chain, see ../core/AI.md
import { routes } from './app.routes';
import { appFooter, appLayout, appLayoutState, appSidebar, appTopbar } from './layout/app.layout-signals';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom([NgxSmzUiModule.forRoot(UiBuilder), NgxsModule.forRoot(buildState())]),
    configureSmzUILayout()
      .withSidebar(appSidebar)
      .withTopbar(appTopbar)
      .withFooter(appFooter)
      .withLayout(appLayout)
      .withLayoutState(appLayoutState)
      .withMenu({ menuMode: 'static' })
      .withLoader({ type: 'cube', title: 'Loading...', message: 'Please wait' })
      .withToast({ position: 'bottom-right' })
      .withMenuAuthorization(() => {
        const access = inject(AccessControlService);
        return (claims: string[]): boolean => access.hasClaim(claims);
      })
      .build(),
  ],
};
```

```ts
// src/app/app.component.ts
import { Component } from '@angular/core';
import { AppLayout } from '@ngx-smz/layout';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'app-root',
  imports: [AppLayout, SmzTemplateDirective],
  template: `
    <app-layout>
      <ng-template smzTemplate="headerExtras"><span>Tenant A</span></ng-template>
    </app-layout>
  `,
})
export class AppComponent {}
```

```ts
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { ErrorsRoutes, LayoutRouteData } from '@ngx-smz/layout';

export const routes: Routes = [
  ...ErrorsRoutes,                                    // /access, /error, /notfound, rendered without the shell
  { path: 'login', loadComponent: () => import('./login.page').then((m) => m.LoginPage),
    data: { layout: { mode: 'none' } satisfies LayoutRouteData } },
  { path: 'home', loadComponent: () => import('./home.page').then((m) => m.HomePage), data: { title: 'Home' } },
  { path: 'map', loadComponent: () => import('./map.page').then((m) => m.MapPage),
    data: { title: 'Map', layout: { mode: 'topbar-only', contentPadding: '0' } satisfies LayoutRouteData } },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'notfound' },
];
```

The `.build()` result goes directly in `providers`, not inside `importProvidersFrom`. Change any signal at runtime (`appTopbar.update(...)`) and the shell follows. The same signals are reachable from DI as `inject(SMZ_UI_LAYOUT_CONFIG).topbar`, `.sidebar`, `.footer`, `.layout`, `.state`.

## Topbar (`Topbar`)

| Field | Effect |
|---|---|
| `showMenuToggle` | Hamburger button that toggles the sidebar (`LayoutService.onMenuToggle()`). |
| `showBackButton` | Back arrow, shown only when the shell's navigation history has more than one entry. |
| `showPageTitle` | Page title after the brand, read from `data.title` of the deepest active route. Default `true`. |
| `showSeparator` | Vertical line after the brand, shown only when a back button or title follows. Default `true`. |
| `logoPath: { light?, dark? }`, `appName` | Brand. The logo links to `/`; the image follows `LayoutConfig.darkTheme`. |
| `showDarkModeToggle` | Sun/moon button that flips `LayoutConfig.darkTheme`. |
| `showThemeEditor` | Button of the `@ngx-smz/core` theme editor. Hidden unless the editor is enabled (`SmzUiBuilder.enableThemeEditor()` or `provideSmzThemeEditor()`) and, by default, in production builds. |
| `showNotifications` | Bell of `@ngx-smz/core` (`smz-ui-notifications`). Off by default. Created only when the core config has `rbkUtils.notifications` and the `ui.notifications` state. |
| `showProfileMenu` | `false` hides the profile entries. Default visible. |
| `features[]` | Profile entries: `icon?: Signal<string>`, `avatar?: Signal<string>` (image URL; the `icon` button shows when it is unset or its value is `null`), `placeholder` (image URL used when the avatar fails), `label`, `tooltip`, `menuItems: SmzUiMenuItem[]` (popup menu), `username` and `profileMessage` (`TopbarValue<string>` = text, `Signal` or `Observable`), `showCaret`. |
| `menuItems[]` | Action buttons on the right: `{ icon, label, tooltip, routerLink, callback }`, or `{ component: { component: MyComponent, inputs: [], outputs: [] } }` to inject a component. Below 992px they move into a floating panel opened by a kebab button. |
| `showConfigurator` | Deprecated shortcut. Do not use in new code; use `showThemeEditor`. |

Profile filled at bootstrap from the auth state (the shell never reads the app's auth state; the app hands the value in):

```ts
provideAppInitializer(() => {
  const store = inject(Store);
  inject(SMZ_UI_LAYOUT_CONFIG).topbar.update((t) => ({ ...t, features: [{
    icon: signal('fa-solid fa-user'),
    profileMessage: 'Hello, ',
    username: store.select(AuthenticationSelectors.username),   // from @ngx-smz/core
    menuItems: [{ label: 'Logout', icon: 'fa-solid fa-right-from-bracket', command: () => store.dispatch(new AuthenticationActions.Logout(null)) }],
  }] }));
}),
```

### Slots

Templates projected into `<app-layout>` with `<ng-template smzTemplate="...">` (`SmzTemplateDirective` from `@ngx-smz/ui-kit`):

| Name | Where |
|---|---|
| `headerExtras` | Right side of the topbar, before the action buttons. |
| `headerExtrasLandscape`, `headerExtrasPortrait` | Same place; take precedence over `headerExtras` in that screen orientation. |
| `footerExtras` | Footer, after `rightSideText`. |

Slots, topbar, sidebar, footer and assistance are not created until the first navigation ends, so a first route with `mode: 'none'` (login) never instantiates them.

## Sidebar menu

- Feed `withSidebar(signal)` with `SmzUiMenuItem[]`. Fields the menu uses: `label`, `icon`, `routerLink` (with `queryParams`, `fragment`, `routerLinkActiveOptions`, `queryParamsHandling`, `preserveFragment`, `replaceUrl`, `skipLocationChange`, `state`), `url` + `target`, `command`, `items`, `separator`, `visible`, `disabled`, `expanded`, `styleClass`.
- A leaf with `items: []` is a link, not a group. `queryParams` of an item with `routerLink` are sent as matrix parameters (`/query;type=A`), and the item is active only with the same parameters.
- Claims: add `claims: string[]` to any item and register `withMenuAuthorization`. Items whose claims the predicate denies get `visible: false`; a group whose children are all hidden is hidden too. Without `withMenuAuthorization`, `claims` is ignored. This only hides entries; protect routes with guards.
- Menus built by `@ngx-smz/core`: `inject(MenuHelperService).bindNavigationMenuToSidebar(appSidebar)` in a `provideAppInitializer` copies the menu of `MenuHelperService.setMenu` / `setMenuBuild` into the signal and refreshes it on every `rebuild()` (including after login). If the app writes the signal itself, the bind only adds the authorization navigation menu (`rbkUtils.authorization.navigationMenu`).

### Menu modes

`LayoutConfig.menuMode` (or `withMenu({ menuMode })`):

| Mode | Desktop (992px and wider) |
|---|---|
| `static` (default) | Fixed sidebar beside the content; the toggle collapses it. |
| `overlay` | Sidebar over the content, opened by the toggle. |
| `horizontal` | Bar below the topbar; groups open in a panel. |
| `slim` | Narrow icon-only sidebar; label and submenu open beside the item. |

Below 992px every mode becomes a drawer opened by the toggle, with a mask over the content. `sidebarWidth` and `sidebarSlimWidth` (CSS lengths) override the tokens `layout.sidebar.width` and `layout.sidebar.slim.width`. `LayoutConfig.showSidebar: false` removes the sidebar on every route.

## Footer (`Footer`)

`leftLogoPath { light?, dark? }`, `rightLogoPath { light?, dark? }`, `version`, `copyright`, `leftSideText`, `rightSideText`, `rightSideImages: string[]` (brand images, right side), `rightSideImageStyleClass` (default `max-w-24`). Texts and images on the sides hide on narrow screens. Custom content goes in the `footerExtras` slot.

## Per-route layout (`data.layout`)

`LayoutRouteData`, read from `data.layout`. Parent values apply to children; a child overrides field by field.

| Field | Values |
|---|---|
| `mode` | `'full'` (default: topbar, menu, footer), `'menu-only'`, `'topbar-only'`, `'none'` (route content only). Any other value counts as `'full'`. |
| `hideFooter` | Hides the footer. The footer only ever shows in `'full'`. |
| `contentPadding` | CSS `padding` of the content area (`'0'`, `'1rem 2rem'`). Without it, the shell spacing applies. |
| `contentStyleClass` | Classes added to the content area. |

`data.title` (string) is the topbar page title. To change the shell without navigating, `inject(RouteLayoutService).set({ mode: 'none' })`; `set(null)` returns control to the route. `RouteLayoutService` also exposes the signals `layout`, `pending`, `showTopbar`, `showSidebar`, `showFooter`.

## Content width (`layout.content.maxWidth`)

- Default: the page content (`.layout-main`) uses the whole width of the content area, at any screen width. The token `layout.content.maxWidth` (CSS variable `--smz-layout-content-max-width`) defaults to `none`.
- Centred content: set a limit in the theme. The content gets `max-width` and stays centred in the content area at any screen width (no breakpoint):

  ```ts
  // src/app/app.theme.ts
  import { defineSmzTheme } from '@ngx-smz/ui-kit';

  export const appTheme = defineSmzTheme({
    components: {
      layout: {
        content: { maxWidth: '1504px' },
      },
    },
  });
  ```

  Without a theme file, the same in CSS: `:root { --smz-layout-content-max-width: 1504px; }`. `'none'` turns the limit off again.
- Up to 21.11.0 the shell fixed the content at `1504px`, centred, only from a 1960px wide viewport (full width below it), with no way to change it. Since 21.12.0 the default is full width. To get close to the old look, set `maxWidth: '1504px'`; note that the limit now applies at any width (on screens narrower than the limit plus the menu nothing changes, because the content is already narrower).
- The limit works with every menu mode (static, overlay, slim, horizontal; the area the limit centres in is what is left beside or below the menu) and with the per-route `contentPadding`, which stays on `.layout-main` and sits inside the limit.

## Loader, toast, assistance

- Loader (`withLoader`): `LayoutLoader` = `{ type?: 'cube' | 'square', title?, message?, timeout? }` (defaults `cube`, `Carregando...`, `Aguarde por favor`; `timeout` in ms hides the initial loader if the first navigation never ends). It covers the screen until the first navigation ends, while the `@ngx-smz/core` global loading is on (requests with `loadingBehavior: 'global'`), and while the app holds `inject(LayoutLoaderService).show(timeout?)`; `hide()` releases only the app's request. Read `LayoutLoaderService.visible` to know the state.
- Toast (`withToast`): mounts the kit `<ui-toast>`. Messages are sent with the kit's `SmzMessageService`. Do not call `withToast` if the app already mounts `<ui-toast>` or the core `smz-ui-outlet`: each message would show twice.
- Assistance (`withAssistance`): floating button plus side drawer. `LayoutAssistance` = `{ isEnabled?, isVisible?, buttonPosition? ('left-top' … 'right-bottom', default 'right-bottom'), position? ('left' | 'right'), icon?, title?, showLayoutOptions? (menu mode and dark mode switches, default true), component?: Type<unknown> }`.

## Error pages

`ErrorsRoutes` adds `access`, `error` and `notfound` routes (`AccessPageComponent`, `ErrorPageComponent`, `NotfoundPageComponent`) with `layout: { mode: 'none', contentPadding: '0em' }`. Spread it at the top level of the routes. Change texts, icons, images and buttons with `inject(ErrorPagesConfigService).updateConfig({ notfound: { ... } })` (merged per page) before the page is shown, for example in a `provideAppInitializer`: each page reads the config once when created. The defaults are in Portuguese and point to `assets/images/pages/bg-*.jpg` and `assets/images/asset-*.svg`, which the app must provide or replace. Button shape: `{ label, url, command, severity? }`.

## Runtime API

- `LayoutService` (root): `layoutConfig` and `layoutState` (the signals given to the builder), `onMenuToggle()`, `isDesktop()` (`window.innerWidth > 991`), `isDarkTheme`, `isSidebarActive`.
- `LayoutConfig.darkTheme: true` adds the class `app-dark` to `<html>` (kit dark mode selector); `false` removes it. It does not set `data-smz-mode` and does not call `SmzThemeService.setMode`. If the app also switches the mode through `SmzThemeService`, keep `darkTheme` in step, or the logo and the topbar toggle icon show the wrong mode.
- `SmzUILayout.sidebar`: the menu after claim filtering (read-only computed).

## Theming

Shell colours, sizes, spacing, focus, loader and error pages are tokens `layout.*` and `layoutErrors.*` in `../ui-kit/tokens/tokens.json` (groups include `layout.topbar`, `layout.sidebar`, `layout.menu`, `layout.content` (content width, see "Content width"), `layout.footer`, `layout.preloader`, `layout.assistance`, `layout.mask`, `layout.focus`, `layout.heading`). Set them in the app's `defineSmzTheme` file. Follow `../ui-kit/AI.md`; its section "Change a background together with what sits on it" has a worked example for a coloured topbar. Shell pages in the reference gallery (`/design-system/gallery/<id>` of `@ngx-smz/core`): `layout-shell`, `layout-topbar`, `layout-menu`, `layout-footer`, `layout-errors`, `layout-configurator`, registered with `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }`.

## Migrating from the core layouts

Apps on `<smz-ui-athena-layout>`, `<smz-ui-new-athena-layout>` or `<smz-ui-hephaestus-layout>` (deprecated in `@ngx-smz/core`, removed in 22.0): remove the layout module (`NewAthenaProviderModule`, `AthenaLayoutModule`, `HephaestusProviderModule`…), add the five signals and `configureSmzUILayout()`, replace the component by `<app-layout>` and drop the inner `<router-outlet>`. The `smzTemplate` slot names and `data.layout` keep their names (`mode: 'custom'` now counts as `'full'`). `[menu]` becomes `withSidebar`, `[profile]` becomes `Topbar.features[].menuItems`, `[notifications]` becomes `showNotifications: true`. Replace `legacy-layout.scss` with `layout.scss`, and CSS written against old selectors (`.topbar`, `.layout-content`) with `layout.*` tokens. The full guide is `docs/design-system/migracao-layout.md` in the source repository (Portuguese).

## Do not

- Do not write CSS against the shell's internal classes (`.layout-topbar`, `.layout-sidebar`, `.layout-main`, `.layout-menu`…) or use `::ng-deep` on them. Set a `layout.*` token. If no token exists, say so.
- Do not set `--smz-layout-*` variables by hand. Use the theme file, or `sidebarWidth` / `sidebarSlimWidth` for the sidebar widths.
- Do not add a `<router-outlet>` inside `<app-layout>`, and do not wrap `<app-layout>` in another shell.
- Do not mix `.withFeatures()` with the granular `.with…()` calls; do not put `.build()` inside `importProvidersFrom`.
- Do not mount a second `<ui-toast>` when `withToast` is on.
- Do not expect the PDF export of `@ngx-smz/core` tables to work without `<smz-export-dialog />`: the shell does not mount it. Add it next to `<app-layout>` (see `../core/AI.md`, "Export").
- Do not rely on `claims` for security; guard the routes.
- Do not use `showConfigurator`, `<app-configurator>` or `AppFloatingConfigurator` in new code: deprecated in favour of the core theme editor.
- Do not import from deep paths (`@ngx-smz/layout/fesm2022/...`); import from `@ngx-smz/layout`.
- Do not edit files under `node_modules/@ngx-smz/`.
- Do not use the legacy variables (`--surface-a`, `--text-color`, `--primary-color`) in new code; they leave in 22.0.

## Known limits

- Breakpoint 992px is fixed in the stylesheet; no option changes it.
- The mobile actions panel of the topbar has no token of its own (see `../ui-kit/AI.md`, "Limits of this example").
- `menuItems[]` buttons call `callback()` on click: give every button a `callback` (a no-op when only `routerLink` is needed).
- `ErrorPagesConfig` and `ErrorPageButton` are not exported by name; type the argument as `Parameters<ErrorPagesConfigService['updateConfig']>[0]`.

## Workarounds and reporting

Do not patch around `@ngx-smz/layout` from the app. A defect fixed from outside stays hidden from the library and returns in every app that uses it.

Stop and decide who owns the fix before you write any of these in the app, aimed at something this package renders or exports:

- CSS against the package's internal DOM or classes (`.p-*`, `.smz-*`, `[data-smz-part]`, `smz-*` / `ui-*` tag selectors), `::ng-deep`, `ViewEncapsulation.None` or `!important`.
- A hand-written `--smz-*` variable instead of a token in the theme file.
- `as any`, `@ts-ignore` or a private member to reach something the public API does not expose.
- `setTimeout`, `detectChanges()` or a `MutationObserver` that compensates for the package's timing or DOM.
- `patch-package`, a copy of a library component, or a wrapper that reimplements what the component should do.

Who owns it:

| Situation | Owner | Do |
|---|---|---|
| The app follows this document and the result contradicts it, the types or the previous version | library (bug) | Report it |
| No token, input, option or extension point exists for something another app would also need | library (gap) | Report it |
| This document is wrong or silent and led to the wrong usage | library (docs) | Report it |
| Wiring, peer dependency versions, the app's global CSS, data, or a business rule | app | Fix the app |
| Fixed in a newer published version | app | Upgrade |

Report at <https://github.com/smarza/ng-smz/issues> (public repository: no e-mail, secret, internal URL, customer data or proprietary code). Include the requesting project, the developer, installed versions of the three packages, the use case, expected and actual behaviour with measurements, a minimal reproduction with the public API, the probable cause, the current workaround and the impact.

The `smz` agent plugin does this triage, writes the report and opens the issue. It works in Claude Code, Cursor and GitHub Copilot:

```text
claude plugin marketplace add smarza/ng-smz
claude plugin install smz@ng-smz
```

Guide (Portuguese): <https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md>.

If a workaround is unavoidable while the issue is open, keep it to the smallest scope and mark it: `// TODO(lib): smarza/ng-smz#<issue> — remove when <condition>`.
