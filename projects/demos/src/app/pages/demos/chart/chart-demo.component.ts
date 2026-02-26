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

interface ChartLikeNode {
  type: string;
  data?: unknown;
  config?: unknown;
}

interface ResultWithModelAndCSharp {
  model?: unknown;
  cSharp?: unknown;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function hasModelShape(value: unknown): value is ResultWithModelAndCSharp {
  return isObject(value) && 'model' in value;
}

function isChartNode(value: unknown): value is ChartLikeNode {
  if (!isObject(value)) {
    return false;
  }
  const type = value['type'];
  return typeof type === 'string';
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

    if (hasModelShape(result)) {
      return this.normalizeModelResult(result);
    }

    return this.normalizeSingleChart(result);
  }

  private normalizeSingleChart(rawChartResult: unknown): NormalizedChartItem[] {
    if (!isObject(rawChartResult)) {
      return [];
    }

    const type = rawChartResult['type'];
    if (typeof type !== 'string') {
      return [];
    }

    const config = rawChartResult['config'] ?? rawChartResult['options'] ?? {};
    return [
      {
        type,
        data: rawChartResult['data'],
        config,
      },
    ];
  }

  private normalizeModelResult(resultWithModelAndCSharp: ResultWithModelAndCSharp): NormalizedChartItem[] {
    const normalizedCharts: NormalizedChartItem[] = [];
    const model = resultWithModelAndCSharp.model;
    const cSharp = resultWithModelAndCSharp.cSharp;

    if (isChartNode(model)) {
      const modelConfig = model.config ?? {};
      normalizedCharts.push({
        type: model.type,
        data: model.data,
        config: modelConfig,
      });
    }

    if (isChartNode(cSharp)) {
      const cSharpConfig = cSharp.config ?? {};
      normalizedCharts.push({
        type: cSharp.type,
        data: cSharp.data,
        config: cSharpConfig,
      });
    }

    return normalizedCharts;
  }
}
