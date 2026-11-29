import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SmzSideContentComponent } from './smz-side-content.component';
import { SmzDrawerComponent, SmzTemplateDirective } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzDrawerComponent,
    SmzTemplateDirective,
  ],
  exports: [
    SmzSideContentComponent,
    SmzTemplateDirective
  ],
  declarations: [
    SmzSideContentComponent,
  ],
  providers: [],
})
export class NgxSmzSideContentModule { }
