import { Component, inject } from '@angular/core';

import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';
import { SmzUILayout } from '../../config/config';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [AppMenuitem, RouterModule],
  template: `<ul class="layout-menu">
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
}
