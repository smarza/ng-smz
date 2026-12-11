# Building features with `@ngx-smz/core`

Instructions for an AI agent that must configure or extend an Angular 21 app built on `@ngx-smz/core`: app setup, NGXS states, API services, authentication, tables, forms, dialogs, documents, charts, trees, menus and export. Everything referenced here ships in the npm package. Paths are relative to `node_modules/@ngx-smz/core/`.

## Rule

Use the lib's builders and services as documented here and in the types. When the lib does not accept what you need, the API is missing: report it to the library maintainers instead of casting, copying lib code or styling its internal DOM.

## Files in the package

| Path | Use it to |
|---|---|
| `AI.md` | This file. |
| `llms.txt` | Index of the agent docs of the three `@ngx-smz/*` packages. |
| `types/ngx-smz-core.d.ts` | Read every public type, builder method and its JSDoc (partly in Portuguese). |
| `resources/assets/scss/*` | Stylesheets of the core modules, added in `angular.json` (see `../layout/AI.md` for the full `styles` list). |
| `tailwind.preset.js` | Tailwind preset of the core (legacy vocabulary). The design tokens come from `../ui-kit/tailwind.preset.js`. |

Related packages:

- Appearance (colours, sizes, radius, density, dark mode) is a theme file of `@ngx-smz/ui-kit`: `../ui-kit/AI.md`. Never style the components below with CSS.
- The app shell (topbar, sidebar menu, footer, per-route layout, error pages) is `@ngx-smz/layout`: `../layout/AI.md`.

## Procedure for a new feature

1. Data shared by several pages: declare a database state ("States"). Data of one page: a feature state or a plain service call.
2. Write the API service on `BaseApiService` ("API services").
3. Protect the route with guards and claims ("Authentication and authorization").
4. Build the page with the builders ("Fluent builders", "Forms", "Dialogs", "Export"), typed by your row and payload interfaces.
5. Build and lint the app. A type error in a builder call means a wrong argument, not a reason for `as any`.

## App setup with `SmzUiBuilder`

`@ngx-smz/core` is configured once, at bootstrap, by a `SmzUiBuilder` passed to `NgxSmzUiModule.forRoot`. The builder produces an `NgxSmzUiConfig`. Do not write that object by hand.

### Branches of the builder

Each branch method returns a sub-builder. Go back to the root with `.builder` (or `.state` from a single state, `.authorization` from a CRUD sub-builder, and `.authorization` from `login()`, which returns the authentication branch despite its name).

| Call | Configures |
|---|---|
| `setApplicationName(name)` | Application name (used by the title service). |
| `setLocale('pt-BR' \| 'en-US')` | Texts of filters, calendars and the tenant label. Default `pt-BR`. |
| `setTheme(appTheme)` | The app theme (`defineSmzTheme`, see `@ngx-smz/ui-kit` `AI.md`). Applied at startup. |
| `enableThemeEditor({ themeFile, themeExport?, storageKey?, allowInProduction? })` | Live token editor. Off in production builds unless `allowInProduction: true`. |
| `enableEndUserTheme({ tokens, claim?, storageKey?, store? })` | What the end user may change. Place `<smz-end-user-theme-panel />` in the app. |
| `setTooltipDefaults(...)`, `setToastDefaults(...)` | Defaults of `smzTooltip` and of toasts (`life`, `lifeBySeverity`, `maxVisible`...). |
| `setDialogsConfigManually(config)` | Dialog and form defaults (`SmzDialogsConfig`). |
| `layouts(config: SmzLayoutsConfig)` → `setLoader`, `setGlobalLoaderPendingTimeout`, `setTitle`, `setMessage` | Global loader. The app shell (topbar, sidebar) is configured in `@ngx-smz/layout`, not here. |
| `httpBehaviors()` → `useErrorHandlingAsToast`, `useErrorHandlingAsDialog`, `useRfc9110ProblemDetails`, `useCustomProblemDetails(fn)` | Default HTTP error display and how error messages are extracted. |
| `authentication()` | Login, tokens, claims mapping, tenant. See "Authentication and authorization". |
| `authorization()` | Built-in users/roles/claims/tenants admin pages and claim validators. |
| `errorsPage()` → `setRoute`, `setTitle`, `setMessage`, `setImage`, `hookOnError`, `clearOnError`, `clearOnRedirect`, `disableClear`, `keepStates`, `keepNavigationHistory`, `allowGoToLogin`, `add*Button` | Error page and what is cleared after an error. |
| `states()` | Database and feature states. See "States". |
| `tables()` → `setExportApiAbsoluteUrl`, `setExportApiRelativeUrl`, `setExportRequestLimit` | Server-side table export endpoint. |
| `notifications()` | Notifications panel (`setApiUrl`, `setUpdateRate`, `setItemsPerPage`...). |
| `localization()` → `setApiUrl`, `addLocale`, `setDefault`, `allowLocalizationSwitch` | Server-driven UI localization. |
| `disableUiDefinitions()` | Stops loading `/api/ui-definitions`. Enabled by default. |
| `disableDiagnostics()`, `setDiagnosticsThrottleTime(ms)` | Diagnostics endpoint (`/api/diagnostics`). |
| `setJavascriptErrorBehavior('toast' \| 'redirect' \| 'none')` | Unhandled JavaScript errors. Default `none`. |
| `debugMode()` | Logs the config and guard decisions to the console. |

`useLegacy()` and `setRbkUtilsConfigManually(...)` exist for old apps. Do not use them in new code.

### Minimal assembly

```ts
// src/app/globals/smz-ui-config-builder.ts
import { SmzUiBuilder } from '@ngx-smz/core';
import { appTheme } from '../app.theme';
import { ProductsState, PRODUCTS_STATE_NAME } from '../state/products/products.state';
import { ProductsActions } from '../state/products/products.actions';

export const UiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .setApplicationName('My App')
  .setLocale('pt-BR')
  .setTheme(appTheme)
  .disableUiDefinitions()            // only when the backend has no /api/ui-definitions
  .disableDiagnostics()              // only when the backend has no /api/diagnostics
  .httpBehaviors()
    .useErrorHandlingAsToast()
    .useRfc9110ProblemDetails()
    .builder
  .authentication()
    .setLocalStoragePrefix('my-app')
    .setAuthenticatedRoot('/home')
    .setNonAuthenticatedRoot('/login')
    .mapAccessTokenData('rol', 'roles', 'array')   // claims checks read userdata.roles
    .builder
  .states()
    .addDatabase(PRODUCTS_STATE_NAME)
      .setState(ProductsState)
      .setLoadAction(ProductsActions.LoadAll)
      .setClearAction(ProductsActions.Clear)
      .state
    .builder;
```

