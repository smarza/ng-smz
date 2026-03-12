import { Color } from 'chart.js';
import { BaseChartBuilder } from './base-chart-builder';
import { ColorPallete } from './models/color-pallete';
import { ChartColorSelector } from './models/color-selector';
import { GroupingType } from './models/grouping-type';
import { RadialDataBuilder } from './secondary/radial-data-builder';

function toHexWithTransparency(color: Color, transparency: string): string {
  const hex = typeof color === 'string' ? color.replace('#', '') : (color as unknown as string);
  return `#${hex}${transparency}`;
}

export function CreateRadialChart<TData>(data: TData[]): RadialChartBuilder<TData> {
  return new RadialChartBuilder<TData>(data);
}

export class RadialChartBuilder<TData> extends BaseChartBuilder<RadialChartBuilder<TData>, TData> {
  protected override that = this;
  private colorsList: Color[] = [];
  private backgroundTransparencyValue = 'ff';

  public setValuesRounding(decimalsParam: number): RadialChartBuilder<TData> {
    void decimalsParam;
    return this;
  }

  public theme(palletes: ColorPallete[], backgroundTransparency?: string): RadialChartBuilder<TData> {
    return this.colors(ChartColorSelector.GetColors(palletes), backgroundTransparency ?? 'ff');
  }

  public colors(colors: Color[], backgroundTransparency: string = 'ff'): RadialChartBuilder<TData> {
    this.colorsList = Array.isArray(colors) ? [...colors] : [];
    this.backgroundTransparencyValue = backgroundTransparency ?? 'ff';
    return this;
  }

  public roundToNearestStorageUnit(): RadialChartBuilder<TData> {
    return this;
  }

  public prepareData(type: GroupingType): RadialDataBuilder<RadialChartBuilder<TData>, TData> {
    return new RadialDataBuilder<RadialChartBuilder<TData>, TData>(this, type);
  }

  public override build(debugParam: boolean = false): ReturnType<BaseChartBuilder<RadialChartBuilder<TData>, TData>['build']> {
    this.ensureRadialData();
    return super.build(debugParam);
  }

  private ensureRadialData(): void {
    const data = this.chartInstance?.data;
    const firstDataset = data?.datasets?.[0] as { data?: unknown[] } | undefined;
    const hasData = data?.datasets?.length > 0 && (firstDataset?.data?.length ?? 0) > 0;
    if (hasData) {
      return;
    }
    const raw = this.getOriginalData();
    if (raw === null || raw === undefined || raw.length === 0) {
      return;
    }
    const labels: string[] = [];
    const values: number[] = [];
    for (const item of raw) {
      const row = item as { category?: string; label?: string; value?: number };
      labels.push(row.category ?? row.label ?? '');
      values.push(Number(row.value ?? 0));
    }
    const backgroundColor = this.colorsList.length >= values.length
      ? values.map((_v: number, i: number) => toHexWithTransparency(this.colorsList[i], this.backgroundTransparencyValue))
      : undefined;
    const chartData = { labels, datasets: [{ data: values, backgroundColor }] };
    const cfg = this.chartInstance.config as { type?: string; data?: unknown; options?: unknown };
    if (cfg) {
      cfg.data = chartData;
    }
    this.chartInstance.data = chartData;
  }
}