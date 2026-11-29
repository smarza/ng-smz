import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

export class SmzGenericMenuBuilder<TGet> extends SmzBuilderUtilities<SmzGenericMenuBuilder<TGet>> {
  protected override that = this;
  constructor(private builderRef: TGet, private itemsRef: SmzMenuItem[] = []) {
    super();
  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzSmzMenuItemItemBuilder<TGet> {
    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    this.itemsRef.push(item);
    return new SmzSmzMenuItemItemBuilder(this, null, item);
  }

  public get back(): TGet {
    return this.builderRef;
  }

  public build(): SmzMenuItem[] {
    return this.itemsRef;
  }

}

export class SmzSmzMenuItemItemBuilder<TGet> {
  constructor(
    private menuBuilderRef: SmzGenericMenuBuilder<TGet>,
    private parentRef: SmzSmzMenuItemItemBuilder<TGet>,
    private itemRef: SmzMenuItem
  ) {

  }

  public addChild(label: string, icon: string = null): SmzSmzMenuItemItemBuilder<TGet> {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    const item: SmzMenuItem = { label, icon, transforms: [] };
    this.itemRef.items.push(item);

    return new SmzSmzMenuItemItemBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback<T>(callback: (item: T) => void): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.routerLink = paths;
    return this;
  }

  public hasClaimAccess(claim: string): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.hasClaimAccess = claim;
    return this;
  }

  public setVisibilityRule<T>(callback: (item: T) => boolean): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.conditional = { condition: callback, property: 'visible' };
    return this;
  }

  public setActivationRule<T>(callback: (item: T) => boolean): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.conditional = { condition: callback, property: 'disabled' };
    return this;
  }

  public hide(): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.disabled = true;
    return this;
  }

  public addTransformRule<T>(callback: (item: T) => Partial<SmzUiMenuItem>): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.transforms.push(callback);
    return this;
  }

  public askForConfirmation(title: string, message: string): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: false
    };
    return this;
  }

  public askForCriticalConfirmation(title: string, message: string): SmzSmzMenuItemItemBuilder<TGet> {
    this.itemRef.confirmable = {
      title,
      message,
      isCritical: true
    };
    return this;
  }

  public get menu(): SmzGenericMenuBuilder<TGet> {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzSmzMenuItemItemBuilder<TGet> {
    return this.parentRef;
  }

}