```ts
// src/app/app.config.ts
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { NgxsModule } from '@ngxs/store';
import { NgxsRouterPluginModule } from '@ngxs/router-plugin';
import { NgxSmzUiModule, buildState, provideSmzEnvironment } from '@ngx-smz/core';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { UiBuilder } from './globals/smz-ui-config-builder';

export const appConfig: ApplicationConfig = {
  providers: [
    provideSmzEnvironment({
      serverUrl: environment.serverUrl,
      authenticationApi: environment.authenticationApi,
      baseHref: environment.baseHref,
      production: environment.production,
    }),
    provideHttpClient(withInterceptorsFromDi()),
    provideRouter(routes),
    importProvidersFrom(
      // Keep this order: forRoot fills the state lists that buildState() reads.
      NgxSmzUiModule.forRoot(UiBuilder),
      NgxsModule.forRoot(buildState(), { developmentMode: !environment.production }),
      NgxsRouterPluginModule.forRoot(),
    ),
  ],
};
```

```ts
// src/app/app.component.ts — starts local login, logout handling and the title service
import { Component, inject } from '@angular/core';
import { BoilerplateService } from '@ngx-smz/core';

export class AppComponent {
  constructor() {
    inject(BoilerplateService).init(() => undefined);
  }
}
```

- `provideSmzEnvironment` sets `SmzEnvironment.serverUrl`, the base of every API call of the lib and of your services.
- The lib's HTTP interceptors (loader, auth, errors) are class-based. If the app calls `provideHttpClient`, include `withInterceptorsFromDi()` or they do not run.
- `NgxsModule.forRoot(buildState())` registers the lib's root states and every state declared in the builder. Do not list your database or feature states in `NgxsModule.forRoot` or `provideStates`.

## States

The lib manages two families of NGXS states. You write the state class, its actions and selectors; the lib registers it, loads it from routes, caches it and clears it on logout.

| | Database state | Feature state |
|---|---|---|
| Declared with | `states().addDatabase(name)` | `states().addFeature(name)` |
| Lives under | `database.<name>` | `features.<name>` |
| Use for | Reference and lookup data shared by many pages (lists, catalogs, domain tables) | Data or UI state of one feature or page |
| Default cache | 999 minutes | 60 minutes |
| Route key | `data.requiredStates` | `data.requiredFeatureStates` |
| Route guard | `RbkDatabaseStateGuard` | `RbkFeatureStateGuard` |

### Builder calls (same on both)

| Call | Effect |
|---|---|
| `setState(StateClass)` | The NGXS state class. Its `@State({ name })` must equal the `name` given to `addDatabase`/`addFeature`. |
| `setLoadAction(Actions.LoadAll)` | Action the guard dispatches when the cache is empty or expired. Pass the action class, not an instance: the guard dispatches it as is, so it carries no payload. |
| `setClearAction(Actions.Clear)` | Action dispatched when the lib clears the states. |
| `setClearFunction(getInitialState)` | Function returning the initial model; the lib patches the slice with its result when clearing. |
| `overrideCacheTimeout(minutes)` | Cache lifetime in minutes. `0` disables the cache (reload on every navigation). |
| `.state` | Back to `SmzUiStatesBuilder`. |

`SmzUiStatesBuilder.overrideCacheTimeout(stateName, minutes)` also exists, but it only finds database states and throws for any other name.

### How the lib uses them

- `NgxSmzUiModule.forRoot` collects the declared states; `buildState()` adds them as children of the lib's `database` and `features` states. When UI definitions are on (default) or a localization URL is set, the lib also adds its own `uiDefinitions`/`uiLocalization` database states.
- The guards read `requiredStates`/`requiredFeatureStates` from the route `data`. For each state: if `lastUpdated` is `null` or older than the cache timeout, they dispatch the load action. Navigation waits until every listed slice has a non-null `lastUpdated`.
- `RbkDatabaseStateGuard` also requires `uiDefinitions` when UI definitions are enabled and `tenants` when tenant switching is on, even if the route does not list them.
- On `AuthenticationActions.Logout` (handled by `BoilerplateService`), the lib dispatches `DatabaseActions.Clear` and `FeaturesActions.Clear`, which run every state's clear function and clear action. The error page does the same according to `errorsPage()` settings.

Rules the state must follow, or the guard throws:

- The model has a `lastUpdated` property and its default is `null` (not missing).
- The load handler sets `lastUpdated: new Date()` on success. If the load fails, `lastUpdated` stays `null` and the navigation never completes.
- A route using a guard has a `data` object, and every name it lists is declared in the builder.
- List a feature state in `requiredFeatureStates` only if it has a load action.

### When to use which

- Data that many screens read and that changes rarely: database state, loaded by `requiredStates` on the route that needs it.
- Data owned by one feature, loaded by that feature, or UI state of a page: feature state. Without a load action, dispatch the loading yourself.
- Data that only one component needs once: call the service from the component. No state.

### `useCodeGenerator`

`states().useCodeGenerator(map)` merges an untyped object of `DatabaseStateParameters` into the database states. The source carries no comment or deprecation tag on it. Do not use it in new code: declare each state with `addDatabase(name)`, which keeps the state, load action and cache next to each other and typed per call. This is the convention adopted by the library owner.

### End-to-end example: a new database state

```ts
// products.actions.ts
export namespace ProductsActions {
  export class LoadAll { public static readonly type = '[Products API] LoadAll'; }
  export class Clear { public static readonly type = '[Products API] Clear'; }
}
```

```ts
// products.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseApiService, SmzEnvironment, buildServerApiUrl, fixDates } from '@ngx-smz/core';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class ProductsService extends BaseApiService {
  private readonly http = inject(HttpClient);
  private readonly environment = inject(SmzEnvironment);

  public getAll(): Observable<Product[]> {
    const url = buildServerApiUrl(this.environment.serverUrl, 'api/products');
    return this.http.get<Product[]>(url, this.generateDefaultHeaders({})).pipe(fixDates());
  }
}
```

```ts
// products.state.ts
import { Injectable, inject } from '@angular/core';
import { Action, State, StateContext } from '@ngxs/store';
import { Observable, tap } from 'rxjs';
import { ProductsActions } from './products.actions';
import { ProductsService } from './products.service';
import { Product } from './product';

export const PRODUCTS_STATE_NAME = 'products';

export interface ProductsStateModel {
  items: Product[];
  lastUpdated?: Date;
}

export const getProductsInitialState = (): ProductsStateModel => ({ items: [], lastUpdated: null });

@State<ProductsStateModel>({ name: PRODUCTS_STATE_NAME, defaults: getProductsInitialState() })
@Injectable()
export class ProductsState {
  private readonly api = inject(ProductsService);

  @Action(ProductsActions.LoadAll)
  public loadAll$(ctx: StateContext<ProductsStateModel>): Observable<Product[]> {
    return this.api.getAll().pipe(tap(items => ctx.patchState({ items, lastUpdated: new Date() })));
  }

  @Action(ProductsActions.Clear)
  public clear(ctx: StateContext<ProductsStateModel>): void {
    ctx.setState(getProductsInitialState());
  }
}
```

