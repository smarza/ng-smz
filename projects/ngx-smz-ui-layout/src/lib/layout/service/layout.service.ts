import { Injectable, effect, signal, computed, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { SMZ_UI_LAYOUT_CONFIG } from '../../config/provide';

export interface LayoutConfig
{
  preset?: string;
  primary?: string;
  surface?: string | undefined | null;
  darkTheme?: boolean;
  /**
   * Modo do menu: `static` (padrão, sidebar fixa), `overlay` (sidebar sobre o conteúdo), `horizontal` (barra abaixo
   * da topbar, com os grupos abrindo em painel) ou `slim` (sidebar estreita só com ícones; rótulo e submenu aparecem
   * ao lado do item). Abaixo do ponto de quebra do menu (992px) todos os modos viram a gaveta.
   */
  menuMode?: string;
  /** Largura da sidebar (`16rem`, `280px`…). Sem valor, vale o token `layout.sidebar.width` do tema. */
  sidebarWidth?: string;
  /** Largura da sidebar no menu `slim`. Sem valor, vale o token `layout.sidebar.slim.width` do tema. */
  sidebarSlimWidth?: string;
  /** When false, the sidebar is not rendered and main content uses full width. Defaults to true. */
  showSidebar?: boolean;
}

export interface LayoutState
{
  staticMenuDesktopInactive?: boolean;
  overlayMenuActive?: boolean;
  configSidebarVisible?: boolean;
  staticMenuMobileActive?: boolean;
  menuHoverActive?: boolean;
}

interface MenuChangeEvent
{
  key: string;
  routeEvent?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  private readonly config = inject(SMZ_UI_LAYOUT_CONFIG);

  public layoutConfig = this.config.layout;

  public layoutState = this.config.state;

  private configUpdate = new Subject<LayoutConfig>();

  private overlayOpen = new Subject<null>();

  private menuSource = new Subject<MenuChangeEvent>();

  private resetSource = new Subject();

  public menuSource$ = this.menuSource.asObservable();

  public resetSource$ = this.resetSource.asObservable();

  public configUpdate$ = this.configUpdate.asObservable();

  public overlayOpen$ = this.overlayOpen.asObservable();

  public theme = computed(() => (this.layoutConfig()?.darkTheme ? 'light' : 'dark'));

  public isSidebarActive = computed(() => this.layoutState().overlayMenuActive || this.layoutState().staticMenuMobileActive);

  public isDarkTheme = computed(() => this.layoutConfig().darkTheme);

  public getPrimary = computed(() => this.layoutConfig().primary);

  public getSurface = computed(() => this.layoutConfig().surface);

  public isOverlay = computed(() => this.layoutConfig().menuMode === 'overlay');

  public transitionComplete = signal<boolean>(false);

  /** Falso até o primeiro valor do signal de `withLayout`, que é aplicado sem transição. */
  private initialized = false;

  constructor() {
    effect(() => {
      const config = this.layoutConfig();
      if (config) {
        this.onConfigUpdate();
      }
    });

    effect(() => {
      const config = this.layoutConfig();
      if (!config) return;

      if (!this.initialized) {
        this.initialized = true;
        // Valor inicial do signal de `withLayout` (por exemplo `darkTheme: true` restaurado do storage): aplica o modo
        // escuro sem transição, com as mesmas classes do alternador da topbar. Sem `darkTheme`, o documento fica como
        // está: o modo claro inicial pode vir de outro dono (o `SmzThemeService` do kit ou o `index.html` do app).
        if (config.darkTheme === true) this.toggleDarkMode(config);
        return;
      }

      this.handleDarkModeTransition(config);
    });
  }

  private handleDarkModeTransition(config: LayoutConfig): void {
    if (typeof document.startViewTransition === 'function') {
      this.startViewTransition(config);
    }
    else {
      this.toggleDarkMode(config);
      this.onTransitionEnd();
    }
  }

  private startViewTransition(config: LayoutConfig): void {
    const transition = document.startViewTransition(() => {
      this.toggleDarkMode(config);
    });

    transition.ready
      .then(() => {
        this.onTransitionEnd();
      })
      .catch(() => { });
  }

  public toggleDarkMode(config?: LayoutConfig): void {
    const effectiveConfig = config || this.layoutConfig();
    if (effectiveConfig.darkTheme) {
      document.documentElement.classList.add('app-dark');
    }
    else {
      document.documentElement.classList.remove('app-dark');
    }
  }

  private onTransitionEnd(): void {
    this.transitionComplete.set(true);
    setTimeout(() => {
      this.transitionComplete.set(false);
    });
  }

  public onMenuToggle(): void {
    if (this.isOverlay()) {
      this.layoutState.update((prev) => ({ ...prev, overlayMenuActive: !this.layoutState().overlayMenuActive }));

      if (this.layoutState().overlayMenuActive) {
        this.overlayOpen.next(null);
      }
    }

    if (this.isDesktop()) {
      this.layoutState.update((prev) => ({ ...prev, staticMenuDesktopInactive: !this.layoutState().staticMenuDesktopInactive }));
    }
    else {
      this.layoutState.update((prev) => ({ ...prev, staticMenuMobileActive: !this.layoutState().staticMenuMobileActive }));

      if (this.layoutState().staticMenuMobileActive) {
        this.overlayOpen.next(null);
      }
    }
  }

  public isDesktop(): boolean {
    return window.innerWidth > 991;
  }

  public isMobile(): boolean {
    return !this.isDesktop();
  }

  public onConfigUpdate(): void {
    this.configUpdate.next(this.layoutConfig());
  }

  public onMenuStateChange(event: MenuChangeEvent): void {
    this.menuSource.next(event);
  }

  public reset(): void {
    this.resetSource.next(true);
  }
}
