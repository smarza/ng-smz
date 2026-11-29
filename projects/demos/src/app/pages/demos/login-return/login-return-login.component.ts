import { Location } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthenticationActions, peekAttemptedRoute } from '@ngx-smz/core';
import { createDemoAccessToken, DEMO_REFRESH_TOKEN } from './login-return-demo-token';
import { navigateToExternalSsoUrl } from './login-return-sso-redirect';
import { SmzButtonComponent } from '@ngx-smz/ui-kit';

const SSO_DEMO_TENANT = 'demo-tenant';

@Component({
  selector: 'app-login-return-login',
  standalone: true,
  imports: [SmzButtonComponent],
  templateUrl: './login-return-login.component.html',
  styleUrl: './login-return-login.component.scss',
})
export class LoginReturnLoginComponent {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly destroyRef = inject(DestroyRef);

  public isSsoLoginView = false;
  public isCompletingSsoCallback = false;

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((queryParamMap) => {
        const globalSessionId = queryParamMap.get('globalSessionId');
        const tenant = queryParamMap.get('tenant');

        if (globalSessionId != null && tenant != null) {
          this.isCompletingSsoCallback = true;
          this.removeQueryParams();
          setTimeout(() => {
            this.completeMockLogin();
          }, 0);
          return;
        }

        this.isSsoLoginView = this.hasSsoModeInAttemptedRoute();
      });
  }

  public signInWithForm(): void {
    this.completeMockLogin();
  }

  public signInWithSso(): void {
    navigateToExternalSsoUrl(SSO_DEMO_TENANT);
  }

  private completeMockLogin(): void {
    this.store.dispatch(
      new AuthenticationActions.RemoteLoginSuccess(createDemoAccessToken(), DEMO_REFRESH_TOKEN),
    );
  }

  private hasSsoModeInAttemptedRoute(): boolean {
    const attemptedRoute = peekAttemptedRoute();

    if (attemptedRoute == null) {
      return false;
    }

    const withoutHash = attemptedRoute.split('#')[0];
    const queryIndex = withoutHash.indexOf('?');

    if (queryIndex < 0) {
      return false;
    }

    const query = new URLSearchParams(withoutHash.slice(queryIndex + 1));

    return query.get('mode') === 'sso';
  }

  private removeQueryParams(): void {
    const path = this.location.path().split('?')[0];
    this.location.replaceState(path);
  }
}
