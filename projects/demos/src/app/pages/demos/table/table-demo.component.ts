import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NgxSmzTablesModule, PrimeConfigService, SmzTableState } from '@ngx-smz/core';
import { TABLE_USE_CASES, TableUseCase, tableRowClickDemoFeedback, tableSelectionClearHandle } from './table-use-cases';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DemosTocService } from '../../../layout/demos-toc.service';

interface CachedTableUseCase {
  useCase: TableUseCase;
  state: SmzTableState;
  data: unknown[];
}

@Component({
  selector: 'app-table-demo',
  standalone: true,
  imports: [NgxSmzTablesModule, DemoCodeBlockComponent, DatePipe],
  templateUrl: './table-demo.component.html',
  styleUrl: './table-demo.component.scss',
})
export class TableDemoComponent implements OnInit {
  public cachedUseCases: CachedTableUseCase[] = [];
  public readonly rowClickDemoFeedback = tableRowClickDemoFeedback;
  public readonly selectionClearHandle = tableSelectionClearHandle;

  private readonly tableOfContentsService = inject(DemosTocService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly primeConfigService = inject(PrimeConfigService);

  public ngOnInit(): void {
    this.primeConfigService.init();
    this.rowClickDemoFeedback.set(null);

    this.cachedUseCases = TABLE_USE_CASES.map((useCase) => ({
      useCase,
      state: useCase.getConfig(),
      data: useCase.getData(),
    }));

    const tableOfContentsItems = TABLE_USE_CASES.map((useCase) => ({
      id: useCase.id,
      label: useCase.title,
    }));
    this.tableOfContentsService.setItems(tableOfContentsItems);

    this.destroyRef.onDestroy(() => {
      this.rowClickDemoFeedback.set(null);
      this.tableOfContentsService.clear();
    });
  }
}
