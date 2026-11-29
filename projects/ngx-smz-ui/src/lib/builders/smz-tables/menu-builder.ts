import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzTableBuilder } from './state-builder';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzMenuTableBuilder<TData, TMappedData> extends SmzBuilderUtilities<SmzMenuTableBuilder<TData, TMappedData>> {
  protected override that = this;
  constructor(private tableBuilderRef: SmzTableBuilder<TData>) {
    super();
  }

  public item(label: string = null, icon: string = null, tooltip: string = null): SmzMenuItemTableBuilder<SmzMenuTableBuilder<TData, TMappedData>, TData, TMappedData> {
    this.tableBuilderRef.tableState.actions.menu.isVisible = true;
    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    this.tableBuilderRef.tableState.actions.menu.items.push(item);
    return new SmzMenuItemTableBuilder<SmzMenuTableBuilder<TData, TMappedData>, TData, TMappedData>(this, null, item);
  }

  public separator(): SmzMenuTableBuilder<TData, TMappedData> {
    this.tableBuilderRef.tableState.actions.menu.items.push({ separator: true });
    return this;
  }

  public useInline(minWidth: string = 'auto'): SmzMenuTableBuilder<TData, TMappedData> {
    this.tableBuilderRef.tableState.actions.menu.behavior = 'inline';
    this.tableBuilderRef.tableState.actions.menu.minWidth = minWidth;
    return this;
  }

  public get table(): SmzTableBuilder<TData> {
    return this.tableBuilderRef;
  }

}

export class SmzMenuItemTableBuilder<TBuilder, TData, TMappedData = TData> extends SmzBuilderUtilities<SmzMenuItemTableBuilder<TBuilder, TData, TMappedData>> {
  protected override that = this;
  constructor(private builderRef: TBuilder, private parentRef: SmzMenuItemTableBuilder<TBuilder, TData, TMappedData>, private itemRef: SmzMenuItem) {
    super();
  }

  public addChild(label: string, icon: string = null): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [] };
    this.itemRef.items.push(item);

    return new SmzMenuItemTableBuilder(this.builderRef, this, item);
  }

  public setCallback(callback: (item: TMappedData) => void): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.command = callback;
    return this.that;
  }

  public setRedirect(paths: string[]): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.routerLink = paths;
    return this.that;
  }

  public setVisibilityRule(callback: (item: TMappedData) => boolean): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    if (this.itemRef.conditional !== null && this.itemRef.conditional !== undefined) {
      throw Error('You can\'t call \'setVisibilityRule\' in conjunction with setActivationRule');
    }
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this.that;
  }

  public setActivationRule(callback: (item: TMappedData) => boolean): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    if (this.itemRef.conditional !== null && this.itemRef.conditional !== undefined) {
      throw Error('You can\'t call \'setActivationRule\' in conjunction with setVisibilityRule');
    }
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this.that;
  }

  public hide(): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.visible = false;
    return this.that;
  }

  public disable(): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.disabled = true;
    return this.that;
  }

  public addTransformRule<T>(callback: (item: T) => Partial<SmzUiMenuItem>): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.transforms.push(callback);
    return this.that;
  }

  public setDataMapping(callback: (item: TData) => TMappedData): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.dataMap = callback;
    return this.that;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this.that;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this.that;
  }

  public setIcon(icon: string): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.icon = icon;
    return this.that;
  }

  public setStyles(styleClass: string): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.styleClass = styleClass;
    return this.that;
  }

  public setTooltip(message: string): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    this.itemRef.tooltip = message;
    return this.that;
  }

  public get menu(): TBuilder {
    return this.builderRef;
  }

  public applyChild(): SmzMenuItemTableBuilder<TBuilder, TData, TMappedData> {
    return this.parentRef;
  }

}