import { SmzCardView } from '../../modules/smz-cards/models/smz-cards-state';
import { FlipCardTemplate, ImageWithDetailsTemplate, InfoATemplate, RawTemplate, SmzCardsTemplates } from '../../modules/smz-cards/models/smz-cards-templates';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzCardsBuilder } from './state-builder';
import { SmzCardsInfoABuilder } from './types/info-a-builder';
import { SmzCardsImageWithDetailsBuilder } from './types/image-with-details-builder';
import { SmzCardsFlipCardBuilder } from './types/flip-card-builder';
import { SmzCardsRawBuilder } from './types/raw-builder';


export class SmzCardViewBuilder<TData> extends SmzBuilderUtilities<SmzCardViewBuilder<TData>> {
  protected override that = this;
  constructor(private cardsBuilderRef: SmzCardsBuilder<TData>, private viewData: SmzCardView, private layoutMode: 'grid' | 'list') {
    super();

    this.viewData.isVisible = true;
  }

  public useAsDefault(): SmzCardViewBuilder<TData> {
    (this.cardsBuilderRef as SmzCardsBuilder<TData>).cardsState.view.layout = this.layoutMode;
    return this;
  }

  public setLayout(styleClass: string): SmzCardViewBuilder<TData> {
    this.viewData.styleClass.layout = styleClass;
    return this;
  }

  public setPadding(styleClass: string): SmzCardViewBuilder<TData> {
    this.viewData.styleClass.padding = styleClass;
    return this;
  }

  public setStyles(styleClass: string): SmzCardViewBuilder<TData> {
    this.viewData.styleClass.general = styleClass;
    return this;
  }

  public get cards(): SmzCardsBuilder<TData> {

    const styles = this.viewData.styleClass;
    this.viewData.styleClass.all = `${styles.layout} ${styles.padding} ${styles.general}`;

    return this.cardsBuilderRef;
  }
}

export class SmzCardsTemplateBuilder<TData, TBuilder> extends SmzBuilderUtilities<SmzCardsTemplateBuilder<TData, TBuilder>> {
  protected override that = this;
  private hasTemplate = false;
  constructor(private builderRef: TBuilder, private templateData: SmzCardsTemplates<TData>) {
    super();
  }

  public raw(): SmzCardsRawBuilder<TData, TBuilder> {
    if (this.hasTemplate) {
      throw Error('[Smz Cards] You cannot set more than one templete.');
    }
    this.hasTemplate = true;
    return new SmzCardsRawBuilder(this.builderRef, this, this.templateData as RawTemplate<TData>);
  }

  public imageWithDetails(): SmzCardsImageWithDetailsBuilder<TData, TBuilder> {
    if (this.hasTemplate) {
      throw Error('[Smz Cards] You cannot set more than one templete.');
    }
    this.hasTemplate = true;
    return new SmzCardsImageWithDetailsBuilder(this.builderRef, this, this.templateData as ImageWithDetailsTemplate<TData>);
  }

  public infoA(): SmzCardsInfoABuilder<TData, TBuilder> {
    if (this.hasTemplate) {
      throw Error('[Smz Cards] You cannot set more than one templete.');
    }
    this.hasTemplate = true;
    return new SmzCardsInfoABuilder(this.builderRef, this, this.templateData as InfoATemplate<TData>);
  }

  public get cards(): TBuilder {
    return this.builderRef;
  }

  public flipCard(): SmzCardsFlipCardBuilder<TData, TBuilder> {
    if (this.hasTemplate) {
      throw Error('[Smz Cards] You cannot set more than one templete.');
    }
    this.hasTemplate = true;
    return new SmzCardsFlipCardBuilder(this.builderRef, this, this.templateData as FlipCardTemplate<TData>);
  }
}