import { Component, ElementRef, computed, inject } from '@angular/core';
import { SmzThemeEditorLauncher } from '@ngx-smz/core';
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
        [style.--smz-layout-sidebar-slim-width]="layoutService.layoutConfig().sidebarSlimWidth"
        [style.max-width]="dockedMaxWidth()">
        <app-menu></app-menu>
    </div>`
})
export class AppSidebar {
  protected readonly layoutService = inject(LayoutService);

  private readonly themeEditor = inject(SmzThemeEditorLauncher);
  /**
   * Limit of the panel while the theme editor is docked to the side: the viewport minus the editor. It only changes
   * the horizontal menu, a fixed bar as wide as the viewport; the other modes are narrower than the limit.
   */
  protected readonly dockedMaxWidth = computed(() => {
    const inset = this.themeEditor.dockedInset();

    return inset > 0 ? `calc(100% - ${inset}px)` : null;
  });

  constructor(public el: ElementRef) {}
}
