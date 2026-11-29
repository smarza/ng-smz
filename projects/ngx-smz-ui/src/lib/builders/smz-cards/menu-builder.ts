import { SmzCardActions } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzCardsBuilder } from './state-builder';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzCardsMenuBuilder<TData> {
  public items: SmzMenuItem[] = [];
  constructor(private cardsBuilderRef: SmzCardsBuilder<TData>, protected cardAction: SmzCardActions<TData>, items: SmzMenuItem[] = []) {
    this.items = items;
    cardAction.callback = null;
  }

  public useDynamic(callback: (row: TData) => SmzMenuItem[]): SmzCardsMenuBuilder<TData> {
    this.cardAction.callback = callback;
    return this;
  }

  public item(label: string, icon: string | null = null, tooltip: string | null = null): SmzMenuItemCardsBuilder<TData> {

    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false, confirmable: null };
    this.items.push(item);

    return new SmzMenuItemCardsBuilder(this, null, item);
  }

  public separator(): SmzCardsMenuBuilder<TData> {
    this.items.push({ separator: true });
    return this;
  }

  public get cards(): SmzCardsBuilder<TData> {

    if (this.cardAction.callback === null || this.cardAction.callback === undefined) {
      this.cardAction.callback = (): SmzMenuItem[] => this.items;
    }

    return this.cardsBuilderRef;
  }

  public setButtonClass(style: string): SmzCardsMenuBuilder<TData> {
    this.cardAction.buttonClass = style;
    return this;
  }

  public setIcon(style: string): SmzCardsMenuBuilder<TData> {
    this.cardAction.icon = style;
    return this;
  }

  public setStyleClass(style: string): SmzCardsMenuBuilder<TData> {
    this.cardAction.styleClass = style;
    return this;
  }
}

export class SmzMenuItemCardsBuilder<TData> {
  constructor(private menuBuilderRef: SmzCardsMenuBuilder<TData>, private parentItemBuilder: SmzMenuItemCardsBuilder<TData> | null, private menuItem: SmzMenuItem) {

  }

  public addChild(label: string, icon: string | null = null): SmzMenuItemCardsBuilder<TData> {
    if (this.menuItem.items === null || this.menuItem.items === undefined) {
      this.menuItem.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [], confirmable: null };
    this.menuItem.items.push(item);

    return new SmzMenuItemCardsBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback(callback: (item: TData) => void): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.routerLink = paths;
    return this;
  }

  public setVisibilityRule(callback: (item: TData) => boolean): SmzMenuItemCardsBuilder<TData> {
    if (this.menuItem.conditional?.condition !== null && this.menuItem.conditional?.condition !== undefined) {
      throw Error('You can\'t call setVisibilityRule() while calling setActivationRule()');
    }
    this.menuItem.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule(callback: (item: TData) => boolean): SmzMenuItemCardsBuilder<TData> {
    if (this.menuItem.conditional?.condition !== null && this.menuItem.conditional?.condition !== undefined) {
      throw Error('You can\'t call setActivationRule() while calling setVisibilityRule()');
    }
    this.menuItem.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.visible = false;
    return this;
  }

  public disable(): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.disabled = true;
    return this;
  }

  public addTransformRule(callback: (item: TData) => Partial<SmzUiMenuItem>): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<TData> {
    this.menuItem.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzCardsMenuBuilder<TData> {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzMenuItemCardsBuilder<TData> | null {
    return this.parentItemBuilder;
  }

}