import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentPageBreak } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellPageBreakBuilder extends SmzDocumentBaseCellBuilder<SmzCellPageBreakBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentPageBreak,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
  }

}