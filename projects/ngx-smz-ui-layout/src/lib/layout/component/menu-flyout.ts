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

/** Folga, em pixels, entre um painel flutuante empurrado para dentro da viewport e a borda dela. */
export const MENU_FLYOUT_VIEWPORT_MARGIN = 8;

/** Área visível da página (sem as barras de rolagem), em coordenadas da viewport. */
export function menuFlyoutViewport(): { left: number; top: number; right: number; bottom: number } {
  const root = document.documentElement;

  return { left: 0, top: 0, right: root.clientWidth, bottom: root.clientHeight };
}

/**
 * Início de um painel de tamanho `size` aberto junto de um gatilho que vai de `start` a `end` (mesmo eixo), contido
 * entre `min` e `max`:
 * 1. alinhado ao início do gatilho, se couber (a posição de sempre);
 * 2. senão, alinhado ao fim do gatilho (o painel cresce para o outro lado), se couber;
 * 3. senão, empurrado para dentro da área, com a folga `MENU_FLYOUT_VIEWPORT_MARGIN`; maior que a área, fica no início.
 */
export function containFlyout(start: number, end: number, size: number, min: number, max: number): number {
  if (start >= min && start + size <= max) {
    return start;
  }

  const reversed = end - size;
  if (reversed >= min && end <= max) {
    return reversed;
  }

  return Math.max(min + MENU_FLYOUT_VIEWPORT_MARGIN, Math.min(reversed, max - MENU_FLYOUT_VIEWPORT_MARGIN - size));
}

/**
 * Canal de um `app-menu` para os painéis flutuantes dos seus itens: fechar (clique fora, navegação, item final) e
 * reposicionar (rolagem da barra do menu horizontal, redimensionamento da janela).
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
