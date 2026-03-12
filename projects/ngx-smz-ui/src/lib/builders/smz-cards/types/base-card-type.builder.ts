import { SmzCardsTemplates } from '../../../modules/smz-cards/models/smz-cards-templates';
import { SmzCardsTemplateBuilder } from '../template-builder';

export abstract class SmzCardsBaseTemplateBuilder<TData, TBuilder, T extends SmzCardsBaseTemplateBuilder<TData, TBuilder, T>> {

  constructor(protected builderRef: TBuilder, protected parentTemplateBuilder: SmzCardsTemplateBuilder<TData, TBuilder>, protected templateData: SmzCardsTemplates<TData>) {
  }

  public get template(): SmzCardsTemplateBuilder<TData, TBuilder> {
    return this.parentTemplateBuilder;
  }
}

