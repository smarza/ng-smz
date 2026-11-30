import { SmzContentType, SmzCustomContent, SmzDataTransform, SmzExportableContentType, SmzIconContent } from '../../modules/smz-tables/models/content-types';
import { SmzEditableType } from '../../modules/smz-tables/models/editable-types';
import { SmzFilterType } from '../../modules/smz-tables/models/filter-types';
import { SmzExportCellValue, SmzTableColumn, SmzTableFooterAggregate } from '../../modules/smz-tables/models/table-column';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzContentActionsBuilder } from './column-content-action-builder';
import { SmzEditableCollectionBuilder } from './editable-builder';
import { SmzTableBuilder } from './state-builder';
import { GlobalInjector } from '../../common/services/global-injector';
import { LOCALE_ID } from '@angular/core';
import { getCurrencySymbol, getLocaleCurrencyCode } from '@angular/common';
import { SmzHeaderActionsBuilder } from './column-header-action-builder';
import { ColumnFieldName, ColumnFieldValue } from './column-field-value';
import { SmzObjectUtils } from '@ngx-smz/ui-kit';

export abstract class SmzBaseColumnBuilder<T extends SmzBaseColumnBuilder<T, TData>, TData> {
  protected that: T;

  public columnRef: SmzTableColumn = null;

  constructor(
    protected tableRef: SmzTableBuilder<TData>,
    protected parentRef: SmzColumnCollectionBuilder<TData>,
    type: SmzContentType,
    filterType: SmzFilterType,
    field: string,
    header: string,
    isOrderable: boolean,
    width: string = 'auto'
  ) {

    if (this.tableRef.tableState.viewport.scrollable && !this.tableRef.tableState.styles.columnsWidth.estimate && (width === 'auto' || width === 'fit')) {
      throw Error('You need to set a width in pixels for all columns while using \'useScrolling\' method. Or enable the \'useEstimatedColWidth\' method.');
    }

    if (this.tableRef.tableState.viewport.scrollable && this.tableRef.tableState.styles.columnsWidth.estimate && width === 'fit') {
      throw Error('You can\'t set width FIT while using \'useEstimatedColWidth\' method. You have to set AUTO or specify a measure value (px, em, rem...).');
    }

    const columnIndex = tableRef.tableState.columns.findIndex(c => c.field === field);

    if (columnIndex !== -1) {
      // JÁ EXISTE UMA COLUNA
      this.columnRef = this.tableRef.tableState.columns[columnIndex];
      this.columnRef.width = width;
      this.columnRef.header = header;
      this.columnRef.content.type = type;
      this.columnRef.content.data = { matches: [] };
    }
    else {
      // NÃO EXISTE A COLUNA AINDA

      this.columnRef = {
        field: field,
        filterField: field,
        sortField: field,
        globalFilterField: field,
        globalFilterDataType: 'string',
        globalFilterArrayDataPath: 'name',
        property: field.split('.')[0],
        header: header,
        headerStyleClass: '',
        hasSubTotal: false,
        content: {
          type: type,
          contentStyleClass: 'flex flex-wrap items-center justify-start gap-2',
          styleClass: '',
          data: { matches: [] },
          ngStyle: {},
        },
        export: {
          exportAs: undefined,
          isExportable: true,
          /* eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-unsafe-return -- callback signature */
          dataCallback: (data: unknown, item: unknown, _index: number): string => item === null || item === undefined ? '' : SmzObjectUtils.resolveFieldData(item, field),
          header
        },
        editable: {
          type: SmzEditableType.NONE,
          data: {
            rows: 5,
            options: []
          },
          property: null,
          validatorsPreset: {
            isRequired: false,
          },
          defaultCreationValue: null
        },
        isOrderable,
        filter: {
          isGlobalFilterable: true,
          type: filterType
        },
        isVisible: true,
        isFrozen: false,
        width: width,
        actions: [],
        actionsAlignment: 'end',
        headerActions: [],
        showHeaderActions: false
      };

      this.tableRef.tableState.columns.push(this.columnRef);

    }

  }

