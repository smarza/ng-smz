import { SmzCardsComponentContent, SmzCardsImageContent, SmzCardsTextContent } from '../../../modules/smz-cards/models/smz-cards-contents';
import { ImageWithDetailsTemplate, SmzCardsTemplate } from '../../../modules/smz-cards/models/smz-cards-templates';
import { SmzCardsComponentBuilder, SmzCardsImageBuilder, SmzCardsTextBuilder } from '../column-builder';
import { SmzCardsTemplateBuilder } from '../template-builder';
import { SmzCardsBaseTemplateBuilder } from './base-card-type.builder';

import { Type } from '@angular/core';

export class SmzCardsImageWithDetailsBuilder<TData, TBuilder> extends SmzCardsBaseTemplateBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
  constructor(protected override builderRef: TBuilder, protected override parentTemplateBuilder: SmzCardsTemplateBuilder<TData, TBuilder>, protected override templateData: ImageWithDetailsTemplate<TData>) {
    super(builderRef, parentTemplateBuilder, templateData);
    templateData.type = SmzCardsTemplate.IMAGE_WITH_DETAILS;
    templateData.tags = [];
    templateData.components = [];
    templateData.others = [];
  }

  public setCardStyles(cardStyleClass: string): SmzCardsImageWithDetailsBuilder<TData, TBuilder> {
    this.templateData.cardStyleClass = cardStyleClass;
    return this;
  }

  public setContentStyles(contentStyleClass: string): SmzCardsImageWithDetailsBuilder<TData, TBuilder> {
    this.templateData.contentStyleClass = contentStyleClass;
    return this;
  }

  public image(dataPath: string): SmzCardsImageBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    this.templateData.image = {} as SmzCardsImageContent<TData>;
    const baseImageStyles = ' h-ui-card-list-item-image w-full object-cover rounded-ui-card-list-item-image border-0';
    return new SmzCardsImageBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, this.templateData.image, dataPath, baseImageStyles, dataPath);
  }

  public title(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    this.templateData.title = {} as SmzCardsTextContent<TData>;
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, this.templateData.title as SmzCardsTextContent<TData>, dataPath);
  }

  public subTitle(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    this.templateData.subTitle = {} as SmzCardsTextContent<TData>;
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, this.templateData.subTitle as SmzCardsTextContent<TData>, dataPath);
  }

  public addTag(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsTextContent<TData>;
    this.templateData.tags.push(content);
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, content, dataPath);
  }

  public addComponent(component: Type<unknown>): SmzCardsComponentBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsComponentContent<TData>;
    this.templateData.components.push(content);
    return new SmzCardsComponentBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, content, component);
  }

  public addText(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsTextContent<TData>;
    this.templateData.others.push(content);
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsImageWithDetailsBuilder<TData, TBuilder>>(this.builderRef, this, content, dataPath);
  }

}