/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/explicit-module-boundary-types, @typescript-eslint/explicit-function-return-type, @typescript-eslint/typedef, no-underscore-dangle, no-console, eqeqeq, @typescript-eslint/no-unused-vars, @typescript-eslint/no-useless-constructor, @typescript-eslint/explicit-member-accessibility, max-len, no-prototype-builtins, @typescript-eslint/no-shadow, @typescript-eslint/no-empty-object-type */
import { ChangeDetectionStrategy, Component, HostBinding, Input, OnInit } from '@angular/core';
import { SmzNotification } from '../../../../core/models/notifications';

@Component({
  selector: '[smz-ui-hephaestus-notifications]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a (click)="toggle()">
      <i class="fa-solid fa-bell"></i><span class="topbar-badge">{{ items.length }}</span>
    </a>
    @if (isExpanded) {
      <ul class="notifications-menu fade-in-up" smz-ui-hephaestus-notification-items (onClose)="collapse()" [items]="items"></ul>
    }
    `,
  standalone: false
})
export class HephaestusNotificationsComponent implements OnInit {
  @Input() public items: SmzNotification[] = [];
  public isExpanded = false;
  constructor() {}

  public ngOnInit(): void {}

  @HostBinding('class') public get themeClass() {
    return this.isExpanded ? 'active-menuitem' : '';
  }

  public collapse(): void {
    this.isExpanded = false;
  }

  public toggle(): void {
    this.isExpanded = !this.isExpanded;
  }
}
