import { Color, LinearScaleOptions } from 'chart.js';
import { BaseChartBuilder } from './base-chart-builder';
import { ColorPallete } from './models/color-pallete';
import { ChartColorSelector } from './models/color-selector';
import { GroupingType } from './models/grouping-type';
import { CartesianScaleBuilder } from './secondary/cartesian-scale-builder';
import { HistogramDataBuilder } from './secondary/histogram-data-builder';
import { LinearCategoryDataBuilder } from './secondary/linear-category-data-builder';
import { LinearDatasetBuilder } from './secondary/linear-dataset-builder';
import { LinearDateDataBuilder } from './secondary/linear-date-data-builder';

export function CreateLinearChart<TData>(data: TData[]): LinearChartBuilder<TData> {
  return new LinearChartBuilder<TData>(data);
}

export class LinearChartBuilder<TData> extends BaseChartBuilder<LinearChartBuilder<TData>, TData> {
  protected override that = this;

  public prepareLinearDateData(type: GroupingType): LinearDateDataBuilder<LinearChartBuilder<TData>, TData> {
    return new LinearDateDataBuilder<LinearChartBuilder<TData>, TData>(this, type);
  }

  public prepareLinearCategoryData(): LinearCategoryDataBuilder<LinearChartBuilder<TData>, TData> {
    return new LinearCategoryDataBuilder<LinearChartBuilder<TData>, TData>(this);
  }

  public prepareHistogramData(intervalCount: number): HistogramDataBuilder<LinearChartBuilder<TData>, TData> {
    return new HistogramDataBuilder<LinearChartBuilder<TData>, TData>(this, intervalCount);
  }

  public setupDataset(datasetId: string): LinearDatasetBuilder<LinearChartBuilder<TData>, TData> {

    const dataset = this.chartInstance.data.datasets.find((x) => (x as { id?: string })['id'] === datasetId);

    if ((dataset === null || dataset === undefined) && this.chartInstance.data.datasets.length > 0) {
      throw new Error(`Unknown dataset: ${datasetId}`);
    }

    const orderedDatasets = this.chartInstance.data.datasets.filter((x: { order?: number }) => x.order !== null && x.order !== undefined);

    if (orderedDatasets !== null && orderedDatasets.length > 0) {
      if (dataset !== null && dataset !== undefined) {
        dataset.order = Math.max(...orderedDatasets.map((x: { order?: number }) => x.order ?? 0)) + 1;
      }
    }
    else {
      if (dataset !== null && dataset !== undefined) {
        dataset.order = 0;
      }
    }

    return new LinearDatasetBuilder<LinearChartBuilder<TData>, TData>(this.that, [ dataset ]);
  }

  public setupDatasets(): LinearDatasetBuilder<LinearChartBuilder<TData>, TData> {
    return new LinearDatasetBuilder<LinearChartBuilder<TData>, TData>(this.that, this.chartInstance.data.datasets);
  }

  public theme(palletes: ColorPallete[], backgroundTransparency?: string): LinearChartBuilder<TData> {
    return this.colors(ChartColorSelector.GetColors(palletes), backgroundTransparency ?? 'ff');
  }

  public colors(colors: Color[], backgroundTransparencyParam: string = 'ff'): LinearChartBuilder<TData> {
    void colors;
    void backgroundTransparencyParam;
    return this;
  }

  public withXAxis(axisId: string): CartesianScaleBuilder<LinearChartBuilder<TData>, TData> {
    return this.withAxis(axisId);
  }

  public withYAxis(axisId: string): CartesianScaleBuilder<LinearChartBuilder<TData>, TData> {
    return this.withAxis(axisId);
  }

  public withAxis(axisIdParam: string): CartesianScaleBuilder<LinearChartBuilder<TData>, TData> {
    void axisIdParam;
    const axis: LinearScaleOptions = null;
    return new CartesianScaleBuilder<LinearChartBuilder<TData>, TData>(this.that, axis);
  }

  // TODO: any é um Point - o nome desse método tem WithExpression pq o typescript não suporte overloads de métodos
  public reorderCategoriesWithExpression(expressionParam: (x: unknown[]) => unknown): LinearChartBuilder<TData> {
    void expressionParam;
    return this;
  }

  public reorderCategories(orderedCategoriesParam: string[]): LinearChartBuilder<TData> {
    void orderedCategoriesParam;
    return this;
  }

  public setColors(palleteParam: ColorPallete, indicesParam: number[]): LinearChartBuilder<TData> {
    void palleteParam;
    void indicesParam;
    return this;
  }
}