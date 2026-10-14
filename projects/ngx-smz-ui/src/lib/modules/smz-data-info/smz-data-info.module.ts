import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'primeng/api';
import { SmzDataInfoComponent } from './smz-data-info.component';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    SharedModule
  ],
  exports: [
    SmzDataInfoComponent,
    SharedModule
  ],
  declarations: [
    SmzDataInfoComponent,
  ],
  providers: [],
})
export class NgxSmzDataInfoModule { }
