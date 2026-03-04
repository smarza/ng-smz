import { SmzExcelState, SmzExcelTableSheet } from '../../modules/smz-excels/models/smz-excel-table';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzExcelsBuilder } from './excels-builder';
import { SmzExcelsTablesBuilder } from './excels-tables';

export class SmzExcelsSheetsBuilder extends SmzBuilderUtilities<SmzExcelsSheetsBuilder> {

  protected override that = this;

  constructor(
    private builderRef: SmzExcelsBuilder,
    private excelStateRef: SmzExcelState,
    private sheetStateRef: SmzExcelTableSheet
  ) {
    super();
  }

  public setColor(hexColor: string): SmzExcelsSheetsBuilder {
    this.sheetStateRef.tabColor = hexColor;
    return this;
  }

  public table(): SmzExcelsTablesBuilder {
    return new SmzExcelsTablesBuilder(this, this.excelStateRef, this.sheetStateRef);
  }

  public get excels(): SmzExcelsBuilder {
    return this.builderRef;
  }
}
