import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentSpacer } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellSpacerBuilder extends SmzDocumentBaseCellBuilder<SmzCellSpacerBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentSpacer,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.dividers;
    cellData.styles = defaultConfig.container;
  }

  public overrideStyles(styleClass: string): SmzCellSpacerBuilder {
    this.cellData.styles = styleClass;
    return this.that;
  }

  public setSpacerHeight(height: string): SmzCellSpacerBuilder {
    this.cellData.height = height;
    return this.that;
  }

}