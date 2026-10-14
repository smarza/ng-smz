import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'primeng/api';
import { SmzMenuComponent } from './smz-menu.component';
import { SmzMenuPipe } from './pipes/smz-menu.pipe';
import { SmzMenuModule } from './components/menu';
import { SmzFlattenMenuPipe } from './pipes/smz-flatten-menu.pipe';
import { SmzMenuItemActionsDirective } from './directives/menu-item-actions.directive';
import { SmzButtonComponent, SmzTooltipDirective } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    SharedModule,
    SmzMenuModule,
    SmzTooltipDirective
  ],
  exports: [
    SmzMenuComponent,
    SharedModule,
    SmzMenuItemActionsDirective,
    SmzFlattenMenuPipe
  ],
  declarations: [
    SmzMenuComponent,
    SmzMenuPipe,
    SmzFlattenMenuPipe,
    SmzMenuItemActionsDirective
  ],
  providers: [],
})
export class NgxSmzMenuModule { }
