import { Injectable, Signal, signal } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * Largura a partir da qual o menu deixa de ser gaveta. É o mesmo ponto de quebra, literal, das media queries de
 * `resources/layout/_responsive.scss` e `_menu.scss`: mudá-lo exige trocar os três lugares.
 */
const DESKTOP_QUERY = '(min-width: 992px)';

let desktopViewport: Signal<boolean> | null = null;

/** Sinal compartilhado: `true` enquanto a viewport está acima do ponto de quebra do menu. */
export function menuDesktopViewport(): Signal<boolean> {
  if (desktopViewport == null) {
    const query = window.matchMedia(DESKTOP_QUERY);
    const state = signal(query.matches);
    query.addEventListener('change', (event) => state.set(event.matches));
    desktopViewport = state.asReadonly();
  }

  return desktopViewport;
}

/**
 * Nível do menu cujos filhos abrem em painel flutuante, em vez de expandir no lugar:
 * `0` (os grupos da raiz) no menu horizontal, `1` (os itens de cada grupo) no menu slim e `-1` quando não há painel
 * flutuante (menu `static` ou `overlay`, ou qualquer modo abaixo do ponto de quebra, em que o menu vira gaveta).
 */
export function menuFlyoutLevel(menuMode: string | undefined, desktop: boolean): number {
  if (!desktop) {
    return -1;
  }

  if (menuMode === 'horizontal') {
    return 0;
  }

  return menuMode === 'slim' ? 1 : -1;
}

/**
 * Canal de um `app-menu` para os painéis flutuantes dos seus itens: fechar (clique fora, navegação, item final) e
 * reposicionar (rolagem da barra do menu horizontal).
 */
@Injectable()
export class MenuFlyoutController {
  private readonly closeSource = new Subject<void>();

  private readonly repositionSource = new Subject<void>();

  public readonly close$ = this.closeSource.asObservable();

  public readonly reposition$ = this.repositionSource.asObservable();

  public closeAll(): void {
    this.closeSource.next();
  }

  public repositionAll(): void {
    this.repositionSource.next();
  }
}
