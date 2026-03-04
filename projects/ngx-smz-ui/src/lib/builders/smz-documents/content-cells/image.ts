import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentImage } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellImageBuilder extends SmzDocumentBaseCellBuilder<SmzCellImageBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentImage,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = this.documentBuilderRef.documentState.config.images;
    cellData.container = { styles: defaultConfig.container };
    cellData.image.styles = defaultConfig.styles;
  }

  public overrideContainerStyles(styleClass: string): SmzCellImageBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public overrideImageStyles(styleClass: string): SmzCellImageBuilder {
    this.cellData.image.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellImageBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellImageBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public addImageStyles(styleClass: string): SmzCellImageBuilder {
    this.cellData.image.styles += ' ' + styleClass;
    return this.that;
  }

  public setBackgroundColor(color: string): SmzCellImageBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public setImageWidth(width: string): SmzCellImageBuilder {
    this.cellData.image.width = width;
    return this.that;
  }

}