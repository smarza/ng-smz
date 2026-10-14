/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, ChangeDetectionStrategy, Component, ContentChildren, inject, Input, QueryList, TemplateRef } from '@angular/core';
import { Store } from '@ngxs/store';
import { PrimeTemplate } from 'primeng/api';
import { LayoutUiSelectors } from '../../../../../../state/ui/layout/layout.selectors';
import { UiAthenaActions } from '../../state/ui-layout.actions';
import { SmzNotification } from '../../../../core/models/notifications';
import { UiAthenaSelectors } from '../../state/ui-layout.selectors';
import { MenuType } from '../../../../core/models/menu-types';
import { GlobalInjector } from '../../../../../../common/services/global-injector';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-new-athena-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.Default,
  standalone: false
})
export class NewAthenaTopbarComponent implements AfterContentInit {
  @ContentChildren(PrimeTemplate) templates: QueryList<PrimeTemplate>;
  public topbarTitle$ = inject(Store).select(LayoutUiSelectors.topbarTitle);
  public appLogo$ = inject(Store).select(LayoutUiSelectors.appContentLogo);
  public layout$ = inject(Store).select(UiAthenaSelectors.layout);
  @Input() public notifications: SmzNotification[];
  @Input() public profile: SmzUiMenuItem[];
  public headerLandscapeTemplate: TemplateRef<any>;
  public headerPortraitTemplate: TemplateRef<any>;
  public horizontalMenuType = MenuType.HORIZONTAL;
  public uiConfig = GlobalInjector.config;

  constructor(private store: Store) { }

  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'headerExtrasLandscape':
        this.headerLandscapeTemplate = item.template;
        break;

      case 'headerExtrasPortrait':
        this.headerPortraitTemplate = item.template;
        break;
      }
    });
  }

  public show(): void {
    this.store.dispatch(new UiAthenaActions.ShowSidebar);
  }

  public hide(): void {
    this.store.dispatch(new UiAthenaActions.HideSidebar);
  }

  public toggle(): void {
    this.store.dispatch(new UiAthenaActions.ToggleSidebar);
  }

}