  public overrideFilter(propertyPath?: string, filterType: SmzFilterType = SmzFilterType.TEXT): T {
    this.columnRef.filterField = propertyPath;
    this.columnRef.filter.type = filterType;
    return this.that;
  }

  public overrideSort(propertyPath?: string): T {
    this.columnRef.sortField = propertyPath;
    this.columnRef.isOrderable = true;
    return this.that;
  }

  public overrideGlobalFilter(propertyPath?: string): T {
    this.columnRef.globalFilterField = propertyPath;
    this.columnRef.filter.isGlobalFilterable = true;
    return this.that;
  }

  public disableSort(): T {
    this.columnRef.isOrderable = false;
    return this.that;
  }

  public hide(condition?: boolean): T {
    this.columnRef.isVisible = condition === null || condition === undefined ? false : (condition ? false : true);
    return this.that;
  }

  public setVisibility(callback: (field: string) => boolean): T {
    this.columnRef.isVisible = callback(this.columnRef.field);
    return this.that;
  }

  public frozen(): T {
    this.columnRef.isFrozen = true;
    this.tableRef.tableState.frozen.isEnabled = true;
    return this.that;
  }

  public addStyles(styleClass: string): T {
    this.columnRef.content.styleClass = styleClass;
    return this.that;
  }

  public overideContentStyleClass(styleClass: string): T {
    this.columnRef.content.contentStyleClass = styleClass;
    return this.that;
  }

  public addTooltip(tooltip: (item: TData) => string): T {
    this.columnRef.content.tooltip = tooltip;
    return this.that;
  }

  /**
   * Shows a totals row in the table footer with the aggregate of this column (sum by default) over the
   * filtered items, and marks the column to have a subtotal in the excel export.
   * Totals cover all the items, not only the current page.
   */
  public useSubTotal(options: { aggregate?: SmzTableFooterAggregate; compute?: (items: TData[]) => number | string; format?: (value: number | string) => string; label?: string; styleClass?: string } = {}): T {
    this.columnRef.hasSubTotal = true;
    this.columnRef.footer = {
      ...this.columnRef.footer,
      isEnabled: true,
      aggregate: options.aggregate ?? 'sum',
      compute: options.compute as ((items: unknown[]) => number | string) | undefined,
      format: options.format,
      label: options.label ?? this.columnRef.footer?.label,
      styleClass: options.styleClass ?? this.columnRef.footer?.styleClass
    };
    return this.that;
  }

  /**
   * Static text for the footer cell of this column (ie. 'Total'), without an aggregate.
   * Combine with `useSubTotal()` on other columns.
   */
  public setFooterLabel(label: string, styleClass: string = ''): T {
    this.columnRef.footer = {
      aggregate: 'sum',
      ...this.columnRef.footer,
      isEnabled: this.columnRef.footer?.isEnabled ?? false,
      label,
      styleClass
    };
    return this.that;
  }

  public ignoreOnGlobalFilter(): T {

    if (!this.columnRef.filter.isGlobalFilterable) {
      throw Error(`You can remove the call ignoreOnGlobalFilter for the field ${this.columnRef.field} because it's already ignored on global filter.`);
    }

    this.columnRef.filter.isGlobalFilterable = false;
    return this.that;
  }

  public disableFilter(): T {
    this.columnRef.filter.type = SmzFilterType.NONE;
    return this.that;
  }

  public ignoreOnExport(): T {
    this.columnRef.export.isExportable = false;
    this.columnRef.export.exportAs = SmzExportableContentType.NONE;
    return this.that;
  }

  public overrideExportHeader(header: string): T {
    this.columnRef.export.header = header;
    return this.that;
  }

