/* eslint-disable no-underscore-dangle -- FlipCardTemplate model uses _context */
import { Type } from '@angular/core';
import { cloneDeep } from 'lodash-es';
import { SmzFlipCardChanges, SmzFlipCardContext, SmzFlipCardStatus } from '../../../modules/smz-cards/models/contexts/smz-flip-card-context';
import { SmzCardsComponentContent, SmzCardsImageContent } from '../../../modules/smz-cards/models/smz-cards-contents';
import { FlipCardTemplate, SmzCardsTemplate, SmzFlipCardSide } from '../../../modules/smz-cards/models/smz-cards-templates';
import { SmzBuilderUtilities } from '../../common/smz-builder-utilities';
import { SmzCardsComponentBuilder, SmzCardsImageBuilder } from '../column-builder';
import { SmzCardsTemplateBuilder } from '../template-builder';

export class SmzCardsFlipCardBuilder<TData, TBuilder> extends SmzBuilderUtilities<SmzCardsFlipCardBuilder<TData, TBuilder>> {
  protected override that = this;

  constructor(protected builderRef: TBuilder, protected parentBuilder: SmzCardsTemplateBuilder<TData, TBuilder>, protected templateData: FlipCardTemplate<TData>) {
    super();

    templateData.type = SmzCardsTemplate.FLIP_CARD;
    this.templateData.width = '200px';
    this.templateData.height = '200px';
    this.templateData.menuLocation = 'back';
    this.templateData.buttonsLocation = 'back';
    this.templateData._context = new SmzFlipCardContext();
    this.templateData.onChange = (): void => {};
  }

  public onChange(callback: (changes: SmzFlipCardChanges) => void): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.onChange = callback;
    return this;
  }

  public applyData(initialData: { key: unknown; status: SmzFlipCardStatus }[]): SmzCardsFlipCardBuilder<TData, TBuilder> {
    const cloneDeepTyped = cloneDeep as <T>(value: T) => T;
    this.templateData._context.initialData = cloneDeepTyped(initialData);
    return this;
  }

  public setKey(propertyPath: string): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData._context.propertyPath = propertyPath;
    return this;
  }

  public useDataModelStatus(propertyPath: string): SmzCardsFlipCardBuilder<TData, TBuilder> {

    if (this.templateData._context.persisteStatus) {
      throw Error('You can\'t call useDataModelStatus() while useStatusPersistence');
    }

    this.templateData._context.statusDataProperty = propertyPath;
    return this;
  }

  public useStatusPersistence(): SmzCardsFlipCardBuilder<TData, TBuilder> {

    if (this.templateData._context.statusDataProperty) {
      throw Error('You can\'t call useStatusPersistence() while useDataModelStatus');
    }

    this.templateData._context.persisteStatus = true;
    return this;
  }

  public useDynamicData(callback: (data: unknown[]) => { key: unknown; status: SmzFlipCardStatus }[]): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData._context.dynamicInitialData = callback;
    return this;
  }

  public setFlipCounts(count: number): SmzCardsFlipCardBuilder<TData, TBuilder> {

    if (this.templateData._context.flipBehavior === 'toggle') {
      throw Error('You can\'t call setFlipCounts() while flipBehavior is set to toggle');
    }

    this.templateData._context.setCounts(count);
    return this;
  }

  public setToggleBehavior(count: number): SmzCardsFlipCardBuilder<TData, TBuilder> {

    if (count <= 0) {
      throw Error('You can\'t call setToggleBehavior() with count lower than 1');
    }

    this.templateData._context.flipBehavior = 'toggle';
    this.templateData._context.setCounts(count);

    return this;
  }

  public enableAtLeastOneSelectedBehavior(): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData._context.unselectBehavior = 'at-least-one-flipped';
    return this;
  }

  public setCardSize(width: string, height: string): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.width = width;
    this.templateData.height = height;
    return this;
  }

  public setMenuLocation(card: 'front' | 'back'): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.menuLocation = card;
    return this;
  }

  public setButtonsLocation(card: 'front' | 'back'): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.buttonsLocation = card;
    return this;
  }

  public setCardStyles(cardStyleClass: string): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.cardStyleClass = cardStyleClass;
    return this;
  }

  public setContentStyles(contentStyleClass: string): SmzCardsFlipCardBuilder<TData, TBuilder> {
    this.templateData.contentStyleClass = contentStyleClass;
    return this;
  }

  public front(): SmzCardsFlipCardSideBuilder<TData, TBuilder> {
    this.templateData.front = {} as SmzFlipCardSide<TData>;
    return new SmzCardsFlipCardSideBuilder<TData, TBuilder>(this.builderRef, this, this.templateData.front);
  }

  public back(): SmzCardsFlipCardSideBuilder<TData, TBuilder> {
    this.templateData.back = {} as SmzFlipCardSide<TData>;
    return new SmzCardsFlipCardSideBuilder<TData, TBuilder>(this.builderRef, this, this.templateData.back);
  }

  public get template(): SmzCardsTemplateBuilder<TData, TBuilder> {
    return this.parentBuilder;
  }

}

export class SmzCardsFlipCardSideBuilder<TData, TBuilder> extends SmzBuilderUtilities<SmzCardsFlipCardSideBuilder<TData, TBuilder>> {
  protected override that = this;
  constructor(private sideBuilderRef: TBuilder, private flipCardBuilderRef: SmzCardsFlipCardBuilder<TData, TBuilder>, private sideData: SmzFlipCardSide<TData>) {
    super();
  }

  public image(dataPath: string): SmzCardsImageBuilder<TData, TBuilder, SmzCardsFlipCardSideBuilder<TData, TBuilder>> {
    this.sideData.image = {} as SmzCardsImageContent<TData>;
    const baseImageStyles = ' w-full h-full';
    return new SmzCardsImageBuilder<TData, TBuilder, SmzCardsFlipCardSideBuilder<TData, TBuilder>>(this.sideBuilderRef, this, this.sideData.image, dataPath, baseImageStyles, dataPath);
  }

  public component(component: Type<unknown>): SmzCardsComponentBuilder<TData, TBuilder, SmzCardsFlipCardSideBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsComponentContent<TData>;
    this.sideData.component = content;
    return new SmzCardsComponentBuilder<TData, TBuilder, SmzCardsFlipCardSideBuilder<TData, TBuilder>>(this.sideBuilderRef, this, content, component);
  }

  public html(html: string): SmzCardsFlipCardSideBuilder<TData, TBuilder> {
    this.sideData.html = html;
    return this;
  }

  public get front(): SmzCardsFlipCardBuilder<TData, TBuilder> {
    return this.flipCardBuilderRef;
  }

  public get back(): SmzCardsFlipCardBuilder<TData, TBuilder> {
    return this.flipCardBuilderRef;
  }
}