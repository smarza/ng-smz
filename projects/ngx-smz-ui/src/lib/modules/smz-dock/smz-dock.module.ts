import { NgModule } from '@angular/core';

import { SmzDockComponent } from './features/dock/smz-dock.component';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule
  ],
  exports: [SmzDockComponent],
  declarations: [SmzDockComponent],
  providers: [],
})
export class NgxSmzDockModule { }