  public exportAs(type: SmzExportableContentType): T {

    this.columnRef.export.exportAs = type;

    if (type === SmzExportableContentType.NONE) {
      this.columnRef.export.isExportable = false;
    }
    else {
      this.columnRef.export.isExportable = true;
    }

    return this.that;
  }

  /** Valor exportado da célula. Com `exportAs(BOOLEAN)` devolva um `boolean`; outro valor vira célula vazia. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- mirrors SmzTableColumn.export.dataCallback; the cell value type is only known by the caller
  public setExportTransform(callback: (data: any, row: TData, index: number) => SmzExportCellValue): T {

    if (this.columnRef.export.exportAs === SmzExportableContentType.NONE) {
      throw new Error(`You need to setExportAs before setExportTransform for the field ${this.columnRef.field}`);
    }

    this.columnRef.export.dataCallback = callback;
    return this.that;
  }

  public setExportAsMultilined(overrideNewlineSeparator?: string): T {
    this.columnRef.export.isMultilined = true;
    this.columnRef.export.newLineSeparator = overrideNewlineSeparator;
    return this.that;
  }

  public setExportDataFormat(format: string): T {
    this.columnRef.export.dataFormat = format;
    return this.that;
  }

  public editable(): SmzEditableCollectionBuilder<T, TData> {
    const editableBuilder = new SmzEditableCollectionBuilder(this.tableRef, this);
    return editableBuilder;
  }

  public actions(): SmzContentActionsBuilder<T, TData> {
    return new SmzContentActionsBuilder<T, TData>(this.tableRef, this);
  }

  public headerActions(): SmzHeaderActionsBuilder<T, TData> {
    return new SmzHeaderActionsBuilder<T, TData>(this.tableRef, this);
  }

  public get columns(): SmzColumnCollectionBuilder<TData> {


    if (this.tableRef.tableState.caption.exportToExcel.isButtonVisible) {

      const columnsWithSameNameCount = this.tableRef.tableState.columns.filter(x => x.header === this.columnRef.header).length;

      if (columnsWithSameNameCount > 1) {
        throw Error(`You can´t set more than one column with the same header name. ${this.columnRef.header}`);
      }

    }

    const columnsWithSameFieldNameCount = this.tableRef.tableState.columns.filter(x => x.field === this.columnRef.field).length;

    if (columnsWithSameFieldNameCount > 1) {
      throw Error(`You can´t set more than one column with the same field name. ${this.columnRef.field}`);
    }

    if (this.columnRef.actions.length > 0 && this.columnRef.actionsAlignment === 'begin') {
      this.columnRef.content.styleClass += ' flex-1 flex flex-wrap items-center justify-start';
    }

    return this.parentRef;
  }
}

export class SmzDateColumnBuilder<TData> extends SmzBaseColumnBuilder<SmzDateColumnBuilder<TData>, TData> {
  protected override that = this;
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzColumnCollectionBuilder<TData>, field: string, header: string, width: string = 'auto') {
    super(tableRef, parentRef, SmzContentType.CALENDAR, SmzFilterType.DATE, field, header, true, width);

    this.columnRef.export.exportAs = SmzExportableContentType.DATETIME;
    this.columnRef.export.dataFormat = 'dd/MM/yyyy';
  }

  public setDateFormat(format: 'shortDate' | 'short' | 'medium' | 'long' | 'mediumDate' | 'longDate' | 'shortTime'): SmzDateColumnBuilder<TData> {
    if (this.columnRef.content.type !== SmzContentType.CALENDAR) throw new Error('You can set the date for Calendar columns only');
    this.columnRef.content.data = { format };
    return this;
  }

  public setFilter(type: SmzFilterType): SmzDateColumnBuilder<TData> {
    this.columnRef.filter.type = type;

    if (type === SmzFilterType.DATE_TIME) {
      this.columnRef.filter.showTime = true;
      this.columnRef.filter.type = SmzFilterType.DATE;
    }

    return this;
  }

}

export class SmzCurrencyColumnBuilder<TData> extends SmzBaseColumnBuilder<SmzCurrencyColumnBuilder<TData>, TData> {
  protected override that = this;
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzColumnCollectionBuilder<TData>, field: string, header: string, width: string = 'auto') {
    super(tableRef, parentRef, SmzContentType.CURRENCY, SmzFilterType.TEXT, field, header, true, width);

    this.columnRef.export.exportAs = SmzExportableContentType.NUMBER;

    const locale = GlobalInjector.instance.get(LOCALE_ID);
    const numberFormat = '0.00'; // Intl.NumberFormat(this.locale, { style: 'decimal', minimumFractionDigits: 2}).format(0);
    this.columnRef.export.dataFormat = `${getCurrencySymbol(getLocaleCurrencyCode(locale), 'wide', locale)} ${numberFormat}`;
  }

}

export class SmzTextColumnBuilder<TData> extends SmzBaseColumnBuilder<SmzTextColumnBuilder<TData>, TData> {
  protected override that = this;
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzColumnCollectionBuilder<TData>, field: string, header: string, width: string = 'auto') {
    super(tableRef, parentRef, SmzContentType.TEXT, SmzFilterType.TEXT, field, header, true, width);

    this.columnRef.export.exportAs = SmzExportableContentType.TEXT;
  }

  public setFilter(type: SmzFilterType): SmzTextColumnBuilder<TData> {
    this.columnRef.filter.type = type;
    return this;
  }

  /**
   * Text filter only: splits the typed text by spaces and requires every word to appear in the cell, in any order
   * (accent and case insensitive).
   */
  public setFilterAllWords(): SmzTextColumnBuilder<TData> {
    this.columnRef.filter.matchMode = 'allWords';
    return this;
  }

}

