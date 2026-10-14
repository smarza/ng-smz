import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'primeng/api';

import { SmzSideContentComponent } from './smz-side-content.component';
import { SmzDrawerComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzDrawerComponent,
    SharedModule,
  ],
  exports: [
    SmzSideContentComponent,
    SharedModule
  ],
  declarations: [
    SmzSideContentComponent,
  ],
  providers: [],
})
export class NgxSmzSideContentModule { }
