import { getCurrencySymbol, getLocaleCurrencyCode } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import { GlobalInjector } from '../../common/services/global-injector';
import { getWidthInPoints } from '../../modules/smz-excels/functions/smz-excel-convertions';
import { SmzExcelDataDefinitions } from '../../modules/smz-excels/models/smz-excel-definitions';
import { SmzExcelColumn } from '../../modules/smz-excels/models/smz-excel-table';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzExcelsTableColumnsBuilder } from './excels-table-columns';


export class SmzExcelsTableColumnTextBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnTextBuilder> {
  protected override that = this;

  constructor(protected columnsBuilderRef: SmzExcelsTableColumnsBuilder, protected columnStateRef: SmzExcelColumn) {
    super();

    this.columnStateRef.dataType = SmzExcelDataDefinitions.Text;
  }

  public setMaxWidthInPixels(maxWidth: number, resolution: number = undefined): SmzExcelsTableColumnTextBuilder {
    this.columnStateRef.maxWidth = getWidthInPoints(maxWidth, resolution);
    return this.that;
  }

  public setMaxWidthInPoints(maxWidth: number): SmzExcelsTableColumnTextBuilder {
    this.columnStateRef.maxWidth = maxWidth;
    return this.that;
  }

  public setAsMultilined(overrideNewlineSeparator?: string): SmzExcelsTableColumnTextBuilder {
    this.columnStateRef.isMultilined = true;
    this.columnStateRef.newLineSeparator = overrideNewlineSeparator ?? this.columnsBuilderRef.excelStateRef.workbookModel.globalColumnBehavior.newLineSeparator;
    return this.that;
  }

  public get column(): SmzExcelsTableColumnsBuilder {
    return this.columnsBuilderRef;
  }

}

export class SmzExcelsTableColumnDateBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnDateBuilder> {
  protected override that = this;

  constructor(protected columnsBuilderRef: SmzExcelsTableColumnsBuilder, protected columnStateRef: SmzExcelColumn) {
    super();

    this.columnStateRef.dataType = SmzExcelDataDefinitions.DateTime;
  }

  public setMaxWidthInPixels(maxWidth: number, resolution: number = undefined): SmzExcelsTableColumnDateBuilder {
    this.columnStateRef.maxWidth = getWidthInPoints(maxWidth, resolution);
    return this.that;
  }

  public setMaxWidthInPoints(maxWidth: number): SmzExcelsTableColumnDateBuilder {
    this.columnStateRef.maxWidth = maxWidth;
    return this.that;
  }

  public setDateFormat(dataFormat: string): SmzExcelsTableColumnDateBuilder {
    this.columnStateRef.dataFormat = dataFormat;
    return this.that;
  }

  public setAsMultilined(overrideNewlineSeparator?: string): SmzExcelsTableColumnDateBuilder {
    this.columnStateRef.isMultilined = true;
    this.columnStateRef.newLineSeparator = overrideNewlineSeparator ?? this.columnsBuilderRef.excelStateRef.workbookModel.globalColumnBehavior.newLineSeparator;
    return this.that;
  }

  public get column(): SmzExcelsTableColumnsBuilder {
    return this.columnsBuilderRef;
  }

}

export class SmzExcelsTableColumnAutoDetectBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnAutoDetectBuilder> {
  protected override that = this;

  constructor(protected columnsBuilderRef: SmzExcelsTableColumnsBuilder, protected columnStateRef: SmzExcelColumn) {
    super();

    this.columnStateRef.dataType = SmzExcelDataDefinitions.AutoDetect;
  }

  public setMaxWidthInPixels(maxWidth: number, resolution: number = undefined): SmzExcelsTableColumnAutoDetectBuilder {
    this.columnStateRef.maxWidth = getWidthInPoints(maxWidth, resolution);
    return this.that;
  }

  public setMaxWidthInPoints(maxWidth: number): SmzExcelsTableColumnAutoDetectBuilder {
    this.columnStateRef.maxWidth = maxWidth;
    return this.that;
  }

