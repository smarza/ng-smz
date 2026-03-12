import { LinearScaleOptions } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';
import { AxisOverflowDirection } from '../models/axis-overflow-direction';
import { AxisOverflowType } from '../models/axis-overflow-type';
import { AxisPosition } from '../models/axis-position';
import { CartesianTitleBuilder } from './cartesian-title-builder';

export class CartesianScaleBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(builderParam: TFactory, public scale: LinearScaleOptions) {
    void builderParam;
  }

  public stacked(): CartesianScaleBuilder<TFactory, TData> {
    return this;
  }

  public hideGridlines(): CartesianScaleBuilder<TFactory, TData> {
    return this;
  }

  public at(positionParam: AxisPosition): CartesianScaleBuilder<TFactory, TData> {
    void positionParam;
    return this;
  }

  public title(labelParam: string): CartesianTitleBuilder<TFactory, TData> {
    void labelParam;
    return new CartesianTitleBuilder(this, this.scale);
  }

  public range(minParam?: number, maxParam?: number): CartesianScaleBuilder<TFactory, TData> {
    void minParam;
    void maxParam;
    return this;
  }

  public stepSize(sizeParam: number): CartesianScaleBuilder<TFactory, TData> {
    void sizeParam;
    return this;
  }

  public setYAxisOverflow(typeParam: AxisOverflowType, directionParam: AxisOverflowDirection, valueParam: number): CartesianScaleBuilder<TFactory, TData> {
    void typeParam;
    void directionParam;
    void valueParam;
    return this;
  }

  public autoSkip(paddingParam?: number): CartesianScaleBuilder<TFactory, TData> {
    void paddingParam;
    return this;
  }

}