```ts
// products.selectors.ts
import { Selector } from '@ngxs/store';
import { ProductsState, ProductsStateModel } from './products.state';
import { Product } from './product';

export class ProductsSelectors {
  @Selector([ProductsState])
  public static all(state: ProductsStateModel): Product[] { return state.items; }
}
```

Builder: see "Minimal assembly" (`addDatabase(PRODUCTS_STATE_NAME)...`). Add `.overrideCacheTimeout(10)` for data that changes often.

```ts
// app.routes.ts
import { Routes } from '@angular/router';
import { RbkAuthGuard, RbkDatabaseStateGuard, SmzRouteData } from '@ngx-smz/core';

export const routes: Routes = [
  {
    path: '',
    canActivate: [RbkAuthGuard],
    children: [
      {
        path: 'products',
        canActivate: [RbkDatabaseStateGuard],
        data: { requiredStates: [PRODUCTS_STATE_NAME] } satisfies SmzRouteData,
        loadComponent: () => import('./products/products-page.component').then(m => m.ProductsPageComponent),
      },
    ],
  },
];
```

```ts
// products-page.component.ts
private readonly store = inject(Store);
public readonly products = this.store.selectSignal(ProductsSelectors.all);   // or store.select(...) for an Observable
```

- To force a reload, dispatch `new ProductsActions.LoadAll()` yourself.
- `SmzRouteData` also has `claim`, `title`, `layout`, `appArea` and `cacheStrategy`.
- Mark the main authenticated route with `data: { smzUiRoot: true }`. The lib adds its admin pages (users, roles, claims, tenants) as children of that route; without it they go to the root and a warning is logged.

## API services

Extend `BaseApiService` and pass `this.generateDefaultHeaders({...})` as the options of every `HttpClient` call. The headers tell the lib's interceptors what to do with the request.

| Parameter (`HttpBehaviorParameters`) | Default | Effect |
|---|---|---|
| `authentication` | `true` | Adds `Authorization: Bearer <accessToken>` from the store. |
| `needToRefreshToken` | `true` | Lets the auth interceptor refresh an expired token. |
| `loadingBehavior` | `'global'` | `'global'` shows the global loader; `'local'` tracks `localLoadingTag`; `'none'` shows nothing. |
| `localLoadingTag` | `null` | Required with `'local'`. Read it with `ApplicationSelectors.isWaitingRequest(tag)`. |
| `errorHandlingType` | `'dialog'` (or what `httpBehaviors()` set) | `'dialog'`, `'toast'` or `'none'`. |
| `ignoreErrorHandling` | `false` | Skip the lib's error display for this call. |
| `restoreStateOnError` | `true` | Lets the lib restore states on error. |
| `compression` | `true` | Adds `Content-Encoding: gzip`. |
| `useWindowsAuthentication` | `false` | Adds the Windows authentication header. |
| `mockedUserId` | `null` | Test scheme only. Never in production code. |

```ts
// Per method: merge into the defaults.
return this.http.post<Order>(url, data, this.generateDefaultHeaders({ loadingBehavior: 'local', localLoadingTag: 'save-order' }));

// Per call, from the caller: one-time parameters, reset after the next generateDefaultHeaders.
this.ordersService.withParameters<OrdersService>({ errorHandlingType: 'none' }).getAll();
```

- `fixDates()` is an RxJS operator. It converts, in place and recursively, string values of keys that start with `date`, end with `Date` or `Time`, start with `time`, or are `birthdate`, `createdAt`, `lastUpdate`, `lastUpdated`, `timestamp` into `Date`. Keys matching `date*`/`*Date`/`birthdate` become a local date with no time (the UTC day of the value); for such a key that carries a time, list it in `fixDates({ keepTime: ['scheduleDate'] })` and it keeps the instant, at any depth. Numbers in `date*`/`*Date` keys are read as epoch. Other keys are left as strings.
- A `302` response navigates to the relative URL in the response body instead of showing an error.
- Build URLs with `buildServerApiUrl(inject(SmzEnvironment).serverUrl, route)`.

## Authentication and authorization

### Authentication branch

| Call | Effect |
|---|---|
| `setLocalStoragePrefix(prefix)` | Prefix of the tokens kept in `localStorage`. Set one per app. |
| `setAuthenticatedRoot(path)` / `setNonAuthenticatedRoot(path)` | Where to go after login / when not authenticated. `setNonAuthenticatedRoot` also sets the login route and turns off the lib's login page. |
| `returnToAttemptedRoute()` | After login, go back to the URL the guard intercepted. |
| `mapAccessTokenData(claim, property, 'string' \| 'array' \| 'boolean')` | Copies a JWT claim into `userdata.<property>`. Only `username` is mapped by default. |
| `setTokenResponse(tokenProp, refreshProp)` | Property names of the tokens in the login response. |
| `setEndpointRoute(key, route)` | Override one authentication endpoint. |
| `setTenantDisplayName(name)` | Label used for "tenant" in texts. |
| `login()` → `useSingleTenantAplication(tenant)`, `allowTenantSwitching()`, `keepRouteOnTenantSwitch()`, `allowSuperuser(name?, route?)`, `useWindowsAuthentication()`, `forceLowercaseUsername()`, `overrideAuthenticationUrl(path?)`, `setRedirectCallback(fn)`, page texts and logo | Login behaviour and the lib's login page. `.authorization` returns to the authentication branch. |

- Log in with `new AuthenticationActions.RemoteLogin(payload)`, log out with `new AuthenticationActions.Logout(redirectTo?)`, switch tenant with `new AuthenticationActions.SwitchTenant(data)`.
- Read the user with `AuthenticationSelectors.isAuthenticated`, `userdata`, `username`, `isSuperuserLogged`.
- `allowTenantSwitching()` maps the `allowed-tenants` claim to `userdata.allowedTenants` and makes `RbkDatabaseStateGuard` load the `tenants` state. Read it with `TenantsSelectors.userAllowedTenants` and `currentTenant`.

### Claims

Claim checks look in `userdata.roles`. Map the JWT claim that carries them: `.mapAccessTokenData('rol', 'roles', 'array')` (use the claim name your backend emits). The checks go through `authorization.validationSelectors`; replace them with `authorization().setHasClaimAccessSelector(...)`, `setHasAnyOfClaimAccessSelector(...)`, `setHasGroupOfClaimAccessSelector(...)`.

