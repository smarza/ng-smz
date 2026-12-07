/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type, no-case-declarations */
import { Injectable } from '@angular/core';
import { Actions, ofActionSuccessful, Store } from '@ngxs/store';
import { GlobalInjector } from '../../../common/services/global-injector';
import { AuthenticationActions } from '../../../state/global/authentication/authentication.actions';
import { AuthenticationSelectors } from '../../../state/global/authentication/authentication.selectors';
import { NotificationsUiActions } from '../../../state/ui/notifications/notifications.actions';

@Injectable({providedIn: 'root'})
export class SmzNotificationsService {
  constructor(private store: Store, private actions$: Actions) { }

  public init(): void {
    const updateRate = GlobalInjector.config.rbkUtils.notifications.updateRate ?? 50000;
    const updateMethod = GlobalInjector.config.rbkUtils.notifications.updateMethod ?? 'interval';

    switch (updateMethod) {
    case 'interval':

      this.actions$.pipe(ofActionSuccessful(AuthenticationActions.LocalLoginSuccess)).subscribe(() => {
        this.loadAll();
      });

      this.actions$.pipe(ofActionSuccessful(AuthenticationActions.RemoteLoginSuccess)).subscribe(() => {
        this.loadAll();
      });

      // Sessão já autenticada quando o serviço inicia (recarga com token válido): o login já passou e não vai
      // disparar as ações acima, então carrega uma vez agora em vez de esperar o primeiro intervalo (smarza/ng-smz#147).
      // Sem sessão, a carga fica com as ações de login, e não há carga dupla.
      this.loadAll();

      const timer = setInterval(() => {
        this.loadAll();
      }, updateRate);

      break;

    default:
      break;
    }
  }

  private loadAll(): void {
    const isAuthenticated = this.store.selectSnapshot(AuthenticationSelectors.isAuthenticated);

    if (isAuthenticated) {
      this.store.dispatch(new NotificationsUiActions.LoadAll({}));
    }
  }

}