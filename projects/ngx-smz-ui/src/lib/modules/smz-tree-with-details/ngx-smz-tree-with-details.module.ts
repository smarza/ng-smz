import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { NgxSmzMenuModule } from '../smz-menu/smz-menu.module';
import { SmzTreeWithDetailsComponent } from './features/tree-with-details/tree-with-details.component';
import { NgxSmzTreesModule } from '../smz-trees/ngx-smz-trees.module';
import { NgCloneModule } from '../../common/directives/ng-clone/ng-clone.module';
import { NgxSmzUiBlockModule } from '../smz-ui-block/smz-ui-block.module';
import { TreeItemsPipe } from './pipes/tree-items.pipe';
import { NgVarModule } from '../../common/directives/ng-var/ng-var.module';
import { SmzButtonComponent, SmzTooltipDirective } from '@ngx-smz/ui-kit';

@NgModule({
  declarations: [
    SmzTreeWithDetailsComponent,
    TreeItemsPipe
  ],
  imports: [
    CommonModule,
    SharedModule,
    SmzButtonComponent,
    FormsModule,
    SmzTooltipDirective,
    NgxSmzMenuModule,
    NgxSmzTreesModule,
    NgCloneModule,
    NgxSmzUiBlockModule,
    NgVarModule
  ],
  exports: [
    SmzTreeWithDetailsComponent,
    SharedModule
  ],
})
export class NgxSmzTreeWithDetailsModule { }
