import { Component, ElementRef, inject } from '@angular/core';

import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { SmzUILayout } from '../../config/config';
import { LayoutService } from '../service/layout.service';
import { MenuFlyoutController, menuDesktopViewport, menuFlyoutLevel } from './menu-flyout';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [AppMenuitem, RouterModule],
  providers: [MenuFlyoutController],
  // A janela redimensionada muda a viewport em que os painéis flutuantes ficam contidos.
  host: { '(document:click)': 'closeFlyoutsFromOutside($event)', '(window:resize)': 'flyouts.repositionAll()' },
  template: `<ul class="layout-menu" (scroll)="flyouts.repositionAll()">
    @for (item of model(); track item; let i = $index) {
      @if (!item.separator && item.visible !== false) {
        <li app-menuitem [item]="item" [index]="i" [root]="true"></li>
      }
      @if (item.separator) {
        <li class="menu-separator"></li>
      }
    }
  </ul>`
})
export class AppMenu {
  protected readonly model = inject(SmzUILayout).sidebar;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly layoutService = inject(LayoutService);
  protected readonly flyouts = inject(MenuFlyoutController);
  private readonly desktop = menuDesktopViewport();

  /** Menu horizontal e slim: um clique fora do menu fecha os painéis flutuantes abertos por clique. */
  protected closeFlyoutsFromOutside(event: Event): void {
    if (menuFlyoutLevel(this.layoutService.layoutConfig().menuMode, this.desktop()) < 0) {
      return;
    }

    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.flyouts.closeAll();
    }
  }
}
