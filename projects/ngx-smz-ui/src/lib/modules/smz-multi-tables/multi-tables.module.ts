import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgVarModule } from '../../common/directives/ng-var/ng-var.module';
import { NgxSmzTablesModule } from '../smz-tables/ngx-smz-tables.module';
import { SmzMultiTablesComponent } from './multi-tables.component';
import { SafeContentPipeModule } from '../../common/pipes/safe-html.pipe';
import { SmzTabComponent, SmzTabListComponent, SmzTabPanelComponent, SmzTabPanelsComponent, SmzTabsComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzTabsComponent, SmzTabListComponent, SmzTabComponent, SmzTabPanelsComponent, SmzTabPanelComponent ,
    NgVarModule,
    NgxSmzTablesModule,
    SafeContentPipeModule
  ],
  exports: [SmzMultiTablesComponent],
  declarations: [SmzMultiTablesComponent],
  providers: [],
})
export class NgxSmzMultiTablesModule { }
