import { uuidv4 } from '../../common/utils/utils';
import {
  SmzEasyTableBaseContent, SmzEasyTableCalendarContent, SmzEasyTableContentType, SmzEasyTableContentTypes,
  SmzEasyTableCustomContent, SmzEasyTableDataTransformContent, SmzEasyTableTextContent
} from '../../standalones/easy-table/models/smz-easy-table-contents';
import { SmzEasyTableBodyColumn, SmzEasyTableHeader } from '../../standalones/easy-table/models/smz-easy-table-state';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzDocumentWidthTypes } from '../smz-documents/document-base-cell';
import { SmzEasyTableBuilder } from './state-builder';


export abstract class SmzEasyBaseColumnBuilder<T extends SmzEasyBaseColumnBuilder<T>> {

  public columnRef: SmzEasyTableBodyColumn = null;
  public headerRef: SmzEasyTableHeader = null;

  constructor(
    protected tableBuilderRef: SmzEasyTableBuilder,
    protected parentRef: SmzEasyColumnCollectionBuilder,
    type: SmzEasyTableContentType,
    key: string,
    header: string
  ) {

    const headerIndex = tableBuilderRef.tableState.desktop.head.headers.findIndex(c => c.key === key);
    const columnIndex = tableBuilderRef.tableState.desktop.body.columns.findIndex(c => c.key === key);

    if (headerIndex !== -1) {

      // JÁ EXISTE UMA COLUNA
      this.columnRef = this.tableBuilderRef.tableState.desktop.body.columns[columnIndex];
      this.headerRef = this.tableBuilderRef.tableState.desktop.head.headers[headerIndex];
    }
    else {

      const content: SmzEasyTableBaseContent = { type, dataPath: '' };

      // NÃO EXISTE A COLUNA AINDA
      this.columnRef = { key, isVisible: true, styleClass: '', content: content as SmzEasyTableContentTypes };
      this.headerRef = { key, isVisible: true, label: header, widthClass: '', styleClass: '', sort: null, searchPath: '', sortPath: '' };

      this.tableBuilderRef.tableState.desktop.body.columns.push(this.columnRef);
      this.tableBuilderRef.tableState.desktop.head.headers.push(this.headerRef);

    }

  }

  public useSort(order: 'asc' | 'desc'): SmzEasyBaseColumnBuilder<T> {
    this.headerRef.sort = { isActive: true, order: order === 'asc' ? 1 : -1 };
    return this;
  }

  public hide(): SmzEasyBaseColumnBuilder<T> {
    this.columnRef.isVisible = false;
    this.headerRef.isVisible = false;
    return this;
  }

  public setCellStyles(styleClass: string): SmzEasyBaseColumnBuilder<T> {
    this.columnRef.styleClass = styleClass;
    return this;
  }

  public setHeaderStyles(styleClass: string): SmzEasyBaseColumnBuilder<T> {
    this.headerRef.styleClass = styleClass;
    return this;
  }

  public setWidth(widthClass: SmzDocumentWidthTypes): SmzEasyBaseColumnBuilder<T> {
    this.headerRef.widthClass = widthClass;
    return this;
  }

  public get columns(): SmzEasyColumnCollectionBuilder {
    return this.parentRef;
  }
}

export class SmzEasyColumnCollectionBuilder extends SmzBuilderUtilities<SmzEasyColumnCollectionBuilder> {
  protected override that = this;
  constructor(private tableBuilderRef: SmzEasyTableBuilder) {
    super();
  }

  public text(header: string, dataPath: string, key: string = uuidv4()): SmzEasyTextColumnBuilder {
    return new SmzEasyTextColumnBuilder(this.tableBuilderRef, this, header, dataPath, key);
  }

  public custom(header: string, dataPath: string, key: string): SmzEasyCustomColumnBuilder {
    return new SmzEasyCustomColumnBuilder(this.tableBuilderRef, this, header, dataPath, key);
  }

  public date(header: string, dataPath: string, key: string = uuidv4()): SmzEasyDateColumnBuilder {
    return new SmzEasyDateColumnBuilder(this.tableBuilderRef, this, header, dataPath, key);
  }