| Protect | With |
|---|---|
| A route | `canActivate: [RbkAuthGuard]` and `data: { claim: 'MANAGE_PRODUCTS' }`. Without the claim the user is sent to `authenticatedRoot` with a warning toast. One claim per route. |
| A menu item | `claims: ['A', 'B']` on `MenuCreation` (any of them grants access). Item builders also have `.hasClaimAccess(claim)`. |
| A template block | `@if ('MANAGE_PRODUCTS' \| rbkCanAccess) { ... }` or `rbkCanAccessAny` with an array. Import `RbkAccessControlModule`. |
| Code | `inject(AccessControlService).hasClaim(['A', 'B'])` (any of), or `store.selectSnapshot(AuthenticationSelectors.hasClaimAccess('A'))`. |
| A method | `@CanAccess('A', message?, 'dialog' \| 'toast')` decorator: shows a message instead of running the method. |

### Built-in admin pages (`smz-access`)

`authorization()` registers the `claims`, `roles`, `users` and `tenants` database states and, through `users()`, `roles()`, `claims()`, `tenants()`, adds their CRUD pages under the `smzUiRoot` route and to the menu (`setMenuLabel`, `overrideMenu`). `allowMultipleRolesPerUser()`, `overrideAuthorizationUrl(path?)` and `setEndpointRoute(key, route)` adjust the backend contract. Call `authorization()` only when the backend implements those endpoints.

## Do not (setup, states, API, auth)

- Do not cast to bypass the lib's types (`as any`, `as unknown as`). If a builder or service does not accept what you need, the API is missing: report it to the library instead of forcing it.
- Do not register database or feature states yourself in `NgxsModule.forRoot`, `provideStates` or `NgxsModule.forFeature`. Declare them with `addDatabase`/`addFeature`.
- Do not use `states().useCodeGenerator(...)` in new code. Use `addDatabase`.
- Do not read or write `GlobalInjector.config`, `DATABASE_STATES`, `FEATURE_STATES` or the `database`/`features` root slices directly. Use the builder and your own selectors.
- Do not dispatch `DatabaseActions.Clear`/`FeaturesActions.Clear` to reset one state; dispatch that state's own clear action.
- Do not omit `lastUpdated` from a guarded state, and do not leave it `null` after a successful load.
- Do not put `NgxsModule.forRoot(buildState())` before `NgxSmzUiModule.forRoot(builder)`.
- Do not call `HttpClient` without `generateDefaultHeaders(...)` in a service that should show the loader, send the token or display errors.
- Do not use the `*rbkClaimGuard` directive in new code. Up to core `21.10.2` it rendered its content whatever the claim; from `21.10.3` it checks the claim once, when the input is set, and does not react to a later login or claim change. Use the `rbkCanAccess` pipe.
- Do not call `buildAuthenticationUrl` (deprecated). Use `buildServerApiUrl`.
- Do not use `useLegacy()` or `setRbkUtilsConfigManually(...)` in a new app.

## Fluent builders

Every feature of `@ngx-smz/core` is configured by a fluent builder. The builder produces a plain state object; a component renders it.

- Start with `new <Builder><T>()` (charts: `CreateLinearChart<T>(data)` / `CreateRadialChart<T>(data)`).
- Chain methods. A method that opens a child builder (`columns()`, `menu()`, `group()`, `buttons()`) returns that child; go back up with the getter named after the parent (`.columns`, `.table`, `.menu`, `.group`, `.form`, `.buttons`, `.dialog`). These getters have no parentheses.
- End with `.build()`. Pass the result to the component input.
- Build the state once (field initializer, constructor or `ngOnInit`). Do not call `build()` in a template expression or a getter: every change detection would recreate the component state.
- Many builder methods throw an `Error` at build time when they are called in the wrong order. Read the message: it names the method that must come first.

| Builder | Entry | Renders with | Input |
|---|---|---|---|
| Table | `new SmzTableBuilder<TRow>()` | `<smz-ui-table>` (`NgxSmzTablesModule`) | `[state]`, `[items]`, `[loading]` |
| Form | `new SmzFormBuilder<TResponse>()` | `<smz-form-group>` (`NgxSmzFormsModule`) | `[config]` |
| Dialog | `new SmzDialogBuilder<TResponse>()` | `SmzDialogsService.open(state)` | none (opened from code) |
| Document / report | `new SmzDocumentBuilder()` | `<smz-ui-document>` (`NgxSmzDocumentsModule`) | `[state]` |
| Chart | `CreateLinearChart<T>(data)`, `CreateRadialChart<T>(data)` | `<smz-ui-chart>` (`SmzChartModule`) | `[type]`, `[data]`, `[options]` |
| Tree | `new SmzTreeBuilder()` | `<smz-ui-tree>` (`NgxSmzTreesModule`) | `[state]`, `[items]` |
| Menu | `new SmzMenuBuilder()` | `<smz-menu>` (`NgxSmzMenuModule`) | `[items]`, `[data]` |

Other builders, same pattern (`build()` then `[state]`):

- `SmzEasyTableBuilder`: lightweight read-only table, `<smz-easy-table [state]>`.
- `SmzCardsBuilder<TData>`: card grid, `<smz-ui-cards [state]>`.
- `SmzTimelineBuilder<T>`: timeline, `<smz-ui-timeline [state]>`.
- `SmzMultiTablesBuilder`: tabs of tables, `<smz-ui-multi-tables [state]>`.
- `SmzTreeWithDetailsBuilder`: tree plus detail pane, `<smz-ui-tree-with-details>`.
- `SmzGaugeBuilder`: gauge, `<smz-ui-gauge [state]>`.
- `SmzCommentsBuilder`: comment thread, `<smz-comments [state] [data]>`.
- `SmzExcelsBuilder`: Excel workbook definition sent to the export API (see "Export").
- `SmzUiGuidesBuilder`, `SmzSvgBuilder`, `SmzLoginBuilder`: guided tours, SVG scenes, login page state.

### Table (`SmzTableBuilder<TRow>`)

Use it for any data grid: filters, sorting, pagination, row menu, selection, row expansion, Excel/PDF export.

