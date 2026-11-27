import { Injectable, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, Router } from '@angular/router';
import { filter, take } from 'rxjs';

/**
 * Visibilidade do loader montado pelo `<app-layout>` (`configureSmzUILayout().withLoader(...)`).
 *
 * A casca chama {@link startInitial} ao nascer: o loader fica visível até a primeira navegação terminar. Depois
 * disso o app pode usar {@link show} e {@link hide} em cargas longas.
 */
@Injectable({ providedIn: 'root' })
export class LayoutLoaderService {
  private readonly router = inject(Router);

  private readonly state = signal(false);

  private timer: ReturnType<typeof setTimeout> | null = null;

  public readonly visible = this.state.asReadonly();

  /**
   * Mostra o loader. Com `timeout` (ms) maior que zero, ele se esconde sozinho ao fim do prazo, mesmo que ninguém
   * chame {@link hide}.
   */
  public show(timeout?: number): void {
    this.clearTimer();
    this.state.set(true);

    if (timeout != null && timeout > 0) {
      this.timer = setTimeout(() => this.hide(), timeout);
    }
  }

  public hide(): void {
    this.clearTimer();
    this.state.set(false);
  }

  /**
   * Loader inicial: visível até a primeira navegação terminar (com sucesso, cancelada ou com erro). Se o roteador
   * já navegou quando a casca nasce, não faz nada.
   */
  public startInitial(timeout?: number): void {
    if (this.router.navigated) {
      return;
    }

    this.show(timeout);
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError),
        take(1),
      )
      .subscribe(() => this.hide());
  }

  private clearTimer(): void {
    if (this.timer != null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
