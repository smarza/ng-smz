import { Component, ElementRef, inject } from '@angular/core';
import { AppMenu } from './app.menu';
import { LayoutService } from '../service/layout.service';

/**
 * Painel do menu. As classes `layout-sidebar-horizontal` e `layout-sidebar-slim` acompanham `menuMode` e só mudam o
 * desenho acima do ponto de quebra do menu (`_menu.scss`); abaixo dele o painel é sempre a gaveta. As larguras da
 * configuração (`sidebarWidth`, `sidebarSlimWidth`) sobrescrevem aqui os tokens `layout.sidebar.width` e
 * `layout.sidebar.slim.width`.
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [AppMenu],
  template: ` <div class="layout-sidebar"
        [class.layout-sidebar-horizontal]="layoutService.layoutConfig().menuMode === 'horizontal'"
        [class.layout-sidebar-slim]="layoutService.layoutConfig().menuMode === 'slim'"
        [style.--smz-layout-sidebar-width]="layoutService.layoutConfig().sidebarWidth"
        [style.--smz-layout-sidebar-slim-width]="layoutService.layoutConfig().sidebarSlimWidth">
        <app-menu></app-menu>
    </div>`
})
export class AppSidebar {
  protected readonly layoutService = inject(LayoutService);

  constructor(public el: ElementRef) {}
}
