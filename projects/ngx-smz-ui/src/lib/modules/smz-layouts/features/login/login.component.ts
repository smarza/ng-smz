/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Component, HostBinding, Input, OnInit, ChangeDetectionStrategy, TemplateRef, ContentChildren, QueryList, AfterContentInit, forwardRef, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { LayoutUiSelectors } from '../../../../state/ui/layout/layout.selectors';
import { SmzLoginData } from '../../core/models/login';
import { SmzFormsResponse } from '../../../smz-forms/models/smz-forms';
import { SmzLoginState } from './login-state';
import { SmzLoginBuilder } from '../../../../builders/smz-login/state-builder';
import { SmzTemplateDirective } from '@ngx-smz/ui-kit';

@Component({
  selector: 'smz-ui-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class SmzLoginComponent implements OnInit, AfterContentInit {
  @ContentChildren(forwardRef(() => SmzTemplateDirective)) templates: QueryList<SmzTemplateDirective>;
  public appLogo$ = inject(Store).select(LayoutUiSelectors.appContentLogo);
  @Input() public state: SmzLoginState<any, any> = this.buildState();
  public baseClass = 'fixed inset-0';
  public extraTemplate: TemplateRef<any>;

  constructor(private store: Store) { }

  @HostBinding('class') get colorClass() { return `${this.state.styleClass.background} ${this.baseClass}`; }

  public buildState(): SmzLoginState<unknown, unknown> {
    return new SmzLoginBuilder()
      .setPayloadCallback(
        (response: any) => (
          {
            username: response.username,
            password: response.password,
          }))
      .build();
  }

  public ngOnInit(): void {
    const isAuthenticated = this.store.selectSnapshot(this.state.isAuthenticatedSelector);

    if (isAuthenticated) this.store.dispatch(new this.state.actions.logout(this.state.logoutRedirection));
  }


  public ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {

      case 'extra':
        this.extraTemplate = item.template;
        break;
      }
    });
  }

  public login(form: SmzFormsResponse<SmzLoginData>): void {
    const payload = this.state.callbacks.payload(form.data);

    this.state.callbacks.submit(form.data);

    if (this.state.actions.login != null) {
      this.store.dispatch(new this.state.actions.login(payload));
    }
  }

}