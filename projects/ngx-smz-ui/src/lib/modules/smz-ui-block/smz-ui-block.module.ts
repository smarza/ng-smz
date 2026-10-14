import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SmzUiBlockDirective } from './smz-ui-block.directive';
import { SmzUiBlockComponent } from './smz-ui-block.component';
import { SmzBlockUiComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [CommonModule, SmzBlockUiComponent],
  exports: [SmzUiBlockDirective, SmzUiBlockComponent],
  declarations: [SmzUiBlockComponent, SmzUiBlockDirective]
})
export class NgxSmzUiBlockModule { }