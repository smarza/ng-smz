import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzTableBuilder } from './state-builder';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzBatchMenuBuilder<TData> {
  constructor(private tableBuilderRef: SmzTableBuilder<TData>) {

  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzBatchMenuItemBuilder<TData> {
    this.tableBuilderRef.tableState.actions.batchActions.isVisible = true;
    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    this.tableBuilderRef.tableState.actions.batchActions.items.push(item);
    return new SmzBatchMenuItemBuilder(this, null, item);
  }

  public separator(): SmzBatchMenuBuilder<TData> {
    this.tableBuilderRef.tableState.actions.batchActions.items.push({ separator: true });
    return this;
  }

  public get table(): SmzTableBuilder<TData> {
    return this.tableBuilderRef;
  }

}

export class SmzBatchMenuItemBuilder<TData> {
  constructor(private menuBuilderRef: SmzBatchMenuBuilder<TData>, private parentRef: SmzBatchMenuItemBuilder<TData>, private itemRef: SmzMenuItem) {

  }

  public addChild(label: string, icon: string = null): SmzBatchMenuItemBuilder<TData> {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [] };
    this.itemRef.items.push(item);

    return new SmzBatchMenuItemBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback<T>(callback: (item: T) => void): SmzBatchMenuItemBuilder<TData> {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzBatchMenuItemBuilder<TData> {
    this.itemRef.routerLink = paths;
    return this;
  }

  public setVisibilityRule<T>(callback: (item: T) => boolean): SmzBatchMenuItemBuilder<TData> {
    if (this.itemRef.conditional !== null && this.itemRef.conditional !== undefined) {
      throw Error('You can\'t call \'setVisibilityRule\' in conjunction with setActivationRule');
    }
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule<T>(callback: (item: T) => boolean): SmzBatchMenuItemBuilder<TData> {
    if (this.itemRef.conditional !== null && this.itemRef.conditional !== undefined) {
      throw Error('You can\'t call \'setActivationRule\' in conjunction with setVisibilityRule');
    }
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzBatchMenuItemBuilder<TData> {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzBatchMenuItemBuilder<TData> {
    this.itemRef.disabled = true;
    return this;
  }

  public addTransformRule<T>(callback: (item: T) => Partial<SmzUiMenuItem>): SmzBatchMenuItemBuilder<TData> {
    this.itemRef.transforms.push(callback);
    return this;
  }

  public get menu(): SmzBatchMenuBuilder<TData> {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzBatchMenuItemBuilder<TData> {
    return this.parentRef;
  }

}