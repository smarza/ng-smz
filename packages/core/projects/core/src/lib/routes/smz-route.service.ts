import { Injectable, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Navigate } from '@ngxs/router-plugin';
import { GlobalInjector } from '../common/global-injector';
import { LoggerService } from '../logger/logger.service';

@Injectable({
  providedIn: 'root'
})
export class SmzRouteService {
  private readonly store = inject(Store);
  private readonly logger = inject(LoggerService);

  public navigateToLogin(): void {
    this.logger.info('Navigating to Login Page');
    this.store.dispatch(new Navigate([`/${GlobalInjector.config.routes.loginRoutePath}`]));
  }

  public navigateToAuthenticatedRoot(): void {
    this.logger.info('Navigating to Authenticated Root Page');
    this.store.dispatch(new Navigate([`/${GlobalInjector.config.routes.authenticatedRoutePath}`]));
  }

  public navigateToDiagnosticDataCollect(exceptionMessage: string, stackTrace: string, messages: string[]): void {
    throw 'Not Implemented';
  }

  public navigateToErrors(): void {
    throw 'Not Implemented';
  }

}
