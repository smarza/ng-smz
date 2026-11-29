/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { AfterContentInit, Component, ContentChildren, inject, OnInit, QueryList, TemplateRef } from '@angular/core';
import { Store } from '@ngxs/store';
import { LayoutUiSelectors } from '../../../../../../state/ui/layout/layout.selectors';
import { UiAthenaSelectors } from '../../state/ui-layout.selectors';
import { UiAthenaActions } from '../../state/ui-layout.actions';
import { GlobalInjector } from '../../../../../../common/services/global-injector';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-new-athena-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  host: { 'class': 'z-10' },
  standalone: false
})
export class NewAthenaFooterComponent implements OnInit, AfterContentInit {
  @ContentChildren(SmzTemplateDirective) templates: QueryList<SmzTemplateDirective>;
  public state$ = inject(Store).select(UiAthenaSelectors.state);
  public appLogo$ = inject(Store).select(LayoutUiSelectors.appContentLogo);
  public footerExtrasTemplate: TemplateRef<any>;
  public uiConfig = GlobalInjector.config;
  constructor(private store: Store) { }

  ngOnInit(): void {

  }
  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
      case 'footerExtras':
        this.footerExtrasTemplate = item.template;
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
