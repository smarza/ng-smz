/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable, WritableSignal } from '@angular/core';
import { Actions, ofActionSuccessful, Store } from '@ngxs/store';
import { AuthenticationActions } from '../../../../state/global/authentication/authentication.actions';
import { MenuCreation } from '../models/menu-creation';
import { SmzNotification } from '../models/notifications';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { sortMenuItemsByLabel } from '../functions/sort-menu-build';
import { cloneDeep } from 'lodash-es';
import { SmzMenuItem } from '../../../smz-menu/models/smz-menu-item';
import { sortArrayOfObjects } from '../../../../common/utils/utils';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Injectable({ providedIn: 'root' })
export class MenuHelperService {
  public menu: SmzUiMenuItem[];
  public profile: SmzUiMenuItem[];
  public notifications: SmzNotification[];
  private menuCreationCallback: () => MenuCreation[];
  private profileCreationCallback: () => MenuCreation[];
  private menuCreationData: MenuCreation[];
  private profileCreationData: MenuCreation[];
  private accessMenuBehavior: 'hide' | 'disable' = 'hide';
  private accessProfileBehavior: 'hide' | 'disable' = 'hide';
  private readonly sidebarNavigationTargets: WritableSignal<SmzUiMenuItem[]>[] = [];

  constructor(private actions$: Actions, private store: Store) {
    this.actions$.pipe(ofActionSuccessful(AuthenticationActions.RemoteLoginSuccess)).subscribe(() => {
      this.rebuild();
    });

    this.actions$.pipe(ofActionSuccessful(AuthenticationActions.LocalLoginSuccess)).subscribe(() => {
      this.rebuild();
    });
  }

  public rebuild(): void {
    this.menu = null;
    this.profile = null;

    if (this.menuCreationCallback) {
      const menu = this.menuCreationCallback();
      this.setMenu(menu);
    }
    else {
      this.setupMenu();
    }

    if (this.profileCreationCallback) {
      const profile = this.profileCreationCallback();
      this.setProfile(profile);
    }
    else {
      this.setupProfile();
    }

    this.refreshSidebarNavigationBindings();

  }

  public setMenuBuild(callback: () => MenuCreation[]): void {
    this.menuCreationCallback = () => sortMenuItemsByLabel(callback());
  }

  public setProfileBuild(callback: () => MenuCreation[]): void {
    this.profileCreationCallback = () => sortMenuItemsByLabel(callback());
  }

  public setMenu(data: MenuCreation[], accessBehavior: 'hide' | 'disable' = 'hide'): void {
    this.menuCreationData = data;
    this.accessMenuBehavior = accessBehavior;

    this.setupMenu();
    this.refreshSidebarNavigationBindings();
  }

  public setProfile(data: MenuCreation[], accessBehavior: 'hide' | 'disable' = 'hide'): void {
    this.profileCreationData = data;
    this.accessProfileBehavior = accessBehavior;

    this.setupProfile();
  }

  public setNotifications(data: SmzNotification[]): void {
    this.notifications = data;
  }

  public clearNotifications(): void {
    this.notifications = [];
  }

  /**
   * Liga um signal de sidebar (por exemplo o `appSidebar` do `@ngx-smz/layout`) ao menu do core.
   *
   * - App que monta o menu com `setMenu` ou `setMenuBuild`: o signal recebe o menu montado (`menu`, que já inclui o
   *   menu de navegação da autorização) e é atualizado a cada `setMenu` e a cada `rebuild()`, inclusive os que o
   *   serviço dispara em `RemoteLoginSuccess` e `LocalLoginSuccess`. Com `setMenuBuild`, o menu existe a partir do
   *   primeiro `rebuild()`; até lá o signal fica como está.
   * - App que nunca chamou `setMenu` nem `setMenuBuild`: só o menu de navegação da autorização
   *   (`rbkUtils.authorization.navigationMenu`) é mesclado ao que o signal já tem.
   */
  public bindNavigationMenuToSidebar(sidebar: WritableSignal<SmzUiMenuItem[]>): void {
    const without = this.sidebarNavigationTargets.filter((s) => s !== sidebar);

    this.sidebarNavigationTargets.length = 0;
    this.sidebarNavigationTargets.push(...without, sidebar);
    this.refreshSidebarNavigationBindings();
  }

  private refreshSidebarNavigationBindings(): void {
    if (this.menuCreationCallback != null || this.menuCreationData != null) {
      // O app monta o menu pelo serviço (smarza/ng-smz#101): o signal recebe esse menu, sem mesclar a navegação de novo.
      if (this.menu == null) {
        return;
      }

      for (const target of this.sidebarNavigationTargets) {
        target.set(cloneDeep(this.menu));
      }

      return;
    }

    for (const target of this.sidebarNavigationTargets) {
      const stripped = this.stripAuthorizationNavigationMenuFromMenuItems(cloneDeep(target()));

      target.set(this.mergeNavigationMenuIntoMenuItems(stripped));
    }
  }

  private stripAuthorizationNavigationMenuFromMenuItems(sidebarItems: SmzUiMenuItem[]): SmzUiMenuItem[] {
    const items = cloneDeep(sidebarItems ?? []);

    if (GlobalInjector?.config?.rbkUtils?.authorization?.navigationMenu == null) {
      return items;
    }

    const navigationMenu = GlobalInjector.config.rbkUtils.authorization.navigationMenu;
    const navigationRootChildLabels = new Set(
      (navigationMenu.items ?? [])
        .map((c) => c.label)
        .filter((label): label is string => label != null)
    );
    const sameLabelNode = items.find((x) => x.label === navigationMenu.label);

    if (sameLabelNode != null) {
      if (sameLabelNode.items?.length) {
        sameLabelNode.items = sameLabelNode.items.filter(
          (child) => !navigationRootChildLabels.has(child.label)
        );
      }

      return items;
    }

    return items.filter((x) => x.label !== navigationMenu.label);
  }

