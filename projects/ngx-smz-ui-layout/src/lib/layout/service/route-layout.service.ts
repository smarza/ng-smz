import { Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Peças da casca que a rota mostra:
 * - `full`: topbar, menu e rodapé (padrão);
 * - `menu-only`: só o menu;
 * - `topbar-only`: só a topbar;
 * - `none`: só o conteúdo da rota.
 *
 * Como nos layouts do core, o rodapé só aparece em `full`.
 */
export type LayoutRouteMode = 'full' | 'menu-only' | 'topbar-only' | 'none';

/**
 * Layout por rota, lido de `data.layout`:
 *
 * ```ts
 * { path: 'mapa', component: MapaPage, data: { layout: { mode: 'topbar-only', contentPadding: '0' } } }
 * ```
 *
 * O `data.layout` das rotas pai vale para as filhas; a filha sobrescreve campo a campo.
 */
export interface LayoutRouteData {
  /** Peças da casca visíveis na rota. Padrão: `full`. */
  mode?: LayoutRouteMode;
  /** Esconde o rodapé na rota. Padrão: `false`. */
  hideFooter?: boolean;
  /** `padding` CSS da área de conteúdo na rota (`'0'`, `'1rem 2rem'`). Sem o campo vale o espaçamento da casca. */
  contentPadding?: string;
  /** Classes acrescentadas à área de conteúdo (`.layout-main`) na rota. */
  contentStyleClass?: string;
}

const MODES: readonly LayoutRouteMode[] = ['full', 'menu-only', 'topbar-only', 'none'];

/**
 * Layout da rota ativa para o `<app-layout>`. Sem `data.layout` em nenhuma rota, a casca renderiza inteira.
 *
 * Fora do roteador (testes, galeria, uma tela que precisa trocar a casca sem navegar), {@link set} impõe um layout
 * no lugar do que vem da rota; `set(null)` devolve o controle à rota.
 */
@Injectable({ providedIn: 'root' })
export class RouteLayoutService {
  private readonly router = inject(Router);

  private readonly fromRoute = signal<LayoutRouteData>(this.readRoute());

  private readonly forced = signal<LayoutRouteData | null>(null);

  /** Layout em vigor, com os padrões preenchidos (`mode: 'full'`, `hideFooter: false`, `contentStyleClass: ''`). */
  public readonly layout = computed<LayoutRouteData>(() => {
    const data = this.forced() ?? this.fromRoute();

    return {
      mode: data.mode != null && MODES.includes(data.mode) ? data.mode : 'full',
      hideFooter: data.hideFooter ?? false,
      contentPadding: data.contentPadding || undefined,
      contentStyleClass: data.contentStyleClass ?? '',
    };
  });

  public readonly showTopbar = computed(() => this.layout().mode === 'full' || this.layout().mode === 'topbar-only');

  public readonly showSidebar = computed(() => this.layout().mode === 'full' || this.layout().mode === 'menu-only');

  public readonly showFooter = computed(() => this.layout().mode === 'full' && !this.layout().hideFooter);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => this.fromRoute.set(this.readRoute()));
  }

  /** Impõe um layout no lugar do `data.layout` da rota; `null` volta a ler a rota. */
  public set(layout: LayoutRouteData | null): void {
    this.forced.set(layout);
  }

  /** Junta o `data.layout` da raiz até a rota ativa mais profunda do outlet principal. */
  private readRoute(): LayoutRouteData {
    let merged: LayoutRouteData = {};
    let route: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    while (route != null) {
      const layout = route.data?.['layout'] as LayoutRouteData | undefined;
      if (layout != null && typeof layout === 'object') {
        merged = { ...merged, ...layout };
      }
      route = route.firstChild;
    }

    return merged;
  }
}
