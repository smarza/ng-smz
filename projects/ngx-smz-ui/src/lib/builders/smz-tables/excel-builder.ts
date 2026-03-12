import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzTableBuilder } from './state-builder';

export class SmzTableExcelBuilder<TData> extends SmzBuilderUtilities<SmzTableExcelBuilder<TData>> {

  protected override that = this;
  constructor(private builderRef: SmzTableBuilder<TData>) {
    super();

    this.builderRef.tableState.caption.isVisible = true;
    this.builderRef.tableState.caption.exportToExcel.isButtonVisible = true;

  }

  public setFilename(filename: string): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.filename = filename;
    return this.that;
  }

  public useHyperlinkAsHtml(): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.exportHyperLinkAsHtml = true;
    return this.that;
  }

  public setDateFormat(format: string): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.globalDateFormat = format;
    return this.that;
  }

  public setGlobalNewLineSeparator(separator: string): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.globalNewLineSeparator = separator;
    return this.that;
  }

  public setMaxFilenameLength(length: number): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.maxFilenameLength = length;
    return this.that;
  }

  public setShortenSuffix(suffix: string): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.maxFilenameShortenSuffix = suffix;
    return this.that;
  }

  public setUserAsAuthor(): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.includeUserAsAuthor = true;
    return this.that;
  }

  public setSheetName(sheetName: string): SmzTableExcelBuilder<TData> {
    this.builderRef.tableState.caption.exportToExcel.sheetName = sheetName;
    return this.that;
  }

  public get excel(): SmzTableBuilder<TData> {
    return this.builderRef;
  }
}
