import { Injectable, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Navigate } from '@ngxs/router-plugin';
import { GlobalInjector } from '../initialization/global-injector';

@Injectable({
  providedIn: 'root'
})
export class SmzRouteService {
  private store = inject(Store);

  public navigateToLogin(): void {
    this.store.dispatch(new Navigate([`/${GlobalInjector.config.routes.loginRoutePath}`]));
  }

  public navigateToAuthenticatedRoot(): void {
    this.store.dispatch(new Navigate([`/${GlobalInjector.config.routes.authenticatedRoutePath}`]));
  }

}
