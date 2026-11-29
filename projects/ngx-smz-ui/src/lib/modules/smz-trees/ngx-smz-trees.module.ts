import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClickStopPropagationModule } from '../../common/stop-click-propagation/click-stop-propagation.module';
import { NgxSmzDataInfoModule } from '../smz-data-info/smz-data-info.module';
import { SmzTreeComponent } from './features/tree/tree.component';
import { NgxSmzMenuModule } from '../smz-menu/smz-menu.module';
import { SmzDataTransformTreePipe } from './pipes/data-transform-tree.pipe';
import { SmzButtonComponent, SmzIconFieldComponent, SmzInputIconComponent, SmzInputTextDirective, SmzMenuListComponent, SmzSkeletonComponent, SmzTemplateDirective, SmzTooltipDirective, SmzUiTreeComponent } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [
    SmzTreeComponent,
    SmzDataTransformTreePipe
  ],
  imports: [
    CommonModule,
    SmzTemplateDirective,
    SmzButtonComponent,
    FormsModule,
    ClickStopPropagationModule,
    NgxSmzDataInfoModule,
    SmzTooltipDirective,
    SmzMenuListComponent,
    SmzUiTreeComponent,
    SmzTooltipDirective,
    SmzInputTextDirective,
    SmzSkeletonComponent,
    NgxSmzMenuModule,
    SmzMenuListComponent,
    SmzIconFieldComponent,
    SmzInputIconComponent
  ],
  exports: [
    SmzTreeComponent,
    SmzTemplateDirective
  ],
})
export class NgxSmzTreesModule { }
