import '@angular/compiler';
import { signal } from '@angular/core';
import { Actions, Store } from '@ngxs/store';
import { Subject } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';
import { NgxSmzUiConfig } from '../../../../ngx-smz-ui.config';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { AuthenticationActions } from '../../../../state/global/authentication/authentication.actions';
import { MenuCreation } from '../models/menu-creation';
import { MenuHelperService } from './menu-helper-service';

/** Menu de navegação da autorização (`rbkUtils.authorization.navigationMenu`), como o core o declara. */
const NAVIGATION_MENU: MenuCreation = { label: 'Administração', items: [{ label: 'Usuários', routerLink: ['/usuarios'] }] };

function labels(items: SmzUiMenuItem[]): string[] {
  return items.map((item) => item.label ?? '');
}

/** Serviço com o fluxo de ações e a store falsos: toda claim é concedida. */
function create(): { service: MenuHelperService; actions: Subject<unknown> } {
  GlobalInjector.config = {
    rbkUtils: { authorization: { navigationMenu: NAVIGATION_MENU, profileMenu: [], validationSelectors: { hasAnyOfClaimAccess: (): (() => boolean) => (): boolean => true } } },
  } as unknown as NgxSmzUiConfig;
  const actions = new Subject<unknown>();
  const store = { selectSnapshot: (): boolean => true } as unknown as Store;

  return { service: new MenuHelperService(actions as unknown as Actions, store), actions };
}

describe('MenuHelperService.bindNavigationMenuToSidebar (smarza/ng-smz#101)', () => {
  afterEach(() => {
    GlobalInjector.config = null;
  });

  it('sem setMenu nem setMenuBuild: mescla só o menu de navegação ao que o signal já tem, como antes', () => {
    const { service } = create();
    const sidebar = signal<SmzUiMenuItem[]>([{ label: 'Clientes', routerLink: ['/clientes'] }]);

    service.bindNavigationMenuToSidebar(sidebar);
    expect(labels(sidebar())).toEqual(['Clientes', 'Administração']);

    // Um rebuild não duplica o menu de navegação.
    service.rebuild();
    expect(labels(sidebar())).toEqual(['Clientes', 'Administração']);
    expect(labels(sidebar()[1].items ?? [])).toEqual(['Usuários']);
  });

  it('com setMenu: o signal recebe o menu do app, que já traz o de navegação uma vez só', () => {
    const { service } = create();
    const sidebar = signal<SmzUiMenuItem[]>([]);

    service.bindNavigationMenuToSidebar(sidebar);
    service.setMenu([{ label: 'Cadastros', items: [{ label: 'Clientes', routerLink: ['/clientes'] }] }]);

    expect(labels(sidebar())).toEqual(['Cadastros', 'Administração']);
    expect(sidebar().filter((item) => item.label === 'Administração')).toHaveLength(1);
    expect(sidebar()).toEqual(service.menu);
    expect(sidebar()).not.toBe(service.menu);
  });

  it('com setMenuBuild: o signal acompanha cada rebuild, inclusive os de LocalLoginSuccess e RemoteLoginSuccess', () => {
    const { service, actions } = create();
    const sidebar = signal<SmzUiMenuItem[]>([{ label: 'Antes do primeiro rebuild' }]);
    let groups: MenuCreation[] = [{ label: 'Cadastros', items: [{ label: 'Clientes', routerLink: ['/clientes'] }] }];
    service.setMenuBuild(() => groups);

    service.bindNavigationMenuToSidebar(sidebar);
    // O menu só existe depois do primeiro rebuild: até lá o signal fica como está.
    expect(labels(sidebar())).toEqual(['Antes do primeiro rebuild']);

    service.rebuild();
    expect(labels(sidebar())).toEqual(['Cadastros', 'Administração']);

    groups = [...groups, { label: 'Vendas', items: [{ label: 'Pedidos', routerLink: ['/pedidos'] }] }];
    actions.next({ action: new AuthenticationActions.LocalLoginSuccess(), status: 'SUCCESSFUL' });
    expect(labels(sidebar())).toEqual(['Cadastros', 'Vendas', 'Administração']);

    groups = [{ label: 'Relatórios', items: [{ label: 'Vendas', routerLink: ['/relatorios/vendas'] }] }];
    actions.next({ action: new AuthenticationActions.RemoteLoginSuccess('token', 'refresh'), status: 'SUCCESSFUL' });
    expect(labels(sidebar())).toEqual(['Relatórios', 'Administração']);
  });
});
