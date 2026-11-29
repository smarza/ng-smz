import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, Router } from '@angular/router';
import { filter, take } from 'rxjs';

/**
 * Quem pede o loader da casca:
 * - `initial`: a casca, até a primeira navegação terminar ({@link LayoutLoaderService.startInitial});
 * - `explicit`: o app, com {@link LayoutLoaderService.show} e {@link LayoutLoaderService.hide};
 * - `global`: o carregamento global do `@ngx-smz/core` (`ApplicationSelectors.globalIsLoading`), seguido pelo
 *   `<app-loader>` ({@link LayoutLoaderService.setGlobal}).
 */
export type LayoutLoaderSource = 'initial' | 'explicit' | 'global';

/**
 * Visibilidade do loader montado pelo `<app-layout>` (`configureSmzUILayout().withLoader(...)`).
 *
 * O loader fica visível enquanto qualquer fonte o pede ({@link LayoutLoaderSource}). Cada fonte liga e desliga só a
 * si mesma: {@link hide} não esconde o loader inicial nem o do carregamento global, e o fim do carregamento global
 * não esconde um {@link show} do app.
 */
@Injectable({ providedIn: 'root' })
export class LayoutLoaderService {
  private readonly router = inject(Router);

  private readonly sources = signal<ReadonlySet<LayoutLoaderSource>>(new Set());

  private readonly timers = new Map<LayoutLoaderSource, ReturnType<typeof setTimeout>>();

  /** `true` enquanto alguma fonte pede o loader. */
  public readonly visible = computed(() => this.sources().size > 0);

  /**
   * `true` quando o loader está visível só por fontes de depois da carga inicial (carregamento global ou `show()`):
   * o `<app-loader>` usa o fundo translúcido `layout.preloader.overlay.background` sobre a página. Enquanto a carga
   * inicial está ativa vale o fundo da carga inicial (`layout.preloader.background`).
   */
  public readonly overlay = computed(() => this.visible() && !this.sources().has('initial'));

  /**
   * Mostra o loader pelo app. Com `timeout` (ms) maior que zero, o pedido do app se desfaz sozinho ao fim do prazo,
   * mesmo que ninguém chame {@link hide}.
   */
  public show(timeout?: number): void {
    this.hold('explicit', timeout);
  }

  /** Desfaz o {@link show} do app. O loader continua visível se outra fonte ainda o pede. */
  public hide(): void {
    this.release('explicit');
  }

  /**
   * Liga ou desliga a fonte do carregamento global do `@ngx-smz/core`. Quem chama é o `<app-loader>`, que lê
   * `ApplicationSelectors.globalIsLoading`; o app não precisa chamar.
   */
  public setGlobal(active: boolean): void {
    if (active) this.hold('global');
    else this.release('global');
  }

  /**
   * Loader inicial: visível até a primeira navegação terminar (com sucesso, cancelada ou com erro) ou até o prazo
   * `timeout` (ms), o que vier antes. Se o roteador já navegou quando a casca nasce, não faz nada.
   */
  public startInitial(timeout?: number): void {
    if (this.router.navigated) {
      return;
    }

    this.hold('initial', timeout);
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError),
        take(1),
      )
      .subscribe(() => this.release('initial'));
  }

  private hold(source: LayoutLoaderSource, timeout?: number): void {
    this.clearTimer(source);
    if (!this.sources().has(source)) {
      this.sources.update((current) => new Set(current).add(source));
    }

    if (timeout != null && timeout > 0) {
      this.timers.set(source, setTimeout(() => this.release(source), timeout));
    }
  }

  private release(source: LayoutLoaderSource): void {
    this.clearTimer(source);
    if (this.sources().has(source)) {
      this.sources.update((current) => {
        const next = new Set(current);
        next.delete(source);

        return next;
      });
    }
  }

  private clearTimer(source: LayoutLoaderSource): void {
    const timer = this.timers.get(source);
    if (timer != null) {
      clearTimeout(timer);
      this.timers.delete(source);
    }
  }
}
