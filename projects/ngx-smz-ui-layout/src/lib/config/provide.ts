import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders, provideAppInitializer, WritableSignal } from '@angular/core';
import { SmzUILayout, SmzUILayoutConfigType } from './config';
import type { Footer } from '../layout/component/app.footer';
import type { Topbar } from '../layout/component/app.topbar';
import type { LayoutAssistance } from '../layout/component/app.assistance';
import type { LayoutLoader } from '../layout/component/app.loader';
import type { LayoutToast } from './config';
import { isSignal, signal } from '@angular/core';
import { LayoutConfig, LayoutState } from '../layout/service/layout.service';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export const SMZ_UI_LAYOUT_CONFIG = new InjectionToken<SmzUILayoutConfigType>('SMZ_UI_LAYOUT_CONFIG');

function createSmzUILayoutEnvironmentProviders(
  features: SmzUILayoutConfigType[],
  resolveHasClaim?: () => (claims: string[]) => boolean
): EnvironmentProviders {
  const providers = features?.map((feature) => ({
    provide: SMZ_UI_LAYOUT_CONFIG,
    useValue: feature,
    multi: false
  }));

  const initializer = provideAppInitializer(() => {
    const smzLayout = inject(SmzUILayout);

    features?.forEach((feature) => {
      smzLayout.setConfig(feature);
    });

    if (resolveHasClaim != null) {
      inject(SMZ_UI_LAYOUT_CONFIG).hasClaim = resolveHasClaim();
    }

    return;
  });

  return makeEnvironmentProviders([...providers, initializer]);
}

/**
 * Fluent configuration for layout provisioning.
 *
 * Prefer granular `.withSidebar()`, `.withFooter()`, … for readability, or `.withFeatures()`
 * when you already expose an assembled {@link SmzUILayoutConfigType} (including multi-feature arrays).
 *
 * @example
 * ```ts
 * configureSmzUILayout()
 *   .withSidebar(appSidebar)
 *   .withFooter(appFooter)
 *   .withTopbar(appTopbar)
 *   .withLayout(appLayout)
 *   .withLayoutState(appLayoutState)
 *   .withMenuAuthorization(() => {
 *     const access = inject(AccessControlService);
 *     return (claims) => access.hasClaim(claims);
 *   })
 *   .build()
 * ```
 */
export class SmzUILayoutProvisionBuilder {
  private featuresFactory?: () => SmzUILayoutConfigType[];

  private menuAuthorizationFactory?: () => (claims: string[]) => boolean;

  private sidebarSignal?: WritableSignal<SmzUiMenuItem[]>;

  private footerSignal?: WritableSignal<Footer>;

  private topbarSignal?: WritableSignal<Topbar>;

  private layoutSignal?: WritableSignal<LayoutConfig>;

  private layoutStateSignal?: WritableSignal<LayoutState>;

  private menuOptions?: Pick<LayoutConfig, 'menuMode' | 'sidebarWidth' | 'sidebarSlimWidth'>;

  private loaderSignal?: WritableSignal<LayoutLoader>;

  private toastSignal?: WritableSignal<LayoutToast>;

  private assistanceSignal?: WritableSignal<LayoutAssistance>;

  private hasGranularSlots(): boolean {
    return (
      this.sidebarSignal != null ||
      this.footerSignal != null ||
      this.topbarSignal != null ||
      this.layoutSignal != null ||
      this.layoutStateSignal != null
    );
  }

  private assertNotUsingFeaturesFactory(methodName: string): void {
    if (this.featuresFactory != null) {
      throw new Error(
        `configureSmzUILayout(): ${methodName} cannot be used together with .withFeatures(...).`
      );
    }
  }

  /**
   * Sync factory returning one or more assembled layout feature objects (advanced / legacy).
   * Cannot use `inject()` here — only plain values and module-scope signals.
   * Do not combine with `.withSidebar()` / `.withFooter()` / …
   */
  public withFeatures(factory: () => SmzUILayoutConfigType[]): this {
    if (this.hasGranularSlots()) {
      throw new Error(
        'configureSmzUILayout(): .withFeatures(...) cannot be used together with granular .withSidebar() / .withFooter() / …'
      );
    }

    this.featuresFactory = factory;

    return this;
  }

  public withSidebar(sidebar: WritableSignal<SmzUiMenuItem[]>): this {
    this.assertNotUsingFeaturesFactory('withSidebar');
    this.sidebarSignal = sidebar;

    return this;
  }

