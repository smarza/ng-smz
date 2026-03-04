import { SmzUiGuidesBuilder } from './ui-guides-builder';

export class SmzUiGuidesDefaultStepBuilder {
  constructor(private builderRef: SmzUiGuidesBuilder) {
  }

  public setTitle(title: string): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.title = title;
    return this;
  }

  public setContent(content: string): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.content = content;
    return this;
  }

  public setStyles(styleClass: string): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.style.styleClass = styleClass;
    return this;
  }

  public setWidth(width: string): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.size.width = width;
    return this;
  }

  public setHeight(height: string): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.size.height = height;
    return this;
  }

  public offsetX(percentage: number): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.alignment.offsetX = percentage;
    return this;
  }

  public offsetY(percentage: number): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.alignment.offsetY = percentage;
    return this;
  }

  public horizontal(): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.alignment.offsetX = 50;
    return this;
  }

  public vertical(): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.alignment.offsetY = 50;
    return this;
  }

  public disableHighlight(): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.highlight.enabled = false;
    return this;
  }

  public setHighlightMargin(margin: number): SmzUiGuidesDefaultStepBuilder {
    this.builderRef.defaultStepRef.highlight.margin = margin;
    return this;
  }

  public get defaults(): SmzUiGuidesBuilder {

    return this.builderRef;
  }
}
