/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- cloneDeep(documentState.config) */
import cloneDeep from 'lodash-es/cloneDeep';
import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentComponent } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder, SmzDocumentWidthTypes } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellComponentBuilder extends SmzDocumentBaseCellBuilder<SmzCellComponentBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentComponent,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);
    cellData.container = { styles: defaultConfig.components.container };
  }

  public addInput(input: string, data: unknown): SmzCellComponentBuilder {
    this.cellData.content.component.inputs.push({ input, data });
    return this;
  }

  public addOutput(output: string, callback: (data: unknown) => void): SmzCellComponentBuilder {
    this.cellData.content.component.outputs.push({ output, callback });
    return this;
  }

  public overrideContainerStyles(styleClass: string): SmzCellComponentBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellComponentBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellComponentBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public setContainerBackgroundColor(color: string): SmzCellComponentBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public override setWidth(width: SmzDocumentWidthTypes): SmzCellComponentBuilder {
    const newStyle = width === 'auto' ? 'flex-1' : `${width}`;
    this.cellData.flexWidth = newStyle;
    return this;
  }



}