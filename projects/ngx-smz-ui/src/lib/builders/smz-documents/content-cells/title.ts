import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentTitle } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellTitleBuilder extends SmzDocumentBaseCellBuilder<SmzCellTitleBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentTitle,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.titles;
    cellData.container = { styles: defaultConfig.container };
    cellData.text.styles = defaultConfig.text;
  }

  public overrideContainerStyles(styleClass: string): SmzCellTitleBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public overrideTextStyles(styleClass: string): SmzCellTitleBuilder {
    this.cellData.text.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellTitleBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellTitleBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public addTextStyles(styleClass: string): SmzCellTitleBuilder {
    this.cellData.text.styles += ' ' + styleClass;
    return this.that;
  }

  public setBackgroundColor(color: string): SmzCellTitleBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public setTextColor(color: string): SmzCellTitleBuilder {
    this.cellData.text.color = `${color} !important`;
    return this.that;
  }

}