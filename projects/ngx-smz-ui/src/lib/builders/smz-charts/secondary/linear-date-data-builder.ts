import { BaseChartBuilder } from '../base-chart-builder';
import { GroupingType } from '../models/grouping-type';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateKey(d: Date, grouping: GroupingType): string {
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  switch (grouping) {
  case GroupingType.Yearly:
    return `${y}`;
  case GroupingType.Monthly:
    return `${y}-${String(m).padStart(2, '0')}`;
  case GroupingType.Daily:
    return `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  default:
    return `${y}-${String(m).padStart(2, '0')}`;
  }
}

function dateLabel(key: string, grouping: GroupingType): string {
  if (grouping === GroupingType.Yearly) return key;
  const [y, m] = key.split('-').map(Number);
  if (grouping === GroupingType.Monthly && m !== null && m !== undefined) {
    return `${MONTH_LABELS[m - 1]} ${y}`;
  }
  return key;
}

export class LinearDateDataBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {
  private seriesSelectorFn: (x: TData) => string = () => '';
  private dateSelectorFn: (x: TData) => Date = () => new Date();
  private valueSelectorFn: (x: TData[]) => number = () => 0;
  private dataBuilt = false;

  constructor(private builderRef: TFactory, public type: GroupingType) {
  }

  public enforceStartDate(dataParam: Date): LinearDateDataBuilder<TFactory, TData> {
    void dataParam;
    return this;
  }

  public enforceEndDate(dataParam: Date): LinearDateDataBuilder<TFactory, TData> {
    void dataParam;
    return this;
  }

  public take(valueParam: number): LinearDateDataBuilder<TFactory, TData> {
    void valueParam;
    return this;
  }

  public appendExtraData(converter: (x: TData) => unknown): LinearDateDataBuilder<TFactory, TData> {
    void converter;
    return this;
  }

  public seriesFrom(seriesSelector: (x: TData) => string): LinearDateDataBuilder<TFactory, TData> {
    this.seriesSelectorFn = seriesSelector;
    return this;
  }

  public singleSerie(): LinearDateDataBuilder<TFactory, TData> {
    return this;
  }

  public dateFrom(dateSelector: (x: TData) => Date): LinearDateDataBuilder<TFactory, TData> {
    this.dateSelectorFn = dateSelector;
    return this;
  }

  public valueFrom(valueSelector: (x: TData[]) => number): LinearDateDataBuilder<TFactory, TData> {
    this.valueSelectorFn = valueSelector;
    return this;
  }

  public addSerie(nameParam: string, addSerieSelectorParam: (x: Date[]) => TData): LinearDateDataBuilder<TFactory, TData> {
    void nameParam;
    void addSerieSelectorParam;
    return this;
  }

  public roundValues(decimalPlacesParam: number): LinearDateDataBuilder<TFactory, TData> {
    void decimalPlacesParam;
    return this;
  }

  private buildLineChartAxis(): unknown[] {
    return [];
  }

  private buildData(): void {
    const data = this.builderRef.getOriginalData();
    if (data === null || data === undefined || data.length === 0) {
      return;
    }
    const byDate = new Map<string, Map<string, TData[]>>();
    const seriesOrder: string[] = [];
    for (const item of data) {
      const d = this.dateSelectorFn(item);
      const s = this.seriesSelectorFn(item);
      const key = dateKey(d, this.type);
      if (!byDate.has(key)) {
        byDate.set(key, new Map());
      }
      const bySeries = byDate.get(key);
      if (!bySeries) {
        continue;
      }
      if (!bySeries.has(s)) {
        bySeries.set(s, []);
        if (!seriesOrder.includes(s)) {
          seriesOrder.push(s);
        }
      }
      const list = bySeries.get(s);
      if (list) {
        list.push(item);
      }
    }
    const labels = [...byDate.keys()].sort().map((k) => dateLabel(k, this.type));
    const datasets = seriesOrder.map((seriesId) => ({
      id: seriesId,
      label: seriesId,
      order: 0,
      data: labels.map((labelVal, i) => {
        const key = [...byDate.keys()].sort()[i];
        const group = byDate.get(key)?.get(seriesId) ?? [];
        return { x: labelVal, y: this.valueSelectorFn(group), data: { value: this.valueSelectorFn(group) } };
      }),
    }));
    const chartData = { labels, datasets };
    const cfg = this.builderRef.chartInstance.config as { type?: string; data?: unknown; options?: unknown };
    if (cfg) {
      cfg.data = chartData;
    }
    this.builderRef.chartInstance.data = chartData as unknown as typeof this.builderRef.chartInstance.data;
  }

  public get chart(): TFactory {
    if (!this.dataBuilt) {
      this.buildData();
      this.dataBuilt = true;
    }
    return this.builderRef;
  }
}