import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgCloneModule, NgxSmzDataPipesModule, NgxSmzFormsModule, NgxSmzTablesModule } from '@ngx-smz/core';
import { ResultsTableComponent } from './results-table.component';
import { SmzButtonComponent, SmzTabComponent, SmzTabListComponent, SmzTabPanelComponent, SmzTabPanelsComponent, SmzTabsComponent } from '@ngx-smz/ui-kit';

@NgModule({
  imports: [
    CommonModule,
    SmzButtonComponent,
    NgxSmzFormsModule,
    NgxSmzTablesModule,
    NgCloneModule,
    SmzTabsComponent, SmzTabListComponent, SmzTabComponent, SmzTabPanelsComponent, SmzTabPanelComponent,
    NgxSmzDataPipesModule,
  ],
  exports: [ResultsTableComponent],
  declarations: [ResultsTableComponent],
  providers: [],
})
export class ResultsTableModule { }