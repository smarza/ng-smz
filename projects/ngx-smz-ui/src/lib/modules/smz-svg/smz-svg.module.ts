import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RbkPipesModule } from '../rbk-utils/pipes/rbk-pipes.module';
import { SmzSvgComponent } from './smz-svg.component';
import { PopoverModule } from 'primeng/popover';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RbkPipesModule,
    PopoverModule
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
