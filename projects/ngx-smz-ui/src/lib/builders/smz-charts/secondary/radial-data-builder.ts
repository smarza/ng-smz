import { BaseChartBuilder } from '../base-chart-builder';
import { GroupingType } from '../models/grouping-type';

export class RadialDataBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(private builderRef: TFactory, public type: GroupingType) {
  }

  public appendExtraData(converterParam: (x: TData) => unknown): RadialDataBuilder<TFactory, TData> {
    void converterParam;
    return this;
  }

  public seriesFrom(seriesSelectorParam: (x: TData) => string): RadialDataBuilder<TFactory, TData> {
    void seriesSelectorParam;
    return this;
  }

  public maximumSeries(valueParam: number, labelParam: string): RadialDataBuilder<TFactory, TData> {
    void valueParam;
    void labelParam;
    return this;
  }

  public take(valueParam: number): RadialDataBuilder<TFactory, TData> {
    void valueParam;
    return this;
  }

  public valueFrom(valueSelectorParam: (x: TData[]) => number): RadialDataBuilder<TFactory, TData> {
    void valueSelectorParam;
    return this;
  }

  public roundValues(decimalPlacesParam: number): RadialDataBuilder<TFactory, TData> {
    void decimalPlacesParam;
    return this;
  }

  public get chart(): TFactory {
    return this.builderRef;
  }

}