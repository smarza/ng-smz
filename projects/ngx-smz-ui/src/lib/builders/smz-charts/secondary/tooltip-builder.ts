import { Color } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';

interface ChartOptionsWithTooltip {
  plugins?: { tooltip?: { enabled?: boolean } };
}

export class TooltipBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(private builderRef: TFactory) {
    const opts = (this.builderRef.chartInstance?.config?.options ?? {}) as ChartOptionsWithTooltip;
    if (opts.plugins === null || opts.plugins === undefined) {
      (opts as { plugins?: Record<string, unknown> }).plugins = {};
    }
    if (opts.plugins.tooltip === null || opts.plugins.tooltip === undefined) {
      opts.plugins.tooltip = {};
    }
    opts.plugins.tooltip.enabled = true;
  }

  public backgroundColor(colorParam: Color): TooltipBuilder<TFactory, TData> {
    void colorParam;
    return this;
  }

  public useSeriesPointStyles(): TooltipBuilder<TFactory, TData> {
    return this;
  }

  public cornerRadius(radiusParam: number): TooltipBuilder<TFactory, TData> {
    void radiusParam;
    return this;
  }

  public atPointLocation(): TooltipBuilder<TFactory, TData> {
    return this;
  }

  public atVerticalAxis(): TooltipBuilder<TFactory, TData> {
    return this;
  }

  public border(colorParam: Color, widthParam: number): TooltipBuilder<TFactory, TData> {
    void colorParam;
    void widthParam;
    return this;
  }

  public get chart(): TFactory {
    return this.builderRef;
  }

}