  /**
   * Rodapé: logotipos, `version`, `copyright`, texto livre dos dois lados (`leftSideText`, `rightSideText`) e
   * imagens de marca à direita (`rightSideImages`, `rightSideImageStyleClass`).
   * Conteúdo próprio do app entra por `<ng-template smzTemplate="footerExtras">` dentro de `<app-layout>`.
   */
  public withFooter(footer: WritableSignal<Footer>): this {
    this.assertNotUsingFeaturesFactory('withFooter');
    this.footerSignal = footer;

    return this;
  }

  /**
   * Topbar: marca, ações (`menuItems`), perfil (`features`, com `username` e `profileMessage`) e o sino de
   * notificações do core (`showNotifications`, desligado por padrão).
   * Conteúdo próprio do app entra por `<ng-template smzTemplate="headerExtras">` dentro de `<app-layout>`
   * (ou `headerExtrasLandscape` / `headerExtrasPortrait` para variar por orientação), ou como componente em
   * `menuItems[].component`.
   *
   * @example
   * Troca de tenant na topbar, com o `smz-tenant-switch` do `@ngx-smz/core`:
   * ```ts
   * export const appTopbar = signal<Topbar>({
   *   showMenuToggle: true,
   *   menuItems: [{ component: { component: SmzTenantSwitchComponent, inputs: [], outputs: [] } }],
   * });
   *
   * configureSmzUILayout().withTopbar(appTopbar) // …
   * ```
   * Ou por template, quando o componente precisa de contexto da tela:
   * ```html
   * <app-layout>
   *   <ng-template smzTemplate="headerExtras"><smz-tenant-switch /></ng-template>
   * </app-layout>
   * ```
   */
  public withTopbar(topbar: WritableSignal<Topbar>): this {
    this.assertNotUsingFeaturesFactory('withTopbar');
    this.topbarSignal = topbar;

    return this;
  }

  /** Writable layout chrome config (preset, theme flags, menu mode, …). */
  public withLayout(layout: WritableSignal<LayoutConfig>): this {
    this.assertNotUsingFeaturesFactory('withLayout');
    this.layoutSignal = layout;

    return this;
  }

  /** Writable overlay / sidebar UI state for the Prime layout shell. */
  public withLayoutState(state: WritableSignal<LayoutState>): this {
    this.assertNotUsingFeaturesFactory('withLayoutState');
    this.layoutStateSignal = state;

    return this;
  }

  /**
   * Loader montado pelo `<app-layout>`: cobre a tela até a primeira navegação terminar, enquanto o carregamento global
   * do `@ngx-smz/core` está ligado (`ApplicationActions.StartGlobalLoading` / `StopGlobalLoading`, despachados pelo
   * interceptor para as requisições com `loadingBehavior: 'global'`) e enquanto o app mantém um
   * `LayoutLoaderService.show()`. Opcional; sem esta chamada a casca não monta loader nem lê a store.
   * Aceita o valor ou um signal gravável (`type`: `cube` ou `square`, `title`, `message`, `timeout` em ms).
   */
  public withLoader(loader: LayoutLoader | WritableSignal<LayoutLoader> = {}): this {
    this.assertNotUsingFeaturesFactory('withLoader');
    this.loaderSignal = isSignal(loader) ? loader : signal(loader);

    return this;
  }

  /**
   * Toast (`<ui-toast>`) montado pelo `<app-layout>`, com a posição da configuração (padrão `bottom-right`).
   * Opcional; não chame se o app já monta o próprio `<ui-toast>` ou usa o `smz-ui-outlet` do core, para não
   * mostrar cada mensagem duas vezes.
   */
  public withToast(toast: LayoutToast | WritableSignal<LayoutToast> = {}): this {
    this.assertNotUsingFeaturesFactory('withToast');
    this.toastSignal = isSignal(toast) ? toast : signal(toast);

    return this;
  }

  /**
   * Assistência montada pelo `<app-layout>`: botão flutuante (`buttonPosition`) que abre um painel lateral
   * (`position`) com os ajustes da casca e, se informado, um componente do app (`component`).
   * Opcional; sem esta chamada a casca não monta assistência.
   */
  public withAssistance(assistance: LayoutAssistance | WritableSignal<LayoutAssistance> = {}): this {
    this.assertNotUsingFeaturesFactory('withAssistance');
    this.assistanceSignal = isSignal(assistance) ? assistance : signal(assistance);

    return this;
  }

