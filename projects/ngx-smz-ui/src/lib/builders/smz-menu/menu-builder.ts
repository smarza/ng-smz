import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzMenuBuilder extends SmzBuilderUtilities<SmzMenuBuilder> {
  protected override that = this;
  private itemsRef: SmzMenuItem[] = [];

  public item(label: string, icon: string = null, tooltip: string = null): SmzMenuItemBuilder {
    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    this.itemsRef.push(item);
    return new SmzMenuItemBuilder(this, null, item);
  }

  public separator(): SmzMenuBuilder {
    this.itemsRef.push({ separator: true });
    return this;
  }

  public build(): SmzMenuItem[] {
    return this.itemsRef;
  }

}

export class SmzMenuItemBuilder {
  constructor(
    private menuBuilderRef: SmzMenuBuilder,
    private parentRef: SmzMenuItemBuilder,
    private itemRef: SmzMenuItem
  ) {

  }

  public addChild(label: string, icon: string = null): SmzMenuItemBuilder {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [] };
    this.itemRef.items.push(item);

    return new SmzMenuItemBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback<T>(callback: (item: T) => void): SmzMenuItemBuilder {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuItemBuilder {
    this.itemRef.routerLink = paths;
    return this;
  }

  public setVisibilityRule<T>(callback: (item: T) => boolean): SmzMenuItemBuilder {
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule<T>(callback: (item: T) => boolean): SmzMenuItemBuilder {
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzMenuItemBuilder {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzMenuItemBuilder {
    this.itemRef.disabled = true;
    return this;
  }

  public addTransformRule<T>(callback: (item: T) => Partial<SmzUiMenuItem>): SmzMenuItemBuilder {
    this.itemRef.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzMenuItemBuilder {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzMenuItemBuilder {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzMenuBuilder {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzMenuItemBuilder {
    return this.parentRef;
  }

}