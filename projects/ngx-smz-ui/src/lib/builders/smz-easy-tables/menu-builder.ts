import { uuidv4 } from '../../common/utils/utils';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzEasyTableActionContent, SmzEasyTableContentType } from '../../standalones/easy-table/models/smz-easy-table-contents';
import { SmzEasyTableBodyColumn, SmzEasyTableHeader } from '../../standalones/easy-table/models/smz-easy-table-state';
import { SmzDocumentWidthTypes } from '../smz-documents/document-base-cell';
import { SmzEasyTableBuilder } from './state-builder';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzEasyMenuTableBuilder {
  constructor(private tableBuilderRef: SmzEasyTableBuilder, items: SmzMenuItem[] = []) {

    const key = uuidv4();

    const column: SmzEasyTableBodyColumn = { key, isVisible: true, styleClass: '', content: {
      type: SmzEasyTableContentType.ACTION,
      items: items,
      dataPath: ''
    } };

    const header: SmzEasyTableHeader = { key, isVisible: true, label: '', widthClass: '', styleClass: '', sort: null, searchPath: '', sortPath: '' };

    this.tableBuilderRef.tempMenuRef = {
      header,
      column
    };

  }

  public setHeader(header: string): SmzEasyMenuTableBuilder {
    this.tableBuilderRef.tempMenuRef.header.label = header;
    return this;
  }

  public setWidth(widthClass: SmzDocumentWidthTypes): SmzEasyMenuTableBuilder {
    this.tableBuilderRef.tempMenuRef.header.widthClass = widthClass;
    return this;
  }

  public setHeaderStyles(styleClass: string): SmzEasyMenuTableBuilder {
    this.tableBuilderRef.tempMenuRef.header.styleClass = styleClass;
    return this;
  }

  public useDynamic(callback: (row: unknown) => SmzMenuItem[]): SmzEasyMenuTableBuilder {

    const actionContent = this.tableBuilderRef.tempMenuRef.column?.content as SmzEasyTableActionContent | undefined;
    if (actionContent?.items !== null && actionContent?.items !== undefined && actionContent.items.length > 0) {
      throw Error('[Smz Eazy Table] You can\'t call \'dynamicMenu\' if the menu items are already set.');
    }

    (this.tableBuilderRef.tempMenuRef.column.content as SmzEasyTableActionContent).callback = callback;
    (this.tableBuilderRef.tempMenuRef.column.content as SmzEasyTableActionContent).items = null;

    return this;
  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzMenuItemEasyTableBuilder {

    if ((this.tableBuilderRef.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== null
      && (this.tableBuilderRef.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== undefined) {
      throw Error('[Smz Eazy Table] You can\'t call \'item\' while using dynamic menu.');
    }

    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    (this.tableBuilderRef.tempMenuRef.column.content as SmzEasyTableActionContent).items.push(item);

    return new SmzMenuItemEasyTableBuilder(this, null, item);
  }

  public separator(): SmzEasyMenuTableBuilder {

    if ((this.tableBuilderRef.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== null
      && (this.tableBuilderRef.tempMenuRef.column?.content as SmzEasyTableActionContent)?.callback !== undefined) {
      throw Error('[Smz Eazy Table] You can\'t call \'separator\' while using dynamic menu.');
    }

    (this.tableBuilderRef.tempMenuRef.column.content as SmzEasyTableActionContent).items.push({ separator: true });
    return this;
  }

  public get table(): SmzEasyTableBuilder {
    return this.tableBuilderRef;
  }

}

export class SmzMenuItemEasyTableBuilder {
  constructor(
    private menuBuilderRef: SmzEasyMenuTableBuilder,
    private parentRef: SmzMenuItemEasyTableBuilder,
    private itemRef: SmzMenuItem
  ) {

  }

  public addChild(label: string, icon: string = null): SmzMenuItemEasyTableBuilder {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [] };
    this.itemRef.items.push(item);

    return new SmzMenuItemEasyTableBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback<T>(callback: (item: T) => void): SmzMenuItemEasyTableBuilder {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemEasyTableBuilder {
    this.itemRef.routerLink = paths;
    return this;
  }

  public setVisibilityRule<T>(callback: (item: T) => boolean): SmzMenuItemEasyTableBuilder {
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule<T>(callback: (item: T) => boolean): SmzMenuItemEasyTableBuilder {
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemEasyTableBuilder {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzMenuItemEasyTableBuilder {
    this.itemRef.disabled = true;
    return this;
  }

  public addTransformRule<T>(callback: (item: T) => Partial<SmzUiMenuItem>): SmzMenuItemEasyTableBuilder {
    this.itemRef.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemEasyTableBuilder {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemEasyTableBuilder {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzEasyMenuTableBuilder {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzMenuItemEasyTableBuilder {
    return this.parentRef;
  }

}