import { BaseChartBuilder } from '../base-chart-builder';

export class LinearCategoryDataBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {
  private categorySelectorFn: (x: TData) => string = () => '';
  private seriesSelectorFn: (x: TData) => string = () => '';
  private valueSelectorFn: (x: TData[]) => number = () => 0;
  private singleSerieMode = false;
  private dataBuilt = false;

  constructor(private builderRef: TFactory) {
  }

  public appendExtraData(converter: (x: TData) => unknown): LinearCategoryDataBuilder<TFactory, TData> {
    void converter;
    return this;
  }

  public categoryFrom(categorySelector: (x: TData) => string): LinearCategoryDataBuilder<TFactory, TData> {
    this.categorySelectorFn = categorySelector;
    return this;
  }

  public seriesFrom(seriesSelector: (x: TData) => string): LinearCategoryDataBuilder<TFactory, TData> {
    this.seriesSelectorFn = seriesSelector;
    return this;
  }

  public valueFrom(valueSelector: (x: TData[]) => number): LinearCategoryDataBuilder<TFactory, TData> {
    this.valueSelectorFn = valueSelector;
    return this;
  }

  public singleSerie(): LinearCategoryDataBuilder<TFactory, TData> {
    this.singleSerieMode = true;
    return this;
  }

  public roundValues(decimalPlacesParam: number): LinearCategoryDataBuilder<TFactory, TData> {
    void decimalPlacesParam;
    return this;
  }

  private buildData(): void {
    const data = this.builderRef.getOriginalData();
    if (data === null || data === undefined || data.length === 0) {
      return;
    }
    if (this.singleSerieMode) {
      const singleSerieByCategory = new Map<string, TData[]>();
      const singleSerieCategoryOrder: string[] = [];
      for (const item of data) {
        const cat = this.categorySelectorFn(item);
        if (!singleSerieByCategory.has(cat)) {
          singleSerieCategoryOrder.push(cat);
        }
        const list = singleSerieByCategory.get(cat) ?? [];
        list.push(item);
        singleSerieByCategory.set(cat, list);
      }
      const singleSerieLabels = singleSerieCategoryOrder;
      const values = singleSerieLabels.map((label) => this.valueSelectorFn(singleSerieByCategory.get(label) ?? []));
      const singleSerieChartData = { labels: singleSerieLabels, datasets: [{ id: '_', label: '', order: 0, data: values }] };
      const singleSerieCfg = this.builderRef.chartInstance.config as { type?: string; data?: unknown; options?: unknown };
      if (singleSerieCfg) {
        singleSerieCfg.data = singleSerieChartData;
      }
      this.builderRef.chartInstance.data = singleSerieChartData;
      return;
    }
    const byCategory = new Map<string, Map<string, TData[]>>();
    const categoryOrder: string[] = [];
    const seriesOrder: string[] = [];
    for (const item of data) {
      const cat = this.categorySelectorFn(item);
      const series = this.seriesSelectorFn(item);
      if (!byCategory.has(cat)) {
        byCategory.set(cat, new Map());
        categoryOrder.push(cat);
      }
      const bySeries = byCategory.get(cat);
      if (!bySeries) {
        continue;
      }
      if (!bySeries.has(series)) {
        bySeries.set(series, []);
        if (!seriesOrder.includes(series)) {
          seriesOrder.push(series);
        }
      }
      const list = bySeries.get(series);
      if (list) {
        list.push(item);
      }
    }
    const labels = categoryOrder;
    const datasets = seriesOrder.map((seriesId) => ({
      id: seriesId,
      label: seriesId,
      order: 0,
      data: labels.map((label) => {
        const group = byCategory.get(label)?.get(seriesId) ?? [];
        return this.valueSelectorFn(group);
      }),
    }));
    const chartData = { labels, datasets };
    const cfg = this.builderRef.chartInstance.config as { type?: string; data?: unknown; options?: unknown };
    if (cfg) {
      cfg.data = chartData;
    }
    this.builderRef.chartInstance.data = chartData;
  }

  public get chart(): TFactory {
    if (!this.dataBuilt) {
      this.buildData();
      this.dataBuilt = true;
    }
    return this.builderRef;
  }
}