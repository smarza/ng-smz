import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AthenaFooterComponent } from './footer.component';
import { SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [AthenaFooterComponent],
  imports: [
    CommonModule,
    SmzDrawerComponent,
  ],
  exports: [AthenaFooterComponent]
})
export class SmzAthenaFooterModule { }
