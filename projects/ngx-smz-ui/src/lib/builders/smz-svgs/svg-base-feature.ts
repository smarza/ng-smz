/* eslint-disable @typescript-eslint/no-unsafe-return -- generic this.that */
import { SmzSvgFeature } from '../../modules/smz-svg/models/smz-svg';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzSvgFeatureBuilder } from './svg-feature';
import { SmzSvgBuilder } from './svg-builder';
import { SmzSVGWrapper } from '../../modules/smz-svg/models/smz-svg-wrapper';
import { isEmpty } from '../common/utils';
import { Container } from '@svgdotjs/svg.js';

export class SmzSvgBaseFeatureBuilder<T> extends SmzBuilderUtilities<T> {
  // FIXME: Verificar se está funcionando
  declare protected that: T;
  constructor(
    public featureBuilderRef: SmzSvgFeatureBuilder,
    public featureRef: SmzSvgFeature,
    public svgBuilderRef: SmzSvgBuilder
  ) {
    super();
  }

  public useTooltip(content: string): T {
    this.featureRef.tooltip.enabled = true;
    this.featureRef.tooltip.data = content;
    return this.that;
  }

  public useAdaptative(minWidth: number, maxWidth: number): T {
    this.featureRef.adaptative.enabled = true;
    this.featureRef.adaptative.minWidth = minWidth;
    this.featureRef.adaptative.maxWidth = maxWidth;
    return this.that;
  }

  public transform(callback: (container: Container, elementId: string, feature: SmzSvgFeature, draw: SmzSVGWrapper) => void): T {
    this.featureRef.transform = callback;
    return this.that;
  }

  public setStyleClass(styleClass: string): T {
    this.featureRef.styleClass = styleClass;
    return this.that;
  }

  public useHighlight(color: string): T {

    if (isEmpty(this.featureRef.color)) {
      throw new Error('You cannot set useHighlight without color. Please setColor before useHighlight');
    }

    this.featureRef.highlight.enabled = true;
    this.featureRef.highlight.color = color;
    return this.that;
  }

  public setClickCallback(callback: (id: string, svg: SmzSVGWrapper, data: unknown) => void): T {
    this.featureRef.click.enabled = true;
    this.featureRef.click.callback = callback;
    this.featureRef.styleClass = `${this.featureRef.styleClass} cursor-pointer`;
    return this.that;
  }

  public setDbClickCallback(callback: (id: string, svg: SmzSVGWrapper, data: unknown) => void): T {
    this.featureRef.dbClick.enabled = true;
    this.featureRef.dbClick.callback = callback;
    this.featureRef.styleClass = `${this.featureRef.styleClass} cursor-pointer`;
    return this.that;
  }

  public setFocus(behavior: 'onClick' | 'onDbClick'): T {

    if (behavior === 'onClick') {
      this.featureRef.click.enabled = true;
      this.featureRef.click.navigate = true;
    }
    else if (behavior === 'onDbClick') {
      this.featureRef.dbClick.enabled = true;
      this.featureRef.dbClick.navigate = true;
    }

    this.featureRef.styleClass = `${this.featureRef.styleClass} cursor-pointer`;

    return this.that;
  }

  public setData(data: { id: string } & Record<string, unknown>): T {
    this.featureRef.data = data;
    this.featureRef.id = data.id;
    return this.that;
  }

  public setId(id: string): T {
    this.featureRef.id = id;
    return this.that;
  }

  public setColor(color: string): T {
    this.featureRef.color = color;
    return this.that;
  }

  public setStroke(color: string): T {
    this.featureRef.stroke = color;
    return this.that;
  }

  public setFocusApproximation(approximation: number): T {
    this.featureRef.focus.zoom = approximation;
    return this.that;
  }

  public addScope(scope: string): T {
    this.featureRef.scopes.push(scope);
    return this.that;
  }

  public get feature(): SmzSvgFeatureBuilder {
    return this.featureBuilderRef;
  }
}