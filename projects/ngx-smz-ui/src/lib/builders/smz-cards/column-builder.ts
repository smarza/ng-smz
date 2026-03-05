import { Type } from '@angular/core';
import { uuidv4 } from '../../common/utils/utils';
import { SmzCardsBaseContent, SmzCardsComponentContent, SmzCardsContentType, SmzCardsImageContent, SmzCardsTextContent } from '../../modules/smz-cards/models/smz-cards-contents';
import { SmzCardsIconContent } from '../../modules/smz-cards/models/smz-cards-templates';
import { SmzCardsBuilder } from './state-builder';

export abstract class SmzCardsBaseBuilder<TData, TBuilder, T extends SmzCardsBaseBuilder<TData, TBuilder, T, TViewData>, TViewData> {
  protected that: T;
  constructor(protected builderRef: TBuilder, protected parentData: TViewData, protected cardContent: SmzCardsBaseContent<TData>, keyUnused: string) {
    void keyUnused;
  }

  public hideInList(): T {
    this.cardContent.hideInList = true;
    return this.that;
  }

  public hideInGrid(): T {
    this.cardContent.hideInGrid = true;
    return this.that;
  }

  public setStyles(styleClass: string): T {
    this.cardContent.styleClass = styleClass;
    return this.that;
  }

  public setStylesConditionally(callback: (data: TData) => string): T {
    this.cardContent.conditionalStyleClass = callback;
    return this.that;
  }

  public get template(): TViewData {
    return this.parentData;
  }
}

export class SmzCardsTextBuilder<TData, TBuilder, TViewData> extends SmzCardsBaseBuilder<TData, TBuilder, SmzCardsTextBuilder<TData, TBuilder, TViewData>, TViewData> {
  protected override that = this;
  private iconConfigurations: SmzCardsIconContent[] = [];

  constructor(protected override builderRef: TBuilder, protected override parentData: TViewData, protected override cardContent: SmzCardsTextContent<TData>, dataPath: string, keyParam: string = uuidv4()) {
    super(builderRef, parentData, cardContent, keyParam);

    this.cardContent.type = SmzCardsContentType.TEXT;
    this.cardContent.dataPath = dataPath;
    this.cardContent.maxLength = null;
    this.cardContent.shortenSuffix = '...';
    this.cardContent.conditionalStyleClass = null;
  }

  public shorten(length: number, suffix: string = '...'): SmzCardsTextBuilder<TData, TBuilder, TViewData> {
    this.cardContent.maxLength = length;
    this.cardContent.shortenSuffix = suffix;
    return this;
  }

  public transform(callback: (data: unknown, row: unknown) => string, keyParamUnused: string = uuidv4()): SmzCardsTextBuilder<TData, TBuilder, TViewData> {
    void keyParamUnused;
    if (this.iconConfigurations.length > 0) {
      throw Error('You can\'t call transform while using addIconConfiguration.');
    }

    this.cardContent.callback = callback;
    return this;
  }

  public enableGlobalFilter(): SmzCardsTextBuilder<TData, TBuilder, TViewData> {
    (this.builderRef as SmzCardsBuilder<unknown>).cardsState.template.globalFilterProperties.push(this.cardContent.dataPath);
    return this.that;
  }

  public addIconConfiguration(icon: string, value: unknown, styleClass: string = '', appendText: string | null = null): SmzCardsTextBuilder<TData, TBuilder, TViewData> {
    if (this.cardContent.callback != null) {
      throw Error('You can\'t call addIconConfiguration while using transform.');
    }
    this.iconConfigurations.push({ icon, value, styleClass, appendText });
    return this;
  }

  public override get template(): TViewData {

    if (this.iconConfigurations.length > 0) {
      this.cardContent.callback = (value: unknown): string => {
        const icon = this.iconConfigurations.find((x: SmzCardsIconContent) => x.value === value);

        if (icon === null || icon === undefined) {
          return null;
        }
        else if (icon.appendText === null || icon.appendText === undefined) {
          return `<i class="${icon.icon} ${icon.styleClass}"></i>`;
        }
        else {
          const iconHtml = `<i class="${icon.icon}"></i>`;
          const begin = icon.appendText === null || icon.appendText === undefined ? '' : `<div class="grid grid-nogutter items-center justify-start gap-1 ${icon.styleClass}">`;
          const end = icon.appendText === null || icon.appendText === undefined ? '' : `<div>${icon.appendText}</div></div>`;
          return `${begin}${iconHtml}${end}`;
        }
      };
    }

    return this.parentData;
  }

}

