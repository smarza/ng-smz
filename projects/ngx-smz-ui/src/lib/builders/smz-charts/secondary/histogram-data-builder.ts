import { BaseChartBuilder } from '../base-chart-builder';

export class HistogramDataBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(private builderRef: TFactory, public intervalCount: number) {
  }

  public appendExtraData(converterParam: (x: TData) => unknown): HistogramDataBuilder<TFactory, TData> {
    void converterParam;
    return this;
  }

  public setDesiredIntervalFraction(valueParam: number): HistogramDataBuilder<TFactory, TData> {
    void valueParam;
    return this;
  }

  public valuesFrom(valueSelectorParam: (x: TData[]) => number): HistogramDataBuilder<TFactory, TData> {
    void valueSelectorParam;
    return this;
  }

  public get chart(): TFactory {
    return this.builderRef;
  }

}