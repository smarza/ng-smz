import { MenuCreation } from '../../modules/smz-layouts/core/models/menu-creation';
import { SmzMenuItem } from '../../modules/smz-menu/models/smz-menu-item';
import { SmzBuilderUtilities } from '../common/smz-builder-utilities';

export class SmzMenuCreationBuilder<TGet> extends SmzBuilderUtilities<SmzMenuCreationBuilder<TGet>> {
  protected override that = this;
  constructor(private builderRef: TGet, private itemsRef: MenuCreation[] = []) {
    super();
  }

  public item(label: string, icon: string = null, tooltip: string = null): SmzMenuCreationItemBuilder<TGet> {
    const item: SmzMenuItem = { label, icon, tooltip, transforms: [], visible: true, disabled: false };
    this.itemsRef.push(item as MenuCreation);
    return new SmzMenuCreationItemBuilder(this, null, item as MenuCreation);
  }

  public get back(): TGet {
    return this.builderRef;
  }

  public build(): SmzMenuItem[] {
    return this.itemsRef as unknown as SmzMenuItem[];
  }

}

export class SmzMenuCreationItemBuilder<TGet> {
  constructor(
    private menuBuilderRef: SmzMenuCreationBuilder<TGet>,
    private parentRef: SmzMenuCreationItemBuilder<TGet>,
    private itemRef: MenuCreation
  ) {

  }

  public addChild(label: string, icon: string = null): SmzMenuCreationItemBuilder<TGet> {
    if (this.itemRef.items === null || this.itemRef.items === undefined) {
      this.itemRef.items = [];
    }
    // const item: MenuCreation = { label, icon, transforms: [] };
    const item: MenuCreation = { label, icon, claims: [] };
    this.itemRef.items.push(item);

    return new SmzMenuCreationItemBuilder(this.menuBuilderRef, this, item);
  }

  public setCallback<T>(callback: (item: T) => void): SmzMenuCreationItemBuilder<TGet> {
    this.itemRef.command = callback;
    return this;
  }

  public setRedirect(paths: string[]): SmzMenuCreationItemBuilder<TGet> {
    this.itemRef.routerLink = paths;
    return this;
  }

  public hasClaimAccess(claim: string): SmzMenuCreationItemBuilder<TGet> {
    this.itemRef.claims.push(claim);
    return this;
  }

  // public setVisibilityRule<T>(callback: (item: T) => boolean): SmzMenuCreationItemBuilder {
  //   this.itemRef.conditional = { condition: callback, property: 'visible' };
  //   return this;
  // }

  // public setActivationRule<T>(callback: (item: T) => boolean): SmzMenuCreationItemBuilder {
  //   this.itemRef.conditional = { condition: callback, property: 'disabled' };
  //   return this;
  // }

  public hide(): SmzMenuCreationItemBuilder<TGet> {
    this.itemRef.visible = false;
    return this;
  }

  public disable(): SmzMenuCreationItemBuilder<TGet> {
    this.itemRef.disabled = true;
    return this;
  }

  // public addTransformRule<T>(callback: (item: T) => Partial<MenuItem>): SmzMenuCreationItemBuilder {
  //   this.itemRef.transforms.push(callback);
  //   return this;
  // }

  // public askForConfirmation(title: string, message: string): SmzMenuCreationItemBuilder {
  //   this.itemRef.confirmable = {
  //     title,
  //     message,
  //     isCritical: false
  //   };
  //   return this;
  // }

  // public askForCriticalConfirmation(title: string, message: string): SmzMenuCreationItemBuilder {
  //   this.itemRef.confirmable = {
  //     title,
  //     message,
  //     isCritical: true
  //   };
  //   return this;
  // }

  public get menu(): SmzMenuCreationBuilder<TGet> {
    return this.menuBuilderRef;
  }

  public applyChild(): SmzMenuCreationItemBuilder<TGet> {
    return this.parentRef;
  }

}