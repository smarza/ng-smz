import { Type } from '@angular/core';
import { SmzCardsComponentContent } from '../../../modules/smz-cards/models/smz-cards-contents';
import { RawTemplate, SmzCardsTemplate } from '../../../modules/smz-cards/models/smz-cards-templates';
import { SmzCardsComponentBuilder } from '../column-builder';
import { SmzCardsTemplateBuilder } from '../template-builder';
import { SmzCardsBaseTemplateBuilder } from './base-card-type.builder';

export class SmzCardsRawBuilder<TData, TBuilder> extends SmzCardsBaseTemplateBuilder<TData, TBuilder, SmzCardsRawBuilder<TData, TBuilder>> {
  constructor(protected override builderRef: TBuilder, protected override parentTemplateBuilder: SmzCardsTemplateBuilder<TData, TBuilder>, protected override templateData: RawTemplate<TData>) {
    super(builderRef, parentTemplateBuilder, templateData);
    templateData.type = SmzCardsTemplate.RAW;
  }

  public setList(component: Type<unknown>): SmzCardsComponentBuilder<TData, TBuilder, SmzCardsRawBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsComponentContent<TData>;
    this.templateData.listComponent = content;
    return new SmzCardsComponentBuilder<TData, TBuilder, SmzCardsRawBuilder<TData, TBuilder>>(this.builderRef, this, content, component);
  }

  public setGrid(component: Type<unknown>): SmzCardsComponentBuilder<TData, TBuilder, SmzCardsRawBuilder<TData, TBuilder>> {
    const content = {} as SmzCardsComponentContent<TData>;
    this.templateData.gridComponent = content;
    return new SmzCardsComponentBuilder<TData, TBuilder, SmzCardsRawBuilder<TData, TBuilder>>(this.builderRef, this, content, component);
  }

  public override get template(): SmzCardsTemplateBuilder<TData, TBuilder> {
    return this.parentTemplateBuilder;
  }

}