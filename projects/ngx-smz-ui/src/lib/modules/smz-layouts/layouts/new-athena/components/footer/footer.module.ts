import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NewAthenaFooterComponent } from './footer.component';
import { SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [NewAthenaFooterComponent],
  imports: [
    CommonModule,
    SmzDrawerComponent,
  ],
  exports: [NewAthenaFooterComponent]
})
export class SmzAthenaFooterModule { }