```ts
import { Component, signal } from '@angular/core';
import { NgxSmzTablesModule, SmzFilterType, SmzTableBuilder, SmzTableState } from '@ngx-smz/core';

interface Product {
  id: string;
  name: string;
  category: { id: string; name: string };
  price: number;
  createdAt: Date;
}

@Component({
  selector: 'app-products',
  imports: [NgxSmzTablesModule],
  template: `<smz-ui-table [state]="tableState" [items]="products()" [loading]="loading()" />`,
})
export class ProductsComponent {
  public readonly products = signal<Product[]>([]);
  public readonly loading = signal(false);

  public readonly tableState: SmzTableState = new SmzTableBuilder<Product>()
    .withTableTestId('products')
    .setTitle('Products')
    .enableGlobalFilter()
    .enableClearFilters()
    .usePagination()
    .setPaginationDefaultRows(20)
    .menu()
      .item('Edit', 'fa-solid fa-pencil')
        .setCallback((row: Product) => this.edit(row))
        .menu
      .item('Delete', 'fa-solid fa-trash')
        .askForCriticalConfirmation('Delete', 'Delete this product?')
        .setCallback((row: Product) => this.remove(row))
        .menu
      .table
    .columns()
      .text('name', 'Name', '16em')
        .columns
      .dataTransform('category', 'Category', (category) => category.name)
        .setFilter(SmzFilterType.DROPDOWN)
        .columns
      .currency('price', 'Price', '8em')
        .columns
      .date('createdAt', 'Created', '10em')
        .setDateFormat('shortDate')
        .columns
      .table
    .build();

  private edit(row: Product): void { /* ... */ }
  private remove(row: Product): void { /* ... */ }
}
```

Typing:

- `TRow` is the row type. It types menu callbacks, `setRowSelectable`, `allowSingleSelection`, `addTooltip`, `setExportTransform` (`row` argument) and the field paths of `dataTransform`, `custom` and `icon`.
- `dataTransform('category', ..., (value, row, index) => string)` infers `value` from the field path (`'category.name'` works, up to four levels). An unknown path still compiles, with `value: any`. `text`, `date` and `currency` take any string.
- The `dataTransform` callback must return a `string`.
- `[items]` is untyped (`any[]`). Keep the array type equal to `TRow` yourself.

Data source: either bind `[items]`, or call `.addSource(observable$)` or `.addSignalSource(writableSignal)` on the builder. Use one of the three. Calling both `addSource` and `addSignalSource` throws.

Columns:

- `text`, `date`, `currency`, `dataTransform`, `custom`, `icon` (all `(field, header, width = 'auto')`, `dataTransform` takes the callback third).
- Per column: `setFilter(SmzFilterType.X)`, `disableFilter()`, `disableSort()`, `hide()`, `frozen()`, `addTooltip(row => string)`, `ignoreOnGlobalFilter()`, `useSubTotal({...})`, `actions()`, `headerActions()`, `editable()`.
- A `custom` column renders through a content template: `<ng-template smzTemplate="content" let-item let-col="col">` inside `<smz-ui-table>`. Switch on `col.field`.
- Row expansion: `.allowDefaultRowExpansion()` plus `<ng-template smzTemplate="rowContent" let-row>`.
- Other template names: `caption`, `toolbar`, `actions`, `emptyState`, `emptyActions`, `editable`.

Do not:

- Do not declare two columns with the same `field`; the `.columns` getter throws. With Excel export on, two columns with the same header also throw.
- Do not leave a column at `'auto'` or `'fit'` width after `setScrollDirection()` or `useVerticalScrollHeight()`; the column builder throws. Give a width in `px`/`em`, or use `useEstimatedColWidth()` without scrolling (the two are mutually exclusive).
- Do not call `setFilter()` on a `dataTransform` column after `overrideFilter`, `overrideGlobalFilter` or `setFilterableData`; call `setFilter()` first.
- Do not pass a non-string from a `dataTransform` callback; format numbers and dates into text.

### Document / report (`SmzDocumentBuilder`)

Use it for a printable A4/letter report rendered in the page and downloadable as PDF (needs the peer dependencies `jspdf` and `html2pdf.js`).

```ts
// imports: NgxSmzDocumentsModule; template: <smz-ui-document [state]="report" />
public readonly report: SmzDocumentState = new SmzDocumentBuilder()
  .setRenderer('html2pdf')
  .setFilename('product-report')
  .setPage('a4', 'portrait')
  .setUnit('cm')
  .setMargins(1, 1, 1, 1)
  .viewer()
    .allowDownload()
    .document
  .header()
    .row()
      .field('PRODUCT REPORT', 'Document').setWidth('col-8').useBold().row
      .field('v1.0', 'Version').setWidth('col-4').useCentralized().row
      .content
    .document
  .content()
    .row()
      .subTitle('Overview').row
      .content
    .row()
      .field('Notebook Pro 15', 'Product').setWidth('col-6').row
      .field('Electronics', 'Category').setWidth('col-6').row
      .content
    .document
  .build();
```

- `header()` and `content()` return a content builder; `row()` opens a row; `field(value, label)` and `subTitle(text)` add cells; go back with `.row`, `.content`, `.document`.
- Widths use the 12-column names `col-1` … `col-12`.
- `pageBreak()` forces a new page. `hidePageNumbers()`, `hidePrintHour()`, `setFontFamily(...)`, `setLocale('pt-BR' | 'en-US')` adjust the output.
- A dialog can host a document: `new SmzDialogBuilder().document(state)`.
- `.if(condition)` … `.endIf` always runs the block: with a false condition, `.if` keeps a copy of the builder and `.endIf` returns that copy, discarding what the block did. Code inside the block must not throw when the condition is false.
- A row may have no cells (for example `.row().for([], ...).content`); it renders as an empty row. `<smz-ui-document>` renders nothing while `[state]` is `null` or `undefined`.

### Chart (`CreateLinearChart` / `CreateRadialChart`)

Chart.js charts. `chart.js` is not a peer dependency of `@ngx-smz/core`: install it in the app (`npm i chart.js`) before using `<smz-ui-chart>`. The factory takes your raw data array; you tell it how to group and read values. `build()` returns `SmzChart` (`{ type, data, config }`).

```ts
// imports: SmzChartModule
// template: <smz-ui-chart [type]="chart.type" [data]="chart.data" [options]="chart.config" />
public readonly chart: SmzChart = CreateLinearChart<Sale>(this.sales)   // Sale = { series: string; date: Date; amount: number }
  .prepareLinearDateData(GroupingType.Monthly)
    .seriesFrom((sale) => sale.series)
    .dateFrom((sale) => sale.date)
    .valueFrom((group) => group.reduce((sum, sale) => sum + sale.amount, 0))
    .chart
  .ofType(ChartType.Bar)
    .withTooltips()
    .chart
  .withTitle('Sales per month')
    .chart
  .withLegend()
    .at('top')
    .chart
  .build();
```

- Map the result's `config` to the component's `[options]` input.
- `valueFrom` receives the grouped items of one bucket, not one item.
- `setupDataset('<series id>')` styles one series (`label`, `color`, `thickness`).

