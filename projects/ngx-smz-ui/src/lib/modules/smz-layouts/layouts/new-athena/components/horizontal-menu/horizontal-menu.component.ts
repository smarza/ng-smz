/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, ChangeDetectionStrategy, Component, ContentChildren, ElementRef, inject, Input, OnChanges, QueryList, SimpleChanges, TemplateRef, ViewEncapsulation } from '@angular/core';
import { Store } from '@ngxs/store';
import { PrimeTemplate } from 'primeng/api';
import { LayoutUiSelectors } from '../../../../../../state/ui/layout/layout.selectors';
import { MenuType } from '../../../../core/models/menu-types';
import { UiAthenaSelectors } from '../../state/ui-layout.selectors';
import { RouterState } from '@ngxs/router-plugin';
import { Observable } from 'rxjs';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-new-athena-horizontal-menu',
  templateUrl: './horizontal-menu.component.html',
  styleUrls: ['./horizontal-menu.component.scss'],
  host: { '(document:click)': 'collapseFromOutside($event)' },
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class NewAthenaHorizontalMenuComponent implements AfterContentInit, OnChanges {
  @ContentChildren(PrimeTemplate) templates: QueryList<PrimeTemplate>;
  public store = inject(Store);
  public topbarTitle$ = this.store.select(LayoutUiSelectors.topbarTitle);
  public appLogo$ = this.store.select(LayoutUiSelectors.appContentLogo);
  public layout$ = this.store.select(UiAthenaSelectors.layout);
  public appName$ = this.store.select(LayoutUiSelectors.appName);
  public currentRoute$: Observable<any> = this.store.select(RouterState.state());
  @Input() public menu: SmzUiMenuItem[];
  public isAnyMenuExpanded = false;
  public menuType = MenuType;
  public headerExtrasTemplate: TemplateRef<any>;
  constructor(private _eref: ElementRef) { }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'headerExtras':
        this.headerExtrasTemplate = item.template;
        break;
      }
    });
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['menu'] != null) {
      const data = changes['menu'].currentValue;

      if (data == null) {
        document.documentElement.style.setProperty('--layout-menu-height', '0em');
      }
      else {
        document.documentElement.style.setProperty('--layout-menu-height', '4em');
      }
    }
  }

  public toogleOnly(item: SmzUiMenuItem, menu: SmzUiMenuItem[]): void {
    this.collapseAll(menu);

    item.expanded = !item.expanded;
    this.isAnyMenuExpanded = item.expanded;
  }

  public collapseAll(menu: SmzUiMenuItem[]): void {
    menu?.forEach(x => {
      x.expanded = false;
      if (x.items != null && x.items.length > 0) {
        this.collapseAll(x.items);
      }
    });

    this.isAnyMenuExpanded = false;
  }

  public collapseFromOutside(event: any): void {

    const target: HTMLElement = event.target;

    if (target.className === 'layout-menu' || !this._eref.nativeElement.contains(target)) {
      this.collapseAll(this.menu);
    }

  }

}
