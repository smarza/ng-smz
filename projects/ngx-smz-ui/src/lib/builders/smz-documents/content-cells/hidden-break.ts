import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentHiddenBreak } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellHiddenBreakBuilder extends SmzDocumentBaseCellBuilder<SmzCellHiddenBreakBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentHiddenBreak,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.dividers;
    cellData.styles = defaultConfig.container;
  }

  public overrideStyles(styleClass: string): SmzCellHiddenBreakBuilder {
    this.cellData.styles = styleClass;
    return this.that;
  }

  public overrideOverlapStyles(styleClass: string): SmzCellHiddenBreakBuilder {
    this.cellData.overlapStyles = styleClass;
    return this.that;
  }

  public setHiddenBreakHeight(height: string): SmzCellHiddenBreakBuilder {
    this.cellData.height = height;
    return this.that;
  }

}