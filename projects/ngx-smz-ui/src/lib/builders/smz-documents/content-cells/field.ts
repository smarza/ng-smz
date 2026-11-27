import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentField } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';


export class SmzCellFieldBuilder extends SmzDocumentBaseCellBuilder<SmzCellFieldBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentField,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.fields;
    cellData.container = { styles: defaultConfig.container };
    cellData.label.styles = defaultConfig.label;
    cellData.text.styles = defaultConfig.text;
  }

  public overrideContainerStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public overrideLabelStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.label.styles = styleClass;
    return this.that;
  }

  public overrideTextStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.text.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellFieldBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public addLabelStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.label.styles += ' ' + styleClass;
    return this.that;
  }

  public addTextStyles(styleClass: string): SmzCellFieldBuilder {
    this.cellData.text.styles += ' ' + styleClass;
    return this.that;
  }

  public setBackgroundColor(color: string): SmzCellFieldBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public setLabelColor(color: string): SmzCellFieldBuilder {
    this.cellData.label.color = `${color} !important`;
    return this.that;
  }

  public setTextColor(color: string): SmzCellFieldBuilder {

    if (this.cellData.text.color !== null && this.cellData.text.color !== undefined) {
      throw new Error(`You already set the text color on field: ${this.cellData.text.value}.`);
    }

    this.cellData.text.color = `${color} !important`;
    return this.that;
  }

  public useCentralized(): SmzCellFieldBuilder {
    this.cellData.container.styles += ' items-center';
    this.cellData.label.styles += ' text-center';
    this.cellData.text.styles += ' text-center';
    return this.that;
  }

  public useBold(): SmzCellFieldBuilder {
    this.cellData.text.fontWeight = '700 !important';
    return this.that;
  }

  public useAlert(): SmzCellFieldBuilder {

    if (this.cellData.text.color !== null && this.cellData.text.color !== undefined) {
      throw new Error(`You can't use alert on field: ${this.cellData.text.value}, because it will override your previous text color choice (setTextColor).`);
    }

    this.cellData.text.color = 'var(--smz-document-field-alert-color, red) !important';
    return this.that;
  }

}