### Tree (`SmzTreeBuilder`)

Use it for hierarchical data with filter, selection, toolbar, drag and drop and node menus.

```ts
// imports: NgxSmzTreesModule
// template: <smz-ui-tree [state]="tree" [items]="departments" (selectionChange)="onSelect($event)" />
public readonly tree: SmzTreeState = new SmzTreeBuilder()
  .setTitle('Departments')
  .setSelection('checkbox')
  .dataSource()
    .flatWithRoot('Departments', 'id', 'name', { expanded: true })
    .tree
  .enableFilter()
  .toolbar('rounded-outlined')
    .useTreeExpandButtons()
    .tree
  .build();
```

- `dataSource()` tells the tree how to turn `[items]` into nodes (`flat(key, label)`, `flatWithRoot(rootName, key, label)`, `grouping(...)`, `nested(type)`, `propertyBased()`).
- Outputs: `selectionChange`, `selectedNodes`, `nodeDropped`, `nodeExpanded`, `nodeCollapsed`.

### Menu (`SmzMenuBuilder`)

Use it for a stand-alone action menu button. Inside a table use `SmzTableBuilder.menu()` instead (same item methods, typed by the row).

```ts
public readonly actions = new SmzMenuBuilder()
  .item('Open', 'fa-solid fa-eye')
    .setCallback((data: Order) => this.open(data))
    .menu
  .separator()
  .item('Cancel', 'fa-solid fa-ban')
    .askForConfirmation('Cancel order', 'Cancel this order?')
    .setCallback((data: Order) => this.cancel(data))
    .menu
  .build();
```

```html
<smz-menu [items]="actions" [data]="order" />
```

- The callback receives the component's `[data]`.
- Item methods: `setCallback`, `setRedirect(paths)`, `setVisibilityRule`, `setActivationRule`, `addChild(label, icon)` / `applyChild()`, `askForConfirmation`, `askForCriticalConfirmation`, `hide()`, `disable()`.
- `setVisibilityRule(data => boolean)`: `true` shows the item. `setActivationRule(data => boolean)`: the result is written to `disabled`, so `true` disables the item. Despite the name, return `true` to block the action.
- An item holds one rule. On a table menu item, setting both throws; on `SmzMenuBuilder` the second call replaces the first.

## Forms

Build the form with `SmzFormBuilder<TResponse>`, render it with `<smz-form-group [config]>`, read it with `getData<T>()`.

```ts
import { Component, viewChild } from '@angular/core';
import { FormGroupComponent, NgxSmzFormsModule, SimpleParentEntity, SmzForm, SmzFormBuilder, SmzFormsResponse } from '@ngx-smz/core';

/** Shape of getData().data with the default flattened response (see "Response keys"). */
interface CustomerForm {
  name: string;
  email: string;
  stateId: string;
  cityId: string;
  active: boolean;
}

const CITIES: SimpleParentEntity<string>[] = [
  { parentId: 'SP', data: [{ id: 'SP-1', name: 'Campinas' }, { id: 'SP-2', name: 'Santos' }] },
  { parentId: 'RJ', data: [{ id: 'RJ-1', name: 'Niterói' }] },
];

@Component({
  selector: 'app-customer-form',
  imports: [NgxSmzFormsModule],
  template: `
    <smz-form-group [config]="formConfig" (statusChanges)="onStatus($event)" />
    <button type="button" [disabled]="!canSave" (click)="save()">Save</button>
  `,
})
export class CustomerFormComponent {
  private readonly form = viewChild.required(FormGroupComponent);
  public canSave = false;

  public readonly formConfig: SmzForm<CustomerForm> = new SmzFormBuilder<CustomerForm>()
    .withFormTestId('customer')
    .group()
      .setLayout('EXTRA_SMALL', 12)
      .setLayout('LARGE', 6)
      .text('name', 'Name')
        .validators().required().length(3, 80).input
        .group
      .text('email', 'E-mail')
        .validators().required().email().input
        .group
      .dropdown('state', 'State', [{ id: 'SP', name: 'São Paulo' }, { id: 'RJ', name: 'Rio de Janeiro' }])
        .validators().required().input
        .group
      .linkedDropdown('city', 'state', 'City', CITIES)
        .validators().required().input
        .group
      .switch('active', 'Active', true)
        .group
      .form
    .build();

  public onStatus(event: SmzFormsResponse<CustomerForm>): void {
    this.canSave = event.isValid && event.hasUnsavedChanges;
  }

  public save(): void {
    const response = this.form().getData<CustomerForm>();
    if (!response.isValid) return;
    // send response.data ...
    this.form().resetState(); // the saved values become the new baseline
  }
}
```

### Typing

- `SmzFormBuilder<TResponse>`: `TResponse` types `setVisibilityFunction((formValues: TResponse) => boolean)` and `setCustomValidator((data: SmzFormsResponse<TResponse>, form) => boolean)`. Nothing checks that it matches the controls; keep it in sync yourself.
- `getData<T extends object = Record<string, unknown>>(): SmzFormsResponse<T>`. `T` may be an interface; no index signature is needed. Without `T` the data is `Record<string, unknown>`.
- `SmzFormsResponse<T>` is `{ data: T; isValid: boolean; hasUnsavedChanges: boolean; validationMessagesByField?: Record<string, string[]> }`.
- Get the component with `viewChild(FormGroupComponent)` or a template reference (`#form`). `getData` also exists on `SmzFormViewdata`.
- The component initializes in deferred ticks after its first `[config]`. Before that, `getData()` returns `undefined`. Read it on user action or from `(statusChanges)`, not in `ngAfterViewInit`.

### Response keys

With the default flattened response, controls whose value is an entity send its id under a suffixed key:

| Control | Key in `data` | Value |
|---|---|---|
| `dropdown('state', ...)`, `linkedDropdown`, `radioGroup` | `stateId` | the option `id` |
| `multiselect('tags', ...)`, `linkedMultiselect`, `checkboxGroup` | `tagsIds` | array of `id` |
| `text`, `number`, `switch`, `checkbox`, `calendar`, `textArea`, … | the property name | the raw value |

- `calendar` returns a `Date`. Date only (default): UTC midnight of the picked day, so read the day with the UTC getters (`getUTCDate()`…) or send it as is. With `.useDateAndTime()` or `.useTimeOnly()`: the picked `Date` unchanged, so `getHours()`/`getMinutes()` give the picked local time.
- `.overrideResponseFormat('Raw' | 'IdOnly' | 'AppendIdSuffix')` on one control changes this. `'IdOnly'` keeps the property name with the id; `'Raw'` returns the whole option object.
- `.disableFlattenResponse()` on the form switches every entity control to `'Raw'`.
- `.withNestedResponseKeySeparator('_')` turns a property named `address_street` into `{ address: { street } }`. The dot is not allowed.
- `.excludeFromResponse()` drops a control from `data`.
- A hidden control (by `hide()`, a visibility condition or a hidden group) is left out of `data` and of validation. A disabled control is in `data` but not validated.

