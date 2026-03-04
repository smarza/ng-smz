import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentSubTitle } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';


export class SmzCellSubTitleBuilder extends SmzDocumentBaseCellBuilder<SmzCellSubTitleBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentSubTitle,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.subTitles;
    cellData.container = { styles: defaultConfig.container };
    cellData.text.styles = defaultConfig.text;
  }

  public overrideContainerStyles(styleClass: string): SmzCellSubTitleBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public overrideTextStyles(styleClass: string): SmzCellSubTitleBuilder {
    this.cellData.text.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellSubTitleBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellSubTitleBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public addTextStyles(styleClass: string): SmzCellSubTitleBuilder {
    this.cellData.text.styles += ' ' + styleClass;
    return this.that;
  }

  public setBackgroundColor(color: string): SmzCellSubTitleBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public setTextColor(color: string): SmzCellSubTitleBuilder {
    this.cellData.text.color = `${color} !important`;
    return this.that;
  }

}