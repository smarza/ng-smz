import { SmzCardsTextContent } from '../../../modules/smz-cards/models/smz-cards-contents';
import { InfoATemplate, SmzCardsTemplate } from '../../../modules/smz-cards/models/smz-cards-templates';
import { SmzCardsTextBuilder } from '../column-builder';
import { SmzCardsTemplateBuilder } from '../template-builder';
import { SmzCardsBaseTemplateBuilder } from './base-card-type.builder';

export class SmzCardsInfoABuilder<TData, TBuilder> extends SmzCardsBaseTemplateBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>> {
  private bulletStyleClassPrivate: string | undefined;
  constructor(protected override builderRef: TBuilder, protected override parentTemplateBuilder: SmzCardsTemplateBuilder<TData, TBuilder>, protected override templateData: InfoATemplate<TData>) {
    super(builderRef, parentTemplateBuilder, templateData);

    templateData.type = SmzCardsTemplate.INFO_A;
    templateData.tags = [];
    templateData.infos = [];
    templateData.tagsContainerStyleClass = 'gap-2 mt-2';
    templateData.infosContainerStyleClass = ' mt-2 gap-3';
  }

  public setTagsContainerStyleClass(styleClass: string): SmzCardsInfoABuilder<TData, TBuilder> {
    this.templateData.tagsContainerStyleClass = styleClass;
    return this;
  }

  public setInfosContainerStyleClass(styleClass: string): SmzCardsInfoABuilder<TData, TBuilder> {
    this.templateData.infosContainerStyleClass = styleClass;
    return this;
  }

  public setVerticalBarStyles(verticalBarStyleClass: string): SmzCardsInfoABuilder<TData, TBuilder> {
    this.templateData.verticalBarStyleClass = verticalBarStyleClass;
    return this;
  }

  public setCardStyles(cardStyleClass: string): SmzCardsInfoABuilder<TData, TBuilder> {
    this.templateData.cardStyleClass = cardStyleClass;
    return this;
  }

  public setBulletsStyles(bulletStyleClass: string): SmzCardsInfoABuilder<TData, TBuilder> {
    this.bulletStyleClassPrivate = bulletStyleClass;

    return this;
  }

  public title(dataPath: string, caption: string = ''): SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>> {
    this.templateData.title = {
      caption,
      content: {} as SmzCardsTextContent<TData>
    };
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>>(this.builderRef, this, this.templateData.title.content, dataPath);
  }

  public subTitle(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>> {
    this.templateData.subTitle = {} as SmzCardsTextContent<TData>;
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>>(this.builderRef, this, this.templateData.subTitle, dataPath);
  }

  public addTag(dataPath: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>> {
    const content = {} as SmzCardsTextContent<TData>;
    this.templateData.tags.push(content);
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>>(this.builderRef, this, content, dataPath);
  }

  public addInfo(dataPath: string, caption: string = '', bulletStyleClass?: string): SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>> {
    const info = {
      caption,
      bulletStyleClass,
      content: {} as SmzCardsTextContent<TData>
    };
    this.templateData.infos.push(info);
    return new SmzCardsTextBuilder<TData, TBuilder, SmzCardsInfoABuilder<TData, TBuilder>>(this.builderRef, this, info.content, dataPath);
  }

  public override get template(): SmzCardsTemplateBuilder<TData, TBuilder> {

    if (this.bulletStyleClassPrivate !== null && this.bulletStyleClassPrivate !== undefined) {
      if (this.templateData.infos.length === 0) {
        throw Error('[Smz Cards] You can\'t call \'setBullets\' because there is no info yet.');
      }

      this.templateData.infos
        .filter((x: { bulletStyleClass?: string }) => x.bulletStyleClass === null || x.bulletStyleClass === undefined)
        .forEach((x: { bulletStyleClass?: string }) => { x.bulletStyleClass = this.bulletStyleClassPrivate; });
    }

    return this.parentTemplateBuilder;
  }

}

