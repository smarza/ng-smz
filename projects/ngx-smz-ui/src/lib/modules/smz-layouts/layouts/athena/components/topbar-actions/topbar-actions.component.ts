/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, TemplateRef } from '@angular/core';
import { SmzNotification } from '../../../../core/models/notifications';
import { GlobalInjector } from '../../../../../../common/services/global-injector';
import { SmzUiMenuItem } from '@ngx-smz/ui-kit';

@Component({
  selector: '[smz-ui-athena-topbar-actions]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./topbar-actions.component.scss'],
  template: `
      <ng-content></ng-content>

      <div id="smz-ui-topbar"></div>

      <span class="flex-1 basis-0 min-w-0 overflow-hidden extras-container justify-end mr-3">
        @if (headerExtrasTemplate != null) {
          <ng-container *ngTemplateOutlet="headerExtrasTemplate"></ng-container>
        }
      </span>

      @if (uiConfig.rbkUtils.notifications.url != null) {
        <smz-ui-notifications id="smz-ui-notifications" class="mr-5"></smz-ui-notifications>
      } @else {
        @if (notifications != null) {
          <span class="notification-container" smz-ui-athena-notifications [items]="notifications"></span>
        }
      }


      @if (showLocalizationSwitch) {
        <smz-localization-switch class="mr-3"></smz-localization-switch>
      }

      @if (showTenantSwitch) {
        <smz-tenant-switch class="mr-3"></smz-tenant-switch>
      }

      @if (profile != null) {
        <span id="smz-ui-profile-menu" smz-ui-athena-profile-menu [profile]="profile"></span>
      }

      `,
  standalone: false
})
export class AthenaTopbarActionsComponent {
  @Input() public profile: SmzUiMenuItem[] = [];
  @Input() public notifications: SmzNotification[] = [];
  @Input() public headerExtrasTemplate: TemplateRef<any>;
  public showLocalizationSwitch = GlobalInjector.config.rbkUtils.uiLocalization.allowLocalizationSwitching;
  public showTenantSwitch = GlobalInjector.config.rbkUtils.authentication.allowTenantSwitching;
  public uiConfig = GlobalInjector.config;

}
