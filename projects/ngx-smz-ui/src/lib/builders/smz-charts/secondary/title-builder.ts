import { Color } from 'chart.js';
import { BaseChartBuilder } from '../base-chart-builder';

export class TitleBuilder<TFactory extends BaseChartBuilder<TFactory, TData>, TData> {

  constructor(private builderRef: TFactory, public title: string) {
    const baseChart = this.builderRef as unknown as { chartInstance?: { config?: { options?: { plugins?: { title?: { display?: boolean; text?: string } } } } } };
    const opts = baseChart.chartInstance?.config?.options ?? {};
    if (opts.plugins === null || opts.plugins === undefined) {
      (opts as { plugins?: Record<string, unknown> }).plugins = {};
    }
    const plugins = (opts as { plugins?: { title?: { display?: boolean; text?: string } } }).plugins;
    if (plugins.title === null || plugins.title === undefined) {
      plugins.title = {};
    }
    plugins.title.display = true;
    plugins.title.text = title;
  }

  public padding(topParam: number, bottomParam: number): TitleBuilder<TFactory, TData> {
    void topParam;
    void bottomParam;
    return this;
  }

  public font(sizeParam: number, lineheightParam: number | null = null, familyParam: string | null = null): TitleBuilder<TFactory, TData> {
    void sizeParam;
    void lineheightParam;
    void familyParam;
    return this;
  }

  public alignment(alignParam: 'start' | 'center' | 'end'): TitleBuilder<TFactory, TData> {
    void alignParam;
    return this;
  }

  public at(positionParam: 'top' | 'left' | 'bottom' | 'right'): TitleBuilder<TFactory, TData> {
    void positionParam;
    return this;
  }

  public color(colorParam: Color): TitleBuilder<TFactory, TData> {
    void colorParam;
    return this;
  }

  public get chart(): TFactory {
    return this.builderRef;
  }

}