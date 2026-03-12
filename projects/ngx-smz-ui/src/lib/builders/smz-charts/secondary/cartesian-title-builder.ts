import { LinearScaleOptions } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';
import { AxisPosition } from '../models/axis-position';
import { CartesianScaleBuilder } from './cartesian-scale-builder';

export class CartesianTitleBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(builder: CartesianScaleBuilder<TFactory, TData>, public scale: LinearScaleOptions) {
  }

  public at(positionParam: AxisPosition): CartesianTitleBuilder<TFactory, TData> {
    void positionParam;
    return this;
  }

  public font(sizeParam: number, lineHeightParam: number, fontParam: string): CartesianTitleBuilder<TFactory, TData> {
    void sizeParam;
    void lineHeightParam;
    void fontParam;
    return this;
  }

  public padding(leftParam: number, topParam: number, rightParam: number, bottomParam: number): CartesianTitleBuilder<TFactory, TData> {
    void leftParam;
    void topParam;
    void rightParam;
    void bottomParam;
    return this;
  }

}