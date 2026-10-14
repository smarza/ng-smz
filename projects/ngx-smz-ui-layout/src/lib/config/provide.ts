import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders, provideAppInitializer, WritableSignal } from '@angular/core';
import { SmzUILayout, SmzUILayoutConfigType } from './config';
import type { Footer } from '../layout/component/app.footer';
import type { Topbar } from '../layout/component/app.topbar';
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

  public withFooter(footer: WritableSignal<Footer>): this {
    this.assertNotUsingFeaturesFactory('withFooter');
    this.footerSignal = footer;

    return this;
  }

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

    const feature: SmzUILayoutConfigType = {
      sidebar: this.sidebarSignal!,
      footer: this.footerSignal!,
      topbar: this.topbarSignal!,
      layout: this.layoutSignal!,
      state: this.layoutStateSignal!
    };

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
export function provideSmzUILayout(initializers: () => SmzUILayoutConfigType[]): EnvironmentProviders;
export function provideSmzUILayout(
  initializers: () => SmzUILayoutConfigType[],
  resolveHasClaim: () => (claims: string[]) => boolean
): EnvironmentProviders;
export function provideSmzUILayout(
  initializers: () => SmzUILayoutConfigType[],
  resolveHasClaim?: () => (claims: string[]) => boolean
): EnvironmentProviders {
  const builder = configureSmzUILayout().withFeatures(initializers);

  return resolveHasClaim != null
    ? builder.withMenuAuthorization(resolveHasClaim).build()
    : builder.build();
}
