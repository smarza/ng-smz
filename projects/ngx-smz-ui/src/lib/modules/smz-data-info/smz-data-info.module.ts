import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SmzDataInfoComponent } from './smz-data-info.component';
import { SmzButtonComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    SmzTemplateDirective
  ],
  exports: [
    SmzDataInfoComponent,
    SmzTemplateDirective
  ],
  declarations: [
    SmzDataInfoComponent,
  ],
  providers: [],
})
export class NgxSmzDataInfoModule { }
