/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, ofActionDispatched, ofActionSuccessful, Store } from '@ngxs/store';
import { Navigate } from '@ngxs/router-plugin';
import { TitleService } from './title.service';
import { AuthenticationActions } from '../../../state/global/authentication/authentication.actions';
import { DatabaseActions } from '../../../state/database/database.actions';
import { Subscription } from 'rxjs';
import { FeaturesActions } from '../../../state/features/features.actions';
import { GlobalActions } from '../../../state/global/global.actions';
import { GlobalInjector } from '../../../common/services/global-injector';
import { clearAttemptedRoute, resolvePostLoginUrl } from '../auth/attempted-route';

@Injectable({ providedIn: 'root' })
export class BoilerplateService {
  private subs1: Subscription;
  private subs2: Subscription;
  private subs3: Subscription;

  constructor(private titleService: TitleService, private store: Store, private actions$: Actions, private router: Router) { }

  public init(callback: () => void): void {

    if (callback != null) {
      callback();
    }

    // if (this.rbkConfig.debugMode) console.log('[Boilerplate Service] Initializing Service');
    this.killSubscriptions();

    if (GlobalInjector.config.rbkUtils.useTitleService === true) {
      this.titleService.init();
    }

    this.subs1 = this.actions$.pipe(ofActionSuccessful(AuthenticationActions.RemoteLoginSuccess)).subscribe(() => {
      this.navigateAfterRemoteLoginSuccess();
    });

    this.subs3 = this.actions$.pipe(ofActionDispatched(AuthenticationActions.Logout)).subscribe((event) => {
      clearAttemptedRoute();

      this.store.dispatch(new Navigate([event.redirectTo ?? GlobalInjector.config.rbkUtils.authentication.login.route]));

      this.store.dispatch(new DatabaseActions.Clear());
      this.store.dispatch(new FeaturesActions.Clear());
      this.store.dispatch(new GlobalActions.Clear());
    });

    this.store.dispatch(new AuthenticationActions.LocalLogin());
  }

  private navigateAfterRemoteLoginSuccess(): void {
    const shouldReturnToAttemptedRoute = GlobalInjector.config.rbkUtils.authentication.returnToAttemptedRoute === true;

    if (shouldReturnToAttemptedRoute) {
      this.router.navigateByUrl(resolvePostLoginUrl());
      return;
    }

    this.store.dispatch(new Navigate([GlobalInjector.config.rbkUtils.authentication.authenticatedRoot]));
  }

  private killSubscriptions(): void {
    if (GlobalInjector.config.debugMode) console.log('[Boilerplate Service] Killing subscriptions, if any');

    if (this.subs1 != null) this.subs1.unsubscribe();
    if (this.subs2 != null) this.subs2.unsubscribe();
    if (this.subs3 != null) this.subs3.unsubscribe();
  }
}