  public dataTransform(header: string, dataPath: string, key: string = uuidv4()): SmzEasyDataTransformColumnBuilder {
    return new SmzEasyDataTransformColumnBuilder(this.tableBuilderRef, this, header, dataPath, key);
  }

  public get table(): SmzEasyTableBuilder {
    return this.tableBuilderRef;
  }
}

export class SmzEasyTextColumnBuilder extends SmzEasyBaseColumnBuilder<SmzEasyTextColumnBuilder> {
  constructor(
    protected override tableBuilderRef: SmzEasyTableBuilder,
    protected override parentRef: SmzEasyColumnCollectionBuilder,
    header: string,
    dataPath: string,
    key: string = uuidv4()
  ) {
    super(tableBuilderRef, parentRef, SmzEasyTableContentType.TEXT, key, header);

    (this.columnRef.content as SmzEasyTableTextContent).dataPath = dataPath;
  }

}

export class SmzEasyDateColumnBuilder extends SmzEasyBaseColumnBuilder<SmzEasyDateColumnBuilder> {
  constructor(
    protected override tableBuilderRef: SmzEasyTableBuilder,
    protected override parentRef: SmzEasyColumnCollectionBuilder,
    header: string,
    dataPath: string,
    key: string = uuidv4()
  ) {
    super(tableBuilderRef, parentRef, SmzEasyTableContentType.CALENDAR, key, header);

    (this.columnRef.content as SmzEasyTableCalendarContent).dataPath = dataPath;
  }

  public setDateFormat(format: 'shortDate' | 'short' | 'medium' | 'long' | 'mediumDate' | 'longDate' | 'shortTime'): SmzEasyDateColumnBuilder {
    (this.columnRef.content as SmzEasyTableCalendarContent).format = format;
    return this;
  }

}

export class SmzEasyCustomColumnBuilder extends SmzEasyBaseColumnBuilder<SmzEasyCustomColumnBuilder> {
  constructor(
    protected override tableBuilderRef: SmzEasyTableBuilder,
    protected override parentRef: SmzEasyColumnCollectionBuilder,
    header: string,
    dataPath: string,
    key: string = uuidv4()
  ) {
    super(tableBuilderRef, parentRef, SmzEasyTableContentType.CUSTOM, key, header);

    (this.columnRef.content as SmzEasyTableCustomContent).dataPath = dataPath;
    (this.columnRef.content as SmzEasyTableCustomContent).searchPath = dataPath;
  }

  public setSearchDataPath(dataPath: string): SmzEasyCustomColumnBuilder {
    (this.columnRef.content as SmzEasyTableCustomContent).searchPath = dataPath;
    return this;
  }

}

export class SmzEasyDataTransformColumnBuilder extends SmzEasyBaseColumnBuilder<SmzEasyDataTransformColumnBuilder> {
  constructor(
    protected override tableBuilderRef: SmzEasyTableBuilder,
    protected override parentRef: SmzEasyColumnCollectionBuilder,
    header: string,
    dataPath: string,
    key: string = uuidv4()
  ) {
    super(tableBuilderRef, parentRef, SmzEasyTableContentType.DATA_TRANSFORM, key, header);

    (this.columnRef.content as SmzEasyTableDataTransformContent).dataPath = dataPath;
    this.headerRef.searchPath = dataPath;
    (this.columnRef.content as SmzEasyTableDataTransformContent).callback = (): string => '';
  }

  public setCallback(
    callback: (data: unknown, row: unknown, index: number) => string,
    _key: string = uuidv4() // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API
  ): SmzEasyDataTransformColumnBuilder {
    (this.columnRef.content as SmzEasyTableDataTransformContent).callback = callback;
    return this;
  }

  public setSearchAndSortDataPath(dataPath: string): SmzEasyDataTransformColumnBuilder {
    this.headerRef.searchPath = dataPath;
    this.headerRef.sortPath = dataPath;
    return this;
  }

}