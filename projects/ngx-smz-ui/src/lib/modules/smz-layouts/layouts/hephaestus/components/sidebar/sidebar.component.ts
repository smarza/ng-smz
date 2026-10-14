/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, Component, ContentChildren, inject, Input, QueryList, TemplateRef } from '@angular/core';
import { Store } from '@ngxs/store';
import { PrimeTemplate } from 'primeng/api';
import { LayoutUiSelectors } from '../../../../../../state/ui/layout/layout.selectors';
import { RouterState } from '@ngxs/router-plugin';
import { UiHephaestusSelectors } from '../../state/ui-layout.selectors';
import { MenuType } from '../../../../core/models/menu-types';
import { GlobalInjector } from '../../../../../../common/services/global-injector';
import { SmzMenuItem } from '../../../../../smz-menu/models/smz-menu-item';
import { Observable } from 'rxjs';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-hephaestus-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  host: { 'class': 'z-30' },
  standalone: false
})
export class HephaestusSidebarComponent implements AfterContentInit {
  @ContentChildren(PrimeTemplate) templates: QueryList<PrimeTemplate>;
  public layout$ = inject(Store).select(UiHephaestusSelectors.layout);
  public appName$ = inject(Store).select(LayoutUiSelectors.appName);
  public currentRoute$: Observable<any> = inject(Store).select(RouterState.state());
  public appLayoutLogo$ = inject(Store).select(LayoutUiSelectors.appDarkLogo);
  public headerExtrasTemplate: TemplateRef<any>;
  @Input() public menu: SmzMenuItem[];
  public isAnyMenuExpanded = false;
  public menuType = MenuType;
  public uiConfig = GlobalInjector.config;
  constructor() { }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'headerExtras':
        this.headerExtrasTemplate = item.template;
        break;
      }
    });
  }

  public toogleOnly(item: SmzUiMenuItem, menu: SmzUiMenuItem[]): void {
    this.collapseAll(menu);

    item.expanded = !item.expanded;
    this.isAnyMenuExpanded = item.expanded;
  }

  public collapseAll(menu: SmzUiMenuItem[]): void {
    menu.forEach(x => {
      x.expanded = false;
      if (x.items != null && x.items.length > 0) {
        this.collapseAll(x.items);
      }
    });

    this.isAnyMenuExpanded = false;
  }

  public isCurrentRoute(routerUrl: string, routerLink: string[]): boolean {

    const currentPath = (routerLink as string[]).join('/');
    return `/${currentPath}` == routerUrl;

  }

}
