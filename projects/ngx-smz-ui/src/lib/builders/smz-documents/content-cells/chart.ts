/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- cloneDeep(documentState.config) */
import cloneDeep from 'lodash-es/cloneDeep';
import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentChart } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder, SmzDocumentWidthTypes } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellChartBuilder extends SmzDocumentBaseCellBuilder<SmzCellChartBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentChart,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);
    cellData.container = { styles: defaultConfig.charts.container };
  }

  public overrideContainerStyles(styleClass: string): SmzCellChartBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellChartBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellChartBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public setContainerBackgroundColor(color: string): SmzCellChartBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public override setWidth(width: SmzDocumentWidthTypes): SmzCellChartBuilder {
    const newStyle = width === 'auto' ? 'flex-1' : `${width}`;
    this.cellData.flexWidth = newStyle;
    return this;
  }

  public override setHeight(height: string): SmzCellChartBuilder {
    this.cellRef.height = height;
    this.cellData.height = height;
    return this.that;
  }

}