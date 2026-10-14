import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HephaestusFooterComponent } from './footer.component';
import { SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [HephaestusFooterComponent],
  imports: [
    CommonModule,
    SmzDrawerComponent,
  ],
  exports: [HephaestusFooterComponent]
})
export class SmzDiamontFooterModule { }
