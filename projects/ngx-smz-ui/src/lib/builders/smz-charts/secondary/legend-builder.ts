import { LayoutPosition } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';

interface ChartOptionsWithLegend {
  plugins?: { legend?: { display?: boolean; position?: LayoutPosition } };
}

export class LegendBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(private builderRef: TFactory) {
    const opts = (this.builderRef.chartInstance?.config?.options ?? {}) as ChartOptionsWithLegend;
    if (opts.plugins === null || opts.plugins === undefined) {
      (opts as { plugins?: Record<string, unknown> }).plugins = {};
    }
    if (opts.plugins.legend === null || opts.plugins.legend === undefined) {
      opts.plugins.legend = {};
    }
    opts.plugins.legend.display = true;
  }

  public align(alignParam: 'start' | 'center' | 'end'): LegendBuilder<TFactory, TData> {
    void alignParam;
    return this;
  }

  public at(position: LayoutPosition): LegendBuilder<TFactory, TData> {
    const opts = (this.builderRef.chartInstance?.config?.options ?? {}) as ChartOptionsWithLegend;
    if (opts.plugins?.legend) {
      opts.plugins.legend.position = position;
    }
    return this;
  }

  public title(titleParam: string): LegendBuilder<TFactory, TData> {
    void titleParam;
    return this;
  }

  public usePointStyles(): LegendBuilder<TFactory, TData> {
    return this;
  }

  public get chart(): TFactory {
    return this.builderRef;
  }

}