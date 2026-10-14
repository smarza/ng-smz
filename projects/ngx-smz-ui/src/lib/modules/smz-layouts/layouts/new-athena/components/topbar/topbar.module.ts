import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NewAthenaTopbarComponent } from './topbar.component';
import { RouterModule } from '@angular/router';
import { AthenaTopbarActionsModule } from '../topbar-actions/topbar-actions.module';
import { SmzResponsiveComponent } from '../../../../../smz-responsive/smz-responsive.component';
import { SmzDrawerComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [NewAthenaTopbarComponent],
  imports: [
    CommonModule,
    RouterModule,
    SmzDrawerComponent,
    AthenaTopbarActionsModule,
    SmzTemplateDirective,
    SmzResponsiveComponent
  ],
  exports: [NewAthenaTopbarComponent]
})
export class SmzAthenaTopbarModule { }
