import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GlobalInjector, SmzNotificationsModule } from '@ngx-smz/core';

/**
 * O sino do core (`smz-ui-notifications`) lê a configuração de `provideSmzUi()` (`rbkUtils.notifications`) e o estado
 * `ui.notifications` do NGXS. Sem a configuração do core o módulo de notificações falha ao nascer; a topbar só cria o
 * sino quando esta função devolve `true`.
 */
export function smzTopbarNotificationsAvailable(): boolean {
  return GlobalInjector.config?.rbkUtils?.notifications != null;
}

/**
 * Sino de notificações do core dentro da topbar (`topbar.showNotifications`).
 *
 * A topbar cria este componente por `ngComponentOutlet`, fora dos seus `imports`: assim o `SmzNotificationsModule`
 * (que lê a configuração do core no construtor) só é instanciado nos apps que ligam o recurso.
 */
@Component({
  selector: 'app-topbar-notifications',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SmzNotificationsModule],
  host: { class: 'layout-topbar-notifications', 'data-smz-part': 'notifications' },
  template: '<smz-ui-notifications></smz-ui-notifications>',
})
export class AppTopbarNotifications {}