### Validation

- Per control: `.validators()` then `required()`, `length(min, max)`, `range(min, max)`, `email()`, `custom(validatorFn, errorKey, message)`; go back with `.input`.
- `required()` appends ` *` to the label. Do not add the asterisk yourself.
- `custom(validatorFn, name, message)`: `name` must equal the error key your `ValidatorFn` returns, or the message is not shown.
- Form level: `.setCustomValidator((response, formGroup) => boolean)` on the form builder.
- `.showMultipleErrorsMessages()` lists all messages of a control instead of the first.
- Read `isValid` from `getData()` or from the `(statusChanges)` output. Do not read the Angular `FormGroup.valid` directly: hidden and disabled controls are excluded only in `isValid`.

### Linked and dependent controls

- `linkedDropdown(property, dependsOn, label, options)` and `linkedMultiselect(...)` take `SimpleParentEntity<T>[]` = `{ parentId, data: SimpleEntity<T>[] }[]`. The control shows the `data` whose `parentId` equals the current value of the `dependsOn` control.
- `setVisibilityCondition(dependsOn, reversed, values?)`: show the control when the other control matches `values` (inverted when `reversed` is `true`).
- `setVisibilityFunction((formValues) => boolean)`: free condition. You cannot set both on one control; the builder throws.
- `addDataDependency(dependsOn, 'some' | 'none', values, control => void)`: run code on this control when the other one changes.
- Dropdown reactions: `addValueReaction`, `addStatusReaction`, `addGroupReaction(groupKey, option => boolean)`. A group needs a `key` (`group(name, key)`) to be the target.

### Initial values and state

- Pass a default as the third argument (`text('name', 'Name', 'Ana')`; for entity controls the default is the `id`).
- `.applyData(entity)` after the groups fills controls by property name. An entity value (`{ id, name }`) is reduced to its id.
- `hasUnsavedChanges` compares the current values with the baseline taken when the form loaded.
- `resetState()` on the component makes the current values the new baseline (`hasUnsavedChanges` becomes `false`). Call it after a successful save.
- `undoChanges()` restores the baseline values. `clearFormValues()` empties every control.
- Outputs: `statusChanges`, `submit` (with `enableSubmitOnEnter()`), `initialStateChanged`, `previousStateChanged`. All emit `SmzFormsResponse`.

Do not:

- Do not reuse a property name in two controls, even in different groups; `build()` throws.
- Do not type the response with the property name of an entity control (`state`) when the response is flattened; the key is `stateId`.
- Do not call `applyData` or `applyValues` before `group()`; they throw.
- Do not rebuild the `SmzForm` to change one value: the component reinitializes and the baseline is lost.

## Dialogs

Open dialogs from code with `SmzDialogsService.open(dialogState)`. The state comes from `SmzDialogBuilder<TResponse>`. `TResponse` is the type the confirm and ok callbacks receive.

```ts
import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { SmzDialogBuilder, SmzDialogsService } from '@ngx-smz/core';

interface NewCustomer { name: string; email: string; }

@Component({ selector: 'app-customers', template: `<button type="button" (click)="create()">New</button>` })
export class CustomersComponent {
  private readonly dialogs = inject(SmzDialogsService);
  private readonly store = inject(Store);

  public create(): void {
    this.dialogs.open(
      new SmzDialogBuilder<NewCustomer>()
        .withDialogTestId('new-customer')
        .setTitle('New customer')
        .setLayout('EXTRA_SMALL', 12)
        .setLayout('LARGE', 6)
        .closeOnEscape()
        .form()
          .group()
            .text('name', 'Name').validators().required().input.group
            .text('email', 'E-mail').validators().required().email().input.group
            .form
          .dialog
        .buttons()
          .confirm('SAVE')
            .callback((data: NewCustomer) => this.store.dispatch(new CreateCustomer(data))) // your NGXS action
            .buttons
          .dialog
        .build()
    );
  }
}
```

Reading values:

- The confirm and ok callbacks receive the merged `data` of every form in the dialog, with the keys described in "Response keys". The dialog closes after the callback.
- `useAdvancedResponse()` changes the payload to an object keyed by each form's `formId`.
- `includeComponentResponses()` adds the responses of injected components (`component(...)`) under the component name.
- `postProcessResponse((data, dialog) => newData)` transforms the payload before any callback or save action.
- The confirm button is enabled only when every form is valid (`confirmDependsOnValidation` is on by default). Do not validate again in the callback.

Content: `form()`, `formFeature()`, `component(Component)` with `addInput(name, value)` / `addOutput(name, callback)`, `message(text | text[])`, `html(lines)`, `markdown(text)`, `table(items$, tableState)`, `document(documentState)`. Several features stack in order.

Buttons (`buttons()`): `confirm(name?)`, `cancel(name?)`, `ok(name?)`, `save(name?)`, `close()`, `custom(name)`, `topbar()`, `help()`. Each returns a button builder (`callback`, `hide()`, `setClass`, `dependsOnValidation()` where it applies); return with `.buttons`, then `.dialog`. Defaults: confirm, cancel and close are shown; ok and save are hidden. Calling `ok()` or `save()` shows that button.

Behaviour: `closeOnEscape()`, `confirmOnEnter()`, `dismissableMask()`, `allowMaximize()`, `openMaximized()`, `allowMinimize(label)`, `hideHeader()`, `hideFooter()`, `setLayout(breakpoint, columns)`, `setPreset(preset)`.

### Save through an NGXS action: `onSave` and `SmzDialogSaveAction`

The save button dispatches an NGXS action instead of calling a callback:

```ts
export class UpdateCustomer {
  public static readonly type = '[Customers] Update';
  constructor(public data: NewCustomer) {}
}

this.dialogs.open(
  new SmzDialogBuilder<NewCustomer>()
    .setTitle('Edit customer')
    .form()
      .group()
        .text('name', 'Name', customer.name).validators().required().input.group
        .text('email', 'E-mail', customer.email).validators().required().email().input.group
        .form
      .dialog
    .onSave(UpdateCustomer)
    .buttons()
      .confirm().hide().buttons
      .cancel().hide().buttons
      .save('SAVE').dependsOnValidation().buttons
      .dialog
    .build()
);
```

