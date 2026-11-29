/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, ChangeDetectorRef, Component, ContentChildren, inject, Input, OnInit, QueryList, TemplateRef, ViewEncapsulation } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { Assistance } from '../../core/models/assistance';
import { LayoutState } from '../../core/models/layout';
import { RouterDataListenerService } from '../../core/services/router-data-listener.service';
import { LayoutUiActions } from '../../../../state/ui/layout/layout.actions';
import { LayoutUiSelectors } from '../../../../state/ui/layout/layout.selectors';
import { UiAthenaActions } from './state/ui-layout.actions';
import { UiAthenaSelectors } from './state/ui-layout.selectors';
import { NewAthenaLayout } from './layout.config';
import { SmzNotification } from '../../core/models/notifications';
import { warnSmzLegacyLayoutDeprecated } from '../../core/functions/legacy-layout-deprecation';
import { SmzTemplateDirective, SmzUiMenuItem } from '@ngx-smz/ui-kit';

/** @deprecated Layout legado, fora do contrato de tema do Design System (ADR 0001). Use a casca do `@ngx-smz/layout` (`<app-layout>`). Sai na 22.0. */
@Component({
  selector: 'smz-ui-new-athena-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class NewAthenaLayoutComponent implements OnInit, AfterContentInit {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  public contentClass$ = inject(Store).select(LayoutUiSelectors.contentClass);
  public state$ = inject(Store).select(UiAthenaSelectors.state);
  public assistance$ = inject(Store).select(LayoutUiSelectors.assistance);
  @Input() public menu: SmzUiMenuItem[];
  @Input() public profile: SmzUiMenuItem[];
  @Input() public notifications: SmzNotification[];
  public headerExtrasLandscapeTemplate: TemplateRef<any>;
  public headerExtrasPortraitTemplate: TemplateRef<any>;
  public footerExtrasTemplate: TemplateRef<any>;
  constructor(public readonly layout: NewAthenaLayout, public readonly routerListener: RouterDataListenerService, private store: Store, public cdr: ChangeDetectorRef) {
    warnSmzLegacyLayoutDeprecated('new-athena');
    this.store.dispatch(new LayoutUiActions.Initialize());
    this.store.dispatch(new UiAthenaActions.Initialize(layout));
  }

  public ngOnInit(): void {
  }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'headerExtras':
        this.headerExtrasLandscapeTemplate = item.template;
        this.headerExtrasPortraitTemplate = item.template;
        break;
      case 'headerExtrasLandscape':
        this.headerExtrasLandscapeTemplate = item.template;
        break;
      case 'headerExtrasPortrait':
        this.headerExtrasPortraitTemplate = item.template;
        break;
      case 'footerExtras':
        this.footerExtrasTemplate = item.template;
        break;
      }
    });
  }

  public hideMenu(): void {
    this.store.dispatch(new UiAthenaActions.HideSidebar);
  }


}