export class SmzCardsComponentBuilder<TData, TBuilder, TViewData> extends SmzCardsBaseBuilder<TData, TBuilder, SmzCardsComponentBuilder<TData, TBuilder, TViewData>, TViewData> {
  protected override that = this;

  constructor(protected override builderRef: TBuilder, protected override parentData: TViewData, protected override cardContent: SmzCardsComponentContent<TData>, component: Type<unknown>, keyParam: string = uuidv4()) {
    super(builderRef, parentData, cardContent, keyParam);

    this.cardContent.type = SmzCardsContentType.COMPONENT;
    this.cardContent.componentData = { component, inputs: [], outputs: [] };
  }

  public addDataToInput(input: string): SmzCardsComponentBuilder<TData, TBuilder, TViewData> {
    this.cardContent.componentData.inputs.push({ input, value: null, injectData: true, injectState: false, dataPath: null });
    return this;
  }

  public addContextToInput(input: string): SmzCardsComponentBuilder<TData, TBuilder, TViewData> {
    this.cardContent.componentData.inputs.push({ input, value: null, injectData: false, injectState: true, dataPath: null });
    return this;
  }

  public addInputFromModel(input: string, dataPath: string): SmzCardsComponentBuilder<TData, TBuilder, TViewData> {
    this.cardContent.componentData.inputs.push({ input, dataPath, value: null, injectData: false, injectState: false });
    return this;
  }

  public addInput(input: string, value: unknown): SmzCardsComponentBuilder<TData, TBuilder, TViewData> {
    this.cardContent.componentData.inputs.push({ input, value, dataPath: null, injectData: false, injectState: false });
    return this;
  }

  public addOutput(output: string, callback: (data: TData) => void): SmzCardsComponentBuilder<TData, TBuilder, TViewData> {
    this.cardContent.componentData.outputs.push({ output, callback });
    return this;
  }

  public override get template(): TViewData {
    return this.parentData;
  }

}

export class SmzCardsImageBuilder<TData, TBuilder, TViewData> extends SmzCardsBaseBuilder<TData, TBuilder, SmzCardsImageBuilder<TData, TBuilder, TViewData>, TViewData> {
  protected override that = this;
  constructor(protected override builderRef: TBuilder, protected override parentData: TViewData, protected override cardContent: SmzCardsImageContent<TData>, dataPath: string, private baseImageStyles: string, keyParam: string = uuidv4()) {
    super(builderRef, parentData, cardContent, keyParam);

    this.cardContent.type = SmzCardsContentType.IMAGE;
    this.cardContent.dataPath = dataPath;
    this.cardContent.useServerPath = false;
    this.cardContent.title = {
      isVisible: false,
      getText: null
    };
    this.cardContent.maximize = true;
    this.cardContent.openMaximized = false;
    this.cardContent.transform = {
      callback: null,
      override: null
    };

    this.cardContent.listStyleClass = this.baseImageStyles;
    this.cardContent.gridStyleClass = this.baseImageStyles;
  }

  public useServerPath(): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.useServerPath = true;
    return this;
  }

  public disableMaximize(): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.maximize = false;
    return this;
  }

  public openMaximized(): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.openMaximized = true;
    return this;
  }

  public setTitle(title: string): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.title.isVisible = true;
    this.cardContent.title.getText = (): string => title;
    return this;
  }

  public setDynamicTitle(callback: (item: TData) => string): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.title.isVisible = true;
    this.cardContent.title.getText = callback;
    return this;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public transform(callback: (item: any, content: SmzCardsImageContent<TData>) => SmzCardsImageContent<TData>): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.transform.callback = callback;
    return this;
  }

  public overrideGridStyles(styleClass: string): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.gridStyleClass = ` ${styleClass}`;
    return this;
  }

  public overrideListStyles(styleClass: string): SmzCardsImageBuilder<TData, TBuilder, TViewData> {
    this.cardContent.listStyleClass = ` ${styleClass}`;
    return this;
  }

  public override get template(): TViewData {
    return this.parentData;
  }

}