- `SmzDialogSaveAction<TPayload>` is `new (payload: TPayload) => unknown`: the class of an action, not an instance and not a function. The dialog runs `store.dispatch(new action(payload))`.
- `TPayload` is inferred from the constructor parameter, so an action with a typed payload compiles without a cast. An arrow function does not compile.
- `onSave` does not show the save button. Call `buttons().save()`. Hide confirm and cancel unless you want them too.
- While the action runs, the forms are disabled and the dialog shows a loading state. When the dispatch completes, the dialog closes. When it errors, the dialog stays open, re-enables the forms and shows the messages read from `error.error`.
- So the action handler must return the HTTP observable, or rethrow. A handler that swallows the error closes the dialog as if the save succeeded.

### Dialogs from UI definitions: `showDialog`, `showPersistentDialog`

Both build the form from the server UI definition of `entityName`. They need the UI definitions loaded in the NGXS database state. Without them, use `SmzDialogBuilder`.

```ts
import { showDialog, showPersistentDialog } from '@ngx-smz/core';

// Confirm and cancel buttons; the callback receives the form data.
showDialog<Customer, NewCustomer>(customer, 'Customer', 'Edit customer', (data) => this.store.dispatch(new UpdateCustomer(data)));

// Save and close buttons; save dispatches new UpdateCustomer(formData) and is enabled only when valid.
showPersistentDialog(customer, 'Customer', 'Edit customer', UpdateCustomer);
```

- `showDialog<TEntity, TResponse>(entity, entityName, title, confirmCallback, options?, logResult?)`.
- `showPersistentDialog<TPayload>(entity: Record<string, unknown>, entityName, title, action: SmzDialogSaveAction<TPayload>, options?)`.
- `entity` pre-fills the form.

### Confirmations and messages

```ts
import { showConfirmation, showMessage } from '@ngx-smz/core';

showConfirmation('Delete', ['Delete this customer?', 'This cannot be undone.'], () => this.delete());
showMessage('Done', 'The customer was saved.', () => {});
```

- With the builder: `.setPreset('Confirmation')` or `.setPreset('CriticalConfirmation')`, `.message(...)`, `.buttons().confirm().callback(...)`.
- In menus (table, `SmzMenuBuilder`): `.askForConfirmation(title, message)` or `.askForCriticalConfirmation(title, message)` on the item. The callback runs only after the user confirms.
- `showObjectDialog(title, value)` shows a value as formatted JSON; `showMarkdownDialog(title, markdown)` shows Markdown.

Do not:

- Do not pass `(data) => new Action(data)` or an action instance to `onSave` or `showPersistentDialog`. Pass the class.
- Do not look for a dialog element to put in a template. Call `SmzDialogsService.open`.
- Do not expect the dialog to stay open after the confirm callback. Open a new dialog for a second step.

## Export

### Excel

```ts
new SmzTableBuilder<Employee>()
  .setTitle('Employees')
  .excel()
    .setFilename('employees')
    .setSheetName('Employees')
    .setUserAsAuthor()
    .excel
  .columns()
    .text('name', 'Name').columns
    .date('admission', 'Admission').columns
    .currency('salary', 'Salary').columns
    .text('active', 'Active')
      .exportAs(SmzExportableContentType.BOOLEAN)
      .setExportTransform((active: boolean) => active)
      .columns
    .dataTransform('department', 'Department', (department) => department.name).columns
    .custom('avatar', 'Photo')
      .ignoreOnExport()
      .columns
    .table
  .build();
```

- `.excel()` shows the Excel button in the caption. Return to the table with the `.excel` getter. Other options: `setDateFormat(format)`, `setGlobalNewLineSeparator(sep)`, `useHyperlinkAsHtml()`, `setMaxFilenameLength(n)`, `setShortenSuffix(text)`.
- The export is generated on the server. The table posts the workbook definition to `environment.serverUrl` plus the export URL, then downloads the returned file. The default URL is `/api/table-exporter/generate-tables`. Change it in the app's `SmzUiBuilder` with `.tables().setExportApiAbsoluteUrl(url)` or `.tables().setExportApiRelativeUrl(controller, endpoint)` (which builds `/api/<controller>/<endpoint>`). The backend endpoint must exist; the package does not provide it.
- The request uses the app's authentication headers. Only filtered rows are exported when a filter is active, and only visible columns.

Per column:

- Default export type by column: `text` and `dataTransform` export as `TEXT` (a `dataTransform` exports its transformed string), `date` as `DATETIME`, `currency` as `NUMBER`. `custom` and `icon` are not exported until you call `exportAs(type)`.
- `exportAs(SmzExportableContentType.X)`: `TEXT`, `NUMBER`, `DATETIME`, `BOOLEAN`, `HYPERLINK`, `AUTODETECT`, or `NONE`.
- `setExportTransform((value, row, index) => SmzExportCellValue)`: the exported cell value. `SmzExportCellValue` is `string | number | boolean | Date | null`. Call `exportAs` first when the column's type is `NONE` (`custom`, `icon`); otherwise the builder throws.
- Boolean columns: use `exportAs(BOOLEAN)` and return a `boolean` from the transform. Any other value becomes an empty cell. To write "Yes"/"No", export as `TEXT` and return the string.
- `ignoreOnExport()`, `overrideExportHeader(text)`, `setExportDataFormat(format)` (number or date format), `setExportAsMultilined(separator?)`.
- `ignoreTransformOnExport()` on a `dataTransform` column exports the raw field instead of the transformed string.

### PDF

- `.enableExportToPdf()` on the table shows the PDF button. It opens a dialog with an A4 landscape preview built with `SmzDocumentBuilder`, using the exportable columns and the current items, and lets the user download it.
- The button only dispatches an NGXS action. The dialog is opened by the `<smz-export-dialog>` component (`SmzExportDialogModule`), which must be mounted once in the app. The core `smz-ui-outlet` includes it; the `@ngx-smz/layout` shell (`<app-layout>`) does not. With `<app-layout>` or any other shell, import `SmzExportDialogModule` in the root component and add `<smz-export-dialog />` next to the shell, or the button does nothing.
- PDF rendering needs the peer dependencies `jspdf` and `html2pdf.js` installed in the app.

Do not:

- Do not enable Excel export without a backend endpoint behind the export URL.
- Do not call `setExportTransform` on a `custom` or `icon` column before `exportAs`.
- Do not return a formatted string from a transform on a `NUMBER` or `DATETIME` column if you want a numeric or date cell; return the `number` or `Date` and set the format with `setExportDataFormat` or `excel().setDateFormat`.

## Workarounds and reporting

Do not patch around `@ngx-smz/core` from the app. A defect fixed from outside stays hidden from the library and returns in every app that uses it.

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