  public setAsMultilined(overrideNewlineSeparator?: string): SmzExcelsTableColumnAutoDetectBuilder {
    this.columnStateRef.isMultilined = true;
    this.columnStateRef.newLineSeparator = overrideNewlineSeparator ?? this.columnsBuilderRef.excelStateRef.workbookModel.globalColumnBehavior.newLineSeparator;
    return this.that;
  }

  public get column(): SmzExcelsTableColumnsBuilder {
    return this.columnsBuilderRef;
  }

}

export class SmzExcelsTableColumnNumberBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnNumberBuilder> {
  protected override that = this;

  constructor(protected columnsBuilderRef: SmzExcelsTableColumnsBuilder, protected columnStateRef: SmzExcelColumn) {
    super();

    this.columnStateRef.dataType = SmzExcelDataDefinitions.Number;
    this.columnStateRef.dataFormat = null;
  }

  public useCurrencyFormat(currencySymbol?: string): SmzExcelsTableColumnNumberBuilder {
    const locale = GlobalInjector.instance.get(LOCALE_ID);

    const numberFormat = ' #,##0.00'; // Intl.NumberFormat(this.locale, { style: 'decimal', minimumFractionDigits: 2}).format(0);

    this.columnStateRef.dataFormat = `${currencySymbol ?? getCurrencySymbol(getLocaleCurrencyCode(locale), 'wide', locale)} ${numberFormat}`;

    return this.that;
  }

  public usePercentageFormat(): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.dataFormat = '0.00 %';

    return this.that;
  }


  public setCustomFormat(format: string): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.dataFormat = format;

    return this.that;
  }

  public setMaxWidthInPixels(maxWidth: number, resolution: number = undefined): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.maxWidth = getWidthInPoints(maxWidth, resolution);
    return this.that;
  }

  public setMaxWidthInPoints(maxWidth: number): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.maxWidth = maxWidth;
    return this.that;
  }

  public setFormat(format: string): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.dataFormat = format;
    return this.that;
  }

  public useSubTotal(): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.hasSubTotal = true;
    return this.that;
  }

  public setAsMultilined(overrideNewlineSeparator?: string): SmzExcelsTableColumnNumberBuilder {
    this.columnStateRef.isMultilined = true;
    this.columnStateRef.newLineSeparator = overrideNewlineSeparator ?? this.columnsBuilderRef.excelStateRef.workbookModel.globalColumnBehavior.newLineSeparator;
    return this.that;
  }

  public get column(): SmzExcelsTableColumnsBuilder {
    return this.columnsBuilderRef;
  }

}

export class SmzExcelsTableColumnHyperlinkBuilder extends SmzBuilderUtilities<SmzExcelsTableColumnHyperlinkBuilder> {
  protected override that = this;

  constructor(protected columnsBuilderRef: SmzExcelsTableColumnsBuilder, protected columnStateRef: SmzExcelColumn) {
    super();

    this.columnStateRef.dataType = SmzExcelDataDefinitions.HyperLink;
  }

  public setMaxWidthInPixels(maxWidth: number, resolution: number = undefined): SmzExcelsTableColumnHyperlinkBuilder {
    this.columnStateRef.maxWidth = getWidthInPoints(maxWidth, resolution);
    return this.that;
  }

  public setMaxWidthInPoints(maxWidth: number): SmzExcelsTableColumnHyperlinkBuilder {
    this.columnStateRef.maxWidth = maxWidth;
    return this.that;
  }

  public setAsMultilined(overrideNewlineSeparator?: string): SmzExcelsTableColumnHyperlinkBuilder {
    this.columnStateRef.isMultilined = true;
    this.columnStateRef.newLineSeparator = overrideNewlineSeparator ?? this.columnsBuilderRef.excelStateRef.workbookModel.globalColumnBehavior.newLineSeparator;
    return this.that;
  }

  public get column(): SmzExcelsTableColumnsBuilder {
    return this.columnsBuilderRef;
  }

}