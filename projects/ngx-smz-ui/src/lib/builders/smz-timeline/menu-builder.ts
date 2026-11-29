import { SmzCardActions } from '../../modules/smz-cards/models/smz-cards-state';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzTimelineBuilder } from './state-builder';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzTimelineMenuBuilder<T> {
  public items: SmzMenuItem[] = [];
  constructor(
    private cardsBuilderRef: SmzTimelineBuilder<T>,
    protected actionRef: SmzCardActions<T>,
    items: SmzMenuItem[] = []
  ) {
    this.items = items;
    actionRef.callback = null;
  }

  public useDynamic(callback: (row: T) => SmzMenuItem[]): SmzTimelineMenuBuilder<T> {
    this.actionRef.callback = callback;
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

    if (this.actionRef.callback === null || this.actionRef.callback === undefined) {
      this.actionRef.callback = (): SmzMenuItem[] => this.items;
    }

    return this.cardsBuilderRef;
  }

  public setButtonClass(style: string): SmzTimelineMenuBuilder<T> {
    this.actionRef.buttonClass = style;
    return this;
  }

  public setIcon(style: string): SmzTimelineMenuBuilder<T> {
    this.actionRef.icon = style;
    return this;
  }

  public setStyleClass(style: string): SmzTimelineMenuBuilder<T> {
    this.actionRef.styleClass = style;
    return this;
  }
}

export class SmzMenuItemCardsBuilder<T> {
  constructor(
    private menuBuilderRef: SmzTimelineMenuBuilder<T>,
    private parentRef: SmzMenuItemCardsBuilder<T>,
    private itemRef: SmzMenuItem
  ) {

  }

  public addChild(label: string, icon: string = null): SmzMenuItemCardsBuilder<T> {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [], confirmable: null };
    this.itemRef.items.push(item);

    return new SmzMenuItemCardsBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback(callback: (item: T) => void): SmzMenuItemCardsBuilder<T> {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemCardsBuilder<T> {
    this.itemRef.routerLink = paths;
    return this;
  }

  public setVisibilityRule(callback: (item: T) => boolean): SmzMenuItemCardsBuilder<T> {
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule(callback: (item: T) => boolean): SmzMenuItemCardsBuilder<T> {
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemCardsBuilder<T> {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzMenuItemCardsBuilder<T> {
    this.itemRef.disabled = true;
    return this;
  }

  public addTransformRule(callback: (item: T) => Partial<SmzUiMenuItem>): SmzMenuItemCardsBuilder<T> {
    this.itemRef.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<T> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemCardsBuilder<T> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzTimelineMenuBuilder<T> {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzMenuItemCardsBuilder<T> {
    return this.parentRef;
  }

}