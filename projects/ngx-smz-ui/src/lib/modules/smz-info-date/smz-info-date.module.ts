import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SmzInfoDateComponent } from './smz-info-date.component';
import { SmzInfoDatePipe } from './smz-info-date.pipe';
import { SmzTooltipDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [
    SmzInfoDateComponent,
    SmzInfoDatePipe
  ],
  imports: [
    CommonModule,
    SmzTooltipDirective
  ],
  exports: [SmzInfoDateComponent]
})
export class SmzInfoDateModule { }