  /**
   * Modo do menu e larguras da sidebar, gravados no signal de `.withLayout()` (os mesmos campos de `LayoutConfig`
   * podem ser informados direto nele). Opcional; sem esta chamada o menu segue `static` com a largura do tema.
   *
   * - `menuMode`: `static`, `overlay`, `horizontal` (barra abaixo da topbar) ou `slim` (só ícones, com rótulo e
   *   submenu ao lado do item). Abaixo de 992px todos viram a gaveta.
   * - `sidebarWidth`: largura da sidebar; sobrescreve o token `layout.sidebar.width`.
   * - `sidebarSlimWidth`: largura da sidebar no menu `slim`; sobrescreve o token `layout.sidebar.slim.width`.
   *
   * @example
   * ```ts
   * configureSmzUILayout()
   *   .withLayout(appLayout)
   *   .withMenu({ menuMode: 'slim', sidebarWidth: '16rem', sidebarSlimWidth: '5rem' })
   * ```
   */
  public withMenu(options: { menuMode?: 'static' | 'overlay' | 'horizontal' | 'slim'; sidebarWidth?: string; sidebarSlimWidth?: string }): this {
    this.assertNotUsingFeaturesFactory('withMenu');
    this.menuOptions = { ...this.menuOptions, ...options };

    return this;
  }

  /**
   * Runs during app bootstrap (injection context). Use `inject()` to resolve services,
   * then return the predicate assigned to `SMZ_UI_LAYOUT_CONFIG.hasClaim`.
   */
  public withMenuAuthorization(factory: () => (claims: string[]) => boolean): this {
    this.menuAuthorizationFactory = factory;

    return this;
  }

  public build(): EnvironmentProviders {
    if (this.featuresFactory != null) {
      const features = this.featuresFactory();

      return createSmzUILayoutEnvironmentProviders(features, this.menuAuthorizationFactory);
    }

    const missingSteps: string[] = [];

    if (this.sidebarSignal == null) {
      missingSteps.push('.withSidebar(...)');
    }

    if (this.footerSignal == null) {
      missingSteps.push('.withFooter(...)');
    }

    if (this.topbarSignal == null) {
      missingSteps.push('.withTopbar(...)');
    }

    if (this.layoutSignal == null) {
      missingSteps.push('.withLayout(...)');
    }

    if (this.layoutStateSignal == null) {
      missingSteps.push('.withLayoutState(...)');
    }

    if (missingSteps.length > 0) {
      throw new Error(
        `configureSmzUILayout(): provide layout signals or call .withFeatures(...). Missing: ${missingSteps.join(', ')}`
      );
    }

    if (this.menuOptions != null) {
      const menuOptions = this.menuOptions;
      this.layoutSignal.update((layout) => ({ ...layout, ...menuOptions }));
    }

    const feature: SmzUILayoutConfigType = {
      sidebar: this.sidebarSignal,
      footer: this.footerSignal,
      topbar: this.topbarSignal,
      layout: this.layoutSignal,
      state: this.layoutStateSignal
    };

    if (this.loaderSignal != null) {
      feature.loader = this.loaderSignal;
    }

    if (this.toastSignal != null) {
      feature.toast = this.toastSignal;
    }

    if (this.assistanceSignal != null) {
      feature.assistance = this.assistanceSignal;
    }

    return createSmzUILayoutEnvironmentProviders([feature], this.menuAuthorizationFactory);
  }
}

/** Starts a fluent {@link SmzUILayoutProvisionBuilder}; finish with `.build()`. */
export function configureSmzUILayout(): SmzUILayoutProvisionBuilder {
  return new SmzUILayoutProvisionBuilder();
}

/**
 * Registers layout feature objects and applies them on bootstrap.
 *
 * Prefer {@link configureSmzUILayout} with granular `.withSidebar()` / … for readability.
 *
 * @param resolveHasClaim Optional factory run **during app initialization** (injection context).
 */
export function provideSmzUILayout(
  initializers: () => SmzUILayoutConfigType[],
  resolveHasClaim?: () => (claims: string[]) => boolean
): EnvironmentProviders {
  const builder = configureSmzUILayout().withFeatures(initializers);

  return resolveHasClaim != null
    ? builder.withMenuAuthorization(resolveHasClaim).build()
    : builder.build();
}
