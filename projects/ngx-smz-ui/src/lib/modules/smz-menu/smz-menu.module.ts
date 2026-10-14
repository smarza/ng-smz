import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SmzMenuComponent } from './smz-menu.component';
import { SmzMenuPipe } from './pipes/smz-menu.pipe';
import { SmzFlattenMenuPipe } from './pipes/smz-flatten-menu.pipe';
import { SmzMenuItemActionsDirective } from './directives/menu-item-actions.directive';
import { SmzButtonComponent, SmzMenuListComponent, SmzTemplateDirective, SmzTooltipDirective } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    SmzTemplateDirective,
    SmzMenuListComponent,
    SmzTooltipDirective
  ],
  exports: [
    SmzMenuComponent,
    SmzTemplateDirective,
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