export class SmzCustomColumnBuilder<TData, TField extends string = string> extends SmzBaseColumnBuilder<SmzCustomColumnBuilder<TData, TField>, TData> {
  protected override that = this;
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzColumnCollectionBuilder<TData>, field: TField, header: string, width: string = 'auto') {
    super(tableRef, parentRef, SmzContentType.CUSTOM, SmzFilterType.NONE, field, header, false, width);

    this.columnRef.export.exportAs = SmzExportableContentType.NONE;
    this.columnRef.export.isExportable = false;
    this.columnRef.filter.isGlobalFilterable = false;
  }

  public setFilter(type: SmzFilterType): this {
    this.columnRef.filter.type = type;

    if (type === SmzFilterType.TEXT) {
      this.columnRef.filter.isGlobalFilterable = true;
    }

    if (this.columnRef.filterField !== this.columnRef.field) {
      throw new Error(`You need to overrideFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    if (this.columnRef.globalFilterField !== this.columnRef.field) {
      throw new Error(`You need to overrideGlobalFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    if (type === SmzFilterType.DATE_TIME) {
      this.columnRef.filter.showTime = true;
      this.columnRef.filter.type = SmzFilterType.DATE;
    }

    this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    this.columnRef.globalFilterField = `_filterable_${this.columnRef.field}`;

    return this;
  }

  public enableSort(): this {
    this.columnRef.isOrderable = true;
    return this;
  }

  public forceGlobalFilter(): this {

    if (this.columnRef.filter.isGlobalFilterable) {
      throw Error(`You can remove the call forceGlobalFilter because the field ${this.columnRef.field} is already on global filter.`);
    }

    this.columnRef.filter.isGlobalFilterable = true;
    return this;
  }

  public setFilterableData(
    getFilterableDataCallback: (data: ColumnFieldValue<TData, TField>, row: TData, index: number) => string
  ): this {
    this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    this.columnRef.globalFilterField = `_filterable_${this.columnRef.field}`;
    (this.columnRef.content.data as SmzCustomContent).getFilterableData = getFilterableDataCallback;
    return this;
  }

}

export class SmzIconColumnBuilder<TData, TField extends string = string> extends SmzBaseColumnBuilder<SmzIconColumnBuilder<TData, TField>, TData> {
  protected override that = this;
  constructor(protected override tableRef: SmzTableBuilder<TData>, protected override parentRef: SmzColumnCollectionBuilder<TData>, field: TField, header: string, width: string = 'auto') {
    super(tableRef, parentRef, SmzContentType.ICON, SmzFilterType.NONE, field, header, false, width);

    this.columnRef.export.exportAs = SmzExportableContentType.NONE;
    this.columnRef.export.isExportable = false;
    this.columnRef.filter.isGlobalFilterable = false;
  }

  public addIconConfiguration(icon: string, value: unknown, styleClass: string | null = null, tooltip: string | null = null): this {
    if (this.columnRef.content.type !== SmzContentType.ICON) throw new Error('You can use this option for Icon columns only');
    (this.columnRef.content.data as SmzIconContent).matches.push({ icon, value, class: styleClass, tooltip });
    return this;
  }
  public setFilter(type: SmzFilterType): this {
    this.columnRef.filter.type = type;

    if (this.columnRef.filterField !== this.columnRef.field) {
      throw new Error(`You need to overrideFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    if (this.columnRef.globalFilterField !== this.columnRef.field) {
      throw new Error(`You need to overrideGlobalFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    this.columnRef.globalFilterField = `_filterable_${this.columnRef.field}`;

    return this;
  }

  public forceGlobalFilter(): this {

    if (this.columnRef.filter.isGlobalFilterable) {
      throw Error(`You can remove the call forceGlobalFilter because the field ${this.columnRef.field} is already on global filter.`);
    }

    this.columnRef.filter.isGlobalFilterable = true;
    return this;
  }

  public setFilterableData(
    getFilterableDataCallback: (data: ColumnFieldValue<TData, TField>, row: TData, index: number) => string
  ): this {
    this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    this.columnRef.globalFilterField = `_filterable_${this.columnRef.field}`;
    (this.columnRef.content.data as SmzIconContent).getFilterableData = getFilterableDataCallback;
    return this;
  }

}

export class SmzDataTransformColumnBuilder<TData, TField extends string = string> extends SmzBaseColumnBuilder<SmzDataTransformColumnBuilder<TData, TField>, TData> {
  protected override that = this;
  constructor(
    protected override tableRef: SmzTableBuilder<TData>,
    protected override parentRef: SmzColumnCollectionBuilder<TData>,
    field: TField,
    header: string,
    callback: (data: ColumnFieldValue<TData, TField>, row: TData, index: number) => string,
    width: string = 'auto'
  ) {
    super(tableRef, parentRef, SmzContentType.DATA_TRANSFORM, SmzFilterType.NONE, field, header, false, width);

    (this.columnRef.content.data as SmzDataTransform).callback = callback;

    this.columnRef.export.dataCallback = callback;
    this.columnRef.export.exportAs = SmzExportableContentType.TEXT;
  }

  public setFilter(type: SmzFilterType): this {
    this.columnRef.filter.type = type;

    if (this.columnRef.filterField !== this.columnRef.field) {
      throw new Error(`You need to overrideFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    if (this.columnRef.globalFilterField !== this.columnRef.field) {
      throw new Error(`You need to overrideGlobalFilter after calling setFilter for the field ${this.columnRef.field}`);
    }

    if ((this.columnRef.content.data as SmzDataTransform).getFilterableData !== null && (this.columnRef.content.data as SmzDataTransform).getFilterableData !== undefined) {
      throw new Error(`You need to setFilterableData after setFilter for the field ${this.columnRef.field}`);
    }

    if (this.columnRef.filterField.startsWith('_filterable_')) {
      throw new Error(`You need to call setFilter before other filter methods for the field ${this.columnRef.field}`);
    }

    if (type === SmzFilterType.MULTI_SELECT_ARRAY) {
      this.columnRef.globalFilterDataType = 'array';
    }

    switch (type) {
    case SmzFilterType.MULTI_SELECT_ARRAY:
      this.columnRef.filterField = this.columnRef.field;
      break;

    case SmzFilterType.MULTI_SELECT:
      this.columnRef.filterField = this.columnRef.field;
      break;

    case SmzFilterType.MULTI_SELECT_STRING:
      this.columnRef.filterField = this.columnRef.field;
      break;

    case SmzFilterType.DROPDOWN:
      this.columnRef.filterField = this.columnRef.field;
      break;

    case SmzFilterType.DATE:
      this.columnRef.filterField = this.columnRef.field;
      break;

    case SmzFilterType.DATE_TIME:
      this.columnRef.filter.type = SmzFilterType.DATE;
      this.columnRef.filterField = this.columnRef.field;
      this.columnRef.filter.showTime = true;
      break;

    default:
      this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    }

    return this;
  }

  public filterWithTransformedData(): this {
    this.columnRef.filterField = `_filterable_${this.columnRef.field}`;
    this.columnRef.globalFilterField = `_filterable_${this.columnRef.field}`;
    return this;
  }

  public ignoreTransformOnExport(): this {

    if (this.columnRef.export.exportAs === SmzExportableContentType.NONE) {
      throw new Error(`You need to setExportAs before ignoreTransformOnExport for the field ${this.columnRef.field}`);
    }

    /* eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-unsafe-return -- callback signature, SmzObjectUtils */
    this.columnRef.export.dataCallback = (data: unknown, item: unknown, _index: number): string => item === null || item === undefined ? '' : SmzObjectUtils.resolveFieldData(item, this.columnRef.field);
    return this;
  }

  public setFilterableData(
    getFilterableDataCallback: (data: ColumnFieldValue<TData, TField>, row: TData, index: number) => string
  ): this {
    (this.columnRef.content.data as SmzDataTransform).getFilterableData = getFilterableDataCallback;
    return this.filterWithTransformedData();
  }

}

export class SmzColumnCollectionBuilder<TData> extends SmzBuilderUtilities<SmzColumnCollectionBuilder<TData>> {
  protected override that = this;
  constructor(private tableRefBuilder: SmzTableBuilder<TData>) {
    super();
  }

  public text(field: string, header: string, width: string = 'auto'): SmzTextColumnBuilder<TData> {
    return new SmzTextColumnBuilder<TData>(this.tableRefBuilder, this, field, header, width);
  }

  public custom<TField extends ColumnFieldName<TData>>(field: TField, header: string, width: string = 'auto'): SmzCustomColumnBuilder<TData, TField> {
    return new SmzCustomColumnBuilder<TData, TField>(this.tableRefBuilder, this, field, header, width);
  }

  public icon<TField extends ColumnFieldName<TData>>(field: TField, header: string, width: string = 'auto'): SmzIconColumnBuilder<TData, TField> {
    return new SmzIconColumnBuilder<TData, TField>(this.tableRefBuilder, this, field, header, width);
  }

  public date(field: string, header: string, width: string = 'auto'): SmzDateColumnBuilder<TData> {
    return new SmzDateColumnBuilder<TData>(this.tableRefBuilder, this, field, header, width);
  }

  public currency(field: string, header: string, width: string = 'auto'): SmzCurrencyColumnBuilder<TData> {
    return new SmzCurrencyColumnBuilder<TData>(this.tableRefBuilder, this, field, header, width);
  }

  public dataTransform<TField extends ColumnFieldName<TData>>(
    field: TField,
    header: string,
    callback: (data: ColumnFieldValue<TData, NoInfer<TField>>, row: TData, index: number) => string,
    width: string = 'auto'
  ): SmzDataTransformColumnBuilder<TData, TField> {
    return new SmzDataTransformColumnBuilder<TData, TField>(this.tableRefBuilder, this, field, header, callback, width);
  }

  public get table(): SmzTableBuilder<TData> {
    return this.tableRefBuilder;
  }
}