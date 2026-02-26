import { MenuItem } from 'primeng/api';
import { SmzCardActions } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzCardsBuilder } from './state-builder';

export class SmzCardsMenuBuilder<TData> {
  public items: SmzMenuItem[] = [];
  constructor(private _cardsBuilder: SmzCardsBuilder<TData>, protected _action: SmzCardActions<TData>, items: SmzMenuItem[] = []) {
    this.items = items;
    _action.callback = null;
  }

  public useDynamic(callback: (row: TData) => SmzMenuItem[]): SmzCardsMenuBuilder<TData> {
    this._action.callback = callback;
    return this;
  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzMenuItemCardsBuilder<TData> {

    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false, confirmable: null };
    this.items.push(item);

    return new SmzMenuItemCardsBuilder(this, null, item);
  }

  public separator(): SmzCardsMenuBuilder<TData> {
    this.items.push({ separator: true });
    return this;
  }

  public get cards(): SmzCardsBuilder<TData> {

    if (this._action.callback == null) {
      this._action.callback = () => this.items;
    }

    return this._cardsBuilder;
  }

  public setButtonClass(style: string): SmzCardsMenuBuilder<TData> {
    this._action.buttonClass = style;
    return this;
  }

  public setIcon(style: string): SmzCardsMenuBuilder<TData> {
    this._action.icon = style;
    return this;
  }

  public setStyleClass(style: string): SmzCardsMenuBuilder<TData> {
    this._action.styleClass = style;
    return this;
  }
}

export class SmzMenuItemCardsBuilder<TData> {
  constructor(private _menuBuilder: SmzCardsMenuBuilder<TData>, private _parent: SmzMenuItemCardsBuilder<TData>, private _item: SmzMenuItem) {

  }

  public addChild(label: string, icon: string = null): SmzMenuItemCardsBuilder<TData> {
    if (this._item.items == null) {
      this._item.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [], confirmable: null };
    this._item.items.push(item);

    return new SmzMenuItemCardsBuilder(this._menuBuilder, this, item);
  }

  public setCallback(callback: (item: TData) => void): SmzMenuItemCardsBuilder<TData> {
    this._item.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemCardsBuilder<TData> {
    this._item.routerLink = paths;
    return this;
  }

  public setVisibilityRule(callback: (item: TData) => boolean): SmzMenuItemCardsBuilder<TData> {
    if (this._item.conditional?.condition != null) {
      throw Error(`You can't call setVisibilityRule() while calling setActivationRule()`);
    }
    this._item.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule(callback: (item: TData) => boolean): SmzMenuItemCardsBuilder<TData> {
    if (this._item.conditional?.condition != null) {
      throw Error(`You can't call setActivationRule() while calling setVisibilityRule()`);
    }
    this._item.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemCardsBuilder<TData> {
    this._item.visible = false;
    return this;
  }

  public disable(): SmzMenuItemCardsBuilder<TData> {
    this._item.disabled = true;
    return this;
  }

  public addTransformRule(callback: (item: TData) => Partial<MenuItem>): SmzMenuItemCardsBuilder<TData> {
    this._item.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<TData> {
    this._item.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<TData> {
    this._item.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzCardsMenuBuilder<TData> {
    return this._menuBuilder;
  }

  public applyChild(): SmzMenuItemCardsBuilder<TData> {
    return this._parent;
  }

}