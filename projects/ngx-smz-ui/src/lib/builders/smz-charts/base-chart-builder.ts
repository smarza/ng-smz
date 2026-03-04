import { Chart } from 'chart.js';
import { SmzChart } from '../../modules/smz-charts/models/chart';
import { ChartType } from './models/chart-type';
import { LegendBuilder } from './secondary/legend-builder';
import { TitleBuilder } from './secondary/title-builder';
import { TooltipBuilder } from './secondary/tooltip-builder';

function NewChart(): Chart {
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  if (canvas === null) {
    throw new Error('Chart.js requires a canvas element. Ensure the code runs in a browser context.');
  }
  return new Chart(canvas, { type: 'bar', data: { datasets: [] }, options: {} });
}

const CHART_TYPE_MAP: Record<ChartType, string> = {
  [ChartType.Empty]: 'bar',
  [ChartType.Line]: 'line',
  [ChartType.Bar]: 'bar',
  [ChartType.Radar]: 'radar',
  [ChartType.Doughnut]: 'doughnut',
  [ChartType.PolarArea]: 'polarArea',
  [ChartType.Bubble]: 'bubble',
  [ChartType.Pie]: 'pie',
  [ChartType.StackedBar]: 'bar',
  [ChartType.Mixed]: 'bar',
  [ChartType.HorizontalBar]: 'bar',
};

export class BaseChartBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {
  protected that: TFactory;
  public chartInstance: Chart = NewChart();

  constructor(protected originalData: TData[]) {
  }

  public getOriginalData(): TData[] {
    return this.originalData;
  }

  public ofType(type: ChartType): TFactory {
    const chartType = CHART_TYPE_MAP[type] ?? 'bar';
    const cfg = this.chartInstance.config as { type?: string; data?: unknown; options?: unknown };
    if (cfg) {
      cfg.type = chartType;
    }
    return this.that;
  }

  public withTitle(title: string): TitleBuilder<TFactory, TData> {
    return new TitleBuilder(this.that, title);
  }

  public withTooltips(): TooltipBuilder<TFactory, TData> {
    return new TooltipBuilder(this.that);
  }

  public withLegend(): LegendBuilder<TFactory, TData> {
    return new LegendBuilder(this.that);
  }

  public padding(leftParam: number, rightParam: number, topParam: number, bottomParam: number): TFactory {
    void leftParam;
    void rightParam;
    void topParam;
    void bottomParam;
    return this.that;
  }

  public aspectRatio(ratioParam: number): TFactory {
    void ratioParam;
    return this.that;
  }

  public allowEmpty(): TFactory {
    return this.that;
  }

  public responsive(): TFactory {
    return this.that;
  }

  public build(debugParam: boolean = false): SmzChart {
    void debugParam;
    const cfg = this.chartInstance?.config as { type?: string; data?: unknown; options?: unknown } | undefined | null;
    if (cfg === null || cfg === undefined) {
      return { type: null, config: null, data: null };
    }
    /* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- SmzChart.config is any */
    const configValue: SmzChart['config'] = (cfg.options !== null && cfg.options !== undefined
      ? cfg.options as SmzChart['config']
      : {});
    return {
      type: (cfg.type as SmzChart['type']) ?? null,
      data: cfg.data ?? null,
      /* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- SmzChart.config is any */
      config: configValue,
    };
  }

}