/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- cloneDeep(documentState.config) */
import { SmzDocumentCell, SmzDocumentRow, SmzDocumentContent } from '../../modules/smz-documents/models/smz-document';
import {
  SmzDocumentTitle, SmzDocumentFeatureDefinitions, SmzDocumentDivider, SmzDocumentField,
  SmzDocumentImage, SmzDocumentSpacer, SmzDocumentSubTitle, SmzDocumentFieldsGroup,
  SmzDocumentTable, SmzDocumentChart, SmzDocumentPageBreak, SmzDocumentComponent, SmzDocumentHiddenBreak
} from '../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBuilder } from './document-builder';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzChart } from '../../modules/smz-charts/models/chart';
import { cloneDeep } from 'lodash-es';
import { SmzCellChartBuilder } from './content-cells/chart';
import { SmzCellTableBuilder } from './content-cells/table';
import { SmzCellTitleBuilder } from './content-cells/title';
import { SmzCellDividerBuilder } from './content-cells/divider';
import { SmzCellFieldBuilder } from './content-cells/field';
import { SmzCellFieldsGroupBuilder } from './content-cells/fields-group';
import { SmzCellImageBuilder } from './content-cells/image';
import { SmzCellPageBreakBuilder } from './content-cells/page-break';
import { SmzCellSpacerBuilder } from './content-cells/spacer';
import { SmzCellSubTitleBuilder } from './content-cells/sub-title';
import { SmzCellComponentBuilder } from './content-cells/component';
import { SmzInjectableComponent } from '../../common/modules/inject-content/models/injectable.model';
import { SmzCellHiddenBreakBuilder } from './content-cells/hidden-break';
import { generateGUID } from '../../common/utils/guid-generator';
import { Type } from '@angular/core';

export class SmzDocumentContentBuilder extends SmzBuilderUtilities<SmzDocumentContentBuilder> {
  protected override that = this;
  constructor(private documentBuilderRef: SmzDocumentBuilder, private contentData: SmzDocumentContent) {
    super();
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);
    contentData.container = { styles: defaultConfig.contents.container };
    contentData.breakPage = { enabled: false, overlap: 0 };

