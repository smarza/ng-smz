import { MenuItem } from 'primeng/api';
import { SmzCardActions } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzTimelineBuilder } from './state-builder';

export class SmzTimelineMenuBuilder<T> {
  public items: SmzMenuItem[] = [];
  constructor(private _cardsBuilder: SmzTimelineBuilder<T>, protected _action: SmzCardActions<T>, items: SmzMenuItem[] = []) {
    this.items = items;
    _action.callback = null;
  }

  public useDynamic(callback: (row: T) => SmzMenuItem[]): SmzTimelineMenuBuilder<T> {
    this._action.callback = callback;
    return this;
  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzMenuItemCardsBuilder<T> {

    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false, confirmable: null };
    this.items.push(item);

    return new SmzMenuItemCardsBuilder(this, null, item);
  }

  public separator(): SmzTimelineMenuBuilder<T> {
    this.items.push({ separator: true });
    return this;
  }

  public get timeline(): SmzTimelineBuilder<T> {

    if (this._action.callback == null) {
      this._action.callback = () => this.items;
    }

    return this._cardsBuilder;
  }

  public setButtonClass(style: string): SmzTimelineMenuBuilder<T> {
    this._action.buttonClass = style;
    return this;
  }

  public setIcon(style: string): SmzTimelineMenuBuilder<T> {
    this._action.icon = style;
    return this;
  }

  public setStyleClass(style: string): SmzTimelineMenuBuilder<T> {
    this._action.styleClass = style;
    return this;
  }
}

export class SmzMenuItemCardsBuilder<T> {
  constructor(private _menuBuilder: SmzTimelineMenuBuilder<T>, private _parent: SmzMenuItemCardsBuilder<T>, private _item: SmzMenuItem) {

  }

  public addChild(label: string, icon: string = null): SmzMenuItemCardsBuilder<T> {
    if (this._item.items == null) {
      this._item.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [], confirmable: null };
    this._item.items.push(item);

    return new SmzMenuItemCardsBuilder(this._menuBuilder, this, item);
  }

  public setCallback(callback: (item: T) => void): SmzMenuItemCardsBuilder<T> {
    this._item.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemCardsBuilder<T> {
    this._item.routerLink = paths;
    return this;
  }

  public setVisibilityRule(callback: (item: T) => boolean): SmzMenuItemCardsBuilder<T> {
    this._item.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule(callback: (item: T) => boolean): SmzMenuItemCardsBuilder<T> {
    this._item.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemCardsBuilder<T> {
    this._item.visible = false;
    return this;
  }

  public disable(): SmzMenuItemCardsBuilder<T> {
    this._item.disabled = true;
    return this;
  }

  public addTransformRule(callback: (item: T) => Partial<MenuItem>): SmzMenuItemCardsBuilder<T> {
    this._item.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<T> {
    this._item.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<T> {
    this._item.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzTimelineMenuBuilder<T> {
    return this._menuBuilder;
  }

  public applyChild(): SmzMenuItemCardsBuilder<T> {
    return this._parent;
  }

}