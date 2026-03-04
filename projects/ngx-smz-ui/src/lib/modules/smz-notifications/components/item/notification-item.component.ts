/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { NotificationData, NotificationStatus, NotificationTypeClass } from '../../../../state/ui/notifications/notifications.model';
import { GlobalInjector } from '../../../../common/services/global-injector';


@Component({
  selector: 'smz-notification-item',
  templateUrl: 'notification-item.component.html',
  styleUrls: ['notification-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  standalone: false
})

export class NotificationItemComponent implements OnInit {
  @Input() public item: NotificationData;
  @Input() public charactersLimit: number;
  @Input() public showDate: boolean;
  public status = NotificationStatus;
  public typeClass = NotificationTypeClass;
  public uiConfig = GlobalInjector.config;
  constructor() { }

  ngOnInit() {
  }
}