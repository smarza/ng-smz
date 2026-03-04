/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */

import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { Store } from '@ngxs/store';
import { NotificationsUiSelectors } from '../../../../state/ui/notifications/notifications.selectors';
import { GlobalInjector } from '../../../../common/services/global-injector';
import { showNotificationsDialog } from '../../dialogs/show-notifications-dialog';

@Component({
  selector: 'smz-ui-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class SmzNotificationsComponent {
  public uiConfig = GlobalInjector.config;

  public notifications$ = inject(Store).select(NotificationsUiSelectors.all);
  public newCount$ = inject(Store).select(NotificationsUiSelectors.newCount);
  constructor() {
  }

  public showDialog(): void {
    showNotificationsDialog();
  }

}
