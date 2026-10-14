/* eslint-disable @typescript-eslint/no-unsafe-call -- cloneDeep(defaultColumn) */
import { cloneDeep } from 'lodash-es';
import { SmzExcelDataDefinitions, SmzExcelFontDefinitions, SmzExcelSortOrderDefinitions } from '../../modules/smz-excels/models/smz-excel-definitions';
import { SmzExcelColumn, SmzExcelState, SmzExcelTableSheet } from '../../modules/smz-excels/models/smz-excel-table';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzExcelsTableColumnAutoDetectBuilder, SmzExcelsTableColumnDateBuilder, SmzExcelsTableColumnHyperlinkBuilder, SmzExcelsTableColumnNumberBuilder, SmzExcelsTableColumnTextBuilder } from './excels-table-base-column-content';
import { SmzExcelsTablesBuilder } from './excels-tables';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

export class SmzExcelsTableColumnsBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnsBuilder> {

  protected override that = this;
  private dataPropertiesRef: string[] = [];
  private defaultColumn: SmzExcelColumn = {
    data: [],
    style: {
      font: SmzExcelFontDefinitions.Calibri,
      fontSize: 12,
      bold: false,
      italic: false,
      underline: false,
      fontColor: null
    },
    dataType: SmzExcelDataDefinitions.Text,
    dataFormat: undefined,
    maxWidth: undefined,
    hasSubTotal: false,
    isMultilined: false,
    newLineSeparator: ''
  };

  constructor(
    private builderRef: SmzExcelsTablesBuilder,
    public excelStateRef: SmzExcelState,
    private sheetStateRef: SmzExcelTableSheet
  ) {
    super();
  }

  public auto(
    dataPropertyPath: string,
    header: string,
    _sort?: SmzExcelSortOrderDefinitions // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzExcelsTableColumnAutoDetectBuilder {

    this.sheetStateRef.header.data.push(header);
    this.dataPropertiesRef.push(dataPropertyPath);

    const column: SmzExcelColumn = { ...cloneDeep(this.defaultColumn) as SmzExcelColumn };

    this.sheetStateRef.columns.push(column);

    return new SmzExcelsTableColumnAutoDetectBuilder(this, column);
  }


  public text(
    dataPropertyPath: string,
    header: string,
    _sort?: SmzExcelSortOrderDefinitions // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzExcelsTableColumnTextBuilder {

    this.sheetStateRef.header.data.push(header);
    this.dataPropertiesRef.push(dataPropertyPath);

    const column: SmzExcelColumn = { ...cloneDeep(this.defaultColumn) as SmzExcelColumn };

    this.sheetStateRef.columns.push(column);

    return new SmzExcelsTableColumnTextBuilder(this, column);
  }

  public number(
    dataPropertyPath: string,
    header: string,
    _sort?: SmzExcelSortOrderDefinitions // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzExcelsTableColumnNumberBuilder {

    this.sheetStateRef.header.data.push(header);
    this.dataPropertiesRef.push(dataPropertyPath);

    const column: SmzExcelColumn = { ...cloneDeep(this.defaultColumn) as SmzExcelColumn };

    this.sheetStateRef.columns.push(column);

    return new SmzExcelsTableColumnNumberBuilder(this, column);
  }

  public hyperlink(
    dataPropertyPath: string,
    header: string,
    _sort?: SmzExcelSortOrderDefinitions // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzExcelsTableColumnHyperlinkBuilder {

    this.sheetStateRef.header.data.push(header);
    this.dataPropertiesRef.push(dataPropertyPath);

    const column: SmzExcelColumn = { ...cloneDeep(this.defaultColumn) as SmzExcelColumn };

    this.sheetStateRef.columns.push(column);

    return new SmzExcelsTableColumnHyperlinkBuilder(this, column);
  }

  public date(
    dataPropertyPath: string,
    header: string,
    _sort?: SmzExcelSortOrderDefinitions // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzExcelsTableColumnDateBuilder {

    this.sheetStateRef.header.data.push(header);
    this.dataPropertiesRef.push(dataPropertyPath);

    const column: SmzExcelColumn = { ...cloneDeep(this.defaultColumn) as SmzExcelColumn };

    this.sheetStateRef.columns.push(column);

    return new SmzExcelsTableColumnDateBuilder(this, column);
  }

  public setData(items: unknown[]): SmzExcelsTableColumnsBuilder {

    if (this.excelStateRef.isDebug) {
      /* eslint-disable no-console -- debug only */
      console.log('SmzExcelsTableColumnsBuilder > setData');
      console.log('items', items);
      console.log('dataPropertiesRef', this.dataPropertiesRef);
      console.log('this', this);
      /* eslint-enable no-console */
    }

    if (this.dataPropertiesRef.length === 0) {
      throw new Error('Excel Builder => You need to set at least one column before set the data.');
    }

    try {
      this.dataPropertiesRef.forEach((propertyPath, index) => {
        this.sheetStateRef.columns[index].data = items
          .map((x: unknown) => (SmzObjectUtils.resolveFieldData(x, propertyPath) as unknown)?.toString() ?? '');
      });
    }
    catch (error) {
      /* eslint-disable no-console -- debug/warn */
      console.warn('Can\'t resolve all items on SmzExcelsTableColumnsBuilder.setData()', error);
      console.log('items', items);
      console.log('dataPropertiesRef', this.dataPropertiesRef);
      console.log('this', this);
      /* eslint-enable no-console */
    }

    return this;
  }

  public get table(): SmzExcelsTablesBuilder {
    return this.builderRef;
  }
}
