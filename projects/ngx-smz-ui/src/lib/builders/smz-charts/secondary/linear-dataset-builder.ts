import { ChartDataset, Color, PointStyle } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';
import { DatasetType } from '../models/dataset-type';
import { DatasetBuilder } from './dataset-builder';

const DATASET_TYPE_MAP: Record<DatasetType, string> = {
  [DatasetType.Line]: 'line',
  [DatasetType.Bar]: 'bar',
};

function toHexColor(color: Color, transparency: string): string {
  const hex = typeof color === 'string' ? color.replace('#', '') : (color as unknown as string);
  return `#${hex}${transparency}`;
}

export class LinearDatasetBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> extends DatasetBuilder<TFactory, TData> {

  constructor(builder: TFactory, public datasets: ChartDataset[]) {
    super(builder);
  }

  public ofType(type: DatasetType): LinearDatasetBuilder<TFactory, TData> {
    const typeStr = DATASET_TYPE_MAP[type] ?? 'bar';
    for (const d of this.datasets) {
      if (d !== null && d !== undefined) {
        (d as ChartDataset & { type?: string }).type = typeStr as ChartDataset['type'];
      }
    }
    return this;
  }

  public valuesRounding(decimalsParam: number): LinearDatasetBuilder<TFactory, TData> {
    void decimalsParam;
    return this;
  }

  public label(labelParam: string): LinearDatasetBuilder<TFactory, TData> {
    for (const d of this.datasets) {
      if (d !== null && d !== undefined) {
        d.label = labelParam;
      }
    }
    return this;
  }

  public thickness(thickness: number): LinearDatasetBuilder<TFactory, TData> {
    for (const d of this.datasets) {
      if (d !== null && d !== undefined) {
        (d as ChartDataset & { borderWidth?: number }).borderWidth = thickness;
      }
    }
    return this;
  }

  public customAxis(axisIdParam: string): LinearDatasetBuilder<TFactory, TData> {
    void axisIdParam;
    return this;
  }

  public color(color: Color, transparency: string = 'ff'): LinearDatasetBuilder<TFactory, TData> {
    const bg = toHexColor(color, transparency);
    const border = typeof color === 'string' ? color : (color as unknown as string);
    for (const d of this.datasets) {
      if (d !== null && d !== undefined) {
        (d as ChartDataset & { backgroundColor?: string; borderColor?: string }).backgroundColor = bg;
        (d as ChartDataset & { backgroundColor?: string; borderColor?: string }).borderColor = border;
      }
    }
    return this;
  }

  public barPercentage(valueParam: number): LinearDatasetBuilder<TFactory, TData> {
    void valueParam;
    return this;
  }

  public pointStyle(styleParam: PointStyle): LinearDatasetBuilder<TFactory, TData> {
    void styleParam;
    return this;
  }

  public pointRadius(radiusParam: number, hitRadiusParam: number | null = null): LinearDatasetBuilder<TFactory, TData> {
    void radiusParam;
    void hitRadiusParam;
    return this;
  }

  public roundedBorders(radiusParam: number): LinearDatasetBuilder<TFactory, TData> {
    void radiusParam;
    return this;
  }

  public roundToNearestStorageUnit(showUnitsInChartTitleParam: boolean = false): LinearDatasetBuilder<TFactory, TData> {
    void showUnitsInChartTitleParam;
    return this;
  }
}