    if (this.documentBuilderRef.documentState.isDebug) {
      this.contentData.container.styles += ' border-dashed border-2 border-violet-500';
    }
  }

  public pageBreak(): SmzDocumentContentBuilder {
    if (this.documentBuilderRef.documentState.renderer === 'jspdf') {
      throw new Error('Page Break doen\'t work with jspdf renderer');
    }

    this.contentData.breakPage.enabled = true;
    this.contentData.breakPage.overlap = this.documentBuilderRef.documentState.export.pageOverlapCompensation
      * this.documentBuilderRef.documentState.contents.filter(x => x.breakPage.enabled).length;

    return this.that;
  }

  public row(): SmzDocumentRowBuilder {
    const row: SmzDocumentRow = { id: generateGUID(), cells: [] };
    this.contentData.rows.push(row);
    return new SmzDocumentRowBuilder(this, row, this.documentBuilderRef, this.contentData);
  }

  public overrideContainerStyles(styleClass: string): SmzDocumentContentBuilder {
    this.contentData.container.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzDocumentContentBuilder {
    this.contentData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useFixedLayout(): SmzDocumentContentBuilder {
    return this.addContainerStyles('table-fixed');
  }

  public get document(): SmzDocumentBuilder {
    return this.documentBuilderRef;
  }
}
export class SmzDocumentRowBuilder extends SmzBuilderUtilities<SmzDocumentRowBuilder> {
  protected override that = this;
  constructor(
    private contentBuilderRef: SmzDocumentContentBuilder,
    private rowData: SmzDocumentRow,
    private documentBuilderRef: SmzDocumentBuilder,
    private contentData: SmzDocumentContent
  ) {
    super();
  }

  public title(text: string): SmzCellTitleBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentTitle = { type: SmzDocumentFeatureDefinitions.TITLE, text: { value: text } };
    cell.data = item;
    return new SmzCellTitleBuilder(this, cell, item, this.documentBuilderRef);
  }

  public divider(): SmzCellDividerBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentDivider = { type: SmzDocumentFeatureDefinitions.DIVIDER };
    cell.data = item;
    return new SmzCellDividerBuilder(this, cell, item, this.documentBuilderRef);
  }

  public pageBreak(): SmzCellPageBreakBuilder {
    if (this.documentBuilderRef.documentState.renderer === 'jspdf') {
      throw new Error('Page Break doen\'t work with jspdf renderer');
    }

    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentPageBreak = { type: SmzDocumentFeatureDefinitions.PAGE_BREAK };
    cell.data = item;

    return new SmzCellPageBreakBuilder(this, cell, item, this.documentBuilderRef);
  }

  public field(text: string, label?: string): SmzCellFieldBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentField = { type: SmzDocumentFeatureDefinitions.FIELD, text: { value: text }, label: { value: label, isVisible: label !== null && label !== undefined } };
    cell.data = item;
    return new SmzCellFieldBuilder(this, cell, item, this.documentBuilderRef);
  }

  public image(src: string): SmzCellImageBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentImage = { type: SmzDocumentFeatureDefinitions.IMAGE, image: { src, width: '100%' } };
    cell.data = item;
    return new SmzCellImageBuilder(this, cell, item, this.documentBuilderRef);
  }

  public spacer(): SmzCellSpacerBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentSpacer = { type: SmzDocumentFeatureDefinitions.SPACER, height: '100%' };
    cell.data = item;
    return new SmzCellSpacerBuilder(this, cell, item, this.documentBuilderRef);
  }

  public hiddenBreak(): SmzCellHiddenBreakBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentHiddenBreak = { type: SmzDocumentFeatureDefinitions.HIDDEN_BREAK, height: '100%' };
    cell.data = item;
    return new SmzCellHiddenBreakBuilder(this, cell, item, this.documentBuilderRef);
  }

  public subTitle(text: string): SmzCellSubTitleBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentSubTitle = { type: SmzDocumentFeatureDefinitions.SUB_TITLE, text: { value: text } };
    cell.data = item;
    return new SmzCellSubTitleBuilder(this, cell, item, this.documentBuilderRef);
  }

  public group(): SmzCellFieldsGroupBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentFieldsGroup = { type: SmzDocumentFeatureDefinitions.FIELDS_GROUP, fields: [] };
    cell.data = item;
    return new SmzCellFieldsGroupBuilder(this, cell, item, this.documentBuilderRef);
  }

  public table(): SmzCellTableBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentTable = { type: SmzDocumentFeatureDefinitions.TABLE };
    cell.data = item;
    return new SmzCellTableBuilder(this, cell, item, this.documentBuilderRef);
  }

  public chart(chartData: SmzChart): SmzCellChartBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const item: SmzDocumentChart = { type: SmzDocumentFeatureDefinitions.CHART, content: { chartData }, flexWidth: 'flex-1', height: undefined };
    cell.data = item;
    return new SmzCellChartBuilder(this, cell, item, this.documentBuilderRef);
  }

  public component(component: unknown): SmzCellComponentBuilder {
    const cell: SmzDocumentCell = { colspan: 1, rowspan: 1, height: '100%', width: 'auto', data: null };
    this.rowData.cells.push(cell);
    const injectable: SmzInjectableComponent = { component: component as unknown as Type<unknown>, inputs: [], outputs: [], styleClass: 'w-full h-full' };
    const item: SmzDocumentComponent = { type: SmzDocumentFeatureDefinitions.COMPONENT, content: { component: injectable }, flexWidth: 'flex-1' };
    cell.data = item;
    return new SmzCellComponentBuilder(this, cell, item, this.documentBuilderRef);
  }

  public get content(): SmzDocumentContentBuilder {
    // Linha sem células (por exemplo, criada num bloco `.if(false)`): soma 0 em vez de lançar.
    const colsCount = this.rowData.cells.map(x => x.colspan).reduce((a, b) => (a + b), 0);
    const currentIndex = this.contentData.rows.findIndex(x => x.id === this.rowData.id);
    const rowsBefore = this.contentData.rows.slice(0, currentIndex);

    let cellsMerging = 0;
    rowsBefore.reverse().forEach((rowItem, i) => {
      const test = rowItem.cells.filter(c => c.rowspan !== 1 && c.rowspan > i);
      if (test.length > 0) {
        cellsMerging += test.length;
      }
    });

    if ((colsCount + cellsMerging) > this.contentData.colsCount) {
      this.contentData.colsCount = colsCount;
    }
    return this.contentBuilderRef;
  }
}
