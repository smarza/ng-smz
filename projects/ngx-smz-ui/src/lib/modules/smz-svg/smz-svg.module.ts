import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RbkPipesModule } from '../rbk-utils/pipes/rbk-pipes.module';
import { SmzSvgComponent } from './smz-svg.component';
import { SmzPopoverComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RbkPipesModule,
    SmzPopoverComponent
  ],
  exports: [
    SmzSvgComponent
  ],
  declarations: [
    SmzSvgComponent,
  ],
  providers: [],
})
export class SmzSvgModule { }