  private mergeNavigationMenuIntoMenuItems(sidebarItems: SmzUiMenuItem[]): SmzUiMenuItem[] {
    const items = cloneDeep(sidebarItems ?? []);

    if (GlobalInjector?.config?.rbkUtils?.authorization?.navigationMenu == null) {
      return items;
    }

    const navigationMenu = GlobalInjector.config.rbkUtils.authorization.navigationMenu;
    const navigationChildCreations = navigationMenu.items ?? [];
    const withSameLabel = items.find(x => x.label === navigationMenu.label);

    if (withSameLabel != null) {
      if (withSameLabel.items == null) {
        withSameLabel.items = [];
      }

      const mergedFromNavigation: SmzUiMenuItem[] = [];

      for (const creation of navigationChildCreations) {
        const subItem = this.addMenuItemRecursive(creation, this.accessMenuBehavior);

        if (subItem != null) {
          mergedFromNavigation.push(subItem);
        }
      }

      withSameLabel.items = sortArrayOfObjects(
        [...withSameLabel.items, ...mergedFromNavigation],
        'label',
        1
      );
    }
    else {
      const item = this.addMenuItemRecursive(navigationMenu, this.accessMenuBehavior);

      if (item?.items?.length > 0 || item?.command != null || item?.routerLink != null) {
        items.push(item);
      }
    }

    return items;
  }

  private applyAuthorizationNavigationMenuToMenuCreations(creationData: MenuCreation[]): MenuCreation[] {
    const extras: MenuCreation[] = [];

    if (GlobalInjector.config.rbkUtils.authorization.navigationMenu == null) {
      return extras;
    }

    const navigationMenu = GlobalInjector.config.rbkUtils.authorization.navigationMenu;
    const navigationItems = navigationMenu.items ?? [];
    const withSameLabel = creationData.find(x => x.label === navigationMenu.label);

    if (withSameLabel != null) {
      if (withSameLabel.items == null) {
        withSameLabel.items = [];
      }

      withSameLabel.items = sortArrayOfObjects([...withSameLabel.items, ...navigationItems], 'label', 1);
    }
    else {
      extras.push(navigationMenu);
    }

    return extras;
  }

  private setupMenu(): void {
    if (this.menuCreationData == null) {
      return;
    }

    const creationData = this.menuCreationData;
    this.menu = [];
    const extras = this.applyAuthorizationNavigationMenuToMenuCreations(creationData);

    for (const creation of creationData) {

      const item = this.addMenuItemRecursive(creation, this.accessMenuBehavior);

      if (item?.items?.length > 0 || (item?.command != null || item?.routerLink != null)) {
        this.menu.push(item);
      }
    }

    for (const creation of extras) {

      const item = this.addMenuItemRecursive(creation, this.accessMenuBehavior);

      if (item?.items?.length > 0 || (item?.command != null || item?.routerLink != null)) {
        this.menu.push(item);
      }
    }

  }

  private setupProfile(): void {
    if (this.profileCreationData == null) return;

    this.profile = [];

    for (const creation of [...GlobalInjector.config.rbkUtils.authorization.profileMenu, ...this.profileCreationData]) {

      const item = this.addMenuItemRecursive(creation, this.accessProfileBehavior);

      if (item != null) {
        this.profile.push(item);
      }
    }
  }

  private addMenuItemRecursive(creation: MenuCreation, accessBehavior: 'hide' | 'disable'): SmzMenuItem {

    if (creation.visible === false) {
      return null;
    }

    const result: SmzMenuItem = {
      label: creation.label,
      icon: creation.icon,
      command: creation.command,
      routerLink: creation.routerLink,
      disabled: creation.disabled,
      hideSeparator: creation.hideSeparator,
      showAsCaption: creation.showAsCaption,
      items: []
    };

    // PERCORRER E MONTAR RECURSIVAMENTE OS SUB-ITENS DESTE MENU.
    for (const item of creation.items ?? []) {
      const subItem = this.addMenuItemRecursive(item, accessBehavior);
      if (subItem != null) {
        result.items.push(subItem);
      }
    }

    // // SE O MENU NÃO TIVER SUB-ITEMS.
    // if (result.items == null || result.items.length === 0) {
    //   // SE O MENU NÃO TIVER AÇÃO.
    //   if (result.routerLink == null && result.command == null) {
    //     // COMO O MENU ESTÁ VAZIO E NÃO TEM AÇÃO, ELE NÃO PRECISA SER RENDERIZADO.
    //     return null;
    //   }
    // }

    // Todo: Verificar se o GlobalInjector existe nesse momento
    if (GlobalInjector?.config?.rbkUtils?.authorization?.validationSelectors == null){
      console.warn('GlobalInjector not working here (validationSelectors menu-helper-service)');
    }

    const validationSelectors = GlobalInjector.config.rbkUtils.authorization.validationSelectors;

    // CHECAR ACESSO DO USUÁRIO
    const hasAccess = creation.claims == null || creation.claims.length == 0 ? true : this.store.selectSnapshot(validationSelectors.hasAnyOfClaimAccess(creation.claims));

    if (!hasAccess) {
      return accessBehavior === 'hide' ? null : { ...result, disabled: true };
    }
    else {
      return result;
    }
  }

}