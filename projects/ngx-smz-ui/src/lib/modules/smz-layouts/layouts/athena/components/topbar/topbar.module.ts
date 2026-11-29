import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AthenaTopbarComponent } from './topbar.component';
import { RouterModule } from '@angular/router';
import { AthenaTopbarActionsModule } from '../topbar-actions/topbar-actions.module';
import { SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [AthenaTopbarComponent],
  imports: [
    CommonModule,
    RouterModule,
    SmzDrawerComponent,
    AthenaTopbarActionsModule
  ],
  exports: [AthenaTopbarComponent]
})
export class SmzAthenaTopbarModule { }
