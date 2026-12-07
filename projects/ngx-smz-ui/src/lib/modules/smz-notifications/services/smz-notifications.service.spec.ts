import '@angular/compiler';
import { Subject } from 'rxjs';
import { Actions, Store } from '@ngxs/store';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GlobalInjector } from '../../../common/services/global-injector';
import { NgxSmzUiConfig } from '../../../ngx-smz-ui.config';
import { AuthenticationActions } from '../../../state/global/authentication/authentication.actions';
import { NotificationsUiActions } from '../../../state/ui/notifications/notifications.actions';
import { SmzNotificationsService } from './smz-notifications.service';

/** Ação concluída como o NGXS publica no fluxo `Actions`, que o `ofActionSuccessful` filtra. */
const successful = (action: object): { action: object; status: string } => ({ action, status: 'SUCCESSFUL' });

describe('SmzNotificationsService.init (smarza/ng-smz#147)', () => {
  let actions$: Subject<{ action: object; status: string }>;
  let authenticated: boolean;
  let dispatch: ReturnType<typeof vi.fn>;
  let service: SmzNotificationsService;

  beforeEach(() => {
    vi.useFakeTimers();
    GlobalInjector.config = { rbkUtils: { notifications: { updateRate: 30000, updateMethod: 'interval' } } } as unknown as NgxSmzUiConfig;
    actions$ = new Subject();
    authenticated = false;
    dispatch = vi.fn();
    const store = { selectSnapshot: (): boolean => authenticated, dispatch } as unknown as Store;
    service = new SmzNotificationsService(store, actions$ as unknown as Actions);
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  const loads = (): number => dispatch.mock.calls.filter(([action]) => action instanceof NotificationsUiActions.LoadAll).length;

  it('carrega na inicialização quando a sessão já está autenticada (recarga da página)', () => {
    authenticated = true;
    service.init();

    expect(loads()).toBe(1);
  });

  it('sem sessão, não carrega na inicialização e carrega uma vez no login', () => {
    service.init();
    expect(loads()).toBe(0);

    authenticated = true;
    actions$.next(successful(new AuthenticationActions.LocalLoginSuccess()));

    expect(loads()).toBe(1);
  });

  it('continua carregando a cada intervalo', () => {
    authenticated = true;
    service.init();
    vi.advanceTimersByTime(30000);

    expect(loads()).toBe(2);
  });
});
