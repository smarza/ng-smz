import { Injectable, computed, signal, WritableSignal } from '@angular/core';
import { Footer } from '../layout/component/app.footer';
import { Topbar } from '../layout/component/app.topbar';
import { LayoutConfig, LayoutState } from '../layout/service/layout.service';
import { cloneMenuItemsWithClaimVisibility } from './sidebar-claims-visibility';
import type { LayoutAssistance } from '../layout/component/app.assistance';
import type { LayoutLoader } from '../layout/component/app.loader';
import type { SmzToastPosition } from '@ngx-smz/ui-kit';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export interface SmzUILayoutConfigType {
  sidebar: WritableSignal<SmzUiMenuItem[]>;
  footer: WritableSignal<Footer>;
  topbar: WritableSignal<Topbar>;
  layout: WritableSignal<LayoutConfig>;
  state: WritableSignal<LayoutState>;
  hasClaim?: (claims: string[]) => boolean;
  /** Loader montado pela casca. Sem o campo, `<app-layout>` não monta loader. */
  loader?: WritableSignal<LayoutLoader>;
  /** Toast (`<ui-toast>`) montado pela casca. Sem o campo, `<app-layout>` não monta toast. */
  toast?: WritableSignal<LayoutToast>;
  /** Assistência (botão flutuante e painel lateral) montada pela casca. Sem o campo, não há assistência. */
  assistance?: WritableSignal<LayoutAssistance>;
}

/** Toast montado pela casca (`configureSmzUILayout().withToast(...)`). */
export interface LayoutToast {
  /** Posição da pilha de mensagens. Padrão: `bottom-right`, a mesma do `smz-ui-outlet` do core. */
  position?: SmzToastPosition;
}

@Injectable({ providedIn: 'root' })
export class SmzUILayout {

  /**
   * Writable menu graph from the host (`SMZ_UI_LAYOUT_CONFIG.sidebar`). Mutations here trigger {@link sidebar}.
   */
  public sidebarWritable: WritableSignal<SmzUiMenuItem[]> = signal<SmzUiMenuItem[]>([]);

  /**
   * Menu prepared for shells such as Hephaestus: entries denied by {@link SmzUILayoutConfigType.hasClaim}
   * use `visible: false` so templates only need visibility rules.
   */
  public readonly sidebar = computed(() =>
    cloneMenuItemsWithClaimVisibility(this.sidebarWritable(), this.layoutFeature?.hasClaim)
  );

  private layoutFeature: SmzUILayoutConfigType | null = null;

  public footer = signal<Footer>({});
  public topbar = signal<Topbar>({
    showMenuToggle: true,
    showBackButton: true,
    showPageTitle: true,
    showSeparator: true,
  });
  public layout = signal<LayoutConfig>({
    preset: 'Aura',
    primary: 'orange',
    surface: null,
    darkTheme: false,
    menuMode: 'static'
  });
  public state = signal<LayoutState>({
    staticMenuDesktopInactive: false,
    overlayMenuActive: false,
    configSidebarVisible: false,
    staticMenuMobileActive: false,
    menuHoverActive: false
  });
  public setConfig(config: SmzUILayoutConfigType): void {
    const { sidebar, footer, topbar } = config || {};

    this.layoutFeature = config ?? null;

    if (sidebar) {
      this.sidebarWritable = sidebar;
    }

    if (footer) {
      this.footer = footer;
    }

    if (topbar) {
      this.topbar = topbar;
    }
  }
}