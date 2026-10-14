import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ClickStopPropagationModule } from '../../common/stop-click-propagation/click-stop-propagation.module';
import { NgxSmzDataInfoModule } from '../smz-data-info/smz-data-info.module';
import { SmzTreeComponent } from './features/tree/tree.component';
import { TreeModule } from 'primeng/tree';
import { ContextMenuModule } from 'primeng/contextmenu';
import { SharedModule } from 'primeng/api';
import { NgxSmzMenuModule } from '../smz-menu/smz-menu.module';
import { SmzDataTransformTreePipe } from './pipes/data-transform-tree.pipe';
import { MenuModule } from 'primeng/menu';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SmzButtonComponent, SmzInputTextDirective, SmzSkeletonComponent, SmzTooltipDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [
    SmzTreeComponent,
    SmzDataTransformTreePipe
  ],
  imports: [
    CommonModule,
    SharedModule,
    TableModule,
    SmzButtonComponent,
    FormsModule,
    ClickStopPropagationModule,
    NgxSmzDataInfoModule,
    SmzTooltipDirective,
    ContextMenuModule,
    TreeModule,
    SmzTooltipDirective,
    SmzInputTextDirective,
    SmzSkeletonComponent,
    NgxSmzMenuModule,
    MenuModule,
    IconFieldModule,
    InputIconModule
  ],
  exports: [
    SmzTreeComponent,
    SharedModule
  ],
})
export class NgxSmzTreesModule { }
