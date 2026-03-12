/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- cloneDeep(documentState.config) */
import { Store } from '@ngxs/store';
import cloneDeep from 'lodash-es/cloneDeep';
import { Observable, of } from 'rxjs';
import { GlobalInjector } from '../../../common/services/global-injector';
import { SmzDocumentCell } from '../../../modules/smz-documents/models/smz-document';
import { SmzDocumentTable, SmzDocumentTableColumn } from '../../../modules/smz-documents/models/smz-document-features';
import { SmzDocumentBaseCellBuilder, SmzDocumentWidthTypes } from '../document-base-cell';
import { SmzDocumentBuilder } from '../document-builder';
import { SmzDocumentRowBuilder } from '../document-content';

export class SmzCellTableBuilder extends SmzDocumentBaseCellBuilder<SmzCellTableBuilder> {
  protected override that = this;
  constructor(
    public override rowBuilderRef: SmzDocumentRowBuilder,
    public override cellRef: SmzDocumentCell,
    public override cellData: SmzDocumentTable,
    public override documentBuilderRef: SmzDocumentBuilder
  ) {
    super(rowBuilderRef, cellRef, cellData, documentBuilderRef);
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);
    cellData.container = { styles: defaultConfig.tables.container };
    cellData.header = { styles: defaultConfig.tables.header.container, isVisible: false, columns: [] };
    cellData.content = { styles: defaultConfig.tables.content };
  }

  // public setWidth(width: SmzDocumentWidthTypes): SmzCellTableBuilder {
  //   let newWidth = 'unset';

  //   if (width !== 'auto')
  //   {
  //     const size = Number(width.split('-')[1]);
  //     newWidth = `${(100/12) * size}%`;
  //   }

  //   this._cell.width = newWidth;
  //   return this;
  // }

  public overrideContainerStyles(styleClass: string): SmzCellTableBuilder {
    this.cellData.container.styles = styleClass;
    return this.that;
  }

  public addContainerStyles(styleClass: string): SmzCellTableBuilder {
    this.cellData.container.styles += ' ' + styleClass;
    return this.that;
  }

  public useBorder(): SmzCellTableBuilder {
    return this.addContainerStyles('smz-document-border');
  }

  public setContainerBackgroundColor(color: string): SmzCellTableBuilder {
    this.cellData.container.background = `${color} !important`;
    return this.that;
  }

  public overrideStyles(header?: string, content?: string): SmzCellTableBuilder {
    this.cellData.header.styles = header ?? this.cellData.header.styles;
    this.cellData.content.styles = content ?? this.cellData.content.styles;
    return this.that;
  }

  public setBackgroundColor(header?: string, content?: string): SmzCellTableBuilder {
    this.cellData.header.background = header ?? this.cellData.header.background;
    this.cellData.content.background = content ?? this.cellData.content.background;
    return this.that;
  }

  public setTextColor(header?: string, content?: string): SmzCellTableBuilder {
    this.cellData.header.color = header ?? this.cellData.header.color;
    this.cellData.content.color = content ?? this.cellData.content.color;
    return this.that;
  }

  public addColumn(property: string, label?: string): SmzCellTableColumnBuilder {
    this.cellData.header.isVisible = true;
    return new SmzCellTableColumnBuilder(this, property, label, this.documentBuilderRef);
  }

  public setSource(selector?: (state: unknown) => unknown, items$?: Observable<unknown[]>, items?: unknown[]): SmzCellTableBuilder {
    if (selector !== null && selector !== undefined) {
      const store = GlobalInjector.instance.get(Store);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- model items$ is Observable<any[]>
      this.cellData.content.items$ = store.select(selector) as Observable<any[]>;
    }
    else if (items$ !== null && items$ !== undefined) {
      this.cellData.content.items$ = items$;
    }
    else if (items !== null && items !== undefined) {
      this.cellData.content.items$ = of(items);
    }
    else {
      throw new Error('You need to provide at least one type of items to the table (setSource())');
    }
    return this.that;
  }

}

export class SmzCellTableColumnBuilder {
  private columnData: SmzDocumentTableColumn;
  constructor(
    public tableBuilderRef: SmzCellTableBuilder,
    property: string,
    label: string,
    public documentBuilderRef: SmzDocumentBuilder
  ) {
    const defaultConfig = cloneDeep(this.documentBuilderRef.documentState.config);

    this.columnData = {
      colspan: 1,
      rowspan: 1,
      height: 'auto',
      width: 'auto',
      value: label,
      property,
      dataTransform: null,
      headerStyles: {
        styles: defaultConfig.tables.header.columns
      },
      contentStyles: {
        styles: defaultConfig.tables.content
      }
    };

    this.tableBuilderRef.cellData.header.columns.push(this.columnData);
  }

  public setHeight(height: string): SmzCellTableColumnBuilder {
    this.columnData.height = height;
    return this;
  }

  public setWidth(width: SmzDocumentWidthTypes): SmzCellTableColumnBuilder {
    let newWidth = 'unset';

    if (width !== 'auto') {
      const size = Number(width.split('-')[1]);
      newWidth = `${(100 / 12) * size}%`;
    }

    this.columnData.width = newWidth;
    return this;
  }

  public overrideStyles(header?: string, content?: string): SmzCellTableColumnBuilder {
    this.columnData.headerStyles.styles = header ?? this.columnData.headerStyles.styles;
    this.columnData.contentStyles.styles = content ?? this.columnData.contentStyles.styles;
    return this;
  }

  public setBackgroundColor(header?: string, content?: string): SmzCellTableColumnBuilder {
    this.columnData.headerStyles.background = header ?? this.columnData.headerStyles.background;
    this.columnData.contentStyles.background = content ?? this.columnData.contentStyles.background;
    return this;
  }

  public setTextColor(header?: string, content?: string): SmzCellTableColumnBuilder {
    this.columnData.headerStyles.color = header ?? this.columnData.headerStyles.color;
    this.columnData.contentStyles.color = content ?? this.columnData.contentStyles.color;
    return this;
  }

  public useCentralized(): SmzCellTableColumnBuilder {
    this.columnData.contentStyles.styles += ' items-center text-center';
    this.columnData.headerStyles.styles += ' items-center text-center';
    return this;
  }

  public dataTransform(callback: (value: string, row: unknown, index: number) => string): SmzCellTableColumnBuilder {
    this.columnData.dataTransform = callback;
    return this;
  }

  public get table(): SmzCellTableBuilder {
    return this.tableBuilderRef;
  }

}