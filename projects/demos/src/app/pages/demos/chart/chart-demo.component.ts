import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { SmzChartModule } from '@ngx-smz/core';
import { CHART_USE_CASES, ChartUseCase } from './chart-use-cases';
import { DemoCodeBlockComponent } from '../../../components/demo-code-block/demo-code-block.component';
import { DemosTocService } from '../../../layout/demos-toc.service';

interface NormalizedChartItem {
  type: string;
  data: unknown;
  config: unknown;
}

@Component({
  selector: 'app-chart-demo',
  standalone: true,
  imports: [SmzChartModule, DemoCodeBlockComponent],
  templateUrl: './chart-demo.component.html',
  styleUrl: './chart-demo.component.scss',
})
export class ChartDemoComponent implements OnInit {
  public readonly useCases = CHART_USE_CASES;

  private readonly tableOfContentsService = inject(DemosTocService);
  private readonly destroyRef = inject(DestroyRef);

  /** Cache: resultado de cada getConfig() chamado uma única vez (como no overview ao selecionar o nó). */
  private cachedChartItemsByUseCaseId = new Map<string, NormalizedChartItem[]>();

  public ngOnInit(): void {
    this.useCases.forEach((useCase) => {
      const normalizedCharts = this.normalizeResult(useCase.getConfig());
      this.cachedChartItemsByUseCaseId.set(useCase.id, normalizedCharts);
    });

    const tableOfContentsItems = this.useCases.map((useCase) => ({
      id: useCase.id,
      label: useCase.title,
    }));
    this.tableOfContentsService.setItems(tableOfContentsItems);

    this.destroyRef.onDestroy(() => this.tableOfContentsService.clear());
  }

  public getChartsForUseCase(useCase: ChartUseCase): NormalizedChartItem[] {
    return this.cachedChartItemsByUseCaseId.get(useCase.id) ?? [];
  }

  private normalizeResult(result: unknown): NormalizedChartItem[] {
    if (result == null) {
      return [];
    }

    const hasModelShape = typeof result === 'object' && 'model' in result;

    if (!hasModelShape) {
      return this.normalizeSingleChart(result);
    }

    return this.normalizeModelResult(result as { model?: unknown, cSharp?: unknown });
  }

  private normalizeSingleChart(rawChartResult: unknown): NormalizedChartItem[] {
    const raw = rawChartResult as Record<string, unknown>;
    const hasType = raw?.type != null;

    if (!hasType) {
      return [];
    }

    const config = raw.config ?? raw.options ?? {};
    return [
      {
        type: raw.type as string,
        data: raw.data,
        config,
      },
    ];
  }

  private normalizeModelResult(resultWithModelAndCSharp: {
    model?: unknown,
    cSharp?: unknown
  }): NormalizedChartItem[] {
    const normalizedCharts: NormalizedChartItem[] = [];

    if (resultWithModelAndCSharp.model?.type) {
      const modelConfig = resultWithModelAndCSharp.model.config ?? {};
      normalizedCharts.push({
        type: resultWithModelAndCSharp.model.type,
        data: resultWithModelAndCSharp.model.data,
        config: modelConfig,
      });
    }

    if (resultWithModelAndCSharp.cSharp?.type) {
      const cSharpConfig = resultWithModelAndCSharp.cSharp.config ?? {};
      normalizedCharts.push({
        type: resultWithModelAndCSharp.cSharp.type,
        data: resultWithModelAndCSharp.cSharp.data,
        config: cSharpConfig,
      });
    }

    return normalizedCharts;
  }
}
